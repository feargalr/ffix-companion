import type { SourceId } from '../../types/game';

/** Pickups: checked in both directions against each of these lists. */
export const PICKUP: SourceId[] = ['jegged', 'steam-guide', 'gamefaqs-shotgunnova', 'gamefaqs-vinheim', 'gamefaqs-aiex'];
/** Boss steals: guides that publish steal tables for the whole disc. */
export const STEAL: SourceId[] = ['jegged', 'gamefaqs-shotgunnova', 'gamefaqs-vinheim'];
/** The last chain of Mognet letters. */
export const LETTERS: SourceId[] = ['jegged', 'steam-guide', 'gamefaqs-shotgunnova', 'gamefaqs-vinheim'];
/** The Nero family quest. These lists probably share one origin. */
export const NERO: SourceId[] = ['jegged', 'caves-of-narshe', 'gamer-guides', 'game8'];

export const BOSS = 'During the boss fight';
/** Shown where the player might otherwise forget the quest that runs beside the last dungeon. */
export const NERO_REMINDER = 'Doing the Lindblum hideout quest? Go back to the Theatre District after each big scene or boss.';

/** Neutral stand-ins for place names that give the ending away. */
export const LAST_DUNGEON = 'The Last Dungeon';
