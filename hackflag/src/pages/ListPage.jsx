import React, { useState } from 'react';
import { challenges, categories, difficulties, difficultyColors } from '../data/challenges';

export default function ListPage({ solved, onNavigate }) {
  const [activeCategory, setActiveCategory] = useState('すべて');

  const filtered = activeCategory === 'すべて'
    ? challenges
    : challenges.filter(c => c.category === activeCategory);

  return (
    <div style={{ paddingBottom: 80 }}>
      <div style={{ padding: '16px 20px 12px', borderBottom: '0.5px solid #1e2a3a' }}>
        <h1 style={{ fontSize: 18, fontWeight: 600, color: '#e0e0e0' }}>問題一覧</h1>
        <p style={{ fontSize: 12, color: '#666', marginTop: 4 }}>{challenges.length}問 · {solved.length}問クリア済み</p>
      </div>

      {/* カテゴリフィルター */}
      <div style={{ padding: '12px 20px', display: 'flex', gap: 8, overflowX: 'auto', borderBottom: '0.5px solid #1e2a3a' }}>
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            style={{
              padding: '6px 14px', borderRadius: 20, fontSize: 12,
              whiteSpace: 'nowrap', flexShrink: 0,
              background: activeCategory === cat ? '#00d4aa' : '#0f1421',
              color: activeCategory === cat ? '#0a0e1a' : '#888',
              border: activeCategory === cat ? 'none' : '0.5px solid #1e2a3a',
              fontWeight: activeCategory === cat ? 600 : 400,
            }}
          >{cat}</button>
        ))}
      </div>

      {/* 問題カード */}
      <div style={{ padding: '12px 20px' }}>
        {filtered.map(ch => {
          const isSolved = solved.includes(ch.id);
          return (
            <div
              key={ch.id}
              onClick={() => onNavigate('challenge', ch.id)}
              style={{
                background: '#0f1421',
                border: `0.5px solid ${isSolved ? '#00d4aa33' : '#1e2a3a'}`,
                borderRadius: 12, padding: '14px 16px',
                marginBottom: 10, cursor: 'pointer',
                opacity: isSolved ? 0.75 : 1,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
                <div style={{
                  width: 8, height: 8, borderRadius: '50%',
                  background: difficultyColors[ch.difficulty], flexShrink: 0,
                }} />
                <span style={{ fontSize: 14, fontWeight: 500, color: isSolved ? '#888' : '#e0e0e0', flex: 1 }}>
                  {ch.title}
                </span>
                {isSolved && <span style={{ fontSize: 14, color: '#00d4aa' }}>✓</span>}
              </div>
              <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                <span style={{
                  fontSize: 10, padding: '2px 8px', borderRadius: 4,
                  background: '#1a2a3a', color: '#4db6ff', border: '0.5px solid #1a3a5a',
                }}>{ch.category}</span>
                <span style={{
                  fontSize: 10, padding: '2px 8px', borderRadius: 4,
                  background: '#1a1a1a', color: difficultyColors[ch.difficulty],
                  border: `0.5px solid ${difficultyColors[ch.difficulty]}44`,
                }}>{difficulties[ch.difficulty]}</span>
                <span style={{ fontSize: 12, color: '#555', marginLeft: 'auto' }}>
                  {ch.solvedCount}人が解答
                </span>
                <span style={{ fontSize: 12, color: '#00d4aa', fontWeight: 500 }}>
                  {ch.points} XP
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
