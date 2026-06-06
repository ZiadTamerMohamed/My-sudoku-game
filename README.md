# 🧩 Ziad's Sudoku Web Application

A fully featured, modern, and highly interactive Sudoku puzzle web application developed by **Ziad** using **React** and **Vite**. This project focuses on implementing structured state management, dynamic UI flows, responsive matrix rendering, and real-time validation algorithms to deliver an engaging user experience.

---

## Features

* **Advanced Navigation & Screen States:** Fluid routing loops switching seamlessly between the User Login, Difficulty Lobby, Active Gameplay, and custom Win/GameOver screens.
* **Real-time Conflict Detection:** Implements a dynamic grid parsing algorithm to immediately validate column, row, and 3x3 sub-grid numerical overrides, applying visual warning constraints upon logical error hits.
* **Dual-Theme Support (Dark / Light):** Includes a flexible visual environment allowing users to instantly switch between dynamic Dark and Light configurations via global CSS tokens.
* **Live Timer & Error Tracking System:** Active tracking loops measuring completion speeds alongside a defensive 4-strike max error constraint to maintain competitive rules.
* **Dynamic Grid Generation:** Scaled gameplay configurations tailored directly to "Easy", "Medium", and "Hard" difficulty matrix profiles.

---

## Technologies Used

The core architecture of this web application leverages production-ready single-page application (SPA) paradigms:

* **React (v19):** Declarative component-based architecture utilizing `useState` hooks for reactivity, and `useEffect` modules to govern structural interval tracking.
* **Vite:** A lightning-fast building framework utilized for optimized bundle asset splitting, Hot Module Replacement (HMR), and performant dev serving.
* **CSS3 Custom Variables:** Scaled stylesheet typography rules configured using global theme tokens to handle smooth responsive layout queries.
* **ESLint:** Code quality framework integrated to enforce absolute formatting guidelines and prevent architectural errors.

---

## Project Structure

* `src/App.jsx` - Core engine orchestrating view states, grid computations, timer updates, and logical validation checks.
* `src/App.css` - Custom styling declarations, component positioning rules, layout grids, and active animation keyframes.
* `src/main.jsx` - Entry-point initializing React DOM nodes inside the central index framework.
* `vite.config.js` - Configuration layout defining modular plugins and tool parameters.

---

## How to Run the Project Locally

### Prerequisites
Make sure you have **Node.js** (v18+ recommended) installed on your system.

### Execution Steps
1. **Clone the repository** to your machine:
   ```bash
  1- cd My-sudoku-game
  2-npm install
  3-npm run dev
   git clone [https://github.com/ZiadTamerMohamed/My-sudoku-game.git](https://github.com/ZiadTamerMohamed/My-sudoku-game.git)
