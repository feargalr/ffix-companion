import { defineArea, ref } from '../define';
import { BEFORE_TERRA, END_OF_DISC, PICKUP } from './common';

const A = 'dali-tournament';

export default defineArea(
  {
    id: A,
    disc: 3,
    order: 4,
    location: 'Dali & Observatory Mountain',
    visit: 'During the Tournament',
    chapter: 'The Card Tournament',
    optional: true,
    summary:
      'A detour that only works while the tournament is on. With the mayor away you can search his house, get behind the windmill and find the last of the three rare coffees.',
    party: 'Zidane',
    partyIds: ['zidane'],
    spoilerLevel: 1,
    departure: {
      trigger: 'Finishing the final match of the tournament back in Treno, win or lose',
      consequence: 'The mayor comes home and the Burman Coffee can no longer be found, which ends the rare-coffee sidequest.',
    },
    tips: [
      'Go through the South Gate with your Gate Pass.',
      'The windmill is only still during this visit. That is what lets you reach the two chests upstairs.',
      'Mu and Ragtime Mouse can still be found in this area if you haven’t dealt with them.',
    ],
  },
  { missability: 'permanent', missableKind: 'pickup', closesWithArea: 'treno-tournament', lastOpportunity: 'Before you finish the card tournament', sources: [...PICKUP, 'gamefaqs-aiex'] },
  [
    { slug: 'mini-brahne', name: 'Mini-Brahne (key item)', category: 'key-item', spot: 'Mayor’s house — desk', description: 'Choose to look around the room, then check the desk.', missableKind: 'unique' },
    { slug: 'mayors-key', name: 'Mayor’s Key (key item)', category: 'key-item', spot: 'Mayor’s house — heater', description: 'Keep searching the empty desk until the sleeping boy is fast asleep, then check the heater. Checking it too soon wakes him.', missableKind: 'unique', priority: 'critical' },
    { slug: 'cachusha', name: 'Cachusha', category: 'treasure', spot: 'Windmill — upstairs', description: 'Climb the ladder and open the chest.' },
    { slug: 'elixir', name: 'Elixir', category: 'treasure', spot: 'Windmill — upstairs', description: 'Second chest, on the lower side. Use the wooden platform by the ladder.' },
    { slug: 'gil-30000', name: '30,000 Gil', category: 'treasure', spot: 'Behind the windmill', description: 'Unlock the back door with the Mayor’s Key. The chest is hidden on the right.', requires: [ref(3, A, 'mayors-key')], priority: 'important' },
    { slug: 'burman-coffee', name: 'Burman Coffee (key item)', category: 'key-item', spot: 'Behind the windmill', description: 'Check the empty chest a second time.', requires: [ref(3, A, 'gil-30000')], missableKind: 'unique' },
    {
      slug: 'morrid-coffees',
      name: 'Rare coffees: hand all three to Morrid',
      category: 'sidequest',
      spot: 'Observatory Mountain — Morrid’s house',
      description: 'Give Morrid the Moccha, Kirman and Burman Coffees. He sends his model ship to the Tantalus hideout.',
      reward: 'Mini-Prima Vista, delivered to Lindblum',
      requires: ['d1.lindblum-kingdom.moccha-coffee', 'd2.madain-sari.kirman-coffee', ref(3, A, 'burman-coffee')],
      missableKind: 'unique',
      closesWithArea: END_OF_DISC,
      lastOpportunity: BEFORE_TERRA,
      caveats: ['If you’re missing the Moccha Coffee, it is still by the water at the South Gate near Chocobo’s Forest. You can hand everything in later on Disc 3.'],
    },
  ],
);
