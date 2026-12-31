import { defineArea, ref } from '../define';
import { PISCES } from './01-black-mage-village-final';

const A = 'treno-final';
const COINS = ['jegged', 'steam-guide', 'gamefaqs-shotgunnova', 'gamefaqs-vinheim'] as const;
const SWORD = ['jegged', 'gamefaqs-shotgunnova', 'gamefaqs-vinheim'] as const;

export default defineArea(
  {
    id: A,
    disc: 4,
    order: 3,
    location: 'Treno & Daguerreo',
    visit: 'Last Collections',
    chapter: 'Loose Ends',
    optional: true,
    summary: 'Finish the Stellazzio collection, win the last weapon-shop fight, and track down one very expensive auction lot.',
    party: 'Any four',
    partyIds: ['zidane', 'vivi', 'garnet', 'steiner', 'freya', 'quina', 'eiko', 'amarant'],
    spoilerLevel: 1,
    tips: [
      'Missing a coin? Every one can still be collected. Check the earlier lists for the ones you haven’t ticked.',
      'If Treasure Hunter Rank S isn’t yours yet, try the four-armed man in Daguerreo again after your side quests.',
    ],
  },
  { missability: 'none', sources: [...COINS] },
  [
    // ---- Stellazzio
    { slug: 'stella-coins-12', name: 'Hand Stella all twelve coins', category: 'sidequest', spot: 'Treno — Queen Stella’s house', description: 'Aquarius and Pisces complete the twelve. Talk to her again afterwards: she returns them all and mentions a thirteenth.', reward: '12th: Robe of Lords', requires: [ref(3, 'ipsens-castle', 'aquarius-stellazzio'), PISCES], priority: 'important', rewardUniqueness: 'limited' },
    { slug: 'ophiuchus-stellazzio', name: 'The last Stellazzio coin', category: 'key-item', spot: 'Quan’s Dwelling — bottom, by the spring', description: 'Search the same place where you found Scorpio.', reward: 'Ophiuchus', requires: [ref(4, A, 'stella-coins-12')], priority: 'important', rewardUniqueness: 'unique' },
    { slug: 'hammer', name: 'Hand Stella the last coin (Hammer)', category: 'sidequest', spot: 'Treno — Queen Stella’s house', description: 'The end of the coin quest.', reward: 'Hammer', requires: [ref(4, A, 'ophiuchus-stellazzio')], priority: 'important', rewardUniqueness: 'unique', spoilerLevel: 1, spoilerText: 'A hidden shop can turn it into armour, but Shotgunnova says keeping it adds a short scene to the ending.' },
    // ---- Weapon Shop
    { slug: 'behemoth', name: 'Weapon Shop monster: Behemoth', category: 'minigame', spot: 'Treno — Weapon Shop (Knight’s House)', description: 'Zidane’s Soul Blade with a Sargatanas petrifies it. Otherwise cast Silence, because it answers attacks with Meteor.', reward: 'Circlet', sources: [...SWORD] },
    // ---- Excalibur
    { slug: 'magical-fingertip', name: 'Win the Magical Fingertip at auction', category: 'key-item', spot: 'Treno — Auction House', description: 'It appears once you’ve bought and resold the Rat Tail, Une’s Mirror, Doga’s Artifact and Griffin’s Heart. Expect to pay 40,000 to 60,000 Gil.', requirements: ['All four auction curios resold'], requires: [ref(3, 'treno-arrival', 'rat-tail')], caveats: ['The Rat Tail and Griffin’s Heart go to the Adventurer and the Mirror to the Nobleman, both outside the Synthesis Shop. The Artifact goes to the Scholar inside.', 'It never appears before Disc 4. Steam’s guide says you must also have spoken to the old man in Daguerreo first.'], sources: [...SWORD] },
    { slug: 'excalibur', name: 'Excalibur (Steiner)', category: 'sidequest', spot: 'Daguerreo — top floor, near the inn', description: 'Give the Magical Fingertip to the old man. The sword teaches Climhazzard.', reward: 'Excalibur', requires: [ref(4, A, 'magical-fingertip')], priority: 'important', rewardUniqueness: 'unique', caveats: ['Ragnarok is stronger, so this is mainly for the skill.'], sources: [...SWORD, 'steam-guide'] },
    // ---- Shops
    { slug: 'ultima-sword', name: 'Buy an Ultima Sword (Steiner: Stock Break)', category: 'equipment', spot: 'Daguerreo — Weapon Shop', description: 'Costs 14,000 Gil. New on this disc.', reward: 'Ultima Sword', caveats: ['A later boss has one as an uncommon steal.'], sources: ['gamefaqs-shotgunnova', 'gamefaqs-vinheim'], verification: 'single-source' },
    { slug: 'auction-ribbon', name: 'Buy a Ribbon at auction', category: 'equipment', spot: 'Treno — Auction House', description: 'A new lot near the end of the game. Leave and come back if it isn’t on offer.', reward: 'Ribbon', sources: ['jegged', 'gamefaqs-shotgunnova'] },
  ],
);
