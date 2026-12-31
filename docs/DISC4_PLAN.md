# Disc 4 plan

> **Spoiler warning:** this file names every Disc 4 location, the bosses and the ending.

_Drafted 31 December 2026. Target: Nintendo Switch (played on Switch 2). **Steps 1–7 are done.** Disc 4 is written, audited and switched on. Results are in [`DISC4_CONTENT.md`](DISC4_CONTENT.md)._

## Goal

Disc 4 at the same standard as Disc 3: about 11 areas and an estimated 90–115 entries, each cross-checked against two or more sources where they exist, with every shipped ID unchanged and `npm run check` green. This completes the game.

Baseline before starting: 61 areas, 754 entries, 117 tests passing; validate, lint and build clean.

**How this disc differs.** It has a short story path and a large set of side quests, most of them started on earlier discs. The main risks are duplicating entries that already exist and missing the quests that no disc tracks yet, rather than missing chests.

## Sources

| Source | Status on 31 December 2026 | Used for |
|---|---|---|
| Jegged, Disc 4 pages 41–45 | Read in full | Pickups, steal tables with odds, order |
| Jegged side-quest pages | Saved; the ones that matter here are read | Nero family, Mognet Central, beaches, dive spot 5, Hades, Excalibur |
| GameFAQs: Shotgunnova | **Saved copy.** Sections 41–43 and the main side-quest chapters read | Order, steals, Hades, Eidolon Wall, beaches, shops |
| GameFAQs: Vinheim | **Saved copy.** Areas 46–48 read | Order, steals, letter chain, Stellazzio rewards |
| GameFAQs: A I e x | **Saved copy.** Memoria to the ending read. Its steal tables are blank from Hades onwards | Third opinion on pickups and steals, shop stock, card players |
| Steam 100% guide (lylat & ponkberry) | Read in full; the missing Memoria section was fetched again | Memoria pickups, letter chain, coins, Ragtime Mouse answers, friendly monsters |
| Steam ATE guide (karinms) | Read for Disc 3 | Confirms that no ATEs are left |
| Nero quest: Caves of Narshe, Gamer Guides, Game8, Nova Crystallis, a Steam discussion | Read | Trigger list and visit count. They probably all trace back to one GameFAQs post based on the Ultimania guide |
| GameFAQs: bover_87; PSNProfiles treasure guide | Not available | Would help with the treasure-rank points |

Vinheim and Shotgunnova are still not fully independent, so the Disc 3 rule stands: a claim backed only by those two is `single-source`.

## Agreed areas

Build to this table; if a guide later contradicts it, raise the change before making it. IDs become permanent when Disc 4 ships.

| # | Area | ID | Optional | Main contents |
|---|---|---|---|---|
| 1 | Black Mage Village and the Invincible | `black-mage-village-final` |  | Pisces coin, new shop stock |
| 2 | Alexandria | `alexandria-final` | yes | Stiltzkin's 5,555-Gil deal, the Ribbon, start of the letter chain |
| 3 | Treno and Daguerreo | `treno-final` | yes | Last coins, Ophiuchus and the Hammer, Behemoth, Magical Fingertip, Excalibur |
| 4 | Mognet Central | `mognet-central` | yes | Six letters, Superslick, Protect Ring |
| 5 | Around the world | `world-final` | yes | Last Kupo Nut reward, Eidolon Wall |
| 6 | Chocobo quests | `chocobo-final` | yes | Dive spot 5, Fat Chocobo Card, 21 beaches, Ozma |
| 7 | Lindblum: Theatre District | `lindblum-final` | yes | Nero family quest. **Runs alongside areas 8–10** |
| 8 | Memoria: to the great eye | `memoria` |  | Nova Dragon, Maliris and Tiamat steals; Kain's Lance, The Tower, Angel Flute, Rune Claws; three hidden card players |
| 9 | Memoria: to the Gate to Space | `memoria-gate` |  | Hades and his shop, Kraken and Lich steals, Mace of Zeus; two hidden card players |
| 10 | Crystal World | `crystal-world` |  | Deathguise steals, last save, **last chance to turn back** |
| 11 | The final battle | `final-battle` |  | Last two bosses, ending, Blackjack |

**ATE target: none.** The Steam guide's count finishes at 79 in Pandemonium. A test will assert that Disc 4 has no ATE entries.

