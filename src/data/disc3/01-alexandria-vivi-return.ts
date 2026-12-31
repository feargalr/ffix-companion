import { defineArea, ref } from '../define';
import type { EntryInput } from '../define';
import { ATE, MOGNET, PICKUP, STORY } from './common';

const A = 'alexandria-vivi-return';
const PLAY = 'Before agreeing to see the play with Blank and Marcus';

const HIPPAUL: [level: number, reward: string][] = [
  [10, 'Wyerd Card'],
  [20, 'Carrion Worm Card'],
  [30, 'Tantarian Card'],
  [40, 'Armstrong Card'],
  [50, 'Ribbon Card'],
  [60, 'Nova Dragon Card'],
  [70, 'Genji Card'],
];

export default defineArea(
  {
    id: A,
    disc: 3,
    order: 1,
    location: 'Alexandria',
    visit: 'Return as Vivi',
    chapter: 'Alexandria Reunited',
    summary:
      'Vivi has the run of the town again. The foot race against Hippaul can only be played now, Stiltzkin has a new bundle, and four ATEs are tied to particular streets.',
    party: 'Vivi',
    partyIds: ['vivi'],
    spoilerLevel: 1,
    departure: {
      trigger: 'Agreeing to see the play with Blank and Marcus in the alley off the square',
      consequence:
        'Hippaul’s races end for good, Stiltzkin moves on, and any of Vivi’s ATEs you haven’t watched are lost. The dock pickups can still be collected in the next section.',
    },
    ateGuide: [
      { kind: 'select', text: 'From the pub, go right along Main Street: “It’s So Big!”.' },
      { kind: 'select', text: 'Go back past the pub to the left: “Long Time No See!”.' },
      { kind: 'select', text: 'Enter the square: “To Fly High” and “Artemicion”. Watch both before visiting the Steeple.' },
      { kind: 'note', text: 'Don’t accept Blank and Marcus’s invitation until all four are done.' },
    ],
    tips: [
      'In a race, alternate the two buttons as fast as you can. A wide win raises Hippaul five levels, a narrow one raises him one, and a loss costs nothing.',
      'The shops have been restocked. The Synthesis Shop’s new dagger for Zidane, Angel Bless, is worth making before Treno.',
      'Some Disc 1 pickups, such as the 9 Gil in Ilia’s house, are still listed here by two guides, so check if you skipped them.',
    ],
  },
  { missability: 'permanent', missableKind: 'pickup', lastOpportunity: PLAY, sources: PICKUP },
  [
    { slug: 'ate-its-so-big', name: 'ATE: It’s So Big!', category: 'ate', ateTrigger: 'selectable', spot: 'Main Street — right of the pub', description: 'Offered when you walk right, towards the town entrance.', missableKind: 'event', sources: ATE },
    { slug: 'ate-long-time-no-see', name: 'ATE: Long Time No See!', category: 'ate', ateTrigger: 'selectable', spot: 'Main Street — left of the pub', description: 'Offered when you head from the pub towards the square.', missableKind: 'event', sources: ATE },
    { slug: 'ate-to-fly-high', name: 'ATE: To Fly High', category: 'ate', ateTrigger: 'selectable', spot: 'Square', description: 'Offered in the square.', requires: [ref(3, A, 'ate-long-time-no-see')], missableKind: 'event', caveats: ['Only Shotgunnova says you need “Long Time No See!” first. Watching them in this order covers it either way.'], sources: ATE },
    { slug: 'ate-artemicion', name: 'ATE: Artemicion', category: 'ate', ateTrigger: 'selectable', spot: 'Square', description: 'Also offered in the square. Steam’s guide says it unlocks an extra letter at the Steeple.', missableKind: 'event', sources: ATE },
    // ---- Hippaul racing
    ...HIPPAUL.map(
      ([level, reward]): EntryInput => ({
        slug: `hippaul-${level}`,
        name: `Hippaul racing — level ${level}`,
        category: 'minigame',
        spot: 'Main Street — Hippolady',
        description:
          level === 10
            ? 'Talk to Hippolady near the town entrance and agree to race. Beat Hippaul until he reaches level 10.'
            : `Keep winning until Hippaul reaches level ${level}.`,
        reward,
        ...(level > 10 ? { requires: [ref(3, A, `hippaul-${level - 10}`)] } : {}),
        missableKind: 'opportunity',
        priority: 'optional',
        rewardUniqueness: 'replaceable',
        sources: ['jegged', 'steam-guide'],
      }),
    ),
    {
      slug: 'hippaul-80',
      name: 'Hippaul racing — level 80 (Athlete Queen)',
      category: 'minigame',
      spot: 'Main Street — Hippolady',
      description: 'Beat Hippaul at level 80 for a key item you can’t get any other way.',
      reward: 'Athlete Queen (key item)',
      requires: [ref(3, A, 'hippaul-70')],
      missableKind: 'unique',
      caveats: ['The late races need very fast alternate presses. A controller with well-spaced buttons helps.'],
      sources: ['jegged', 'steam-guide'],
    },
    // ---- Square, docks and Steeple
    { slug: 'dock-phoenix-pinion', name: 'Phoenix Pinion', category: 'hidden-item', spot: 'Docks — left guard post', description: 'North of the square, search by the soldier’s stand on the left.', closesWithArea: 'alexandria-zidane', lastOpportunity: 'Before taking the gondola to the castle as Zidane' },
    { slug: 'dock-gil-3927', name: '3,927 Gil', category: 'hidden-item', spot: 'Docks — right guard post', description: 'Search by the stand on the right.', closesWithArea: 'alexandria-zidane', lastOpportunity: 'Before taking the gondola to the castle as Zidane' },
    {
      slug: 'stiltzkin-777',
      name: 'Stiltzkin’s deal (777 Gil)',
      category: 'sidequest',
      spot: 'Steeple — ground floor',
      description: 'Buy Stiltzkin’s bundle while you control Vivi. He leaves once the story moves to Zidane.',
      reward: 'Phoenix Pinion, Hi-Potion, Elixir',
      missableKind: 'unique',
      caveats: ['The fifth of eight deals. You must buy all of them for the final reward.'],
      sources: STORY,
    },
    {
      slug: 'kupo-letter',
      name: 'Mognet: deliver Kuppo’s letter to Kupo',
      category: 'mognet',
      spot: 'Steeple — Kupo',
      description: 'Hand over the letter you were given in Fossil Roo.',
      reward: 'Kupo Nut (only if you aren’t carrying one)',
      requires: [ref(2, 'fossil-roo', 'kuppo-letter')],
      missableKind: 'opportunity',
      caveats: ['If you still have Suzuna’s Kupo Nut from Disc 2, you won’t be given another. You can’t reach Moguta until you have a ship.'],
      sources: MOGNET,
    },
    {
      slug: 'kupo-vanity-letter',
      name: 'Mognet: read Kupo’s other letter',
      category: 'mognet',
      spot: 'Steeple — Kupo',
      description: 'Check Mognet a second time.',
      requires: [ref(3, A, 'ate-artemicion')],
      missableKind: 'opportunity',
      priority: 'optional',
      caveats: ['Steam’s guide says it only appears if you watched the “Artemicion” ATE.'],
      sources: ['steam-guide', 'gamefaqs-vinheim'],
    },
    {
      slug: 'bell-rope-cards',
      name: 'Hippaul’s treasures (Shiva and Ramuh Cards)',
      category: 'card',
      spot: 'Steeple — top of the ladder',
      description: 'Climb up and pull the bell rope again.',
      reward: 'Shiva Card, Ramuh Card',
      missability: 'unconfirmed',
      lastOpportunity: 'Take them during this visit',
      caveats: ['If you never pulled the rope on Disc 1, the Ironite, Goblin and Fang Cards drop now too.'],
    },
    { slug: 'three-jewels', name: 'Opal, Topaz and Amethyst', category: 'key-item', spot: 'Castle (story)', description: 'Given to Dagger during the scenes after the play. Each teaches her an Eidolon.', mandatory: true, missability: 'none', sources: ['jegged', 'gamefaqs-shotgunnova', 'gamefaqs-vinheim'] },
  ],
);
