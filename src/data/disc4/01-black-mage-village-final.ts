import { defineArea, ref } from '../define';
import { PICKUP } from './common';

const A = 'black-mage-village-final';

export default defineArea(
  {
    id: A,
    disc: 4,
    order: 1,
    location: 'Black Mage Village',
    visit: 'Your New Ship',
    chapter: 'Loose Ends',
    summary: 'The village shops have their best stock yet, and one of the last Stellazzio coins is on board your new ship.',
    party: 'Any four',
    partyIds: ['zidane', 'vivi', 'garnet', 'steiner', 'freya', 'quina', 'eiko', 'amarant'],
    spoilerLevel: 1,
    tips: [
      'The new ship lands on any open ground, but not on forests, mountains or water.',
      'You can change your party on the ship.',
      'The next story step is the floating light above the Iifa Tree. Going in doesn’t close anything, and you can leave again.',
      'Nothing in areas 2 to 7 closes except the quest in Lindblum, so do them in any order.',
      'You can steal a Masamune, Grand Armor and Grand Helm later, but the odds are poor. Synthesise them here if you want to be sure. The Masamune uses up a Zorlin Shape, which shops no longer sell.',
    ],
  },
  { missability: 'none', sources: PICKUP },
  [
    { slug: 'pisces-stellazzio', name: 'Pisces (Stellazzio coin)', category: 'key-item', spot: 'Your ship — room behind the bridge', description: 'Board the ship from the world map and leave the bridge. The chest is on your left.', rewardUniqueness: 'unique', priority: 'important' },
    { slug: 'bracer', name: 'Synthesise a Bracer (Amarant: Power Throw)', category: 'equipment', spot: 'Synthesis Shop', description: 'Combine Battle Boots and a Venetia Shield for 24,000 Gil. Nothing else teaches this skill.', reward: 'Bracer', caveats: ['No Disc 4 shop list includes the Venetia Shield. If you didn’t keep one, try Kumool’s shop in Ipsen’s Castle, which sold it on Disc 3. Nobody confirms it still does.'], sources: ['gamefaqs-shotgunnova', 'gamefaqs-vinheim', 'gamefaqs-aiex'] },
    { slug: 'duel-claws', name: 'Synthesise Duel Claws (Amarant)', category: 'equipment', spot: 'Synthesis Shop', description: 'Combine Dragon’s Claws and Tiger Fangs for 16,000 Gil.', reward: 'Duel Claws', caveats: ['Shops no longer sell Tiger Fangs, so you need a pair from Disc 3.', 'A later boss carries Duel Claws, but only as a very rare steal.'], sources: ['gamefaqs-shotgunnova', 'gamefaqs-aiex'] },
    { slug: 'thief-hat', name: 'Buy a Thief Hat (Zidane: Mug)', category: 'equipment', spot: 'Weapon Shop', description: 'Costs 7,100 Gil. Mug makes his steals deal damage as well.', reward: 'Thief Hat', caveats: ['The Survival Vest and Chimera Armlet teach Mug too.'], sources: ['gamefaqs-shotgunnova', 'gamefaqs-vinheim', 'gamefaqs-aiex'] },
    { slug: 'sirens-flute', name: 'Buy a Siren’s Flute (Eiko: Full-Life)', category: 'equipment', spot: 'Weapon Shop', description: 'Costs 7,000 Gil.', reward: 'Siren’s Flute', caveats: ['The Light Robe teaches Full-Life too.', 'A later boss has one as an uncommon steal.'], sources: ['gamefaqs-shotgunnova', 'gamefaqs-vinheim', 'gamefaqs-aiex'] },
  ],
);
export const PISCES = ref(4, A, 'pisces-stellazzio');
