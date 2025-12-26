import { useState, useEffect } from "react"
import SudokuBoard from "./components/SudokuBoard"
import ControlPanel from "./components/ControlPanel"
import { generatePuzzle, solveSudoku, isValidSudoku } from "./utils/sudoku"
import "./App.css"

export default function App() {
  const [grid, setGrid] = useState(() => generatePuzzle())
  const [initialGrid, setInitialGrid] = useState(() => generatePuzzle())
  const [selectedCell, setSelectedCell] = useState(null)
  const [status, setStatus] = useState(null)
  const [keyboardError, setKeyboardError] = useState(false)

  useEffect(() => {
    const handleKeyPress = (e) => {
      setKeyboardError(false)

      if (e.key === "ArrowLeft" || e.key === "ArrowRight" || e.key === "ArrowUp" || e.key === "ArrowDown") {
        e.preventDefault()

        if (!selectedCell) {
          setSelectedCell({ row: 4, col: 4 })
          return
        }

        let newRow = selectedCell.row
        let newCol = selectedCell.col

        if (e.key === "ArrowLeft" && newCol > 0) {
          newCol--
        } else if (e.key === "ArrowRight" && newCol < 8) {
          newCol++
        } else if (e.key === "ArrowUp" && newRow > 0) {
          newRow--
        } else if (e.key === "ArrowDown" && newRow < 8) {
          newRow++
        }

        setSelectedCell({ row: newRow, col: newCol })
        return
      }

      if (!selectedCell) {
        return
      }

      const key = e.key

      if (key >= "1" && key <= "9") {
        const number = Number.parseInt(key)
        handleNumberClick(number)
      } else if (key === "Backspace" || key === "Delete" || key === "0") {
        handleErase()
      } else if (key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) {
        setKeyboardError(true)
        setTimeout(() => {
          setKeyboardError(false)
        }, 2000)
      }
    }

    window.addEventListener("keydown", handleKeyPress)
    return () => window.removeEventListener("keydown", handleKeyPress)
  }, [selectedCell, grid])

  const handleCellClick = (row, col) => {
    if (initialGrid[row][col] === 0) {
      setSelectedCell({ row, col })
    }
  }

  const handleNumberClick = (number) => {
    if (selectedCell) {
      const newGrid = grid.map((row) => [...row])
      newGrid[selectedCell.row][selectedCell.col] = number
      setGrid(newGrid)
      setStatus(null)
      setKeyboardError(false)
    }
  }

  const handleErase = () => {
    if (selectedCell) {
      const newGrid = grid.map((row) => [...row])
      newGrid[selectedCell.row][selectedCell.col] = 0
      setGrid(newGrid)
      setStatus(null)
    }
  }

  const handleNewGame = () => {
    const newPuzzle = generatePuzzle()
    setGrid(newPuzzle)
    setInitialGrid(newPuzzle)
    setSelectedCell(null)
    setStatus(null)
  }

  const handleSolve = () => {
    const emptyCells = grid.flat().filter((cell) => cell === 0).length
    if (emptyCells > 54) {
      setStatus("insufficient")
      return
    }

    if (!isValidSudoku(grid)) {
      setStatus("error")
      return
    }

    const solvedGrid = solveSudoku(grid.map((row) => [...row]))
    if (solvedGrid) {
      setGrid(solvedGrid)
      setStatus("success")
      setSelectedCell(null)
    } else {
      setStatus("error")
    }
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>SudoKraft</h1>
      </header>

      <main className="app-main">
        <div className="game-section">
          <SudokuBoard
            grid={grid}
            initialGrid={initialGrid}
            selectedCell={selectedCell}
            onCellClick={handleCellClick}
          />

          <div className="status-messages">
            {keyboardError && <div className="status-keyboard-error">Please choose a number</div>}
            {status === "error" && (
              <div className="status-error">
                <span className="error-icon">⚠</span> Error! Wrong input given!!!
              </div>
            )}
            {status === "success" && (
              <div className="status-success">
                <span className="success-icon">✓</span> Successfully solved!
              </div>
            )}
          </div>
        </div>

        <ControlPanel
          onNumberClick={handleNumberClick}
          onErase={handleErase}
          onNewGame={handleNewGame}
          onSolve={handleSolve}
          status={status}
        />
      </main>

      <a
        href="https://github.com/RohitSiddha28/SudoKraft"
        target="_blank"
        rel="noopener noreferrer"
        className="github-link"
        aria-label="GitHub"
      >
        <svg viewBox="0 0 24 24" width="40" height="40" fill="currentColor">
          <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
        </svg>
      </a>
    </div>
  )
}
