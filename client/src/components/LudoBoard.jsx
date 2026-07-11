const COLOR_MAP = {
  red: '#e74c3c',
  green: '#2ecc71',
  yellow: '#f1c40f',
  blue: '#3498db',
};

export default function LudoBoard({ players = [] }) {
  return (
    <div className="ludo-board">
      <div className="board-grid">
        {['red', 'green', 'yellow', 'blue'].map((color) => {
          const player = players.find((p) => p.color === color);
          return (
            <div
              key={color}
              className={`board-quadrant quadrant-${color}`}
              style={{ '--player-color': COLOR_MAP[color] }}
            >
              <span className="quadrant-label">
                {player?.username || color}
              </span>
            </div>
          );
        })}
        <div className="board-center">
          <span>LUDO</span>
        </div>
      </div>
    </div>
  );
}
