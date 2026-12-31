import type { DiscNumber } from '../types/game';

/**
 * Chocograph log. Each Chocograph has two independent milestones: digging it
 * up in a Hot & Cold area, and finding its treasure on the world map. Both
 * IDs are permanent progress keys.
 *
 * `treasureId` points at a checklist entry when the treasure is reachable
 * within the discs already in the app. For treasures that only become
 * reachable on a later disc, the ID is *reserved*: the Chocograph log can
 * already record it, and the future disc's data must define an entry with
 * exactly this ID so the tick carries over.
 */
/** Choco's abilities in the order he learns them; each upgrade keeps the earlier ones. */
export const CHOCO_ABILITIES = ['Field', 'Reef', 'Mountain', 'Sea', 'Sky'] as const;
export type ChocoAbility = (typeof CHOCO_ABILITIES)[number];

/** How many Chocograph Pieces make up the assembled Chocograph. */
export const PIECES_NEEDED = 6;

export interface ChocographInfo {
  number: number | 'piece';
  name: string;
  /** Hot & Cold dig entry. Absent for the Mist Ocean row, which is assembled from pieces. */
  digId?: string;
  /** Treasure entry or reserved ID. Absent for pieces, whose reward is the assembled set. */
  treasureId?: string;
  /** What digging it up needs, when more than Choco and a game of Hot & Cold. */
  digNeeds?: ChocoAbility;
  /** Assembled from the Chocograph Pieces instead of being dug up. */
  fromPieces?: boolean;
  /** Ability Choco learns from this treasure. */
  grants?: ChocoAbility;
  /** Earliest disc on which the treasure can realistically be reached. */
  treasureFromDisc: DiscNumber;
  /** Choco ability needed to reach the treasure ('Field' = none). */
  treasureAbility: ChocoAbility;
  treasureLocation: string;
  /** Chocobo tracks to start from, when they differ from the treasure spot. */
  treasureTracks?: string;
  /** What else is needed beyond the ability (story, vehicle). */
  treasureNote?: string;
  reward: string;
}

