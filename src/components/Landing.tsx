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
              initial={{ opacity: 0, scale: 0.5, x: -20 }}
              animate={i < revealed ? { opacity: 1, scale: 1, x: 0 } : { opacity: 0, scale: 0.5, x: -20 }}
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

      <section className="landing-how landing-fade" style={{ animationDelay: '0.4s' }}>
        <div className="landing-how-item">
          <span className="landing-how-label">Start</span>
          <p className="landing-how-text">Get today&apos;s word. Same for everyone.</p>
        </div>
        <div className="landing-how-item">
          <span className="landing-how-label">Chain</span>
          <p className="landing-how-text">Type connections. AI judges each one.</p>
        </div>
        <div className="landing-how-item">
          <span className="landing-how-label">Dive</span>
          <p className="landing-how-text">Creative leaps score more. Go deeper.</p>
        </div>
      </section>

      <section className="landing-scoring landing-fade" style={{ animationDelay: '0.5s' }}>
        <span className="landing-score-tier">Obvious <em>1–3</em></span>
        <span className="landing-score-sep">·</span>
        <span className="landing-score-tier">Related <em>4–6</em></span>
        <span className="landing-score-sep">·</span>
        <span className="landing-score-tier">Creative <em>7–10</em></span>
        <span className="landing-score-sep">·</span>
        <span className="landing-score-tier">Brilliant <em>11–15</em></span>
      </section>

      <footer className="landing-footer landing-fade" style={{ animationDelay: '0.6s' }}>
        A daily knowledge game — how deep can you go?
      </footer>
    </div>
  );
}
