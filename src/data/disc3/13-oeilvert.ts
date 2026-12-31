import { defineArea, ref } from '../define';
import { MOGNET, PICKUP, REENTRY, STEAL, STORY } from './common';

const A = 'oeilvert';
const STONE = 'Before taking the Gulug Stone at the bottom of the lift';
const ALL = [...PICKUP, 'gamefaqs-aiex' as const];

export default defineArea(
  {
    id: A,
    disc: 3,
    order: 13,
    location: 'Oeilvert',
    visit: 'Main Visit',
    chapter: 'Two Parties',
    summary: 'A silent ruin where magic doesn’t work. Stiltzkin is here with his sixth deal, a Moogle hands out another Kupo Nut, and the boss is one of the harder steals on the disc.',
    party: 'Zidane and three of your choice',
    partyIds: ['zidane'],
    partyOptionalIds: ['vivi', 'garnet', 'steiner', 'freya', 'quina', 'eiko', 'amarant'],
    spoilerLevel: 2,
    departure: {
      trigger: 'Taking the Gulug Stone at the bottom of the lift',
      consequence: 'A boss fight starts, and then you’re moved to the other party straight away. Stiltzkin leaves well before this.',
    },
    tips: [
      'Equip Clear Headed on everyone before the boss. Green Berets from the Mogshop teach it.',
      'Epitaphs copy your party members and can knock out the original. A Soft destroys one instantly.',
      'Light order in the lower room: upper left, upper right, lower right, lower left.',
      'Buy from Stiltzkin as soon as you see him. He’s gone by the time you come back this way.',
    ],
  },
  { missability: 'permanent', missableKind: 'pickup', lastOpportunity: STONE, verification: 'conflicting', caveats: [REENTRY], sources: ALL },
  [
    { slug: 'mimoza-letter', name: 'Mognet: take Mimoza’s letter to Mooel', category: 'mognet', spot: 'Outside the entrance — Mimoza', description: 'Choose Mognet and accept the letter.', missability: 'permanent', missableKind: 'opportunity', lastOpportunity: STONE, sources: MOGNET },
    {
      slug: 'trident',
      name: 'Buy a Trident (Freya: Luna)',
      category: 'equipment',
      spot: 'Outside the entrance — Mimoza’s Mogshop',
      description: 'The only spear that teaches Luna. Mojito in the Desert Palace sells it too.',
      reward: 'Trident',
      missability: 'permanent',
      missableKind: 'opportunity',
      closesWithArea: 'desert-palace',
      lastOpportunity: 'Before leaving the Desert Palace',
      rewardUniqueness: 'limited',
      verification: 'conflicting',
      caveats: ['Shotgunnova and one Jegged page say you can still buy it here until the end of Disc 3, but another Jegged page says you can’t come back.'],
      sources: ['steam-guide', 'gamefaqs-shotgunnova', 'jegged'],
    },
    { slug: 'remedy', name: 'Remedy', category: 'treasure', spot: 'Entrance hall — under the stairs', description: 'Chest at the back of the room.' },
    { slug: 'rising-sun', name: 'Rising Sun', category: 'treasure', spot: 'Entrance hall — top of the stairs', description: 'Chest on the upper level.' },
    { slug: 'elixir', name: 'Elixir', category: 'treasure', spot: 'Room west of the stairs', description: 'Behind the orb. Touch the orb as well so that it turns red.' },
    {
      slug: 'stiltzkin-888',
      name: 'Stiltzkin’s deal (888 Gil)',
      category: 'sidequest',
      spot: 'East room',
      description: 'The sixth of eight deals. He stands beside Mooel, but only until about halfway through.',
      reward: 'Hi-Potion, Emerald, Elixir',
      missability: 'permanent',
      missableKind: 'unique',
      lastOpportunity: 'Before the locked door past the large orb',
      caveats: ['Shotgunnova says he leaves halfway through. The exact moment is our best reading, so buy as soon as you see him.', 'You must buy all eight for the final reward. The Emerald can replace one you’ve used.'],
      sources: [...STORY, 'gamefaqs-vinheim', 'gamefaqs-aiex'],
    },
    { slug: 'mooel-letter', name: 'Mognet: deliver Mimoza’s letter to Mooel (Kupo Nut)', category: 'mognet', spot: 'East room — Mooel', description: 'Hand over the letter.', reward: 'Kupo Nut', requires: [ref(3, A, 'mimoza-letter')], missability: 'permanent', missableKind: 'opportunity', lastOpportunity: STONE, caveats: ['Deliver any nut you’re already carrying first. You can’t hold two.'], sources: MOGNET },
    { slug: 'gaia-gear', name: 'Gaia Gear', category: 'treasure', spot: 'East room', description: 'Chest across from the Moogle.' },
    { slug: 'diamond-sword', name: 'Diamond Sword', category: 'treasure', spot: 'West room — planet hologram', description: 'One of two chests.' },
    { slug: 'shield-armor', name: 'Shield Armor', category: 'treasure', spot: 'West room — planet hologram', description: 'The other chest, above the hologram.' },
    { slug: 'power-vest', name: 'Power Vest', category: 'treasure', spot: 'Room with four lights — lower level', description: 'Chest at the bottom.' },
    { slug: 'feather-boots', name: 'Feather Boots', category: 'treasure', spot: 'Room with four lights — upper level', description: 'Chest on the right.' },
    { slug: 'steal-elixir', name: 'Elixir (steal)', category: 'steal', spot: 'Boss: Ark', description: 'Common steal.', missability: 'permanent', missableKind: 'steal', lastOpportunity: 'During the boss fight', sources: [...STEAL, 'gamefaqs-aiex'] },
    { slug: 'steal-power-vest', name: 'Power Vest (steal)', category: 'steal', spot: 'Boss: Ark', description: 'Uncommon steal.', missability: 'permanent', missableKind: 'steal', lastOpportunity: 'During the boss fight', sources: [...STEAL, 'gamefaqs-aiex'] },
    { slug: 'steal-holy-lance', name: 'Holy Lance (steal)', category: 'steal', spot: 'Boss: Ark', description: 'Rare steal, a strong spear for Freya.', missability: 'permanent', missableKind: 'steal', lastOpportunity: 'During the boss fight', caveats: ['Jegged says a shop sells it later on this disc, so don’t risk a loss for it.'], sources: [...STEAL, 'gamefaqs-aiex'] },
  ],
);