export const CHOCOGRAPHS: ChocographInfo[] = [
  {
    number: 1,
    name: 'Streamside',
    digId: 'd1.lindblum-kingdom.chocograph-1',
    treasureId: 'd1.lindblum-kingdom.chocograph-1-treasure',
    treasureFromDisc: 1,
    treasureAbility: 'Field',
    treasureLocation: 'King Ed Plains, where the stream by Chocobo’s Forest meets the sea',
    reward: '2 Elixir, 3 Hi-Potion, 4 Ether, 2 Germinas Boots',
  },
  {
    number: 2,
    name: 'Between Mountains',
    digId: 'd1.lindblum-kingdom.chocograph-2',
    treasureId: 'd1.lindblum-kingdom.chocograph-2-treasure',
    treasureFromDisc: 1,
    treasureAbility: 'Field',
    treasureLocation: 'Eunorus Plains coast, north-west of Lindblum',
    reward: '5 Potion, 5 Hi-Potion, 2 Tent, 2 Cotton Robe',
  },
  {
    number: 3,
    name: 'Uncultivated Land',
    digId: 'd1.lindblum-kingdom.chocograph-uncultivated-land',
    treasureId: 'd3.chocographs-disc3.uncultivated-land-treasure',
    treasureFromDisc: 3,
    treasureAbility: 'Field',
    treasureLocation: 'Marshy patch on the east bank of the river north of Treno, just east of the Evil Forest (Zamo Basin)',
    treasureTracks:
      'Tracks in Zamo Basin beside the marsh, reachable only by airship; with the Mountain ability, tracks on King Ed Plains or Edgecry Coast work too',
    treasureNote: 'Needs an airship (Disc 3) or the Mountain ability. No special ability is needed to dig.',
    reward: '10 Antidote, Jade Armlet, 3 Wing Edge, Cargo Ship Card',
  },
  {
    number: 4,
    name: 'Healing Shore',
    digId: 'd1.daines-horse-basin.chocograph-healing-shore',
    treasureId: 'd1.daines-horse-basin.chocograph-healing-shore-treasure',
    treasureFromDisc: 1,
    treasureAbility: 'Field',
    treasureLocation: 'Beach west of Burmecia and Cleyra',
    grants: 'Reef',
    reward: 'Reef ability (Choco can cross shallow water)',
  },
  {
    number: 5,
    name: 'Abandoned Beach',
    digId: 'd1.lindblum-kingdom.chocograph-abandoned-beach',
    treasureId: 'd2.chocographs-disc2.abandoned-beach-treasure',
    treasureFromDisc: 2,
    treasureAbility: 'Field',
    treasureLocation: 'Gegalrich Shores, Outer Continent',
    treasureNote: 'Reachable once the story takes you to the Outer Continent.',
    reward: '9 Phoenix Pinion, 5 Phoenix Down, 12 Peridot, Diamond Gloves',
  },
  {
    number: 6,
    name: 'Cold Field',
    digId: 'd1.lindblum-kingdom.chocograph-cold-field',
    treasureId: 'd3.chocographs-disc3.cold-field-treasure',
    treasureFromDisc: 3,
    treasureAbility: 'Field',
    treasureLocation: 'Quelmiera Shores, Lost Continent (near Esto Gaza)',
    treasureNote: 'Needs a ship or airship to reach the Lost Continent.',
    reward: '5 Echo Screen, 7 Hi-Potion, 3 Tent, Theater Ship Card',
  },
  {
    number: 7,
    name: 'Forgotten Lagoon',
    digId: 'd3.chocographs-disc3.forgotten-lagoon-dig',
    treasureId: 'd3.chocographs-disc3.forgotten-lagoon-treasure',
    digNeeds: 'Reef',
    treasureFromDisc: 3,
    treasureAbility: 'Reef',
    treasureLocation: 'Shallows north of the Forgotten Continent',
    reward: '8 Gysahl Greens, 5 Ether, 7 Hi-Potion, Dragon’s Claws',
  },
  {
    number: 8,
    name: 'Faraway Lagoon',
    digId: 'd1.lindblum-kingdom.chocograph-faraway-lagoon',
    treasureId: 'd3.chocographs-disc3.faraway-lagoon-treasure',
    treasureFromDisc: 3,
    treasureAbility: 'Reef',
    treasureLocation: 'Reef off the north-west Forgotten Continent',
    treasureNote: 'Needs Reef plus a way to the Forgotten Continent.',
    reward: '37 Potion, 6 Magic Tag, Shield Armor, Gaia Gear',
  },
  {
    number: 9,
    name: 'Abandoned Lagoon',
    digId: 'd3.chocographs-disc3.abandoned-lagoon-dig',
    treasureId: 'd3.chocographs-disc3.abandoned-lagoon-treasure',
    digNeeds: 'Reef',
    treasureFromDisc: 3,
    treasureAbility: 'Reef',
    treasureLocation: 'Shallows south of the Outer Continent',
    reward: '6 Soft, 4 Ether, Feather Boots, N-Kai Armlet',
  },
  {
    number: 10,
    name: "Bird's-Eye Lagoon",
    digId: 'd1.daines-horse-basin.chocograph-birds-eye-lagoon',
    treasureId: 'd1.daines-horse-basin.chocograph-birds-eye-lagoon-treasure',
    treasureFromDisc: 1,
    treasureAbility: 'Reef',
    treasureLocation: "Island west of Qu's Marsh (Mist Continent)",
    reward: '8 Potion, 4 Phoenix Down, 3 Ether, Magician Robe',
  },
  {
    number: 11,
    name: 'Small Beach',
    digId: 'd1.daines-horse-basin.chocograph-small-beach',
    treasureId: 'd1.daines-horse-basin.chocograph-small-beach-treasure',
    treasureFromDisc: 1,
    treasureAbility: 'Reef',
    treasureLocation: 'Lanshake Island, in the bay east of Lindblum',
    reward: '4 Remedy, 2 Elixir, 8 Rising Sun, Oak Staff',
  },
  {
    number: 12,
    name: 'Dawn Lagoon',
    digId: 'd3.chocographs-disc3.dawn-lagoon-dig',
    treasureId: 'd3.chocographs-disc3.dawn-lagoon-treasure',
    digNeeds: 'Reef',
    grants: 'Mountain',
    treasureFromDisc: 3,
    treasureAbility: 'Reef',
    treasureLocation: 'Bay south of Treno',
    reward: 'Mountain ability (Choco can cross mountains)',
  },
  {
    number: 13,
    name: 'Forbidden Forest',
    digId: 'd3.chocographs-disc3.forbidden-forest-dig',
    treasureId: 'd3.chocographs-disc3.forbidden-forest-treasure',
    digNeeds: 'Mountain',
    treasureFromDisc: 3,
    treasureAbility: 'Mountain',
    treasureLocation: 'Forest closed in by mountains near Dali',
    reward: '7 Ether, 2 Elixir, 10 Wing Edge, High Mage Staff',
  },
  {
    number: 14,
    name: 'Green Plains',
    digId: 'd3.chocographs-disc3.green-plains-dig',
    treasureId: 'd3.chocographs-disc3.green-plains-treasure',
    digNeeds: 'Mountain',
    grants: 'Sea',
    treasureFromDisc: 3,
    treasureAbility: 'Mountain',
    treasureLocation: 'Mountains above the Mist Continent’s north coast',
    reward: 'Sea ability (Choco can cross deep water)',
  },
  {
    number: 15,
    name: 'Dusk Plains',
    digId: 'd3.chocographs-disc3.dusk-plains-dig',
    treasureId: 'd3.forgotten-continent.dusk-plains-treasure',
    digNeeds: 'Reef',
    treasureFromDisc: 3,
    treasureAbility: 'Mountain',
    treasureLocation: 'Coast south-west of Oeilvert, Forgotten Continent',
    treasureNote: 'Reachable once the story takes you to the Forgotten Continent. Some guides say digging it up needs Mountain.',
    reward: '12 Phoenix Down, 14 Ore, Kaiser Knuckles, Iron Man Card',
  },
  {
    number: 16,
    name: 'Forgotten Plains',
    digId: 'd3.chocographs-disc3.forgotten-plains-dig',
    treasureId: 'd3.forgotten-continent.forgotten-plains-treasure',
    digNeeds: 'Mountain',
    treasureFromDisc: 3,
    treasureAbility: 'Mountain',
    treasureLocation: 'North-west peninsula, Forgotten Continent',
    treasureNote: 'Reachable once the story takes you to the Forgotten Continent.',
    reward: '17 Ore, 5 Ether, 14 Opal, Demon’s Mail',
  },
  {
    number: 17,
    name: 'Sea at Dusk',
    digId: 'd3.chocographs-disc3.sea-at-dusk-dig',
    treasureId: 'd3.chocographs-disc3.sea-at-dusk-treasure',
    digNeeds: 'Sea',
    treasureFromDisc: 3,
    treasureAbility: 'Sea',
    treasureLocation: 'Sea east of the Forgotten Continent',
    reward: '15 Phoenix Pinion, White Robe, Diamond, Masamune Card',
  },
  {
    number: 18,
    name: 'Ocean',
    digId: 'd3.chocographs-disc3.ocean-dig',
    treasureId: 'd3.chocographs-disc3.ocean-treasure',
    digNeeds: 'Sea',
    treasureFromDisc: 3,
    treasureAbility: 'Sea',
    treasureLocation: 'Open sea west of the long island off the Forgotten Continent',
    reward: '27 Ore, Light Robe, Whale Whisker, Alexander Card',
  },
  {
    number: 19,
    name: 'Cold Lagoon',
    digId: 'd3.chocographs-disc3.cold-lagoon-dig',
    treasureId: 'd3.chocographs-disc3.cold-lagoon-treasure',
    digNeeds: 'Mountain',
    treasureFromDisc: 3,
    treasureAbility: 'Sea',
    treasureLocation: 'Ice sheet on the north-west Lost Continent',
    reward: '11 Peridot, 9 Opal, 15 Sapphire, 19 Topaz',
  },
  {
    number: 'piece',
    name: 'Chocograph Piece 1',
    digId: 'd1.lindblum-kingdom.chocograph-piece-1',
    treasureFromDisc: 3,
    treasureAbility: 'Sea',
    treasureLocation: 'Assembled with the other five into the Mist Ocean Chocograph',
    reward: 'One of six pieces of the Mist Ocean Chocograph',
  },
  {
    number: 'piece',
    name: 'Chocograph Piece 2',
    digId: 'd1.daines-horse-basin.chocograph-piece-2',
    digNeeds: 'Reef',
    treasureFromDisc: 3,
    treasureAbility: 'Sea',
    treasureLocation: 'Assembled with the other five into the Mist Ocean Chocograph',
    reward: 'One of six pieces of the Mist Ocean Chocograph',
  },
  {
    number: 'piece',
    name: 'Chocograph Piece 3',
    digId: 'd3.chocographs-disc3.chocograph-piece-3',
    digNeeds: 'Reef',
    treasureFromDisc: 3,
    treasureAbility: 'Sea',
    treasureLocation: 'Assembled with the other five into the Mist Ocean Chocograph',
    reward: 'One of six pieces of the Mist Ocean Chocograph',
  },
  {
    number: 'piece',
    name: 'Chocograph Piece 4',
    digId: 'd3.chocographs-disc3.chocograph-piece-4',
    digNeeds: 'Mountain',
    treasureFromDisc: 3,
    treasureAbility: 'Sea',
    treasureLocation: 'Assembled with the other five into the Mist Ocean Chocograph',
    reward: 'One of six pieces of the Mist Ocean Chocograph',
  },
  {
    number: 'piece',
    name: 'Chocograph Piece 5',
    digId: 'd3.chocographs-disc3-air.chocograph-piece-5',
    digNeeds: 'Sea',
    treasureFromDisc: 3,
    treasureAbility: 'Sea',
    treasureLocation: 'Assembled with the other five into the Mist Ocean Chocograph',
    treasureNote: 'Can only be dug up once you have the airship.',
    reward: 'One of six pieces of the Mist Ocean Chocograph',
  },
  {
    number: 'piece',
    name: 'Chocograph Piece 6',
    digId: 'd3.chocographs-disc3-air.chocograph-piece-6',
    digNeeds: 'Sea',
    treasureFromDisc: 3,
    treasureAbility: 'Sea',
    treasureLocation: 'Assembled with the other five into the Mist Ocean Chocograph',
    treasureNote: 'Can only be dug up once you have the airship.',
    reward: 'One of six pieces of the Mist Ocean Chocograph',
  },
  {
    number: 20,
    name: 'Mist Ocean (all six pieces)',
    fromPieces: true,
    grants: 'Sky',
    // Reserved ID kept from the first audit, when it hung off the single piece row.
    treasureId: 'd3.chocographs-disc3.mist-ocean-treasure',
    treasureFromDisc: 3,
    treasureAbility: 'Sea',
    treasureLocation: 'Small islands off the north-east Mist Continent',
    treasureNote: 'The last pieces need the Mountain and Sea abilities and a late-game airship.',
    reward: 'Sky ability (Choco can fly)',
  },
  {
    number: 21,
    name: 'Outer Island',
    digId: 'd3.chocographs-disc3-air.outer-island-dig',
    treasureId: 'd3.chocographs-disc3-air.outer-island-treasure',
    digNeeds: 'Sky',
    treasureFromDisc: 3,
    treasureAbility: 'Sky',
    treasureLocation: 'Korua Island, east of the Outer Continent',
    reward: '21 Amethyst, 16 Garnet, Genji Armor, Ragnarok',
  },
  {
    number: 22,
    name: 'Outer Island 2',
    digId: 'd3.chocographs-disc3.outer-island-2-dig',
    treasureId: 'd3.chocographs-disc3-air.outer-island-2-treasure',
    digNeeds: 'Sea',
    treasureFromDisc: 3,
    treasureAbility: 'Sky',
    treasureLocation: 'Likanmack Island, off the Outer Continent',
    reward: '11 Sapphire, Circlet, Pumice Piece, Hilda Garde 3 Card',
  },
  {
    number: 23,
    name: 'Fairy Island',
    digId: 'd3.chocographs-disc3-air.fairy-island-dig',
    treasureId: 'd3.chocographs-disc3-air.fairy-island-treasure',
    digNeeds: 'Sky',
    treasureFromDisc: 3,
    treasureAbility: 'Sky',
    treasureLocation: 'Vile Island, south-west of the Outer Continent',
    reward: '33 Potion, 15 Annoyntment, Holy Miter, Dark Matter Card',
  },
  {
    number: 24,
    name: 'Forgotten Island',
    digId: 'd3.chocographs-disc3-air.forgotten-island-dig',
    treasureId: 'd3.chocographs-disc3-air.forgotten-island-treasure',
    digNeeds: 'Sky',
    treasureFromDisc: 3,
    treasureAbility: 'Sky',
    treasureLocation: 'Pilkiras Island, north of the Forgotten Continent',
    reward: 'Ribbon, Rebirth Ring, 13 Amethyst, Ark Card',
  },
];
