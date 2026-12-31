import { defineArea, ref } from '../define';
import { MOGNET, PICKUP } from './common';

const A = 'desert-palace';
const LEAVE = 'Before lighting the last candle and facing the boss';
const ALL = [...PICKUP, 'gamefaqs-aiex' as const];

export default defineArea(
  {
    id: A,
    disc: 3,
    order: 14,
    location: 'Desert Palace',
    visit: 'Main Visit',
    chapter: 'Two Parties',
    summary: 'The group left behind has to get out. Lighting candles opens the way, and collecting six bloodstones along it makes the boss much weaker.',
    party: 'Cid, then the four you left behind',
    partyIds: [],
    partyOptionalIds: ['vivi', 'garnet', 'steiner', 'freya', 'quina', 'eiko', 'amarant'],
    spoilerLevel: 2,
    departure: {
      trigger: 'Beating the boss and using the teleporter, then leaving through the hangar',
      consequence: 'Control returns to Zidane. Pick up the card in the study before you go out through the hangar.',
    },
    tips: [
      'As Cid, move only while the creature looks away, and stop as soon as it turns. Failing a few times makes it easier.',
      'On the scales, use the clay, stone and iron weights.',
      'LV5 Death works on almost everything here.',
      'The boss only uses magic, so Reflect or the Carbuncle summon turns its attacks back on it.',
      'Take any special equipment off Eiko after the boss. She’s away for a while.',
    ],
  },
  { missability: 'permanent', missableKind: 'pickup', lastOpportunity: LEAVE, verification: 'conflicting', caveats: ['It isn’t clear whether you can come back. Shotgunnova and Vinheim say the palace stays open until the end of Disc 3, but Steam’s guide lists the shop as a last chance. Take everything on this visit to be safe.'], sources: ALL },
  [
    { slug: 'hourglass-key', name: 'Hourglass Key (key item)', category: 'key-item', spot: 'As Cid — beside the caged creature', description: 'Sneak past to reach it. You have six minutes.', mandatory: true, missability: 'none', sources: ['gamefaqs-vinheim', 'gamefaqs-aiex'] },
    { slug: 'mojito-letter', name: 'Mognet: take Mojito’s letter to Mogsam', category: 'mognet', spot: 'Room right of the cells — Mojito', description: 'Choose Mognet and accept the letter.', missability: 'permanent', missableKind: 'opportunity', lastOpportunity: LEAVE, sources: MOGNET },
    {
      slug: 'last-shop-stock',
      name: 'Check Mojito’s last-chance stock',
      category: 'equipment',
      spot: 'Room right of the cells — Mojito’s Mogshop',
      description: 'Buy a Trident for Freya, Mythril Claws for Amarant, a Fairy Flute for Eiko and Green Berets if anyone still needs their abilities.',
      missability: 'permanent',
      missableKind: 'opportunity',
      priority: 'optional',
      lastOpportunity: LEAVE,
      caveats: ['Steam’s guide lists these four as unavailable afterwards.'],
      verification: 'single-source',
      sources: ['steam-guide'],
    },
    { slug: 'promist-ring', name: 'Promist Ring (bloodstone)', category: 'treasure', spot: 'First hall', description: 'Light the candle on the left, then check the stone that glows on the right.' },
    { slug: 'fairy-earrings', name: 'Fairy Earrings', category: 'treasure', spot: 'Statue hall — lower right', description: 'Run past both statues to raise a stairway of light, light the candle on the balcony above, then come back for the chest.' },
    { slug: 'anklet', name: 'Anklet (bloodstone)', category: 'treasure', spot: 'Fire Chamber', description: 'Light the three braziers on the west side, cross over, light only the lower-left one, then the two in the middle. Finish the east side and the lone one below.' },
    { slug: 'shield-armor', name: 'Shield Armor (bloodstone)', category: 'treasure', spot: 'Corridor after the Fire Chamber', description: 'Light the one dark candle at the far end.' },
    { slug: 'n-kai-armlet', name: 'N-Kai Armlet (bloodstone)', category: 'treasure', spot: 'Library — behind the top shelf', description: 'Light the left candle, climb the stairs that appear, and light the one at the top to lift the shelf. It teaches Vivi Water.' },
    { slug: 'mogsam-letter', name: 'Mognet: deliver Mojito’s letter to Mogsam', category: 'mognet', spot: 'Beyond the Library’s west wall — Mogsam', description: 'Light the middle and lower Library candles and those behind them. The west wall then lets you through.', requires: [ref(3, A, 'mojito-letter')], missability: 'permanent', missableKind: 'opportunity', lastOpportunity: LEAVE, sources: MOGNET },
    { slug: 'black-hood', name: 'Black Hood (bloodstone)', category: 'treasure', spot: 'Shadow Chamber — gargoyle side', description: 'Light both candles in front of the statue. It teaches Vivi Death.' },
    { slug: 'venetia-shield', name: 'Venetia Shield (bloodstone)', category: 'treasure', spot: 'Shadow Chamber — winged statue side', description: 'Put out the gargoyle’s left candle, follow the balcony round, and light the candles there.' },
    {
      slug: 'namingway-card',
      name: 'Namingway Card',
      category: 'card',
      spot: 'Study — table on the left',
      description: 'Once Zidane’s party is chosen again, check the table before you leave the room.',
      reward: 'Namingway Card (lets you rename a character later)',
      missability: 'permanent',
      missableKind: 'unique',
      rewardUniqueness: 'limited',
      lastOpportunity: 'Before leaving the palace through the hangar',
      caveats: ['If you won one from Mario in Treno, this is your second.'],
      sources: ALL,
    },
  ],
);
