import Cell from "./Cell"
import "./SudokuBoard.css"

export default function SudokuBoard({ grid, initialGrid, selectedCell, onCellClick }) {
  return (
    <div className="sudoku-board">
      {grid.map((row, rowIndex) => (
        <div key={rowIndex} className="sudoku-row">
          {row.map((cell, colIndex) => (
            <Cell
              key={`${rowIndex}-${colIndex}`}
              value={cell}
              isInitial={initialGrid[rowIndex][colIndex] !== 0}
              isSelected={selectedCell?.row === rowIndex && selectedCell?.col === colIndex}
              isThickRight={(colIndex + 1) % 3 === 0 && colIndex !== 8}
              isThickBottom={(rowIndex + 1) % 3 === 0 && rowIndex !== 8}
              onClick={() => onCellClick(rowIndex, colIndex)}
            />
          ))}
        </div>
      ))}
    </div>
  )
}