**Letter chain:** Kupo → Atla (Burmecia) → Mogryo (Black Mage Village) → Kumool (Ipsen's Castle) → Mois (Fossil Roo entrance, Quina needed) → Noggy (Daguerreo) → Kupo. All four guides that cover it agree.

### Deadlines

- **Boss steals** are the main true deadlines: each boss is fought once.
- **The Nero quest is easy to lose.** See below. The warning has to appear **before** area 8, not at the end.
- **Memoria can be left and re-entered**, but the Gate to Space is one-way. The Crystal World save point can send you back to the start of Memoria, and you then walk back.
- **Nothing else closes** until the final battle, as far as the guides say.

### Nero quest: what the sources settle

- **Nine visits** to the Theatre District, with at least one new trigger between visits. The ninth brings a chest with a Protect Ring in the hideout.
- **Eighteen triggers**, in order: start of Disc 4; Nova Dragon; Maliris; memory of Alexander; Zidane talking to himself in the rain; Dagger's boat; the great eye; Tiamat; the planets colliding; Quina drowning; the talk about memories; Kraken; Gaia's birth; reaching Lich's room; Lich; Garland on the Crystal; entering the Crystal World; Deathguise.
- **Skipped triggers don't add up:** each visit counts once. There are twice as many triggers as needed, so a few can be missed.
- **Safest advice:** visit after each of the first nine triggers. That finishes the quest by the Portal save point, before the deeper and one-way parts.
- **Don't expect a second reward:** Nova Crystallis says a further visit starts the quest again.
- **Jegged disagrees with itself:** its walkthrough calls the Portal the last chance, but its own quest page and the other lists include nine later triggers. Use the Portal as the cautious deadline and say so in the notes.

## Work already owed to Discs 1–3

1. **Fourteen Ipsen's Castle entries are `unconfirmed`**, because no guide said whether you can return. The letter chain sends you back inside on Disc 4, and Shotgunnova lists the Aquarius coin as collectable then. The coin can probably become `none`. The twelve chests need evidence that they are still there, and Mogki's letter to Kumool needs its own check.
2. **Dali on Disc 4.** The Steam guide says Dali becomes unavailable, but Shotgunnova's Disc 4 coin list still includes Aries there. Settle this and tidy the Disc 1 and Disc 3 caveats.
3. **"Disc 4" promises to link up:** auction resales, Stiltzkin's eighth deal, dive spot 5, the beach quest, Quale and the frogs, the Rank S Medal and jump rope.
4. **Ragtime Mouse** has one Disc 1 entry. Shotgunnova counts 17 appearances, seven of them on Discs 3 and 4, but there is no entry for finishing the quiz.
5. **Ozma and the full friendly-monster set.** Ozma is available from Disc 3 but has no entry. The friendly monsters do, so link them as preparation.
6. **The other 26 `unconfirmed` entries** on Discs 1–3: check each against the Disc 4 sections.

Shipped IDs never change; only missability, deadlines and notes do.

## App changes needed

- **Duplicates:** an earlier entry that is still open is linked to, not repeated. A new entry is added only when Disc 4 gives something new.
- **Nero quest:** one entry per visit would swamp the list. Use a start entry, a finish entry and a short checklist of trigger points in the notes, plus reminders in areas 8–10.
- **End-of-game copy:** "Before You Leave", next-area links and the Journey page have only ever had something after them. Check the last area, and the wording once no disc is "coming later".
- **Spoilers:** area names such as Memoria and the final boss names give away more than earlier discs. Area 11 needs a neutral title and hidden boss names until it is opened.
- **Tests:** any that assume Disc 4 is empty or switched off.
- **Download size:** the main script is 615 kB (173 kB compressed) and will grow by roughly a tenth. That is only an advisory warning; splitting the data by disc is optional and not part of this plan.

No visual redesign.

## Decisions agreed

1. **Excalibur II** needs the Gate to Space reached within 12 hours of play. A field note, not a tick box, so that 100% stays possible.
2. **The final battle as a deadline.** Loading the last save brings everything back. Warn only about boss steals and the Nero quest, and add a reminder in area 10 to finish side quests first.
3. **Ozma's area.** Put it in area 6 on Disc 4, with a tip on Disc 3 saying it is available earlier.
4. **The 21 beaches.** One entry with the full list in its notes, not 21 entries.

## Steps

1. **Agree the areas, IDs and four decisions**, and finish the reading. _Done._
2. **App groundwork.** End-of-game copy, spoiler handling and tests, with Disc 4 still switched off. _Done._
3. **Areas 1–7** (side quests), then audit A. _Done._
4. **Areas 8–11** (Memoria to the end), then audit A. _Done._
5. **Back-audit Discs 1–3:** the six points above. _Done._
6. **Audits B and C**, then documentation: `DISC4_CONTENT.md`, README, `AREA_SECTIONS`, evidence JSON. _Done._
7. **Switch Disc 4 on.** Full check, every page at phone size with entries expanded, then your review before any commit or push. Pushing to `main` deploys the site. _Done._

## Audits

**A. Per batch, item by item**
- Compare each area's pickups with every guide's list, in both directions; explain every difference.
- Compare steals with Jegged, Shotgunnova, Vinheim and A I e x, one row per boss.
- Record disagreements in `caveats`; mark anything with one source as `single-source`.

**B. Whole game, not just this disc**
- **Totals across all four discs:** 13 Stellazzio coins, 8 Stiltzkin deals, 24 Chocographs and 6 pieces, 5 dive spots, 5 mountain cracks, 9 friendly monsters, 4 Moonstones, 4 Knight's House fights and all 83 existing ATE entries.
- **Quest chains:** every letter has a delivery, every `requires` can be met by then, and the Ribbon needs all eight Stiltzkin deals.
- **Scarce items:** jewels, Dead Peppers, and the ingredients for the last synthesis items.
- **Duplicates:** no reward appears as two separate tick boxes unless it can be earned twice.
- **Deadlines:** the Nero warning appears before Memoria, and every boss steal appears in the correct Before You Leave list.

**C. Independent second pass**
- Fresh reviewers re-check every `critical` and `important` entry, all steals and the back-audit changes from the sources, without seeing the first verdict.
- A seven-word match scan against the guides, and a spoiler review of every title, summary and tip.

## Known disagreements and gaps

- **Nero quest:** settled as above. The sources are probably not independent, so record that in the entry's caveats.
- **Excalibur II's position:** right of the door (Jegged, Steam) or by the save point on the left (Shotgunnova). It matters only for the field note.
- **Hidden card players:** five in Memoria (Jegged, A I e x; the Steam guide mentions them too). Jegged says they hold rare cards but doesn't list them, so these are optional entries with no named reward.
- **Rank S:** Jegged gives a 340-point threshold with Chocographs worth two; no other saved guide gives numbers.
- **Kraken's tentacles:** an Elixir from each (Shotgunnova), or an Elixir and a Wing Edge (Vinheim).
- **Beach names:** Jegged and Shotgunnova both count 21, but Jegged leaves two Lost Continent beaches unnamed.
- **Hades:** newer versions show an icon where he hides (Jegged); the original does not.
- **Switch-specific behaviour:** not checked on hardware.
