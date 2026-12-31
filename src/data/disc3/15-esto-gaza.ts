import { defineArea, ref } from '../define';
import { BEFORE_TERRA, END_OF_DISC, MOGNET, PICKUP } from './common';

const A = 'esto-gaza';

export default defineArea(
  {
    id: A,
    disc: 3,
    order: 15,
    location: 'Esto Gaza',
    visit: 'Second Visit',
    chapter: 'The Volcano',
    summary: 'The shop has been restocked with some of the best equipment so far, including pieces that teach abilities nothing else does. A friendly monster lives in the snow outside.',
    party: 'Zidane and three of your choice (not Eiko)',
    partyIds: ['zidane'],
    partyOptionalIds: ['vivi', 'garnet', 'steiner', 'freya', 'quina', 'amarant'],
    spoilerLevel: 2,
    departure: {
      trigger: 'Following the path out of the back into Mount Gulug',
      consequence: 'You can come back by airship, but the town closes for good at the end of Disc 3.',
    },
    tips: [
      'Buy an Octagon Rod for Vivi. It teaches all three of his strongest elemental spells and absorbs wind, which helps next.',
      'Stock up on Vaccines.',
      'With Eiko away, bring Quina for White Wind.',
      'You have the ship again here, so another Kupo Nut delivery is possible.',
    ],
  },
  { missability: 'permanent', missableKind: 'opportunity', closesWithArea: END_OF_DISC, lastOpportunity: BEFORE_TERRA, sources: PICKUP },
  [
    {
      slug: 'friendly-feather-circle',
      name: 'Friendly Monster: Feather Circle',
      category: 'sidequest',
      spot: 'Mitmakis Ice Field — by the Chocobo tracks',
      description: 'Give it the Moonstone from the Jabberwock.',
      reward: 'Lapis Lazuli + 30 AP',
      requirements: ['1 Moonstone'],
      requires: [ref(3, 'forgotten-continent', 'friendly-jabberwock')],
      missability: 'none',
      priority: 'important',
      sources: ['jegged', 'gamefaqs-vinheim'],
    },
    { slug: 'octagon-rod', name: 'Buy an Octagon Rod (Vivi: Firaga, Blizzaga, Thundaga)', category: 'equipment', spot: 'Shop', description: 'Vivi’s most useful purchase on this disc.', reward: 'Octagon Rod', rewardUniqueness: 'limited', caveats: ['Daguerreo sells it too. Shotgunnova lists it among the weapons you can’t buy after Disc 3.'], sources: ['jegged', 'gamefaqs-vinheim', 'gamefaqs-shotgunnova', 'steam-guide'] },
    {
      slug: 'last-chance-weapons',
      name: 'Buy the last-chance equipment',
      category: 'equipment',
      spot: 'Shop',
      description: 'Diamond Sword (Steiner: Power Break), Flame Saber (Steiner: Magic Break), Heavy Lance (Freya: Six Dragons) and a Black Hood (Vivi: Death). No shop sells them after this disc.',
      reward: 'Diamond Sword, Flame Saber, Heavy Lance, Black Hood',
      priority: 'critical',
      rewardUniqueness: 'limited',
      caveats: ['You may already have a Diamond Sword from Oeilvert and a Black Hood from the Desert Palace.', 'Steam’s guide also puts the Scissor Fangs, Silver Fork, Diamond Gloves, Gold Armor and Judo Uniform on its last-chance list here.'],
      sources: ['steam-guide', 'gamefaqs-shotgunnova'],
    },
    { slug: 'mogrika-favor', name: 'Mognet: read Artemicion’s letter at Mogrika', category: 'mognet', spot: 'Upper path — Mogrika', description: 'Up the stairs from the entrance hall.', priority: 'optional', sources: ['steam-guide', 'jegged'] },
    { slug: 'mogrika-letter', name: 'Mognet: take Mogrika’s letter to Moolan', category: 'mognet', spot: 'Upper path — Mogrika', description: 'Check Mognet a second time.', sources: [...MOGNET, 'jegged'] },
  ],
);
