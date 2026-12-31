import { defineArea } from '../define';
import { LAST_DUNGEON, NERO_REMINDER, PICKUP } from './common';
import { steal } from './steal';

const A = 'memoria';
const GHOST = ['jegged', 'gamefaqs-aiex'] as const;

export default defineArea(
  {
    id: A,
    disc: 4,
    order: 8,
    location: 'Memoria',
    hiddenLocation: LAST_DUNGEON,
    visit: 'To the Second Save Orb',
    chapter: LAST_DUNGEON,
    summary: 'Three bosses with valuable steals, and four weapons hidden along a single path. You can leave at any time before the end.',
    party: 'Any four. Bring Zidane to steal',
    partyIds: ['zidane'],
    partyOptionalIds: ['vivi', 'garnet', 'steiner', 'freya', 'quina', 'eiko', 'amarant'],
    spoilerLevel: 2,
    departure: {
      trigger: 'Reaching the second save orb',
      consequence: 'You can walk back for the hidden items, but each boss is fought only once, so its steals are gone.',
    },
    tips: [
      NERO_REMINDER,
      'Fly into the light above the Iifa Tree. The first boss attacks before you land, so prepare first.',
      'The coloured orbs replace moogles: save, use a Tent or change party. To go back to your ship, press the button on the spot where you first arrive.',
      'Equip Master Thief on Zidane. It lifts the rarest steals from under 1% to 12.5%.',
      'Soul Blade with a Sargatanas petrifies the ordinary enemies here, but you get no experience or AP for it.',
      'Behemoths answer physical attacks with Meteor. Use magic, cast Silence, or run.',
      'First boss: wind and water protection. Ribbons absorb both.',
      'Second boss: fire protection and Body Temp. Without Body Temp, anyone with Heat is knocked out if they act, so skip their turn. It hits everyone as it dies, so keep your HP up.',
      'Third boss: wind and fire protection, and Body Temp. Don’t attack while someone is floating, or they can be blown out of the fight.',
      'Hidden card players are invisible. Press the card button where an exclamation mark appears but nothing happens.',
    ],
  },
  { missability: 'none', sources: PICKUP },
  [
    // ---- Outside
    steal('Nova Dragon', 'Remedy', 'Common'),
    steal('Nova Dragon', 'Dragon Wrist', 'Uncommon'),
    steal('Nova Dragon', 'Grand Armor', 'Very rare', { priority: 'important', caveats: ['Black Mage Village can synthesise one for 45,000 Gil.'] }),
    // ---- Path
    { slug: 'kains-lance', name: 'Kain’s Lance (Freya)', category: 'hidden-item', spot: 'Entrance', description: 'Just past the first orb, hug the right-hand wall. It’s out of view.', priority: 'important', rewardUniqueness: 'unique' },
    { slug: 'card-master-phantom', name: 'Hidden card player: Master Phantom', category: 'card', spot: 'Stairs of Time — left of the entrance', description: 'First of five invisible card players.', caveats: ['Jegged says they hold rare cards but doesn’t list them.'], sources: [...GHOST] },
    { slug: 'the-tower', name: 'The Tower (Zidane)', category: 'hidden-item', spot: 'Recollection — small terrace', description: 'Before the last flight of stairs, step down onto the little platform and search its corner.', priority: 'important', rewardUniqueness: 'unique' },
    steal('Maliris', 'Genji Armor', 'Common', { priority: 'important', caveats: ['The Outer Island Chocograph holds the only other one.'] }),
    steal('Maliris', 'Ultima Sword', 'Uncommon', { caveats: ['Daguerreo sells it for 14,000 Gil.'] }),
    steal('Maliris', 'Masamune', 'Rare', { priority: 'important', caveats: ['Black Mage Village can synthesise one, but it uses up a Zorlin Shape, which shops no longer sell.'] }),
    { slug: 'angel-flute', name: 'Angel Flute (Eiko)', category: 'hidden-item', spot: 'The Past — left side of the terrace', description: 'Search in front of the ruined castle. It teaches Holy. A hidden save point is on the right.', priority: 'important', rewardUniqueness: 'unique' },
    { slug: 'card-defense-phantom', name: 'Hidden card player: Defense Phantom', category: 'card', spot: 'Oblivion — top of the stairs, left', description: 'In the rain, before the bridge.', sources: [...GHOST] },
    { slug: 'rune-claws', name: 'Rune Claws (Amarant)', category: 'hidden-item', spot: 'Time Interval — foot of the long staircase, left', description: 'Hidden behind a pillar. Take them before you climb.', priority: 'important', rewardUniqueness: 'unique' },
    steal('Tiamat', 'Blood Sword', 'Common'),
    steal('Tiamat', 'Feather Boots', 'Uncommon', { description: 'Uncommon steal. They protect against earth, which helps later.' }),
    steal('Tiamat', 'Grand Helm', 'Very rare', { priority: 'important', caveats: ['Black Mage Village can synthesise one for 20,000 Gil.'] }),
    { slug: 'card-strong-phantom', name: 'Hidden card player: Strong Phantom', category: 'card', spot: 'Lost Memory — bottom corner of the stairs', description: 'After the third boss, on the way down.', sources: [...GHOST] },
  ],
);
