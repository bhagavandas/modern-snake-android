import { useCallback, useEffect, useRef, useState } from 'react';

// 18x18 gives each cell more room on a phone while keeping the arena square.
const SIZE = 18;
const START = [
  { x: 9, y: 9 },
  { x: 8, y: 9 },
  { x: 7, y: 9 },
];
// Higher interval = slower snake. Easy is intentionally the default.
const SPEEDS = { Easy: 280, Medium: 220, Hard: 170 };
const DIRECTIONS = {
  up: { x: 0, y: -1 },
  down: { x: 0, y: 1 },
  left: { x: -1, y: 0 },
  right: { x: 1, y: 0 },
};

function randomFood(snake) {
  let food;
  do {
    food = {
      x: Math.floor(Math.random() * SIZE),
      y: Math.floor(Math.random() * SIZE),
    };
  } while (snake.some((part) => part.x === food.x && part.y === food.y));
  return food;
}

export default function useSnakeGame() {
  const [snake, setSnake] = useState(START);
  const [food, setFood] = useState(() => randomFood(START));
  const [score, setScore] = useState(0);
  const [best, setBest] = useState(() => Number(localStorage.getItem('neon-snake-best') || 0));
  const [status, setStatus] = useState('ready');
  const [difficulty, setDifficulty] = useState('Easy');
  const [soundOn, setSoundOn] = useState(true);
  const directionRef = useRef(DIRECTIONS.right);
  const nextDirectionRef = useRef(DIRECTIONS.right);
  // Accept at most one turn per movement tick. This prevents fast double-taps
  // from queuing two turns and making the snake appear to ignore controls.
  const turnUsedRef = useRef(false);
  const audioRef = useRef(null);

  const beep = useCallback((frequency = 520, duration = 0.07) => {
    if (!soundOn) return;
    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (!AudioContext) return;
      audioRef.current ||= new AudioContext();
      const ctx = audioRef.current;
      if (ctx.state === 'suspended') ctx.resume();
      const oscillator = ctx.createOscillator();
      const gain = ctx.createGain();
      oscillator.type = 'sine';
      oscillator.frequency.value = frequency;
      gain.gain.setValueAtTime(0.055, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
      oscillator.connect(gain);
      gain.connect(ctx.destination);
      oscillator.start();
      oscillator.stop(ctx.currentTime + duration);
    } catch {
      // Audio is optional; gameplay still works.
    }
  }, [soundOn]);

  const start = useCallback(() => {
    setSnake(START);
    setFood(randomFood(START));
    setScore(0);
    directionRef.current = DIRECTIONS.right;
    nextDirectionRef.current = DIRECTIONS.right;
    turnUsedRef.current = false;
    setStatus('playing');
    beep(660, 0.1);
  }, [beep]);

  const changeDirection = useCallback((name) => {
    const next = DIRECTIONS[name];
    if (!next || status === 'over' || status === 'paused' || turnUsedRef.current) return;
    const queued = nextDirectionRef.current;
    if (next.x === -queued.x && next.y === -queued.y) return;
    if (next.x === queued.x && next.y === queued.y) return;
    nextDirectionRef.current = next;
    turnUsedRef.current = true;
    if (status === 'ready') setStatus('playing');
  }, [status]);

  const togglePause = useCallback(() => {
    setStatus((current) => current === 'playing' ? 'paused' : current === 'paused' ? 'playing' : current);
  }, []);

  useEffect(() => {
    if (status !== 'playing') return undefined;
    const timer = window.setInterval(() => {
      directionRef.current = nextDirectionRef.current;
      turnUsedRef.current = false;
      const direction = directionRef.current;
      setSnake((currentSnake) => {
        const head = currentSnake[0];
        const nextHead = { x: head.x + direction.x, y: head.y + direction.y };
        const ate = nextHead.x === food.x && nextHead.y === food.y;
        const bodyToCheck = ate ? currentSnake : currentSnake.slice(0, -1);
        const hitWall = nextHead.x < 0 || nextHead.x >= SIZE || nextHead.y < 0 || nextHead.y >= SIZE;
        const hitSelf = bodyToCheck.some((part) => part.x === nextHead.x && part.y === nextHead.y);
        if (hitWall || hitSelf) {
          setStatus('over');
          beep(150, 0.28);
          return currentSnake;
        }
        const updated = [nextHead, ...currentSnake];
        if (ate) {
          updated.push(currentSnake[currentSnake.length - 1]);
          setScore((value) => {
            const nextScore = value + 10;
            setBest((oldBest) => {
              const nextBest = Math.max(oldBest, nextScore);
              localStorage.setItem('neon-snake-best', String(nextBest));
              return nextBest;
            });
            return nextScore;
          });
          setFood(randomFood(updated));
          beep(780, 0.08);
        } else {
          updated.pop();
        }
        return updated;
      });
    }, SPEEDS[difficulty]);
    return () => window.clearInterval(timer);
  }, [status, food, difficulty, beep]);

  useEffect(() => {
    const onKeyDown = (event) => {
      const keyMap = {
        ArrowUp: 'up', w: 'up', ArrowDown: 'down', s: 'down',
        ArrowLeft: 'left', a: 'left', ArrowRight: 'right', d: 'right',
      };
      if (keyMap[event.key]) {
        event.preventDefault();
        changeDirection(keyMap[event.key]);
      }
      if (event.code === 'Space') {
        event.preventDefault();
        if (status === 'ready' || status === 'over') start();
        else togglePause();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [changeDirection, status, start, togglePause]);

  return {
    size: SIZE, snake, food, score, best, status, difficulty,
    setDifficulty, soundOn, setSoundOn, start, changeDirection, togglePause,
  };
}
