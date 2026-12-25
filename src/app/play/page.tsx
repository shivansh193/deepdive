'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import GameBoard from '@/components/GameBoard';
import StatsPanel from '@/components/StatsPanel';
import { getDailyWord, getDayNumber, getTodayStr } from '@/lib/game';

type View = 'daily' | 'endless' | 'freeplay' | 'stats' | 'how';

export default function PlayPage() {
  const [view, setView] = useState<View>('daily');
  const [freeplayWord, setFreeplayWord] = useState('');
  const [freeplayStarted, setFreeplayStarted] = useState(false);
  const [dark, setDark] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  const todayStr = getTodayStr();
  const todayWord = mounted ? getDailyWord(todayStr) : '';
  const dayNum = mounted ? getDayNumber(todayStr) : 0;

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    if (prefersDark) {
      setDark(true);
      document.documentElement.setAttribute('data-theme', 'dark');
    }
  }, []);

  function toggleTheme() {
    const next = !dark;
    setDark(next);
    document.documentElement.setAttribute('data-theme', next ? 'dark' : 'light');
  }

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-left">
          <Link href="/" className="logo" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <path d="M12 3v14M12 17l-4-4M12 17l4-4" stroke="#EF4444" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M5 21h14" stroke="#EF4444" strokeWidth="1.5" strokeLinecap="round" opacity="0.4"/>
            </svg>
            deepdive
          </Link>
        </div>
        <button
          className={`hamburger ${menuOpen ? 'open' : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span /><span /><span />
        </button>
        <nav className={`header-nav ${menuOpen ? 'open' : ''}`}>
          <button
            className={`nav-btn ${view === 'daily' ? 'active' : ''}`}
            onClick={() => { setView('daily'); setFreeplayStarted(false); setMenuOpen(false); }}
          >
            Daily
          </button>
          <button
            className={`nav-btn ${view === 'endless' ? 'active' : ''}`}
            onClick={() => { setView('endless'); setMenuOpen(false); }}
          >
            Endless
          </button>
          <button
            className={`nav-btn ${view === 'freeplay' ? 'active' : ''}`}
            onClick={() => { setView('freeplay'); setFreeplayStarted(false); setMenuOpen(false); }}
          >
            Free Play
          </button>
          <button
            className={`nav-btn ${view === 'stats' ? 'active' : ''}`}
            onClick={() => { setView('stats'); setMenuOpen(false); }}
          >
            Stats
          </button>
          <button
            className={`nav-btn ${view === 'how' ? 'active' : ''}`}
            onClick={() => { setView('how'); setMenuOpen(false); }}
          >
            How to Play
          </button>
          <button className="theme-toggle" onClick={toggleTheme} aria-label="Toggle theme">
            {dark ? 'light' : 'dark'}
          </button>
        </nav>
      </header>

      <main className="main-content">
        <AnimatePresence mode="wait">
          {view === 'daily' && mounted && (
            <motion.div
              key="daily"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
            >
              <GameBoard mode="daily" />
            </motion.div>
          )}

          {view === 'endless' && mounted && (
            <motion.div
              key="endless"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
            >
              <GameBoard mode="endless" freeplayWord={todayWord} />
            </motion.div>
          )}

          {view === 'freeplay' && (
            <motion.div
              key="freeplay"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
            >
              {!freeplayStarted ? (
                <div className="freeplay-setup">
                  <h2 className="section-title">Free Play</h2>
                  <p className="section-desc">Pick a starting word, or choose a category.</p>
                  <div className="category-chips">
                    {[
                      { label: 'Science', words: ['Gravity', 'Atom', 'DNA', 'Quantum', 'Entropy'] },
                      { label: 'Art', words: ['Canvas', 'Sculpture', 'Pigment', 'Mosaic', 'Fresco'] },
                      { label: 'Philosophy', words: ['Truth', 'Ethics', 'Logic', 'Paradox', 'Virtue'] },
                      { label: 'History', words: ['Empire', 'Revolution', 'Dynasty', 'Treaty', 'Artifact'] },
                      { label: 'Music', words: ['Harmony', 'Rhythm', 'Melody', 'Chord', 'Tempo'] },
                      { label: 'Nature', words: ['Ocean', 'Mountain', 'Forest', 'Thunder', 'Coral'] },
                    ].map(cat => (
                      <button
                        key={cat.label}
                        className="category-chip"
                        onClick={() => {
                          const word = cat.words[Math.floor(Math.random() * cat.words.length)];
                          setFreeplayWord(word);
                        }}
                      >
                        {cat.label}
                      </button>
                    ))}
                  </div>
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
                      placeholder="Enter a word..."
                      className="word-input"
                      autoFocus
                    />
                    <button type="submit" className="submit-btn" disabled={!freeplayWord.trim()}>
                      Start →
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
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
            >
              <StatsPanel />
            </motion.div>
          )}

          {view === 'how' && (
            <motion.div
              key="how"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              className="how-to-play"
            >
              <h2 className="section-title">How to Play</h2>
              <div className="rules-grid">
                <div className="rule-card">
                  <span className="rule-emoji">01</span>
                  <div>
                    <h3>Start with today&apos;s word</h3>
                    <p>Same for everyone, every day — like Wordle.</p>
                  </div>
                </div>
                <div className="rule-card">
                  <span className="rule-emoji">02</span>
                  <div>
                    <h3>Chain connected words</h3>
                    <p>Type what connects to the previous word. AI judges the link.</p>
                  </div>
                </div>
                <div className="rule-card">
                  <span className="rule-emoji">03</span>
                  <div>
                    <h3>Go deeper</h3>
                    <p>Obvious links score low. Cross-domain leaps score big.</p>
                  </div>
                </div>
                <div className="rule-card">
                  <span className="rule-emoji">04</span>
                  <div>
                    <h3>Go deeper to survive</h3>
                    <p>As your chain grows, the minimum score rises. Surface (1+) → Shallow (3+) → Deep (5+) → Abyss (7+). Too-obvious connections break the chain.</p>
                  </div>
                </div>
              </div>

              <div className="scoring-guide">
                <h3 className="scoring-title">Scoring</h3>
                <div className="score-tiers">
                  <div className="score-tier">
                    <span className="tier-range">1–3</span>
                    <span className="tier-name">Direct</span>
                    <span className="tier-desc">Synonym, subcategory, obvious</span>
                  </div>
                  <div className="score-tier">
                    <span className="tier-range">4–6</span>
                    <span className="tier-name">Medium</span>
                    <span className="tier-desc">Same domain, clearly related</span>
                  </div>
                  <div className="score-tier">
                    <span className="tier-range">7–10</span>
                    <span className="tier-name">Creative</span>
                    <span className="tier-desc">Cross-domain, lateral thinking</span>
                  </div>
                  <div className="score-tier">
                    <span className="tier-range">11–15</span>
                    <span className="tier-name">Brilliant</span>
                    <span className="tier-desc">Surprising but defensible</span>
                  </div>
                </div>
              </div>

              <div className="example-chain">
                <h3 className="example-title">Example</h3>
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
        <p>{mounted ? `Daily Challenge #${dayNum} · ${todayWord}` : '\u00A0'}</p>
      </footer>
    </div>
  );
}
