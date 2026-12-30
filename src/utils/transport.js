import Peer from 'peerjs';
import {
  applyAction,
  createInitialRoom,
  generateRoomCode,
  pushSystemMsg,
  serializeRoom
} from '../engine/gameEngine';

const PEER_PREFIX = 'clocktower-mystery-v1-';

// Detect whether a live Node.js WebSocket backend is serving this origin
export async function detectBackendAvailable() {
  try {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 1400);
    const res = await fetch('./api/health', { signal: ctrl.signal });
    clearTimeout(timer);
    if (!res.ok) return false;
    const text = await res.text();
    const json = JSON.parse(text);
    return Boolean(json && json.ok);
  } catch {
    return false;
  }
}

/**
 * Unified Co-op Session Controller supporting:
 * 1) WebSocket Server mode (Node.js server.js)
 * 2) Serverless Solo Twin-View mode (GitHub Pages static hosting, zero latency)
 * 3) Serverless WebRTC P2P + BroadcastChannel Co-op mode (GitHub Pages two-player online!)
 */
export class CoOpSession {
  constructor(handlers) {
    this.handlers = handlers; // { onJoined, onState, onEvent, onStatus, onError }
    this.transport = null; // 'ws' | 'local' | 'p2p-host' | 'p2p-guest'
    this.ws = null;
    this.peer = null;
    this.guestConns = new Map(); // conn -> role
    this.hostConn = null;
    this.bc = null;
    this.room = null;
    this.myRole = 'A';
    this.code = null;
    this.closed = false;
  }

  close() {
    this.closed = true;
    if (this.ws) {
      try {
        this.ws.close();
      } catch {}
      this.ws = null;
    }
    if (this.hostConn) {
      try {
        this.hostConn.close();
      } catch {}
      this.hostConn = null;
    }
    for (const conn of this.guestConns.keys()) {
      try {
        conn.close();
      } catch {}
    }
    this.guestConns.clear();
    if (this.peer) {
      try {
        this.peer.destroy();
      } catch {}
      this.peer = null;
    }
    if (this.bc) {
      try {
        this.bc.close();
      } catch {}
      this.bc = null;
    }
  }

  // -------------------------------------------------------------------------
  // MODE 1: Authoritative WebSocket Server
  // -------------------------------------------------------------------------
  connectWebSocket(code, role, name) {
    this.transport = 'ws';
    this.code = code;
    const proto = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
    const ws = new WebSocket(`${proto}//${window.location.host}/ws`);
    this.ws = ws;

    ws.onopen = () => {
      this.handlers.onStatus?.(true, 'WebSocket 联机服');
      ws.send(JSON.stringify({ type: 'JOIN_ROOM', code, role, name }));
    };

    ws.onmessage = (e) => {
      let data;
      try {
        data = JSON.parse(e.data);
      } catch {
        return;
      }
      if (data.type === 'ERROR') {
        this.handlers.onError?.(data.message || '加入房间失败');
        return;
      }
      if (data.type === 'JOINED') {
        this.myRole = data.role;
        this.handlers.onJoined?.(data.code, data.role, data.state, 'WebSocket 联机服');
        return;
      }
      if (data.type === 'STATE_SYNC') {
        this.handlers.onState?.(data.state, data.event || null);
        return;
      }
      if (data.type === 'EVENT' && data.event) {
        this.handlers.onEvent?.(data.event);
      }
    };

    ws.onclose = () => {
      if (!this.closed) {
        this.handlers.onStatus?.(false, '连接已断开');
      }
    };
  }

  // -------------------------------------------------------------------------
  // MODE 2: Serverless Solo Twin-View (Instant local engine on GitHub Pages)
  // -------------------------------------------------------------------------
  startLocalSolo(preferredRole, name) {
    this.transport = 'local';
    const code = generateRoomCode();
    this.code = code;
    this.myRole = preferredRole || 'A';
    const room = createInitialRoom(code, 'solo-twin');
    room.players.A.connected = true;
    room.players.B.connected = true;
    room.players.A.name = name;
    room.players.B.name = `${name}（双视角）`;
    pushSystemMsg(room, `${name} 已开启「单人双视角模式」，可随时切换林默与苏晚协同破案。`);
    this.room = room;
    this.handlers.onStatus?.(true, '本地双视角引擎');
    this.handlers.onJoined?.(code, this.myRole, serializeRoom(room), '本地双视角引擎');
  }

