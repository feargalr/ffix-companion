import { defineArea, ref } from '../define';
import type { EntryInput } from '../define';
import { LETTERS } from './common';

const A = 'mognet-central';
const letter = (slug: string, name: string, spot: string, description: string, requires: string, extra: Partial<EntryInput> = {}): EntryInput => ({
  slug,
  name,
  category: 'mognet',
  spot,
  description,
  requires: [requires],
  ...extra,
});

export default defineArea(
  {
    id: A,
    disc: 4,
    order: 4,
    location: 'Mognet Central',
    visit: 'The Last Letters',
    chapter: 'Loose Ends',
    optional: true,
    summary: 'Six letters in a row take you round the world and explain why the moogle post has been so slow.',
    party: 'Any four; Quina is needed for one stop',
    partyIds: ['zidane', 'quina'],
    spoilerLevel: 1,
    tips: [
      'Start with Kupo in Alexandria. Each delivery gives you the next letter.',
      'You need a Dead Pepper and a Chocobo that can cross deep water for the final stop.',
    ],
  },
  { missability: 'none', sources: LETTERS },
  [
    letter('atla-letter', 'Mognet: Kupo’s letter to Atla', 'Burmecia — Atla', 'Atla is still in the room at the back of the city.', ref(4, 'alexandria-final', 'kupo-letter')),
    letter('mogryo-letter', 'Mognet: Atla’s letter to Mogryo', 'Black Mage Village — Mogryo', 'Near the Chocobo hut.', ref(4, A, 'atla-letter')),
    letter('kumool-letter', 'Mognet: Mogryo’s letter to Kumool', 'Ipsen’s Castle — Kumool', 'Kumool is in the second room.', ref(4, A, 'mogryo-letter'), { caveats: ['A good time to look for anything you left in the castle.'] }),
    letter('mois-letter', 'Mognet: Kumool’s letter to Mois', 'Fossil Roo entrance — Mois', 'Enter from Qu’s Marsh near Lindblum, with Quina in your party.', ref(4, A, 'kumool-letter'), { requirements: ['Quina in the party'] }),
    letter('noggy-letter', 'Mognet: Mois’s letter to Noggy', 'Daguerreo — Noggy', 'On the upper level.', ref(4, A, 'mois-letter')),
    letter('kupo-final-letter', 'Mognet: Noggy’s letter to Kupo', 'Alexandria — Steeple', 'The last delivery. It tells you what Mognet Central needs.', ref(4, A, 'noggy-letter')),
    { slug: 'superslick', name: 'Superslick (key item)', category: 'key-item', spot: 'Alexandria — Mini-Theatre', description: 'Ask Ruby.', requires: [ref(4, A, 'kupo-final-letter')], rewardUniqueness: 'unique' },
    { slug: 'crack-mognet-central', name: 'Mountain crack: Mognet Central', category: 'sidequest', spot: 'Talon-shaped island north of the Outer Continent', description: 'Ride Choco to the cliff and feed it a Dead Pepper by the crack. You can do this before the letters.', reward: 'Opens Mognet Central', requirements: ['1 Dead Pepper', 'Sea ability'], requires: [ref(3, 'chocographs-disc3', 'green-plains-treasure')], caveats: ['One of the five cracks you need for the Chocobo quests.'] },
    { slug: 'protect-ring', name: 'Repair Mognet Central (Protect Ring)', category: 'sidequest', spot: 'Talon-shaped island north of the Outer Continent', description: 'Go inside and talk to Artemicion upstairs.', reward: 'Protect Ring', requires: [ref(4, A, 'superslick'), ref(4, A, 'crack-mognet-central')], priority: 'important', rewardUniqueness: 'limited' },
  ],
);
