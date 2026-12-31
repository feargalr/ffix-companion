import { defineArea, ref } from '../define';
import { MOGNET, PICKUP, REENTRY, STEAL } from './common';

const A = 'mount-gulug';
const DOWN = 'Before going down to the bottom of the well';
const ALL = [...PICKUP, 'gamefaqs-aiex' as const];
const BOSS = 'During the boss fight';

export default defineArea(
  {
    id: A,
    disc: 3,
    order: 16,
    location: 'Mount Gulug',
    visit: 'Main Visit',
    chapter: 'The Volcano',
    summary: 'An abandoned town built around a well. Several pickups are hidden in dark corners, and Red Dragons ambush you at fixed points.',
    party: 'Zidane and three of your choice (not Eiko)',
    partyIds: ['zidane'],
    partyOptionalIds: ['vivi', 'garnet', 'steiner', 'freya', 'quina', 'amarant'],
    spoilerLevel: 2,
    departure: {
      trigger: 'Lowering the rope and going through the broken wall at the bottom',
      consequence: 'A long run of scenes and a boss, after which you’re taken back to Lindblum.',
    },
    tips: [
      'Wear anything that resists or absorbs wind before exploring east of the well.',
      'There are only five Red Dragons. Let Quina eat one if you want Twister now.',
      'Vivi can’t fight the boss, and Eiko joins for it. Don’t build your plan around Vivi.',
      'Before the boss, equip Antibody and carry Vaccines. Virus stops a character earning AP.',
      'Pull the lever beside the well three times to lower the rope all the way.',
    ],
  },
  { missability: 'permanent', missableKind: 'pickup', lastOpportunity: DOWN, verification: 'conflicting', caveats: [REENTRY], sources: ALL },
  [
    { slug: 'gil-9693', name: '9,693 Gil', category: 'hidden-item', spot: 'House on the left — ground floor', description: 'Search the bottom-right corner.' },
    { slug: 'ether', name: 'Ether', category: 'hidden-item', spot: 'House on the left — upper floor', description: 'In the rubble on the near side.', sources: PICKUP },
    { slug: 'red-hat', name: 'Red Hat', category: 'hidden-item', spot: 'Outside the upper floor', description: 'Leave by the top door, climb down the ladder and search the platform.' },
    { slug: 'golden-hairpin', name: 'Golden Hairpin', category: 'treasure', spot: 'Cave beyond the well', description: 'At ground level, jump up to the ledge on the far right and follow the path.', sources: PICKUP },
    { slug: 'moolan-letter', name: 'Mognet: deliver Mogrika’s letter to Moolan', category: 'mognet', spot: 'Down the well, east room — Moolan', description: 'Slide down the rope and go right.', requires: [ref(3, 'esto-gaza', 'mogrika-letter')], missability: 'permanent', missableKind: 'opportunity', lastOpportunity: DOWN, caveats: ['Jegged says Moolan gives a Kupo Nut if you don’t have one. No other guide mentions it.'], sources: MOGNET },
    { slug: 'moolan-second-letter', name: 'Mognet: take Moolan’s letter to Mogtaka', category: 'mognet', spot: 'Down the well, east room — Moolan', description: 'Check Mognet a second time.', requires: [ref(3, A, 'moolan-letter')], missability: 'permanent', missableKind: 'opportunity', lastOpportunity: DOWN, sources: MOGNET },
    { slug: 'wing-edge', name: 'Wing Edge', category: 'hidden-item', spot: 'Moolan’s room', description: 'Search the bottom-right corner.' },
    { slug: 'gaia-gear', name: 'Gaia Gear', category: 'hidden-item', spot: 'Cave east of Moolan', description: 'At the dead end on the upper level. Two Red Dragons attack as you walk back.' },
    { slug: 'demons-mail', name: 'Demon’s Mail', category: 'treasure', spot: 'House west of the well', description: 'Chest inside.' },
    { slug: 'mogtaka-letter', name: 'Mognet: deliver Moolan’s letter to Mogtaka', category: 'mognet', spot: 'Cave north of the west house — Mogtaka', description: 'Hand over the letter.', requires: [ref(3, A, 'moolan-second-letter')], missability: 'permanent', missableKind: 'opportunity', lastOpportunity: DOWN, sources: MOGNET },
    { slug: 'elixir', name: 'Elixir', category: 'treasure', spot: 'House above Mogtaka', description: 'Another Red Dragon breaks in first. Open the chest after the fight.' },
    // ---- Blue Magic
    { slug: 'blu-twister', name: 'Blue Magic: Twister (eat Red Dragon)', category: 'blue-magic', spot: 'Red Dragon ambushes', description: 'Wind damage to all enemies. Wear the dragon down first; it has 8,000 HP.', spoilerLevel: 1, missability: 'none', caveats: ['Abadon in Pandemonium is another chance.'], sources: ['jegged', 'gamefaqs-shotgunnova', 'gamefaqs-vinheim'] },
    { slug: 'blu-frost', name: 'Blue Magic: Frost (eat Wraith with a blue flame)', category: 'blue-magic', spot: 'Random encounters', description: 'Freezes one enemy. The red-flamed Wraith teaches a different spell.', spoilerLevel: 1, missability: 'none', verification: 'single-source', caveats: ['Also learned from monsters on Disc 4. Jegged only mentions those.'], sources: ['gamefaqs-shotgunnova', 'gamefaqs-vinheim'] },
    // ---- Boss and story
    { slug: 'ribbon', name: 'Ribbon', category: 'equipment', spot: 'Story', description: 'Handed to you during the scenes below the well. Teaches Eiko an Eidolon.', mandatory: true, missability: 'none', sources: ['jegged', 'gamefaqs-shotgunnova', 'gamefaqs-vinheim', 'gamefaqs-aiex'] },
    { slug: 'steal-vaccine', name: 'Vaccine (steal)', category: 'steal', spot: 'Boss: Meltigemini', description: 'Common steal.', missability: 'permanent', missableKind: 'steal', lastOpportunity: BOSS, sources: [...STEAL, 'gamefaqs-aiex'] },
    { slug: 'steal-golden-hairpin', name: 'Golden Hairpin (steal)', category: 'steal', spot: 'Boss: Meltigemini', description: 'Uncommon steal.', missability: 'permanent', missableKind: 'steal', lastOpportunity: BOSS, sources: [...STEAL, 'gamefaqs-aiex'] },
    { slug: 'steal-demons-vest', name: 'Demon’s Vest (steal)', category: 'steal', spot: 'Boss: Meltigemini', description: 'Rare steal. Terra has one in a chest.', missability: 'permanent', missableKind: 'steal', lastOpportunity: BOSS, sources: [...STEAL, 'gamefaqs-aiex'] },
  ],
);
