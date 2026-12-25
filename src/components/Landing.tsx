'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { getDailyWord, getDayNumber, getTodayStr } from '@/lib/game';

const exampleChain = [
  { word: 'Computers', size: 'start', pts: null },
  { word: 'Silicon', size: 'direct', pts: 2 },
  { word: 'Sand', size: 'medium', pts: 5 },
  { word: 'Glass', size: 'creative', pts: 8 },
  { word: 'Telescope', size: 'brilliant', pts: 12 },
];

export default function Landing() {
  const todayWord = getDailyWord(getTodayStr());
  const dayNum = getDayNumber(getTodayStr());
  const [revealed, setRevealed] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setRevealed(prev => {
        if (prev >= exampleChain.length) {
          clearInterval(timer);
          return prev;
        }
        return prev + 1;
      });
    }, 500);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="landing">
      <header className="app-header landing-header">
        <div className="header-left">
          <Link href="/" className="logo" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '8px' }}>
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
          <Link href="/play" className="nav-btn" onClick={() => setMenuOpen(false)}>
            Play
          </Link>
          <Link href="#how-to-play" className="nav-btn" onClick={() => setMenuOpen(false)}>
            Rules
          </Link>
        </nav>
      </header>

      <section className="landing-hero landing-fade" style={{ animationDelay: '0s' }}>
        <h1 className="landing-title">DeepDive</h1>
        <p className="landing-subtitle">A daily word-chain game. Connect concepts — the more creative the link, the higher the score. AI judges every connection.</p>
      </section>

      <section className="landing-chain-hero landing-fade" style={{ animationDelay: '0.1s' }}>
        <div className="landing-example-chain">
          {exampleChain.map((item, i) => (
            <motion.div
              key={item.word}
              className={`landing-chain-word ${item.size}`}
              initial={{ opacity: 0, y: 20, scale: 0.9 }}
              animate={i < revealed ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 20, scale: 0.9 }}
              transition={{ type: 'spring', damping: 20, stiffness: 200 }}
            >
              {item.size === 'start' && <span className="landing-start-label">START</span>}
              <span className="landing-word-text">{item.word}</span>
              {item.pts && <span className="landing-word-pts">+{item.pts}</span>}
            </motion.div>
          ))}
        </div>
      </section>

      <section className="landing-cta-section landing-fade" style={{ animationDelay: '0.3s' }}>
        <Link href="/play" className="landing-cta-button">
          Play Today&apos;s Chain
        </Link>
        <p className="landing-meta">
          Daily Challenge #{dayNum.toLocaleString()} · <em>{todayWord}</em>
        </p>
      </section>

      {/* How to play */}
      <section id="how-to-play" className="landing-how-to-play landing-fade" style={{ animationDelay: '0.35s' }}>
        <h3 className="landing-section-title">How it works</h3>
        <div className="landing-steps">
          <div className="landing-step">
            <span className="landing-step-num">1</span>
            <div>
              <p className="landing-step-title">Start with a word</p>
              <p className="landing-step-desc">Every day, a new seed word appears. Begin your chain from there.</p>
            </div>
          </div>
          <div className="landing-step">
            <span className="landing-step-num">2</span>
            <div>
              <p className="landing-step-title">Go deeper</p>
              <p className="landing-step-desc">Type a connected word. The more creative the connection, the higher the score.</p>
            </div>
          </div>
          <div className="landing-step">
            <span className="landing-step-num">3</span>
            <div>
              <p className="landing-step-title">Chase brilliance</p>
              <p className="landing-step-desc">AI judges each link. Obvious gets 1–3 pts. Brilliant gets 11–15. How deep can your chain go?</p>
            </div>
          </div>
        </div>
      </section>

      <section className="landing-scoring-card landing-fade" style={{ animationDelay: '0.4s' }}>
        <h3 className="landing-scoring-title">Scoring</h3>
        <div className="landing-scoring-grid">
          <div className="landing-scoring-item">
            <span className="landing-scoring-range" style={{ color: '#A3A3A3' }}>1–3</span>
            <span className="landing-scoring-label">Obvious</span>
          </div>
          <div className="landing-scoring-item">
            <span className="landing-scoring-range" style={{ color: '#D4A574' }}>4–6</span>
            <span className="landing-scoring-label">Related</span>
          </div>
          <div className="landing-scoring-item">
            <span className="landing-scoring-range" style={{ color: '#EF4444' }}>7–10</span>
            <span className="landing-scoring-label">Creative</span>
          </div>
          <div className="landing-scoring-item">
            <span className="landing-scoring-range landing-brilliant-glow" style={{ color: '#FF6B6B' }}>11–15</span>
            <span className="landing-scoring-label">Brilliant</span>
          </div>
        </div>
      </section>

      <footer className="landing-footer landing-fade" style={{ animationDelay: '0.5s' }}>
        <p>A daily knowledge chain game</p>
        <p style={{ marginTop: '8px' }}>
          <a href="https://github.com/shivansh193/deepdive" target="_blank" rel="noopener noreferrer" style={{ color: '#EF4444', opacity: 0.6, textDecoration: 'none' }}>
            GitHub
          </a>
          {' · '}Built for ForgeHacks 2026
        </p>
      </footer>
    </div>
  );
}
