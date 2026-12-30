import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  Compass,
  Network,
  Users,
  Scale,
  Radio,
  FileText,
  Send,
  Volume2,
  VolumeX,
  Copy,
  Check,
  Repeat,
  LogOut,
  Sparkles,
  BookOpen,
  Bell
} from 'lucide-react';
import { ACTS, CLUES, QUICK_SIGNALS } from './data/caseData';
import { CharacterPortrait } from './components/Portraits';
import { SceneViewport } from './components/SceneViewport';
import { DeductionBoard } from './components/DeductionBoard';
import { InterrogationRoom } from './components/InterrogationRoom';
import { VerdictChamber } from './components/VerdictChamber';
import {
  BirdcageLockModal,
  ChimeSequencerModal,
  ClockSyncModal,
  PneumaticTubeModal,
  ReagentLabModal,
  WallSafeModal
} from './components/PuzzleModals';
import { soundEngine } from './utils/soundEngine';
import { CoOpSession, detectBackendAvailable } from './utils/transport';

export default function App() {
  const [phase, setPhase] = useState('lobby'); // 'lobby' | 'playing'
  const [playerName, setPlayerName] = useState('');
  const [preferredRole, setPreferredRole] = useState('A');
  const [joinCodeInput, setJoinCodeInput] = useState('');
  const [lobbyError, setLobbyError] = useState('');
  const [busy, setBusy] = useState(false);
  const [backendReady, setBackendReady] = useState(null); // null | true | false

  // Active multiplayer session (WebSocket OR GitHub Pages Serverless P2P/Local)
  const sessionRef = useRef(null);
  const [role, setRole] = useState('A');
  const [roomState, setRoomState] = useState(null);
  const [connected, setConnected] = useState(false);
  const [transportLabel, setTransportLabel] = useState('');

  // UI view state
  const [activeTab, setActiveTab] = useState('explore'); // explore | board | interrogation | verdict
  const [activeRoomByRole, setActiveRoomByRole] = useState({ A: 'study', B: 'archive' });
  const [sideTab, setSideTab] = useState('chat'); // chat | dossier
  const [chatInput, setChatInput] = useState('');
  const [openModal, setOpenModal] = useState(null);
  const [muted, setMuted] = useState(false);
  const [copied, setCopied] = useState(false);
  const [toast, setToast] = useState(null);
  const [activePing, setActivePing] = useState(null);
  const [showActCard, setShowActCard] = useState(false);

  const chatEndRef = useRef(null);

  // Check URL ?room=XXXXXX and probe whether WebSocket backend is running
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const r = params.get('room');
    if (r) {
      setJoinCodeInput(r.toUpperCase().slice(0, 8));
    }
    detectBackendAvailable().then((ok) => setBackendReady(ok));
    return () => {
      sessionRef.current?.close();
    };
  }, []);

  const showToast = useCallback((title, detail = '', tone = 'brass') => {
    setToast({ id: Date.now(), title, detail, tone });
  }, []);

  useEffect(() => {
    if (!toast) return undefined;
    const t = setTimeout(() => setToast(null), 4600);
    return () => clearTimeout(t);
  }, [toast]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [roomState?.chat?.length, sideTab]);

  const handleServerEvent = useCallback(
    (evt) => {
      if (!evt) return;
      switch (evt.type) {
        case 'CLUE_FOUND':
          soundEngine.playClueFound();
          showToast(
            `${evt.by === 'A' ? '林默' : '苏晚'} 发现新线索`,
            evt.label,
            'brass'
          );
          break;
        case 'PUZZLE_SOLVED':
          soundEngine.playPuzzleSolved();
          showToast('机关已解开！', '新线索与后续区域已同步至双方视角', 'teal');
          break;
        case 'TUBE_SENT':
          soundEngine.playPneumaticTube();
          showToast(
            '气动暗管送达！',
            `${evt.from === 'A' ? '林默' : '苏晚'} 发来【${evt.itemName}】`,
            'teal'
          );
          break;
        case 'CHIME_PLAYED':
          soundEngine.playChime(evt.note);
          showToast(
            '钟楼传来共鸣铜钟声',
            `${evt.by === 'A' ? '林默' : '苏晚'} 敲响了【${evt.note} 音】`,
            'brass'
          );
          break;
        case 'LIE_BROKEN':
          soundEngine.playShatter();
          showToast('证词谎言击破！', '嫌疑人被迫吐露当晚隐情', 'crimson');
          break;
        case 'CONTRADICTION_MISS':
          soundEngine.playError();
          showToast('铁证未能反驳该证词', '请仔细核对时间线与对应物证后再举证', 'crimson');
          break;
        case 'DEDUCTION_UNLOCKED':
          soundEngine.playPuzzleSolved();
          showToast('核心真相推论成立！', evt.deduction?.title || '', 'brass');
          break;
        case 'PING':
          soundEngine.playPing();
          setActivePing(evt);
          showToast(
            `${evt.by === 'A' ? '林默' : '苏晚'} 呼叫你注意`,
            evt.label || '共享推理墙标注',
            'crimson'
          );
          setTimeout(() => setActivePing(null), 5000);
          break;
        case 'VERDICT_MISMATCH':
          soundEngine.playError();
          showToast('双方结案书存在分歧', '请通过铜管对讲机核对意见后重新盖章锁定', 'crimson');
          break;
        case 'VERDICT_RESULT':
          soundEngine.playPuzzleSolved();
          setActiveTab('verdict');
          break;
        case 'MECHANISM_TICK':
          soundEngine.playClockTick();
          break;
        default:
          break;
      }
    },
    [showToast]
  );

  const createSession = useCallback(() => {
    sessionRef.current?.close();
    const sess = new CoOpSession({
      onJoined: (code, assignedRole, state, label) => {
        setRole(assignedRole);
        setRoomState(state);
        setTransportLabel(label || '');
        setConnected(true);
        setPhase('playing');
        setBusy(false);
        setLobbyError('');
        soundEngine.startAmbient();
        const url = new URL(window.location.href);
        url.searchParams.set('room', code);
        window.history.replaceState({}, '', url.toString());
      },
      onState: (state, event) => {
        setRoomState(state);
        if (event) handleServerEvent(event);
      },
      onEvent: (event) => handleServerEvent(event),
      onStatus: (isOnline, label) => {
        setConnected(isOnline);
        if (label) setTransportLabel(label);
      },
      onError: (msg) => {
        setLobbyError(msg || '联机连接失败');
        setBusy(false);
      }
    });
    sessionRef.current = sess;
    return sess;
  }, [handleServerEvent]);

  const send = useCallback(
    (payload) => {
      sessionRef.current?.send(payload, role);
    },
    [role]
  );

  const createRoom = async (mode = 'coop') => {
    setBusy(true);
    setLobbyError('');
    soundEngine.playClick();
    const displayName = playerName.trim() || (preferredRole === 'A' ? '林默' : '苏晚');
    const hasBackend = backendReady === null ? await detectBackendAvailable() : backendReady;
    setBackendReady(hasBackend);

    if (hasBackend) {
      try {
        const res = await fetch('./api/rooms', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ mode })
        });
        const text = await res.text();
        let data = {};
        try {
          data = JSON.parse(text);
        } catch {
          throw new Error(`服务器返回异常状态 (${res.status})`);
        }
        if (!res.ok || !data.code) {
          throw new Error(data.error || '创建房间失败');
        }
        const sess = createSession();
        sess.connectWebSocket(data.code, preferredRole, displayName);
        return;
      } catch (err) {
        setLobbyError(err.message || '无法连接案件服务器');
        setBusy(false);
        return;
      }
    }

    // Serverless GitHub Pages mode: Instant Local Solo OR WebRTC P2P Host
    const sess = createSession();
    if (mode === 'solo-twin') {
      sess.startLocalSolo(preferredRole, displayName);
    } else {
      sess.startP2PHost(preferredRole, displayName);
    }
  };

  const joinRoom = async (e) => {
    e.preventDefault();
    const code = joinCodeInput.trim().toUpperCase();
    if (code.length < 4) {
      setLobbyError('请输入 6 位案件邀请码');
      return;
    }
    setBusy(true);
    setLobbyError('');
    soundEngine.playClick();

    const hasBackend = backendReady === null ? await detectBackendAvailable() : backendReady;
    setBackendReady(hasBackend);

    if (hasBackend) {
      try {
        const res = await fetch(`./api/rooms/${encodeURIComponent(code)}`);
        const text = await res.text();
        let info = {};
        try {
          info = JSON.parse(text);
        } catch {
          throw new Error(`服务器返回异常状态 (${res.status})`);
        }
        if (!res.ok) {
          throw new Error(info.error || '未找到该案件房间');
        }
        let pickRole = preferredRole;
        if (info.mode !== 'solo-twin') {
          if (info.roles?.A?.connected && !info.roles?.B?.connected) pickRole = 'B';
          else if (info.roles?.B?.connected && !info.roles?.A?.connected) pickRole = 'A';
        }
        const displayName = playerName.trim() || (pickRole === 'A' ? '林默' : '苏晚');
        const sess = createSession();
        sess.connectWebSocket(code, pickRole, displayName);
        return;
      } catch (err) {
        setLobbyError(err.message || '无法加入案件房间');
        setBusy(false);
        return;
      }
    }

    // Serverless GitHub Pages mode: WebRTC P2P / BroadcastChannel Guest
    const displayName = playerName.trim() || (preferredRole === 'A' ? '林默' : '苏晚');
    const sess = createSession();
    sess.joinP2PRoom(code, preferredRole, displayName);
  };

  const handleLeave = () => {
    soundEngine.stopAmbient();
    sessionRef.current?.close();
    sessionRef.current = null;
    setRoomState(null);
    setPhase('lobby');
    setOpenModal(null);
    setActiveTab('explore');
  };

  const copyInviteLink = () => {
    if (!roomState?.code) return;
    const url = `${window.location.origin}${window.location.pathname}?room=${roomState.code}`;
    navigator.clipboard?.writeText(url).catch(() => {});
    setCopied(true);
    soundEngine.playClick();
    showToast('已复制双人联机邀请链接', `房间码：${roomState.code}（朋友打开链接或输入房间码即可加入）`, 'brass');
    setTimeout(() => setCopied(false), 2500);
  };

  const sendChat = (e) => {
    e.preventDefault();
    if (!chatInput.trim()) return;
    soundEngine.playClick();
    send({ type: 'SEND_CHAT', text: chatInput.trim(), kind: 'chat' });
    setChatInput('');
  };

  const toggleMute = () => {
    const next = !muted;
    setMuted(next);
    soundEngine.setMuted(next);
  };

  const switchSoloSeat = () => {
    soundEngine.playGearTurn();
    const nextRole = role === 'A' ? 'B' : 'A';
    setRole(nextRole);
    showToast(
      `已切换至【${nextRole === 'A' ? '林默 · 现场探员' : '苏晚 · 档案鉴识员'}】视角`,
      nextRole === 'A' ? '主楼书房与雨夜玻璃花房' : '地下钟楼档案室与齿轮机房',
      nextRole === 'A' ? 'brass' : 'teal'
    );
  };

  // =========================================================================
  // LOBBY SCREEN
  // =========================================================================
  if (phase === 'lobby' || !roomState) {
    return (
      <div className="lobby-page">
        <div className="lobby-bg-wrap">
          <img src="./assets/hero_manor.jpg" alt="星钟公馆" className="lobby-bg-img" />
          <div className="lobby-bg-scrim" />
        </div>

        <main className="lobby-content">
          <header className="lobby-header">
            <p className="lobby-era">1928 · 江南雾镇 · 双人非对称联机推理悬案</p>
            <h1 className="lobby-title">雾钟庄园：双生遗嘱</h1>
            <p className="lobby-lead">
              暴雨切断山路，著名钟表收藏家顾明远倒毙在反锁的星钟书房。
              一位探员勘查主楼案发现场，另一位深入地下钟楼破译密档与齿轮机关——
              凭铜管对讲机、气动传物暗管与共享红线推理墙，共同揭开尘封十年的密室真相。
            </p>
          </header>

          <section className="lobby-panel">
            {/* Role Selection Cards */}
            <div className="lobby-step">
              <div className="step-label">选择你的侦探身份（与搭档分属不同翼楼）</div>
              <div className="role-select-grid">
                <button
                  type="button"
                  className={`role-card ${preferredRole === 'A' ? 'selected-a' : ''}`}
                  onClick={() => setPreferredRole('A')}
                >
                  <CharacterPortrait id="A" size={68} />
                  <div className="role-card-body">
                    <span className="role-wing">主楼现场视角 · PLAYER A</span>
                    <h3>林默 · 现场探员</h3>
                    <p>探索【钟表师书房】【雨夜玻璃花房】，装备黄铜放大镜与采样管，操控实景钟表与墙内保险柜。</p>
                  </div>
                </button>

                <button
                  type="button"
                  className={`role-card ${preferredRole === 'B' ? 'selected-b' : ''}`}
                  onClick={() => setPreferredRole('B')}
                >
                  <CharacterPortrait id="B" size={68} />
                  <div className="role-card-body">
                    <span className="role-wing teal">地下钟楼视角 · PLAYER B</span>
                    <h3>苏晚 · 档案鉴识员</h3>
                    <p>探索【地下档案室】【钟楼齿轮机房】，装备紫光鉴识灯、化学毒理台与三钟声纹共鸣仪。</p>
                  </div>
                </button>
              </div>
            </div>

            {/* Detective Codename Input */}
            <div className="lobby-name-row">
              <label htmlFor="detective-name">探员代号</label>
              <input
                id="detective-name"
                type="text"
                maxLength={16}
                placeholder="输入你的昵称（留空默认使用角色原名）"
                value={playerName}
                onChange={(e) => setPlayerName(e.target.value)}
              />
            </div>

            {/* Action Grid: Create Co-op / Join Co-op / Solo Twin-View */}
            <div className="lobby-actions-grid">
              <div className="lobby-action-box primary-box">
                <h4>双人实时联机 · 创建房间</h4>
                <p>
                  {backendReady === false
                    ? '免服务器 P2P 跨网直连：生成 6 位邀请码发给好友（或同浏览器开新标签页）即可实时联机破案！'
                    : '生成 6 位邀请码与直连网址，发给好友即可双人异地/双标签页实时协作破案。'}
                </p>
                <button
                  type="button"
                  id="btn-create-coop"
                  className="btn-brass-lg"
                  disabled={busy}
                  onClick={() => createRoom('coop')}
                >
                  <Users size={18} /> 创建双人联机案件
                </button>
              </div>

              <form className="lobby-action-box" onSubmit={joinRoom}>
                <h4>加入搭档房间</h4>
                <p>输入搭档发来的 6 位案件邀请码，自动接入另一视角与铜管通讯。</p>
                <div className="join-input-group">
                  <input
                    id="join-room-input"
                    type="text"
                    maxLength={8}
                    placeholder="如 A7K9P2"
                    value={joinCodeInput}
                    onChange={(e) => setJoinCodeInput(e.target.value.toUpperCase())}
                  />
                  <button type="submit" id="btn-join-coop" className="btn-teal" disabled={busy}>
                    接入房间
                  </button>
                </div>
              </form>

              <div className="lobby-action-box solo-box">
                <h4>单人双视角体验</h4>
                <p>暂时独自游玩或试玩？可随时在顶部一键切换林默 / 苏晚，体验全部双人机关与剧情！</p>
                <button
                  type="button"
                  id="btn-solo-twin"
                  className="btn-outline-lg"
                  disabled={busy}
                  onClick={() => createRoom('solo-twin')}
                >
                  <Repeat size={17} /> 启动单人双视角模式
                </button>
              </div>
            </div>

            {lobbyError && <p className="lobby-error">{lobbyError}</p>}
          </section>
        </main>
      </div>
    );
  }

  // =========================================================================
  // PLAYING SCREEN
  // =========================================================================
  const actInfo = ACTS.find((a) => a.id === roomState.act) || ACTS[0];
  const myRoomId = activeRoomByRole[role] || (role === 'A' ? 'study' : 'archive');
  const myTubeItems =
    role === 'A' ? roomState.puzzles.pneumatic.inventoryA : roomState.puzzles.pneumatic.inventoryB;
  const partnerRole = role === 'A' ? 'B' : 'A';
  const partnerInfo = roomState.players[partnerRole];
  const discoveredClueObjs = roomState.discoveredClues
    .map((id) => CLUES[id])
    .filter(Boolean);

  return (
    <div className="game-layout">
      {/* TOP BRASS COMMAND BAR */}
      <header className="top-bar">
        <div className="top-left">
          <button
            type="button"
            className="act-badge-btn"
            onClick={() => setShowActCard((v) => !v)}
            title="点击展开当前幕目标"
          >
            <BookOpen size={15} />
            <span>{actInfo.title}</span>
          </button>

          <nav className="main-nav" aria-label="案件主视图">
            <button
              type="button"
              id="nav-explore"
              className={activeTab === 'explore' ? 'active' : ''}
              onClick={() => {
                soundEngine.playClick();
                setActiveTab('explore');
              }}
            >
              <Compass size={16} /> 现场勘查
            </button>
            <button
              type="button"
              id="nav-board"
              className={activeTab === 'board' ? 'active' : ''}
              onClick={() => {
                soundEngine.playClick();
                setActiveTab('board');
              }}
            >
              <Network size={16} /> 共享推理墙
              <span className="nav-count">{roomState.board.deductions.length}/4</span>
            </button>
            <button
              type="button"
              id="nav-interrogation"
              className={activeTab === 'interrogation' ? 'active' : ''}
              onClick={() => {
                soundEngine.playClick();
                setActiveTab('interrogation');
              }}
            >
              <Users size={16} /> 嫌疑人讯问
              <span className="nav-count">{roomState.interrogation.brokenLies.length}/3</span>
            </button>
            <button
              type="button"
              id="nav-verdict"
              className={activeTab === 'verdict' ? 'active' : ''}
              onClick={() => {
                soundEngine.playClick();
                setActiveTab('verdict');
              }}
            >
              <Scale size={16} /> 双生终审
            </button>
          </nav>
        </div>

        <div className="top-right">
          {roomState.mode === 'solo-twin' && (
            <button
              type="button"
              id="btn-switch-role"
              className={`seat-switch-btn role-${role.toLowerCase()}`}
              onClick={switchSoloSeat}
            >
              <Repeat size={14} />
              <span>{role === 'A' ? '林默·现场' : '苏晚·密档'} ⇄ 切视角</span>
            </button>
          )}

          <button
            type="button"
            id="btn-open-tube"
            className={`tube-quick-btn ${myTubeItems.length > 0 ? 'has-item' : ''}`}
            onClick={() => {
              soundEngine.playClick();
              setOpenModal('tube');
            }}
          >
            <Send size={14} />
            <span>气动暗管</span>
            {myTubeItems.length > 0 && <em className="badge-dot">{myTubeItems.length}</em>}
          </button>

          <button
            type="button"
            className="room-code-pill"
            onClick={copyInviteLink}
            title={`点击复制联机邀请链接（${transportLabel || '联机已就绪'}）`}
          >
            <span>房间 {roomState.code}</span>
            {copied ? <Check size={14} /> : <Copy size={14} />}
          </button>

          <button
            type="button"
            className="icon-btn"
            onClick={toggleMute}
            title={muted ? '开启雨声与机械音效' : '静音'}
            aria-label="音效开关"
          >
            {muted ? <VolumeX size={17} /> : <Volume2 size={17} />}
          </button>

          <button
            type="button"
            className="icon-btn"
            onClick={handleLeave}
            title="返回大厅"
            aria-label="返回大厅"
          >
            <LogOut size={17} />
          </button>
        </div>
      </header>

      {/* Expandable Current Act Objective Strip */}
      {showActCard && (
        <div className="act-drawer-bar">
          <div>
            <strong>{actInfo.title}：</strong>
            <span>{actInfo.subtitle}</span>
          </div>
          <div className="act-role-obj">
            <em>{role === 'A' ? '林默任务' : '苏晚任务'}：</em>
            {role === 'A' ? actInfo.objectiveA : actInfo.objectiveB}
          </div>
        </div>
      )}

      {/* MAIN TWO-COLUMN WORKSPACE */}
      <div className="workspace-body">
        <section className="main-stage">
          {activeTab === 'explore' && (
            <SceneViewport
              role={role}
              roomState={roomState}
              activeRoomId={myRoomId}
              onSelectRoom={(nextRoomId) => {
                setActiveRoomByRole((prev) => ({ ...prev, [role]: nextRoomId }));
                send({ type: 'SET_PRESENCE', activeRoom: nextRoomId });
              }}
              send={send}
              onOpenModal={(m) => setOpenModal(m)}
            />
          )}

          {activeTab === 'board' && (
            <DeductionBoard
              role={role}
              roomState={roomState}
              send={send}
              activePing={activePing}
            />
          )}

          {activeTab === 'interrogation' && (
            <InterrogationRoom roomState={roomState} send={send} />
          )}

          {activeTab === 'verdict' && (
            <VerdictChamber
              role={role}
              roomState={roomState}
              send={send}
              onResetLobby={handleLeave}
            />
          )}
        </section>

        {/* RIGHT CO-OP INTERCOM & DOSSIER SIDEBAR */}
        <aside className="coop-sidebar">
          {/* Dual Detective Presence Card */}
          <div className="partner-strip">
            <div className={`detective-mini ${role === 'A' ? 'is-me' : ''}`}>
              <CharacterPortrait id="A" size={44} />
              <div>
                <strong>林默 {role === 'A' ? '（你）' : ''}</strong>
                <span className={roomState.players.A.connected ? 'status-on' : 'status-off'}>
                  {roomState.players.A.connected ? '● 在线 · 主楼' : '○ 等待接入'}
                </span>
              </div>
            </div>

            <div className={`detective-mini ${role === 'B' ? 'is-me' : ''}`}>
              <CharacterPortrait id="B" size={44} />
              <div>
                <strong>苏晚 {role === 'B' ? '（你）' : ''}</strong>
                <span className={roomState.players.B.connected ? 'status-on' : 'status-off'}>
                  {roomState.players.B.connected ? '● 在线 · 钟楼' : '○ 等待接入'}
                </span>
              </div>
            </div>
          </div>

          {!partnerInfo.connected && roomState.mode === 'coop' && (
            <div className="invite-banner">
              <span>
                等待搭档接入（{transportLabel || '联机通道'}）！将邀请码 <strong>{roomState.code}</strong> 发给朋友，或复制链接同屏双窗口打开。
              </span>
              <button type="button" className="btn-outline-sm" onClick={copyInviteLink}>
                复制邀请链接
              </button>
            </div>
          )}

          {/* Sidebar Tab Toggle: Brass Intercom vs Shared Clue Dossier */}
          <div className="side-tabs">
            <button
              type="button"
              className={sideTab === 'chat' ? 'active' : ''}
              onClick={() => setSideTab('chat')}
            >
              <Radio size={15} /> 铜管对讲机
            </button>
            <button
              type="button"
              className={sideTab === 'dossier' ? 'active' : ''}
              onClick={() => setSideTab('dossier')}
            >
              <FileText size={15} /> 共享卷宗 ({discoveredClueObjs.length}/16)
            </button>
          </div>

          {sideTab === 'chat' ? (
            <div className="intercom-pane">
              <div className="chat-feed">
                {roomState.chat.map((m) => (
                  <div
                    key={m.id}
                    className={`chat-bubble sender-${m.sender.toLowerCase()} kind-${m.kind || 'chat'}`}
                  >
                    <div className="chat-meta">
                      <strong>{m.name}</strong>
                      <span>
                        {new Date(m.at).toLocaleTimeString('zh-CN', {
                          hour: '2-digit',
                          minute: '2-digit'
                        })}
                      </span>
                    </div>
                    <p>{m.text}</p>
                  </div>
                ))}
                <div ref={chatEndRef} />
              </div>

              {/* Quick Co-op Radio Signals */}
              <div className="quick-signals">
                {QUICK_SIGNALS.map((sig, i) => (
                  <button
                    key={i}
                    type="button"
                    className="signal-chip"
                    onClick={() => {
                      soundEngine.playPing();
                      send({ type: 'SEND_CHAT', text: sig, kind: 'signal' });
                    }}
                  >
                    {sig}
                  </button>
                ))}
              </div>

              <form className="chat-form" onSubmit={sendChat}>
                <input
                  type="text"
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  placeholder="透过铜管呼叫搭档…"
                  maxLength={240}
                />
                <button type="submit" className="btn-brass-sm" disabled={!connected}>
                  发送
                </button>
              </form>
            </div>
          ) : (
            <div className="dossier-pane">
              <div className="dossier-progress-head">
                <Sparkles size={14} />
                <span>当前目标：{role === 'A' ? actInfo.objectiveA : actInfo.objectiveB}</span>
              </div>
              <div className="dossier-scroll">
                {discoveredClueObjs.map((c) => (
                  <div key={c.id} className={`dossier-clue-item owner-${c.owner.toLowerCase()}`}>
                    <div className="dossier-clue-top">
                      <span className="clue-cat">{c.category}</span>
                      <button
                        type="button"
                        className="ping-link"
                        onClick={() => {
                          soundEngine.playPing();
                          send({
                            type: 'PING_TARGET',
                            targetType: 'board_clue',
                            targetId: c.id,
                            label: c.title
                          });
                        }}
                      >
                        标注搭档
                      </button>
                    </div>
                    <h4>{c.title}</h4>
                    <p>{c.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </aside>
      </div>

      {/* LIVE EVENT TOAST */}
      {toast && (
        <div className={`toast-banner tone-${toast.tone}`} role="status">
          <Bell size={18} />
          <div>
            <strong>{toast.title}</strong>
            {toast.detail && <p>{toast.detail}</p>}
          </div>
        </div>
      )}

      {/* CO-OP PUZZLE MODALS */}
      {openModal === 'clockSync' && (
        <ClockSyncModal
          role={role}
          roomState={roomState}
          send={send}
          onClose={() => setOpenModal(null)}
        />
      )}
      {openModal === 'tube' && (
        <PneumaticTubeModal
          role={role}
          roomState={roomState}
          send={send}
          onClose={() => setOpenModal(null)}
        />
      )}
      {openModal === 'reagentLab' && (
        <ReagentLabModal
          role={role}
          roomState={roomState}
          send={send}
          onClose={() => setOpenModal(null)}
        />
      )}
      {openModal === 'birdcageLock' && (
        <BirdcageLockModal
          role={role}
          roomState={roomState}
          send={send}
          onClose={() => setOpenModal(null)}
        />
      )}
      {openModal === 'chimeSequencer' && (
        <ChimeSequencerModal
          send={send}
          onClose={() => setOpenModal(null)}
        />
      )}
      {openModal === 'wallSafe' && (
        <WallSafeModal
          role={role}
          roomState={roomState}
          send={send}
          onClose={() => setOpenModal(null)}
        />
      )}
    </div>
  );
}
