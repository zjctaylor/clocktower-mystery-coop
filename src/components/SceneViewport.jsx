import React, { useEffect, useState } from 'react';
import {
  Eye,
  Flashlight,
  Search,
  Lock,
  CheckCircle2,
  MapPin,
  Send,
  Sparkles,
  Compass
} from 'lucide-react';
import { ROOMS } from '../data/caseData';
import { ArchiveSceneSVG, MechanismSceneSVG } from './IllustratedRooms';
import { soundEngine } from '../utils/soundEngine';

export function SceneViewport({
  role,
  roomState,
  activeRoomId,
  onSelectRoom,
  send,
  onOpenModal
}) {
  const [toolActive, setToolActive] = useState(false);
  const [cursorPos, setCursorPos] = useState({ x: 50, y: 50, inside: false });
  const [inspectDialog, setInspectDialog] = useState(null);

  useEffect(() => {
    setInspectDialog(null);
    setToolActive(false);
  }, [role]);

  const myRooms = Object.values(ROOMS).filter((r) => r.owner === role);
  const room = ROOMS[activeRoomId] || myRooms[0];

  const isUV = role === 'B' && toolActive;
  const isLoupe = role === 'A' && toolActive;

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setCursorPos({ x, y, inside: true });
  };

  const handleHotspotClick = (hs) => {
    soundEngine.playClick();

    // Special UV check for the Archive drafting table blueprint
    if (hs.action === 'inspect_uv' && !isUV) {
      setInspectDialog({
        title: hs.label,
        subtitle: '普通光线下仅见泛黄星钟草图',
        text: '图面用铅笔绘着双摆星钟的外形，似乎还残留着极淡的化学药水涂痕……请点击右上角开启【紫光鉴识灯】后再检视制图桌蓝图！',
        needUv: true
      });
      return;
    }

    // Record inspection & grant clue/item immediately if attached
    if (hs.clueId || hs.itemId) {
      send({
        type: 'INSPECT_HOTSPOT',
        hotspotId: hs.id,
        clueId: hs.clueId || null,
        itemId: hs.itemId || null,
        label: hs.clueTitle || hs.label
      });
    }

    // Launch interactive puzzle modal or show detailed forensic narrative
    if (hs.action === 'puzzle_clock') {
      onOpenModal('clockSync');
      return;
    }
    if (hs.action === 'puzzle_safe') {
      onOpenModal('wallSafe');
      return;
    }
    if (hs.action === 'puzzle_birdcage') {
      onOpenModal('birdcageLock');
      return;
    }
    if (hs.action === 'puzzle_lab') {
      onOpenModal('reagentLab');
      return;
    }
    if (hs.action === 'puzzle_chime') {
      onOpenModal('chimeSequencer');
      return;
    }
    if (hs.action === 'open_tube') {
      onOpenModal('tube');
      return;
    }

    setInspectDialog({
      title: hs.label,
      subtitle: hs.subtitle,
      text: hs.inspectText,
      clueId: hs.clueId,
      itemId: hs.itemId
    });
  };

  const isSolvedHotspot = (hs) => {
    if (hs.action === 'puzzle_clock') return roomState.puzzles.clockSync.solved;
    if (hs.action === 'puzzle_safe') return roomState.puzzles.wallSafe.solved;
    if (hs.action === 'puzzle_birdcage') return roomState.puzzles.birdcageLock.solved;
    if (hs.action === 'puzzle_lab') return roomState.puzzles.reagentLab.solved;
    return Boolean(roomState.inspectedHotspots?.[hs.id]);
  };

  return (
    <div className="viewport-shell">
      {/* Room Switcher & Detective Tool Bar */}
      <div className="viewport-topbar">
        <div className="room-tabs">
          {myRooms.map((r) => {
            const locked = roomState.act < r.actRequired;
            return (
              <button
                key={r.id}
                type="button"
                disabled={locked}
                className={`room-tab-btn ${room.id === r.id ? 'active' : ''} ${locked ? 'locked' : ''}`}
                onClick={() => {
                  soundEngine.playClick();
                  onSelectRoom(r.id);
                  setInspectDialog(null);
                }}
              >
                {locked ? <Lock size={14} /> : <Compass size={14} />}
                <span>{r.name}</span>
                {locked && <small>（第二幕解锁）</small>}
              </button>
            );
          })}
        </div>

        <div className="tool-controls">
          {role === 'A' ? (
            <button
              type="button"
              className={`tool-toggle-btn ${isLoupe ? 'active-amber' : ''}`}
              onClick={() => {
                soundEngine.playClick();
                setToolActive((v) => !v);
                send({ type: 'SET_PRESENCE', activeTool: !isLoupe ? 'loupe' : 'none' });
              }}
            >
              <Search size={15} />
              <span>{isLoupe ? '黄铜放大镜：开启' : '开启黄铜放大镜'}</span>
            </button>
          ) : (
            <button
              type="button"
              className={`tool-toggle-btn ${isUV ? 'active-teal' : ''}`}
              onClick={() => {
                soundEngine.playClick();
                setToolActive((v) => !v);
                send({ type: 'SET_PRESENCE', activeTool: !isUV ? 'uv_lamp' : 'none' });
              }}
            >
              <Flashlight size={15} />
              <span>{isUV ? '紫光鉴识灯：照射中' : '开启紫光鉴识灯'}</span>
            </button>
          )}
        </div>
      </div>

      {/* Main Illustrated Interactive Canvas */}
      <div
        className={`scene-stage ${isUV ? 'uv-mode' : ''} ${isLoupe ? 'loupe-mode' : ''}`}
        onMouseMove={handleMouseMove}
        onMouseLeave={() => setCursorPos((p) => ({ ...p, inside: false }))}
      >
        {room.type === 'image' ? (
          <img
            src={room.src}
            alt={room.name}
            className="scene-img-art"
            draggable="false"
          />
        ) : room.id === 'archive' ? (
          <ArchiveSceneSVG uvActive={isUV} />
        ) : (
          <MechanismSceneSVG clockSolved={roomState.puzzles.clockSync.solved} />
        )}

        {/* Subtle Rain Overlay for Manor Windows/Conservatory */}
        {(room.id === 'study' || room.id === 'conservatory') && (
          <div className="rain-veil" aria-hidden="true" />
        )}

        {/* Interactive Tool Lens Following Cursor */}
        {cursorPos.inside && isUV && (
          <div
            className="uv-beam-cursor"
            style={{ left: `${cursorPos.x}%`, top: `${cursorPos.y}%` }}
            aria-hidden="true"
          />
        )}
        {cursorPos.inside && isLoupe && (
          <div
            className="loupe-ring-cursor"
            style={{ left: `${cursorPos.x}%`, top: `${cursorPos.y}%` }}
            aria-hidden="true"
          />
        )}

        {/* Scene Corner Plate */}
        <div className="scene-plaque">
          <span className="plaque-en">{room.enName}</span>
          <h2>{room.name}</h2>
          <span className="plaque-tag">{room.ambientTag}</span>
        </div>

        {/* Clickable Landmarks / Hotspots */}
        {room.hotspots.map((hs) => {
          const done = isSolvedHotspot(hs);
          const isPuzzle = hs.action.startsWith('puzzle_') || hs.action === 'open_tube';
          return (
            <button
              key={hs.id}
              type="button"
              className={`hotspot-marker ${done ? 'inspected' : ''} ${isPuzzle ? 'puzzle-node' : ''} ${hs.align === 'left' ? 'align-left' : ''}`}
              style={{ left: `${hs.x}%`, top: `${hs.y}%` }}
              onClick={() => handleHotspotClick(hs)}
            >
              <span className="hotspot-pulse" />
              <span className="hotspot-core">
                {done ? <CheckCircle2 size={14} /> : isPuzzle ? <Sparkles size={14} /> : <Eye size={14} />}
              </span>
              <span className="hotspot-label">
                <strong>{hs.label}</strong>
                <small>{hs.subtitle}</small>
              </span>
            </button>
          );
        })}

        {/* Floating Narrative Inspection Drawer at bottom of scene */}
        {inspectDialog && (
          <div className="inspect-drawer">
            <div className="inspect-drawer-content">
              <div className="inspect-title-row">
                <span className="modal-kicker">现场勘查记录</span>
                <h3>{inspectDialog.title}</h3>
                <span className="inspect-sub">{inspectDialog.subtitle}</span>
              </div>
              <p>{inspectDialog.text}</p>
            </div>
            <div className="inspect-drawer-actions">
              {inspectDialog.needUv && (
                <button
                  type="button"
                  className="btn-teal"
                  onClick={() => {
                    soundEngine.playClick();
                    setToolActive(true);
                    setInspectDialog(null);
                  }}
                >
                  <Flashlight size={15} /> 立即打开紫光灯
                </button>
              )}
              {inspectDialog.itemId && (
                <button
                  type="button"
                  className="btn-brass"
                  onClick={() => {
                    setInspectDialog(null);
                    onOpenModal('tube');
                  }}
                >
                  <Send size={14} /> 打开气动暗管发给搭档
                </button>
              )}
              {inspectDialog.clueId && (
                <button
                  type="button"
                  className="btn-outline-sm"
                  onClick={() => {
                    soundEngine.playPing();
                    send({
                      type: 'PING_TARGET',
                      targetType: 'board_clue',
                      targetId: inspectDialog.clueId,
                      label: inspectDialog.title
                    });
                  }}
                >
                  <MapPin size={14} /> 标注给搭档
                </button>
              )}
              <button
                type="button"
                className="btn-ghost-sm"
                onClick={() => setInspectDialog(null)}
              >
                收起
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Room Footer Caption */}
      <div className="scene-caption-bar">
        <p>{room.description}</p>
      </div>
    </div>
  );
}
