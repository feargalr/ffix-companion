import { defineArea } from '../define';
import { steal } from './steal';

const FOR_THE_RECORD = ['The game ends after this, so it’s only for the record.'];

export default defineArea(
  {
    id: 'final-battle',
    disc: 4,
    order: 11,
    location: 'The Final Battle',
    visit: 'The End',
    chapter: 'The End',
    summary: 'The last stretch, with no more save points, then the ending.',
    party: 'Any four',
    partyIds: ['zidane'],
    partyOptionalIds: ['vivi', 'garnet', 'steiner', 'freya', 'quina', 'eiko', 'amarant'],
    spoilerLevel: 2,
    tips: [
      'Against Kuja, don’t cast Reflect on your own party, because it brings out a stronger attack. If he casts it on himself, remove it with Dispel.',
      'If you get the chance to open the menu, swap Master Thief and similar skills for status protection.',
      'Keep one healer ready at all times, and carry Remedies and Magic Tags for status effects.',
      'There’s nothing left to save your Elixirs for.',
    ],
  },
  { missability: 'none' },
  [
    steal('Trance Kuja', 'Ether', 'Common', { priority: 'optional', caveats: FOR_THE_RECORD }),
    steal('Trance Kuja', 'White Robe', 'Uncommon', { priority: 'optional', caveats: FOR_THE_RECORD }),
    steal('Trance Kuja', 'Rebirth Ring', 'Very rare', { priority: 'optional', caveats: FOR_THE_RECORD }),
    steal('last boss', 'Elixir', 'Every', { description: 'The only thing it carries.', priority: 'optional', spoilerLevel: 2, spoilerText: 'The last boss is Necron, who appears without warning after Kuja. You choose your party again in between. Grand Cross causes many status effects at once, so status protection matters most.', caveats: FOR_THE_RECORD }),
    { slug: 'finish-the-game', name: 'Watch the ending', category: 'optional-event', spot: 'The end', description: 'Win both fights and enjoy it.', mandatory: true, sources: ['jegged', 'steam-guide', 'gamefaqs-shotgunnova', 'gamefaqs-vinheim', 'gamefaqs-aiex'] },
    { slug: 'blackjack', name: 'Play Blackjack', category: 'minigame', spot: 'Main menu, after finishing the game', description: 'In newer versions it’s on the main menu once you’ve finished the game. Play a hand.', verification: 'single-source', caveats: ['Only the Steam guide describes the menu option, and it hasn’t been checked on Switch.', 'On the original PlayStation version you enter a button code on “The End” screen instead: R2, L1, R2, R2, Up, Cross, Right, Circle, Down, Triangle, L2, R1, R2, L1, Square, Square, Start.'], sources: ['steam-guide', 'gamefaqs-shotgunnova'] },
  ],
);
