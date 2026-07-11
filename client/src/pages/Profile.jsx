import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';

export default function Profile() {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchStats() {
      try {
        const { data } = await api.get('/api/leaderboard/me');
        setStats(data.stats);
      } finally {
        setLoading(false);
      }
    }

    fetchStats();
  }, []);

  if (loading) return <div className="page-loading">Loading profile...</div>;

  return (
    <section className="page profile-page">
      <h1>Player Profile</h1>

      <div className="profile-card">
        <h2>{user?.username}</h2>
        <p>{user?.email}</p>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <span className="stat-value">{stats?.gamesPlayed ?? 0}</span>
          <span className="stat-label">Games Played</span>
        </div>
        <div className="stat-card">
          <span className="stat-value">{stats?.gamesWon ?? 0}</span>
          <span className="stat-label">Games Won</span>
        </div>
        <div className="stat-card">
          <span className="stat-value">{stats?.gamesLost ?? 0}</span>
          <span className="stat-label">Games Lost</span>
        </div>
        <div className="stat-card">
          <span className="stat-value">{stats?.winRate ?? 0}%</span>
          <span className="stat-label">Win Rate</span>
        </div>
        <div className="stat-card">
          <span className="stat-value">{stats?.tokensCaptured ?? 0}</span>
          <span className="stat-label">Tokens Captured</span>
        </div>
        <div className="stat-card">
          <span className="stat-value">{stats?.totalMoves ?? 0}</span>
          <span className="stat-label">Total Moves</span>
        </div>
      </div>
    </section>
  );
}
