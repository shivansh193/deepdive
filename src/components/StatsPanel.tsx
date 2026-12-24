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
    { label: 'Games', value: stats.gamesPlayed },
    { label: 'Streak', value: stats.currentStreak },
    { label: 'Best Chain', value: stats.bestChain },
    { label: 'Best Score', value: stats.bestScore },
    { label: 'Avg Score', value: stats.averageScore },
  ];

  return (
    <motion.div
      className="stats-panel"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.2 }}
    >
      <h3 className="stats-title">Your Stats</h3>
      <div className="stats-grid">
        {statItems.map(item => (
          <div key={item.label} className="stat-card">
            <span className="stat-value">{item.value}</span>
            <span className="stat-label">{item.label}</span>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
