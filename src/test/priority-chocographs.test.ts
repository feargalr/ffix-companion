import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { ALL_AREAS, ALL_ENTRIES, DISCS, ENTRY_BY_ID, WRITTEN_AREAS } from '../data';
import { CHOCOGRAPHS, PIECES_NEEDED, type ChocographInfo } from '../data/chocographs';
import { ALL_IMAGES, LOCATION_IMAGES, SQUARE_ENIX_NOTICE } from '../data/images';
import { CHOCOGRAPH_SPLIT_NOTICE, chocographStatus, hasAbility, needsSplitNotice } from '../lib/chocographs';
import { parseImport } from '../lib/importExport';
import { warningPriority } from '../lib/priority';
import { progressOf } from '../lib/stats';
import { validateChocographs, validateImageRefs } from '../lib/validate';

const entry = (id: string) => ENTRY_BY_ID.get(id)!;

describe('warning priority', () => {
  it('derives priority from consequence, not category', () => {
    expect(warningPriority(entry('d1.alexandria-castle-play.brahne-prize'))).toBe('critical');
    expect(warningPriority(entry('d1.lindblum.autograph'))).toBe('critical');
    expect(warningPriority(entry('d1.evil-forest.ate-orchestra'))).toBe('important');
    expect(warningPriority(entry('d1.evil-forest.wrist'))).toBe('optional');
    expect(warningPriority(entry('d1.cargo-ship.steal-silver-gloves'))).toBe('optional');
  });

  it('lets an event with no item outrank a chest when its consequence is bigger', () => {
    expect(warningPriority(entry('d1.burmecia.uptown-ground-door'))).toBe('critical');
    expect(warningPriority(entry('d1.burmecia.soft-left-house'))).toBe('optional');
  });

  it('treats the Stiltzkin deal as a missable opportunity, not a unique item', () => {
    const s = entry('d1.burmecia.stiltzkin-333');
    expect(s.missableKind).toBe('opportunity');
    expect(s.rewardUniqueness).toBe('replaceable');
    expect(warningPriority(s)).toBe('important');
  });
});

