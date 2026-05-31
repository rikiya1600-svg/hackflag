import React, { useState } from 'react';
import './index.css';
import HomePage from './pages/HomePage';
import ListPage from './pages/ListPage';
import ChallengePage from './pages/ChallengePage';
import ProfilePage from './pages/ProfilePage';
import NavBar from './components/NavBar';

export default function App() {
  const [page, setPage] = useState('home');
  const [challengeId, setChallengeId] = useState(null);
  const [solved, setSolved] = useState([]);
  const [xp, setXp] = useState(0);

  const navigate = (target, id = null) => {
    setPage(target);
    if (id) setChallengeId(id);
    window.scrollTo(0, 0);
  };

  const handleSolve = (id, points) => {
    if (!solved.includes(id)) {
      setSolved(prev => [...prev, id]);
      setXp(prev => prev + points);
    }
  };

  return (
    <div>
      {page === 'home' && (
        <HomePage solved={solved} xp={xp} onNavigate={navigate} />
      )}
      {page === 'list' && (
        <ListPage solved={solved} onNavigate={navigate} />
      )}
      {page === 'challenge' && (
        <ChallengePage
          challengeId={challengeId}
          solved={solved}
          onSolve={handleSolve}
          onNavigate={navigate}
        />
      )}
      {page === 'profile' && (
        <ProfilePage solved={solved} xp={xp} />
      )}
      <NavBar currentPage={page} onNavigate={navigate} />
    </div>
  );
}
