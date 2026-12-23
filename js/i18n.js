// Languages register themselves in LANG (see lang/de.js). t('ui.next') looks a text up. A text that
// is missing in one language falls back to the first language.
const LANG = {};
const I18N = {
  code: null,
  /** The language chosen on the map comes first, then the languages of the browser. */
  start() {
    const codes = Object.keys(LANG), wish = (navigator.languages || []).map((l) => l.slice(0, 2));
    let chosen;
    try { chosen = localStorage.getItem('yantra-language'); } catch {}
    this.set([chosen, ...wish].find((l) => codes.includes(l)) || codes[0]);
  },
  set(code) { this.code = code; document.documentElement.lang = code; },
  /** A text that only this language has. */
  own(path) { return lookup(LANG[this.code], path); },
  /** The language somebody picks on the map is remembered for the next visit. */
  choose(code) {
    this.set(code);
    try { localStorage.setItem('yantra-language', code); } catch {}
  },
};
const lookup = (o, path) => path.split('.').reduce((v, k) => v?.[k], o);
function t(path, vars) {
  const v = lookup(LANG[I18N.code], path) ?? lookup(Object.values(LANG)[0], path);
  return typeof v === 'string' && vars ? v.replace(/\{(\w+)\}/g, (_, k) => vars[k]) : v;
}
