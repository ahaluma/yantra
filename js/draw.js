// Shared drawing parts. Everything returns SVG as text. Shapes are flat, light comes from the left.
// The girl is always red, the boy always blue. Their names are in the language files.
const TAU = Math.PI * 2, GROUND = 200;
const KIDS = { short: { shirt: '#d43f2a', far: '#a92c1b' }, long: { shirt: '#1f62b5', far: '#154a8c' } };
/** Who plays which part. The parts are called short (the short, hard way) and long (the long, easy way). The girl plays short and the
 *  boy long, unless flip is on. both: the page shows the two children side by side, so the ways and arrows take their colours too. */
const CAST = { flip: false, both: false, who: (part) => (CAST.flip ? { short: 'long', long: 'short' }[part] : part), shirt: (part) => KIDS[CAST.who(part)].shirt };
const COL = { get short() { return KIDS[CAST.both ? CAST.who('short') : 'short'].shirt; }, get long() { return KIDS[CAST.both ? CAST.who('long') : 'long'].shirt; }, ink: '#22304a', skin: '#c98a5e', wood: '#e2ab66', woodDark: '#b97c3f' };
const p2 = (p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`;
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const mix = (a, b, k) => a + (b - a) * k;
const line = (pts, col, w) => `<path d="M${pts.map(p2).join('L')}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
/** How many letters wide a text is. Signs above and below a Nepali letter take no room. */
const wide = (s) => s.replace(/\p{Mn}/gu, '').length;
const word = (x, y, s, cls = '', anchor = 'middle') => `<text x="${x}" y="${y}" text-anchor="${anchor}" class="${cls}">${s}</text>`;

const track = {
  length: (pts) => pts.slice(1).reduce((n, p, i) => n + Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1]), 0),
  /** Point and direction after d along a line of points. */
  at(pts, d) {
    for (let i = 1; ; i++) {
      const [a, b] = [pts[i - 1], pts[i]], n = Math.hypot(b[0] - a[0], b[1] - a[1]);
      if (d <= n || i === pts.length - 1) { const k = clamp(d / n); return { x: mix(a[0], b[0], k), y: mix(a[1], b[1], k), a: Math.atan2(b[1] - a[1], b[0] - a[0]) }; }
      d -= n;
    }
  },
};

/** Knee or elbow between H and P. side says which way it bends. */
function joint(H, P, a, b, side) {
  const dx = P[0] - H[0], dy = P[1] - H[1], d = clamp(Math.hypot(dx, dy), 0.1, a + b - 0.1);
  const q = Math.atan2(dy, dx) - side * Math.acos(clamp((a * a + d * d - b * b) / (2 * a * d), -1, 1));
  return [H[0] + a * Math.cos(q), H[1] + a * Math.sin(q)];
}

/** A child, about 62 high, standing on (x, y). Points in o are measured from there, looking right.
 *  part: short or long, see CAST. who: always this child. dir -1 looks left. effort 0..1: from smiling to sweating. phase moves the drops. */
function person(x, y, part, o = {}) {
  const { dir = 1, s = 1, lean = 0, effort = 0, phase = 0, helmet = false, who = CAST.who(part), hip = [0, -25], feet = [[-5, 0], [5, 0]] } = o;
  const { shirt, far } = KIDS[who], up = [Math.sin(lean), -Math.cos(lean)], S = [hip[0] + 18 * up[0], hip[1] + 18 * up[1]], H = [S[0] + 14 * up[0] + 1, S[1] + 14 * up[1]];
  const hands = o.hands || [[S[0] - 5, S[1] + 19], [S[0] + 6, S[1] + 19]];
  const leg = (f, col) => line([hip, joint(hip, [f[0], f[1] - 3], 12.5, 12.5, 1), [f[0], f[1] - 3]], col, 6.5) + line([[f[0] - 1, f[1] - 2], [f[0] + 4, f[1] - 2]], '#fff', 4.5);
  const arm = (h, col) => { const e = joint(S, h, 11, 11, -1); return line([S, e], col, 6) + line([e, h], COL.skin, 4.6) + `<circle cx="${h[0]}" cy="${h[1]}" r="3.200" fill="${COL.skin}"/>`; };
  const hair = who === 'short' ? '#4b2a1d' : '#1d1a22';
  const [hx, hy] = H, tail = who === 'short' ? `<path d="M${hx - 7} ${hy - 4}q-11 0-11 13q7 0 11-8z" fill="${hair}"/>` : '';
  const cap = helmet ? `<path d="M${hx - 11} ${hy - 1}q0-13 11.500-13t12 12z" fill="#ffc93c"/><path d="M${hx - 5} ${hy - 11}q3 4 3 9M${hx + 3} ${hy - 13}q3 5 3 11" stroke="#c98f12" stroke-width="1.600" fill="none"/>`
    : who === 'short' ? `<path d="M${hx - 9.6} ${hy + 3}q-3-14 9-14q9 0 9.500 8q-8 1-12-3q-1 6-6.500 9z" fill="${hair}"/>` : `<path d="M${hx - 9.6} ${hy + 1}q-2-13 9.500-13q10 0 10 9l-4-3l-3 3l-4-3l-3 4z" fill="${hair}"/>`;
  const drop = (k) => { const f = (phase * 1.4 + k) % 1; return `<path d="M0-4q4 5 0 6.500q-4-1.500 0-6.500z" transform="translate(${hx - 13 - 7 * f} ${hy - 8 + 14 * f})" fill="#2b9fe0" opacity="${1 - f}"/>`; };
  const mouth = effort > 0.5 ? `<path d="M${hx + 3} ${hy + 5.500}h4.500" stroke="#7a2d1a" stroke-width="2" stroke-linecap="round"/>` : `<path d="M${hx + 2} ${hy + 3.500}q3 3.500 5.500 0" fill="none" stroke="#7a2d1a" stroke-width="1.600" stroke-linecap="round"/>`;
  return `<g transform="translate(${p2([x, y])}) scale(${dir * s} ${s})">${tail}${arm(hands[0], far)}${leg(feet[0], '#2b3550')}${leg(feet[1], '#3b4870')}
    ${line([[hip[0], hip[1] - 2], S], shirt, 13)}<circle cx="${hx}" cy="${hy}" r="9.500" fill="${COL.skin}"/><circle cx="${hx + 3}" cy="${hy + 4}" r="3" fill="#e0533a" opacity="${0.7 * effort}"/><circle cx="${hx + 5}" cy="${hy - 0.5}" r="1.300" fill="${COL.ink}"/>${mouth}${cap}${arm(hands[1], shirt)}${effort > 0.5 ? drop(0) + drop(0.5) : ''}</g>`;
}

