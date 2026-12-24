'use client';

import { getDailyWord, getDayNumber, getTodayStr } from '@/lib/game';

interface Props {
  onPlay: () => void;
}

const exampleChain = [
  { word: 'Computers', size: 'start', pts: null },
  { word: 'Silicon', size: 'direct', pts: 2 },
  { word: 'Sand', size: 'medium', pts: 5 },
  { word: 'Glass', size: 'creative', pts: 8 },
  { word: 'Telescope', size: 'brilliant', pts: 12 },
];

export default function Landing({ onPlay }: Props) {
  const todayWord = getDailyWord(getTodayStr());
  const dayNum = getDayNumber(getTodayStr());

  return (
    <div className="landing">
      <section className="landing-hero landing-fade" style={{ animationDelay: '0s' }}>
        <h1 className="landing-title">DeepDive</h1>
        <p className="landing-subtitle">How deep can you go?</p>
        <p className="landing-desc">
          A daily knowledge chain game. Connect ideas. Score points. Go deeper.
        </p>
        <button className="landing-cta" onClick={onPlay}>
          Play today&apos;s challenge →
        </button>
        <p className="landing-meta">
          Day {dayNum.toLocaleString()} · Starts with: {todayWord}
        </p>
      </section>

      <section className="landing-example landing-fade" style={{ animationDelay: '0.15s' }}>
        <div className="landing-example-chain">
          {exampleChain.map((item) => (
            <div key={item.word} className={`landing-chain-word ${item.size}`}>
              {item.size === 'start' && <span className="landing-start-label">START</span>}
              <span className="landing-word-text">{item.word}</span>
              {item.pts && <span className="landing-word-pts">+{item.pts}</span>}
            </div>
          ))}
        </div>
      </section>

      <section className="landing-steps landing-fade" style={{ animationDelay: '0.3s' }}>
        <div className="landing-step">
          <span className="landing-step-num">01</span>
          <div>
            <h3 className="landing-step-title">Get today&apos;s topic</h3>
            <p className="landing-step-desc">Same word for everyone, every day.</p>
          </div>
        </div>
        <div className="landing-step">
          <span className="landing-step-num">02</span>
          <div>
            <h3 className="landing-step-title">Build a chain</h3>
            <p className="landing-step-desc">Type related concepts. AI judges each connection.</p>
          </div>
        </div>
        <div className="landing-step">
          <span className="landing-step-num">03</span>
          <div>
            <h3 className="landing-step-title">Go deeper</h3>
            <p className="landing-step-desc">Creative connections score more. How deep can you go?</p>
          </div>
        </div>
      </section>

      <section className="landing-scoring landing-fade" style={{ animationDelay: '0.45s' }}>
        <span className="landing-score-tier">Obvious <em>1–3</em></span>
        <span className="landing-score-sep">·</span>
        <span className="landing-score-tier">Related <em>4–6</em></span>
        <span className="landing-score-sep">·</span>
        <span className="landing-score-tier">Creative <em>7–10</em></span>
        <span className="landing-score-sep">·</span>
        <span className="landing-score-tier">Brilliant <em>11–15</em></span>
      </section>

      <footer className="landing-footer landing-fade" style={{ animationDelay: '0.6s' }}>
        Built for ForgeHacks 2026 · AI + Education
      </footer>
    </div>
  );
}
