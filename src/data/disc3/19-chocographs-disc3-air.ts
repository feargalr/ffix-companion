import { defineArea, ref } from '../define';
import { CHOCO } from './common';

const A = 'chocographs-disc3-air';
const SEA = ref(3, 'chocographs-disc3', 'green-plains-treasure');
/** Reserved by the Chocograph log before Disc 3 existed; must keep this exact ID. */
const SKY = 'd3.chocographs-disc3.mist-ocean-treasure';
const GARDEN = 'Chocobo’s Air Garden — Hot & Cold';

export default defineArea(
  {
    id: A,
    disc: 3,
    order: 19,
    location: 'Chocobo’s Air Garden & Paradise',
    visit: 'Chocographs by Air',
    chapter: 'Taking Flight',
    optional: true,
    summary: 'The final two pieces complete the last Chocograph map, and Choco learns to fly. That opens a third digging ground and the four remaining treasures.',
    party: 'Zidane',
    partyIds: ['zidane'],
    spoilerLevel: 1,
    tips: [
      'A flying Choco can only take off and land in forests.',
      'The Air Garden is a round shadow on the ground. It’s in one of five or six places, and the pictures on the pieces show them.',
      'Places to look for the shadow: a tiny wooded isle north-west of the Lagoon, the left tip of the claw-shaped south-east corner of the Outer Continent, the cliff behind Alexandria, the middle of the ocean between all four continents, and the north-east Forgotten Continent.',
      'Once you’ve found the garden, it’s marked on your map from then on.',
      'Fat Chocobo also starts a quest to visit all 21 beaches. It needs every dive spot, and the last one only opens on Disc 4.',
      'There’s a dangerous optional fight at the back of the garden. It’s open from now until the end of the game, so finish the friendly monsters first. It’s listed with the Disc 4 side quests.',
      'Nothing here closes.',
    ],
  },
  { missability: 'none', sources: CHOCO },
  [
    { slug: 'chocograph-piece-5', name: 'Dig up Chocograph Piece 5', category: 'chocograph', chocograph: { number: 'piece', role: 'dig' }, spot: 'Chocobo’s Lagoon — Hot & Cold', description: 'Only turns up once you have the Hilda Garde 3.', requires: [ref(3, 'chocographs-disc3', 'chocograph-piece-4')], sources: ['steam-guide', 'jegged', 'gamefaqs-shotgunnova'] },
    { slug: 'chocograph-piece-6', name: 'Dig up Chocograph Piece 6', category: 'chocograph', chocograph: { number: 'piece', role: 'dig' }, spot: 'Chocobo’s Lagoon — Hot & Cold', description: 'The last one. If it won’t appear, check Chocobo’s Forest for an earlier piece you missed.', requires: [ref(3, A, 'chocograph-piece-5')], sources: ['steam-guide', 'jegged', 'gamefaqs-shotgunnova'] },
    {
      slug: 'mist-ocean-treasure',
      id: SKY,
      legacyId: true,
      name: 'Mist Ocean treasure (Sky ability)',
      category: 'chocograph',
      chocograph: { number: 20, role: 'treasure' },
      spot: 'Sea off the north-east Mist Continent',
      description: 'All six pieces join into Chocograph #20. Dig in open water north of the two small isles above Alexandria’s harbour.',
      reward: 'Sky ability',
      requires: [ref(3, A, 'chocograph-piece-6'), SEA],
      priority: 'important',
    },
    { slug: 'outer-island-2-treasure', name: 'Outer Island 2 treasure', category: 'chocograph', chocograph: { number: 22, role: 'treasure' }, spot: 'Likanmack Island, north-east of the Outer Continent', description: 'A small island north-west of the Desert Palace.', reward: '11 Sapphire, Circlet, Pumice Piece, Hilda Garde 3 Card', requires: [ref(3, 'chocographs-disc3', 'outer-island-2-dig'), SKY] },
    { slug: 'find-air-garden', name: 'Find Chocobo’s Air Garden', category: 'sidequest', spot: 'One of several shadows on the world map', description: 'Fly over the shadow and use a Dead Pepper.', requires: [SKY] },
    { slug: 'outer-island-dig', name: 'Dig up Chocograph #21: Outer Island', category: 'chocograph', chocograph: { number: 21, role: 'dig' }, spot: GARDEN, description: 'Digging power is weakest here, so be patient.', requires: [ref(3, A, 'find-air-garden')] },
    { slug: 'fairy-island-dig', name: 'Dig up Chocograph #23: Fairy Island', category: 'chocograph', chocograph: { number: 23, role: 'dig' }, spot: GARDEN, description: 'One of three Chocographs in the garden.', requires: [ref(3, A, 'find-air-garden')] },
    { slug: 'forgotten-island-dig', name: 'Dig up Chocograph #24: Forgotten Island', category: 'chocograph', chocograph: { number: 24, role: 'dig' }, spot: GARDEN, description: 'One of three Chocographs in the garden.', requires: [ref(3, A, 'find-air-garden')] },
    { slug: 'outer-island-treasure', name: 'Outer Island treasure (Ragnarok, Genji Armor)', category: 'chocograph', chocograph: { number: 21, role: 'treasure' }, spot: 'Korua Island, east of the Outer Continent', description: 'Land in the small forest and dig on the north side.', reward: '21 Amethyst, 16 Garnet, Genji Armor, Ragnarok', requires: [ref(3, A, 'outer-island-dig'), SKY], priority: 'important', rewardUniqueness: 'unique' },
    { slug: 'fairy-island-treasure', name: 'Fairy Island treasure', category: 'chocograph', chocograph: { number: 23, role: 'treasure' }, spot: 'Vile Island, south-west of the Outer Continent', description: 'Dig on the east edge of the mountain.', reward: '33 Potion, 15 Annoyntment, Holy Miter, Dark Matter Card', requires: [ref(3, A, 'fairy-island-dig'), SKY] },
    { slug: 'forgotten-island-treasure', name: 'Forgotten Island treasure (Ribbon)', category: 'chocograph', chocograph: { number: 24, role: 'treasure' }, spot: 'Pilkiras Island, north of the Forgotten Continent', description: 'Land in the island’s forest and dig on the high ground.', reward: 'Ribbon, Rebirth Ring, 13 Amethyst, Ark Card', requires: [ref(3, A, 'forgotten-island-dig'), SKY], priority: 'important', rewardUniqueness: 'limited' },
    { slug: 'chocobos-paradise', name: 'Find Chocobo’s Paradise', category: 'sidequest', spot: 'Uaho Island — far north-west corner', description: 'The island isn’t on the map. Fly there and use a Dead Pepper on the crack.', requires: [SKY], caveats: ['Once every Chocograph treasure is found, a Chocobo here refills your Dead Peppers.'] },
    { slug: 'chocobo-card', name: 'Beat Fat Chocobo at cards (Chocobo Card)', category: 'card', spot: 'Chocobo’s Paradise — upper level', description: 'Challenge him and win the card.', reward: 'Chocobo Card', requires: [ref(3, A, 'chocobos-paradise')], verification: 'single-source', sources: ['jegged'] },
  ],
);
