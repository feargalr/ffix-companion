import { defineArea } from '../define';
import { BEFORE_TERRA, END_OF_DISC, MOGNET, PICKUP } from './common';

export default defineArea(
  {
    id: 'lindblum-airship',
    disc: 3,
    order: 17,
    location: 'Lindblum Castle',
    visit: 'The New Airship',
    chapter: 'Taking Flight',
    summary: 'Mostly story, ending with your own airship. Pick up a letter before you go upstairs, then search the ship itself for two hidden items.',
    party: 'Zidane',
    partyIds: ['zidane'],
    spoilerLevel: 2,
    departure: {
      trigger: 'Flying away from Lindblum in the Hilda Garde 3',
      consequence: 'Nothing is lost yet. You can dock at the castle again whenever you like on this disc.',
    },
    ateGuide: [{ kind: 'auto', text: '“Team” and “Recovery” both play by themselves during the scenes.' }],
    tips: [
      'To search the ship while docked, go back to it and choose to board but head for the bridge.',
      'The crew member on the bridge changes your party.',
    ],
  },
  { missability: 'permanent', missableKind: 'pickup', closesWithArea: END_OF_DISC, lastOpportunity: BEFORE_TERRA, sources: PICKUP },
  [
    { slug: 'mogki-letter', name: 'Mognet: take Mogki’s letter to Kumool', category: 'mognet', spot: 'Castle — guest room (Mogki)', description: 'Talk to Mogki before you go upstairs to the meeting.', missableKind: 'opportunity', sources: MOGNET },
    { slug: 'ate-team', name: 'ATE: Team', category: 'ate', ateTrigger: 'automatic', spot: 'Story', description: 'Plays by itself after the meeting.', mandatory: true, missability: 'none', sources: ['steam-ate-guide', 'steam-guide', 'gamefaqs-shotgunnova'] },
    { slug: 'ate-recovery', name: 'ATE: Recovery', category: 'ate', ateTrigger: 'automatic', spot: 'Story', description: 'Plays by itself shortly afterwards.', mandatory: true, missability: 'none', sources: ['steam-ate-guide', 'steam-guide', 'gamefaqs-shotgunnova'] },
    { slug: 'garnet', name: 'Garnet', category: 'equipment', spot: 'Story', description: 'Handed over during the scenes in Alexandria. Teaches Dagger the Eidolon Bahamut.', mandatory: true, missability: 'none', sources: ['jegged', 'gamefaqs-shotgunnova', 'gamefaqs-vinheim', 'gamefaqs-aiex'] },
    { slug: 'airship-elixir', name: 'Elixir', category: 'hidden-item', spot: 'Hilda Garde 3 — top of the deck ladder', description: 'While docked at Lindblum, board and go to the bridge, then climb the ladder on the outer deck.', caveats: ['Shotgunnova says it can only be reached while the ship is docked here.'], sources: ['jegged', 'steam-guide', 'gamefaqs-shotgunnova'] },
    { slug: 'airship-tent', name: 'Tent', category: 'hidden-item', spot: 'Hilda Garde 3 — hatch beside the ladder', description: 'Open the small flap in the wall next to the same ladder.', sources: ['steam-guide', 'gamefaqs-vinheim', 'gamefaqs-aiex'] },
  ],
);
