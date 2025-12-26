# 🧩 SudoKraft — Sudoku Solver (React)

SudoKraft is a web-based **Sudoku Solver and Player** built using **React**.  
It allows users to interactively solve Sudoku puzzles and automatically solve them using a **backtracking algorithm**.

This project focuses on **clean state management, component-based architecture, and algorithmic correctness**.

---

## 🚀 Features

- 🎯 Interactive 9×9 Sudoku board
- 🔒 Fixed cells (original puzzle values cannot be edited)
- 🎨 Selected cell highlighting
- 🔢 Number pad (1–9) with erase option
- ♻️ Immutable state updates
- 🧠 Solver using **backtracking (DFS)**
- 🧱 Modular React components with separate CSS

---

## 🛠️ Tech Stack

- **Frontend:** React (Vite)
- **Language:** JavaScript (ES6+)
- **Styling:** CSS
- **Algorithm:** Backtracking (Depth-First Search)
- **Version Control:** Git & GitHub

---


## 🧠 How the Solver Works

The Sudoku solver uses a **backtracking algorithm**:

1. Find the first empty cell
2. Try numbers from 1 to 9
3. Check if the number is valid:
   - Not repeated in the row
   - Not repeated in the column
   - Not repeated in the 3×3 subgrid
4. If valid, place the number and recurse
5. If a contradiction occurs, backtrack

This guarantees a correct solution if one exists.

---

## 🔮 Future Improvements

1. Animated step-by-step solving
2. Difficulty selection (Easy / Medium / Hard)
3. Keyboard input support
4. Error highlighting for invalid moves
5. Responsive mobile layout
6. Puzzle generator
