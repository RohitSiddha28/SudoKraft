import "./NumberPad.css"

export default function NumberPad({ onNumberClick, onErase }) {
  const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9]

  return (
    <div className="number-pad">
      <div className="number-grid">
        {numbers.map((num) => (
          <button key={num} className="number-button" onClick={() => onNumberClick(num)}>
            {num}
          </button>
        ))}
      </div>

      <button className="eraser-button" onClick={onErase} aria-label="Erase">
        ERASE
      </button>
    </div>
  )
}
