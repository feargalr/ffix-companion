import { defineArea, ref } from '../define';
import { CHOCO } from './common';

const A = 'forgotten-continent';
const MOUNTAIN = ref(3, 'chocographs-disc3', 'dawn-lagoon-treasure');
const PEPPER = 'Uses one Dead Pepper.';

export default defineArea(
  {
    id: A,
    disc: 3,
    order: 12,
    location: 'Forgotten Continent',
    visit: 'First Landing',
    chapter: 'Two Parties',
    summary: 'You pick three people to go with Zidane, then walk a long way to the marked ruin. If Choco has the Mountain ability, there are four treasures to find on the way.',
    party: 'Zidane and three of your choice',
    partyIds: ['zidane'],
    partyOptionalIds: ['vivi', 'garnet', 'steiner', 'freya', 'quina', 'eiko', 'amarant'],
    spoilerLevel: 2,
    departure: {
      trigger: 'Entering Oeilvert',
      consequence: 'Nothing here is lost for good. Everything on this continent can be reached again by airship.',
    },
    tips: [
      'No one can use magic in the ruin. Take people who hit hard, and leave Eiko and Vivi for the other group.',
      'Quina suits the group that stays behind if they know LV5 Death.',
      'Examine the airship to open a small shop.',
      'There’s a fourth Qu’s Marsh just north of where you land, with Chocobo tracks beyond it.',
      'If you’re collecting friendly monsters, keep your one Emerald for the Jabberwock.',
    ],
  },
  { missability: 'none', sources: CHOCO },
  [
    {
      slug: 'friendly-jabberwock',
      name: 'Friendly Monster: Jabberwock',
      category: 'sidequest',
      spot: 'Seaways Canyon — forests near Oeilvert',
      description: 'Give it an Emerald. You get the Moonstone the next friendly monster wants.',
      reward: 'Moonstone + 40 AP',
      requirements: ['1 Emerald'],
      requires: ['d2.madain-sari.friendly-nymph'],
      priority: 'important',
      caveats: ['The AP goes to whoever is in the party. You can leave this until you have the airship and your usual team.'],
    },
    { slug: 'dusk-plains-treasure', name: 'Dusk Plains treasure', category: 'chocograph', chocograph: { number: 15, role: 'treasure' }, spot: 'South-west of Oeilvert, by the coast', description: 'Cross the mountains from the ruin and dig near the small patch of forest.', reward: '12 Phoenix Down, 14 Ore, Kaiser Knuckles, Iron Man Card', requires: [ref(3, 'chocographs-disc3', 'dusk-plains-dig'), MOUNTAIN] },
    { slug: 'forgotten-plains-treasure', name: 'Forgotten Plains treasure', category: 'chocograph', chocograph: { number: 16, role: 'treasure' }, spot: 'North-west peninsula', description: 'Dig on the grassy plateau just west of the castle in the canyon.', reward: '17 Ore, 5 Ether, 14 Opal, Demon’s Mail', requires: [ref(3, 'chocographs-disc3', 'forgotten-plains-dig'), MOUNTAIN] },
    { slug: 'crack-dragons-hair', name: 'Mountain crack: Dragon’s Hair', category: 'sidequest', spot: 'North-west of Oeilvert — forest ringed by mountains', description: 'Stand in the forest and look south-east for the mark on the rock. Freya’s best spear is inside.', reward: 'Maiden Prayer, Dragon’s Hair, Gauntlets, Odin Card', requires: [MOUNTAIN], priority: 'important', rewardUniqueness: 'unique', caveats: [PEPPER] },
    { slug: 'crack-genji-helmet', name: 'Mountain crack: Genji Helmet', category: 'sidequest', spot: 'North of Oeilvert, beside a small enclosed forest', description: 'Look for a tiny forest shut in by mountains, north of the Chocobo tracks. The crack is just north of the trees.', reward: '19 Eye Drops, Madain’s Ring, Genji Helmet, Hilda Garde 1 Card', requires: [MOUNTAIN], priority: 'important', rewardUniqueness: 'limited', verification: 'conflicting', caveats: [PEPPER, 'Guides place it differently: near the east coast (Shotgunnova), west of the Dragon’s Hair crack (Vinheim), or just south of where the airship lands (Jegged).'] },
    { slug: 'frog-catching-7', name: 'Frog catching (fourth pond)', category: 'sidequest', spot: 'Qu’s Marsh — north of the landing site', description: 'Only if Quina is in this party. Otherwise come back by airship.', sources: CHOCO },
  ],
);
