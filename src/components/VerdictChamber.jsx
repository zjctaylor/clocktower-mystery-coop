import React from 'react';
import { Award, CheckCircle2, Lock, RotateCcw, Scale, Users } from 'lucide-react';
import { ENDINGS, VERDICT_OPTIONS } from '../data/caseData';
import { soundEngine } from '../utils/soundEngine';

const QUESTIONS = [
  { key: 'culprit', title: '一、指认真凶', desc: '今夜杀害顾明远老先生的真正幕后凶手是？' },
  { key: 'deathTime', title: '二、真实死亡时间', desc: '综合怀表与双摆机械原理，老先生真正遇害于何时？' },
  { key: 'trick', title: '三、反锁密室诡计', desc: '凶手如何出入从内侧反锁的书房并制造假停摆时间？' },
  { key: 'method', title: '四、致命作案手法', desc: '毒理显色检验揭示的真正致死手段是什么？' },
  { key: 'motive', title: '五、十年核心动机', desc: '驱动凶手在 10 月 29 日动手的真正动机是？' }
];

export function VerdictChamber({ role, roomState, send, onResetLobby }) {
  const myVerdict = roomState.verdict[role];
  const partnerRole = role === 'A' ? 'B' : 'A';
  const partnerVerdict = roomState.verdict[partnerRole];
  const isSolo = roomState.mode === 'solo-twin';

  const allPicked = QUESTIONS.every((q) => Boolean(myVerdict[q.key]));

  const updateField = (key, value) => {
    soundEngine.playClick();
    send({ type: 'UPDATE_VERDICT', [key]: value, locked: false });
  };

  const toggleLock = () => {
    soundEngine.playGearTurn();
    send({ type: 'UPDATE_VERDICT', locked: !myVerdict.locked });
  };

  // Show Dramatic Finale Screen once submitted!
  if (roomState.verdict.submitted && roomState.verdict.result) {
    const res = roomState.verdict.result;
    const ending = ENDINGS[res.endingId] || ENDINGS.ending_mist;
    const mins = Math.floor(res.elapsedSeconds / 60);
    const secs = res.elapsedSeconds % 60;

    return (
      <div className="ending-chamber">
        <div className="ending-hero-banner">
          <img src="./assets/hero_manor.jpg" alt="星钟公馆雨夜" className="ending-hero-img" />
          <div className="ending-hero-overlay">
            <span className="ending-kicker">{ending.subtitle}</span>
            <h1>{ending.title}</h1>
            <div className="rank-medal">
              <span className="rank-letter">{res.rank}</span>
              <span className="rank-score">{res.score} 分 · 还原 {res.correctCount}/{res.totalFields}</span>
            </div>
          </div>
        </div>

        <div className="ending-body">
          <div className="ending-story-card">
            <h3>卷宗终章</h3>
            {ending.epilogue.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>

          <div className="ending-metrics">
            <div className="metric-tile">
              <span>破案用时</span>
              <strong>{mins}分 {secs}秒</strong>
            </div>
            <div className="metric-tile">
              <span>击破证词谎言</span>
              <strong>{res.brokenLiesCount} / 3</strong>
            </div>
            <div className="metric-tile">
              <span>红线核心推论</span>
              <strong>{res.deductionsCount} / 4</strong>
            </div>
            <div className="metric-tile">
              <span>暗管传送次数</span>
              <strong>{res.transfersCount} 次</strong>
            </div>
            <div className="metric-tile">
              <span>使用提示锦囊</span>
              <strong>{res.hintsUsed} 次</strong>
            </div>
          </div>

          <div className="ending-breakdown">
            <h4>五项推理核验明细</h4>
            <div className="breakdown-grid">
              {QUESTIONS.map((q) => (
                <div key={q.key} className={`breakdown-item ${res.details[q.key] ? 'ok' : 'wrong'}`}>
                  <span>{q.title}</span>
                  <strong>{res.details[q.key] ? '✓ 精准还原' : '✕ 尚有偏差'}</strong>
                </div>
              ))}
            </div>
          </div>

          <div className="ending-actions">
            <button
              type="button"
              className="btn-brass"
              onClick={() => {
                soundEngine.playClick();
                send({ type: 'REWIND_VERDICT' });
              }}
            >
              <RotateCcw size={16} /> 回溯至结案室重新核验
            </button>
            <button type="button" className="btn-outline" onClick={onResetLobby}>
              返回星钟公馆大厅
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="verdict-chamber">
      <div className="verdict-intro">
        <div>
          <span className="modal-kicker">双生终审 · JOINT FINAL VERDICT</span>
          <h2>
            <Scale size={22} /> 联合签署《星钟公馆结案指认书》
          </h2>
          <p>
            {isSolo
              ? '完成全部五项关键真相推理后，点击盖章提交即可揭晓最终结局与侦探评级。'
              : '双人联机终审规则：林默与苏晚须就全部五项核心真相达成一致并双双盖章锁定，方能正式结案！'}
          </p>
        </div>

        <div className="lock-status-cards">
          <div className={`seal-card ${roomState.verdict.A.locked ? 'sealed' : ''}`}>
            <span>林默（现场）</span>
            <strong>{roomState.verdict.A.locked ? '已盖章锁定' : '斟酌中…'}</strong>
          </div>
          <div className={`seal-card ${roomState.verdict.B.locked ? 'sealed' : ''}`}>
            <span>苏晚（密档）</span>
            <strong>{roomState.verdict.B.locked ? '已盖章锁定' : '斟酌中…'}</strong>
          </div>
        </div>
      </div>

      <div className="verdict-questions">
        {QUESTIONS.map((q) => {
          const opts = VERDICT_OPTIONS[q.key];
          const myVal = myVerdict[q.key];
          const partnerVal = partnerVerdict[q.key];
          const agreed = !isSolo && myVal && partnerVal && myVal === partnerVal;
          const diverged = !isSolo && myVal && partnerVal && myVal !== partnerVal;

          return (
            <div key={q.key} className="verdict-q-card">
              <div className="verdict-q-head">
                <div>
                  <h3>{q.title}</h3>
                  <p>{q.desc}</p>
                </div>
                {!isSolo && (
                  <span
                    className={`agree-badge ${
                      agreed ? 'agreed' : diverged ? 'diverged' : 'pending'
                    }`}
                  >
                    <Users size={13} />
                    {agreed ? '双方一致' : diverged ? '意见分歧' : partnerVal ? '搭档已选' : '待搭档选择'}
                  </span>
                )}
              </div>

              <div className="verdict-options-grid">
                {opts.map((opt) => {
                  const active = myVal === opt.value;
                  const partnerPickedThis = !isSolo && partnerVal === opt.value;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      disabled={myVerdict.locked}
                      className={`verdict-opt-btn ${active ? 'selected' : ''}`}
                      onClick={() => updateField(q.key, opt.value)}
                    >
                      <span>{opt.label}</span>
                      {partnerPickedThis && (
                        <em className="partner-pick-tag">
                          {partnerRole === 'A' ? '林默选此项' : '苏晚选此项'}
                        </em>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      <div className="verdict-footer">
        <button
          type="button"
          className={myVerdict.locked ? 'btn-outline' : 'btn-crimson-lg'}
          disabled={!allPicked}
          onClick={toggleLock}
        >
          {myVerdict.locked ? (
            <>
              <CheckCircle2 size={18} /> 已盖章锁定（点击撤回修改）
            </>
          ) : (
            <>
              <Lock size={18} /> <Award size={18} /> {isSolo ? '火漆盖章 · 正式结案' : '火漆盖章 · 锁定我方结案书'}
            </>
          )}
        </button>
      </div>
    </div>
  );
}
