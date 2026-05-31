import React, { useState, useEffect } from 'react';
import './index.css';
import { getScore, saveScore } from './lib/supabase';
import LoginPage from './pages/LoginPage';
import HomePage from './pages/HomePage';
import ListPage from './pages/ListPage';
import ChallengePage from './pages/ChallengePage';
import ProfilePage from './pages/ProfilePage';
import RankingPage from './pages/RankingPage';
import NavBar from './components/NavBar';

export default function App() {
  const [username, setUsername] = useState(() => localStorage.getItem('hf_username') || '');
  const [page, setPage] = useState('home');
  const [challengeId, setChallengeId] = useState(null);
  const [solved, setSolved] = useState([]);
  const [xp, setXp] = useState(0);
  const [syncing, setSyncing] = useState(false);

  useEffect(() => {
    if (!username) return;
    getScore(username).then(data => {
      if (data) {
        setSolved(data.solved_ids || []);
        setXp(data.xp || 0);
      }
    });
  }, [username]);

  const handleLogin = async (name) => {
    localStorage.setItem('hf_username', name);
    setUsername(name);
    const data = await getScore(name);
    if (data) {
      setSolved(data.solved_ids || []);
      setXp(data.xp || 0);
    }
  };

  const navigate = (target, id = null) => {
    setPage(target);
    if (id) setChallengeId(id);
    window.scrollTo(0, 0);
  };

  const handleSolve = async (id, points) => {
    if (solved.includes(id)) return;
    const newSolved = [...solved, id];
    const newXp = xp + points;
    setSolved(newSolved);
    setXp(newXp);
    setSyncing(true);
    await saveScore(username, newSolved, newXp);
    setSyncing(false);
  };

  if (!username) return <LoginPage onLogin={handleLogin} />;

  return (
    <div>
      {syncing && (
        <div style={{
          position: 'fixed', top: 0, left: '50%', transform: 'translateX(-50%)',
          width: '100%', maxWidth: 430, zIndex: 200,
          background: '#00d4aa', color: '#0a0e1a',
          fontSize: 11, textAlign: 'center', padding: '4px',
        }}>保存中...</div>
      )}
      {page === 'home' && <HomePage solved={solved} xp={xp} username={username} onNavigate={navigate} />}
      {page === 'list' && <ListPage solved={solved} onNavigate={navigate} />}
      {page === 'challenge' && (
        <ChallengePage challengeId={challengeId} solved={solved} onSolve={handleSolve} onNavigate={navigate} />
      )}
      {page === 'ranking' && <RankingPage username={username} xp={xp} solved={solved} />}
      {page === 'profile' && <ProfilePage solved={solved} xp={xp} username={username} />}
      <NavBar currentPage={page} onNavigate={navigate} />
    </div>
  );
}