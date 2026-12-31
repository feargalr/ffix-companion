import { defineArea, ref } from '../define';
import { BEFORE_TERRA, END_OF_DISC, PICKUP } from './common';

const A = 'world-airship';

export default defineArea(
  {
    id: A,
    disc: 3,
    order: 18,
    location: 'World Map',
    visit: 'By Airship',
    chapter: 'Taking Flight',
    optional: true,
    summary:
      'You can go almost anywhere. Several places close for good at the end of this disc, so this is the time to empty the gates, finish the friendly monsters and hand in what you’ve collected.',
    party: 'Any four',
    partyIds: ['zidane', 'vivi', 'garnet', 'steiner', 'freya', 'quina', 'eiko', 'amarant'],
    spoilerLevel: 1,
    departure: {
      trigger: 'Choosing to keep going at the Shimmering Island',
      consequence: 'The gates, Observatory Mountain, the Conde Petie area, Esto Gaza and several dungeons can’t be entered again.',
    },
    tips: [
      'You can land on open ground but not in forests or mountains.',
      'If you still have the rare coffees, take them to Morrid now, then collect the reward from the Tantalus hideout.',
      'Deliver your Kupo Nut before Ipsen’s Castle, where Jegged says another can be had.',
      'Conde Petie, the mountain path and Fossil Roo are all on the closing list. Check your Disc 2 areas for leftovers.',
      'Selling homemade Cotton Robes is an easy way to pay for Daguerreo’s shops, and it stops working after this disc.',
    ],
  },
  { missability: 'permanent', missableKind: 'pickup', closesWithArea: END_OF_DISC, lastOpportunity: BEFORE_TERRA, sources: PICKUP },
  [
    // ---- South Gates
    { slug: 'elixir-card', name: 'Elixir Card', category: 'card', spot: 'South Gate, mountain level — on the wagon', description: 'The gate above Chocobo’s Forest. Show your pass and open the chest on top of the wagon.', caveats: ['The Multina Racket from Disc 1 is still here if you missed it.'], sources: ['jegged', 'gamefaqs-shotgunnova', 'steam-guide'] },
    { slug: 'gate-elixir-1', name: 'Elixir', category: 'treasure', spot: 'South Gate, near the Evil Forest', description: 'The gate in the valley with a river in front. Chest near the entrance.' },
    { slug: 'gate-elixir-2', name: 'Elixir', category: 'treasure', spot: 'South Gate, near the Evil Forest', description: 'Second chest, further back.' },
    { slug: 'gate-gil-3206', name: '3,206 Gil', category: 'treasure', spot: 'South Gate, near the Evil Forest', description: 'Third chest, up by the gate itself. Mosco is here too.' },
    // ---- One-off visits
    { slug: 'quans-clock', name: 'Running Shoes: Quan’s clock', category: 'optional-event', spot: 'Quan’s Dwelling — terrace', description: 'Bring both Vivi and Quina. After the scene, search the clock.', reward: 'Running Shoes', missability: 'none', priority: 'important', rewardUniqueness: 'limited' },
    {
      slug: 'amdusias',
      name: 'Weapon Shop monster: Amdusias',
      category: 'minigame',
      spot: 'Treno — Weapon Shop (Knight’s House)',
      description: 'Bird Killer helps. Soul Blade with a Sargatanas from Daguerreo petrifies it at once.',
      reward: 'Running Shoes',
      missableKind: 'opportunity',
      rewardUniqueness: 'limited',
      caveats: ['On Disc 4 a different monster takes its place.'],
      sources: ['jegged', 'gamefaqs-shotgunnova', 'gamefaqs-vinheim'],
    },
    { slug: 'stella-coins-10', name: 'Hand Stella your new coins', category: 'sidequest', spot: 'Treno — Queen Stella’s house', description: 'With Sagittarius from Lindblum and Capricorn from Daguerreo you can reach ten.', reward: '9th: 20,000 Gil · 10th: Rosetta Ring · 11th: 30,000 Gil', missability: 'none', caveats: ['The eleventh coin is in Ipsen’s Castle, and the last two are on Disc 4.'], sources: ['jegged', 'steam-guide', 'gamefaqs-vinheim', 'gamefaqs-shotgunnova'] },
    // ---- Friendly monsters
    { slug: 'friendly-garuda', name: 'Friendly Monster: Garuda', category: 'sidequest', spot: 'Popos Heights — forests above Gizamaluke’s Grotto', description: 'Climb the vines near Moguta to get up here. Give it a Lapis Lazuli.', reward: 'Diamond + 40 AP', requirements: ['1 Lapis Lazuli'], missability: 'none', priority: 'important', sources: ['jegged', 'gamefaqs-vinheim'] },
    {
      slug: 'friendly-yan',
      name: 'Friendly Monster: Yan (completes the set)',
      category: 'sidequest',
      spot: 'Vile Island, south-west of the Outer Continent — forests',
      description: 'Don’t enter these forests until you’ve met all the others, or it runs away. Give it a Diamond. The hostile ones here are dangerous, so save before you land.',
      reward: 'Rosetta Ring + 50 AP',
      requirements: ['1 Diamond'],
      requires: [
        'd1.nolrich-heights.friendly-mu',
        'd2.bentini-heights.friendly-ghost',
        'd2.black-mage-village.friendly-ladybird',
        'd2.conde-petie-mountain-path.friendly-yeti',
        'd2.madain-sari.friendly-nymph',
        ref(3, 'forgotten-continent', 'friendly-jabberwock'),
        ref(3, 'esto-gaza', 'friendly-feather-circle'),
        ref(3, A, 'friendly-garuda'),
      ],
      missability: 'none',
      priority: 'important',
      caveats: ['Jegged says it never comes back if you meet it too early. The other guides only say it runs away.', 'Finishing the set also makes an optional boss much easier.'],
      sources: ['jegged', 'gamefaqs-vinheim'],
    },
    { slug: 'frog-catching-8', name: 'Frog catching: aim for 99', category: 'sidequest', spot: 'All four Qu’s Marshes', description: 'All four ponds can now be visited in one round. Keep a breeding pair and any Golden Frog in each.', reward: '99 frogs: Gastro Fork, then a fight with Quale', missability: 'none', rewardUniqueness: 'unique', caveats: ['There’s no hurry: the ponds stay open on Disc 4. Protect yourself against status effects before catching the last frog.'], sources: ['jegged', 'gamefaqs-shotgunnova'] },
  ],
);
