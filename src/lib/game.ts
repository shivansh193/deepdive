export const MAX_CHAIN_LENGTH = 10;
export const ENDLESS_MODE_MAX = 999;
export const MAX_SCORE_PER_LINK = 15;

export const DEPTH_THRESHOLDS: { minScore: number; label: string }[] = [
  { minScore: 1, label: 'Surface' },
  { minScore: 1, label: 'Surface' },
  { minScore: 1, label: 'Surface' },
  { minScore: 3, label: 'Shallow' },
  { minScore: 3, label: 'Shallow' },
  { minScore: 3, label: 'Shallow' },
  { minScore: 5, label: 'Deep' },
  { minScore: 5, label: 'Deep' },
  { minScore: 5, label: 'Deep' },
  { minScore: 7, label: 'Abyss' },
];

export function getMinScoreForLink(linkIndex: number): number {
  if (linkIndex >= DEPTH_THRESHOLDS.length) return 7;
  return DEPTH_THRESHOLDS[linkIndex].minScore;
}

export function getDepthLabel(linkIndex: number): string {
  if (linkIndex >= DEPTH_THRESHOLDS.length) return 'Abyss';
  return DEPTH_THRESHOLDS[linkIndex].label;
}

export function getScorePercentage(totalScore: number, chainLength: number): number {
  if (chainLength === 0) return 0;
  return Math.round((totalScore / (chainLength * MAX_SCORE_PER_LINK)) * 100);
}

export function getGrade(percentage: number): string {
  if (percentage >= 90) return 'S';
  if (percentage >= 75) return 'A';
  if (percentage >= 60) return 'B';
  if (percentage >= 45) return 'C';
  if (percentage >= 30) return 'D';
  return 'F';
}

export interface ChainLink {
  word: string;
  score: number;
  explanation: string;
  tier: 'direct' | 'medium' | 'creative' | 'brilliant';
}

export interface GameState {
  startWord: string;
  chain: ChainLink[];
  gameOver: boolean;
  totalScore: number;
  date: string;
  mode: 'daily' | 'endless';
}

export function getMaxChainLength(mode: 'daily' | 'endless'): number {
  return mode === 'endless' ? ENDLESS_MODE_MAX : MAX_CHAIN_LENGTH;
}

export function getEndlessDepthLabel(linkIndex: number): string {
  if (linkIndex < 3) return 'Surface';
  if (linkIndex < 6) return 'Shallow';
  if (linkIndex < 10) return 'Deep';
  if (linkIndex < 15) return 'Abyss';
  if (linkIndex < 25) return 'Mariana';
  return 'Core';
}

export function getEndlessMinScore(linkIndex: number): number {
  if (linkIndex < 3) return 1;
  if (linkIndex < 6) return 3;
  if (linkIndex < 10) return 5;
  if (linkIndex < 15) return 5;
  if (linkIndex < 25) return 7;
  return 7;
}

export interface GameStats {
  gamesPlayed: number;
  currentStreak: number;
  bestChain: number;
  bestScore: number;
  averageScore: number;
  totalScore: number;
  history: { date: string; chain: ChainLink[]; score: number }[];
}

import { DAILY_CHALLENGES } from './daily-challenges';

const DAILY_WORDS = DAILY_CHALLENGES.map(c => c.startWord);

function seededIndex(daysSinceEpoch: number, listLength: number): number {
  let hash = daysSinceEpoch * 2654435761;
  hash = ((hash >>> 16) ^ hash) * 0x45d9f3b;
  hash = ((hash >>> 16) ^ hash) * 0x45d9f3b;
  hash = (hash >>> 16) ^ hash;
  return ((hash % listLength) + listLength) % listLength;
}

export function getDailyWord(dateStr?: string): string {
  const date = dateStr ? new Date(dateStr) : new Date();
  const epoch = new Date('2024-01-01');
  const daysSinceEpoch = Math.floor((date.getTime() - epoch.getTime()) / (1000 * 60 * 60 * 24));
  return DAILY_WORDS[seededIndex(daysSinceEpoch, DAILY_WORDS.length)];
}

export function getDayNumber(dateStr?: string): number {
  const date = dateStr ? new Date(dateStr) : new Date();
  const epoch = new Date('2024-01-01');
  return Math.floor((date.getTime() - epoch.getTime()) / (1000 * 60 * 60 * 24)) + 1;
}

export function getTodayStr(): string {
  return new Date().toISOString().split('T')[0];
}

export function getTierFromScore(score: number): ChainLink['tier'] {
  if (score <= 3) return 'direct';
  if (score <= 6) return 'medium';
  if (score <= 10) return 'creative';
  return 'brilliant';
}

export function getTierColor(tier: ChainLink['tier']): string {
  switch (tier) {
    case 'direct': return 'var(--tier-direct)';
    case 'medium': return 'var(--tier-medium)';
    case 'creative': return 'var(--tier-creative)';
    case 'brilliant': return 'var(--tier-brilliant)';
  }
}

export function getDefaultStats(): GameStats {
  return {
    gamesPlayed: 0,
    currentStreak: 0,
    bestChain: 0,
    bestScore: 0,
    averageScore: 0,
    totalScore: 0,
    history: [],
  };
}

export function loadStats(): GameStats {
  if (typeof window === 'undefined') return getDefaultStats();
  const raw = localStorage.getItem('deepdive-stats');
  return raw ? JSON.parse(raw) : getDefaultStats();
}

export function saveStats(stats: GameStats): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem('deepdive-stats', JSON.stringify(stats));
}

export function loadGame(dateStr: string): GameState | null {
  if (typeof window === 'undefined') return null;
  const raw = localStorage.getItem(`deepdive-game-${dateStr}`);
  return raw ? JSON.parse(raw) : null;
}

export function saveGame(game: GameState): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(`deepdive-game-${game.date}`, JSON.stringify(game));
}

export function generateShareText(game: GameState, dayNum: number): string {
  const chainWords = [game.startWord, ...game.chain.map(l => l.word)].join(' → ');
  const tierEmojis = game.chain.map(l => {
    switch (l.tier) {
      case 'direct': return '🟢';
      case 'medium': return '🟡';
      case 'creative': return '🔴';
      case 'brilliant': return '🟠';
    }
  }).join('');
  const pct = getScorePercentage(game.totalScore, game.chain.length);
  const grade = getGrade(pct);
  return `🧠 DeepDive Day ${dayNum}\n${chainWords}\n${tierEmojis}\n${game.chain.length}/${MAX_CHAIN_LENGTH} links · ${game.totalScore} pts · ${pct}% ${grade}\nhttps://deepdive-kohl-theta.vercel.app`;
}