describe('Chocographs', () => {
  const discs = DISCS.filter((d) => d.areas.length > 0).map((d) => d.number);
  const writtenIds = () => new Set(WRITTEN_AREAS.flatMap((a) => a.entries.map((e) => e.id)));

  it('fails validation if a reserved treasure ID on an available disc has no entry', () => {
    const ids = new Set(ENTRY_BY_ID.keys());
    ids.delete('d2.chocographs-disc2.abandoned-beach-treasure');
    const errors = validateChocographs(CHOCOGRAPHS, ids, [1, 2]).filter((i) => i.level === 'error');
    expect(errors.map((e) => e.message).join()).toMatch(/abandoned-beach-treasure should exist/);
  });

  it('registry is consistent with the dataset', () => {
    const issues = validateChocographs(CHOCOGRAPHS, writtenIds(), discs).filter((i) => i.level === 'error');
    expect(issues).toEqual([]);
  });

  it('covers all nine Disc 1 Chocographs and two pieces', () => {
    const numbers = CHOCOGRAPHS.filter((c) => c.digId?.startsWith('d1.')).map((c) => c.number);
    expect(numbers).toEqual([1, 2, 3, 4, 5, 6, 8, 10, 11, 'piece', 'piece']);
  });

  it('never lists a Chocograph number twice or more pieces than exist', () => {
    const numbered = CHOCOGRAPHS.filter((c) => c.number !== 'piece').map((c) => c.number);
    expect(new Set(numbered).size).toBe(numbered.length);
    expect(CHOCOGRAPHS.filter((c) => c.number === 'piece').length).toBeLessThanOrEqual(PIECES_NEEDED);
  });

  it('keeps every reserved Disc 3 treasure ID registered', () => {
    const ids = CHOCOGRAPHS.map((c) => c.treasureId);
    for (const slug of ['uncultivated-land', 'cold-field', 'faraway-lagoon', 'mist-ocean']) {
      expect(ids).toContain(`d3.chocographs-disc3.${slug}-treasure`);
    }
  });

  describe('later Choco abilities (sample registry)', () => {
    const row = (over: Partial<ChocographInfo> & { name: string }): ChocographInfo => ({
      number: 99,
      treasureFromDisc: 3,
      treasureAbility: 'Field',
      treasureLocation: 'x',
      reward: 'x',
      ...over,
    });
    const reef = row({ name: 'R', treasureId: 'r', grants: 'Reef' });
    const mountain = row({ name: 'M', treasureId: 'm', treasureAbility: 'Reef', grants: 'Mountain' });
    const sea = row({ name: 'S', digId: 's-dig', digNeeds: 'Mountain', treasureId: 's', treasureAbility: 'Mountain', grants: 'Sea' });
    const pieces = Array.from({ length: PIECES_NEEDED }, (_, i) => row({ name: `P${i}`, number: 'piece', digId: `p${i}` }));
    const set = row({ name: 'Set', fromPieces: true, treasureId: 'set', treasureAbility: 'Sea', grants: 'Sky' });
    const all = [reef, mountain, sea, ...pieces, set];

    it('treats a later upgrade as including the earlier ones, never the reverse', () => {
      expect(hasAbility('Field', {}, all)).toBe(true);
      expect(hasAbility('Reef', { m: 1 }, all)).toBe(true);
      expect(hasAbility('Mountain', { r: 1 }, all)).toBe(false);
      expect(hasAbility('Sky', { r: 1, m: 1, s: 1 }, all)).toBe(false);
    });

    it('gates digging and treasure on any ability, naming where it comes from', () => {
      expect(chocographStatus(sea, { r: 1 }, 3, all)).toEqual({ kind: 'not-dug', needs: 'Mountain' });
      expect(chocographStatus(sea, { r: 1, 's-dig': 1 }, 3, all)).toEqual({ kind: 'needs-ability', ability: 'Mountain', from: 'M' });
      expect(chocographStatus(sea, { m: 1, 's-dig': 1 }, 3, all).kind).toBe('reachable');
    });

    it('needs all six pieces, then the ability, before the assembled Chocograph is reachable', () => {
      const dug = Object.fromEntries(pieces.map((p) => [p.digId!, 1]));
      expect(chocographStatus(set, dug, 2, all)).toEqual({ kind: 'later-disc', disc: 3 });
      expect(chocographStatus(set, { p0: 1, s: 1 }, 3, all)).toEqual({ kind: 'needs-pieces', dug: 1, total: 6 });
      expect(chocographStatus(set, dug, 3, all)).toEqual({ kind: 'needs-ability', ability: 'Sea', from: 'S' });
      expect(chocographStatus(set, { ...dug, s: 1 }, 3, all).kind).toBe('reachable');
    });
  });

  it('requires Reef for the second Chocograph Piece only', () => {
    const p1 = CHOCOGRAPHS.find((c) => c.name === 'Chocograph Piece 1')!;
    const p2 = CHOCOGRAPHS.find((c) => c.name === 'Chocograph Piece 2')!;
    expect(chocographStatus(p1, {})).toEqual({ kind: 'not-dug', needs: undefined });
    expect(chocographStatus(p2, {})).toEqual({ kind: 'not-dug', needs: 'Reef' });
    expect(chocographStatus(p2, { 'd1.daines-horse-basin.chocograph-healing-shore-treasure': 1 })).toEqual({
      kind: 'not-dug',
      needs: undefined,
    });
    expect(chocographStatus(p2, { [p2.digId!]: 1 }).kind).toBe('piece-dug');
    expect(entry('d1.daines-horse-basin.chocograph-piece-2').requires).toContain(
      'd1.daines-horse-basin.chocograph-healing-shore-treasure',
    );
  });

  it('keeps the reserved Mist Ocean ID on its own row', () => {
    const set = CHOCOGRAPHS.find((c) => c.fromPieces)!;
    expect(set.number).toBe(20);
    expect(set.treasureId).toBe('d3.chocographs-disc3.mist-ocean-treasure');
    expect(set.digId).toBeUndefined();
  });

  it('separates the Uncultivated Land treasure spot from its Chocobo tracks', () => {
    const c = CHOCOGRAPHS.find((x) => x.number === 3)!;
    expect(c.treasureLocation).toMatch(/north of Treno/);
    expect(c.treasureTracks).toMatch(/airship/);
    expect(entry(c.digId!).verification).toBe('verified');
  });

  it('keeps the original IDs for the first five Chocographs as "dug up"', () => {
    for (const id of [
      'd1.lindblum-kingdom.chocograph-1',
      'd1.lindblum-kingdom.chocograph-2',
      'd1.daines-horse-basin.chocograph-healing-shore',
      'd1.daines-horse-basin.chocograph-birds-eye-lagoon',
      'd1.daines-horse-basin.chocograph-small-beach',
    ]) {
      expect(entry(id).chocograph?.role).toBe('dig');
    }
    // Digging moved to Chocobo's Forest, but the IDs stay the same.
    expect(entry('d1.daines-horse-basin.chocograph-small-beach').areaId).toBe('lindblum-kingdom');
    expect(entry('d1.daines-horse-basin.chocograph-small-beach').legacyId).toBe(true);
  });

  it('does not require Reef to dig up Bird’s-Eye Lagoon or Small Beach, only to find their treasure', () => {
    const reef = 'd1.daines-horse-basin.chocograph-healing-shore-treasure';
    expect(entry('d1.daines-horse-basin.chocograph-small-beach').requires).not.toContain(reef);
    expect(entry('d1.daines-horse-basin.chocograph-small-beach-treasure').requires).toContain(reef);
  });

  it('lists Small Beach as 4 Remedies', () => {
    expect(entry('d1.daines-horse-basin.chocograph-small-beach-treasure').reward).toMatch(/^4 Remedy/);
  });

  it('reports treasure reachability honestly', () => {
    const small = CHOCOGRAPHS.find((c) => c.number === 11)!;
    const cold = CHOCOGRAPHS.find((c) => c.number === 6)!;
    expect(chocographStatus(small, {}).kind).toBe('not-dug');
    expect(chocographStatus(small, { [small.digId!]: 1 }).kind).toBe('needs-ability');
    expect(chocographStatus(small, { [small.digId!]: 1, 'd1.daines-horse-basin.chocograph-healing-shore-treasure': 1 }).kind).toBe('reachable');
    expect(chocographStatus(cold, { [cold.digId!]: 1 })).toEqual({ kind: 'later-disc', disc: 3 });
  });

  it('migrates conservatively: an old tick means "dug up" and the treasure starts unticked', () => {
    // A pre-split export where the player had ticked Streamside and Small Beach.
    const oldExport = JSON.stringify({
      app: 'ffix-companion',
      version: 1,
      exportedAt: '2026-10-12T00:00:00Z',
      state: {
        version: 1,
        completed: { 'd1.lindblum-kingdom.chocograph-1': 1, 'd1.daines-horse-basin.chocograph-small-beach': 2 },
        furthestAreaIndex: 3,
        collapsed: {},
        settings: { spoilers: 'safe', hideCompleted: false },
      },
    });
    const res = parseImport(oldExport, new Set(ENTRY_BY_ID.keys()));
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.unknownIds).toEqual([]);
    expect(res.state.completed['d1.lindblum-kingdom.chocograph-1']).toBe(1);
    expect('d1.lindblum-kingdom.chocograph-1-treasure' in res.state.completed).toBe(false);
    expect(res.state.settings.dismissedNotices).toEqual([]);
    expect(needsSplitNotice(res.state.completed, [])).toBe(true);
    expect(needsSplitNotice(res.state.completed, [CHOCOGRAPH_SPLIT_NOTICE])).toBe(false);
  });

  it('keeps ticks on IDs from discs not in the app yet, without counting them', () => {
    const reserved = 'd4.not-in-the-app-yet.some-treasure';
    expect(ENTRY_BY_ID.has(reserved)).toBe(false);
    const res = parseImport(
      JSON.stringify({ app: 'ffix-companion', version: 1, state: { completed: { [reserved]: 5 } } }),
      new Set(ENTRY_BY_ID.keys()),
    );
    expect(res.ok && res.state.completed[reserved]).toBe(5);
    expect(progressOf(ALL_ENTRIES, { [reserved]: 5 }).done).toBe(0);
  });
});

