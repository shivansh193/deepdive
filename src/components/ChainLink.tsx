'use client';

import { motion } from 'framer-motion';
import { ChainLink as ChainLinkType, getTierColor } from '@/lib/game';

interface Props {
  link: ChainLinkType;
  index: number;
  isLatest: boolean;
}

export default function ChainLinkCard({ link, index, isLatest }: Props) {
  const color = getTierColor(link.tier);
  const tierLabel = {
    direct: 'Direct',
    medium: 'Medium',
    creative: 'Creative',
    brilliant: 'Brilliant',
  }[link.tier];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.4, delay: isLatest ? 0 : index * 0.05 }}
      className="chain-link-card"
      style={{ '--tier-color': color } as React.CSSProperties}
    >
      <div className="chain-link-connector">
        <svg width="24" height="32" viewBox="0 0 24 32">
          <path d="M12 0 L12 12 L6 12 L12 24 L18 12 L12 12" fill="currentColor" opacity="0.3" />
        </svg>
      </div>
      <div className="chain-link-content">
        <div className="chain-link-header">
          <span className="chain-link-word">{link.word}</span>
          <div className="chain-link-score-badge" style={{ background: color }}>
            <span className="chain-link-score">+{link.score}</span>
            <span className="chain-link-tier">{tierLabel}</span>
          </div>
        </div>
        <p className="chain-link-explanation">{link.explanation}</p>
      </div>
    </motion.div>
  );
}
