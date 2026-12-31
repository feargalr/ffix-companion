import { defineArea, ref } from '../define';
import { ATE } from './common';

const A = 'treno-tournament';
const FINAL = 'Before you finish the tournament';

export default defineArea(
  {
    id: A,
    disc: 3,
    order: 5,
    location: 'Treno',
    visit: 'Card Tournament',
    chapter: 'The Card Tournament',
    summary:
      'Three card matches with four ATEs between them. One ATE disappears the moment you change screens, and losing it costs you another in Lindblum.',
    party: 'Zidane',
    partyIds: ['zidane'],
    spoilerLevel: 1,
    departure: {
      trigger: 'Finishing the third match',
      consequence: 'You are taken out of Treno straight away. The tournament, its prize, its ATEs and the errand in Dali are all over.',
    },
    ateGuide: [
      { kind: 'select', text: 'Win match one, step outside: “Good Old Days”. Have Freya answer “Of course I’m interested”.' },
      { kind: 'select', text: '“Lessons of Life” follows. If Vivi went home, watch “Home Sweet Home” now too.' },
      { kind: 'select', text: 'Win match two, step outside and stay exactly where you are: “Hallucination”.' },
      { kind: 'select', text: 'Then move on a screen: “Premonition”.' },
    ],
    tips: [
      'You can save between matches. Keep a separate save from before the tournament in case an ATE slips by.',
      'Only the final has a prize that matters, and you get one attempt. Reload if you lose.',
      'Losing the first two matches does no harm; just try again.',
    ],
  },
  { missability: 'permanent', missableKind: 'event', lastOpportunity: FINAL, sources: ATE },
  [
    { slug: 'ate-good-old-days', name: 'ATE: Good Old Days', category: 'ate', ateTrigger: 'selectable', spot: 'Outside the Card Stadium', description: 'Offered after your first win. Choose “Of course I’m interested” when Freya is asked.', lastOpportunity: 'After your first match and before your second' },
    {
      slug: 'ate-lessons-of-life',
      name: 'ATE: Lessons of Life',
      category: 'ate',
      ateTrigger: 'selectable',
      spot: 'Outside the Card Stadium and nearby',
      description: 'Only appears if Freya showed interest in the previous ATE.',
      requires: [ref(3, A, 'ate-good-old-days')],
      missability: 'conditional',
      missableKind: 'event',
      lastOpportunity: 'After your first match and before your second',
    },
    {
      slug: 'ate-hallucination',
      name: 'ATE: Hallucination',
      category: 'ate',
      ateTrigger: 'selectable',
      spot: 'Outside the Card Stadium',
      description: 'Offered after your second win. Watch it before you move to another screen or go back inside.',
      priority: 'critical',
      lastOpportunity: 'Before leaving the screen outside the stadium after your second win',
      caveats: ['Jegged says it vanishes for good if you change screens. An ATE in Lindblum also depends on it.'],
    },
    { slug: 'ate-premonition', name: 'ATE: Premonition', category: 'ate', ateTrigger: 'selectable', spot: 'Next screen (Bishop’s or Knight’s House)', description: 'Also after your second win. Leave it until you’ve seen “Hallucination”.' },
    {
      slug: 'namingway-card',
      name: 'Namingway Card (second match)',
      category: 'card',
      spot: 'Card Stadium — second opponent',
      description: 'If you watched “Hippo’s Prize”, your second opponent is Mario, who has this card. Beat him and take it.',
      reward: 'Namingway Card (lets you rename a character later)',
      requires: [ref(3, 'treno-arrival', 'ate-hippos-prize')],
      missability: 'conditional',
      missableKind: 'opportunity',
      priority: 'optional',
      rewardUniqueness: 'limited',
      lastOpportunity: 'During your second match',
      caveats: ['The Desert Palace has another one that doesn’t depend on this choice.'],
      sources: ['steam-ate-guide', 'gamefaqs-shotgunnova', 'gamefaqs-vinheim'],
    },
    {
      slug: 'rebirth-ring',
      name: 'Rebirth Ring: win the final',
      category: 'minigame',
      spot: 'Card Stadium — third match',
      description: 'Save, then beat the champion. The ring teaches Auto-Life to everyone, and Life and Revive to your healers.',
      reward: 'Rebirth Ring',
      missableKind: 'opportunity',
      priority: 'important',
      rewardUniqueness: 'replaceable',
      caveats: ['The story continues even if you lose. Another can be synthesised much later, but this one comes early.'],
      sources: ['jegged', 'gamefaqs-shotgunnova', 'gamefaqs-vinheim', 'gamefaqs-aiex'],
    },
  ],
);
