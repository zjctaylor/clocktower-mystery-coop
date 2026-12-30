import React, { useRef, useState } from 'react';
import { Link2, MapPin, StickyNote, Trash2, Sparkles, CheckCircle2 } from 'lucide-react';
import { CLUES, DEDUCTION_PAIRS } from '../data/caseData';
import { soundEngine } from '../utils/soundEngine';

export function DeductionBoard({ role, roomState, send, activePing }) {
  const boardRef = useRef(null);
  const [dragging, setDragging] = useState(null);
  const [localPos, setLocalPos] = useState({});
  const [linkStart, setLinkStart] = useState(null);
  const [noteInput, setNoteInput] = useState('');
  const [selectedClue, setSelectedClue] = useState(null);

  const clues = roomState.discoveredClues
    .map((id) => CLUES[id])
    .filter(Boolean);

  const getPos = (id, idx) => {
    if (localPos[id]) return localPos[id];
    if (roomState.board.nodes?.[id]) return roomState.board.nodes[id];
    return { x: 80 + (idx % 4) * 230, y: 70 + Math.floor(idx / 4) * 160 };
  };

  const handlePointerDown = (e, id, idx) => {
    if (e.target.closest('button')) return;
    if (linkStart) {
      if (linkStart !== id) {
        soundEngine.playClick();
        send({ type: 'BOARD_ADD_LINK', from: linkStart, to: id });
      }
      setLinkStart(null);
      return;
    }
    const rect = boardRef.current?.getBoundingClientRect();
    if (!rect) return;
    const pos = getPos(id, idx);
    setDragging({
      id,
      offsetX: e.clientX - rect.left - pos.x,
      offsetY: e.clientY - rect.top - pos.y
    });
  };

  const handlePointerMove = (e) => {
    if (!dragging || !boardRef.current) return;
    const rect = boardRef.current.getBoundingClientRect();
    const x = Math.max(16, Math.min(rect.width - 210, e.clientX - rect.left - dragging.offsetX));
    const y = Math.max(16, Math.min(rect.height - 120, e.clientY - rect.top - dragging.offsetY));
    setLocalPos((prev) => ({ ...prev, [dragging.id]: { x, y } }));
  };

  const handlePointerUp = () => {
    if (!dragging) return;
    const pos = localPos[dragging.id];
    if (pos) {
      send({ type: 'BOARD_MOVE_NODE', nodeId: dragging.id, x: Math.round(pos.x), y: Math.round(pos.y) });
    }
    setDragging(null);
  };

  const addNote = (e) => {
    e.preventDefault();
    if (!noteInput.trim()) return;
    soundEngine.playClick();
    send({
      type: 'BOARD_ADD_NOTE',
      text: noteInput.trim(),
      x: 90 + Math.floor(Math.random() * 520),
      y: 380 + Math.floor(Math.random() * 140)
    });
    setNoteInput('');
  };

  const unlockedDeductions = roomState.board.deductions || [];

  return (
    <div className="board-wrapper">
      {/* Top Toolbar & Core Deduction Progress */}
      <div className="board-toolbar">
        <div className="board-status-group">
          <div className="deduction-counter">
            <Sparkles size={16} />
            <span>
              核心推论还原：<strong>{unlockedDeductions.length} / {DEDUCTION_PAIRS.length}</strong>
            </span>
          </div>
          <span className="board-tip">
            {linkStart
              ? `红线牵引中：请点击另一张线索卡片完成串联（再次点击取消）`
              : '拖拽卡片调整布局；点击卡片上方「红线」将两条互相关联的线索连结，触发核心真相推论！'}
          </span>
        </div>

        <form className="note-form" onSubmit={addNote}>
          <input
            type="text"
            value={noteInput}
            onChange={(e) => setNoteInput(e.target.value)}
            placeholder="写一张共享便签钉在墙上…"
            maxLength={100}
          />
          <button type="submit" className="btn-outline-sm">
            <StickyNote size={14} /> 钉便签
          </button>
        </form>
      </div>

      {/* Core Deductions Summary Strip */}
      <div className="deductions-strip">
        {DEDUCTION_PAIRS.map((d) => {
          const done = unlockedDeductions.includes(d.id);
          return (
            <div key={d.id} className={`deduction-chip ${done ? 'unlocked' : ''}`}>
              <CheckCircle2 size={14} />
              <div>
                <strong>{done ? d.title : '未串联核心推论'}</strong>
                <small>{done ? d.summary : '尝试把互相关联的两条关键线索用红线连起来'}</small>
              </div>
            </div>
          );
        })}
      </div>

      {/* Interactive Corkboard Canvas */}
      <div
        ref={boardRef}
        className={`corkboard-surface ${linkStart ? 'linking-mode' : ''}`}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerLeave={handlePointerUp}
      >
        {/* SVG Crimson Yarn Threads */}
        <svg className="yarn-layer" aria-hidden="true">
          {(roomState.board.links || []).map((lnk) => {
            const p1 = getPos(lnk.from, 0);
            const p2 = getPos(lnk.to, 1);
            const x1 = p1.x + 102;
            const y1 = p1.y + 14;
            const x2 = p2.x + 102;
            const y2 = p2.y + 14;
            const midX = (x1 + x2) / 2;
            const midY = (y1 + y2) / 2 + 28;
            const isVerified = Boolean(lnk.verified);

            return (
              <g key={lnk.id}>
                <path
                  d={`M ${x1} ${y1} Q ${midX} ${midY} ${x2} ${y2}`}
                  fill="none"
                  stroke={isVerified ? '#E4BE7B' : '#B83630'}
                  strokeWidth={isVerified ? 3.5 : 2.4}
                  strokeDasharray={isVerified ? 'none' : '6 3'}
                  opacity="0.92"
                />
                {lnk.label && (
                  <g
                    transform={`translate(${midX}, ${midY - 8})`}
                    className="yarn-label-group"
                  >
                    <rect x="-66" y="-12" width="132" height="22" rx="4" fill="#1C1510" stroke="#E4BE7B" strokeWidth="1.2" />
                    <text x="0" y="3" textAnchor="middle" fill="#F2D79B" fontSize="11" fontWeight="600">
                      {lnk.label}
                    </text>
                  </g>
                )}
              </g>
            );
          })}
        </svg>

        {/* Clue Index Cards */}
        {clues.map((clue, idx) => {
          const pos = getPos(clue.id, idx);
          const isPinged = activePing?.targetType === 'board_clue' && activePing?.targetId === clue.id;
          const isSource = linkStart === clue.id;

          return (
            <div
              key={clue.id}
              className={`clue-pin-card owner-${clue.owner.toLowerCase()} ${isSource ? 'is-linking' : ''} ${isPinged ? 'is-pinged' : ''}`}
              style={{ left: `${pos.x}px`, top: `${pos.y}px` }}
              onPointerDown={(e) => handlePointerDown(e, clue.id, idx)}
            >
              <div className="pin-head" />
              <div className="clue-pin-header">
                <span className="clue-cat">{clue.category}</span>
                <div className="clue-pin-actions">
                  <button
                    type="button"
                    title="拉红线关联另一条线索"
                    className={isSource ? 'active-btn' : ''}
                    onClick={(e) => {
                      e.stopPropagation();
                      soundEngine.playClick();
                      setLinkStart((cur) => (cur === clue.id ? null : clue.id));
                    }}
                  >
                    <Link2 size={13} />
                  </button>
                  <button
                    type="button"
                    title="呼叫搭档注意这条线索"
                    onClick={(e) => {
                      e.stopPropagation();
                      soundEngine.playPing();
                      send({
                        type: 'PING_TARGET',
                        targetType: 'board_clue',
                        targetId: clue.id,
                        label: clue.title
                      });
                    }}
                  >
                    <MapPin size={13} />
                  </button>
                </div>
              </div>
              <h4 onClick={() => setSelectedClue(clue)}>{clue.title}</h4>
              <p onClick={() => setSelectedClue(clue)}>{clue.short}</p>
            </div>
          );
        })}

        {/* Pinned Sticky Notes */}
        {(roomState.board.notes || []).map((note) => (
          <div
            key={note.id}
            className={`sticky-note color-${note.color || 'amber'}`}
            style={{ left: `${note.x}px`, top: `${note.y}px` }}
          >
            <div className="sticky-head">
              <span>{note.by === 'SYSTEM' ? '案件备忘' : note.by === 'A' ? '林默批注' : '苏晚批注'}</span>
              {note.by !== 'SYSTEM' && (
                <button
                  type="button"
                  onClick={() => send({ type: 'BOARD_DELETE_NOTE', noteId: note.id })}
                  aria-label="删除便签"
                >
                  <Trash2 size={12} />
                </button>
              )}
            </div>
            <p>{note.text}</p>
          </div>
        ))}
      </div>

      {/* Existing Links Quick Manage + Detail Modal */}
      {(roomState.board.links || []).length > 0 && (
        <div className="links-bar">
          <span>已连红线：</span>
          {roomState.board.links.map((l) => (
            <span key={l.id} className={`link-tag ${l.verified ? 'verified' : ''}`}>
              {CLUES[l.from]?.title.slice(0, 8)} ⇄ {CLUES[l.to]?.title.slice(0, 8)}
              {!l.verified && (
                <button type="button" onClick={() => send({ type: 'BOARD_REMOVE_LINK', linkId: l.id })}>
                  ×
                </button>
              )}
            </span>
          ))}
        </div>
      )}

      {selectedClue && (
        <div className="modal-backdrop" onClick={() => setSelectedClue(null)}>
          <div className="modal-card modal-narrow" onClick={(e) => e.stopPropagation()}>
            <span className="modal-kicker">卷宗详录 · {selectedClue.category}</span>
            <h3 style={{ margin: '6px 0 12px' }}>{selectedClue.title}</h3>
            <p className="clue-full-detail">{selectedClue.detail}</p>
            <div className="modal-actions-end">
              <button
                type="button"
                className="btn-outline"
                onClick={() => {
                  soundEngine.playPing();
                  send({
                    type: 'PING_TARGET',
                    targetType: 'board_clue',
                    targetId: selectedClue.id,
                    label: selectedClue.title
                  });
                  setSelectedClue(null);
                }}
              >
                <MapPin size={14} /> 标注给搭档
              </button>
              <button type="button" className="btn-brass" onClick={() => setSelectedClue(null)}>
                收起卷宗
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