  // -------------------------------------------------------------------------
  // MODE 3A: Serverless P2P Host (WebRTC PeerJS + BroadcastChannel fallback)
  // -------------------------------------------------------------------------
  startP2PHost(preferredRole, name) {
    this.transport = 'p2p-host';
    const code = generateRoomCode();
    this.code = code;
    this.myRole = preferredRole === 'B' ? 'B' : 'A';

    const room = createInitialRoom(code, 'coop');
    room.players[this.myRole].connected = true;
    room.players[this.myRole].name = name;
    pushSystemMsg(
      room,
      `${name} 以【${room.players[this.myRole].codename}】身份创建了免服务器 P2P 联机房间（邀请码：${code}）。`
    );
    this.room = room;

    // 1. Same-browser dual-tab BroadcastChannel bridge (instant zero-firewall fallback!)
    if (typeof BroadcastChannel !== 'undefined') {
      const bc = new BroadcastChannel(`${PEER_PREFIX}${code}`);
      this.bc = bc;
      bc.onmessage = (ev) => {
        const msg = ev.data;
        if (!msg || msg._from === 'host') return;
        this._handleHostIncoming(msg, (reply) => bc.postMessage({ ...reply, _from: 'host' }), 'bc');
      };
    }

    // 2. PeerJS WebRTC cross-network P2P signaling
    try {
      const peer = new Peer(`${PEER_PREFIX}${code}`, { debug: 0 });
      this.peer = peer;

      peer.on('open', () => {
        if (!this.closed) {
          this.handlers.onStatus?.(true, 'P2P 跨网直连就绪');
        }
      });

      peer.on('connection', (conn) => {
        conn.on('data', (msg) => {
          this._handleHostIncoming(msg, (reply) => {
            if (conn.open) conn.send(reply);
          }, conn);
        });
        conn.on('close', () => {
          const leftRole = this.guestConns.get(conn);
          this.guestConns.delete(conn);
          if (leftRole && this.room?.players[leftRole]) {
            this.room.players[leftRole].connected = false;
            pushSystemMsg(this.room, `【${this.room.players[leftRole].codename}】已断开 P2P 连接，等待重连…`);
            this._broadcastHostState(null);
          }
        });
      });

      peer.on('error', () => {
        // Keep session alive via BroadcastChannel even if signaling server is unreachable
        if (!this.closed) {
          this.handlers.onStatus?.(true, '同机双标签页联机');
        }
      });
    } catch {
      this.handlers.onStatus?.(true, '同机双标签页联机');
    }

    this.handlers.onJoined?.(code, this.myRole, serializeRoom(room), 'P2P 跨网直连');
  }

  _broadcastHostState(event = null) {
    if (!this.room) return;
    const snap = serializeRoom(this.room);
    const payload = { type: 'STATE_SYNC', state: snap, event };
    this.handlers.onState?.(snap, event);
    for (const conn of this.guestConns.keys()) {
      if (conn.open) {
        try {
          conn.send(payload);
        } catch {}
      }
    }
    if (this.bc) {
      try {
        this.bc.postMessage({ ...payload, _from: 'host' });
      } catch {}
    }
  }

  _broadcastHostEvent(event) {
    this.handlers.onEvent?.(event);
    const payload = { type: 'EVENT', event };
    for (const conn of this.guestConns.keys()) {
      if (conn.open) {
        try {
          conn.send(payload);
        } catch {}
      }
    }
    if (this.bc) {
      try {
        this.bc.postMessage({ ...payload, _from: 'host' });
      } catch {}
    }
  }

  _handleHostIncoming(msg, replyFn, connKey) {
    if (!this.room || !msg) return;

    if (msg.type === 'JOIN_ROOM') {
      const guestName = String(msg.name || '').trim().slice(0, 16) || '联机搭档';
      const openRole = this.myRole === 'A' ? 'B' : 'A';
      if (this.room.players[openRole].connected && connKey !== 'bc') {
        replyFn({ type: 'ERROR', message: '该案件房间已有两名探员就位。' });
        return;
      }
      this.room.players[openRole].connected = true;
      this.room.players[openRole].name = guestName;
      if (connKey !== 'bc') {
        this.guestConns.set(connKey, openRole);
      }
      pushSystemMsg(this.room, `${guestName} 以【${this.room.players[openRole].codename}】身份接入双人联机！`);
      replyFn({
        type: 'JOINED',
        code: this.code,
        role: openRole,
        state: serializeRoom(this.room)
      });
      this._broadcastHostState({ type: 'PLAYER_JOINED', role: openRole, name: guestName });
      return;
    }

    const actorRole = msg.actorRole === 'A' || msg.actorRole === 'B'
      ? msg.actorRole
      : (this.myRole === 'A' ? 'B' : 'A');
    const res = applyAction(this.room, actorRole, msg);
    if (res.broadcastOnlyEvent) {
      this._broadcastHostEvent(res.broadcastOnlyEvent);
    } else if (res.changed) {
      this._broadcastHostState(res.event || null);
    }
  }

