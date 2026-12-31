import { defineArea, ref } from '../define';
import { NERO } from './common';

const A = 'lindblum-final';

export default defineArea(
  {
    id: A,
    disc: 4,
    order: 7,
    location: 'Lindblum',
    visit: 'Theatre District',
    chapter: 'Loose Ends',
    optional: true,
    summary: 'A family is missing outside the Tantalus hideout. Come here before the last dungeon, and keep coming back while you play through it.',
    party: 'Any four',
    partyIds: ['zidane', 'vivi', 'garnet', 'steiner', 'freya', 'quina', 'eiko', 'amarant'],
    spoilerLevel: 2,
    departure: {
      trigger: 'Entering the last dungeon',
      consequence: 'You can leave the dungeon and come back here, but the quest counts story scenes as you pass them. It’s easiest if you start now.',
    },
    tips: [
      'You need nine visits, with at least one new story scene or boss between them. Two scenes before one visit still count once.',
      'There are eighteen of these moments and you only need nine, so missing a few is fine.',
      'Simplest plan: visit now, then after each of the next eight. You’ll finish by the second save orb in the dungeon.',
      'Nova Crystallis says a visit after the ninth starts the quest again, but there aren’t enough scenes to finish it twice.',
    ],
  },
  { missability: 'conditional', missableKind: 'opportunity', sources: NERO },
  [
    { slug: 'nero-start', name: 'Nero family: first visit', category: 'sidequest', spot: 'Theatre District — outside the hideout', description: 'Walk up to the Tantalus hideout for the first scene.', priority: 'important', lastOpportunity: 'Best before you enter the last dungeon', caveats: ['A late start can still work, because there are more scenes than you need.'] },
    {
      slug: 'nero-finish',
      name: 'Nero family: ninth visit (Protect Ring)',
      category: 'sidequest',
      spot: 'Tantalus hideout',
      description: 'After the ninth scene, open the new chest inside the hideout.',
      reward: 'Protect Ring',
      requires: [ref(4, A, 'nero-start')],
      closesWithArea: 'memoria-gate',
      priority: 'important',
      rewardUniqueness: 'limited',
      lastOpportunity: 'Safest by the second save orb in the last dungeon',
      spoilerLevel: 2,
      spoilerText:
        'The moments, in order: start of Disc 4; Nova Dragon; Maliris; Alexander in the window; Zidane’s doubts in the rain; Dagger’s memory of the boat; the great eye; Tiamat; the planets colliding; Quina underwater; the talk about memories; Kraken; Gaia’s birth; reaching Lich’s room; Lich; Garland on the Crystal; entering the Crystal World; Deathguise.',
      caveats: [
        'Jegged’s walkthrough calls the second save orb the last chance, but its own quest page lists nine later scenes. Treat the orb as the safe deadline.',
        'These lists probably all come from one official guide, so they may share mistakes.',
      ],
    },
  ],
);
