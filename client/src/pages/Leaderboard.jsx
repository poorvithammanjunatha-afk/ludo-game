import { useEffect, useState } from 'react';
import api from '../services/api';

export default function Leaderboard() {
  const [leaderboard, setLeaderboard] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function fetchLeaderboard() {
      try {
        const { data } = await api.get('/api/leaderboard');
        setLeaderboard(data.leaderboard);
      } catch {
        setError('Failed to load leaderboard');
      } finally {
        setLoading(false);
      }
    }

    fetchLeaderboard();
  }, []);

  if (loading) return <div className="page-loading">Loading leaderboard...</div>;

  return (
    <section className="page leaderboard-page">
      <h1>Leaderboard</h1>
      <p>Top players ranked by wins and win rate.</p>

      {error && <div className="form-error">{error}</div>}

      <div className="leaderboard-table">
        <div className="leaderboard-header">
          <span>Rank</span>
          <span>Player</span>
          <span>Wins</span>
          <span>Played</span>
          <span>Win Rate</span>
        </div>

        {leaderboard.length === 0 ? (
          <p>No players on the leaderboard yet.</p>
        ) : (
          leaderboard.map((entry, index) => (
            <div key={entry._id} className="leaderboard-row">
              <span>#{index + 1}</span>
              <span>{entry.userId?.username || 'Unknown'}</span>
              <span>{entry.gamesWon}</span>
              <span>{entry.gamesPlayed}</span>
              <span>{entry.winRate}%</span>
            </div>
          ))
        )}
      </div>
    </section>
  );
}
