import { defineArea } from '../define';

export default defineArea(
  {
    id: 'world-final',
    disc: 4,
    order: 5,
    location: 'World Map',
    visit: 'Unfinished Business',
    chapter: 'Loose Ends',
    optional: true,
    summary: 'A last Kupo Nut delivery, the end of a long quiz, and a secret at Madain Sari.',
    party: 'Any four',
    partyIds: ['zidane', 'vivi', 'garnet', 'steiner', 'freya', 'quina', 'eiko', 'amarant'],
    spoilerLevel: 1,
    tips: [
      'Friendly monsters, frogs and Blue Magic from earlier discs can all still be finished. Their entries are in the areas where they first appear.',
      'Some places closed at the end of Disc 3, including Conde Petie, Esto Gaza and the South Gates.',
    ],
  },
  { missability: 'none' },
  [
    { slug: 'kupo-nut-aloha', name: 'Deliver a Kupo Nut (Aloha T-Shirt)', category: 'sidequest', spot: 'Gizamaluke’s Grotto — Moguta', description: 'The first delivery on this disc has a fixed reward. After that it’s a random common item.', reward: 'Aloha T-Shirt', caveats: ['You can only carry one nut at a time, so use one left over from Disc 3 if you have it.'], sources: ['jegged', 'gamefaqs-shotgunnova'] },
    {
      slug: 'ragtime-finish',
      name: 'Finish the Ragtime Mouse quiz (Protect Ring)',
      category: 'sidequest',
      spot: 'World-map forests',
      description: 'Answer all sixteen questions, then meet him one last time for the prize.',
      reward: 'Protect Ring and Gil',
      requires: ['d1.gunitas-basin.ragtime-mouse'],
      priority: 'important',
      rewardUniqueness: 'limited',
      caveats: [
        'If he won’t appear, try a forest on another continent.',
        'True: the forest near South Gate, friendly Mus, eight years of cable cars, Mist engines, the bigger castle, round-the-clock air cabs, the members-only café, and beating Ragtimer.',
        'False: the year of the war, the play’s author, the shipyard, the Fossil Roo route, the meaning of Prima Vista, the lucky bird, the single desert, and the goblin village.',
        'Shotgunnova says up to three wrong answers still earn the ring, but only a perfect score earns the Gil. The amount differs: 59,630 in Jegged, a range in Shotgunnova.',
      ],
      sources: ['jegged', 'steam-guide', 'gamefaqs-shotgunnova'],
    },
    {
      slug: 'eidolon-wall',
      name: 'Secret of the Eidolon Wall',
      category: 'optional-event',
      spot: 'Madain Sari',
      description: 'Visit with Dagger first: Lani runs off from the porch behind Eiko’s house. Leave, come back without Dagger, Eiko or Amarant, and talk to her. Read the message in the small room by the dock, then go to the wall.',
      reward: 'A story scene',
      requirements: ['Dagger for the first and last parts', 'Dagger, Eiko and Amarant out of the party in between'],
      spoilerLevel: 2,
      spoilerText: 'Walk a full circle back to the entrance until you hear a chime, then turn round and do the same the other way. Nine or ten circles restore your HP and MP. Then read every painting, with Dagger in the party, and go back to the Ifrit picture. The message reveals her birth name.',
      caveats: [
        'Guides differ on the details: nine circles or ten, and whether Eiko matters. Leaving all three out is safe.',
        'Shotgunnova doesn’t mention the first visit with Dagger. Jegged and Steam both start with it.',
      ],
      sources: ['jegged', 'steam-guide', 'gamefaqs-shotgunnova'],
    },
  ],
);
