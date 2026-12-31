import { defineArea, ref } from '../define';
import type { EntryInput } from '../define';
import { ATE, MOGNET, PICKUP, STEAL } from './common';

const A = 'pandemonium';
const BEFORE_BOSSES = 'Before going up the slope past Mozme';
const ALL = [...PICKUP, 'gamefaqs-aiex' as const];

const steal = (boss: string, item: string, rate: string, extra: Partial<EntryInput> = {}): EntryInput => ({
  slug: `steal-${boss.toLowerCase().replace(/ /g, '-')}-${item.toLowerCase().replace(/ /g, '-')}`,
  name: `${item} (steal)`,
  category: 'steal',
  spot: `Boss: ${boss}`,
  description: `${rate} steal.`,
  missability: 'permanent',
  missableKind: 'steal',
  lastOpportunity: 'During the boss fight',
  sources: STEAL,
  ...extra,
});

export default defineArea(
  {
    id: A,
    disc: 3,
    order: 25,
    location: 'Pandemonium',
    visit: 'End of Disc 3',
    chapter: 'Another World',
    summary: 'Three fixed fights, a maze of lifts and teleporters, then three bosses in a row. The disc’s last ATE only appears if you use the lift controls in an odd way.',
    party: 'Fixed for the first fights, then Zidane and three of your choice',
    partyIds: ['zidane'],
    partyOptionalIds: ['vivi', 'garnet', 'steiner', 'freya', 'quina', 'eiko', 'amarant'],
    spoilerLevel: 2,
    departure: {
      trigger: 'Going up the slope past Mozme',
      consequence: 'Three bosses follow without a break, then the disc ends. Nothing here can be revisited.',
    },
    ateGuide: [
      { kind: 'note', text: 'Set the lift control to 0, try the landings in the next room, then go back to the control room. Repeat until “The Elevator” is offered.' },
    ],
    tips: [
      'After the three opening fights, collect everyone, then go back to the throne for a hidden item.',
      'In the dark room, press the switch and run along the outer edge to the bottom-left exit. Stay clear of the lit buds.',
      'Lift heights: 3 for the Gil, 4 to reach the maze.',
      'Before the slope, equip Locomotion on everyone and wear wind protection such as Coronets. Thunder protection helps in the last fight.',
      'In the last fight, don’t use Reflect or Carbuncle. It only provokes a stronger attack.',
    ],
  },
  { missability: 'permanent', missableKind: 'pickup', lastOpportunity: BEFORE_BOSSES, sources: ALL },
  [
    // ---- Opening fights
    steal('Amdusias', 'Ether', 'Common'),
    steal('Amdusias', 'Tent', 'Uncommon'),
    steal('Abadon', 'Garnet or Ether', 'Common', { slug: 'steal-abadon-common', verification: 'conflicting', caveats: ['Jegged lists a Garnet; Shotgunnova and Vinheim list an Ether.'] }),
    steal('Abadon', 'Vaccine', 'Uncommon'),
    steal('Abadon', 'Phoenix Pinion', 'Rare', { verification: 'single-source', caveats: ['Only Jegged lists this one.'], sources: ['jegged'] }),
    steal('Shell Dragon', 'Phoenix Down', 'Common'),
    steal('Shell Dragon', 'Elixir', 'Uncommon', { description: 'Uncommon steal. It always drops one as well, so don’t take risks for it.' }),
    // ---- Exploring
    { slug: 'holy-miter', name: 'Holy Miter', category: 'hidden-item', spot: 'Throne room', description: 'Go back to the first room and search the throne.' },
    {
      slug: 'ate-the-elevator',
      name: 'ATE: The Elevator (also listed as The Lift)',
      category: 'ate',
      ateTrigger: 'selectable',
      spot: 'Lift control room',
      description: 'Set the control to 0, visit the lift landings next door, and keep going back and forth until it’s offered. Afterwards you can change the lift without walking back.',
      missability: 'permanent',
      missableKind: 'event',
      lastOpportunity: BEFORE_BOSSES,
      caveats: ['The last ATE for the full set. Guides describe the trigger differently, but all agree on moving between the two rooms.'],
      sources: [...ATE, 'steam-guide'],
    },
    { slug: 'gil-20007', name: '20,007 Gil', category: 'treasure', spot: 'Lift room', description: 'Set the control to 3. Ride up from the upper-left platform twice.' },
    { slug: 'elixir', name: 'Elixir', category: 'treasure', spot: 'Maze — right-hand route', description: 'Set the control to 4 and ride up twice. Take the upper-right teleporter, then the blue pad on the right.' },
    { slug: 'carabini-mail', name: 'Carabini Mail', category: 'treasure', spot: 'Maze — right-hand route', description: 'From the same place, take the blue pad on the left. It teaches Auto-Regen.' },
    { slug: 'battle-boots', name: 'Battle Boots', category: 'treasure', spot: 'Maze — lower route', description: 'From the round room, take the lower exit. At the fork, use the lower blue pad.' },
    { slug: 'mozme-letter', name: 'Mognet: deliver Moorock’s letter to Mozme (Kupo Nut)', category: 'mognet', spot: 'Top of the maze — Mozme', description: 'Take the upper pad at the same fork.', reward: 'Kupo Nut', requires: [ref(3, 'bran-bal', 'moorock-letter')], missability: 'permanent', missableKind: 'opportunity', lastOpportunity: BEFORE_BOSSES, caveats: ['Only if you aren’t already carrying a nut. Deliver this one on Disc 4.'], sources: [...MOGNET, 'jegged'] },
    // ---- Final fights
    steal('Silver Dragon', 'Elixir', 'Common'),
    steal('Silver Dragon', 'Dragon Mail', 'Uncommon', { priority: 'important' }),
    steal('Silver Dragon', 'Kaiser Knuckles', 'Rare', { caveats: ['The Dusk Plains Chocograph holds one too.'] }),
    steal('Garland', 'Battle Boots', 'Common'),
    steal('Garland', 'Ninja Gear', 'Uncommon', { priority: 'important' }),
    steal('Garland', 'Dark Gear', 'Rare', { priority: 'important' }),
    steal('Kuja', 'Ether', 'Common'),
    steal('Kuja', 'Carabini Mail', 'Uncommon'),
    steal('Kuja', 'Light Robe', 'Very rare', { caveats: ['The Ocean Chocograph holds one, so skip this if you have it.'] }),
  ],
);
