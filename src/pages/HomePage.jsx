import React from 'react';
import { challenges } from '../data/challenges';

const days = ['月', '火', '水', '木', '金', '土', '日'];
const todayIndex = new Date().getDay() === 0 ? 6 : new Date().getDay() - 1;

export default function HomePage({ solved, xp, onNavigate }) {
  const daily = challenges[0];
  const totalSolved = solved.length;
  const streakDays = Math.min(todayIndex + 1, 5);

  return (
    <div style={{ paddingBottom: 80 }}>
      {/* ヘッダー */}
      <div style={{
        padding: '16px 20px 12px',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        borderBottom: '0.5px solid #1e2a3a',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{
            width: 32, height: 32, background: '#00d4aa',
            borderRadius: 8, display: 'flex', alignItems: 'center',
            justifyContent: 'center', fontSize: 16,
          }}>⚑</div>
          <span style={{ fontSize: 18, fontWeight: 600, color: '#e0e0e0', letterSpacing: 0.5 }}>HackFlag</span>
        </div>
        <div style={{
          fontSize: 12, color: '#00d4aa',
          border: '0.5px solid #00d4aa',
          padding: '3px 12px', borderRadius: 20,
        }}>
          {xp.toLocaleString()} XP
        </div>
      </div>

      <div style={{ padding: '16px 20px' }}>
        {/* ストリーク */}
        <div style={{ marginBottom: 20 }}>
          <div style={{ fontSize: 11, color: '#666', letterSpacing: 0.8, marginBottom: 8 }}>DAILY STREAK</div>
          <div style={{ display: 'flex', gap: 6 }}>
            {days.map((d, i) => (
              <div key={d} style={{
                flex: 1, height: 32, borderRadius: 6,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 11,
                background: i < streakDays ? (i === todayIndex ? '#00d4aa' : '#00d4aa22') : '#1e2a3a',
                color: i < streakDays ? (i === todayIndex ? '#0a0e1a' : '#00d4aa') : '#444',
                border: i < streakDays && i !== todayIndex ? '0.5px solid #00d4aa44' : 'none',
                fontWeight: i === todayIndex ? 600 : 400,
              }}>{d}</div>
            ))}
          </div>
        </div>

        {/* 統計 */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 20 }}>
          {[
            { label: '解いた問題', value: `${totalSolved} / ${challenges.length}` },
            { label: '獲得XP', value: xp.toLocaleString() },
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

        {/* デイリーチャレンジ */}
        <div style={{ marginBottom: 20 }}>
          <div style={{ fontSize: 11, color: '#666', letterSpacing: 0.8, marginBottom: 8 }}>TODAY'S CHALLENGE</div>
          <div
            onClick={() => onNavigate('challenge', daily.id)}
            style={{
              background: '#0f1e3a', border: '0.5px solid #1e3a5f',
              borderRadius: 14, padding: '14px 16px', cursor: 'pointer',
            }}
          >
            <div style={{ fontSize: 11, color: '#00d4aa', letterSpacing: 1, marginBottom: 6 }}>DAILY</div>
            <div style={{ fontSize: 16, fontWeight: 500, color: '#e0e0e0', marginBottom: 8 }}>{daily.title}</div>
            <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
              <span style={{
                fontSize: 10, padding: '2px 8px', borderRadius: 4,
                background: '#1a2a3a', color: '#4db6ff', border: '0.5px solid #1a3a5a',
              }}>{daily.category}</span>
              <span style={{ fontSize: 11, color: '#888', marginLeft: 'auto' }}>+{daily.points} XP →</span>
            </div>
          </div>
        </div>

        {/* 問題一覧へ */}
        <div style={{ fontSize: 11, color: '#666', letterSpacing: 0.8, marginBottom: 8 }}>RECENT CHALLENGES</div>
        {challenges.slice(0, 3).map(ch => (
          <div
            key={ch.id}
            onClick={() => onNavigate('challenge', ch.id)}
            style={{
              background: '#0f1421', border: '0.5px solid #1e2a3a',
              borderRadius: 10, padding: '10px 14px',
              display: 'flex', alignItems: 'center', gap: 12,
              marginBottom: 8, cursor: 'pointer',
            }}
          >
            <div style={{
              width: 8, height: 8, borderRadius: '50%', flexShrink: 0,
              background: ch.difficulty === 'easy' ? '#4caf50' : ch.difficulty === 'medium' ? '#ff9800' : '#f44336',
            }} />
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 13, color: solved.includes(ch.id) ? '#666' : '#e0e0e0' }}>{ch.title}</div>
              <div style={{ fontSize: 11, color: '#555', marginTop: 2 }}>{ch.category}</div>
            </div>
            {solved.includes(ch.id)
              ? <span style={{ fontSize: 13, color: '#00d4aa' }}>✓</span>
              : <span style={{ fontSize: 12, color: '#00d4aa' }}>+{ch.points} XP</span>
            }
          </div>
        ))}

        <button
          onClick={() => onNavigate('list')}
          style={{
            width: '100%', marginTop: 8, padding: '12px',
            background: 'transparent', border: '0.5px solid #1e2a3a',
            borderRadius: 10, color: '#888', fontSize: 13,
          }}
        >
          すべての問題を見る →
        </button>
      </div>
    </div>
  );
}
