import { defineArea, ref } from '../define';
import type { EntryInput } from '../define';
import { CHOCO } from './common';

/**
 * This area's id and three slugs below are fixed: the Chocograph log reserved
 * `d3.chocographs-disc3.uncultivated-land-treasure`, `.cold-field-treasure`
 * and `.faraway-lagoon-treasure` before Disc 3 existed.
 */
const A = 'chocographs-disc3';
const REEF = 'd1.daines-horse-basin.chocograph-healing-shore-treasure';
const MOUNTAIN = ref(3, A, 'dawn-lagoon-treasure');
const SEA = ref(3, A, 'green-plains-treasure');
const FOREST = 'Chocobo’s Forest — Hot & Cold';
const LAGOON = 'Chocobo’s Lagoon — Hot & Cold';
const PEPPER = 'Uses one Dead Pepper. Dig them up in the Forest or Lagoon once Choco has the Mountain ability.';

const dig = (number: number, name: string, spot: string, needs: string, description: string, extra: Partial<EntryInput> = {}): EntryInput => ({
  slug: `${name.toLowerCase().replace(/ /g, '-')}-dig`,
  name: `Dig up Chocograph #${number}: ${name}`,
  category: 'chocograph',
  chocograph: { number, role: 'dig' },
  spot,
  description,
  requires: [needs],
  sources: CHOCO,
  ...extra,
});

