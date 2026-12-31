# Disc 3 plan

> **Spoiler warning:** this file names every Disc 3 location and several events.

_Drafted 31 December 2026. Target: Nintendo Switch (played on Switch 2). Steps 1–7 are done; results, corrections and open questions are in [`DISC3_CONTENT.md`](DISC3_CONTENT.md), which takes precedence where the two differ._

## Goal

Disc 3 at the same standard as Disc 2: about 25 areas and an estimated 240–300 entries, each cross-checked against two or more sources, with every shipped ID unchanged and `npm run check` green.

Baseline before starting: 36 areas, 451 entries, 106 tests passing; validate, lint and build clean.

## Sources

| Source | Status on 31 December 2026 | Used for |
|---|---|---|
| Jegged, Disc 3 pages 26–40 | Read | Pickups, steal tables, ATEs, Stiltzkin, Mognet |
| Jegged missables | Read | One-time areas, Stiltzkin stops 5–7 |
| Steam ATE guide (karinms) | Read | ATE list and triggers. Its last three sections give little trigger detail |
| Steam 100% guide (lylat & ponkberry) | Disc 3 sections read | Pickup lists, last-chance shops, Mognet |
| GameFAQs: Vinheim | **Saved copy.** Order, ship and airship travel, Ipsen's Castle and shrines read closely; the rest is read area by area in steps 3–5 | Order, letters, Kupo Nuts, end-of-disc closures. Side-quest chapters after Mognet are unwritten |
| GameFAQs: Shotgunnova | **Saved copy.** Read up to the start of Pandemonium, plus the ATE list | Closures, missable weapons, ATE triggers, Chocographs, cracks and dive spots |
| GameFAQs: A I e x | **Saved copy.** Spot-checked only | Third opinion on pickups. No Chocographs, few deadlines |
| GameFAQs: bover_87 | Not available | Would help with Kupo Nut rules, steals and deadlines |
| PSNProfiles treasure guide | Not available (bot check) | Would help with per-disc revisit windows |
| GameFAQs: Fishy071, Red Scarlet; Final Fantasy Wiki | Not available | Chocograph and Stellazzio cross-checks |

Saved copies stay outside the repository so guide text is never committed. Shotgunnova and A I e x need new source IDs in `src/types/game.ts` and `src/data/sources.ts`.

**Vinheim and Shotgunnova are not fully independent.** Vinheim credits Shotgunnova by name for one explanation, and their end-of-Disc-3 closure lists match. Where only those two agree, treat the claim as `single-source` unless Jegged, Steam or A I e x also supports it.

## Settled areas

All the guides read so far agree on the main order, so the 25 areas stand. **IDs, order and closing points agreed on 31 December 2026.** Build to this table; if a guide later contradicts it, raise the change before making it. IDs become permanent when Disc 3 ships.

