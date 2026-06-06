import { useState, useEffect } from 'react';
import './App.css';

function App() {
  // --- App Navigation & User States ---
  const [screen, setScreen] = useState('login'); // Screens: 'login', 'lobby', 'game', 'gameover', 'win'
  const [username, setUsername] = useState('');
  const [difficulty, setDifficulty] = useState('easy');

  // --- Theme State (Dark / Light) ---
  const [isDarkMode, setIsDarkMode] = useState(true);

  // --- Game Core States ---
  const [grid, setGrid] = useState(Array(9).fill(null).map(() => Array(9).fill(0)));
  const [initialGrid, setInitialGrid] = useState(Array(9).fill(null).map(() => Array(9).fill(0)));
  const [errors, setErrors] = useState(0);

  // --- Live Timer States ---
  const [seconds, setSeconds] = useState(0);
  const [isActive, setIsActive] = useState(false);

  // --- Effect: Handle Timer Interval Countdown/Up ---
  useEffect(() => {
    let interval = null;
    if (isActive) {
      interval = setInterval(() => {
        setSeconds((prevSeconds) => prevSeconds + 1);
      }, 1000);
    } else {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [isActive]);

  // --- Helper: Format seconds into MM:SS format ---
  const formatTime = (totalSeconds) => {
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  // --- Helper: Get missing cells based on selected difficulty ---
  const getMissingCellsCount = (level) => {
    switch (level) {
      case 'easy': return 30;
      case 'medium': return 40;
      case 'hard': return 50;
      case 'extreme': return 60;
      case 'legend': return 70;
      default: return 30;
    }
  };

  // --- Sudoku Core Algorithm ---

  const isValidPlacement = (board, row, col, num) => {
    for (let x = 0; x < 9; x++) {
      if (board[row][x] === num || board[x][col] === num) return false;
    }
    let startRow = row - (row % 3);
    let startCol = col - (col % 3);
    for (let i = 0; i < 3; i++) {
      for (let j = 0; j < 3; j++) {
        if (board[i + startRow][j + startCol] === num) return false;
      }
    }
    return true;
  };

  const fillBoard = (board) => {
    for (let row = 0; row < 9; row++) {
      for (let col = 0; col < 9; col++) {
        if (board[row][col] === 0) {
          const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9].sort(() => Math.random() - 0.5);
          for (let num of numbers) {
            if (isValidPlacement(board, row, col, num)) {
              board[row][col] = num;
              if (fillBoard(board)) return true;
              board[row][col] = 0;
            }
          }
          return false;
        }
      }
    }
    return true;
  };

  const removeNumbers = (board, count) => {
    let removed = 0;
    while (removed < count) {
      let cellId = Math.floor(Math.random() * 81);
      let r = Math.floor(cellId / 9);
      let c = cellId % 9;
      if (board[r][c] !== 0) {
        board[r][c] = 0;
        removed++;
      }
    }
  };

  const startNewGame = () => {
    let board = Array(9).fill(null).map(() => Array(9).fill(0));
    fillBoard(board);
    const missingCount = getMissingCellsCount(difficulty);
    removeNumbers(board, missingCount);

    setGrid(board);
    setInitialGrid(JSON.parse(JSON.stringify(board))); 
    setErrors(0);          
    setSeconds(0);         
    setIsActive(true);     
    setScreen('game');     
  };

  const checkCellConflict = (boardState, rowIndex, colIndex, value) => {
    if (value === 0) return false;
    for (let c = 0; c < 9; c++) {
      if (c !== colIndex && boardState[rowIndex][c] === value) return true;
    }
    for (let r = 0; r < 9; r++) {
      if (r !== rowIndex && boardState[r][colIndex] === value) return true;
    }
    let startRow = rowIndex - (rowIndex % 3);
    let startCol = colIndex - (colIndex % 3);
    for (let r = 0; r < 3; r++) {
      for (let c = 0; c < 3; c++) {
        let currentRow = startRow + r;
        let currentCol = startCol + c;
        if ((currentRow !== rowIndex || currentCol !== colIndex) && boardState[currentRow][currentCol] === value) {
          return true;
        }
      }
    }
    return false;
  };

  // Check if the board is completely full and has zero errors
  const checkWinCondition = (currentGrid) => {
    for (let r = 0; r < 9; r++) {
      for (let c = 0; c < 9; c++) {
        // If any cell is empty or has a conflict, player hasn't won yet
        if (currentGrid[r][c] === 0 || checkCellConflict(currentGrid, r, c, currentGrid[r][c])) {
          return false;
        }
      }
    }
    return true;
  };

  const handleInputChange = (rowIndex, colIndex, value) => {
    if (initialGrid[rowIndex][colIndex] !== 0) return; 
    if (value !== '' && !/^[1-9]$/.test(value)) return; 

    const numericValue = value === '' ? 0 : parseInt(value);

    if (numericValue !== 0) {
      const isInvalid = checkCellConflict(grid, rowIndex, colIndex, numericValue);
      if (isInvalid) {
        const newErrorCount = errors + 1;
        setErrors(newErrorCount);
        if (newErrorCount >= 4) {
          setIsActive(false); 
          setScreen('Game Over');
          return;
        }
      }
    }

    // Generate updated grid layout
    const updatedGrid = grid.map((row, rIdx) => 
      row.map((cell, cIdx) => {
        if (rIdx === rowIndex && cIdx === colIndex) return numericValue;
        return cell;
      })
    );
    
    setGrid(updatedGrid);

    // Check if this final move solved the puzzle completely
    if (numericValue !== 0 && checkWinCondition(updatedGrid)) {
      setIsActive(false); // Stop timer
      setScreen('win');   // Navigate to win screen
    }
  };

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    if (username.trim() === '') return;
    setScreen('lobby'); 
  };

  const quitGame = () => {
    setIsActive(false);
    setScreen('lobby');
  };

  return (
    // Toggle main container class dynamically between dark and light themes
    <div className={`app-wrapper ${isDarkMode ? 'dark-theme' : 'light-theme'}`}>
      
      {/* Floating Theme Toggle Button Always Visible */}
      <button 
        className="theme-toggle-btn" 
        onClick={() => setIsDarkMode(!isDarkMode)}
        title="Toggle Theme"
      >
        {isDarkMode ? '☀️ Light' : '🌙 Dark'}
      </button>

      {/*  Login Screen  */}
      {screen === 'login' && (
        <div className="app-container login-card">
          <h1>Welcome to</h1>
          <h1>Ziad Sudoku 🧩</h1>

          <form onSubmit={handleLoginSubmit}>
            <input 
              type="text" 
              placeholder="Enter your name..." 
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="login-input"
              required
            />
            <button type="submit" className="action-btn">Next</button>
          </form>
        </div>
      )}

      {/*  Lobby */}
      {screen === 'lobby' && (
        <div className="app-container lobby-card">
          <h2>Hello, {username}! 👋</h2>
          <p>Choose your challenge level:</p>
          <div className="levels-vertical">
            {['easy', 'medium', 'hard', 'extreme', 'legend'].map((level) => (
              <button
                key={level}
                className={`level-row-btn ${difficulty === level ? 'active' : ''}`}
                onClick={() => setDifficulty(level)}
              >
                {level.toUpperCase()}
              </button>
            ))}
          </div>
          <button className="action-btn start-game-btn" onClick={startNewGame}>
            Start Game 🚀
          </button>
        </div>
      )}

      {/*  Game Over Screen  */}
      {screen === 'Game Over' && (
        <div className="app-container Game Over-card">
          <h1 className="Game Over-title">💔 GAME OVER</h1>
          <p>Too many mistakes, <strong>{username}</strong>!</p>
          <div className="stats-box">
            <p>Level: <span>{difficulty.toUpperCase()}</span></p>
            <p>Time Survived: <span>{formatTime(seconds)}</span></p>
            <p>Total Errors: <span className="error-text">{errors}/4</span></p>
          </div>
          <button className="action-btn start-game-btn" onClick={startNewGame}>
            Try Again 🔄
          </button>
          <button className="back-btn" onClick={() => setScreen('lobby')}>
            Back to Menu
          </button>
        </div>
      )}

      {/*  Win Screen  */}
      {screen === 'win' && (
        <div className="app-container win-card">
          <h1 className="win-title">🎉 CONGRATULATIONS!</h1>
          <p>Excellent job solving the puzzle, <strong>{username}</strong>!</p>
          
          {/* 3 Golden Shiny Stars */}
          <div className="stars-container">
            <span className="star-icon">⭐</span>
            <span className="star-icon middle-star">⭐</span>
            <span className="star-icon">⭐</span>
          </div>

          <div className="stats-box">
            <p>Level Solved: <span>{difficulty.toUpperCase()}</span></p>
            <p>Completion Time: <span>{formatTime(seconds)}</span></p>
            <p>Mistakes Made: <span>{errors}</span></p>
          </div>
          
          <button className="action-btn start-game-btn" onClick={() => setScreen('lobby')}>
            Play Another Level ✨
          </button>
        </div>
      )}

      {/* Game Screen */}
      {screen === 'game' && (
        <div className="app-container">
          <div className="game-header">
            <div className="header-meta">
              <h2>Player: <span className="highlight-text">{username}</span></h2>
              <h3>Mode: <span className="highlight-text">{difficulty.toUpperCase()}</span></h3>
            </div>
            <div className="header-status">
              <div className="timer-badge">⏱️ {formatTime(seconds)}</div>
              <div className={`error-counter ${errors > 2 ? 'danger-badge' : ''}`}>
                Errors: <span>{errors}/4</span>
              </div>
            </div>
          </div>

          <div className="sudoku-grid">
            {grid.map((row, rowIndex) => (
              <div key={rowIndex} className="sudoku-row">
                {row.map((cell, colIndex) => {
                  const isOriginal = initialGrid[rowIndex][colIndex] !== 0;
                  const hasConflict = !isOriginal && checkCellConflict(grid, rowIndex, colIndex, cell);

                  return (
                    <input
                      key={colIndex}
                      type="text"
                      maxLength="1"
                      value={cell === 0 ? '' : cell}
                      disabled={isOriginal}
                      className={`sudoku-cell 
                        ${isOriginal ? 'original-cell' : 'player-cell'} 
                        ${hasConflict ? 'conflict-cell' : ''}
                      `}
                      onChange={(e) => handleInputChange(rowIndex, colIndex, e.target.value)}
                    />
                  );
                })}
              </div>
            ))}
          </div>

          <div className="game-footer-actions">
            <button className="back-btn" onClick={quitGame}>
              Quit & Change Level ↩
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;