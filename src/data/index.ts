import type { Area, ChecklistEntry, Disc } from '../types/game';
import { disc1Areas } from './disc1';
import { disc2Areas } from './disc2';
import { disc3Areas } from './disc3';
import { disc4Areas } from './disc4';

/**
 * All discs. A disc’s areas can be written and tested while `available` is
 * false; nothing in the app shows them until it’s flipped to true.
 */
export const DISCS: Disc[] = [
  { number: 1, title: 'Disc 1', areas: disc1Areas, available: true },
  { number: 2, title: 'Disc 2', areas: disc2Areas, available: true },
  { number: 3, title: 'Disc 3', areas: disc3Areas, available: true },
  { number: 4, title: 'Disc 4', areas: disc4Areas, available: true },
];

/**
 * Areas on available discs. An entry whose deadline is an area on a disc
 * that isn’t available yet is shown as a later-disc deadline instead, and
 * switches to the real closing area once that disc is turned on.
 */
export function releasedAreas(discs: Disc[]): Area[] {
  const areas = discs.filter((d) => d.available).flatMap((d) => d.areas);
  const released = new Set(areas.map((a) => a.id));
  const hidden = new Set(discs.filter((d) => !d.available).flatMap((d) => d.areas.map((a) => a.id)));
  const isHidden = (id?: string) => id !== undefined && !released.has(id) && hidden.has(id);
  return areas.map((a) =>
    a.entries.some((e) => isHidden(e.closesWithArea))
      ? {
          ...a,
          entries: a.entries.map((e) =>
            isHidden(e.closesWithArea) ? { ...e, closesWithArea: undefined, closesOnLaterDisc: true } : e,
          ),
        }
      : a,
  );
}

/** Every area that has been written, including discs not switched on yet. For checks only. */
export const WRITTEN_AREAS: Area[] = DISCS.flatMap((d) => d.areas);

/** Every area across available discs, in play order. */
export const ALL_AREAS: Area[] = releasedAreas(DISCS);

export const ALL_ENTRIES: ChecklistEntry[] = ALL_AREAS.flatMap((a) => a.entries);

export const AREA_BY_ID = new Map(ALL_AREAS.map((a) => [a.id, a]));
export const ENTRY_BY_ID = new Map(ALL_ENTRIES.map((e) => [e.id, e]));

/** Global play-order index (0-based) used for spoiler gating and prev/next. */
export const AREA_INDEX = new Map(ALL_AREAS.map((a, i) => [a.id, i]));

export function getArea(id: string | undefined): Area | undefined {
  return id ? AREA_BY_ID.get(id) : undefined;
}

export function areaTitle(a: Area): string {
  return `${a.location} — ${a.visit}`;
}
