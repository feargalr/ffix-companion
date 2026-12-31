import { defineArea, ref } from '../define';
import { MOGNET, PICKUP, STEAL } from './common';

const A = 'ipsens-castle';
const SAFE = 'Safest before you leave the castle for the second time';
const ALL = [...PICKUP, 'gamefaqs-aiex' as const];
const BOSS = 'During the boss fight';

export default defineArea(
  {
    id: A,
    disc: 3,
    order: 21,
    location: 'Ipsen’s Castle',
    visit: 'The Upside-Down Castle',
    chapter: 'Four Mirrors',
    summary: 'Weak weapons are strong here and strong ones are weak. Explore once on the way up, then again after the boss, when trapdoors and a hidden stair open new rooms.',
    party: 'Zidane and three of your choice (not Amarant)',
    partyIds: ['zidane'],
    partyOptionalIds: ['vivi', 'garnet', 'steiner', 'freya', 'quina', 'eiko'],
    spoilerLevel: 2,
    departure: {
      trigger: 'Leaving the castle for the second time',
      consequence: 'The story moves on to the shrines. You can come back to the castle on Disc 4, and the coin will wait for you. No guide says whether the chests do.',
    },
    tips: [
      'Equip your weakest weapons: Dagger, Broadsword, Javelin, Fork. Skills and magic work as normal.',
      'Take any unique equipment off Amarant beforehand.',
      'After the boss, fall through the trapdoor beneath the chest in Kumool’s room on purpose.',
      'Come back for the hidden rooms before you walk out. You go back in alone afterwards.',
    ],
  },
  { missability: 'unconfirmed', missableKind: 'pickup', lastOpportunity: SAFE, caveats: ['A Mognet delivery brings you back here on Disc 4, so this may well still be here. No guide confirms it.'], sources: ALL },
  [
    // ---- Before the boss
    { slug: 'dagger', name: 'Dagger', category: 'treasure', spot: 'Entrance hall — left', description: 'Chest behind the pillars. Equip it straight away.' },
    { slug: 'aquarius-stellazzio', name: 'Aquarius (Stellazzio coin)', category: 'key-item', spot: 'Entrance hall — right', description: 'In the chest on the right.', rewardUniqueness: 'unique', priority: 'important', missability: 'none', caveats: ['Shotgunnova still lists it here on Disc 4, and Jegged says no coin can be missed.'] },
    { slug: 'cats-claws', name: 'Cat’s Claws', category: 'treasure', spot: 'Kumool’s room — upper corner', description: 'Chest at the back.' },
    { slug: 'kumool-letter', name: 'Mognet: deliver Mogki’s letter to Kumool', category: 'mognet', spot: 'Kumool’s room', description: 'Hand over the letter.', requires: [ref(3, 'lindblum-airship', 'mogki-letter')], missableKind: 'opportunity', missability: 'unconfirmed', lastOpportunity: SAFE, caveats: ['Jegged says you get a Kupo Nut here if you’ve delivered your last one. No other guide mentions it.'], sources: MOGNET },
    { slug: 'javelin', name: 'Javelin', category: 'treasure', spot: 'Ladder room — left of the ladder', description: 'Slide down the pole, climb to the balcony, and jump left from the tall ladder.' },
    { slug: 'broadsword', name: 'Broadsword', category: 'treasure', spot: 'Ladder room — right of the ladder', description: 'Jump right from the same ladder.' },
    { slug: 'rod', name: 'Rod', category: 'treasure', spot: 'Ladder room — second ladder', description: 'Take the lower walkway to the far ladder and jump off part of the way up.' },
    { slug: 'barette', name: 'Barette', category: 'treasure', spot: 'Entrance hall balcony', description: 'In the room with the lift, examine the picture and choose Push, Pound, Think, Push, Pound, Try Something Drastic, Rest. A door opens.' },
    { slug: 'four-mirrors', name: 'Fire, Water, Wind and Earth Mirrors', category: 'key-item', spot: 'Top of the lift', description: 'Take all four from the wall. The boss attacks as you leave.', mandatory: true, missability: 'none', sources: ['jegged', 'gamefaqs-shotgunnova', 'gamefaqs-vinheim', 'gamefaqs-aiex'] },
    { slug: 'blu-doom', name: 'Blue Magic: Doom (eat Veteran)', category: 'blue-magic', spot: 'Random encounters', description: 'Gives one enemy a countdown to defeat. Veterans look like bats.', spoilerLevel: 1, missability: 'none', caveats: ['Another monster teaches it on Disc 4.'], sources: ['jegged', 'gamefaqs-shotgunnova', 'gamefaqs-vinheim'] },
    // ---- Boss
    { slug: 'steal-elixir', name: 'Elixir (steal)', category: 'steal', spot: 'Boss: Taharka', description: 'Common steal.', missability: 'permanent', missableKind: 'steal', lastOpportunity: BOSS, sources: [...STEAL, 'gamefaqs-aiex'] },
    { slug: 'steal-mythril-claws', name: 'Mythril Claws (steal)', category: 'steal', spot: 'Boss: Taharka', description: 'Uncommon steal.', missability: 'permanent', missableKind: 'steal', lastOpportunity: BOSS, sources: [...STEAL, 'gamefaqs-aiex'] },
    { slug: 'steal-orichalcon', name: 'Orichalcon (steal)', category: 'steal', spot: 'Boss: Taharka', description: 'Rare steal, and a powerful dagger. The boss is weak enough to wait for it. Silence stops its magic.', missability: 'permanent', missableKind: 'steal', priority: 'important', lastOpportunity: BOSS, caveats: ['A shop in Bran Bal sells one for 17,000 Gil.'], sources: [...STEAL, 'gamefaqs-aiex'] },
    // ---- After the boss
    { slug: 'maiden-prayer', name: 'Maiden Prayer', category: 'treasure', spot: 'Underside of the chandelier', description: 'Drop through the trapdoor just below the Cat’s Claws chest.' },
    { slug: 'mage-staff', name: 'Mage Staff', category: 'treasure', spot: 'Top of the chandelier', description: 'After the boss, climb the pole in Kumool’s room to the top.', caveats: ['Steam’s guide places this on your second visit. The other four put it here, straight after the boss.'] },
    { slug: 'fork', name: 'Fork', category: 'treasure', spot: 'Top of the chandelier', description: 'Beside the Mage Staff.', caveats: ['Steam’s guide places this on your second visit too.'] },
    { slug: 'air-racket', name: 'Air Racket', category: 'treasure', spot: 'Second lift room', description: 'Go up the hidden stair in the middle of the entrance hall and follow the balcony round.', caveats: ['The stair only appears if you solved the picture puzzle.'] },
    { slug: 'golems-flute', name: 'Golem’s Flute', category: 'treasure', spot: 'Sword room', description: 'Ride the second lift down. Chest on the left.' },
    { slug: 'ancient-aroma', name: 'Ancient Aroma', category: 'hidden-item', spot: 'Sword room', description: 'Move the two pots round the pedestals anticlockwise until the sword loses its power, then pick up the pot.' },
  ],
);
