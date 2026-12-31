import { defineArea } from '../define';
import { PICKUP } from './common';

export default defineArea(
  {
    id: 'terra',
    disc: 3,
    order: 23,
    location: 'Terra',
    visit: 'The Blue World',
    chapter: 'Another World',
    summary: 'A single winding path with seven chests, most of them a little off the main route.',
    party: 'Zidane and three of your choice',
    partyIds: ['zidane'],
    partyOptionalIds: ['vivi', 'garnet', 'steiner', 'freya', 'quina', 'eiko', 'amarant'],
    spoilerLevel: 2,
    departure: { trigger: 'Climbing the last stairs into Bran Bal', consequence: 'No guide says you can come back for chests you left, so treat this as the last chance.' },
    tips: [
      'Hecteyes teach Quina Roulette and Ring Leaders teach Magic Hammer, if either is missing.',
      'Check your party’s equipment before the last stairs. Bran Bal splits everyone up, and fixed fights follow.',
      'Whenever the girl runs ahead, look for a side path before you follow.',
    ],
  },
  { missability: 'permanent', missableKind: 'pickup', lastOpportunity: 'Before entering Bran Bal', sources: [...PICKUP, 'gamefaqs-aiex'] },
  [
    { slug: 'coronet', name: 'Coronet', category: 'treasure', spot: 'Down the stairs on the left', description: 'Jump across the two ledges.' },
    { slug: 'dragon-wrist', name: 'Dragon Wrist', category: 'treasure', spot: 'Beyond the Coronet', description: 'Keep jumping north from the same platforms.' },
    { slug: 'elixir', name: 'Elixir', category: 'treasure', spot: 'Next screen north', description: 'Chest on the left.' },
    { slug: 'remedy', name: 'Remedy', category: 'treasure', spot: 'Webbed ledges — bottom right', description: 'Climb down two webs on the right.' },
    { slug: 'mythril-racket', name: 'Mythril Racket', category: 'treasure', spot: 'Webbed ledges — middle left', description: 'Climb back up one level and jump the gap on the left.' },
    { slug: 'demons-vest', name: 'Demon’s Vest', category: 'treasure', spot: 'Webbed ledges — bottom left', description: 'Down the last web, near the girl.' },
    { slug: 'minervas-plate', name: 'Minerva’s Plate', category: 'treasure', spot: 'After the blue bridge — hidden path', description: 'At the top of the first stairs, keep walking left into the wall. A hidden path leads down to the chest.', priority: 'important' },
  ],
);
