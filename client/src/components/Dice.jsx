export default function Dice({ value, rolling, onRoll, disabled }) {
  return (
    <div className="dice-container">
      <div className={`dice ${rolling ? 'dice-rolling' : ''}`}>
        {value ?? '?'}
      </div>
      <button
        type="button"
        className="btn btn-primary"
        onClick={onRoll}
        disabled={disabled || rolling}
      >
        Roll Dice
      </button>
    </div>
  );
}