export default defineArea(
  {
    id: A,
    disc: 3,
    order: 10,
    location: 'Chocobo’s Lagoon & the Coasts',
    visit: 'Chocographs by Ship',
    chapter: 'Setting Sail',
    optional: true,
    summary:
      'A second digging ground opens, and Choco can learn two abilities before the story moves on: Mountain, then Sea. This is a long detour with some of the best equipment on the disc.',
    party: 'Zidane',
    partyIds: ['zidane'],
    spoilerLevel: 1,
    tips: [
      'Talk to Mene in Chocobo’s Forest first. He marks the Lagoon on your map.',
      'To reach the Lagoon with Reef, land on the island west of it, call Choco on the tracks and follow the shallows.',
      'Order that wastes least time: dig in the Lagoon, find Dawn Lagoon, dig in the Forest, find Green Plains, then dig in the Lagoon again.',
      'Nothing here closes. Dusk Plains and Forgotten Plains can be found on the Forgotten Continent soon; Outer Island 2 needs the last ability.',
      'With Mountain you can also climb to the two South Gates. They do close at the end of the disc, so they have their own entries later.',
    ],
  },
  { missability: 'none', sources: CHOCO },
  [
    // ---- Lagoon, with Reef
    dig(12, 'Dawn Lagoon', LAGOON, REEF, 'The one to look for first: its treasure is the Mountain ability.', { priority: 'important' }),
    dig(7, 'Forgotten Lagoon', LAGOON, REEF, 'Can turn up on your first visit to the Lagoon.'),
    dig(9, 'Abandoned Lagoon', LAGOON, REEF, 'Can turn up on your first visit to the Lagoon.'),
    dig(15, 'Dusk Plains', LAGOON, REEF, 'Dig it up now; its treasure is on the Forgotten Continent.', { caveats: ['Only Jegged says this needs Mountain. The other guides list it with the first Lagoon finds. If it won’t appear, come back after Dawn Lagoon.'], verification: 'conflicting' }),
    {
      slug: 'chocograph-piece-3',
      name: 'Dig up Chocograph Piece 3',
      category: 'chocograph',
      chocograph: { number: 'piece', role: 'dig' },
      spot: 'Chocobo’s Lagoon or Forest — Hot & Cold',
      description: 'Keep digging after the Chocographs run out. Pieces are counted separately from Mene’s “nothing left” message.',
      requires: ['d1.daines-horse-basin.chocograph-piece-2'],
      verification: 'conflicting',
      caveats: ['Guides disagree on where each piece turns up. Steam lists four before you have the airship; the others are less clear.'],
      sources: ['steam-guide', 'gamefaqs-shotgunnova', 'gamefaqs-vinheim'],
    },
    // ---- Treasures reachable by ship or with Reef
    { slug: 'dawn-lagoon-treasure', name: 'Dawn Lagoon treasure (Mountain ability)', category: 'chocograph', chocograph: { number: 12, role: 'treasure' }, spot: 'Mist Continent — bay south of Treno', description: 'Call Choco near Chocobo’s Forest, ride east to the far beach and enter the shallows. Dig east of the small patch of land.', reward: 'Mountain ability', requires: [ref(3, A, 'dawn-lagoon-dig'), REEF], priority: 'important' },
    { slug: 'forgotten-lagoon-treasure', name: 'Forgotten Lagoon treasure', category: 'chocograph', chocograph: { number: 7, role: 'treasure' }, spot: 'Shallows north of the Forgotten Continent', description: 'From the Lost Continent’s southern beach, follow the reef south, then dig on the east side of the headland.', reward: '8 Gysahl Greens, 5 Ether, 7 Hi-Potion, Dragon’s Claws', requires: [ref(3, A, 'forgotten-lagoon-dig'), REEF] },
    { slug: 'abandoned-lagoon-treasure', name: 'Abandoned Lagoon treasure', category: 'chocograph', chocograph: { number: 9, role: 'treasure' }, spot: 'Shallows south of the Outer Continent', description: 'Land on the southern beach, call Choco on the tracks there and follow the reef west.', reward: '6 Soft, 4 Ether, Feather Boots, N-Kai Armlet', requires: [ref(3, A, 'abandoned-lagoon-dig'), REEF] },
    { slug: 'cold-field-treasure', name: 'Cold Field treasure', category: 'chocograph', chocograph: { number: 6, role: 'treasure' }, spot: 'Lost Continent — south-east coast', description: 'Land on the southern beach, call Choco and ride a little way east along the shore.', reward: '5 Echo Screen, 7 Hi-Potion, 3 Tent, Theater Ship Card', requires: ['d1.lindblum-kingdom.chocograph-cold-field'] },
    { slug: 'faraway-lagoon-treasure', name: 'Faraway Lagoon treasure', category: 'chocograph', chocograph: { number: 8, role: 'treasure' }, spot: 'Shallows west of the Forgotten Continent', description: 'Call Choco on the long island off the west coast. Follow the reef north and round the bend, and dig near the cliffs where it narrows.', reward: '37 Potion, 6 Magic Tag, Shield Armor, Gaia Gear', requires: ['d1.lindblum-kingdom.chocograph-faraway-lagoon', REEF] },
    // ---- Mountain
    { slug: 'uncultivated-land-treasure', name: 'Uncultivated Land treasure', category: 'chocograph', chocograph: { number: 3, role: 'treasure' }, spot: 'Mist Continent — river east of the Evil Forest', description: 'Ride over the mountains around Alexandria and dig in the dried-up patch beside the river.', reward: '10 Antidote, Jade Armlet, 3 Wing Edge, Cargo Ship Card', requires: ['d1.lindblum-kingdom.chocograph-uncultivated-land', MOUNTAIN], caveats: ['An airship can get you here without the Mountain ability.'] },
    dig(14, 'Green Plains', FOREST, MOUNTAIN, 'Look for this one next: its treasure is the Sea ability.', { priority: 'important' }),
    dig(13, 'Forbidden Forest', FOREST, MOUNTAIN, 'New in the Forest once Choco has Mountain.'),
    dig(16, 'Forgotten Plains', FOREST, MOUNTAIN, 'Dig it up now; its treasure is on the Forgotten Continent.'),
    dig(19, 'Cold Lagoon', FOREST, MOUNTAIN, 'Its treasure needs the Sea ability.', { caveats: ['Only Jegged lists it after the Sea ability. The other guides dig it up as soon as Choco has Mountain.'], verification: 'conflicting' }),
    {
      slug: 'chocograph-piece-4',
      name: 'Dig up Chocograph Piece 4',
      category: 'chocograph',
      chocograph: { number: 'piece', role: 'dig' },
      spot: FOREST,
      description: 'By Steam’s count, the last piece you can get before the airship. The other two wait until later in the disc.',
      requires: [ref(3, A, 'chocograph-piece-3'), MOUNTAIN],
      verification: 'conflicting',
      caveats: ['Steam lists it in the Forest after Mountain. Shotgunnova ties the middle pieces to Reef, so it may appear earlier.'],
      sources: ['steam-guide', 'gamefaqs-shotgunnova'],
    },
    { slug: 'green-plains-treasure', name: 'Green Plains treasure (Sea ability)', category: 'chocograph', chocograph: { number: 14, role: 'treasure' }, spot: 'Mist Continent — mountains above the north coast', description: 'Ride due north from Chocobo’s Forest until the peaks overlook the sea, then dig on the sloping grass.', reward: 'Sea ability', requires: [ref(3, A, 'green-plains-dig'), MOUNTAIN], priority: 'important', caveats: ['Guides call the ability Sea or Ocean. It’s the same one.'] },
    { slug: 'forbidden-forest-treasure', name: 'Forbidden Forest treasure', category: 'chocograph', chocograph: { number: 13, role: 'treasure' }, spot: 'Mist Continent — where the three mountain ranges meet', description: 'Cross the peaks near Dali to a forest closed in on all sides.', reward: '7 Ether, 2 Elixir, 10 Wing Edge, High Mage Staff', requires: [ref(3, A, 'forbidden-forest-dig'), MOUNTAIN] },
    // ---- Sea
    dig(17, 'Sea at Dusk', LAGOON, SEA, 'New once Choco can cross deep water.'),
    dig(18, 'Ocean', LAGOON, SEA, 'New once Choco can cross deep water. Its treasure includes Garnet’s best rod.'),
    dig(22, 'Outer Island 2', LAGOON, SEA, 'Dig it up now. Its treasure needs the Sky ability.'),
    { slug: 'cold-lagoon-treasure', name: 'Cold Lagoon treasure', category: 'chocograph', chocograph: { number: 19, role: 'treasure' }, spot: 'Lost Continent — north-west ice', description: 'Follow the water to the north side and dig in the inlet of the ice sheet that matches the picture.', reward: '11 Peridot, 9 Opal, 15 Sapphire, 19 Topaz', requires: [ref(3, A, 'cold-lagoon-dig'), SEA] },
    { slug: 'sea-at-dusk-treasure', name: 'Sea at Dusk treasure', category: 'chocograph', chocograph: { number: 17, role: 'treasure' }, spot: 'Sea east of the Forgotten Continent', description: 'Off the small peninsula about halfway down the east coast.', reward: '15 Phoenix Pinion, White Robe, Diamond, Masamune Card', requires: [ref(3, A, 'sea-at-dusk-dig'), SEA], caveats: ['Keep the Diamond if you don’t have one: a friendly monster asks for one.'] },
    { slug: 'ocean-treasure', name: 'Ocean treasure (Whale Whisker)', category: 'chocograph', chocograph: { number: 18, role: 'treasure' }, spot: 'Open sea west of the long island', description: 'Start from the island off the Forgotten Continent’s west coast and dig in the water beyond its north-west shore.', reward: '27 Ore, Light Robe, Whale Whisker, Alexander Card', requires: [ref(3, A, 'ocean-dig'), SEA], priority: 'important', rewardUniqueness: 'unique' },
    // ---- Dive spots and the first crack
    { slug: 'crack-lost-continent', name: 'Mountain crack: Lost Continent', category: 'sidequest', spot: 'Lost Continent — northern range, facing east', description: 'Stand Choco in front of the criss-cross mark and use a Dead Pepper.', reward: '41 Lapis Lazuli, Rosetta Ring, Protect Ring, Airship Card', requires: [MOUNTAIN], caveats: [PEPPER] },
    { slug: 'dive-north', name: 'Dive spot: between the northern continents', category: 'sidequest', spot: 'Sea between the Lost Continent and the Outer Continent’s northern island', description: 'Look for bubbles midway along the arc between the two, and use a Dead Pepper on them.', reward: '50 Potion, 25 Hi-Potion, 9 Ether, 7 Elixir', requires: [SEA], caveats: [PEPPER] },
    { slug: 'dive-outer-continent', name: 'Dive spot: south-east Outer Continent', category: 'sidequest', spot: 'Sea off the claw-shaped peninsula', description: 'Bubbles just off the western tip of the claw.', reward: '8 Straw Hat, 8 Pearl Armlet, 7 Aloha T-Shirt, 8 Sandals', requires: [SEA], caveats: [PEPPER, 'Vinheim counts eight Aloha T-Shirts.'] },
    { slug: 'dive-forgotten-continent', name: 'Dive spot: south Forgotten Continent (Genji Gloves)', category: 'sidequest', spot: 'Small inlet on the south coast', description: 'Bubbles in the inlet beside a forest.', reward: '10 Remedy, Black Robe, Genji Gloves, Blue Narciss Card', requires: [SEA], priority: 'important', rewardUniqueness: 'limited', caveats: [PEPPER] },
    { slug: 'dive-quans-dwelling', name: 'Dive spot: Quan’s Dwelling (Tiger Racket)', category: 'sidequest', spot: 'Quan’s Dwelling — fishing ledge', description: 'Go inside on foot, check the edge of the ledge and agree to use a Dead Pepper. Jumping from here never misses.', reward: '9 Ore, 15 Topaz, Tiger Racket, Red Rose Card', requires: [SEA], priority: 'important', rewardUniqueness: 'unique', caveats: [PEPPER] },
  ],
);
