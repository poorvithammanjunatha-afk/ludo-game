import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import ChatPanel from '../components/ChatPanel';
import Dice from '../components/Dice';
import LudoBoard from '../components/LudoBoard';
import { useAuth } from '../context/AuthContext';
import { useSocket } from '../context/SocketContext';
import api from '../services/api';

export default function Game() {
  const { roomCode } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { socket, connected } = useSocket();

  const [room, setRoom] = useState(null);
  const [gameState, setGameState] = useState(null);
  const [diceValue, setDiceValue] = useState(null);
  const [rolling, setRolling] = useState(false);
  const [messages, setMessages] = useState([]);
  const [inviteLink, setInviteLink] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    async function fetchRoom() {
      try {
        const { data } = await api.get(`/api/rooms/${roomCode}`);
        setRoom(data.room);
        setGameState(data.room.gameState);
      } catch {
        setError('Room not found');
      }
    }

    fetchRoom();
  }, [roomCode]);

  useEffect(() => {
    if (!socket || !connected) return;

    socket.emit('room:join', { roomCode });
    socket.emit('chat:join', { roomCode });

    const onRoomUpdated = ({ room: updatedRoom }) => setRoom(updatedRoom);
    const onGameStarted = ({ room: updatedRoom, gameState: state }) => {
      setRoom(updatedRoom);
      setGameState(state);
    };
    const onDiceRolled = ({ diceValue: value, gameState: state }) => {
      setDiceValue(value);
      setGameState(state);
      setRolling(false);
    };
    const onTokenMoved = ({ gameState: state }) => {
      setGameState(state);
      setDiceValue(null);
    };
    const onChatMessage = (msg) => {
      setMessages((prev) => [...prev, msg]);
    };
    const onError = ({ message }) => setError(message);

    socket.on('room:updated', onRoomUpdated);
    socket.on('game:started', onGameStarted);
    socket.on('game:dice-rolled', onDiceRolled);
    socket.on('game:token-moved', onTokenMoved);
    socket.on('chat:message', onChatMessage);
    socket.on('error', onError);

    return () => {
      socket.off('room:updated', onRoomUpdated);
      socket.off('game:started', onGameStarted);
      socket.off('game:dice-rolled', onDiceRolled);
      socket.off('game:token-moved', onTokenMoved);
      socket.off('chat:message', onChatMessage);
      socket.off('error', onError);
    };
  }, [socket, connected, roomCode]);

  const toggleReady = () => {
    const player = room?.players.find(
      (p) => String(p.userId) === String(user?.id)
    );
    socket?.emit('room:ready', { roomCode, isReady: !player?.isReady });
  };

  const startGame = () => {
    socket?.emit('game:start', { roomCode });
  };

  const rollDice = () => {
    setRolling(true);
    socket?.emit('game:roll-dice', { roomCode });
  };

  const moveToken = (tokenId) => {
    socket?.emit('game:move-token', { roomCode, tokenId });
  };

  const sendMessage = (message) => {
    socket?.emit('chat:message', { roomCode, message });
  };

  const copyInviteLink = async () => {
    try {
      const { data } = await api.get(`/api/rooms/${roomCode}/invite`);
      setInviteLink(data.inviteLink);
      await navigator.clipboard.writeText(data.inviteLink);
    } catch {
      setError('Failed to copy invite link');
    }
  };

  const isHost = String(room?.hostId) === String(user?.id);
  const currentPlayer = gameState?.players?.[gameState.currentTurn];
  const isMyTurn = String(currentPlayer?.userId) === String(user?.id);

  if (error && !room) {
    return (
      <section className="page">
        <p className="form-error">{error}</p>
        <button type="button" className="btn btn-outline" onClick={() => navigate('/lobby')}>
          Back to Lobby
        </button>
      </section>
    );
  }

  return (
    <section className="page game-page">
      <header className="game-header">
        <div>
          <h1>Room: {roomCode}</h1>
          <p>Status: {room?.status || 'loading...'}</p>
        </div>
        <div className="game-header-actions">
          <button type="button" className="btn btn-outline" onClick={copyInviteLink}>
            Invite Friends
          </button>
          {inviteLink && <span className="invite-link">Link copied!</span>}
        </div>
      </header>

      {error && <div className="form-error">{error}</div>}

      <div className="game-layout">
        <div className="game-main">
          <LudoBoard players={room?.players || []} />

          {room?.status === 'waiting' && (
            <div className="waiting-room">
              <h2>Players ({room.players.length}/{room.maxPlayers})</h2>
              <ul className="player-list">
                {room.players.map((player) => (
                  <li key={player.userId}>
                    <span className={`player-color color-${player.color}`} />
                    {player.username}
                    {player.isHost && ' (Host)'}
                    {player.isReady && ' - Ready'}
                  </li>
                ))}
              </ul>

              <div className="game-actions">
                <button type="button" className="btn btn-outline" onClick={toggleReady}>
                  Toggle Ready
                </button>
                {isHost && (
                  <button type="button" className="btn btn-primary" onClick={startGame}>
                    Start Game
                  </button>
                )}
              </div>
            </div>
          )}

          {room?.status === 'playing' && (
            <div className="game-controls">
              <Dice
                value={diceValue}
                rolling={rolling}
                onRoll={rollDice}
                disabled={!isMyTurn}
              />
              <div className="token-actions">
                {[0, 1, 2, 3].map((tokenId) => (
                  <button
                    key={tokenId}
                    type="button"
                    className="btn btn-outline"
                    onClick={() => moveToken(tokenId)}
                    disabled={!isMyTurn || diceValue === null}
                  >
                    Move Token {tokenId + 1}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        <ChatPanel roomCode={roomCode} messages={messages} onSend={sendMessage} />
      </div>
    </section>
  );
}
