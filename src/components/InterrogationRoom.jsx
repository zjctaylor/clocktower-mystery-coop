import React, { useState } from 'react';
import { MessageSquareQuote, ShieldAlert, CheckCircle2, HelpCircle, Gavel } from 'lucide-react';
import { CLUES, HINTS, SUSPECTS } from '../data/caseData';
import { CharacterPortrait } from './Portraits';
import { soundEngine } from '../utils/soundEngine';

export function InterrogationRoom({ roomState, send }) {
  const [selectedId, setSelectedId] = useState(SUSPECTS[0].id);
  const [presentingStmt, setPresentingStmt] = useState(null);
  const [missNotice, setMissNotice] = useState('');

  const suspect = SUSPECTS.find((s) => s.id === selectedId) || SUSPECTS[0];
  const askedTopics = roomState.interrogation.asked?.[suspect.id] || [];
  const brokenLies = roomState.interrogation.brokenLies || [];
  const isSuspectBroken = suspect.lieId && brokenLies.includes(suspect.lieId);
  const hintTier = roomState.unlockedHints?.interrogation || 0;

  const discoveredClues = roomState.discoveredClues
    .map((id) => CLUES[id])
    .filter(Boolean);

  const handlePresent = (clueId) => {
    if (!presentingStmt) return;
    soundEngine.playClick();
    setMissNotice('');
    send({
      type: 'PRESENT_CONTRADICTION',
      suspectId: suspect.id,
      statementId: presentingStmt.id,
      clueId
    });
    // Optimistically check locally only for feedback text; server stays authoritative
    setPresentingStmt(null);
  };

  return (
    <div className="interrogation-layout">
      {/* Left Suspect Roster */}
      <aside className="suspect-roster">
        <div className="roster-header">
          <h3>庄园留宿者档案</h3>
          <span className="pill-crimson">已击破谎言 {brokenLies.length} / 3</span>
        </div>

        <div className="suspect-list">
          {SUSPECTS.map((s) => {
            const broken = s.lieId && brokenLies.includes(s.lieId);
            return (
              <button
                key={s.id}
                type="button"
                className={`suspect-item ${s.id === suspect.id ? 'active' : ''}`}
                onClick={() => {
                  soundEngine.playClick();
                  setSelectedId(s.id);
                  setPresentingStmt(null);
                  setMissNotice('');
                }}
              >
                <CharacterPortrait id={s.id} size={52} />
                <div className="suspect-item-meta">
                  <div className="suspect-name-row">
                    <strong>{s.name}</strong>
                    {broken && <span className="stamp-mini">破谎</span>}
                  </div>
                  <span>{s.title}</span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Interrogation Hint Box */}
        <div className="interrogation-hint">
          <div className="hint-header">
            <span className="hint-title">
              <HelpCircle size={14} /> 讯问提示（{hintTier}/3）
            </span>
            {hintTier < 3 && (
              <button
                type="button"
                className="btn-ghost-sm"
                onClick={() => send({ type: 'REQUEST_HINT', puzzleId: 'interrogation' })}
              >
                解锁提示
              </button>
            )}
          </div>
          {hintTier > 0 &&
            HINTS.interrogation.slice(0, hintTier).map((h, i) => (
              <p key={i} className="hint-item">
                {h}
              </p>
            ))}
        </div>
      </aside>

      {/* Right Dossier & Cross-Examination Panel */}
      <section className="suspect-dossier">
        <div className="dossier-banner">
          <CharacterPortrait id={suspect.id} size={92} />
          <div className="dossier-bio">
            <div className="dossier-title-row">
              <h2>{suspect.name}</h2>
              <span className="dossier-role">{suspect.title} · {suspect.age}</span>
              {isSuspectBroken && (
                <span className="stamp-broken">不在场谎言已击碎</span>
              )}
            </div>
            <p className="bio-line"><strong>自述不在场证明：</strong>{suspect.alibiSummary}</p>
            <p className="bio-line muted"><strong>初步疑点：</strong>{suspect.motiveNote}</p>
          </div>
        </div>

        {/* Questioning Topics */}
        <div className="dossier-section">
          <h3>
            <MessageSquareQuote size={17} /> 交叉盘问笔录
          </h3>
          <div className="topics-grid">
            {suspect.topics.map((t) => {
              const asked = askedTopics.includes(t.id);
              return (
                <div key={t.id} className={`topic-card ${asked ? 'asked' : ''}`}>
                  <div className="topic-q">
                    <span>问：{t.question}</span>
                    {!asked && (
                      <button
                        type="button"
                        className="btn-outline-sm"
                        onClick={() => {
                          soundEngine.playClick();
                          send({ type: 'ASK_SUSPECT', suspectId: suspect.id, topicId: t.id });
                        }}
                      >
                        发问记录
                      </button>
                    )}
                  </div>
                  {asked && <p className="topic-a">「{t.answer}」</p>}
                </div>
              );
            })}
          </div>
        </div>

        {/* Statements & Contradiction Breaking */}
        <div className="dossier-section">
          <h3>
            <ShieldAlert size={17} /> 关键证词与举证指认
          </h3>
          <p className="section-note">
            若发现某条证词与你或搭档收集的物证、档案相矛盾，点击「出示铁证反驳」当面击破其谎言！
          </p>

          <div className="statements-list">
            {suspect.statements.map((st) => {
              const broken = st.isLie && isSuspectBroken;
              return (
                <div key={st.id} className={`statement-card ${broken ? 'broken' : ''}`}>
                  <div className="statement-main">
                    <span className="stmt-time">{st.time}</span>
                    <p className="stmt-text">「{st.text}」</p>
                    {!broken && (
                      <button
                        type="button"
                        className="btn-crimson-sm"
                        onClick={() => {
                          soundEngine.playClick();
                          setPresentingStmt(st);
                        }}
                      >
                        <Gavel size={14} /> 出示铁证反驳
                      </button>
                    )}
                  </div>

                  {broken && (
                    <div className="broken-truth-box">
                      <CheckCircle2 size={16} />
                      <p>{st.brokenTruth}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
          {missNotice && <p className="error-inline">{missNotice}</p>}
        </div>
      </section>

      {/* Evidence Picker Modal for Presenting Contradiction */}
      {presentingStmt && (
        <div className="modal-backdrop" onClick={() => setPresentingStmt(null)}>
          <div className="modal-card modal-wide" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div>
                <span className="modal-kicker">当面举证 · PRESENT EVIDENCE</span>
                <h2>选择铁证反驳 {suspect.name}（{presentingStmt.time}）</h2>
              </div>
            </div>
            <blockquote className="target-quote">「{presentingStmt.text}」</blockquote>
            <div className="evidence-picker-grid">
              {discoveredClues.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  className="evidence-pick-card"
                  onClick={() => handlePresent(c.id)}
                >
                  <span className="clue-cat">{c.category}</span>
                  <strong>{c.title}</strong>
                  <p>{c.short}</p>
                </button>
              ))}
            </div>
            <div className="modal-actions-end">
              <button type="button" className="btn-outline" onClick={() => setPresentingStmt(null)}>
                取消
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