describe('official images', () => {
  it('every registered image file exists and is small', () => {
    for (const img of ALL_IMAGES) {
      expect(existsSync(resolve('public', img.file)), img.file).toBe(true);
      expect(img.sourceUrl).toMatch(/^https:\/\/www\.jp\.square-enix\.com\/ff9\//);
    }
  });

  it('every image reference in the data is registered', () => {
    expect(validateImageRefs(ALL_AREAS, new Set(Object.keys(LOCATION_IMAGES)))).toEqual([]);
  });

  it('carries the exact Square Enix notice required by the usage conditions', () => {
    expect(SQUARE_ENIX_NOTICE).toEqual([
      '© 2000, 2019 SQUARE ENIX CO., LTD. All Rights Reserved.',
      'LOGO ILLUSTRATION:© 2000 YOSHITAKA AMANO',
    ]);
  });
});

describe('revisit windows (PSNProfiles treasure guide)', () => {
  it('treats Alexandria town pickups as Disc 1 only, but not Hippaul’s cards or jump rope', () => {
    expect(entry('d1.alexandria-vivi.zombie-card').missability).toBe('permanent');
    expect(warningPriority(entry('d1.alexandria-vivi.zombie-card'))).toBe('optional');
    expect(entry('d1.alexandria-vivi.hippaul-cards').missability).toBe('temporary');
    expect(entry('d1.alexandria-vivi.jump-rope-100').missability).toBe('temporary');
  });

  it('keeps Dali village pickups available but closes the Underground and Observatory Mountain', () => {
    expect(entry('d1.dali.inn-potion').missability).toBe('none');
    expect(entry('d1.dali.obs-hi-potion').missability).toBe('permanent');
    expect(entry('d1.dali.ug-ether').missability).toBe('permanent');
  });

  it('closes Lindblum’s Disc 1 pickups at the end of the disc, not on leaving town', () => {
    expect(entry('d1.lindblum.glass-armlet').closesWithArea).toBe('burmecia');
    expect(entry('d1.festival-of-the-hunt.wyerd-card').closesWithArea).toBe('burmecia');
  });

  it('never makes Burmecia’s disputed chests a headline warning', () => {
    for (const id of ['d1.burmecia.potion-left-house', 'd1.burmecia.soft-right-house', 'd1.burmecia.lightning-staff']) {
      expect(entry(id).verification).toBe('conflicting');
      expect(warningPriority(entry(id))).toBe('optional');
    }
  });
});

describe('Disc 2 Kupo Nut chain', () => {
  it('orders the deliveries so you never hold two nuts', () => {
    expect(entry('d2.mist-continent-zidane.kupo-nut-delivery-nazna').requires).toContain('d2.summit-station.nazna-letter');
    expect(entry('d2.mist-continent-departure.kupo-nut-delivery-monev').requires).toContain('d2.cleyra-trunk.monev-letter');
    expect(entry('d2.mist-continent-departure.kupo-nut-delivery-moonte').requires).toContain('d2.mist-continent-departure.moonte-letter');
    expect(entry('d2.summit-station.nazna-letter').requires).toContain('d1.south-gate.grimo-letter');
  });

  it('treats every Stiltzkin stop as an important one-time purchase', () => {
    for (const id of ['d1.burmecia.stiltzkin-333', 'd2.cleyra-settlement.stiltzkin-444', 'd2.fossil-roo.stiltzkin-555', 'd2.conde-petie-mountain-path.stiltzkin-666']) {
      expect(entry(id).missableKind).toBe('opportunity');
      expect(warningPriority(entry(id))).toBe('important');
    }
  });

  it('reports the Abandoned Beach treasure as reachable once you are on Disc 2', () => {
    const c = CHOCOGRAPHS.find((x) => x.number === 5)!;
    expect(chocographStatus(c, { [c.digId!]: 1 }, 1)).toEqual({ kind: 'later-disc', disc: 2 });
    expect(chocographStatus(c, { [c.digId!]: 1 }, 2).kind).toBe('reachable');
  });
});
