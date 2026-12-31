import { defineArea } from '../define';
import { STEAL } from './common';

const A = 'alexandria-attack';
const ALTAR = 'Before climbing to the altar as Zidane';

export default defineArea(
  {
    id: A,
    disc: 3,
    order: 6,
    location: 'Alexandria',
    visit: 'Under Attack',
    chapter: 'Alexandria’s Fate',
    summary:
      'A run of story sections with changing characters. There is a one-try quiz about the Knights of Pluto, free armour to keep, and a last chance at the library’s hidden boss.',
    party: 'Dagger; Steiner and Beatrix; then Zidane, Vivi, Freya and Amarant',
    partyIds: ['garnet', 'steiner', 'zidane', 'vivi', 'freya', 'amarant'],
    spoilerLevel: 2,
    departure: {
      trigger: 'Following the stairs up to the altar as Zidane',
      consequence: 'You leave Alexandria. Tantarian can’t be fought again and the castle interior closes.',
    },
    tips: [
      'If you explored as Steiner on Disc 1, the knights told you what they’re good at. The answers are in the entry below.',
      'Mistodons are undead: Life or a Phoenix Down finishes them at once.',
      'Mosh is in the guardhouse on the right of the upper floor. Save there before looking for the boss.',
    ],
  },
  { missability: 'permanent', missableKind: 'opportunity', lastOpportunity: ALTAR, sources: STEAL },
  [
    {
      slug: 'knights-assignments',
      name: 'Give all four orders to the right knights',
      category: 'optional-event',
      spot: 'Castle — Dagger’s orders',
      description:
        'Gather information: Blutzen and Kohel. Protect the townspeople: Weimar and Haagen. Request help from Lindblum: Breireicht and Laudo. Ready the cannons: Dojebon and Mullenkedheim.',
      reward: 'Angel Earrings for a perfect answer; lesser items otherwise',
      lastOpportunity: 'While giving the orders (one try)',
      rewardUniqueness: 'replaceable',
      caveats: ['Guides differ on the consolation prizes. Jegged lists Hi-Potion, Ether and Elixir for none, one and two right; Vinheim and Shotgunnova say a poor result can earn nothing.'],
      sources: [...STEAL, 'gamefaqs-aiex'],
    },
    {
      slug: 'beatrix-gear',
      name: 'Keep Beatrix’s armour',
      category: 'equipment',
      spot: 'Alexandria Square (Steiner and Beatrix)',
      description: 'She only visits. Swap her Cross Helm, Thunder Gloves, Plate Mail and Yellow Scarf for spare pieces before the fighting ends. Her sword can’t be removed.',
      reward: 'Cross Helm, Thunder Gloves, Plate Mail, Yellow Scarf',
      lastOpportunity: 'Before the last street battles (you can’t open the menu between them)',
      rewardUniqueness: 'replaceable',
      priority: 'optional',
      sources: ['jegged', 'gamefaqs-aiex'],
    },
    {
      slug: 'tantarian',
      name: 'Optional boss: Tantarian',
      category: 'optional-event',
      spot: 'Castle library — bottom-left bookshelf',
      description: 'If you didn’t beat it on Disc 2, this is your last chance. Hit the book until the monster shows itself, then use only magic: physical hits close it again. Bio works well.',
      reward: 'Running Shoes (teach Auto-Haste)',
      priority: 'important',
      rewardUniqueness: 'limited',
      caveats: ['Put everyone in the back row and equip Antibody. It casts Doom late in the fight, so keep Phoenix Downs ready.', 'Skip this if you already won on Disc 2.'],
      sources: [...STEAL, 'gamefaqs-aiex', 'steam-guide'],
    },
    { slug: 'steal-tantarian-ether', name: 'Ether (steal)', category: 'steal', spot: 'Tantarian', description: 'Common steal.', missableKind: 'steal' },
    { slug: 'steal-tantarian-elixir', name: 'Elixir (steal)', category: 'steal', spot: 'Tantarian', description: 'Uncommon steal.', missableKind: 'steal' },
    { slug: 'steal-tantarian-silver-fork', name: 'Silver Fork (steal)', category: 'steal', spot: 'Tantarian', description: 'Rare steal, for Quina.', missableKind: 'steal' },
    { slug: 'steal-tantarian-demons-mail', name: 'Demon’s Mail (steal)', category: 'steal', spot: 'Tantarian', description: 'Very rare steal. Not worth a long wait: a Chocograph and a Mount Gulug chest each hold one.', missableKind: 'steal' },
  ],
);
