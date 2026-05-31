import React from 'react';
import { challenges, difficulties, difficultyColors } from '../data/challenges';

export default function ProfilePage({ solved, xp }) {
  const solvedChallenges = challenges.filter(c => solved.includes(c.id));

  return (
    <div style={{ paddingBottom: 80 }}>
      <div style={{ padding: '16px 20px 12px', borderBottom: '0.5px solid #1e2a3a' }}>
        <h1 style={{ fontSize: 18, fontWeight: 600, color: '#e0e0e0' }}>プロフィール</h1>
      </div>

      <div style={{ padding: '20px' }}>
        {/* アバター */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 24 }}>
          <div style={{
            width: 64, height: 64, borderRadius: '50%',
            background: '#00d4aa22', border: '2px solid #00d4aa44',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 28,
          }}>🕵️</div>
          <div>
            <div style={{ fontSize: 18, fontWeight: 600, color: '#e0e0e0' }}>ハッカー見習い</div>
            <div style={{ fontSize: 13, color: '#00d4aa', marginTop: 2 }}>{xp.toLocaleString()} XP</div>
          </div>
        </div>

        {/* 統計 */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 24 }}>
          {[
            { label: 'クリア問題数', value: solved.length },
            { label: '総XP', value: xp.toLocaleString() },
            { label: '挑戦中', value: challenges.length - solved.length },
            { label: '正解率', value: challenges.length > 0 ? `${Math.round(solved.length / challenges.length * 100)}%` : '0%' },
          ].map(({ label, value }) => (
            <div key={label} style={{
              background: '#0f1421', borderRadius: 12, padding: '12px 14px',
              border: '0.5px solid #1e2a3a',
            }}>
              <div style={{ fontSize: 11, color: '#666', marginBottom: 4 }}>{label}</div>
              <div style={{ fontSize: 20, fontWeight: 600, color: '#e0e0e0' }}>{value}</div>
            </div>
          ))}
        </div>

        {/* クリア済み問題 */}
        {solvedChallenges.length > 0 && (
          <>
            <div style={{ fontSize: 11, color: '#666', letterSpacing: 0.8, marginBottom: 10 }}>クリア済み</div>
            {solvedChallenges.map(ch => (
              <div key={ch.id} style={{
                background: '#0f1421', border: '0.5px solid #00d4aa22',
                borderRadius: 10, padding: '10px 14px',
                display: 'flex', alignItems: 'center', gap: 12, marginBottom: 8,
              }}>
                <span style={{ color: '#00d4aa', fontSize: 14 }}>✓</span>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 13, color: '#888' }}>{ch.title}</div>
                  <div style={{ fontSize: 11, color: '#555', marginTop: 2 }}>{ch.category} · {difficulties[ch.difficulty]}</div>
                </div>
                <span style={{ fontSize: 12, color: '#00d4aa' }}>+{ch.points} XP</span>
              </div>
            ))}
          </>
        )}

        {solvedChallenges.length === 0 && (
          <div style={{
            textAlign: 'center', padding: '40px 20px',
            color: '#444', fontSize: 14,
          }}>
            <div style={{ fontSize: 36, marginBottom: 12 }}>🚀</div>
            まだ問題を解いていません。<br />挑戦してみよう！
          </div>
        )}
      </div>
    </div>
  );
}
