import NumberPad from "./NumberPad"
import "./ControlPanel.css"

export default function ControlPanel({ onNumberClick, onErase, onNewGame, onSolve, status }) {
  return (
    <div className="control-panel">
      {status === "insufficient" && <div className="status-warning">Insufficient input!</div>}

      <div className="action-buttons">
        <button className="action-button new-game-button" onClick={onNewGame}>
          New Game
        </button>
        <button className="action-button solve-button" onClick={onSolve}>
          Solve
        </button>
      </div>

      <NumberPad onNumberClick={onNumberClick} onErase={onErase} />
    </div>
  )
}
