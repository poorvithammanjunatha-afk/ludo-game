import { useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../services/api';

export default function JoinRoom() {
  const { roomCode } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    async function join() {
      try {
        const { data } = await api.post(`/api/rooms/${roomCode}/join`);
        navigate(`/game/${data.room.roomCode}`, { replace: true });
      } catch {
        navigate('/lobby', { replace: true });
      }
    }

    if (roomCode) join();
  }, [roomCode, navigate]);

  return <div className="page-loading">Joining room...</div>;
}
