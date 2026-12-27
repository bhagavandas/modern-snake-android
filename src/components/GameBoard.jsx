import React, { useRef } from 'react';

export default function GameBoard({ size, snake, food, onDirection, status }) {
  const startTouch = useRef(null);
  const cell = 100 / size;
  const handleTouchStart = (event) => {
    const touch = event.touches[0];
    startTouch.current = { x: touch.clientX, y: touch.clientY };
  };
  const handleTouchEnd = (event) => {
    if (!startTouch.current) return;
    const touch = event.changedTouches[0];
    const dx = touch.clientX - startTouch.current.x;
    const dy = touch.clientY - startTouch.current.y;
    if (Math.max(Math.abs(dx), Math.abs(dy)) > 18) onDirection(Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'right' : 'left') : (dy > 0 ? 'down' : 'up'));
    startTouch.current = null;
  };
  return (
    <div className="board-wrap" onTouchStart={handleTouchStart} onTouchEnd={handleTouchEnd}>
      <div className="game-board" role="img" aria-label={`Snake game board. Score ${status === 'over' ? 'game over' : 'in progress'}.`}>
        <div className="grid-lines" />
        {snake.map((part, index) => (
          <div key={`${part.x}-${part.y}-${index}`} className={`snake-cell ${index === 0 ? 'snake-head' : 'snake-body'}`}
            style={{ left: `${part.x * cell}%`, top: `${part.y * cell}%`, width: `${cell}%`, height: `${cell}%` }}>
            {index === 0 && <span className="eyes"><i /><i /></span>}
          </div>
        ))}
        <div className="food-cell" style={{ left: `${food.x * cell}%`, top: `${food.y * cell}%`, width: `${cell}%`, height: `${cell}%` }}><span /></div>
        {status !== 'playing' && (
          <div className="board-shade"><div className="board-message">
            <span className="message-icon">{status === 'over' ? '✦' : status === 'paused' ? 'Ⅱ' : '🐍'}</span>
            <strong>{status === 'over' ? 'GAME OVER' : status === 'paused' ? 'PAUSED' : 'READY TO PLAY?'}</strong>
            <small>{status === 'over' ? 'A new run is waiting' : status === 'paused' ? 'Take your time' : 'Tap START to begin'}</small>
          </div></div>
        )}
      </div>
    </div>
  );
}
