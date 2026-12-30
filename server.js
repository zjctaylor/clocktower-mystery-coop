import express from 'express';
import http from 'http';
import path from 'path';
import { fileURLToPath } from 'url';
import { WebSocketServer } from 'ws';
import {
  applyAction,
  createInitialRoom,
  generateRoomCode,
  pushSystemMsg,
  serializeRoom,
  uid
} from './src/engine/gameEngine.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 8080;
const HOST = '0.0.0.0';

const app = express();
app.use(express.json());

const distDir = path.join(__dirname, 'dist');
const publicDir = path.join(__dirname, 'public');
app.use('/assets', express.static(path.join(publicDir, 'assets')));
app.use(express.static(distDir));

const rooms = new Map();
const clients = new Map(); // ws -> { clientId, roomCode, role }

function broadcast(room, payload) {
  room.updatedAt = Date.now();
  const data = JSON.stringify(payload);
  for (const [ws, meta] of clients.entries()) {
    if (meta.roomCode === room.code && ws.readyState === 1) {
      ws.send(data);
    }
  }
}

function broadcastState(room, event = null) {
  broadcast(room, {
    type: 'STATE_SYNC',
    state: serializeRoom(room),
    event
  });
}

// REST API
app.get('/api/health', (_req, res) => {
  res.json({ ok: true, activeRooms: rooms.size, uptime: process.uptime() });
});

app.post('/api/rooms', (req, res) => {
  const mode = req.body?.mode === 'solo-twin' ? 'solo-twin' : 'coop';
  const code = generateRoomCode((c) => rooms.has(c));
  const room = createInitialRoom(code, mode);
  rooms.set(code, room);
  res.json({ code, mode });
});

app.get('/api/rooms/:code', (req, res) => {
  const code = String(req.params.code || '').toUpperCase().trim();
  const room = rooms.get(code);
  if (!room) {
    return res.status(404).json({ error: '未找到该案件房间，请检查 6 位邀请码是否正确。' });
  }
  res.json({
    code: room.code,
    mode: room.mode,
    act: room.act,
    roles: {
      A: { connected: room.players.A.connected, name: room.players.A.name },
      B: { connected: room.players.B.connected, name: room.players.B.name }
    }
  });
});

// WebSocket Real-Time Co-op Protocol
const server = http.createServer(app);
const wss = new WebSocketServer({ server, path: '/ws' });

wss.on('connection', (ws) => {
  const clientId = uid('cli');
  clients.set(ws, { clientId, roomCode: null, role: null });

  ws.on('message', (raw) => {
    let msg;
    try {
      msg = JSON.parse(String(raw));
    } catch {
      return;
    }

    const meta = clients.get(ws);
    if (!meta) return;

    if (msg.type === 'JOIN_ROOM') {
      const code = String(msg.code || '').toUpperCase().trim();
      const playerName = String(msg.name || '').trim().slice(0, 16) || '匿名侦探';
      const preferredRole = msg.role === 'B' ? 'B' : msg.role === 'A' ? 'A' : null;
      const room = rooms.get(code);

      if (!room) {
        ws.send(JSON.stringify({ type: 'ERROR', message: '案件房间不存在或已过期。' }));
        return;
      }

      let assignedRole = preferredRole;
      if (room.mode === 'solo-twin') {
        assignedRole = assignedRole || 'A';
        room.players.A.connected = true;
        room.players.B.connected = true;
        room.players.A.name = playerName;
        room.players.B.name = `${playerName}（双视角）`;
        room.players.A.clientId = clientId;
        room.players.B.clientId = clientId;
      } else {
        if (assignedRole) {
          if (room.players[assignedRole].connected && room.players[assignedRole].clientId !== clientId) {
            const other = assignedRole === 'A' ? 'B' : 'A';
            if (!room.players[other].connected) {
              assignedRole = other;
            } else {
              ws.send(JSON.stringify({ type: 'ERROR', message: '该案件房间已有两名探员就位。' }));
              return;
            }
          }
        } else {
          if (!room.players.A.connected) assignedRole = 'A';
          else if (!room.players.B.connected) assignedRole = 'B';
          else {
            ws.send(JSON.stringify({ type: 'ERROR', message: '该案件房间已有两名探员就位。' }));
            return;
          }
        }

        room.players[assignedRole].connected = true;
        room.players[assignedRole].name = playerName;
        room.players[assignedRole].clientId = clientId;
      }

      meta.roomCode = code;
      meta.role = assignedRole;

      ws.send(
        JSON.stringify({
          type: 'JOINED',
          code,
          role: assignedRole,
          clientId,
          state: serializeRoom(room)
        })
      );

      pushSystemMsg(
        room,
        room.mode === 'solo-twin'
          ? `${playerName} 已开启「单人双视角模式」，可随时切换林默与苏晚协同破案。`
          : `${playerName} 以【${room.players[assignedRole].codename}】身份接入铜管通讯。`
      );
      broadcastState(room, { type: 'PLAYER_JOINED', role: assignedRole, name: playerName });
      return;
    }

    const room = meta.roomCode ? rooms.get(meta.roomCode) : null;
    if (!room) return;

    const actorRole =
      room.mode === 'solo-twin' && (msg.actorRole === 'A' || msg.actorRole === 'B')
        ? msg.actorRole
        : meta.role;

    const res = applyAction(room, actorRole, msg);
    if (res.broadcastOnlyEvent) {
      broadcast(room, { type: 'EVENT', event: res.broadcastOnlyEvent });
    } else if (res.changed) {
      broadcastState(room, res.event || null);
    }
  });

  ws.on('close', () => {
    const meta = clients.get(ws);
    clients.delete(ws);
    if (!meta || !meta.roomCode) return;
    const room = rooms.get(meta.roomCode);
    if (!room) return;

    if (room.mode === 'solo-twin') {
      room.players.A.connected = false;
      room.players.B.connected = false;
    } else if (meta.role && room.players[meta.role]?.clientId === meta.clientId) {
      room.players[meta.role].connected = false;
      room.players[meta.role].clientId = null;
      pushSystemMsg(room, `【${room.players[meta.role].codename}】暂时断开了铜管连接，等待重连…`);
      broadcastState(room);
    }
  });
});

// Cleanup stale rooms every 30 minutes
setInterval(() => {
  const cutoff = Date.now() - 6 * 60 * 60 * 1000;
  for (const [code, room] of rooms.entries()) {
    if (room.updatedAt < cutoff && !room.players.A.connected && !room.players.B.connected) {
      rooms.delete(code);
    }
  }
}, 30 * 60 * 1000);

app.get('*', (_req, res) => {
  res.sendFile(path.join(distDir, 'index.html'));
});

server.listen(PORT, HOST, () => {
  console.log(`Clocktower Mystery Co-op server listening on http://localhost:${PORT}`);
});