| # | Area | ID | Optional | Closes on | Main contents |
|---|---|---|---|---|---|
| 1 | Alexandria: as Vivi | `alexandria-vivi-return` |  | Entering the mini-theatre | Hippaul racing, 777-Gil Stiltzkin, ATEs |
| 2 | Alexandria and Castle: as Zidane | `alexandria-zidane` |  | The audience in the castle | Nero brothers' game, Leo coin (still there in area 9) |
| 3 | Treno: arrival | `treno-arrival` |  | Registering and starting the tournament | Opening ATEs, either/or choice, Catoblepas |
| 4 | Dali and Observatory Mountain | `dali-tournament` | yes | Finishing the tournament | Mayor's Key, Burman Coffee, Mini-Brahne |
| 5 | Treno: card tournament | `treno-tournament` |  | End of the final | ATEs between rounds, Namingway Card, Rebirth Ring |
| 6 | Alexandria: under attack | `alexandria-attack` |  | Climbing to the altar as Zidane | Soldier assignments, Beatrix's gear, Tantarian |
| 7 | Lindblum: recovery | `lindblum-recovery` |  | Boarding the Blue Narciss | 8 ATEs with lock-outs, three potions, Sagittarius coin |
| 8 | World by ship | `world-ship` | yes | Entering the desert sandpit | Kupo Nut, frogs, Blue Magic, early Esto Gaza shop |
| 9 | Alexandria: after the attack | `alexandria-ruins` | yes | Stays open | Loot and card |
| 10 | Chocographs by ship | `chocographs-disc3` | yes | Stays open | Mountain and Sea abilities, dive spots, first crack. **ID is fixed** |
| 11 | Black Mage Village: return | `black-mage-village-return` |  | **Entering the desert sandpit: no free travel until after Mount Gulug** | Story lead-in; earlier loot still here if missed |
| 12 | Forgotten Continent | `forgotten-continent` |  | Entering Oeilvert | Party split, Jabberwock, two treasures and two cracks (also reachable later) |
| 13 | Oeilvert | `oeilvert` |  | Taking the Gulug Stone; re-entry disputed | Stiltzkin 888, which must be bought early |
| 14 | Desert Palace | `desert-palace` |  | Leaving by the hangar; re-entry disputed | Bloodstones, Namingway Card, Mognet |
| 15 | Esto Gaza | `esto-gaza` |  | Terra | Upgraded shop, Octagon Rod, Mognet |
| 16 | Mount Gulug | `mount-gulug` |  | End of the boss scenes; re-entry disputed | Blue Magic, steals, Mognet |
| 17 | Lindblum: airship | `lindblum-airship` |  | Stays open | Two forced ATEs, letter to Kumool, airship pickup |
| 18 | World by airship | `world-airship` | yes | Terra | South Gates, Quan's clock, Garuda, Yan, Amdusias, coffee hand-in, Stellazzio |
| 19 | Chocographs by airship | `chocographs-disc3-air` | yes | Stays open | Last pieces, Mist Ocean, Air Garden, Paradise |
| 20 | Daguerreo | `daguerreo` | yes | Stays open; some stock changes on Disc 4 | Capricorn coin, Rune Blade and Obelisk |
| 21 | Ipsen's Castle | `ipsens-castle` |  | Final exit after the second visit | Two passes, Aquarius coin, Taharka steals |
| 22 | Four Shrines and last errands | `four-shrines` |  | **Entering the Shimmering Island: the end-of-disc deadline** | Collects everything that closes with Disc 3 |
| 23 | Terra | `terra` |  | Entering Bran Bal | One-time pickups |
| 24 | Bran Bal | `bran-bal` |  | Going through the green light for good | Stiltzkin 2,222; 4 ATEs |
| 25 | Pandemonium | `pandemonium` |  | End of the disc | Last ATE, Mozme's letter, four sets of boss steals |

