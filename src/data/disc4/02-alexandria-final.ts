import { defineArea, ref } from '../define';
import { LETTERS } from './common';

const A = 'alexandria-final';
const DEALS = [
  'd1.burmecia.stiltzkin-333',
  'd2.cleyra-settlement.stiltzkin-444',
  'd2.fossil-roo.stiltzkin-555',
  'd2.conde-petie-mountain-path.stiltzkin-666',
  'd3.alexandria-vivi-return.stiltzkin-777',
  'd3.oeilvert.stiltzkin-888',
  'd3.bran-bal.stiltzkin-2222',
];

export default defineArea(
  {
    id: A,
    disc: 4,
    order: 2,
    location: 'Alexandria',
    visit: 'The Steeple',
    chapter: 'Loose Ends',
    optional: true,
    summary: 'Stiltzkin has settled here with his last deal, and Kupo has a letter that starts the final Mognet quest.',
    party: 'Any four',
    partyIds: ['zidane', 'vivi', 'garnet', 'steiner', 'freya', 'quina', 'eiko', 'amarant'],
    spoilerLevel: 1,
    tips: [
      'Chests and cards you left here on Disc 3 should still be waiting. Check that area’s list.',
      'Jump rope is at the church now. Bring Vivi or Eiko if you still want its cards or key item from Disc 1’s list.',
    ],
  },
  { missability: 'none', sources: LETTERS },
  [
    { slug: 'stiltzkin-5555', name: 'Stiltzkin’s deal (5,555 Gil)', category: 'sidequest', spot: 'Steeple', description: 'The last of eight deals. He stays here, so there’s no hurry.', reward: 'Moonstone, Ruby, Elixir', priority: 'important', rewardUniqueness: 'limited', caveats: ['This is one of only four Moonstones in the game.'] },
    { slug: 'stiltzkin-ribbon', name: 'Ribbon: thank-you gift from Stiltzkin', category: 'sidequest', spot: 'Steeple', description: 'Talk to him again after the last deal. He only gives it to someone who bought all eight.', reward: 'Ribbon', requirements: ['All eight of Stiltzkin’s deals'], requires: [...DEALS, ref(4, A, 'stiltzkin-5555')], priority: 'important', rewardUniqueness: 'limited' },
    { slug: 'kupo-letter', name: 'Mognet: take Kupo’s letter to Atla', category: 'mognet', spot: 'Steeple — Kupo', description: 'Choose Mognet when you talk to Kupo. It’s the first of six deliveries.', caveats: ['It doesn’t matter how many earlier letters you delivered.', 'Steam’s guide says you can start on Disc 3 if you delivered enough letters, and Vinheim hints at it too. Jegged and Shotgunnova say it only works on Disc 4.'] },
  ],
);
