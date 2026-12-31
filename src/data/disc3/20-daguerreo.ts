import { defineArea, ref } from '../define';
import { BEFORE_TERRA, END_OF_DISC, PICKUP } from './common';

const A = 'daguerreo';
const ALL = [...PICKUP, 'gamefaqs-aiex' as const];

export default defineArea(
  {
    id: A,
    disc: 3,
    order: 20,
    location: 'Daguerreo',
    visit: 'The Hidden Library',
    chapter: 'Taking Flight',
    optional: true,
    summary: 'A library behind waterfalls, reached by airship or a flying Chocobo. Its two shops are the best on the disc, and several weapons can’t be bought later.',
    party: 'Any four',
    partyIds: ['zidane', 'vivi', 'garnet', 'steiner', 'freya', 'quina', 'eiko', 'amarant'],
    spoilerLevel: 1,
    departure: {
      trigger: 'Entering the Shimmering Island at the end of the disc',
      consequence: 'You can return here on Disc 4, but the Weapon Shop no longer sells the Rune Blade, Obelisk, Hamelin, Octagon Rod, Tiger Fangs or Zorlin Shape.',
    },
    tips: [
      'It’s on the largest island south of the Forgotten Continent.',
      'Buy a Zorlin Shape here for the Sargatanas, Zidane’s best weapon for now.',
      'Keep one Venetia Shield and a pair of Tiger Fangs. Amarant’s best Disc 4 synthesis needs them, and shops stop listing both.',
      'The Octagon Rod is sold here too, if you didn’t buy one for Vivi at Esto Gaza.',
      'To move the scholar who blocks the ladder, check the pile of books on the right of the hall, then tell him where his book is.',
      'If you have a Namingway Card, a man on the balcony below will rename a character.',
    ],
  },
  { missability: 'none', sources: ALL },
  [
    { slug: 'capricorn-stellazzio', name: 'Capricorn (Stellazzio coin)', category: 'key-item', spot: 'Entrance hall — water on the right', description: 'Take the right path and search the lower side.', rewardUniqueness: 'unique' },
    { slug: 'elixir-left', name: 'Elixir', category: 'hidden-item', spot: 'Balcony below the library — far left', description: 'Climb down the ladder behind the scholar.' },
    { slug: 'elixir-right', name: 'Elixir', category: 'hidden-item', spot: 'Balcony below the library — far right', description: 'The other end of the same balcony.', sources: PICKUP },
    { slug: 'fix-the-lift', name: 'Repair the lift and open the Weapon Shop', category: 'optional-event', spot: 'Room on the left', description: 'Pull the left lever twice, check the hole that appears, then take the pole beside the levers. Pull the right lever twice and ride up.', priority: 'important' },
    { slug: 'rune-blade', name: 'Buy a Rune Blade (Steiner: Iai Strike)', category: 'equipment', spot: 'Weapon Shop', description: 'The only weapon that teaches this skill.', reward: 'Rune Blade', requires: [ref(3, A, 'fix-the-lift')], missability: 'permanent', missableKind: 'opportunity', priority: 'critical', rewardUniqueness: 'limited', closesWithArea: END_OF_DISC, lastOpportunity: BEFORE_TERRA, sources: ['jegged', 'gamefaqs-shotgunnova', 'steam-guide', 'gamefaqs-vinheim'] },
    { slug: 'obelisk', name: 'Buy an Obelisk (Freya: Cherry Blossom)', category: 'equipment', spot: 'Weapon Shop', description: 'The only weapon that teaches this skill.', reward: 'Obelisk', requires: [ref(3, A, 'fix-the-lift')], missability: 'permanent', missableKind: 'opportunity', priority: 'critical', rewardUniqueness: 'limited', closesWithArea: END_OF_DISC, lastOpportunity: BEFORE_TERRA, sources: ['jegged', 'gamefaqs-shotgunnova', 'steam-guide', 'gamefaqs-vinheim'] },
    { slug: 'hamelin', name: 'Buy a Hamelin (Eiko: Jewel)', category: 'equipment', spot: 'Weapon Shop', description: 'Teaches Jewel, which pulls Ore out of enemies. Esto Gaza sells it too.', reward: 'Hamelin', requires: [ref(3, A, 'fix-the-lift')], missability: 'permanent', missableKind: 'opportunity', rewardUniqueness: 'limited', closesWithArea: END_OF_DISC, lastOpportunity: BEFORE_TERRA, sources: ['jegged', 'gamefaqs-shotgunnova', 'steam-guide'] },
    { slug: 'sargatanas', name: 'Synthesise a Sargatanas (Zidane)', category: 'equipment', spot: 'Synthesis Shop', description: 'Combine a Gladius and a Zorlin Shape for 12,000 Gil. With Soul Blade it can petrify most enemies.', reward: 'Sargatanas', missability: 'permanent', missableKind: 'opportunity', priority: 'important', closesWithArea: 'bran-bal', lastOpportunity: 'Buy the Zorlin Shape before leaving Bran Bal', caveats: ['The shop here stays open on Disc 4, but no one sells the Zorlin Shape by then. Each synthesis uses one up. A later sword needs one too.'], sources: ['jegged', 'gamefaqs-shotgunnova', 'gamefaqs-vinheim', 'gamefaqs-aiex'] },
    { slug: 'tiger-fangs', name: 'Buy Tiger Fangs (Amarant)', category: 'equipment', spot: 'Weapon Shop', description: 'Costs 13,500 Gil. You also need a pair to synthesise the stronger Duel Claws.', reward: 'Tiger Fangs', requires: [ref(3, A, 'fix-the-lift')], missability: 'permanent', missableKind: 'opportunity', priority: 'optional', rewardUniqueness: 'limited', closesWithArea: END_OF_DISC, lastOpportunity: BEFORE_TERRA, sources: ['steam-guide', 'gamefaqs-shotgunnova', 'gamefaqs-aiex'] },
    { slug: 'meteor-card', name: 'Meteor Card: agree with the clerk', category: 'card', spot: 'Item Shop — the argument', description: 'Talk to the two of them several times and take the clerk’s side.', reward: 'Meteor Card', missability: 'conditional', missableKind: 'opportunity', priority: 'optional', lastOpportunity: 'Decided by whose side you take', exclusiveGroup: 'd3-library-argument', caveats: ['You only get one of the two cards. Jegged rates this one higher.'], sources: ['jegged', 'gamefaqs-shotgunnova', 'gamefaqs-vinheim'] },
    { slug: 'flare-card', name: 'Flare Card: agree with the young man', category: 'card', spot: 'Item Shop — the argument', description: 'Take the young man’s side instead.', reward: 'Flare Card', missability: 'conditional', missableKind: 'opportunity', priority: 'optional', lastOpportunity: 'Decided by whose side you take', exclusiveGroup: 'd3-library-argument', caveats: ['You only get one of the two cards.'], sources: ['jegged', 'gamefaqs-shotgunnova', 'gamefaqs-vinheim'] },
    { slug: 'aquamarine-maker', name: 'Turn Ore into Aquamarine', category: 'sidequest', spot: 'Entrance hall — dragon carving', description: 'Press the button beside the Item Shop, then feed the carving four Ore for each Aquamarine.', reward: 'Aquamarine', repeatable: true, caveats: ['Always use multiples of four. Any extra Ore is lost.'], sources: ['jegged', 'gamefaqs-shotgunnova', 'gamefaqs-vinheim'] },
    { slug: 'rank-s-medal', name: 'Treasure Hunter Rank S Medal (key item)', category: 'key-item', spot: 'Room on the right, then the entrance', description: 'The four-armed man ranks you by the treasure you’ve found. Once you reach S, talk to him again near the entrance.', reward: 'Rank S Medal', rewardUniqueness: 'unique', caveats: ['Chests, hidden items, Chocographs and auction wins all count. If you aren’t there yet, come back later.', 'Jegged suggests finishing this before the end of the disc, because some treasure closes then. The medal itself can wait.'], sources: ['jegged', 'steam-guide', 'gamefaqs-shotgunnova', 'gamefaqs-vinheim'] },
  ],
);