**ATE target:** 30 counted (#50–#79). That is 31 entries, because *Hippo's Prize* and *Home Sweet Home* are either/or and share an `exclusiveGroup`.

### What reading the guides changed

- **Two big deadlines, not one.** Entering the sandpit after area 11 ends free travel until after Mount Gulug. Mythril Sword (Armor Break) must be bought from Esto Gaza *before* that, because the later stock differs, so it closes with area 11.
- **Much Chocobo work moves earlier.** Mountain and Sea come by ship, so dive spots and the first crack belong in area 10. Only Sky and what follows needs the airship.
- **Closing with area 22 (Shotgunnova and Vinheim):** Ice Cavern, Observatory Mountain, North and South Gates, Fossil Roo, Pinnacle Rocks, Conde Petie, Mountain Path, Iifa Tree, Desert Palace, Oeilvert, Esto Gaza, Mount Gulug. Shotgunnova adds the rare-coffee quest.
- **Weapons Shotgunnova says go for good at Terra**, each to be checked against shop lists: Rune Blade, Trident, Heavy Lance, Obelisk, Diamond Sword, Flame Saber, Black Hood, Hamelin, Octagon Rod.
- **Kupo Nuts:** Suzuna's nut can still be in hand on arrival. Shotgunnova gets one from Kupo in Alexandria and says you receive none while already carrying one; Vinheim, already carrying one, delivers by ship. Next come Mooel in Oeilvert (deliver by airship) and Mozme in Pandemonium (Disc 4).

## Work already owed to Discs 1–2

Found while reviewing what is there:

1. **Six deadlines come due.** The Conde Petie Diamond, four coloured stones and Moonstone use `closesOnLaterDisc`. They must change to `closesWithArea` on area 22, or the app will never warn about them in time. The test that expects the Diamond under "Deadlines ahead" changes too.
2. **The rare coffees look missable.** Moccha and Kirman Coffee are marked `none`. Now supported: Shotgunnova says the hand-in is impossible on Disc 4, both closure lists include Observatory Mountain, and Jegged lists it as a last errand before Terra. Flag against area 22.
3. **Dali's pickups may have a deadline.** PSNProfiles lists them for all discs; Steam says Dali becomes unavailable. This includes the Aries coin. Neither new closure list includes Dali village, and Shotgunnova says no Stellazzio coin is missable, so `none` probably stands, with a caveat recording Steam's claim.
4. **Conde Petie and Mountain Path pickups** are marked `none`, while their own area notes say Discs 2 and 3 only. Both new closure lists agree with the notes, so these should close with area 22.
5. **Earlier promises to pay off:** Wei and Kal → *The Rally*; the knights' habits → soldier assignments; Hippaul's five-card rope; Suzuna's Kupo Nut, carried from Disc 2.

Shipped IDs never change; only missability, deadlines and notes do.

## App changes needed

- **Chocograph log.** It knows only Reef. Disc 3 adds Mountain, Sea and Sky, so `chocographStatus` and `digNeeds` need general ability support. Registry grows from 9 numbered Chocographs to 24, plus pieces 3–6.
- **Four reserved IDs** must be defined exactly: `uncultivated-land-treasure`, `cold-field-treasure`, `faraway-lagoon-treasure` and `mist-ocean-treasure`, all under `d3.chocographs-disc3`. Mist Ocean belongs in area 19 (it needs the airship), so it keeps its reserved ID through `legacyId`.
- **Stale copy:** the area page says the log covers "Disc 1"; the log says all digging happens in Chocobo's Forest; Mist Ocean gets its number, 20.
- **Tests:** the "Disc 3 is disabled" test, the reserved-ID test and the exact Chocograph list all assume two discs.
- **Regional title:** *My Bad* is *My Fault* in PAL versions, so note both.

No visual redesign.

## Steps

1. **Sources and skeleton.** _Done and agreed:_ order, closing points and 25 area IDs.
2. **App groundwork.** _Done:_ Chocograph abilities, pieces, copy and tests, with Disc 3 still switched off.
3. **Areas 1–7** (through Lindblum: recovery), then audit A. _Done._
4. **Areas 8–16** (ship travel through Mount Gulug), then audit A. _Done._
5. **Areas 17–25** (airship through Pandemonium), then audit A. _Done._
6. **Back-audit Discs 1–2**: the five points above. _Done, plus the gates, Observatory Mountain and Pinnacle Rocks._
7. **Audit B and C**, then documentation: `DISC3_CONTENT.md`, README totals, `AREA_SECTIONS`, evidence JSON. _Done. README totals and the shipped-ID fixture were updated in step 8._
8. **Switch Disc 3 on.** Full check, look through it at phone size, then your review before anything is pushed. _Switched on locally and checked on 31 December 2026; awaiting review._ Pushing to `main` deploys the site.

## Audits

**A. Per batch, item by item**
- Compare each area's pickups with every guide's list, in both directions; explain every difference.
- Steals against Jegged, Shotgunnova and A I e x; ATEs against the Steam list and its running count.
- Record disagreements in `caveats`; mark anything with one source as `single-source`.

**B. Whole-disc consistency**
- **Counts:** 30 ATEs; Stiltzkin stops 5, 6 and 7 of 8; coins Leo, Sagittarius, Capricorn and Aquarius; 24 Chocographs and 6 pieces.
- **Chains:** Kupo Nuts never overlap; every letter picked up has a delivery; every `requires` is reachable at that point.
- **Limited jewels:** Emerald, Moonstone, Diamond and Lapis Lazuli, against what friendly monsters need.
- **Deadlines:** each `permanent` entry appears in the correct Before You Leave list, and area 22 catches everything closing with the disc.

**C. Independent second pass**
- A fresh reviewer re-checks all `critical` and `important` entries, plus a sample of the rest, from the sources without seeing the first verdict.
- Original-wording check against the guides, and spoiler levels reviewed for every summary, tip and title.

## Known disagreements to resolve

**Settled**
- **Ipsen's Castle, Mage Staff and Fork:** first visit, after Taharka and once the trapdoors open (Jegged, Shotgunnova, Vinheim, A I e x; Steam differs).
- **Stellazzio rewards:** by number handed in (Steam, Shotgunnova, Vinheim; Jegged lists by coin).
- **Mountain Cracks:** guides number them differently, so entries use locations.

**Still open**
- **Pandemonium ATE title (settled: both noted):** *The Lift* or *The Elevator*. The trigger is going back and forth between the lift shaft and the control room (Shotgunnova).
- **Re-entering Oeilvert, Desert Palace and Mount Gulug on Disc 3:** Jegged calls Oeilvert and Mount Gulug one-time, while the two closure lists imply they stay open until Terra. Warn as if one-time and mark `conflicting`.
- **Airship ladder pickup:** Elixir while docked at Lindblum (Shotgunnova) or a Tent (Vinheim, A I e x). Settled: Steam lists both, so there are two entries.
- **Dali on Disc 4:** see the Disc 1–2 list above.
- **Last-chance shops** for the weapons listed above. Settled against shop lists.

## Left for Disc 4

Stiltzkin's last deal and the Ribbon, Mognet Central, Ozma, Behemoth, the beach quest, the thirteenth coin, treasure-hunter rank, Memoria, and dive spot 5.
