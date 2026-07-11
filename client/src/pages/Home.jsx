import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Home() {
  const { isAuthenticated } = useAuth();

  return (
    <section className="page home-page">
      <div className="hero">
        <h1>Online Multiplayer Ludo</h1>
        <p>
          Play classic Ludo with friends in real time. Create a room, invite
          players, roll the dice, and race your tokens to victory.
        </p>

        <div className="hero-actions">
          {isAuthenticated ? (
            <Link to="/lobby" className="btn btn-primary btn-lg">
              Go to Lobby
            </Link>
          ) : (
            <>
              <Link to="/signup" className="btn btn-primary btn-lg">
                Get Started
              </Link>
              <Link to="/login" className="btn btn-outline btn-lg">
                Login
              </Link>
            </>
          )}
        </div>
      </div>

      <div className="feature-grid">
        <article>
          <h3>Real-time Multiplayer</h3>
          <p>Play live with up to 4 players using Socket.IO.</p>
        </article>
        <article>
          <h3>Create & Join Rooms</h3>
          <p>Create private rooms and invite friends with a shareable code.</p>
        </article>
        <article>
          <h3>Chat & Leaderboard</h3>
          <p>Chat in-game and track your stats on the global leaderboard.</p>
        </article>
      </div>
    </section>
  );
}
