import React, { useState, useEffect } from 'react';
import { getRanking } from '../lib/supabase';

const medals = ['🥇', '🥈', '🥉'];

export default function RankingPage({ username, xp, solved }) {
  const [ranking, setRanking] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getRanking().then(data => {
      setRanking(data);
      setLoading(false);
    });
  }, []);

  return (
    <div style={{ paddingBottom: 80 }}>
      <div style={{ padding: '16px 20px 12px', borderBottom: '0.5px solid #1e2a3a' }}>
        <h1 style={{ fontSize: 18, fontWeight: 600, color: '#e0e0e0' }}>ランキング</h1>
        <p style={{ fontSize: 12, color: '#666', marginTop: 4 }}>上位10名</p>
      </div>
      <div style={{ padding: '16px 20px' }}>
        {loading ? (
          <div style={{ textAlign: 'center', color: '#444', padding: 40 }}>読み込み中...</div>
        ) : ranking.length === 0 ? (
          <div style={{ textAlign: 'center', color: '#444', padding: 40 }}>
            <div style={{ fontSize: 36, marginBottom: 12 }}>🏆</div>
            まだ誰もいません。<br />最初のランカーになろう！
          </div>
        ) : (
          ranking.map((entry, i) => {
            const isMe = entry.username === username;
            return (
              <div key={entry.username} style={{
                background: isMe ? '#0f1e3a' : '#0f1421',
                border: `0.5px solid ${isMe ? '#1e3a5f' : '#1e2a3a'}`,
                borderRadius: 12, padding: '12px 16px',
                display: 'flex', alignItems: 'center', gap: 12,
                marginBottom: 8,
              }}>
                <div style={{ fontSize: i < 3 ? 22 : 14, width: 28, textAlign: 'center',
                  color: i >= 3 ? '#555' : undefined }}>
                  {i < 3 ? medals[i] : `${i + 1}`}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 14, color: isMe ? '#00d4aa' : '#e0e0e0', fontWeight: isMe ? 600 : 400 }}>
                    {entry.username} {isMe && '（あなた）'}
                  </div>
                  <div style={{ fontSize: 11, color: '#555', marginTop: 2 }}>
                    {(entry.solved_ids || []).length}問クリア
                  </div>
                </div>
                <div style={{ fontSize: 16, fontWeight: 600, color: i === 0 ? '#ffd700' : '#00d4aa' }}>
                  {entry.xp.toLocaleString()} XP
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}