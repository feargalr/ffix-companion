import type { EntryInput } from '../define';
import { BOSS, STEAL } from './common';

/** A boss steal: every boss on this disc is fought once. */
export const steal = (boss: string, item: string, rate: string, extra: Partial<EntryInput> = {}): EntryInput => ({
  slug: `steal-${boss.toLowerCase().replace(/ /g, '-')}-${item.toLowerCase().replace(/’/g, '').replace(/ /g, '-')}`,
  name: `${item} (steal)`,
  category: 'steal',
  spot: `Boss: ${boss}`,
  description: `${rate} steal.`,
  missability: 'permanent',
  missableKind: 'steal',
  lastOpportunity: BOSS,
  sources: STEAL,
  ...extra,
});
