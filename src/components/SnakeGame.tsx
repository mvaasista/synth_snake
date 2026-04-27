import React, { useState, useEffect, useCallback, useRef } from 'react';

const GRID_SIZE = 20;

export default function SnakeGame({ onScoreChange, audioIntensity }: { onScoreChange: (score: number) => void; audioIntensity: number; }) {
  const [snake, setSnake] = useState([{ x: 10, y: 10 }]);
  const [food, setFood] = useState({ x: 5, y: 5 });
  const [direction, setDirection] = useState({ x: 1, y: 0 });
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const gameLoopRef = useRef<number>();

  useEffect(() => {
    const storedHighScore = localStorage.getItem('snakeHighScore');
    if (storedHighScore) setHighScore(parseInt(storedHighScore, 10));
  }, []);

  const resetGame = useCallback(() => {
    setSnake([{ x: 10, y: 10 }]);
    setFood({ x: 5, y: 5 });
    setDirection({ x: 1, y: 0 });
    
    if (score > highScore) {
      setHighScore(score);
      localStorage.setItem('snakeHighScore', score.toString());
    }
    
    setScore(0);
    setGameOver(false);
    setIsPaused(false);
    onScoreChange(0);
  }, [score, highScore, onScoreChange]);

  const moveSnake = useCallback(() => {
    if (gameOver || isPaused) return;

    setSnake(prevSnake => {
      const newSnake = [...prevSnake];
      const head = { ...newSnake[0] };
      head.x += direction.x;
      head.y += direction.y;

      if (head.x < 0 || head.x >= GRID_SIZE || head.y < 0 || head.y >= GRID_SIZE || 
          newSnake.some(segment => segment.x === head.x && segment.y === head.y)) {
        setGameOver(true);
        return prevSnake;
      }

      newSnake.unshift(head);

      if (head.x === food.x && head.y === food.y) {
        setScore(s => {
            const newScore = s + 10;
            onScoreChange(newScore);
            return newScore;
        });
        setFood({
          x: Math.floor(Math.random() * GRID_SIZE),
          y: Math.floor(Math.random() * GRID_SIZE),
        });
      } else {
        newSnake.pop();
      }

      return newSnake;
    });
  }, [direction, food, gameOver, isPaused, onScoreChange]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'p') setIsPaused(prev => !prev);
      if (isPaused || gameOver) return;
      
      switch (e.key) {
        case 'ArrowUp': if (direction.y === 0) setDirection({ x: 0, y: -1 }); break;
        case 'ArrowDown': if (direction.y === 0) setDirection({ x: 0, y: 1 }); break;
        case 'ArrowLeft': if (direction.x === 0) setDirection({ x: -1, y: 0 }); break;
        case 'ArrowRight': if (direction.x === 0) setDirection({ x: 1, y: 0 }); break;
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [direction, isPaused, gameOver]);

  useEffect(() => {
    const speed = Math.max(50, 150 - Math.floor(score / 50) * 10);
    gameLoopRef.current = window.setInterval(moveSnake, speed);
    return () => clearInterval(gameLoopRef.current);
  }, [moveSnake, score]);

  return (
    <div className={`relative p-1 border border-cyan-accent/40 bg-black shadow-[0_0_50px_rgba(6,182,212,0.15)] ${gameOver ? 'glitch-flash shake-effect' : ''}`}>
      <div className="absolute top-2 left-2 text-pink-accent text-xs font-mono">HIGH: {highScore}</div>
      {gameOver && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/80 z-10 flex-col">
              <span className="text-pink-accent text-2xl font-bold mb-4 uppercase tracking-[0.2em]">Game Over</span>
              <button onClick={resetGame} className="bg-cyan-accent text-black px-4 py-2 font-bold rounded">Restart</button>
          </div>
      )}
      {isPaused && !gameOver && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/50 z-10 text-cyan-accent text-2xl font-mono">PAUSED</div>
      )}
      
      {/* 3D Container Wrapper */}
      <div className="perspective-1000" style={{ perspective: '1000px' }}>
          <div 
            className="grid gap-0.5 bg-[#0a0a0c] relative mx-auto" 
            style={{ 
                display: 'grid', 
                gridTemplateColumns: `repeat(${GRID_SIZE}, minmax(0, 1fr))`,
                width: `${480 + audioIntensity * 5}px`,
                height: `${480 + audioIntensity * 5}px`,
                transform: `rotateX(45deg) scale(${1 + audioIntensity * 0.01})`,
                boxShadow: `0 20px 50px rgba(0,0,0,0.5), 0 0 ${20 + audioIntensity * 10}px rgba(6,182,212,0.2)`
            }}
          >
            {Array.from({ length: GRID_SIZE * GRID_SIZE }).map((_, i) => {
              const x = i % GRID_SIZE;
              const y = Math.floor(i / GRID_SIZE);
              const isSnake = snake.some(s => s.x === x && s.y === y);
              const isFood = food.x === x && food.y === y;
              return (
                <div
                  key={i}
                  className={`w-[20px] h-[20px] transition-all duration-100 ${
                    isSnake ? 'bg-cyan-accent shadow-[0_0_15px_#22d3ee] scale-110' : 
                    isFood ? 'bg-pink-accent rounded-full animate-pulse shadow-[0_0_20px_#ec4899]' : 'bg-transparent border border-white/5'
                  }`}
                  style={{
                      opacity: 0.8 + audioIntensity * 0.2
                  }}
                />
              );
            })}
            <div className="absolute inset-0 pointer-events-none" style={{ backgroundImage: 'linear-gradient(#ffffff05 1px, transparent 1px), linear-gradient(90deg, #ffffff05 1px, transparent 1px)', backgroundSize: '24px 24px' }}></div>
          </div>
      </div>
    </div>
  );
}
