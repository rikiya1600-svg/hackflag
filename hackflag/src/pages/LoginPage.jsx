import React, { useState } from 'react';

export default function LoginPage({ onLogin }) {
  const [username, setUsername] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleStart = async () => {
    const trimmed = username.trim();
    if (!trimmed) { setError('ユーザー名を入力してください'); return; }
    if (trimmed.length < 2) { setError('2文字以上で入力してください'); return; }
    if (trimmed.length > 20) { setError('20文字以内で入力してください'); return; }
    if (!/^[a-zA-Z0-9_ぁ-んァ-ン一-龥]+$/.test(trimmed)) {
      setError('使える文字: 英数字・アンダースコア・日本語');
      return;
    }
    setLoading(true);
    setError('');
    await onLogin(trimmed);
    setLoading(false);
  };

  return (
    <div style={{
      minHeight: '100vh', display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center',
      padding: '32px 24px', background: '#0a0e1a',
    }}>
      <div style={{
        width: 72, height: 72, background: '#00d4aa',
        borderRadius: 20, display: 'flex', alignItems: 'center',
        justifyContent: 'center', fontSize: 36, marginBottom: 20,
      }}>⚑</div>
      <div style={{ fontSize: 28, fontWeight: 700, color: '#e0e0e0', marginBottom: 6 }}>HackFlag</div>
      <div style={{ fontSize: 14, color: '#666', marginBottom: 48, textAlign: 'center' }}>
        日本語CTFチャレンジ
      </div>
      <div style={{ width: '100%', maxWidth: 320 }}>
        <div style={{ fontSize: 12, color: '#888', marginBottom: 8 }}>ユーザー名（ランキングに表示されます）</div>
        <input
          type="text"
          value={username}
          onChange={e => { setUsername(e.target.value); setError(''); }}
          onKeyDown={e => e.key === 'Enter' && handleStart()}
          placeholder="例: hacker_taro"
          maxLength={20}
          style={{
            width: '100%', padding: '14px 16px',
            background: '#0f1421', border: '0.5px solid #1e2a3a',
            borderRadius: 12, color: '#e0e0e0', fontSize: 16,
            outline: 'none', marginBottom: 8,
          }}
        />
        {error && (
          <div style={{ fontSize: 12, color: '#f44336', marginBottom: 8 }}>{error}</div>
        )}
        <button
          onClick={handleStart}
          disabled={loading}
          style={{
            width: '100%', padding: '14px',
            background: loading ? '#1e2a3a' : '#00d4aa',
            color: loading ? '#555' : '#0a0e1a',
            borderRadius: 12, fontSize: 15, fontWeight: 600,
            border: 'none', cursor: loading ? 'not-allowed' : 'pointer',
          }}
        >
          {loading ? '接続中...' : 'はじめる →'}
        </button>
        <div style={{ fontSize: 11, color: '#444', marginTop: 12, textAlign: 'center' }}>
          同じユーザー名でログインするとスコアが引き継がれます
        </div>
      </div>
    </div>
  );
}