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
    }, 400);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="landing">
      <header className="app-header landing-header">
        <div className="header-left">
          <span className="logo">deepdive</span>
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
          <Link href="/play" className="nav-btn" onClick={() => setMenuOpen(false)}>
            How to Play
          </Link>
        </nav>
      </header>

      <section className="landing-hero landing-fade" style={{ animationDelay: '0s' }}>
        <h1 className="landing-title">DeepDive</h1>
        <p className="landing-subtitle">How deep can you go?</p>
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
          Daily Challenge #{dayNum.toLocaleString()} · {todayWord}
        </p>
      </section>

      <section className="landing-scoring-card landing-fade" style={{ animationDelay: '0.4s' }}>
        <h3 className="landing-scoring-title">Scoring</h3>
        <div className="landing-scoring-grid">
          <div className="landing-scoring-item">
            <span className="landing-scoring-range">1–3</span>
            <span className="landing-scoring-label">Obvious</span>
          </div>
          <div className="landing-scoring-item">
            <span className="landing-scoring-range">4–6</span>
            <span className="landing-scoring-label">Related</span>
          </div>
          <div className="landing-scoring-item">
            <span className="landing-scoring-range">7–10</span>
            <span className="landing-scoring-label">Creative</span>
          </div>
          <div className="landing-scoring-item">
            <span className="landing-scoring-range">11–15</span>
            <span className="landing-scoring-label">Brilliant</span>
          </div>
        </div>
      </section>

      <footer className="landing-footer landing-fade" style={{ animationDelay: '0.5s' }}>
        A daily knowledge game — how deep can you go?
      </footer>
    </div>
  );
}
