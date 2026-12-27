import React from 'react';
import { Gamepad2, Pause, Play, RotateCcw, Volume2, VolumeX, Trophy, Zap, Settings, ShieldCheck, ChevronLeft, X } from 'lucide-react';
import GameBoard from './components/GameBoard.jsx';
import Controls from './components/Controls.jsx';
import useSnakeGame from './hooks/useSnakeGame.js';

export default function App() {
  const game = useSnakeGame();
  const [screen, setScreen] = React.useState('game');
  const isRunning = game.status === 'playing';
  const primaryLabel = game.status === 'over' ? 'PLAY AGAIN' : game.status === 'paused' ? 'RESUME GAME' : game.status === 'ready' ? 'START GAME' : 'GAME RUNNING';
  const primaryAction = game.status === 'paused' ? game.togglePause : game.status === 'playing' ? game.togglePause : game.start;
  const openPrivacy = () => setScreen('privacy');
  const openSettings = () => setScreen('settings');
  const closePanel = () => setScreen('game');

  if (screen === 'privacy') {
    return (
      <main className="app-shell info-shell">
        <header className="topbar info-topbar">
          <button className="icon-button" onClick={closePanel} aria-label="Back to game"><ChevronLeft /></button>
          <div className="brand-copy"><span>NEON SNAKE / LEGAL</span><h1>PRIVACY POLICY</h1></div>
          <button className="icon-button" onClick={closePanel} aria-label="Close privacy policy"><X /></button>
        </header>
        <article className="policy-card">
          <div className="policy-icon"><ShieldCheck size={24} /></div>
          <p className="eyebrow">LAST UPDATED · 27 DECEMBER 2026</p>
          <h2>Privacy Policy for NEON SNAKE</h2>
          <p>NEON SNAKE is a mobile game developed by Kommu Bhagavan Das and powered by RiyDanJack Technologies ("we", "us", or "our"). This policy explains how information is handled when you use the game.</p>
          <h3>Information handled by the game</h3>
          <p>The game does not ask you to create an account and does not request your name, email address, phone number, precise location, contacts, photos, or other personal information.</p>
          <p>Your best score is saved locally on your device using browser local storage so it can be shown the next time you play. This score is not sent to our servers.</p>
          <h3>Fonts and third-party services</h3>
          <p>The game interface requests fonts from Google Fonts. When those fonts are requested, Google may receive technical information such as your device's IP address and browser or app request information. Google's handling of that information is described in the Google Privacy Policy.</p>
          <h3>Advertising and analytics</h3>
          <p>The current version of NEON SNAKE does not include advertising SDKs or analytics SDKs.</p>
          <h3>Data sharing and sale</h3>
          <p>We do not sell personal information. The game does not transmit the locally stored best score to us. Technical information involved in requesting Google Fonts is handled by Google as described in its privacy policy.</p>
          <h3>Children's privacy</h3>
          <p>NEON SNAKE does not knowingly collect personal information from children. If you have a privacy concern, please contact the developer using the contact details supplied on the app's Google Play listing.</p>
          <h3>Security and retention</h3>
          <p>The best score remains in the app's local storage until the app's data is cleared or the app is uninstalled. We do not maintain a game account or a server-side score database.</p>
          <h3>Changes to this policy</h3>
          <p>We may update this policy if the app's features or data practices change. The revised policy will be made available in the app and at the public privacy policy URL listed on Google Play.</p>
          <div className="policy-contact"><strong>Developer</strong><span>Kommu Bhagavan Das</span><strong>Company</strong><span>RiyDanJack Technologies</span></div>
        </article>
        <footer className="app-footer"><div className="footer-branding"><span>Powered by <strong>RiyDanJack Technologies</strong></span><span>Developed by <strong>Kommu Bhagavan Das</strong></span></div></footer>
      </main>
    );
  }

  if (screen === 'settings') {
    return (
      <main className="app-shell info-shell">
        <header className="topbar info-topbar">
          <button className="icon-button" onClick={closePanel} aria-label="Back to game"><ChevronLeft /></button>
          <div className="brand-copy"><span>NEON SNAKE / ARCADE</span><h1>SETTINGS</h1></div>
          <button className="icon-button" onClick={closePanel} aria-label="Close settings"><X /></button>
        </header>
        <section className="settings-card">
          <p className="eyebrow">PREFERENCES</p>
          <button className="settings-row" onClick={() => game.setSoundOn(!game.soundOn)}><span><strong>Sound effects</strong><small>Game audio feedback</small></span><span className={game.soundOn ? 'setting-state active' : 'setting-state'}>{game.soundOn ? 'ON' : 'OFF'}</span></button>
          <button className="settings-row" onClick={openPrivacy}><span><strong>Privacy Policy</strong><small>Read how game information is handled</small></span><ShieldCheck size={19} /></button>
        </section>
        <footer className="app-footer"><div className="footer-branding"><span>Powered by <strong>RiyDanJack Technologies</strong></span><span>Developed by <strong>Kommu Bhagavan Das</strong></span></div></footer>
      </main>
    );
  }

  return (
    <main className="app-shell">
      <header className="topbar">
        <div className="brand-mark"><Gamepad2 size={21} /></div>
        <div className="brand-copy"><span>ARCADE / 001</span><h1>NEON SNAKE</h1></div>
        <button className="icon-button" onClick={openSettings} aria-label="Open settings"><Settings /></button>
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
      <footer className="app-footer"><div className="footer-tagline"><Zap size={13} /> BUILT FOR THE NEXT HIGH SCORE <span>·</span> PLAY OFFLINE</div><button className="privacy-link" onClick={openPrivacy}><ShieldCheck size={13} /> Privacy Policy</button><div className="footer-branding"><span>Powered by <strong>RiyDanJack Technologies</strong></span><span>Developed by <strong>Kommu Bhagavan Das</strong></span></div></footer>
    </main>
  );
}
