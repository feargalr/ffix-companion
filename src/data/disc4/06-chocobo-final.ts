import { defineArea, ref } from '../define';
import type { EntryInput } from '../define';
import { BOSS } from './common';

const A = 'chocobo-final';
const LOG = (slug: string) => ref(3, 'chocographs-disc3', slug);
const AIR = (slug: string) => ref(3, 'chocographs-disc3-air', slug);
const FC = (slug: string) => ref(3, 'forgotten-continent', slug);
const BEACH = ['jegged', 'steam-guide', 'gamefaqs-shotgunnova'] as const;

const steal = (item: string, rate: string, extra: Partial<EntryInput> = {}): EntryInput => ({
  slug: `steal-ozma-${item.toLowerCase().replace(/ /g, '-')}`,
  name: `${item} (steal)`,
  category: 'steal',
  spot: 'Optional boss: Ozma',
  description: `${rate} steal.`,
  missability: 'permanent',
  missableKind: 'steal',
  lastOpportunity: BOSS,
  sources: ['jegged', 'gamefaqs-shotgunnova'],
  ...extra,
});

export default defineArea(
  {
    id: A,
    disc: 4,
    order: 6,
    location: 'Chocobo Quests',
    visit: 'The Last Treasures',
    chapter: 'Loose Ends',
    optional: true,
    summary: 'One more dive spot, a tour of the world’s beaches, and the hardest optional fight in the game.',
    party: 'Zidane for the Chocobo quests, any four for the fight',
    partyIds: ['zidane'],
    partyOptionalIds: ['vivi', 'garnet', 'steiner', 'freya', 'quina', 'eiko', 'amarant'],
    spoilerLevel: 1,
    tips: [
      'The beach quest only starts once every Chocograph treasure, mountain crack and dive spot is done. Two of the cracks are Chocobo’s Paradise and Mognet Central.',
      'Finish the friendly monsters before the optional fight. Physical attacks can’t reach the boss otherwise, and Shadow heals it.',
      'For that fight: Clear Headed and Antibody on everyone, Auto-Regen if you can, and gear that absorbs Shadow. Guides disagree on levels: Shotgunnova avoids multiples of 4 and 5, while Jegged wants one or two, to draw weaker attacks.',
      'Save first. The fight can go wrong in one turn, even with a strong party.',
    ],
  },
  { missability: 'none', sources: [...BEACH] },
  [
    { slug: 'dive-shimmering-island', name: 'Dive spot: the vanished island (Ultima Weapon)', category: 'sidequest', spot: 'Sea where the Shimmering Island used to be', description: 'No bubbles mark this one. Aim for the middle of the empty water near Esto Gaza and try a Dead Pepper.', reward: '10 Aquamarine, Ultima Weapon, Maximillian, Invincible Card', requirements: ['Dead Peppers'], requires: [LOG('green-plains-treasure')], priority: 'important', rewardUniqueness: 'unique', caveats: ['Ultima Weapon is Zidane’s strongest weapon. With Soul Blade it puts several bosses to sleep, which gives you time to steal.', 'Bring a few spare peppers in case you miss.'], sources: ['jegged', 'steam-guide', 'gamefaqs-shotgunnova', 'gamefaqs-vinheim'] },
    {
      slug: 'fat-chocobo-card',
      name: 'Fat Chocobo Card',
      category: 'card',
      spot: 'Chocobo’s Paradise',
      description: 'Talk to Fat Chocobo once every Chocobo treasure is found.',
      reward: 'Fat Chocobo Card',
      requirements: ['All 24 Chocograph treasures', 'All five dive spots', 'All five mountain cracks'],
      requires: [
        AIR('chocobos-paradise'),
        ref(4, 'mognet-central', 'crack-mognet-central'),
        LOG('crack-lost-continent'),
        FC('crack-dragons-hair'),
        FC('crack-genji-helmet'),
        LOG('dive-north'),
        LOG('dive-outer-continent'),
        LOG('dive-forgotten-continent'),
        LOG('dive-quans-dwelling'),
        ref(4, A, 'dive-shimmering-island'),
      ],
      rewardUniqueness: 'unique',
      sources: ['jegged', 'gamefaqs-shotgunnova'],
    },
    {
      slug: 'beaches-21',
      name: 'Visit all 21 beaches',
      category: 'sidequest',
      spot: 'Coasts all over the world',
      description: 'Go back in and play Fat Chocobo at cards to start this. Then stand on each beach on foot and press the button you use to cancel. A chime means it counted.',
      reward: 'Restore HP and MP on any beach',
      requires: [ref(4, A, 'fat-chocobo-card')],
      caveats: [
        'Mist Continent (7): Makiki, Metalark, Nomarania, Tuhanda, Eesistern, Togull, Derek.',
        'Outer Continent (6): Banyano, Kognish, Gegalrish, Falstead, Shengalasta, Dyshnose.',
        'Lost Continent (2): Quelmiera and Ryuki, side by side on the north coast.',
        'Islands (6): Lanshake (south of Chocobo’s Forest), Commure (Mognet Central), Everlang and Lanar (west of the Forgotten Continent), the Salvage Archipelago, and Palmnell (Chocobo’s Lagoon).',
      ],
    },
    // ---- Optional boss
    { slug: 'ozma', name: 'Defeat Ozma', category: 'optional-event', spot: 'Chocobo’s Air Garden — cave on the furthest island', description: 'Fly up to the garden and search the cave at the far end.', reward: 'Dark Matter, a Pumice item, Ozma Card, Strategy Guide (key item)', requires: [AIR('find-air-garden')], priority: 'important', rewardUniqueness: 'unique', caveats: ['Open since the Air Garden on Disc 3, and it stays open.', 'You can fight without finishing the friendly monsters, but it’s far harder.', 'Guides disagree on one drop: a Pumice (Steam, Shotgunnova) or a Pumice Piece (Jegged).'], sources: ['jegged', 'steam-guide', 'gamefaqs-shotgunnova'] },
    steal('Elixir', 'Common'),
    steal('Robe of Lords', 'Uncommon', { priority: 'important' }),
    steal('Dark Matter', 'Rare'),
    steal('Pumice Piece', 'Very rare', { caveats: ['Two pieces make a Pumice, which teaches Dagger her last Eidolon.'] }),
  ],
);
