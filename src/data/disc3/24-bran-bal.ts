import { defineArea, ref } from '../define';
import { ATE, MOGNET, PICKUP, STORY } from './common';

const A = 'bran-bal';
const GATE = 'Before going through the green light as Eiko';
const ALL = [...PICKUP, 'gamefaqs-aiex' as const];

export default defineArea(
  {
    id: A,
    disc: 3,
    order: 24,
    location: 'Bran Bal',
    visit: 'The Quiet Town',
    chapter: 'Another World',
    summary: 'A small town explored first as Zidane and then as Eiko. Stiltzkin’s seventh deal is easy to overlook, and four ATEs play in Eiko’s half.',
    party: 'Zidane, then Eiko with those you find',
    partyIds: ['zidane', 'eiko'],
    partyOptionalIds: ['quina', 'vivi', 'amarant'],
    spoilerLevel: 2,
    departure: {
      trigger: 'Going through the green light by the stairs as Eiko',
      consequence: 'You go straight into the final dungeon of the disc, and the town can’t be searched again.',
    },
    ateGuide: [
      { kind: 'note', text: 'All four play after you take control of Eiko at the inn.' },
      { kind: 'select', text: 'At once: “Place to Call Home”.' },
      { kind: 'select', text: 'Outside the inn: “Where the Heart Is”.' },
      { kind: 'select', text: 'In the building with the crystal: “Came Into This World”. Talk to Quina there.' },
      { kind: 'select', text: 'Leave by the south-east exit, or head for the green light: “The Truth”.' },
    ],
    tips: [
      'If Stiltzkin isn’t in the storage room, leave and come back in.',
      'Moorock’s shop is the last one for a while. Stock up on Vaccines.',
      'It is also the last place that sells the Zorlin Shape.',
      'Save, and check the equipment of everyone you can reach before the green light. Several fights follow with fixed parties.',
    ],
  },
  { missability: 'permanent', missableKind: 'pickup', lastOpportunity: GATE, sources: ALL },
  [
    // ---- As Zidane
    { slug: 'flash-hat', name: 'Flash Hat', category: 'treasure', spot: 'Hidden path under the entrance stairs', description: 'At the bottom of the stairs, turn straight back to the right and walk underneath.', sources: PICKUP },
    { slug: 'lab-elixir', name: 'Elixir', category: 'hidden-item', spot: 'Laboratory basement', description: 'In the northern building, go downstairs and search the near side of the room.' },
    { slug: 'wing-edge', name: 'Wing Edge', category: 'treasure', spot: 'Storage room', description: 'Chest on the floor, in the building on the right.' },
    { slug: 'moorock-letter', name: 'Mognet: take Moorock’s letter to Mozme', category: 'mognet', spot: 'Storage room — moving pot', description: 'Check the pot to free Moorock, then choose Mognet.', missableKind: 'opportunity', sources: MOGNET, missability: 'permanent', lastOpportunity: GATE },
    {
      slug: 'stiltzkin-2222',
      name: 'Stiltzkin’s deal (2,222 Gil)',
      category: 'sidequest',
      spot: 'Storage room',
      description: 'The seventh of eight deals. Leave the room and come back if he isn’t there.',
      reward: 'Diamond, Ether, Elixir',
      missability: 'permanent',
      missableKind: 'unique',
      lastOpportunity: GATE,
      caveats: ['You must buy all eight for the final reward. The last is on Disc 4.'],
      sources: [...STORY, 'gamefaqs-vinheim', 'gamefaqs-aiex'],
    },
    { slug: 'inn-elixir', name: 'Elixir', category: 'treasure', spot: 'Inn', description: 'Chest at the back. You can open it after the first scene there.' },
    { slug: 'angel-earrings', name: 'Angel Earrings', category: 'hidden-item', spot: 'Outside the inn — edge of the pool', description: 'Search the north side of the water.', sources: PICKUP },
    // ---- As Eiko
    { slug: 'ate-place-to-call-home', name: 'ATE: Place to Call Home', category: 'ate', ateTrigger: 'selectable', spot: 'Inn', description: 'Offered as soon as you control Eiko.', missability: 'permanent', missableKind: 'event', lastOpportunity: GATE, sources: ATE },
    { slug: 'ate-where-the-heart-is', name: 'ATE: Where the Heart Is', category: 'ate', ateTrigger: 'selectable', spot: 'Outside the inn', description: 'Offered as you leave the inn.', missability: 'permanent', missableKind: 'event', lastOpportunity: GATE, sources: ATE },
    { slug: 'ate-came-into-this-world', name: 'ATE: Came Into This World', category: 'ate', ateTrigger: 'selectable', spot: 'Crystal building', description: 'Offered when you go in or out of the building with the crystal.', requires: [ref(3, A, 'ate-place-to-call-home')], missability: 'permanent', missableKind: 'event', lastOpportunity: GATE, caveats: ['Guides give slightly different spots. Watching all four in order works either way.'], sources: ATE },
    { slug: 'ate-the-truth', name: 'ATE: The Truth', category: 'ate', ateTrigger: 'selectable', spot: 'East side, or the stairs by the green light', description: 'The last of the four. Watch it before you leave town.', missability: 'permanent', missableKind: 'event', lastOpportunity: GATE, caveats: ['Vinheim gets it on leaving the crystal building, Shotgunnova by the green light, and Jegged near where Quina was.'], sources: ATE },
  ],
);
