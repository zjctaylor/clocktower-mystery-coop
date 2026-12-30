import React, { useState } from 'react';
import {
  X,
  HelpCircle,
  Send,
  Volume2,
  CheckCircle2,
  Sparkles,
  FlaskConical,
  Lock,
  Unlock,
  Clock
} from 'lucide-react';
import { HINTS, ITEMS } from '../data/caseData';
import { soundEngine } from '../utils/soundEngine';

const SYMBOLS = [
  { id: 'sun', label: '日', glyph: '☀' },
  { id: 'moon', label: '月', glyph: '☽' },
  { id: 'star', label: '星', glyph: '✦' }
];

function HintBox({ puzzleId, roomState, send }) {
  const tier = roomState.unlockedHints?.[puzzleId] || 0;
  const list = HINTS[puzzleId] || [];
  if (!list.length) return null;

  return (
    <div className="hint-strip">
      <div className="hint-header">
        <span className="hint-title">
          <HelpCircle size={15} /> 侦探提示锦囊（已解锁 {tier}/{list.length}）
        </span>
        {tier < list.length && (
          <button
            type="button"
            className="btn-ghost-sm"
            onClick={() => {
              soundEngine.playClick();
              send({ type: 'REQUEST_HINT', puzzleId });
            }}
          >
            查看第 {tier + 1} 级提示
          </button>
        )}
      </div>
      {tier > 0 && (
        <div className="hint-list">
          {list.slice(0, tier).map((text, idx) => (
            <p key={idx} className="hint-item">
              {text}
            </p>
          ))}
        </div>
      )}
    </div>
  );
}