  // -------------------------------------------------------------------------
  // MODE 3B: Serverless P2P Guest (Connects via BroadcastChannel OR PeerJS!)
  // -------------------------------------------------------------------------
  joinP2PRoom(code, preferredRole, name) {
    this.transport = 'p2p-guest';
    this.code = code;
    let joined = false;
    let usingChannel = null; // 'bc' | 'peer'

    const timeout = setTimeout(() => {
      if (!joined && !this.closed) {
        this.close();
        this.handlers.onError?.('连接房主超时：请确认房主页面仍处于打开状态，且 6 位邀请码输入正确。');
      }
    }, 10000);

    const handleReply = (data, via) => {
      if (!data) return;
      if (data.type === 'ERROR') {
        clearTimeout(timeout);
        this.handlers.onError?.(data.message || '加入房间失败');
        return;
      }
      if (data.type === 'JOINED' && !joined) {
        joined = true;
        usingChannel = via;
        clearTimeout(timeout);
        this.myRole = data.role;
        const label = via === 'bc' ? '同机双标签页联机' : 'P2P 跨网直连';
        this.handlers.onStatus?.(true, label);
        this.handlers.onJoined?.(data.code, data.role, data.state, label);
        return;
      }
      if (joined && via !== usingChannel) return;
      if (data.type === 'STATE_SYNC') {
        this.handlers.onState?.(data.state, data.event || null);
      } else if (data.type === 'EVENT' && data.event) {
        this.handlers.onEvent?.(data.event);
      }
    };

    // 1. Try instant same-browser BroadcastChannel handshake
    if (typeof BroadcastChannel !== 'undefined') {
      const bc = new BroadcastChannel(`${PEER_PREFIX}${code}`);
      this.bc = bc;
      bc.onmessage = (ev) => {
        if (ev.data?._from === 'host') {
          handleReply(ev.data, 'bc');
        }
      };
      bc.postMessage({ type: 'JOIN_ROOM', code, role: preferredRole, name, _from: 'guest' });
    }

    // 2. Simultaneously dial Host over WebRTC via PeerJS
    try {
      const peer = new Peer({ debug: 0 });
      this.peer = peer;

      peer.on('open', () => {
        if (joined || this.closed) return;
        const conn = peer.connect(`${PEER_PREFIX}${code}`, { reliable: true });
        this.hostConn = conn;
        conn.on('open', () => {
          if (joined) return;
          conn.send({ type: 'JOIN_ROOM', code, role: preferredRole, name });
        });
        conn.on('data', (data) => handleReply(data, 'peer'));
        conn.on('close', () => {
          if (usingChannel === 'peer' && !this.closed) {
            this.handlers.onStatus?.(false, '与房主连接已断开');
          }
        });
      });

      peer.on('error', () => {
        // Wait for BroadcastChannel or timeout before failing
      });
    } catch {
      // Wait for BroadcastChannel or timeout
    }
  }

  // -------------------------------------------------------------------------
  // Send Action (Works identically across ALL transport modes!)
  // -------------------------------------------------------------------------
  send(payload, activeRole) {
    const msg = { ...payload, actorRole: activeRole };

    if (this.transport === 'ws') {
      if (this.ws && this.ws.readyState === 1) {
        this.ws.send(JSON.stringify(msg));
      }
      return;
    }

    if (this.transport === 'local') {
      if (!this.room) return;
      const res = applyAction(this.room, activeRole, msg);
      if (res.broadcastOnlyEvent) {
        this.handlers.onEvent?.(res.broadcastOnlyEvent);
      } else if (res.changed) {
        this.handlers.onState?.(serializeRoom(this.room), res.event || null);
      }
      return;
    }

    if (this.transport === 'p2p-host') {
      if (!this.room) return;
      const res = applyAction(this.room, activeRole, msg);
      if (res.broadcastOnlyEvent) {
        this._broadcastHostEvent(res.broadcastOnlyEvent);
      } else if (res.changed) {
        this._broadcastHostState(res.event || null);
      }
      return;
    }

    if (this.transport === 'p2p-guest') {
      if (this.hostConn && this.hostConn.open) {
        this.hostConn.send(msg);
      } else if (this.bc) {
        this.bc.postMessage({ ...msg, _from: 'guest' });
      }
    }
  }
}
