// What the console leaves out (Settings > Console > Filters, and the filter button on the console card and page):
// temperature reports, timelapse frame macros, and the user's own filters: lines matching any of their patterns.
import { computed } from 'vue';
import { state } from './store';

const TEMP_RE = /^(ok\s+)?(B|T\d*|C):\s*-?\d/;
// moonraker-timelapse's frame macro, called and its variable set on every layer
const TIMELAPSE_RE = /\b_?TIMELAPSE_(TAKE|NEW)_FRAME\b/i;

// a pattern as the user wrote it: a regular expression, or plain text when it is not a valid one
export function patternOf(src) {
  try {
    return new RegExp(src, 'i');
  } catch {
    return new RegExp(src.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
  }
}
export const validPattern = (src) => {
  try {
    new RegExp(src);
    return true;
  } catch {
    return false;
  }
};
const linesOf = (f) =>
  String(f.rx || '')
    .split('\n')
    .map((x) => x.trim())
    .filter(Boolean);

const userRes = computed(() =>
  (state.settings.consoleFilters || []).filter((f) => f.on !== false).flatMap((f) => linesOf(f).map(patternOf)),
);
// how many filters are on, for the button's mark
export const filtersOn = computed(
  () =>
    !!state.settings.consoleHideTemps +
    !!state.settings.consoleHideTimelapse +
    (state.settings.consoleFilters || []).filter((f) => f.on !== false && linesOf(f).length).length,
);
// true when the console should leave this line out
export function filteredOut(message) {
  const m = String(message || '');
  if (state.settings.consoleHideTemps && TEMP_RE.test(m)) return true;
  if (state.settings.consoleHideTimelapse && TIMELAPSE_RE.test(m)) return true;
  return userRes.value.some((re) => re.test(m));
}
