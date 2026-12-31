# Disc 3 content and verification

> **Spoiler warning:** this file names every Disc 3 location and several events.

_Built: 31 December 2026 · Target: Nintendo Switch (played on Switch 2)_

Companions:
- [`evidence/disc3-evidence.json`](evidence/disc3-evidence.json): every Disc 3 entry with its verification state, missability, priority and guide sections (`npm run report`).
- [`DISC3_PLAN.md`](DISC3_PLAN.md): how the order, closing points and area IDs were agreed.

## Summary

| | Count |
|---|---:|
| Areas | **25** |
| Checklist entries | **303** |
| Verified by two or more sources | **269** |
| Single source | **4** |
| Conflicting | **30** (24 are the same question: can you go back into three dungeons?) |
| ATEs | **31** entries for the Steam guide's 30 (#50–#79); two are either/or |
| Chocographs | All **24** and all **6** pieces now have entries |
| Warning priority (missable entries): critical / important / lower | **14 / 56 / 125** |
| Missability: permanent / conditional / unconfirmed / none | 159 / 11 / 25 / 108 |

**Existing progress:** all 451 Disc 1 and 2 IDs are unchanged. The 303 new IDs were appended to `src/test/fixtures/shipped-ids.json`.

## Sources and method

- **Jegged**: Disc 3 pages 26–40 and the side-quest pages.
- **Steam 100% guide (lylat & ponkberry)**: pickup lists, last-chance shops, Mognet.
- **Steam ATE guide (karinms)**: ATE names, order and count.
- **GameFAQs, Shotgunnova**: sections 28–40, plus shop tables and the Blue Magic and ATE lists.
- **GameFAQs, Vinheim**: Areas 31–45.
- **GameFAQs, A I e x**: Disc 3 pickups, shops and boss steals.

bover_87 and the PSNProfiles guide weren't available, so neither is cited for Disc 3. Vinheim credits Shotgunnova for some help. A claim backed only by those two is marked `single-source`.

Section links are in `AREA_SECTIONS` in `src/data/sources.ts`. A test fails if an area cites a source without one.

## Audits

- **A, per batch:** pickups were compared with the guides' lists in both directions, steals against Jegged, Shotgunnova and A I e x, and ATEs against the Steam count.
- **B, whole disc:** ATE, Stiltzkin, coin and Chocograph counts; every letter has a delivery; every `requires` is reachable; limited jewels; and the contents of each Before You Leave list.
- **C, second pass:** two fresh reviewers (AI agents, not people) compared the entries with the saved guides without seeing the first verdict. They couldn't open the Steam ATE guide, so ATEs were checked against the other sources. Wording was also scanned for seven-word matches with the guides; only plain directions, item lists and one puzzle's answer matched.

What the second pass changed:
- Stiltzkin in Oeilvert leaves about halfway through, not at the end.
- The fixed fights after Terra use six named characters. The advice now says to equip all six **before** the Shimmering Island; a tip that suggested moving gear to your chosen four was removed.
- Sargatanas gained a deadline, because no shop sells the Zorlin Shape after Bran Bal. Tiger Fangs were added.
- The ship comes back after two dungeons, not after Mount Gulug.
- The Dali items now also appear in the tournament's Before You Leave list, where the deadline is triggered.
- The Genji Helmet crack and two Chocograph notes were corrected, and about 25 entries lost a source that didn't cover them.

## Decisions worth knowing

- **Two big deadlines.** The calm sandpit (area 11) ends sailing for two dungeons and closes the Mythril Sword. The Shimmering Island (area 22, `four-shrines`) closes everything else.
- **Deadlines on a hidden disc.** `releasedAreas()` shows an entry that closes on a disc not yet switched on as a later-disc deadline. When Disc 3 is turned on, the same entry becomes a real warning with no data change. Tests cover both states.
- **Hidden discs are still checked.** `npm run validate` covers every written disc.
- **Dungeon re-entry.** Oeilvert, the Desert Palace and Mount Gulug are treated as one-time, with the disagreement in the notes.
- **Beach quest left for Disc 4.** It needs a dive spot that only opens then, so Disc 3 has a tip instead of an entry that couldn't be ticked.

## Changes to Discs 1–2

- **28 entries now close at the Shimmering Island:**
  - the Diamond, the four coloured stones and the Moonstone, which were vague later-disc deadlines;
  - the Moccha and Kirman Coffees, which were marked as never missable;
  - 20 pickups and trades at Conde Petie, the mountain path, Pinnacle Rocks, Observatory Mountain and the North and South Gates.
- **Dali** stays open, with a note that one Steam guide disagrees.
- **Earlier promises paid off:** Wei and Kal → *The Rally*; the knights' habits → the four orders; Hippaul's bell rope → two more cards; Suzuna's nut → the Extension delivery.

## Single-source entries

| Entry | Source |
|---|---|
| `d3.desert-palace.last-shop-stock` | Steam |
| `d3.mount-gulug.blu-frost` | Shotgunnova and Vinheim |
| `d3.chocographs-disc3-air.chocobo-card` | Jegged |
| `d3.pandemonium.steal-abadon-phoenix-pinion` | Jegged |

## Open questions

1. Whether Oeilvert, the Desert Palace and Mount Gulug can be re-entered by airship. An in-game check would settle 24 entries.
2. The exact moment Stiltzkin leaves Oeilvert.
3. Whether Ipsen's Castle chests can be collected after the second visit (marked *unconfirmed*).
4. Whether the friendly Yan returns if you meet it too early. Only Jegged says it doesn't.
5. Abadon's common steal: Garnet (Jegged) or Ether (Shotgunnova, Vinheim).
6. Switch-specific behaviour: not checked on hardware.
