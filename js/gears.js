// The fourth station: gears. The first part is about directions (two, three, four wheels in a row),
// the second about sizes (count the teeth, strong or fast). A yellow wheel turns like the hands of a
// clock, a teal one the other way round.
const GEARS = {}, COG = { CW: '#ffc93c', CCW: '#46a3a8', STEEL: '#a9b4c8' };
{
  const polar = (x, y, r, a) => [x + r * Math.cos(a), y + r * Math.sin(a)];
  COG.polar = polar;
  COG.axle = (x, y, r = 5) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${COL.ink}"/><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r / 2.5}" fill="#fff"/>`;
  /** A gear with n teeth, r: middle of the teeth, a: how far it is turned. mark: a red spot that shows the turns. */
  COG.gear = (x, y, n, r, a, col, { mark, h = 3.4 } = {}) => {
    const u = TAU / n, pts = [];
    for (let i = 0; i < n; i++) for (const [f, d] of [[-0.3, -h - 0.6], [-0.15, h], [0.15, h], [0.3, -h - 0.6]]) pts.push(polar(x, y, r + d, a + (i + f) * u));
    return `<path d="M${pts.map(p2).join('L')}z" fill="${col}" stroke="${COL.ink}" stroke-width="2" stroke-linejoin="round"/>${r > 24 ? `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(r - 9).toFixed(1)}" fill="#fff" opacity=".28"/>` : ''}${mark ? `<circle cx="${polar(x, y, r - 8, a)[0].toFixed(1)}" cy="${polar(x, y, r - 8, a)[1].toFixed(1)}" r="4.500" fill="${COL.short}" stroke="#fff" stroke-width="1.500"/>` : ''}${COG.axle(x, y)}`;
  };
  /** The angle of a gear with m teeth that sits in direction d of a gear with n teeth turned by a: a tooth meets a gap. */
  COG.next = (a, n, d, m) => d + Math.PI - (0.5 - ((d - a) * n) / TAU) * (TAU / m);
  /** Angles of gears [x, y, teeth] when each one drives the next. */
  COG.angles = (list, a) => list.map((g, i) => { if (i) { const o = list[i - 1]; a = COG.next(a, o[2], Math.atan2(g[1] - o[1], g[0] - o[0]), g[2]); } return a; });
  /** A round arrow, dir 1: like the hands of a clock. */
  COG.round = (x, y, r, dir, w = 4) => {
    const from = -TAU / 4 - dir * 1.15, to = -TAU / 4 + dir * 0.85, e = polar(x, y, r, to), t = to + (dir * TAU) / 4, d = `M${p2(polar(x, y, r, from))}A${r} ${r} 0 0 ${dir > 0 ? 1 : 0} ${p2(e)}`, s = w * 1.9;
    const head = `M${p2(polar(...e, s * 1.5, t))}L${p2(polar(...e, s, t + TAU / 4))}L${p2(polar(...e, s, t - TAU / 4))}z`;
    return `<g fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="${d}" stroke="#fff" stroke-width="${w + 4}"/><path d="${head}" stroke="#fff" stroke-width="4"/><path d="${d}" stroke="${COL.ink}" stroke-width="${w}"/><path d="${head}" fill="${COL.ink}"/></g>`;
  };
  COG.wall = () => `<rect x="-900" y="-900" width="2200" height="1200" fill="#f8dfae"/><path d="M-900 168H1300V205H-900z" fill="#efc98a"/><path d="M-900 ${GROUND}H1300V1500H-900z" fill="#8a5636"/><path d="M-900 ${GROUND}H1300v4H-900z" fill="#b5764b"/>`;
  /** A child, left of an axle, turns it with a crank. */
  COG.child = (x, y, a, { effort = 0, q = 0, arm = 17, gap = 46 } = {}) => {
    const S = 1.25, foot = Math.min(GROUND, y + 54), mx = x - gap, h = polar(x, y, arm, a), hand = [(h[0] - mx) / S, (h[1] - foot) / S], [hx, hy] = p2(h).split(' ');
    return `${foot < GROUND ? `<path d="M${mx - 20} ${foot}h36V${GROUND}h-36z" fill="#8d5328"/><path d="M${mx - 20} ${foot}h36v3h-36z" fill="#e9bd83"/>` : ''}${person(mx, foot, 'short', { s: S, lean: 0.14 + (h[0] - x + arm) / 160, effort, phase: q, hands: [hand, hand] })}${line([[x, y], h], COL.ink, 7)}${line([[x, y], h], '#8b97ad', 3.5)}<circle cx="${hx}" cy="${hy}" r="6" fill="#d43f2a"/><circle cx="${hx}" cy="${hy}" r="4" fill="${COL.skin}"/>${COG.axle(x, y)}`;
  };
  COG.gauge = (w, f) => `${word(14, 15, w.short, 'dark', 'start')}<rect x="14" y="22" width="150" height="18" rx="6" fill="#fff" opacity=".6"/><rect x="14" y="22" width="${(150 * f).toFixed(1)}" height="18" rx="6" fill="${COL.short}"/>`;
  COG.count = (w, n) => `<rect x="12" y="4" width="118" height="30" rx="10" fill="#fff" opacity=".8"/>${word(24, 25, `${w.rounds}: ${n}`, '', 'start').replace('<text', `<text fill="${COL.ink}"`)}`;
  /** A stone on a rope that runs from a drum on (x, y) over a wheel under the ceiling. up: how high it hangs. */
  COG.hoist = (x, y, up, turn, drum = 10) => {
    const [px, py] = [345, 74], n = Math.atan2(py - y, px - x) - TAU / 4, foot = GROUND - up;
    return `<path d="M${px - 4}-900h8V${py}h-8z" fill="#8b97ad"/>${line([polar(x, y, drum, n), polar(px, py, 10, n)], '#7b4c2c', 3)}${line([[px + 10, py], [px + 10, foot - 30]], '#7b4c2c', 3)}<circle cx="${px}" cy="${py}" r="10" fill="${COL.wood}" stroke="${COL.woodDark}" stroke-width="3"/>${COG.axle(px, py, 3)}
      <path d="M${px + 10} ${(foot - 34).toFixed(1)}l16 8 8 16-4 10h-42l-4-14 10-14z" fill="#8b94a6"/><path d="M${px + 10} ${(foot - 34).toFixed(1)}l-16 6-10 14 4 14 12-18z" fill="#c3ccdb"/><circle cx="${x}" cy="${y}" r="${drum}" fill="${COL.wood}" stroke="${COL.woodDark}" stroke-width="3"/>${line([[x, y], polar(x, y, drum - 2, turn)], COL.woodDark, 3)}${COG.axle(x, y, 4)}`;
  };
  COG.bang = (x, y) => `<g transform="translate(${x} ${y})" stroke="${COL.short}" stroke-width="4" stroke-linecap="round"><path d="M0-10V-19M9-5l8-6M-9-5l-8-6M9 6l8 5M-9 6l-8 5"/></g>`;
  const number = (x, y, r, n) => `<circle cx="${x.toFixed(1)}" cy="${(y + r * 0.45).toFixed(1)}" r="9" fill="#fff"/>${word(x.toFixed(1), (y + r * 0.45 + 5).toFixed(1), n).replace('<text', `<text fill="${COL.ink}"`)}`;
  const star = (x, y, s) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0-10l3 6.500 7 .8-5.200 4.800 1.400 7L0 5.600l-6.200 3.500 1.400-7L-10-2.700l7-.8z" fill="${COL.short}" stroke="#fff" stroke-width="1.500" stroke-linejoin="round"/>`;
  /** Gears [x, y, teeth] that drive each other one after the other, every tooth k wide. */
  const row = (list, k, a, { live, numbers, arrows = live } = {}) => { const at = COG.angles(list, a); return list.map(([x, y, n], i) => { const r = n * k, dir = i % 2 ? -1 : 1; return COG.gear(x, y, n, r, at[i], live ? (dir > 0 ? COG.CW : COG.CCW) : i ? COG.STEEL : COG.CW) + (arrows || (!i && numbers) ? COG.round(x, y, r * 0.55, dir, 3.5) : '') + (numbers ? number(x, y, r, i + 1) : ''); }).join(''); };
  /** The turn of the first gear for which three equal gears fit into a triangle at all. */
  const tight = (n) => (-(0.25 - n / 12) * TAU) / n;

  // ================================================================ which way?

  GEARS.mesh = { T: 6, draw(q) { const a = 1.3 * q, g = [[160, 118, 16], [160 + 32 * 2.7, 118, 16]]; return `${COG.wall()}${row(g, 2.7, a, { live: q > 0 })}${COG.child(160, 118, a, { q })}`; } };

  const COUNT = { two: 2, three: 3, four: 4 };
  const line4 = (n, x = 112, y = 128) => Array.from({ length: n }, (_, i) => [x + i * 67.2, y, 14]);
  GEARS.row = {
    sizes: Object.keys(COUNT), COUNT, length: () => 4, cell: (x, w) => w.result[x],
    draw({ size, q }) { const n = COUNT[size] || 2, a = size ? 1.7 * Math.min(q, 4) : 0; return `${COG.wall()}${row(line4(n), 2.4, a, { live: size && q > 0, numbers: true })}${COG.child(112, 128, a, { q })}`; },
  };

  /** The toy wheel has to turn like the crank: that takes an odd number of gears. */
  GEARS.ferris = {
    outcome: (n) => (n % 2 ? 'works' : 'turned'), length: () => 4.2,
    draw({ board: n, q }) {
      const g = line4(n || 2, 100, 118), [x, y] = g[g.length - 1], a = n ? 1.2 * Math.min(q, 4.2) : 0, turn = n ? (n % 2 ? a : -a) : 0, R = 58;
      const cabins = [0, 1, 2, 3, 4, 5].map((i) => { const [cx, cy] = polar(x, y, R, turn + (i * TAU) / 6); return `<path d="M${(cx - 8).toFixed(1)} ${cy.toFixed(1)}h16l-3 13h-10z" fill="${['#d43f2a', '#1f62b5', '#2f8a5b'][i % 3]}"/>${line([[cx - 8, cy], [cx, cy - 6], [cx + 8, cy]], COL.ink, 1.8)}`; }).join('');
      return `${COG.wall()}${COG.round(40, 34, 20, 1, 5)}${line([[x, y], [x - 22, GROUND]], COL.woodDark, 6)}${line([[x, y], [x + 22, GROUND]], COL.woodDark, 6)}<circle cx="${x}" cy="${y}" r="${R}" fill="#fff" fill-opacity=".35" stroke="${COL.ink}" stroke-width="3"/>${[0, 1, 2].map((i) => line([polar(x, y, R, turn + (i * TAU) / 6), polar(x, y, -R, turn + (i * TAU) / 6)], '#6b7690', 2)).join('')}${cabins}${COG.axle(x, y, 7)}
        ${row(g, 2.4, a, { live: n && q > 0 })}${COG.child(100, 118, a, { q })}`;
    },
  };

  {
    const N = 14, K = 2.6, R = N * K, A = [174, 142], B = [174 + 2 * R, 142], C = [174 + R, 142 - R * Math.sqrt(3)];
    GEARS.ring = {
      T: 5.4,
      draw(q) {
        const lift = 24 * (1 - clamp((q - 1.6) / 1.4)), a = tight(N) + 1.5 * (Math.min(q, 3) - 3) + (q > 3 && q < 5.2 ? 0.035 * Math.sin(q * 20) : 0), jam = q >= 3, at = COG.angles([[...A, N], [...B, N], [...C, N]], a);
        const free = !jam && q > 0;
        return `${COG.wall()}${COG.gear(...A, N, R, at[0], COG.CW)}${COG.gear(...B, N, R, at[1], jam ? COG.STEEL : COG.CCW)}${COG.gear(C[0], C[1] - lift, N, R, lift ? COG.angles([[...A, N], [...B, N], [...C, N]], tight(N))[2] : at[2], COG.STEEL)}${free ? COG.round(...A, 20, 1, 3.5) + COG.round(...B, 20, -1, 3.5) : ''}${number(...A, R, 1)}${number(...B, R, 2)}${number(C[0], C[1] - lift, R, 3)}${jam ? COG.bang(C[0], 142 - R * 0.58) : ''}${COG.child(...A, a, { q, effort: jam ? 1 : 0 })}`;
      },
    };
  }

  // ================================================================ small and big
  {
    const K = 2.6, TEETH = { small: 8, middle: 16, big: 24 }, X = 280, Y = 122;
    GEARS.teeth = {
      sizes: Object.keys(TEETH), TEETH, turns: (x) => TEETH[x] / 8, length: () => 4, cell: (x, w) => w.result[x],
      draw({ size, q, w }) {
        const n = TEETH[size || 'small'], a = size ? TAU * clamp(q / 3.8) : 0, g = [[X - (n + 8) * K, Y, n], [X, Y, 8]], b = COG.angles(g, a), b0 = COG.angles(g, 0);
        return `${COG.wall()}${COG.gear(...g[0], n * K, a, COG.CW, { mark: n > 8 })}${COG.gear(X, Y, 8, 8 * K, b[1], COG.CCW)}${line([[X, Y], polar(X, Y, 40, b[1] - b0[1] - TAU / 4)], COL.long, 5)}${COG.axle(X, Y)}${COG.child(g[0][0], Y, a - TAU / 4, { q })}${COG.count(w, size ? Math.floor((a / TAU) * this.turns(size) + 0.001) : 0)}`;
      },
    };
  }
  {
    const K = 2.2, TEETH = { small: 8, middle: 12, big: 24 }, X = 272, Y = 142, RISE = 63;
    /** f: how far the stone is up, 0 to 1. The big gear with the drum turns once for the whole way. */
    const scene = (n, f, o) => { const x = X - (n + 24) * K, a = (f * TAU * 24) / n, at = COG.angles([[x, Y, n], [X, Y, 24]], a); return `${COG.wall()}${COG.gear(x, Y, n, n * K, at[0], '#e8735f')}${COG.gear(X, Y, 24, 24 * K, at[1], COG.STEEL)}${COG.hoist(X, Y, RISE * f, at[1])}${COG.child(x, Y, a, o)}`; };
    GEARS.driver = {
      sizes: Object.keys(TEETH), TEETH, force: { small: 1 / 3, middle: 1 / 2, big: 1 }, turns: { small: 3, middle: 2, big: 1 }, length: (x) => (1.8 * 24) / TEETH[x], cell: (x, w) => w.result[x],
      draw({ size, q, w }) { const f = size ? clamp(q / this.length(size)) : 0, busy = f > 0 && f < 1; return `${scene(TEETH[size || 'small'], f, { q, effort: busy ? this.force[size] : 0 })}${COG.gauge(w, size ? this.force[size] : 0)}`; },
    };
    const SIZE = [0, 8, 12, 24];
    GEARS.mill = {
      force: (b) => (SIM.LOAD * SIZE[b]) / 24, outcome(b, { can }) { return this.force(b) > can ? 'heavy' : 'works'; }, length(b, o) { return this.outcome(b, o) === 'works' ? 5.4 : 2.4; },
      draw({ board: b, q, can, w }) {
        const out = b && this.outcome(b, { can }), busy = b && q > 0 && q < this.length(b, { can });
        return `${scene(SIZE[b || 1], !b ? 0 : out === 'works' ? clamp(q / 5.4) : 0.03 * Math.sin(clamp(q / 2.4) * Math.PI), { q, effort: busy ? (out === 'heavy' ? 1 : 0.3) : 0 })}${LIFT.meter({ need: b ? this.force(b) : 0, can, w, sec: 0 })}`;
      },
    };
  }
  {
    const K = 2.4, TEETH = { small: 8, middle: 14, big: 24 }, Y = 128;
    GEARS.between = {
      sizes: Object.keys(TEETH), TEETH, length: () => 4, cell: (x, w) => w.result[x], list: (n) => { const x = 112; return [[x, Y, 12], [x + (12 + n) * K, Y, n], [x + (24 + 2 * n) * K, Y, 12]]; },
      draw({ size, q, w }) {
        const g = this.list(TEETH[size || 'small']), a = size ? TAU * clamp(q / 3.8) : 0, at = COG.angles(g, a), at0 = COG.angles(g, 0), [x] = g[2];
        return `${COG.wall()}${g.map((o, i) => COG.gear(...o, o[2] * K, at[i], [COG.CW, COG.CCW, COG.CW][i])).join('')}${line([[x, Y], polar(x, Y, 44, at[2] - at0[2] - TAU / 4)], COL.long, 5)}${COG.axle(x, Y)}${COG.child(g[0][0], Y, a - TAU / 4, { q })}${COG.count(w, size ? Math.floor(a / TAU + 0.001) : 0)}`;
      },
    };
  }

  // ================================================================ gears in everyday life
  {
    // 8 teeth drive 24, and on the same axle 8 drive 32: 3 times 4 makes 12
    const K = 1.6, A = [226, 52, 8], B = [277, 52, 24], C = [277, 52, 8], D = [277 - 45, 52 + 45.4, 32];
    GEARS.clock = {
      T: 8, RATIO: (24 / 8) * (32 / 8), D,
      draw(q) {
        const a = (2 * TAU * Math.min(q, 8)) / 8, b = COG.next(a, 8, 0, 24), d = Math.atan2(D[1] - C[1], D[0] - C[0]), e = COG.next(b, 8, d, 32), cx = 96, cy = 112, h = a / 12;
        const marks = Array.from({ length: 12 }, (_, i) => line([polar(cx, cy, 60, (i * TAU) / 12), polar(cx, cy, i % 3 ? 55 : 49, (i * TAU) / 12)], COL.ink, i % 3 ? 2 : 4)).join('');
        return `${COG.wall()}<circle cx="${cx}" cy="${cy}" r="72" fill="${COL.woodDark}"/><circle cx="${cx}" cy="${cy}" r="65" fill="#fff"/>${marks}${line([[cx, cy], polar(cx, cy, 34, h - TAU / 4)], COL.long, 8)}${line([[cx, cy], polar(cx, cy, 52, a - TAU / 4)], COL.short, 5)}${COG.axle(cx, cy, 6)}
          <rect x="166" y="4" width="166" height="188" rx="16" fill="#fff" opacity=".5"/>${COG.gear(...D, 32 * K, e, '#7fa8dc', { h: 2.4 })}${COG.gear(B[0], B[1], 24, 24 * K, b, COG.STEEL, { h: 2.4 })}${COG.gear(C[0], C[1], 8, 8 * K, b, '#c3ccdb', { h: 2.4 })}${COG.gear(A[0], A[1], 8, 8 * K, a, '#e8735f', { h: 2.4 })}`;
      },
    };
  }
  {
    const n = 12, k = 2.7, d = 2 * n * k, ITEMS = {
      pair: { g: [[150, 118, 16], [150 + 32 * k, 118, 16]], star: 1, kind: 'other' },
      mixed: { g: [[92, 128, 18], [92 + 26 * k, 128, 8], [92 + 48 * k, 128, 14]], star: 2, kind: 'alike' },
      square: { g: [[165, 72, n], [165 + d, 72, n], [165 + d, 72 + d, n], [165, 72 + d, n]], star: 2, kind: 'alike' },
      triangle: { g: [[168, 148, n], [168 + d, 148, n], [168 + d / 2, 148 - (d * Math.sqrt(3)) / 2, n]], star: 2, kind: 'stuck' },
      four: { g: [0, 1, 2, 3].map((i) => [103 + i * d, 120, n]), star: 3, kind: 'other' },
      snake: { g: [0, 1, 2, 3, 4].map((i) => [92 + i * d * 0.83, i % 2 ? 90 : 90 + d * 0.558, n]), star: 4, kind: 'alike' },
    };
    GEARS.ways = {
      T: 3.4, items: Object.fromEntries(Object.entries(ITEMS).map(([key, v]) => [key, v.kind])), kinds: ['alike', 'other', 'stuck'], ITEMS,
      /** The gears only turn after the right answer. */
      draw(key, pick, q = 0) {
        const { g, star: s, kind } = ITEMS[key], on = pick === kind && q > 0, stuck = kind === 'stuck', a = (stuck ? tight(n) : 0) + (on ? (stuck ? (q < 3.2 ? 0.04 * Math.sin(q * 20) : 0) : 1.4 * q) : 0), [x, y, m] = g[s];
        return `${COG.wall()}${row(g, k, a, { live: on && !stuck })}${on ? '' : COG.round(g[0][0], g[0][1], g[0][2] * k * 0.55, 1, 3.5)}${star(x, y, m * k > 30 && !(on && !stuck) ? 1.5 : 1)}${on && stuck ? COG.bang(168 + d / 2, 148 - d * 0.29) : ''}`;
      },
    };
  }
  GEARS.notes = () => GEARS.row.draw({ size: 'three', q: 3 });
}
