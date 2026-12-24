'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { GameStats, getDefaultStats, loadStats } from '@/lib/game';

export default function StatsPanel() {
  const [stats, setStats] = useState<GameStats>(getDefaultStats());

  useEffect(() => {
    setStats(loadStats());
  }, []);

  const statItems = [
    { label: 'Played', value: stats.gamesPlayed },
    { label: 'Streak', value: stats.currentStreak },
    { label: 'Best Chain', value: stats.bestChain },
    { label: 'Best Score', value: stats.bestScore },
    { label: 'Average', value: stats.averageScore },
  ];

  return (
    <motion.div
      className="stats-panel"
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
    >
      <h3 className="stats-title">Your Stats</h3>
      <div className="stats-grid">
        {statItems.map((item, i) => (
          <motion.div
            key={item.label}
            className="stat-card"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.06, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="stat-value">{item.value}</span>
            <span className="stat-label">{item.label}</span>
          </motion.div>
        ))}
      </div>

      {stats.gamesPlayed === 0 && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          style={{
            textAlign: 'center',
            color: 'var(--text-tertiary)',
            fontSize: '0.875rem',
            padding: 'var(--space-8) 0',
          }}
        >
          Play your first game to see stats here.
        </motion.p>
      )}
    </motion.div>
  );
}
