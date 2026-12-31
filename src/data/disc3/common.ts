import type { SourceId } from '../../types/game';

/** Pickups: checked in both directions against each of these lists. */
export const PICKUP: SourceId[] = ['jegged', 'steam-guide', 'gamefaqs-shotgunnova', 'gamefaqs-vinheim'];
/** Boss steals: guides that publish steal tables. */
export const STEAL: SourceId[] = ['jegged', 'gamefaqs-shotgunnova', 'gamefaqs-vinheim'];
/** ATE names and triggers. */
export const ATE: SourceId[] = ['steam-ate-guide', 'gamefaqs-shotgunnova', 'jegged'];
/** Mognet letters. */
export const MOGNET: SourceId[] = ['steam-guide', 'gamefaqs-vinheim', 'gamefaqs-shotgunnova'];
/** Stiltzkin and other story-adjacent facts. */
export const STORY: SourceId[] = ['jegged', 'steam-guide', 'gamefaqs-shotgunnova'];

/** Everything that closes with the disc points here. */
export const END_OF_DISC = 'four-shrines';
export const BEFORE_TERRA = 'Before entering the Shimmering Island at the end of Disc 3';

/** Closing point shared by the first three Disc 3 dungeons. */
export const REENTRY = 'Jegged says you can’t come back to this place. Shotgunnova and Vinheim say it stays open until the end of Disc 3. Take everything on this visit to be safe.';
/** Chocograph locations, abilities and rewards. */
export const CHOCO: SourceId[] = ['jegged', 'gamefaqs-shotgunnova', 'gamefaqs-vinheim'];
