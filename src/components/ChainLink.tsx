'use client';

import { motion } from 'framer-motion';
import { ChainLink as ChainLinkType } from '@/lib/game';

interface Props {
  link: ChainLinkType;
  index: number;
  isLatest: boolean;
}

export default function ChainLinkCard({ link, index, isLatest }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.4 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={isLatest ? {
        type: 'spring',
        damping: 20,
        stiffness: 200,
      } : {
        duration: 0.3,
        delay: index * 0.03,
      }}
      className="chain-link"
      data-tier={link.tier}
    >
      <div className="chain-link-main">
        <span className="chain-link-word">{link.word}</span>
        <span className="chain-link-pts">+{link.score}</span>
      </div>
      <p className="chain-link-why">{link.explanation}</p>
    </motion.div>
  );
}
