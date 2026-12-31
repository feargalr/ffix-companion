import { defineArea } from '../define';
import { ATE, PICKUP } from './common';

const A = 'alexandria-zidane';
const GONDOLA = 'Before taking the gondola to the castle';
const AUDIENCE = 'Before entering the castle';

export default defineArea(
  {
    id: A,
    disc: 3,
    order: 2,
    location: 'Alexandria & Castle',
    visit: 'As Zidane',
    chapter: 'Alexandria Reunited',
    summary:
      'A second lap of town as Zidane, then across the water to the castle courtyard. There is one ATE to choose, a guessing game, a Stellazzio coin and a few hidden pickups.',
    party: 'Zidane, Vivi, then Freya and Amarant',
    partyIds: ['zidane', 'vivi', 'freya', 'amarant'],
    spoilerLevel: 1,
    departure: {
      trigger: 'Entering the castle from the courtyard',
      consequence: 'The story moves to Treno. When you next explore Alexandria, the town and courtyard pickups are different ones.',
    },
    ateGuide: [
      { kind: 'select', text: 'As you leave the pub: “I Forgot!”.' },
      { kind: 'auto', text: 'After the castle scenes: “Clowns on a Dark Night” plays by itself.' },
    ],
    tips: [
      'Freya and Amarant join at the docks. Update their gear before you leave: the Weapon Shop has an Ice Lance and better headgear.',
      'Go back to Ruby’s mini-theatre before you head for the docks.',
    ],
  },
  { missability: 'permanent', missableKind: 'pickup', lastOpportunity: AUDIENCE, sources: PICKUP },
  [
    { slug: 'ate-i-forgot', name: 'ATE: I Forgot!', category: 'ate', ateTrigger: 'selectable', spot: 'Main Street — outside the pub', description: 'Offered as soon as Zidane and Vivi leave the pub.', missableKind: 'event', lastOpportunity: GONDOLA, sources: ATE },
    { slug: 'ate-clowns-on-a-dark-night', name: 'ATE: Clowns on a Dark Night', category: 'ate', ateTrigger: 'automatic', spot: 'Story', description: 'Plays by itself after the castle scenes.', mandatory: true, missability: 'none', sources: ['steam-ate-guide', 'gamefaqs-shotgunnova', 'gamefaqs-vinheim'] },
    { slug: 'mini-theatre-gil-2680', name: '2,680 Gil', category: 'hidden-item', spot: 'Ruby’s mini-theatre', description: 'On the floor between the tables nearest you.', lastOpportunity: GONDOLA },
    {
      slug: 'nero-brothers-nine',
      name: 'Nero brothers: win nine times in a row',
      category: 'minigame',
      spot: 'Weapon Shop',
      description: 'Pay 50 Gil and pick out Benero after the brothers shuffle. The prize doubles with each right answer, so stop whenever you like.',
      reward: '25,600 Gil after nine wins',
      missableKind: 'opportunity',
      priority: 'optional',
      rewardUniqueness: 'none',
      lastOpportunity: GONDOLA,
      caveats: ['The reward is only Gil. Save at the Steeple first if you want all nine.'],
      sources: ['jegged', 'steam-guide'],
    },
    { slug: 'kupo-stiltzkin-letter', name: 'Mognet: read Stiltzkin’s letter at Kupo', category: 'mognet', spot: 'Steeple — Kupo', description: 'Kupo has a new letter once you control Zidane.', missableKind: 'opportunity', priority: 'optional', lastOpportunity: GONDOLA, sources: ['steam-guide', 'gamefaqs-aiex'] },
    { slug: 'angel-bless', name: 'Synthesise Angel Bless (Zidane)', category: 'equipment', spot: 'Synthesis Shop', description: 'Made from a Mythril Dagger and a Gladius for 9,000 Gil. It can confuse enemies, which helps with the monster fight in Treno.', missability: 'none', caveats: ['Treno’s Synthesis Shop can make it too.'], sources: ['jegged', 'gamefaqs-aiex', 'gamefaqs-vinheim'] },
    // ---- Castle grounds
    { slug: 'courtyard-ether', name: 'Ether', category: 'hidden-item', spot: 'Castle landing — left pillar', description: 'Beside the boat, before you climb the steps.' },
    { slug: 'courtyard-phoenix-pinion', name: 'Phoenix Pinion', category: 'hidden-item', spot: 'Castle landing — right pillar', description: 'By the matching pillar on the other side.' },
    { slug: 'courtyard-lapis-lazuli', name: 'Lapis Lazuli', category: 'hidden-item', spot: 'Courtyard — behind the fountain', description: 'Search behind the fountain.', caveats: ['A friendly monster asks for a Lapis Lazuli later on, so keep one.'] },
    { slug: 'west-tower-phoenix-pinion', name: 'Phoenix Pinion', category: 'hidden-item', spot: 'West tower', description: 'Left of the fountain. Search beside the locked gate on the right.' },
    { slug: 'leo-stellazzio', name: 'Leo (Stellazzio coin)', category: 'key-item', spot: 'West tower — Neptune statue room', description: 'Search the back wall, to the right of the statue.', missability: 'none', rewardUniqueness: 'unique', caveats: ['Still here if you come back by ship later.'], sources: [...PICKUP, 'gamefaqs-aiex'] },
  ],
);
