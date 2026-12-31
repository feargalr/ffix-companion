import { describe, expect, it } from 'vitest';
import { ALL_AREAS, ALL_ENTRIES, DISCS, WRITTEN_AREAS, releasedAreas } from '../data';
import { disc3Areas } from '../data/disc3';
import { disc4Areas } from '../data/disc4';
import { validateData } from '../lib/validate';
import { beforeYouLeave } from '../lib/missables';
import { shownLocation } from '../lib/spoilers';
import { AREA_SECTIONS } from '../data/sources';
import shippedIds from './fixtures/shipped-ids.json';
import type { Area } from '../types/game';

describe('game data', () => {
  it('passes validation with no errors', () => {
    const errors = validateData(WRITTEN_AREAS).filter((i) => i.level === 'error');
    expect(errors).toEqual([]);
  });

  it('never drops or renames a shipped entry ID (progress would be lost)', () => {
    const current = new Set(ALL_ENTRIES.map((e) => e.id));
    const missing = (shippedIds as string[]).filter((id) => !current.has(id));
    expect(missing).toEqual([]);
  });

  it('has unique IDs', () => {
    const ids = ALL_ENTRIES.map((e) => e.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('lists Disc 1 chronologically from the opening heist to Burmecia', () => {
    const d1 = DISCS[0].areas;
    expect(d1[0].id).toBe('prima-vista-heist');
    expect(d1.at(-1)!.id).toBe('burmecia');
    expect(d1.map((a) => a.order)).toEqual(d1.map((_, i) => i + 1));
  });

  it('distinguishes separate visits to the same place', () => {
    const lindblum = ALL_AREAS.filter((a) => a.location === 'Lindblum');
    expect(lindblum.length).toBeGreaterThanOrEqual(2);
    expect(new Set(lindblum.map((a) => a.visit)).size).toBe(lindblum.length);
  });

  it('lists Disc 2 from Summit Station to the return to the Iifa Tree', () => {
    const d2 = DISCS[1];
    expect(d2.available).toBe(true);
    expect(d2.areas[0].id).toBe('summit-station');
    expect(d2.areas.at(-1)!.id).toBe('iifa-tree-battle');
    expect(d2.areas.map((a) => a.order)).toEqual(d2.areas.map((_, i) => i + 1));
  });

  it('defines the Disc 2 Chocograph treasure under the exact reserved ID', () => {
    const e = ALL_ENTRIES.find((x) => x.id === 'd2.chocographs-disc2.abandoned-beach-treasure');
    expect(e).toBeDefined();
    expect(e!.chocograph).toEqual({ number: 5, role: 'treasure' });
    expect(e!.requires).toContain('d1.lindblum-kingdom.chocograph-abandoned-beach');
  });

  it('covers the key Disc 1 locations', () => {
    const locations = ALL_AREAS.map((a) => a.location).join(' | ');
    for (const place of ['Alexandria', 'Evil Forest', 'Ice Cavern', 'Dali', 'Cargo Ship', 'Lindblum', "Gizamaluke's Grotto", 'Burmecia']) {
      expect(locations).toContain(place);
    }
  });

  it('gives every permanently missable entry a last-opportunity note', () => {
    const bad = ALL_ENTRIES.filter((e) => e.missability === 'permanent' && !e.mandatory && !e.lastOpportunity);
    expect(bad.map((e) => e.id)).toEqual([]);
  });
});

describe('validator', () => {
  const base = (): Area => ({
    id: 'test-area',
    disc: 1,
    order: 1,
    location: 'Test',
    visit: 'Visit',
    chapter: 'Ch',
    summary: 'S',
    entries: [
      {
        id: 'd1.test-area.a',
        name: 'A',
        category: 'treasure',
        areaId: 'test-area',
        description: 'x',
        missability: 'none',
        verification: 'verified',
        sources: ['jegged'],
      },
    ],
  });

  it('flags duplicate IDs', () => {
    const a = base();
    a.entries.push({ ...a.entries[0] });
    expect(validateData([a]).some((i) => i.message.includes('Duplicate entry id'))).toBe(true);
  });

  it('flags invalid requires references', () => {
    const a = base();
    a.entries[0].requires = ['d1.test-area.nope'];
    expect(validateData([a]).some((i) => i.message.includes('requires unknown entry'))).toBe(true);
  });

  it('flags permanent entries without lastOpportunity', () => {
    const a = base();
    a.entries[0].missability = 'permanent';
    a.entries[0].missableKind = 'pickup';
    expect(validateData([a]).some((i) => i.message.includes('lastOpportunity'))).toBe(true);
  });

  it('flags non-contiguous area order', () => {
    const a = base();
    a.order = 3;
    expect(validateData([a]).some((i) => i.message.includes('order should be 1'))).toBe(true);
  });

  it('flags dependency cycles', () => {
    const a = base();
    a.entries.push({ ...a.entries[0], id: 'd1.test-area.b', requires: ['d1.test-area.a'] });
    a.entries[0].requires = ['d1.test-area.b'];
    expect(validateData([a]).some((i) => i.message.includes('cycle'))).toBe(true);
  });

  it('flags lone exclusive groups', () => {
    const a = base();
    a.entries[0].exclusiveGroup = 'solo';
    expect(validateData([a]).some((i) => i.message.includes('at least two'))).toBe(true);
  });
});

describe('Disc 3', () => {
  const entries = disc3Areas.flatMap((a) => a.entries);
  const find = (id: string) => entries.find((e) => e.id === id)!;
  const turnedOn = releasedAreas(DISCS.map((d) => (d.number === 3 ? { ...d, available: true } : d)));

  it('has 25 areas in order, from the return to Alexandria to Pandemonium', () => {
    expect(disc3Areas).toHaveLength(25);
    expect(disc3Areas.map((a) => a.order)).toEqual(disc3Areas.map((_, i) => i + 1));
    expect(disc3Areas[0].id).toBe('alexandria-vivi-return');
    expect(disc3Areas.at(-1)!.id).toBe('pandemonium');
  });

  it('stays out of the app until the disc is switched on', () => {
    const disc = DISCS.find((d) => d.number === 3)!;
    expect(ALL_AREAS.some((a) => a.disc === 3)).toBe(disc.available);
  });

  it('turns earlier entries that close on Disc 3 into real deadlines once it is on', () => {
    const ids = ['d2.conde-petie.diamond', 'd2.conde-petie-mountain-path.moonstone', 'd1.lindblum-kingdom.moccha-coffee', 'd2.madain-sari.kirman-coffee'];
    const on = turnedOn.flatMap((a) => a.entries);
    const off = releasedAreas(DISCS.map((d) => (d.number === 3 ? { ...d, available: false } : d))).flatMap((a) => a.entries);
    for (const id of ids) {
      expect(on.find((e) => e.id === id)).toMatchObject({ closesWithArea: 'four-shrines' });
      expect(off.find((e) => e.id === id)).toMatchObject({ closesOnLaterDisc: true, closesWithArea: undefined });
    }
  });

  it('has 31 ATE entries, with one pair that can’t both be seen', () => {
    const ates = entries.filter((e) => e.category === 'ate');
    expect(ates).toHaveLength(31);
    const groups = ates.filter((e) => e.exclusiveGroup).map((e) => e.exclusiveGroup);
    expect(groups).toHaveLength(2);
    expect(new Set(groups).size).toBe(1);
  });

  it('has Stiltzkin’s fifth, sixth and seventh deals and the four coins', () => {
    for (const id of ['d3.alexandria-vivi-return.stiltzkin-777', 'd3.oeilvert.stiltzkin-888', 'd3.bran-bal.stiltzkin-2222']) {
      expect(find(id).lastOpportunity).toBeTruthy();
    }
    expect(entries.filter((e) => /Stellazzio coin/.test(e.name)).map((e) => e.name.split(' ')[0]).sort()).toEqual(['Aquarius', 'Capricorn', 'Leo', 'Sagittarius']);
  });

  it('names the guide section behind every source it cites', () => {
    const missing = disc3Areas.flatMap((a) =>
      [...new Set(a.entries.flatMap((e) => e.sources))].filter((s) => !AREA_SECTIONS[a.id]?.[s]).map((s) => `${a.id}: ${s}`),
    );
    expect(missing).toEqual([]);
  });
});

describe('Disc 4', () => {
  const entries = disc4Areas.flatMap((a) => a.entries);
  const written = WRITTEN_AREAS.flatMap((a) => a.entries);
  const find = (id: string) => entries.find((e) => e.id === id)!;

  it('has 11 areas in order, from Black Mage Village to the final battle', () => {
    expect(disc4Areas).toHaveLength(11);
    expect(disc4Areas.map((a) => a.order)).toEqual(disc4Areas.map((_, i) => i + 1));
    expect(disc4Areas[0].id).toBe('black-mage-village-final');
    expect(disc4Areas.at(-1)!.id).toBe('final-battle');
  });

  it('stays out of the app until the disc is switched on', () => {
    const disc = DISCS.find((d) => d.number === 4)!;
    expect(ALL_AREAS.some((a) => a.disc === 4)).toBe(disc.available);
  });

  it('has no ATEs', () => {
    expect(entries.filter((e) => e.category === 'ate')).toEqual([]);
  });

  it('completes the long quests across all four discs', () => {
    expect(written.filter((e) => /Stellazzio coin/.test(e.name))).toHaveLength(13);
    expect(written.filter((e) => /^Stiltzkin.s deal/.test(e.name))).toHaveLength(8);
    expect(written.filter((e) => /^Dive spot/.test(e.name))).toHaveLength(5);
    expect(written.filter((e) => /^Friendly Monster/.test(e.name))).toHaveLength(9);
    expect(written.filter((e) => /^Weapon Shop monster/.test(e.name))).toHaveLength(4);
    // The fifth crack is Chocobo’s Paradise, which is listed as a place to find.
    expect(written.filter((e) => /^Mountain crack/.test(e.name))).toHaveLength(4);
  });

  it('gives the Ribbon only for all eight deals', () => {
    const deals = written.filter((e) => /^Stiltzkin.s deal/.test(e.name)).map((e) => e.id).sort();
    expect([...find('d4.alexandria-final.stiltzkin-ribbon').requires!].sort()).toEqual(deals);
  });

  it('warns about the Lindblum quest before the last dungeon, and again before the one-way gate', () => {
    const area = (id: string) => disc4Areas.find((a) => a.id === id)!;
    const ids = (id: string) => beforeYouLeave(area(id), written, {}).important.map((e) => e.id);
    expect(area('lindblum-final').order).toBeLessThan(area('memoria').order);
    expect(ids('lindblum-final')).toContain('d4.lindblum-final.nero-start');
    expect(ids('memoria-gate')).toContain('d4.lindblum-final.nero-finish');
  });

  it('lists every boss steal in its own area’s warning', () => {
    for (const a of disc4Areas) {
      const w = beforeYouLeave(a, written, {});
      const shown = [...w.critical, ...w.important, ...w.lower].map((e) => e.id);
      for (const e of a.entries.filter((x) => x.category === 'steal')) expect(shown).toContain(e.id);
    }
  });

  it('hides late place names until the area is reached', () => {
    const state = { furthestAreaIndex: 5, settings: { spoilers: 'safe' as const, hideCompleted: false, dismissedNotices: [] } };
    for (const id of ['memoria', 'memoria-gate', 'crystal-world']) {
      const a = disc4Areas.find((x) => x.id === id)!;
      expect(shownLocation(a, 7, state)).toBe('The Last Dungeon');
      expect(shownLocation(a, 6, state)).toBe(a.location);
      expect(shownLocation(a, 7, { ...state, settings: { ...state.settings, spoilers: 'all' } })).toBe(a.location);
    }
  });

  it('names the guide section behind every source it cites', () => {
    const missing = disc4Areas.flatMap((a) =>
      [...new Set(a.entries.flatMap((e) => e.sources))].filter((s) => !AREA_SECTIONS[a.id]?.[s]).map((s) => `${a.id}: ${s}`),
    );
    expect(missing).toEqual([]);
  });
});
