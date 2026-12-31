import { defineArea, ref } from '../define';
import { BOSS, LAST_DUNGEON, NERO_REMINDER, PICKUP } from './common';
import { steal } from './steal';

const A = 'memoria-gate';
const GHOST = ['jegged', 'gamefaqs-aiex'] as const;
const HADES = ['jegged', 'gamefaqs-shotgunnova'] as const;
const SHOP = ['jegged', 'gamefaqs-shotgunnova', 'gamefaqs-aiex'] as const;

export default defineArea(
  {
    id: A,
    disc: 4,
    order: 9,
    location: 'Memoria',
    hiddenLocation: LAST_DUNGEON,
    visit: 'To the Gate to Space',
    chapter: LAST_DUNGEON,
    summary: 'A hidden boss who opens a special shop, two more story bosses, and Vivi’s best weapon. The way out at the end is one-way.',
    party: 'Any four. Bring Zidane to steal',
    partyIds: ['zidane'],
    partyOptionalIds: ['vivi', 'garnet', 'steiner', 'freya', 'quina', 'eiko', 'amarant'],
    spoilerLevel: 2,
    departure: {
      trigger: 'Going through the Gate to Space',
      consequence: 'You can’t step back through. A later save orb can send you to the start of the dungeon, but you’d have to walk the whole way again.',
    },
    tips: [
      `${NERO_REMINDER} The second save orb is the safest place to finish it.`,
      'Hidden boss: Clear Headed, Antibody, Body Temp and Shadow protection. Heal while it powers up its sword.',
      'First story boss: water protection, Body Temp and Bright Eyes.',
      'Second story boss: nobody’s level should divide by 5. Equip Antibody and Locomotion, and wear earth protection such as Feather Boots or Circlets.',
      'Don’t cast Doomsday on the second story boss.',
      'Hidden save points: by the foot of the stairs in Time Warp, and to the left in the last room.',
      'Excalibur II is in the last room, but only if you get there within 12 hours of play. It isn’t on this list because it needs a speedrun. Guides disagree on which side of the door it lies.',
    ],
  },
  { missability: 'none', sources: PICKUP },
  [
    // ---- Optional boss and shop
    { slug: 'hades', name: 'Defeat Hades (opens his Synthesis Shop)', category: 'optional-event', spot: 'Birth — behind the rocks on the right', description: 'Search behind the right-hand rocks and choose not to leave.', reward: 'Hades’ Synthesis Shop', priority: 'important', rewardUniqueness: 'unique', caveats: ['Newer versions show an icon where he hides. The original gives no sign, so keep pressing the button.', 'The shop also makes a Protect Ring (Dark Matter and Rebirth Ring, 40,000 Gil) and a Robe of Lords (White Robe and Black Robe, 30,000 Gil).'], sources: [...SHOP, 'steam-guide', 'gamefaqs-vinheim'] },
    steal('Hades', 'Reflect Ring', 'Common', { sources: [...HADES] }),
    steal('Hades', 'Running Shoes', 'Uncommon', { sources: [...HADES] }),
    steal('Hades', 'Battle Boots', 'Rare', { sources: [...HADES] }),
    steal('Hades', 'Robe of Lords', 'Very rare', { priority: 'important', caveats: ['His own shop can make one for 30,000 Gil.'], sources: [...HADES] }),
    { slug: 'pumice', name: 'Synthesise a Pumice (Dagger: Ark)', category: 'equipment', spot: 'Hades’ shop', description: 'Combine two Pumice Pieces for 50,000 Gil. It teaches her last Eidolon.', reward: 'Pumice', requirements: ['2 Pumice Pieces'], requires: [ref(4, A, 'hades')], priority: 'important', rewardUniqueness: 'limited', caveats: ['Pieces come from the Outer Island 2 Chocograph, the boss Ark on Disc 3, and Ozma.', 'Steam and Shotgunnova say beating Ozma gives you a finished Pumice, which would save you making one. Jegged says it’s only a piece.', 'Pumice Pieces absorb Shadow, so wear them for the Ozma fight before you combine them.'], sources: [...SHOP, 'steam-guide'] },
    { slug: 'tin-armor', name: 'Synthesise Tin Armor (Steiner)', category: 'equipment', spot: 'Hades’ shop', description: 'Combine the Hammer and an Ore for 50,000 Gil. It has the best stats of any armour.', reward: 'Tin Armor', requirements: ['Hammer', '1 Ore'], requires: [ref(4, A, 'hades'), ref(4, 'treno-final', 'hammer')], rewardUniqueness: 'unique', caveats: ['There’s only one Hammer, and the Pumice Piece recipe uses it up too. Shotgunnova says holding on to it adds a short scene to the ending, so keep a separate save if you want both.'], sources: [...SHOP] },
    // ---- Kraken
    steal('Kraken', 'Genji Helmet', 'Common', { priority: 'important', caveats: ['A mountain crack on the Forgotten Continent holds another.'] }),
    steal('Kraken', 'Wizard Rod', 'Uncommon'),
    steal('Kraken', 'Glutton’s Robe', 'Very rare', { caveats: ['Daguerreo’s Synthesis Shop made one for 6,000 Gil on Disc 3.'] }),
    { slug: 'steal-left-tentacle', name: 'Elixir (steal)', category: 'steal', spot: 'Boss: Kraken’s left tentacle', description: 'Steal before you destroy it.', missability: 'permanent', missableKind: 'steal', lastOpportunity: BOSS, sources: ['gamefaqs-shotgunnova', 'gamefaqs-vinheim'], verification: 'single-source' },
    { slug: 'steal-right-tentacle', name: 'Elixir or Wing Edge (steal)', category: 'steal', spot: 'Boss: Kraken’s right tentacle', description: 'Steal before you destroy it.', missability: 'permanent', missableKind: 'steal', lastOpportunity: BOSS, verification: 'conflicting', caveats: ['Shotgunnova lists an Elixir on each tentacle. Vinheim lists a Wing Edge on this one.'], sources: ['gamefaqs-shotgunnova', 'gamefaqs-vinheim'] },
    // ---- Upper rooms
    { slug: 'card-rare-phantom', name: 'Hidden card player: Rare Phantom', category: 'card', spot: 'Time Warp — top of the stairs', description: 'Go through the opening on the right at the top.', sources: [...GHOST] },
    { slug: 'mace-of-zeus', name: 'Mace of Zeus (Vivi)', category: 'hidden-item', spot: 'Gaia’s Birth — platform, left side', description: 'Climb the first ladder and search the left of the platform. It teaches Doomsday.', priority: 'important', rewardUniqueness: 'unique' },
    { slug: 'card-dark-phantom', name: 'Hidden card player: Dark Phantom', category: 'card', spot: 'Gaia’s Birth — platform, right side', description: 'The last of the five.', sources: [...GHOST] },
    // ---- Lich
    steal('Lich', 'Genji Gloves', 'Common', { priority: 'important', caveats: ['The dive spot south of the Forgotten Continent holds another pair.'] }),
    steal('Lich', 'Siren’s Flute', 'Uncommon', { caveats: ['Black Mage Village sells it for 7,000 Gil.'] }),
    steal('Lich', 'Black Robe', 'Rare', { priority: 'important', description: 'Rare steal. Hades uses one, with a White Robe, to make a Robe of Lords.', caveats: ['The dive spot south of the Forgotten Continent holds one too.'] }),
  ],
);
