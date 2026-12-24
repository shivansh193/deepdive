'use client';

import { motion } from 'framer-motion';
import { ChainLink as ChainLinkType, getTierColor } from '@/lib/game';

interface Props {
  link: ChainLinkType;
  index: number;
  isLatest: boolean;
}

const tierLabels: Record<ChainLinkType['tier'], string> = {
  direct: 'Direct',
  medium: 'Medium',
  creative: 'Creative',
  brilliant: 'Brilliant',
};

export default function ChainLinkCard({ link, index, isLatest }: Props) {
  const color = getTierColor(link.tier);

  return (
    <motion.div
      initial={{ opacity: 0, x: -12, scale: 0.97 }}
      animate={{ opacity: 1, x: 0, scale: 1 }}
      transition={{
        duration: 0.5,
        delay: isLatest ? 0 : index * 0.04,
        ease: [0.16, 1, 0.3, 1],
      }}
      className="chain-link-card"
      style={{ '--tier-color': color } as React.CSSProperties}
    >
      <div className="chain-link-connector" />
      <div className="chain-link-content">
        <div className="chain-link-header">
          <span className="chain-link-word">{link.word}</span>
          <div className="chain-link-score-badge" style={{ background: color }}>
            <span className="chain-link-score">+{link.score}</span>
            <span className="chain-link-tier">{tierLabels[link.tier]}</span>
          </div>
        </div>
        <p className="chain-link-explanation">{link.explanation}</p>
      </div>
    </motion.div>
  );
}
