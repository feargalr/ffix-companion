# Disc 4 content and verification

> **Spoiler warning:** this file names every Disc 4 location, the bosses and the ending.

_Built: 31 December 2026 · Target: Nintendo Switch (played on Switch 2)_

Companions:
- [`evidence/disc4-evidence.json`](evidence/disc4-evidence.json): every Disc 4 entry with its verification state, missability, priority and guide sections (`npm run report`).
- [`DISC4_PLAN.md`](DISC4_PLAN.md): how the areas, IDs and decisions were agreed.

## Summary

| | Count |
|---|---:|
| Areas | **11** |
| Checklist entries | **81** |
| Verified by two or more sources | **77** |
| Single source | **3** |
| Conflicting | **1** |
| ATEs | **0**, as expected |
| Boss steals | **32** |
| Warning priority (missable entries): critical / important / lower | **0 / 12 / 22** |
| Missability: permanent / conditional / none | 32 / 2 / 47 |

The plan estimated 90–115 entries. The total is lower because quests that began on earlier discs are linked, not repeated.

**Existing progress:** all 754 shipped IDs are unchanged. The 81 new IDs were appended to `src/test/fixtures/shipped-ids.json`.

## Sources and method

- **Jegged**: Disc 4 pages 41–45 and the side-quest pages.
- **Steam 100% guide (lylat & ponkberry)**: pickups, letters, coins, the quiz, the Eidolon Wall, Blackjack.
- **GameFAQs, Shotgunnova**: sections 41–43, side-quest chapters and shop tables.
- **GameFAQs, Vinheim**: Areas 46–48.
- **GameFAQs, A I e x**: Black Mage Village and Memoria. Its steal tables are blank from Hades onwards.
- **Nero quest**: Jegged, Caves of Narshe, Gamer Guides and Game8. They probably share one origin.

A claim backed only by Vinheim and Shotgunnova is marked `single-source`, as on Disc 3. Section links are in `AREA_SECTIONS` in `src/data/sources.ts`.

## Audits

- **A, per batch:** pickups were compared with each guide's list in both directions. A script compared every boss steal with Jegged, Shotgunnova and Vinheim, and the rate words with Jegged. All matched; the only disagreement is Kraken's right tentacle.
- **B, whole game:** 13 coins, 8 Stiltzkin deals, 24 Chocograph treasures, 6 pieces, 5 dive spots, 5 mountain cracks (counting Chocobo's Paradise), 9 friendly monsters, 4 Weapon Shop fights and 83 ATE entries. Most of these totals are now tests.
- **C, second pass:** two fresh reviewers (AI agents, not people) checked all 81 entries, the tips and the back-audit changes against the saved guides. Wording was scanned for seven-word matches; only an item list and the Blackjack button code match.

What the second pass changed:
- You return to the ship from the spot where you arrive in Memoria, not from the save orb.
- The Eidolon Wall quest starts with a visit **with** Dagger, and includes a message in the room by the dock.
- Duel Claws and the Bracer need ingredients that no Disc 4 shop list includes. Both now say so, and Daguerreo on Disc 3 has a new tip.
- The tip about synthesising three items contradicted itself and was rewritten.
- The final area's summary, party line and tips no longer give away how many fights there are.
- New warnings cover Behemoth's counter-attack and Heat. Glutton's Robe was lowered to ordinary priority.
- Guides disagree about party levels for Ozma. The tip now gives both views.

## Decisions worth knowing

- **The Nero quest** has a start entry and a finish entry. The first warns in Lindblum, before Memoria. The second warns before the Gate to Space, which is cautious: later scenes still count, but you'd have to walk the whole dungeon again.
- **The final battle isn't a deadline.** Loading the last save brings everything back.
- **Excalibur II** is a tip, not a tick box, because it needs a 12-hour speedrun.
- **Ozma** is listed here, with a tip on Disc 3 that the fight is already open.
- **The 21 beaches** are one entry with the list in its notes.
- **Late place names are hidden.** `hiddenLocation` shows "The Last Dungeon" for Memoria and the Crystal World until you're one area away. With spoiler protection on, searching for the real names doesn't list those places either.

## Changes to Discs 1–3

- **Cancer** (Burmecia) and **Aquarius** (Ipsen's Castle) are now never missable. You can return to both places on Disc 4.
- **Burmecia's and Ipsen's Castle's chests** stay *unconfirmed*. You can go back, but the evidence for the chests is disputed (Burmecia) or missing (Ipsen's Castle).
- **Dali** stays open. Three guides point that way and one Steam note disagrees.
- **Lindblum's ten Disc 3 pickups** stay *unconfirmed*, with a note that the city remains open.
- **Ragtime Mouse** on Disc 1 now points to the final prize.
- **The other unconfirmed entries** (three Lindblum ATEs, four letters, Ipsen's letter and the bell-rope cards) have no new evidence and are unchanged.

`unconfirmed` entries on Discs 1–3 went from 40 to 38.

## Single-source and conflicting entries

| Entry | State |
|---|---|
| `d4.treno-final.ultima-sword` | Shotgunnova and Vinheim |
| `d4.memoria-gate.steal-left-tentacle` | Shotgunnova and Vinheim |
| `d4.final-battle.blackjack` | Main-menu option: Steam only |
| `d4.memoria-gate.steal-right-tentacle` | Elixir (Shotgunnova) or Wing Edge (Vinheim) |

## Open questions

1. Whether chests in Burmecia, Ipsen's Castle and Lindblum are still there on Disc 4.
2. Whether Kumool still sells the Venetia Shield on Disc 4.
3. Whether the final letter chain can start on Disc 3. It works on Disc 4 either way.
4. Whether Ozma drops a finished Pumice or a piece.
5. Whether using the Hammer removes a scene from the ending. Only Shotgunnova says so.
6. Switch-specific behaviour, including the Blackjack menu option: not checked on hardware.