// ---------------------------------------------------------------------------
// 1. Synchronized Clockwork & Counterweight Modal (Act I Co-op Showcase)
// ---------------------------------------------------------------------------
export function ClockSyncModal({ role, roomState, send, onClose }) {
  const cs = roomState.puzzles.clockSync;
  const pad = (n) => String(n).padStart(2, '0');

  const adjustTime = (dh, dm) => {
    soundEngine.playGearTurn();
    let total = cs.studyHour * 60 + cs.studyMinute + dh * 60 + dm;
    total = ((total % (24 * 60)) + 24 * 60) % (24 * 60);
    send({
      type: 'UPDATE_CLOCK_SYNC',
      studyHour: Math.floor(total / 60),
      studyMinute: total % 60,
      studySymbols: cs.studySymbols
    });
  };

  const cycleSymbol = (idx) => {
    soundEngine.playGearTurn();
    const order = ['sun', 'moon', 'star'];
    const next = [...cs.studySymbols];
    next[idx] = order[(order.indexOf(next[idx]) + 1) % 3];
    send({
      type: 'UPDATE_CLOCK_SYNC',
      studyHour: cs.studyHour,
      studyMinute: cs.studyMinute,
      studySymbols: next
    });
  };

  const cycleLever = (idx) => {
    soundEngine.playGearTurn();
    const next = [...cs.gearLevers];
    next[idx] = (next[idx] + 1) % 3;
    send({
      type: 'UPDATE_CLOCK_SYNC',
      gearLevers: next
    });
  };

  const hourDeg = ((cs.studyHour % 12) + cs.studyMinute / 60) * 30;
  const minDeg = cs.studyMinute * 6;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card modal-wide" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <span className="modal-kicker">双人实时联动机关 · ACT I</span>
            <h2>
              <Clock size={20} /> 落地星钟 ⇄ 机房主摆同步校准
            </h2>
          </div>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="关闭">
            <X size={20} />
          </button>
        </div>

        {cs.solved ? (
          <div className="solved-banner">
            <CheckCircle2 size={22} />
            <div>
              <strong>双摆共鸣校准完成！</strong>
              <p>星钟暗格已弹开：已同步获取【壁炉焦黑遗嘱残片】【发条旋钮乌头油膏】【钟楼维修风道】并解锁第二幕！</p>
            </div>
          </div>
        ) : (
          <p className="modal-desc">
            书房落地星钟与三楼齿轮机房的主摆配重阀机械咬合。林默需校准<strong>真实死亡时刻</strong>与<strong>三枚星象转盘</strong>，同时苏晚需在机房拉动<strong>三根配重阀</strong>至同一星象序列。
          </p>
        )}

        <div className="coop-split-grid">
          {/* LEFT: Player A Study Grandfather Clock */}
          <div className={`coop-panel ${role === 'A' ? 'panel-active' : 'panel-partner'}`}>
            <div className="panel-badge">
              <span>林默控制 · 书房星钟</span>
              {role !== 'A' && <span className="tag-muted">搭档实时视图</span>}
            </div>

            <div className="clock-dial-wrap">
              <svg viewBox="0 0 180 180" className="brass-clock-svg">
                <circle cx="90" cy="90" r="82" fill="#1E1711" stroke="#C89B54" strokeWidth="5" />
                <circle cx="90" cy="90" r="72" fill="#EFE4CC" stroke="#8C6730" strokeWidth="2" />
                {Array.from({ length: 12 }).map((_, i) => {
                  const a = (i * 30 * Math.PI) / 180;
                  return (
                    <line
                      key={i}
                      x1={90 + Math.sin(a) * 58}
                      y1={90 - Math.cos(a) * 58}
                      x2={90 + Math.sin(a) * 68}
                      y2={90 - Math.cos(a) * 68}
                      stroke="#2B1F14"
                      strokeWidth={i % 3 === 0 ? 3 : 1.5}
                    />
                  );
                })}
                <line
                  x1="90"
                  y1="90"
                  x2={90 + Math.sin((hourDeg * Math.PI) / 180) * 38}
                  y2={90 - Math.cos((hourDeg * Math.PI) / 180) * 38}
                  stroke="#1C140E"
                  strokeWidth="5"
                  strokeLinecap="round"
                />
                <line
                  x1="90"
                  y1="90"
                  x2={90 + Math.sin((minDeg * Math.PI) / 180) * 54}
                  y2={90 - Math.cos((minDeg * Math.PI) / 180) * 54}
                  stroke="#A8322D"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
                <circle cx="90" cy="90" r="6" fill="#C89B54" />
              </svg>
              <div className="digital-readout">
                {pad(cs.studyHour)} : {pad(cs.studyMinute)}
              </div>
              <div className="dial-btn-row">
                <button type="button" disabled={role !== 'A' || cs.solved} onClick={() => adjustTime(-1, 0)}>
                  -1时
                </button>
                <button type="button" disabled={role !== 'A' || cs.solved} onClick={() => adjustTime(1, 0)}>
                  +1时
                </button>
                <button type="button" disabled={role !== 'A' || cs.solved} onClick={() => adjustTime(0, -15)}>
                  -15分
                </button>
                <button type="button" disabled={role !== 'A' || cs.solved} onClick={() => adjustTime(0, 15)}>
                  +15分
                </button>
              </div>
            </div>

            <div className="symbol-row">
              {cs.studySymbols.map((symId, i) => {
                const sym = SYMBOLS.find((s) => s.id === symId) || SYMBOLS[0];
                return (
                  <button
                    key={i}
                    type="button"
                    className="brass-dial-btn"
                    disabled={role !== 'A' || cs.solved}
                    onClick={() => cycleSymbol(i)}
                  >
                    <span className="dial-slot-num">槽位 {i + 1}</span>
                    <span className="dial-glyph">{sym.glyph}</span>
                    <span className="dial-label">{sym.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* RIGHT: Player B Gear Chamber Counterweight Levers */}
          <div className={`coop-panel ${role === 'B' ? 'panel-active' : 'panel-partner'}`}>
            <div className="panel-badge">
              <span>苏晚控制 · 机房三联配重阀</span>
              {role !== 'B' && <span className="tag-muted">搭档实时视图</span>}
            </div>

            <p className="panel-subnote">
              点击拉杆在【☀ 日 / ☽ 月 / ✦ 星】三档间切换。请先在地下档案室开启「紫光鉴识灯」检视星钟蓝图获取正确顺序！
            </p>

            <div className="levers-grid">
              {cs.gearLevers.map((val, idx) => {
                const sym = SYMBOLS[val] || SYMBOLS[0];
                return (
                  <button
                    key={idx}
                    type="button"
                    className="lever-column"
                    disabled={role !== 'B' || cs.solved}
                    onClick={() => cycleLever(idx)}
                  >
                    <span className="lever-title">配重阀 {idx + 1}</span>
                    <div className="lever-track">
                      <div className={`lever-knob pos-${val}`}>
                        {sym.glyph}
                      </div>
                    </div>
                    <span className="lever-readout">{sym.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="sync-status-strip">
              <span className={`status-led ${cs.solved ? 'led-ok' : 'led-wait'}`} />
              <span>
                {cs.solved
                  ? '主辅双摆已完全共振咬合'
                  : '等待林默与苏晚双方机关同步对齐…'}
              </span>
            </div>
          </div>
        </div>

        <HintBox puzzleId="clockSync" roomState={roomState} send={send} />
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// 2. Pneumatic Capsule Tube Transfer Modal
// ---------------------------------------------------------------------------
export function PneumaticTubeModal({ role, roomState, send, onClose }) {
  const pneu = roomState.puzzles.pneumatic;
  const myItems = role === 'A' ? pneu.inventoryA : pneu.inventoryB;
  const partnerItems = role === 'A' ? pneu.inventoryB : pneu.inventoryA;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <span className="modal-kicker">跨翼物理通道 · PNEUMATIC TUBE</span>
            <h2>
              <Send size={19} /> 黄铜气动传送暗管
            </h2>
          </div>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="关闭">
            <X size={20} />
          </button>
        </div>

        <p className="modal-desc">
          这条黄铜暗管连接主楼书房与地下钟楼档案室。你可以将随身物证装入压缩胶囊，实时传送给搭档进行鉴识或开锁！
        </p>

        <div className="tube-columns">
          <div className="tube-box">
            <h3>我方持有物证（{role === 'A' ? '林默' : '苏晚'}）</h3>
            {myItems.length === 0 ? (
              <p className="empty-muted">暂无可发射物证。探索书房茶杯或完成毒理鉴识后即可获得！</p>
            ) : (
              myItems.map((itemId) => {
                const item = ITEMS[itemId] || { name: itemId, desc: '' };
                return (
                  <div key={itemId} className="tube-item-card">
                    <div>
                      <strong>{item.name}</strong>
                      <p>{item.desc}</p>
                    </div>
                    <button
                      type="button"
                      className="btn-brass"
                      onClick={() => {
                        soundEngine.playPneumaticTube();
                        send({ type: 'SEND_TUBE_ITEM', itemId, itemName: item.name });
                      }}
                    >
                      <Send size={14} /> 发射给搭档
                    </button>
                  </div>
                );
              })
            )}
          </div>

          <div className="tube-box">
            <h3>搭档持有物证（{role === 'A' ? '苏晚' : '林默'}）</h3>
            {partnerItems.length === 0 ? (
              <p className="empty-muted">搭档当前未持有暗管物证。</p>
            ) : (
              partnerItems.map((itemId) => {
                const item = ITEMS[itemId] || { name: itemId, desc: '' };
                return (
                  <div key={itemId} className="tube-item-card partner">
                    <div>
                      <strong>{item.name}</strong>
                      <p>{item.desc}</p>
                    </div>
                    <span className="pill-teal">在搭档手中</span>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {pneu.transfers.length > 0 && (
          <div className="transfer-log">
            <h4>传送记录</h4>
            {pneu.transfers.slice(-4).map((t, idx) => (
              <div key={idx} className="transfer-row">
                <span>{t.from === 'A' ? '林默' : '苏晚'} → {t.to === 'A' ? '林默' : '苏晚'}</span>
                <strong>{ITEMS[t.itemId]?.name || t.itemId}</strong>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// 3. Forensic Reagent Lab Modal (Player B Toxicology Mini-Game)
// ---------------------------------------------------------------------------
const REAGENTS = [
  {
    id: 'silver_nitrate',
    name: '硝酸银试剂',
    formula: 'AgNO₃',
    purpose: '检验氰化物 / 卤素毒物',
    teaReaction: '无白色浑浊，无苦杏仁氰离子反应（阴性）',
    swabReaction: '无沉淀变化（阴性）',
    color: '#5C9EA0'
  },
  {
    id: 'dragendorff',
    name: '碘化铋钾试剂',
    formula: 'Dragendorff',
    purpose: '检验植物生物碱（乌头碱等剧毒）',
    teaReaction: '仅极微弱混浊（可忽略）',
    swabReaction: '瞬间析出浓烈橙红色沉淀！强阳性：高纯度乌头碱！',
    color: '#D65A31'
  },
  {
    id: 'ferric_chloride',
    name: '三氯化铁试剂',
    formula: 'FeCl₃',
    purpose: '检验酚类与温和安眠草药成分',
    teaReaction: '呈现温和蓝紫色（阳性：低剂量安眠药「夜安散」，不致死）',
    swabReaction: '无明显显色',
    color: '#C79B32'
  }
];

export function ReagentLabModal({ role, roomState, send, onClose }) {
  const lab = roomState.puzzles.reagentLab;
  const [selectedDiag, setSelectedDiag] = useState(lab.diagnosis || '');
  const [wrongMsg, setWrongMsg] = useState('');

  const handleSubmit = () => {
    if (!selectedDiag) return;
    if (!lab.testedReagents.includes('dragendorff')) {
      soundEngine.playError();
      setWrongMsg('请先使用「碘化铋钾试剂」检验生物碱显色结果后再提交鉴识结论！');
      return;
    }
    if (selectedDiag !== 'dual_poison') {
      soundEngine.playError();
      setWrongMsg('显色证据不支持该结论！请对照茶汤与发条旋钮两张玻片的显色反应重新判断。');
    } else {
      setWrongMsg('');
    }
    send({ type: 'SUBMIT_REAGENT_DIAGNOSIS', diagnosis: selectedDiag });
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card modal-wide" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <span className="modal-kicker">地下鉴识台 · TOXICOLOGY LAB</span>
            <h2>
              <FlaskConical size={20} /> 残茶与发条旋钮 · 化学显色毒理检验
            </h2>
          </div>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="关闭">
            <X size={20} />
          </button>
        </div>

        {!lab.receivedSample ? (
          <div className="waiting-box">
            <FlaskConical size={32} />
            <h3>等待现场样本送达</h3>
            <p>
              请通知主楼的<strong>林默</strong>勘查书房【倾覆青瓷茶杯】采集样本管，再通过<strong>气动传送暗管</strong>发射到地下档案室！
            </p>
          </div>
        ) : (
          <>
            {lab.solved && (
              <div className="solved-banner">
                <CheckCircle2 size={22} />
                <div>
                  <strong>毒理鉴定完成！</strong>
                  <p>已生成【毒理显色鉴定报告】并同步至共享推理墙，你也可以通过气动暗管将签封报告发回给林默。</p>
                </div>
              </div>
            )}

            <div className="reagent-grid">
              {REAGENTS.map((r) => {
                const tested = lab.testedReagents.includes(r.id);
                return (
                  <div key={r.id} className={`reagent-card ${tested ? 'tested' : ''}`}>
                    <div className="reagent-top">
                      <span className="reagent-dot" style={{ background: r.color }} />
                      <div>
                        <strong>{r.name}</strong>
                        <small>{r.formula} · {r.purpose}</small>
                      </div>
                    </div>
                    <button
                      type="button"
                      className="btn-outline"
                      disabled={role !== 'B' || tested || lab.solved}
                      onClick={() => {
                        soundEngine.playClick();
                        send({ type: 'TEST_REAGENT', reagentId: r.id });
                      }}
                    >
                      {tested ? '已滴定显色' : '滴加测试双玻片'}
                    </button>
                    {tested && (
                      <div className="reaction-box">
                        <div>
                          <span className="rx-label">玻片A（残茶）：</span>
                          <span>{r.teaReaction}</span>
                        </div>
                        <div>
                          <span className="rx-label">玻片B（旋钮油膏）：</span>
                          <span className={r.id === 'dragendorff' ? 'rx-danger' : ''}>{r.swabReaction}</span>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {!lab.solved && (
              <div className="diag-section">
                <h4>根据显色反应提交最终毒理结论：</h4>
                <div className="diag-options">
                  {[
                    { id: 'tea_cyanide', text: '青瓷茶杯被直接投下剧毒氰化物，茶水为唯一致死源' },
                    { id: 'sleeping_only', text: '仅检测出安眠药「夜安散」，系过量服药意外身亡' },
                    { id: 'dual_poison', text: '双层手法：茶中仅含低剂量安眠药「夜安散」，发条旋钮上的高纯度「乌头碱」油膏才是致命接触毒！' }
                  ].map((opt) => (
                    <label key={opt.id} className={`radio-card ${selectedDiag === opt.id ? 'selected' : ''}`}>
                      <input
                        type="radio"
                        name="diag"
                        disabled={role !== 'B'}
                        checked={selectedDiag === opt.id}
                        onChange={() => setSelectedDiag(opt.id)}
                      />
                      <span>{opt.text}</span>
                    </label>
                  ))}
                </div>
                {wrongMsg && <p className="error-inline">{wrongMsg}</p>}
                <button
                  type="button"
                  className="btn-brass"
                  disabled={role !== 'B' || !selectedDiag}
                  onClick={handleSubmit}
                >
                  签发正式毒理鉴定报告
                </button>
              </div>
            )}
          </>
        )}

        <HintBox puzzleId="reagentLab" roomState={roomState} send={send} />
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// 4. Conservatory Brass Birdcage Padlock Modal (Player A, Code from B's Ledger)
// ---------------------------------------------------------------------------
const LETTERS = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'M', 'S', 'X'];
const DIGITS_STR = ['1', '2', '3', '4', '5', '6', '7', '8', '9'];

export function BirdcageLockModal({ role, roomState, send, onClose }) {
  const bc = roomState.puzzles.birdcageLock;

  const stepWheel = (idx, dir) => {
    soundEngine.playGearTurn();
    const pool = idx < 2 ? LETTERS : DIGITS_STR;
    const cur = pool.indexOf(bc.dial[idx]);
    const nextVal = pool[((cur < 0 ? 0 : cur) + dir + pool.length) % pool.length];
    const next = [...bc.dial];
    next[idx] = nextVal;
    send({ type: 'UPDATE_BIRDCAGE_LOCK', dial: next });
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <span className="modal-kicker">玻璃花房机关 · CONSERVATORY LOCK</span>
            <h2>
              {bc.solved ? <Unlock size={20} /> : <Lock size={20} />} 黄铜鸟笼三联暗锁
            </h2>
          </div>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="关闭">
            <X size={20} />
          </button>
        </div>

        {bc.solved ? (
          <div className="solved-banner">
            <CheckCircle2 size={22} />
            <div>
              <strong>鸟笼暗锁已弹开！</strong>
              <p>内藏【染锈的银质「夜安散」瓶盖】与乌头草残留，已同步至共享推理墙！</p>
            </div>
          </div>
        ) : (
          <p className="modal-desc">
            铜锁上刻着一朵乌头草花纹。请向地下档案室的<strong>苏晚</strong>询问《温室药草编目》中紫色乌头草的三位登记代号！
          </p>
        )}

        <div className="tumbler-row">
          {bc.dial.map((val, idx) => (
            <div key={idx} className="tumbler-col">
              <button
                type="button"
                disabled={role !== 'A' || bc.solved}
                onClick={() => stepWheel(idx, 1)}
              >
                ▲
              </button>
              <div className="tumbler-display">{val}</div>
              <button
                type="button"
                disabled={role !== 'A' || bc.solved}
                onClick={() => stepWheel(idx, -1)}
              >
                ▼
              </button>
            </div>
          ))}
        </div>

        <HintBox puzzleId="birdcageLock" roomState={roomState} send={send} />
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// 5. Clocktower Chime Sequencer Modal (Player B plays resonant bells live!)
// ---------------------------------------------------------------------------
export function ChimeSequencerModal({ send, onClose }) {
  const [recent, setRecent] = useState([]);

  const ring = (note, title) => {
    soundEngine.playChime(note);
    send({ type: 'PLAY_CHIME_NOTE', note });
    setRecent((prev) => [...prev.slice(-5), `${note}（${title}）`]);
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <span className="modal-kicker">钟楼声纹共鸣 · CHIME SEQUENCER</span>
            <h2>
              <Volume2 size={20} /> 三钟共鸣乐谱与试敲台
            </h2>
          </div>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="关闭">
            <X size={20} />
          </button>
        </div>

        <div className="parchment-quote">
          <strong>顾明远手写乐谱残页：</strong>
          <p>「启柜之律，须先合<strong>火案之年（1918）</strong>，再依三声共振——</p>
          <p className="quote-highlight">先清越【G · 高音铜钟】，次悠扬【E · 中音银钟】，终沉厚【C · 低音金钟】。」</p>
        </div>

        <p className="modal-desc">
          点击下方铜钟可实时敲响共鸣——<strong>书房中的林默也能同步听到钟声</strong>！请将四位年份与三音顺序告知林默开启油画后保险柜。
        </p>

        <div className="bells-row">
          {[
            { note: 'G', title: '高音铜钟', tone: '清越 · 784Hz' },
            { note: 'E', title: '中音银钟', tone: '悠扬 · 659Hz' },
            { note: 'C', title: '低音金钟', tone: '沉厚 · 523Hz' }
          ].map((b) => (
            <button
              key={b.note}
              type="button"
              className="bell-btn"
              onClick={() => ring(b.note, b.title)}
            >
              <span className="bell-note">{b.note}</span>
              <strong>{b.title}</strong>
              <small>{b.tone}</small>
            </button>
          ))}
        </div>

        {recent.length > 0 && (
          <div className="chime-trail">最近敲响：{recent.join(' → ')}</div>
        )}
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// 6. Study Wall Safe Modal (Player A, Year 1918 + Chimes G-E-C)
// ---------------------------------------------------------------------------
export function WallSafeModal({ role, roomState, send, onClose }) {
  const safe = roomState.puzzles.wallSafe;
  const [feedback, setFeedback] = useState('');

  const stepDigit = (idx, dir) => {
    soundEngine.playGearTurn();
    const next = [...safe.digits];
    next[idx] = (next[idx] + dir + 10) % 10;
    setFeedback('');
    send({ type: 'UPDATE_WALL_SAFE', digits: next, chimes: safe.chimes });
  };

  const pushChime = (note) => {
    soundEngine.playChime(note);
    const filled = safe.chimes.filter(Boolean);
    const nextArr = filled.length >= 3 ? [note, '', ''] : [...filled, note];
    while (nextArr.length < 3) nextArr.push('');
    setFeedback('');
    send({ type: 'UPDATE_WALL_SAFE', digits: safe.digits, chimes: nextArr });
  };

  const tryOpen = () => {
    soundEngine.playClick();
    if (safe.digits.join('') !== '1918' || safe.chimes.join('-') !== 'G-E-C') {
      soundEngine.playError();
      setFeedback('锁芯纹丝不动！请核对档案室的【旧案年份】与齿轮机房的【三音共鸣顺序】。');
    }
    send({ type: 'UPDATE_WALL_SAFE', digits: safe.digits, chimes: safe.chimes, attemptSubmit: true });
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card modal-wide" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <span className="modal-kicker">油画背后暗格 · BRASS WALL SAFE</span>
            <h2>
              <Sparkles size={20} /> 顾明远机密黄铜保险柜
            </h2>
          </div>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="关闭">
            <X size={20} />
          </button>
        </div>

        {safe.solved ? (
          <div className="solved-banner">
            <CheckCircle2 size={22} />
            <div>
              <strong>黄铜保险柜已开启！</strong>
              <p>已取得【顾明远亲笔真遗嘱副本】与【1918星钟厂火案密档】！快前往「嫌疑人讯问」与「共享推理墙」揭开真相！</p>
            </div>
          </div>
        ) : (
          <p className="modal-desc">
            需要同时输入<strong>四位年份密码</strong>（由苏晚在档案室密账书架查得）并依序敲击<strong>三枚共鸣音栓</strong>（由苏晚在齿轮机房破译）。
          </p>
        )}

        <div className="safe-layout">
          <div className="safe-block">
            <h4>一、四位历史年份滚轮</h4>
            <div className="tumbler-row compact">
              {safe.digits.map((d, i) => (
                <div key={i} className="tumbler-col">
                  <button type="button" disabled={role !== 'A' || safe.solved} onClick={() => stepDigit(i, 1)}>
                    ▲
                  </button>
                  <div className="tumbler-display">{d}</div>
                  <button type="button" disabled={role !== 'A' || safe.solved} onClick={() => stepDigit(i, -1)}>
                    ▼
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="safe-block">
            <h4>二、三音共鸣栓（依次点按）</h4>
            <div className="chime-slots">
              {safe.chimes.map((c, i) => (
                <div key={i} className={`chime-slot ${c ? 'filled' : ''}`}>
                  {c || `第${i + 1}音`}
                </div>
              ))}
            </div>
            <div className="chime-pad">
              {['G', 'E', 'C'].map((note) => (
                <button
                  key={note}
                  type="button"
                  className="btn-outline"
                  disabled={role !== 'A' || safe.solved}
                  onClick={() => pushChime(note)}
                >
                  敲击 {note} 音栓
                </button>
              ))}
            </div>
          </div>
        </div>

        {feedback && <p className="error-inline">{feedback}</p>}

        {!safe.solved && (
          <div className="modal-actions-end">
            <button
              type="button"
              className="btn-brass"
              disabled={role !== 'A'}
              onClick={tryOpen}
            >
              扳动黄铜门栓开柜
            </button>
          </div>
        )}

        <HintBox puzzleId="wallSafe" roomState={roomState} send={send} />
      </div>
    </div>
  );
}
