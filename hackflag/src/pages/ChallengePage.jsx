import React, { useState } from 'react';
import { challenges, difficulties, difficultyColors } from '../data/challenges';

export default function ChallengePage({ challengeId, solved, onSolve, onNavigate }) {
  const ch = challenges.find(c => c.id === challengeId);
  const [flag, setFlag] = useState('');
  const [hintsShown, setHintsShown] = useState(0);
  const [result, setResult] = useState(null); // 'correct' | 'wrong' | null
  const [cleared, setCleared] = useState(false);

  if (!ch) return null;
  const isSolved = solved.includes(ch.id);

  const handleSubmit = () => {
    const trimmed = flag.trim();
    if (trimmed === ch.flag) {
      setResult('correct');
      setTimeout(() => {
        setCleared(true);
        onSolve(ch.id, ch.points);
      }, 600);
    } else {
      setResult('wrong');
      setTimeout(() => setResult(null), 1500);
    }
  };

  const showNextHint = () => {
    if (hintsShown < ch.hints.length) setHintsShown(h => h + 1);
  };

  // クリア演出
  if (cleared) {
    return (
      <div style={{
        minHeight: '100vh', display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center', padding: 32,
        background: '#0a0e1a',
      }}>
        <div style={{ fontSize: 64, marginBottom: 20 }}>🎉</div>
        <div style={{ fontSize: 28, fontWeight: 700, color: '#00d4aa', marginBottom: 8 }}>FLAG GET!</div>
        <div style={{ fontSize: 16, color: '#888', marginBottom: 4 }}>{ch.title}</div>
        <div style={{
          fontSize: 32, fontWeight: 700, color: '#e0e0e0', margin: '20px 0',
          padding: '16px 32px', background: '#0f1421',
          borderRadius: 14, border: '0.5px solid #00d4aa44',
        }}>
          +{ch.points} XP
        </div>
        <div style={{ display: 'flex', gap: 10, marginTop: 8 }}>
          <button
            onClick={() => onNavigate('list')}
            style={{
              padding: '12px 24px', borderRadius: 10, fontSize: 14,
              background: '#00d4aa', color: '#0a0e1a', fontWeight: 600,
            }}
          >次の問題へ</button>
          <button
            onClick={() => onNavigate('home')}
            style={{
              padding: '12px 24px', borderRadius: 10, fontSize: 14,
              background: '#0f1421', color: '#888',
              border: '0.5px solid #1e2a3a',
            }}
          >ホームへ</button>
        </div>
      </div>
    );
  }

  return (
    <div style={{ paddingBottom: 80 }}>
      {/* ヘッダー */}
      <div style={{
        padding: '14px 20px', display: 'flex', alignItems: 'center', gap: 12,
        borderBottom: '0.5px solid #1e2a3a',
      }}>
        <button
          onClick={() => onNavigate('list')}
          style={{ background: 'none', color: '#888', fontSize: 22, padding: 0 }}
        >←</button>
        <h1 style={{ fontSize: 16, fontWeight: 500, color: '#e0e0e0', flex: 1 }}>{ch.title}</h1>
        {isSolved && <span style={{ fontSize: 12, color: '#00d4aa' }}>✓ クリア済み</span>}
      </div>

      <div style={{ padding: '20px' }}>
        {/* バッジ */}
        <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
          <span style={{
            fontSize: 11, padding: '3px 10px', borderRadius: 4,
            background: '#1a2a3a', color: '#4db6ff', border: '0.5px solid #1a3a5a',
          }}>{ch.category}</span>
          <span style={{
            fontSize: 11, padding: '3px 10px', borderRadius: 4,
            background: '#1a1a1a', color: difficultyColors[ch.difficulty],
            border: `0.5px solid ${difficultyColors[ch.difficulty]}44`,
          }}>{difficulties[ch.difficulty]}</span>
          <span style={{ fontSize: 12, color: '#00d4aa', marginLeft: 'auto', fontWeight: 500 }}>
            {ch.points} XP
          </span>
        </div>

        {/* 問題文 */}
        <div style={{
          background: '#0f1421', border: '0.5px solid #1e2a3a',
          borderRadius: 12, padding: '16px', marginBottom: 20,
        }}>
          <div style={{ fontSize: 11, color: '#555', marginBottom: 10, letterSpacing: 0.6 }}>CHALLENGE</div>
          <pre style={{
            fontSize: 14, color: '#c0c0c0', lineHeight: 1.7,
            whiteSpace: 'pre-wrap', wordBreak: 'break-all', fontFamily: 'inherit',
          }}>{ch.description}</pre>
        </div>

        {/* ヒント */}
        <div style={{ marginBottom: 20 }}>
          {hintsShown > 0 && ch.hints.slice(0, hintsShown).map((hint, i) => (
            <div key={i} style={{
              background: '#1a1a0a', border: '0.5px solid #3a3a1a',
              borderRadius: 10, padding: '12px 14px', marginBottom: 8,
            }}>
              <div style={{ fontSize: 11, color: '#888', marginBottom: 4 }}>ヒント {i + 1}</div>
              <div style={{ fontSize: 13, color: '#c8c860', lineHeight: 1.6 }}>{hint}</div>
            </div>
          ))}
          {hintsShown < ch.hints.length && (
            <button
              onClick={showNextHint}
              style={{
                width: '100%', padding: '10px', borderRadius: 10, fontSize: 13,
                background: 'transparent', border: '0.5px solid #3a3a1a',
                color: '#888',
              }}
            >
              💡 ヒントを見る（残り {ch.hints.length - hintsShown} 個）
            </button>
          )}
        </div>

        {/* フラグ入力 */}
        <div>
          <div style={{ fontSize: 11, color: '#555', letterSpacing: 0.6, marginBottom: 8 }}>FLAG INPUT</div>
          <div style={{
            background: '#0f1421', border: `0.5px solid ${result === 'wrong' ? '#f44336' : result === 'correct' ? '#00d4aa' : '#1e2a3a'}`,
            borderRadius: 12, padding: '4px 4px 4px 16px',
            display: 'flex', alignItems: 'center', gap: 8,
            transition: 'border-color 0.2s',
          }}>
            <input
              type="text"
              value={flag}
              onChange={e => setFlag(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleSubmit()}
              placeholder="FLAG{...}"
              disabled={isSolved}
              style={{
                flex: 1, background: 'none', border: 'none', outline: 'none',
                color: '#e0e0e0', fontSize: 14, padding: '10px 0',
                fontFamily: 'monospace',
              }}
            />
            <button
              onClick={handleSubmit}
              disabled={isSolved || !flag.trim()}
              style={{
                padding: '10px 20px', borderRadius: 8, fontSize: 13, fontWeight: 600,
                background: isSolved ? '#1e2a3a' : '#00d4aa',
                color: isSolved ? '#555' : '#0a0e1a',
              }}
            >{isSolved ? '✓' : '送信'}</button>
          </div>
          {result === 'wrong' && (
            <p style={{ fontSize: 12, color: '#f44336', marginTop: 8, paddingLeft: 4 }}>
              ❌ フラグが違います。もう一度試してみよう
            </p>
          )}
          <p style={{ fontSize: 11, color: '#444', marginTop: 8, paddingLeft: 4 }}>
            {ch.solvedCount}人が解答済み · 形式: FLAG&#123;...&#125;
          </p>
        </div>
      </div>
    </div>
  );
}
