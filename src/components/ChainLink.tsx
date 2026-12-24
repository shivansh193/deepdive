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
      initial={{ opacity: 0, y: 20, scale: 0.8 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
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
        <motion.span
          className="chain-link-pts"
          initial={isLatest ? { opacity: 0, scale: 0 } : { opacity: 1, scale: 1 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={isLatest ? {
            type: 'spring',
            damping: 15,
            stiffness: 300,
            delay: 0.3,
          } : { duration: 0 }}
        >
          +{link.score}
        </motion.span>
      </div>
      <p className="chain-link-why">{link.explanation}</p>
    </motion.div>
  );
}
