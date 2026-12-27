import React from 'react';
import { Gamepad2, Pause, Play, RotateCcw, Volume2, VolumeX, Trophy, Zap } from 'lucide-react';
import GameBoard from './components/GameBoard.jsx';
import Controls from './components/Controls.jsx';
import useSnakeGame from './hooks/useSnakeGame.js';

export default function App() {
  const game = useSnakeGame();
  const isRunning = game.status === 'playing';
  const primaryLabel = game.status === 'over' ? 'PLAY AGAIN' : game.status === 'paused' ? 'RESUME GAME' : game.status === 'ready' ? 'START GAME' : 'GAME RUNNING';
  const primaryAction = game.status === 'paused' ? game.togglePause : game.status === 'playing' ? game.togglePause : game.start;
  return (
    <main className="app-shell">
      <header className="topbar">
        <div className="brand-mark"><Gamepad2 size={21} /></div>
        <div className="brand-copy"><span>ARCADE / 001</span><h1>NEON SNAKE</h1></div>
        <button className="icon-button sound-button" onClick={() => game.setSoundOn(!game.soundOn)} aria-label={game.soundOn ? 'Mute sound' : 'Enable sound'}>{game.soundOn ? <Volume2 /> : <VolumeX />}</button>
      </header>

      <section className="hero-row">
        <div><p className="eyebrow">CLASSIC GAMEPLAY · NEW ENERGY</p><h2>Eat. Grow.<br /><em>Don't crash.</em></h2></div>
        <div className="hero-orb"><span>✳</span></div>
      </section>

      <section className="stats-grid" aria-label="Game statistics">
        <div className="stat-card score-card"><span className="stat-label">YOUR SCORE</span><strong>{String(game.score).padStart(3, '0')}</strong><small>+10 PER BITE</small></div>
        <div className="stat-card best-card"><span className="stat-label"><Trophy size={13} /> BEST SCORE</span><strong>{String(game.best).padStart(3, '0')}</strong><small>PERSONAL RECORD</small></div>
      </section>

      <section className="game-section">
        <div className="section-heading"><div><span className="live-dot" /><span>GAME ARENA</span></div><span className="board-size">18 × 18 GRID · BIGGER CELLS</span></div>
        <GameBoard size={game.size} snake={game.snake} food={game.food} onDirection={game.changeDirection} status={game.status} />
        <div className="game-actions">
          <button className="primary-button" onClick={primaryAction}><span>{game.status === 'paused' ? <Play size={17} fill="currentColor" /> : game.status === 'playing' ? <Pause size={17} /> : <Play size={17} fill="currentColor" />}</span>{primaryLabel}</button>
          <button className="secondary-button" onClick={game.start} aria-label="Restart game"><RotateCcw size={18} /></button>
        </div>
      </section>

      <section className="bottom-panel">
        <div className="difficulty-row"><div><span className="eyebrow">CHALLENGE MODE</span><strong>Difficulty</strong></div><div className="difficulty-switch">{['Easy', 'Medium', 'Hard'].map((level) => <button key={level} className={game.difficulty === level ? 'selected' : ''} onClick={() => game.setDifficulty(level)}>{level}</button>)}</div></div>
        <div className="controls-row"><div><span className="eyebrow">HOW TO MOVE</span><strong>Take control</strong><small>Swipe or tap the larger arrow pad</small></div><Controls onDirection={game.changeDirection} disabled={game.status === 'over'} /></div>
      </section>
      <footer className="app-footer"><div className="footer-tagline"><Zap size={13} /> BUILT FOR THE NEXT HIGH SCORE <span>·</span> PLAY OFFLINE</div><div className="footer-branding"><span>Powered by <strong>RiyDanJack Technologies</strong></span><span>Developed by <strong>Kommu Bhagavan Das</strong></span></div></footer>
    </main>
  );
}
