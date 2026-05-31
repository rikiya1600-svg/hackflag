import React from 'react';

const tabs = [
  { id: 'home', label: 'ホーム', icon: '⌂' },
  { id: 'list', label: '問題', icon: '⚑' },
  { id: 'ranking', label: 'ランキング', icon: '🏆' },
  { id: 'profile', label: 'プロフィール', icon: '◉' },
];

export default function NavBar({ currentPage, onNavigate }) {
  if (currentPage === 'challenge') return null;

  return (
    <div style={{
      position: 'fixed', bottom: 0, left: '50%', transform: 'translateX(-50%)',
      width: '100%', maxWidth: 430,
      background: '#0d111c', borderTop: '0.5px solid #1e2a3a',
      display: 'flex', padding: '8px 0 20px',
      zIndex: 100,
    }}>
      {tabs.map(tab => (
        <button
          key={tab.id}
          onClick={() => onNavigate(tab.id)}
          style={{
            flex: 1, display: 'flex', flexDirection: 'column',
            alignItems: 'center', gap: 4, background: 'none', padding: '4px 0',
            color: currentPage === tab.id ? '#00d4aa' : '#555',
          }}
        >
          <span style={{ fontSize: 20 }}>{tab.icon}</span>
          <span style={{ fontSize: 10 }}>{tab.label}</span>
        </button>
      ))}
    </div>
  );
}