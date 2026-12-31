import { afterEach, describe, expect, it, vi } from 'vitest';
import { countPageView, pageViewPath } from '../lib/analytics';
import { parseHash } from '../lib/router';

const known = (id: string) => id === 'dali';
const script = () => document.querySelector<HTMLScriptElement>('script[data-goatcounter]');

afterEach(() => {
  script()?.remove();
  delete window.goatcounter;
});

describe('page-view counts', () => {
  it('reports page names only, never search words or entry links', () => {
    expect(pageViewPath(parseHash('#/'), known)).toBe('/ffix-companion/');
    expect(pageViewPath(parseHash('#/area/dali?entry=d1.dali.aries-stellazzio'), known)).toBe('/ffix-companion/area/dali');
    expect(pageViewPath(parseHash('#/area/nonsense'), known)).toBe('/ffix-companion/');
    expect(pageViewPath(parseHash('#/search?q=private'), known)).toBe('/ffix-companion/search');
  });

  it('does nothing away from the live site', () => {
    countPageView('/ffix-companion/', 'localhost');
    expect(script()).toBeNull();
  });

  it('loads the counter once on the live site, then counts each page', () => {
    countPageView('/ffix-companion/', 'feargalryan.com');
    countPageView('/ffix-companion/progress', 'feargalryan.com');
    expect(document.querySelectorAll('script[data-goatcounter]')).toHaveLength(1);

    const count = vi.fn();
    window.goatcounter!.count = count;
    script()!.dispatchEvent(new Event('load'));
    expect(count).toHaveBeenCalledExactlyOnceWith({ path: '/ffix-companion/progress', title: '/ffix-companion/progress' });

    countPageView('/ffix-companion/about', 'feargalryan.com');
    expect(count).toHaveBeenCalledTimes(2);
  });
});
