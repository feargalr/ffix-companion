import type { Route } from './router';

/**
 * Anonymous page-view counts through GoatCounter (no cookies). Runs only on the
 * live site, so development, tests and forks never send anything. Only page
 * names are sent: never ticks, settings or search words.
 */
const LIVE_HOSTS = ['feargalryan.com', 'www.feargalryan.com'];
const ENDPOINT = 'https://feargalryan.goatcounter.com/count';
const SCRIPT = 'https://gc.zgo.at/count.js';

interface GoatCounter {
  no_onload?: boolean;
  count?: (vars: { path: string; title: string }) => void;
}

declare global {
  interface Window {
    goatcounter?: GoatCounter;
  }
}

/** The path to report. Area IDs come from the caller only if they exist, so junk links aren't counted as pages. */
export function pageViewPath(route: Route, isKnownArea: (id: string) => boolean): string {
  const base = '/ffix-companion/';
  if (route.name === 'journey') return base;
  if (route.name === 'area') return isKnownArea(route.areaId) ? `${base}area/${route.areaId}` : base;
  return base + route.name;
}

let pending: string | undefined;

export function countPageView(path: string, host = window.location.hostname) {
  if (!LIVE_HOSTS.includes(host)) return;
  if (window.goatcounter?.count) {
    window.goatcounter.count({ path, title: path });
    return;
  }
  // Still loading: remember only the page being looked at. If the script is blocked or offline, nothing happens.
  pending = path;
  if (window.goatcounter) return;
  window.goatcounter = { no_onload: true };
  const script = document.createElement('script');
  script.async = true;
  script.src = SCRIPT;
  script.dataset.goatcounter = ENDPOINT;
  script.onload = () => {
    if (pending) window.goatcounter?.count?.({ path: pending, title: pending });
    pending = undefined;
  };
  document.head.append(script);
}
