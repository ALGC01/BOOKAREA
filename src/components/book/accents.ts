import type { CSSProperties } from 'react';
import type { Accent } from '@/data/bookContent';

export const delayStyle = (ms: number) => ({ '--delay': `${ms}ms` }) as CSSProperties;

export const accentKicker: Record<Accent, string> = {
  gold: 'text-gold-700',
  wine: 'text-wine-700',
  rose: 'text-wine-500',
  royal: 'text-royal-500',
  silver: 'text-silver-600',
};

export const dividerTheme: Record<Accent, { surface: string; title: string; kicker: string }> = {
  gold: { surface: 'bg-paper', title: 'text-wine-700', kicker: 'text-gold-700' },
  wine: { surface: 'bg-wine-900', title: 'text-ivory', kicker: 'text-gold-300' },
  rose: { surface: 'bg-rose-100', title: 'text-wine-700', kicker: 'text-wine-500' },
  royal: { surface: 'bg-royal-700', title: 'text-ivory', kicker: 'text-silver-200' },
  silver: { surface: 'bg-silver-200', title: 'text-royal-700', kicker: 'text-royal-500' },
};
