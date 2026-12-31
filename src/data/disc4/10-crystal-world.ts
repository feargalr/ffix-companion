import { defineArea } from '../define';
import { LAST_DUNGEON } from './common';
import { steal } from './steal';

export default defineArea(
  {
    id: 'crystal-world',
    disc: 4,
    order: 10,
    location: 'Crystal World',
    hiddenLocation: LAST_DUNGEON,
    visit: 'The Last Save Point',
    chapter: LAST_DUNGEON,
    summary: 'A short path, one save orb and one boss. It’s your last chance to turn back and finish anything else.',
    party: 'Any four. Bring Zidane to steal',
    partyIds: ['zidane'],
    partyOptionalIds: ['vivi', 'garnet', 'steiner', 'freya', 'quina', 'eiko', 'amarant'],
    spoilerLevel: 2,
    departure: {
      trigger: 'Walking on after the boss',
      consequence: 'The final battle starts. Loading this save afterwards brings everything back, so nothing except the boss’s steals is lost for good.',
    },
    tips: [
      'The orb can also send you to the start of the dungeon. It’s one-way, so you’d have to walk back here.',
      'If you still want the Lindblum hideout quest, most lists count scenes up to the boss just ahead. You would have to walk back here after each visit.',
      'The boss often opens with a powerful attack on everyone. Go in at full HP, with wind protection and no levels that divide by 5.',
      'Weaker copies of the earlier bosses appear as ordinary enemies. Soul Blade with a Sargatanas still works on them.',
      'After the boss, go back and save before you walk on.',
      'For what follows, equip as much status protection as you can, plus Ribbons or Protect Rings.',
    ],
  },
  { missability: 'none' },
  [
    steal('Deathguise', 'Elixir', 'Common'),
    steal('Deathguise', 'Black Belt', 'Uncommon'),
    steal('Deathguise', 'Duel Claws', 'Very rare', { priority: 'important', caveats: ['Black Mage Village can synthesise them for 16,000 Gil.'] }),
  ],
);
