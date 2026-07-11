import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';

export default function Lobby() {
  const navigate = useNavigate();
  const [roomCode, setRoomCode] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const createRoom = async () => {
    setError('');
    setLoading(true);
    try {
      const { data } = await api.post('/api/rooms');
      navigate(`/game/${data.room.roomCode}`);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create room');
    } finally {
      setLoading(false);
    }
  };

  const joinRoom = async (e) => {
    e.preventDefault();
    if (!roomCode.trim()) return;

    setError('');
    setLoading(true);
    try {
      const { data } = await api.post(`/api/rooms/${roomCode.trim()}/join`);
      navigate(`/game/${data.room.roomCode}`);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to join room');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="page lobby-page">
      <h1>Game Lobby</h1>
      <p>Create a new room or join an existing one with a room code.</p>

      {error && <div className="form-error">{error}</div>}

      <div className="lobby-grid">
        <div className="lobby-card">
          <h2>Create Room</h2>
          <p>Start a new game and invite up to 3 friends.</p>
          <button
            type="button"
            className="btn btn-primary"
            onClick={createRoom}
            disabled={loading}
          >
            Create Room
          </button>
        </div>

        <div className="lobby-card">
          <h2>Join Room</h2>
          <form onSubmit={joinRoom}>
            <input
              type="text"
              value={roomCode}
              onChange={(e) => setRoomCode(e.target.value.toUpperCase())}
              placeholder="Enter room code"
              maxLength={6}
            />
            <button type="submit" className="btn btn-outline" disabled={loading}>
              Join Room
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
