import React, { useRef } from 'react';

const SWIPE_THRESHOLD = 24;

export default function GameBoard({ size, snake, food, onDirection, status }) {
  const pointerStart = useRef(null);
  const cell = 100 / size;

  const handlePointerDown = (event) => {
    if (event.pointerType === 'mouse' && event.button !== 0) return;
    pointerStart.current = { x: event.clientX, y: event.clientY, id: event.pointerId };
    event.currentTarget.setPointerCapture?.(event.pointerId);
  };

  const handlePointerUp = (event) => {
    const start = pointerStart.current;
    if (!start || start.id !== event.pointerId) return;
    const dx = event.clientX - start.x;
    const dy = event.clientY - start.y;
    const absX = Math.abs(dx);
    const absY = Math.abs(dy);
    if (Math.max(absX, absY) >= SWIPE_THRESHOLD) {
      // Require a clear dominant axis to avoid accidental diagonal turns.
      if (absX > absY * 1.15) onDirection(dx > 0 ? 'right' : 'left');
      else if (absY > absX * 1.15) onDirection(dy > 0 ? 'down' : 'up');
    }
    pointerStart.current = null;
  };

  const clearPointer = () => { pointerStart.current = null; };

  return (
    <div
      className="board-wrap"
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      onPointerCancel={clearPointer}
      onContextMenu={(event) => event.preventDefault()}
    >
      <div className="game-board" role="img" aria-label={`Snake game board. ${status === 'over' ? 'Game over.' : 'Game in progress.'}`}>
        <div className="grid-lines" />
        {snake.map((part, index) => (
          <div
            key={`${part.x}-${part.y}-${index}`}
            className={`snake-cell ${index === 0 ? 'snake-head' : 'snake-body'}`}
            style={{ left: `${part.x * cell}%`, top: `${part.y * cell}%`, width: `${cell}%`, height: `${cell}%` }}
          >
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
