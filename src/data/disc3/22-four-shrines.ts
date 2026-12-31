import { defineArea } from '../define';
import { STEAL } from './common';

const BOSS = 'During the boss fight';

export default defineArea(
  {
    id: 'four-shrines',
    disc: 3,
    order: 22,
    location: 'Four Shrines & Shimmering Island',
    visit: 'Last Errands on Gaia',
    chapter: 'Four Mirrors',
    summary: 'A short trip round the four shrines with one boss. Afterwards you get your last free time on this disc, and it’s the biggest deadline in the game so far.',
    party: 'Zidane and Quina for the boss, then any four',
    partyIds: ['zidane', 'quina'],
    partyOptionalIds: ['vivi', 'garnet', 'steiner', 'freya', 'eiko', 'amarant'],
    spoilerLevel: 2,
    departure: {
      trigger: 'Entering the Shimmering Island and choosing to keep moving forward',
      consequence:
        'You can’t return to Gaia on this disc. Afterwards these are closed for good: the Ice Cavern, Observatory Mountain, the North and South Gates, Fossil Roo, Pinnacle Rocks, Conde Petie and its mountain path, the Iifa Tree, the Desert Palace, Oeilvert, Esto Gaza and Mount Gulug.',
    },
    tips: [
      'Check the list below before you go. Weapons that teach a skill, the rare coffees and the friendly-monster jewels are the costly ones to miss.',
      'For the boss, equip Gaia Gear on Zidane and Quina to absorb earth damage, or use Auto-Float.',
      'Fixed fights are coming that use Zidane, Dagger, Steiner, Freya, Quina and Amarant, whoever you take with you. Equip all six now, because you won’t get another chance for some of them.',
      'Thunder protection for Zidane, Steiner and Quina (a Coral Ring is best), earth for Zidane and Dagger, and Antibody for Zidane, Freya and Amarant.',
      'Keep a separate save from before the Shimmering Island.',
    ],
  },
  { missability: 'permanent', missableKind: 'steal', lastOpportunity: BOSS, sources: [...STEAL, 'gamefaqs-aiex'] },
  [
    { slug: 'place-mirrors', name: 'Visit all four shrines', category: 'optional-event', spot: 'World map', description: 'Water: the bay south of Ipsen’s Castle. Fire: the volcano on the Lost Continent. Wind: a canyon south-east of Oeilvert. Earth: the shaking ground near the Desert Palace.', mandatory: true, missability: 'none', sources: ['jegged', 'gamefaqs-shotgunnova', 'gamefaqs-vinheim', 'gamefaqs-aiex'] },
    { slug: 'steal-avenger', name: 'Avenger (steal)', category: 'steal', spot: 'Boss: Earth Guardian', description: 'Common steal, for Amarant.' },
    { slug: 'steal-rubber-suit', name: 'Rubber Suit (steal)', category: 'steal', spot: 'Boss: Earth Guardian', description: 'Uncommon steal.' },
    {
      slug: 'last-check',
      name: 'Do a last check before the Shimmering Island',
      category: 'optional-event',
      spot: 'Aboard the airship',
      description: 'Look through every item listed under Before You Leave. Once you choose to keep moving forward, they’re gone.',
      missability: 'none',
      priority: 'important',
      sources: ['jegged', 'gamefaqs-shotgunnova', 'gamefaqs-vinheim'],
    },
  ],
);
