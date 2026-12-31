import { defineArea } from '../define';

export default defineArea(
  {
    id: 'alexandria-ruins',
    disc: 3,
    order: 9,
    location: 'Alexandria',
    visit: 'After the Attack',
    chapter: 'Setting Sail',
    optional: true,
    summary: 'You can walk around the damaged town again. There is a fresh set of hidden pickups on both sides of the water, and one card.',
    party: 'Zidane',
    partyIds: ['zidane'],
    spoilerLevel: 2,
    tips: [
      'Dock at the harbour north-east of the town and ride the platform up to the castle side.',
      'The Synthesist still works, from the alley by the mini-theatre.',
      'If you missed the Leo coin in the west tower, it’s still there.',
      'Nothing here is urgent. You can come back on Disc 4.',
    ],
  },
  { missability: 'none', sources: ['jegged', 'steam-guide', 'gamefaqs-shotgunnova'] },
  [
    { slug: 'castle-opal', name: 'Opal', category: 'hidden-item', spot: 'Castle landing — left side', description: 'By the gondola, on the left.' },
    { slug: 'castle-peridot', name: 'Peridot', category: 'hidden-item', spot: 'Castle courtyard — behind the fountain', description: 'Search behind the fountain.' },
    { slug: 'castle-sapphire', name: 'Sapphire', category: 'hidden-item', spot: 'Castle courtyard — blocked main doors', description: 'Near the rubble in front of the doors.' },
    { slug: 'dock-gil-4832', name: '4,832 Gil', category: 'hidden-item', spot: 'Town docks', description: 'On the ground by one of the broken guard posts.' },
    { slug: 'dock-topaz', name: 'Topaz', category: 'hidden-item', spot: 'Town docks', description: 'By the other guard post.' },
    { slug: 'gil-365', name: '365 Gil', category: 'hidden-item', spot: 'Square — Weapon Shop doorway', description: 'On the doorstep.' },
    { slug: 'remedy', name: 'Remedy', category: 'hidden-item', spot: 'Square — bottom right', description: 'Near the gate at the south end.' },
    { slug: 'amethyst', name: 'Amethyst', category: 'hidden-item', spot: 'Square — bottom left', description: 'The other side of the same gate.' },
    { slug: 'alexandria-card', name: 'Alexandria Card', category: 'card', spot: 'Square — running girl', description: 'Talk to the girl running around the square.' },
    { slug: 'ether', name: 'Ether', category: 'hidden-item', spot: 'Main Street — screen below the square', description: 'On the left, by a blocked doorway.' },
    { slug: 'main-street-sapphire', name: 'Sapphire', category: 'hidden-item', spot: 'Main Street — furthest screen', description: 'One more screen south, on the left.' },
    { slug: 'tent', name: 'Tent', category: 'hidden-item', spot: 'Alley — outside the Steeple', description: 'On the right of the Steeple entrance.' },
  ],
);
