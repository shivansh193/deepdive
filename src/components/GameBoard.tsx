'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  GameState, ChainLink as ChainLinkType, getDailyWord, getDayNumber,
  getTodayStr, getTierFromScore, loadGame, saveGame, loadStats,
  saveStats, generateShareText, MAX_CHAIN_LENGTH, getScorePercentage, getGrade,
  getMinScoreForLink, getDepthLabel, getMaxChainLength, getEndlessDepthLabel, getEndlessMinScore,
} from '@/lib/game';
import ChainLinkCard from './ChainLink';

interface Props {
  mode: 'daily' | 'endless' | 'freeplay' | 'archive';
  dateStr?: string;
  freeplayWord?: string;
}

export default function GameBoard({ mode, dateStr, freeplayWord }: Props) {
  const effectiveDate = dateStr || getTodayStr();
  const startWord = (mode === 'freeplay' || mode === 'endless') && freeplayWord ? freeplayWord : getDailyWord(effectiveDate);
  const dayNum = getDayNumber(effectiveDate);
  const maxChain = getMaxChainLength(mode === 'endless' ? 'endless' : 'daily');

  const currentDepthLabel = mode === 'endless'
    ? getEndlessDepthLabel
    : getDepthLabel;
  const currentMinScore = mode === 'endless'
    ? getEndlessMinScore
    : getMinScoreForLink;

  const [game, setGame] = useState<GameState>(() => {
    if (mode === 'daily' || mode === 'archive') {
      const saved = loadGame(effectiveDate);
      if (saved) return saved;
    }
    return {
      startWord,
      chain: [],
      gameOver: false,
      totalScore: 0,
      date: effectiveDate,
      mode: mode === 'endless' ? 'endless' : 'daily',
    };
  });

  const [input, setInput] = useState('');
  const [judging, setJudging] = useState(false);
  const [error, setError] = useState('');
  const [showShare, setShowShare] = useState(false);
  const [copied, setCopied] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const chainEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!judging && inputRef.current && !game.gameOver) {
      inputRef.current.focus();
    }
  }, [judging, game.gameOver]);

  useEffect(() => {
    if (chainEndRef.current) {
      chainEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [game.chain.length]);

  const previousWord = game.chain.length > 0
    ? game.chain[game.chain.length - 1].word
    : game.startWord;

  const handleSubmit = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    const word = input.trim();
    if (!word || judging) return;

    if (word.toLowerCase() === previousWord.toLowerCase()) {
      setError("Can't repeat the previous word!");
      return;
    }

    if (game.chain.some(l => l.word.toLowerCase() === word.toLowerCase())) {
      setError("You've already used that word!");
      return;
    }

    setError('');
    setJudging(true);
    setInput('');

    try {
      const res = await fetch('/api/judge', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ previousWord, newWord: word, startWord: game.startWord }),
      });
      const result = await res.json();

      if (!result.valid || result.score === 0) {
        const newGame: GameState = {
          ...game,
          gameOver: true,
        };
        setGame(newGame);

        if (mode === 'daily') {
          saveGame(newGame);
          updateStats(newGame);
        }

        setError(result.explanation || 'No valid connection found. Chain broken!');
        setShowShare(true);
      } else if (result.score < currentMinScore(game.chain.length)) {
        const minRequired = currentMinScore(game.chain.length);
        const depth = currentDepthLabel(game.chain.length);
        const newGame: GameState = {
          ...game,
          gameOver: true,
        };
        setGame(newGame);

        if (mode === 'daily') {
          saveGame(newGame);
          updateStats(newGame);
        }

        setError(`Too obvious for ${depth} depth — need a more creative connection (${minRequired}+ pts, got ${result.score}). ${result.explanation}`);
        setShowShare(true);
      } else {
        const link: ChainLinkType = {
          word,
          score: result.score,
          explanation: result.explanation,
          tier: getTierFromScore(result.score),
        };

        const newChain = [...game.chain, link];
        const chainComplete = newChain.length >= maxChain;

        const newGame: GameState = {
          ...game,
          chain: newChain,
          totalScore: game.totalScore + result.score,
          gameOver: chainComplete,
        };
        setGame(newGame);

        if (mode === 'daily') {
          saveGame(newGame);
          if (chainComplete) {
            updateStats(newGame);
            setShowShare(true);
          }
        }
      }
    } catch {
      setError('Failed to judge connection. Try again.');
    } finally {
      setJudging(false);
    }
  }, [input, judging, previousWord, game, mode, currentDepthLabel, currentMinScore, maxChain]);

  function updateStats(finalGame: GameState) {
    const stats = loadStats();
    const today = getTodayStr();

    stats.gamesPlayed += 1;
    stats.totalScore += finalGame.totalScore;
    stats.averageScore = Math.round(stats.totalScore / stats.gamesPlayed);

    if (finalGame.chain.length > stats.bestChain) {
      stats.bestChain = finalGame.chain.length;
    }
    if (finalGame.totalScore > stats.bestScore) {
      stats.bestScore = finalGame.totalScore;
    }

    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    const yesterdayStr = yesterday.toISOString().split('T')[0];
    const hasYesterday = stats.history.some(h => h.date === yesterdayStr);
    stats.currentStreak = hasYesterday ? stats.currentStreak + 1 : 1;

    stats.history.push({
      date: today,
      chain: finalGame.chain,
      score: finalGame.totalScore,
    });

    if (stats.history.length > 60) {
      stats.history = stats.history.slice(-60);
    }

    saveStats(stats);
  }

  function handleEndGame() {
    const newGame: GameState = { ...game, gameOver: true };
    setGame(newGame);
    if (mode === 'daily') {
      saveGame(newGame);
      updateStats(newGame);
    }
    setShowShare(true);
  }

  function handleShare() {
    const text = generateShareText(game, dayNum);
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className="game-board">
      <div className="game-header">
        <div className="game-meta">
          {mode === 'daily' && <span className="day-label">Day {dayNum}</span>}
          {mode === 'archive' && <span className="day-label">Archive · Day {dayNum}</span>}
          {mode === 'endless' && <span className="day-label">Endless Mode</span>}
          {mode === 'freeplay' && <span className="day-label">Free Play</span>}
        </div>
        <div className="score-display">
          <span className="score-value">{game.totalScore}</span>
          <span className="score-label">pts</span>
          {game.chain.length > 0 && (
            <>
              <span className="score-separator">·</span>
              <span className="score-value">{getScorePercentage(game.totalScore, game.chain.length)}%</span>
              <span className="score-label">{getGrade(getScorePercentage(game.totalScore, game.chain.length))}</span>
            </>
          )}
        </div>
      </div>

      <div className="start-word">
        <h2 className="start-word-text">{game.startWord}<span className="start-word-caret" /></h2>
      </div>

      <div className="chain-container">
        <AnimatePresence>
          {game.chain.map((link, i) => (
            <ChainLinkCard
              key={`${link.word}-${i}`}
              link={link}
              index={i}
              isLatest={i === game.chain.length - 1}
            />
          ))}
        </AnimatePresence>
        {judging && (
            <motion.div
              className="diving-indicator"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3 }}
            >
              <span className="diving-text">Diving deeper</span>
              <span className="diving-dots">
                <span style={{ animation: 'blink 1.4s infinite 0s' }}>.</span>
                <span style={{ animation: 'blink 1.4s infinite 0.2s' }}>.</span>
                <span style={{ animation: 'blink 1.4s infinite 0.4s' }}>.</span>
              </span>
            </motion.div>
          )}
        <div ref={chainEndRef} />
      </div>

      {!game.gameOver && (
        <div className="input-area">
          <div className="input-context">
            <span className="input-from">From: <strong>{previousWord}</strong></span>
            <span className="chain-count">{game.chain.length}{mode !== 'endless' ? `/${MAX_CHAIN_LENGTH}` : ''} links</span>
          </div>
          <div className="depth-indicator">
            <span className="depth-label">{currentDepthLabel(game.chain.length)}</span>
            <span className="depth-req">min score {currentMinScore(game.chain.length)}+</span>
          </div>

          <form onSubmit={handleSubmit} className="input-form">
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={e => setInput(e.target.value)}
              placeholder="Type a connected word..."
              className="word-input"
              disabled={judging}
              autoComplete="off"
              autoCapitalize="off"
              spellCheck={false}
            />
            <button type="submit" className="submit-btn" disabled={judging || !input.trim()}>
              {judging ? (
                <motion.div
                  className="spinner"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                />
              ) : (
                '→'
              )}
            </button>
          </form>

          <AnimatePresence>
            {error && (
              <motion.p
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="error-msg"
              >
                {error}
              </motion.p>
            )}
          </AnimatePresence>

          {game.chain.length > 0 && (
            <button onClick={handleEndGame} className="end-game-btn">
              End Chain & Share
            </button>
          )}
        </div>
      )}

      {(game.gameOver || showShare) && (
        <motion.div
          className="share-area"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          {game.chain.length >= maxChain && (
            <p className="chain-complete-msg">Chain complete — {maxChain} links deep</p>
          )}
          {game.gameOver && error && game.chain.length < maxChain && (
            <p className="chain-break-msg">Chain broken — {error}</p>
          )}
          <div className="final-stats">
            <div className="final-stat">
              <span className="final-stat-value">{game.chain.length}{mode !== 'endless' ? `/${MAX_CHAIN_LENGTH}` : ''}</span>
              <span className="final-stat-label">Links</span>
            </div>
            <div className="final-stat">
              <span className="final-stat-value">{game.totalScore}</span>
              <span className="final-stat-label">Points</span>
            </div>
            <div className="final-stat">
              <span className="final-stat-value">{getScorePercentage(game.totalScore, game.chain.length)}%</span>
              <span className="final-stat-label">Quality</span>
            </div>
            <div className="final-stat">
              <span className="final-stat-value">{getGrade(getScorePercentage(game.totalScore, game.chain.length))}</span>
              <span className="final-stat-label">Grade</span>
            </div>
          </div>
          <button onClick={handleShare} className="share-btn">
            {copied ? 'Copied' : 'Copy results'}
          </button>
        </motion.div>
      )}
    </div>
  );
}