/** An arrow for strength: the more, the longer and thicker. f 0..1, (x, y) is its tail. */
function arrow(x, y, a, f, col, s = 1) {
  const w = (4 + 6 * f) * s, n = (18 + 38 * f) * s, h = (7 + 6 * f) * s, d = `M0 0H${n - h}M${n - h} ${-h}L${n} 0L${n - h} ${h}z`;
  return `<g transform="translate(${p2([x, y])}) rotate(${((a * 360) / TAU).toFixed(1)})" stroke-linejoin="round" stroke-linecap="round"><path d="${d}" stroke="#fff" stroke-width="${w + 5}" fill="#fff"/><path d="${d}" stroke="${col}" stroke-width="${w}" fill="${col}"/></g>`;
}

const cloud = (x, y, s = 1) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 0q-12 0-11-9t12-8q4-13 18-11t16 13q15-2 15 8t-13 7z" fill="#fff" opacity=".85"/>`;
const tree = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-3 0V-22H3V0z" fill="#7b4c2c"/><circle cy="-34" r="17" fill="#2f8a5b"/><path d="M-17-34a17 17 0 0 1 21-16.500a19 19 0 0 0-13 29a17 17 0 0 1-8-12.500z" fill="#58b074"/></g>`;
/** Outside: sky, hills and earth. The earth is dark enough for white words. clear: room for a display. */
const outside = (clear) => `<rect x="-900" y="-900" width="2200" height="1200" fill="url(#sky)"/>${clear ? '' : `<circle cx="352" cy="26" r="42" fill="#fff" opacity=".25"/><circle cx="352" cy="26" r="25" fill="#ffd45e"/>${cloud(40, 52)}${cloud(255, 44, 0.7)}`}
  <path d="M-900 205V150Q-600 95-350 145T60 138T330 146T700 132T1300 150V205z" fill="#9ad3c4"/><path d="M-900 205V175Q-500 140-200 176T180 170T520 172T1300 165V205z" fill="#79c2a4"/>`;
const earth = () => `<path d="M-900 ${GROUND}H1300V1500H-900z" fill="#6d452e"/><path d="M-900 ${GROUND}H1300v7H-900z" fill="#4c9a5b"/>`;
/** Inside: wall with a window, floor. */
const inside = () => `<rect x="-900" y="-900" width="2200" height="1200" fill="#f8dfae"/><path d="M-900 150H1300V205H-900z" fill="#efc98a"/><g transform="translate(290 22)"><rect x="-4" y="-4" width="86" height="70" rx="4" fill="#fff"/><rect width="78" height="62" fill="url(#sky)"/><path d="M0 62V46q20-14 40-4t38-6v26z" fill="#79c2a4"/><path d="M39 0v62M0 31h78" stroke="#fff" stroke-width="4"/></g><path d="M-900 ${GROUND}H1300V1500H-900z" fill="#8a5636"/><path d="M-900 ${GROUND}H1300v4H-900z" fill="#b5764b"/>`;
const flag = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0V-52" stroke="#fff" stroke-width="4" stroke-linecap="round"/><path d="M2-51q12-7 20 0t18 0v20q-10 6-19 0t-19 0z" fill="#ffc93c"/></g>`;
/** The names of the two ways, below the ground. */
const tags = (a, xa, b, xb) => word(xa, 226, a, 'tag') + word(xb, 226, b, 'tag');
const DEFS = '<defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1" gradientUnits="objectBoundingBox"><stop offset="0" stop-color="#6cc4e6"/><stop offset="1" stop-color="#e4f6f3"/></linearGradient></defs>';
