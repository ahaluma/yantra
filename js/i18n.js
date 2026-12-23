// Languages register themselves in LANG (see lang/de.js). t('ui.next') looks a text up. A text that
// is missing in one language falls back to the first language.
const LANG = {};
const I18N = {
  code: null,
  start() {
    const codes = Object.keys(LANG), wish = (navigator.languages || []).map((l) => l.slice(0, 2));
    this.code = wish.find((l) => codes.includes(l)) || codes[0];
    document.documentElement.lang = this.code;
  },
};
const lookup = (o, path) => path.split('.').reduce((v, k) => v?.[k], o);
function t(path, vars) {
  const v = lookup(LANG[I18N.code], path) ?? lookup(Object.values(LANG)[0], path);
  return typeof v === 'string' && vars ? v.replace(/\{(\w+)\}/g, (_, k) => vars[k]) : v;
}
