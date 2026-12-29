// Languages register themselves in LANG (see lang/de.js). t('ui.next') looks a text up. A text that
// is missing in one language falls back to the first language.
const LANG = {};
const I18N = {
  code: null,
  /** The languages to choose from, by their own names. On the web only German is there at the start, load() fetches the others. */
  names: { de: 'Deutsch', en: 'English', ne: 'नेपाली' },
  /** The language chosen on the map comes first, then the languages of the browser. */
  start() {
    const codes = Object.keys(this.names), wish = (navigator.languages || []).map((l) => l.slice(0, 2));
    let chosen;
    try { chosen = localStorage.getItem('yantra-language'); } catch {}
    return this.set([chosen, ...wish].find((l) => codes.includes(l)) || codes[0]);
  },
  /** Fetches the words of a language if they are not there yet. */
  load(code) {
    return LANG[code] ? Promise.resolve() : new Promise((done) => {
      const s = document.createElement('script');
      s.src = `lang/${code}.js`; s.onload = s.onerror = done;
      document.head.append(s);
    });
  },
  /** Without a connection the words may be missing: then the language stays as it is, German at the start. */
  async set(code) {
    this.asked = code;
    await this.load(code);
    if (this.asked !== code) return;
    this.code = LANG[code] ? code : this.code || Object.keys(LANG)[0];
    document.documentElement.lang = this.code;
  },
  /** A text that only this language has. */
  own(path) { return lookup(LANG[this.code], path); },
  /** The language somebody picks on the map is remembered for the next visit. */
  choose(code) {
    try { localStorage.setItem('yantra-language', code); } catch {}
    return this.set(code);
  },
};
const lookup = (o, path) => path.split('.').reduce((v, k) => v?.[k], o);
/** Gives the names to the children who play the parts, see CAST in draw.js. {she|he} holds the word for both cases. */
function cast(v) {
  if (Array.isArray(v)) return v.map(cast);
  if (v && typeof v === 'object') return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, cast(x)]));
  if (typeof v !== 'string') return v;
  const { short, long } = (LANG[I18N.code] ?? Object.values(LANG)[0]).names, s = v.replace(/\{([^{}|]*)\|([^{}|]*)\}/g, (_, a, b) => (CAST.flip ? b : a));
  // A name may carry an s, as in „Mias Hand“, but it is not the start of another word
  return CAST.flip ? s.replace(new RegExp(`(?<!\\p{L})(${short}|${long})(?![a-rt-z])`, 'gu'), (n) => (n === short ? long : short)) : s;
}
function t(path, vars) {
  const v = cast(lookup(LANG[I18N.code], path) ?? lookup(Object.values(LANG)[0], path));
  return typeof v === 'string' && vars ? v.replace(/\{(\w+)\}/g, (_, k) => vars[k]) : v;
}
