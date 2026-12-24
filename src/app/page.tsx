'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import GameBoard from '@/components/GameBoard';
import StatsPanel from '@/components/StatsPanel';
import { getDailyWord, getDayNumber, getTodayStr } from '@/lib/game';

type View = 'daily' | 'freeplay' | 'stats' | 'how';

export default function Home() {
  const [view, setView] = useState<View>('daily');
  const [freeplayWord, setFreeplayWord] = useState('');
  const [freeplayStarted, setFreeplayStarted] = useState(false);
  const [lightMode, setLightMode] = useState(false);

  const todayWord = getDailyWord(getTodayStr());
  const dayNum = getDayNumber(getTodayStr());

  function toggleTheme() {
    setLightMode(!lightMode);
    document.documentElement.classList.toggle('light');
  }

  return (
    <div className={`app ${lightMode ? 'light' : ''}`}>
      <header className="app-header">
        <div className="header-left">
          <h1 className="logo" onClick={() => { setView('daily'); setFreeplayStarted(false); }}>
            <span className="logo-icon">🧠</span> DeepDive
          </h1>
        </div>
        <nav className="header-nav">
          <button
            className={`nav-btn ${view === 'daily' ? 'active' : ''}`}
            onClick={() => { setView('daily'); setFreeplayStarted(false); }}
          >
            Daily
          </button>
          <button
            className={`nav-btn ${view === 'freeplay' ? 'active' : ''}`}
            onClick={() => { setView('freeplay'); setFreeplayStarted(false); }}
          >
            Free Play
          </button>
          <button
            className={`nav-btn ${view === 'stats' ? 'active' : ''}`}
            onClick={() => setView('stats')}
          >
            Stats
          </button>
          <button
            className={`nav-btn ${view === 'how' ? 'active' : ''}`}
            onClick={() => setView('how')}
          >
            How to Play
          </button>
          <button className="theme-toggle" onClick={toggleTheme} aria-label="Toggle theme">
            {lightMode ? '🌙' : '☀️'}
          </button>
        </nav>
      </header>

      <main className="main-content">
        <AnimatePresence mode="wait">
          {view === 'daily' && (
            <motion.div
              key="daily"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
            >
              <GameBoard mode="daily" />
            </motion.div>
          )}

          {view === 'freeplay' && (
            <motion.div
              key="freeplay"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
            >
              {!freeplayStarted ? (
                <div className="freeplay-setup">
                  <h2 className="section-title">Free Play</h2>
                  <p className="section-desc">Pick any starting word and practice your chains.</p>
                  <form
                    className="freeplay-form"
                    onSubmit={e => {
                      e.preventDefault();
                      if (freeplayWord.trim()) setFreeplayStarted(true);
                    }}
                  >
                    <input
                      type="text"
                      value={freeplayWord}
                      onChange={e => setFreeplayWord(e.target.value)}
                      placeholder="Enter a starting word..."
                      className="word-input"
                      autoFocus
                    />
                    <button type="submit" className="submit-btn" disabled={!freeplayWord.trim()}>
                      Start
                    </button>
                  </form>
                </div>
              ) : (
                <GameBoard mode="freeplay" freeplayWord={freeplayWord} />
              )}
            </motion.div>
          )}

          {view === 'stats' && (
            <motion.div
              key="stats"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
            >
              <StatsPanel />
            </motion.div>
          )}

          {view === 'how' && (
            <motion.div
              key="how"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              className="how-to-play"
            >
              <h2 className="section-title">How to Play</h2>
              <div className="rules-grid">
                <div className="rule-card">
                  <span className="rule-emoji">🎯</span>
                  <h3>Start with today&apos;s topic</h3>
                  <p>Every day has a new starting word — same for everyone, like Wordle.</p>
                </div>
                <div className="rule-card">
                  <span className="rule-emoji">🔗</span>
                  <h3>Chain connected words</h3>
                  <p>Type a word or phrase that connects to the previous one. AI judges the link.</p>
                </div>
                <div className="rule-card">
                  <span className="rule-emoji">🎨</span>
                  <h3>Be creative</h3>
                  <p>Obvious links score low. Creative, cross-domain connections score big.</p>
                </div>
                <div className="rule-card">
                  <span className="rule-emoji">💥</span>
                  <h3>Don&apos;t break the chain</h3>
                  <p>If AI can&apos;t find any real connection, your chain breaks and the game ends.</p>
                </div>
              </div>

              <div className="scoring-guide">
                <h3 className="scoring-title">Scoring</h3>
                <div className="score-tiers">
                  <div className="score-tier" style={{ '--tier-color': 'var(--tier-direct)' } as React.CSSProperties}>
                    <span className="tier-range">1-3 pts</span>
                    <span className="tier-name">Direct</span>
                    <span className="tier-desc">Synonym, subcategory, obvious</span>
                  </div>
                  <div className="score-tier" style={{ '--tier-color': 'var(--tier-medium)' } as React.CSSProperties}>
                    <span className="tier-range">4-6 pts</span>
                    <span className="tier-name">Medium</span>
                    <span className="tier-desc">Same domain, clearly related</span>
                  </div>
                  <div className="score-tier" style={{ '--tier-color': 'var(--tier-creative)' } as React.CSSProperties}>
                    <span className="tier-range">7-10 pts</span>
                    <span className="tier-name">Creative</span>
                    <span className="tier-desc">Cross-domain, lateral thinking</span>
                  </div>
                  <div className="score-tier" style={{ '--tier-color': 'var(--tier-brilliant)' } as React.CSSProperties}>
                    <span className="tier-range">11-15 pts</span>
                    <span className="tier-name">Brilliant</span>
                    <span className="tier-desc">Surprising but defensible leap</span>
                  </div>
                </div>
              </div>

              <div className="example-chain">
                <h3 className="example-title">Example Chain</h3>
                <div className="example-flow">
                  <span className="example-word start">Computers</span>
                  <span className="example-arrow">→</span>
                  <span className="example-word direct">Silicon <small>+2</small></span>
                  <span className="example-arrow">→</span>
                  <span className="example-word medium">Sand <small>+5</small></span>
                  <span className="example-arrow">→</span>
                  <span className="example-word creative">Beaches <small>+8</small></span>
                  <span className="example-arrow">→</span>
                  <span className="example-word brilliant">Erosion <small>+12</small></span>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <footer className="app-footer">
        <p>DeepDive — a daily knowledge game. Today: <strong>{todayWord}</strong> (Day {dayNum})</p>
      </footer>
    </div>
  );
}
