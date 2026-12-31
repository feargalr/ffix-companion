import { defineArea } from '../define';
import { PICKUP } from './common';

export default defineArea(
  {
    id: 'black-mage-village-return',
    disc: 3,
    order: 11,
    location: 'Black Mage Village & Eastern Desert',
    visit: 'Return',
    chapter: 'Kuja’s Trail',
    summary: 'A short story stop, then a desert with four sandpits. Going into the right one takes away your freedom to travel for a long time.',
    party: 'Any four',
    partyIds: ['zidane', 'vivi', 'garnet', 'steiner', 'freya', 'quina', 'eiko', 'amarant'],
    spoilerLevel: 2,
    departure: {
      trigger: 'Entering the calm sandpit',
      consequence: 'Two dungeons follow before you get your ship back. Finish your sailing errands first.',
    },
    tips: [
      'If you missed anything in the village on Disc 2, including the Virgo coin, it’s still here.',
      'Buy the Mythril Sword and teach Quina LV5 Death before you go in.',
      'You’re about to run two separate parties, so give all eight characters decent equipment.',
      'Stock up on Hi-Potions and Softs. One of the two parties won’t be able to use magic.',
    ],
  },
  { missability: 'none', sources: PICKUP },
  [
    { slug: 'talk-to-288', name: 'Learn where to go', category: 'optional-event', spot: 'Cemetery, then the Chocobo stable', description: 'Find Vivi at the cemetery, then follow him to the stable on the other side of the village.', mandatory: true, sources: ['jegged', 'gamefaqs-shotgunnova', 'gamefaqs-vinheim'] },
    { slug: 'calm-sandpit', name: 'Find the calm sandpit', category: 'optional-event', spot: 'Eastern Outer Continent — desert', description: 'Three of the four pits puff out sand, and touching those starts an Antlion fight. Enter the still one, furthest north.', mandatory: true, caveats: ['Antlions teach Quina Mighty Guard, if you still need it.'], sources: ['jegged', 'gamefaqs-shotgunnova', 'gamefaqs-vinheim', 'gamefaqs-aiex'] },
  ],
);
