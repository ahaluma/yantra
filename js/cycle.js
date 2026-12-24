// Station twelve: the bicycle. One drawing of a real bicycle serves all pages: whole, in parts, close
// up and small with a child on it. Its wheels stand on y = 200, the numbers below are its measures.
const CYCLE = {};
{
  const { polar } = COG, FRAME = '#2f8a5b', DARK = '#1f6641', STEEL = '#8b97ad', LIGHT = '#c3ccdb', RUBBER = '#22304a';
  const R = 46, REAR = [128, 154], FRONT = [276, 154], PEDAL = [188, 162], CRANK = 16, SEAT = [165, 84], RING = 22, COGS = { fast: 9, normal: 12, easy: 20 };
  const deg = (a) => ((a * 360) / TAU).toFixed(1), smooth = (k) => k * k * (3 - 2 * k);
  const curve = (d, col, w) => `<path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  /** How often the back wheel turns when the pedals turn once. */
  CYCLE.ratio = (gear) => RING / COGS[gear];

  /** A wheel turned by a. flat: how far the tyre is pressed in at the ground. */
  const wheel = ([x, y], a, flat = 0) => {
    const w = Math.sqrt(R * R - (R - flat) ** 2), tyre = flat ? `<path d="M${-w} ${R - flat}A${R - 3} ${R - 3} 0 1 1 ${w} ${R - flat}q9-2 3 2h${-2 * w - 6}q-6-4 3-2z" fill="none" stroke="${RUBBER}" stroke-width="6" stroke-linejoin="round"/>` : `<circle r="${R - 3}" fill="none" stroke="${RUBBER}" stroke-width="6"/>`;
    const spokes = Array.from({ length: 20 }, (_, i) => { const t = (i * TAU) / 20; return `M${p2(polar(0, 0, 4, t + (i % 2 ? 1.3 : -1.3)))}L${p2(polar(0, 0, R - 9, t))}`; }).join('');
    return `<g transform="translate(${x} ${y})"><circle r="${R - 6}" fill="#fff" opacity=".22"/>${tyre}<g transform="rotate(${deg(a)})"><path d="${spokes}" stroke="${STEEL}" stroke-width="1"/><circle r="${R - 8}" fill="none" stroke="${LIGHT}" stroke-width="4"/><path d="M0 ${-R + 9}v7" stroke="${RUBBER}" stroke-width="2.500"/><path d="M-6 21h12v5h-12z" fill="#ff8a1f"/></g><circle r="5" fill="${STEEL}" stroke="${COL.ink}" stroke-width="1.500"/></g>`;
  };
  const crank = (p, col) => { const e = polar(...PEDAL, CRANK, p); return `${line([PEDAL, e], col, 5)}<path d="M${(e[0] - 8).toFixed(1)} ${(e[1] - 2.5).toFixed(1)}h16v5h-16z" fill="${COL.ink}"/>`; };
  const nut = ([x, y], r = 3.4) => `<path d="M${[0, 1, 2, 3, 4, 5].map((i) => p2(polar(x, y, r, (i * TAU) / 6))).join('L')}z" fill="${LIGHT}" stroke="${COL.ink}" stroke-width="1"/><circle cx="${x}" cy="${y}" r="${r * 0.45}" fill="${COL.ink}"/>`;

  /** A gear with fine teeth that fit into the chain. */
  const gearwheel = ([x, y], n, r, a) => `<path d="M${Array.from({ length: n }, (_, i) => [[-0.34, -1.8], [-0.14, 2], [0.14, 2], [0.34, -1.8]].map(([f, h]) => p2(polar(x, y, r + h, a + ((i + f) * TAU) / n))).join('L')).join('L')}z" fill="#ffc93c" stroke="${COL.ink}" stroke-width=".9" stroke-linejoin="round"/>${r > 12 ? [0, 1, 2, 3, 4].map((i) => { const h = polar(x, y, r * 0.62, a + (i * TAU) / 5); return `<circle cx="${h[0].toFixed(1)}" cy="${h[1].toFixed(1)}" r="2.600" fill="#c98f12"/>`; }).join('') : ''}`;

  /** The bicycle. p: turn of the pedals, c: turn of the wheels, gear: gear at the back, pull: brake lever 0..1.
   *  see: the parts that stay bright, all others fade. flat: missing air. who: a child that rides it. */
  const bike = ({ p = 0, c = 0, gear = 'normal', pull = 0, see, dim = 0.16, flat = 0, who, effort = 0, q = 0, lean = 0.4, lamp = false } = {}) => {
    const n = COGS[gear], r = (17 * n) / RING, on = (part, s) => (see && !see.includes(part) ? `<g opacity="${dim}">${s}</g>` : s), P = 3.9, foot = (z) => { const f = polar(...PEDAL, CRANK, p + z); return [f[0] / P, (f[1] - 3) / P]; };
    const chain = [{ x: REAR[0], y: REAR[1], r, s: 1 }, { x: PEDAL[0], y: PEDAL[1], r: 17, s: 1 }], head = [247, 92], lever = [mix(229, 230, pull), mix(86, 78, pull)];
    const guard = ([x, y], a, b) => `<path d="M${p2(polar(x, y, R + 4, a))}A${R + 4} ${R + 4} 0 0 1 ${p2(polar(x, y, R + 4, b))}" fill="none" stroke="${DARK}" stroke-width="3.500" stroke-linecap="round"/>`;
    return `<g transform="translate(0 ${flat})">${on('rear', wheel(REAR, c, flat))}${on('front', wheel(FRONT, c, flat))}${on('pedals', crank(p + Math.PI, '#5d6a84'))}
      ${on('frame', `${guard(REAR, -2.9, -0.75)}${guard(FRONT, -2.3, -0.5)}<path d="M94 98H160" stroke="${COL.ink}" stroke-width="3.500" stroke-linecap="round"/><path d="M108 98L${p2(REAR)}" stroke="${COL.ink}" stroke-width="2"/><path d="M84 100h7v12h-7z" fill="#d43f2a"/>${line([REAR, [171, 104]], FRAME, 3.6)}${line([REAR, PEDAL], FRAME, 4.5)}${line([PEDAL, [168, 94]], FRAME, 6.5)}${line([[171, 106], [246, 96]], FRAME, 6.5)}${line([PEDAL, [250, 107]], FRAME, 7.5)}${curve(`M251 111L258 131Q263 146 ${p2(FRONT)}`, FRAME, 5)}${line([[245, 88], [251, 111]], DARK, 9)}`)}
      ${on('seat', `${line([[168, 94], SEAT], LIGHT, 4.5)}<path d="M141 77q2-6 12-5 20 4 34 3 6 1 4 5-10 5-24 5-6 5-18 4-9-3-8-12z" fill="${COL.ink}"/>${line([[163, 95], [174, 97]], COL.ink, 5.5)}${nut([175, 97.5], 3.2)}`)}
      ${on('bars', `${line([[245, 88], [241, 70]], LIGHT, 5)}${line([[241, 70], [250, 68], [246, 71], [228, 74]], LIGHT, 4)}${line([[236, 73], [222, 76]], COL.ink, 7.5)}`)}
      ${on('bell', `<path d="M244 65a7 7 0 0 1 14 0z" fill="#ffc93c" stroke="${COL.ink}" stroke-width="1.500"/><path d="M243 66h16" stroke="${COL.ink}" stroke-width="2"/>${line([[246, 66], [239, 61]], COL.ink, 2.4)}<circle cx="239" cy="61" r="1.800" fill="${COL.ink}"/>`)}
      <g opacity="${see && !see.includes('frame') ? dim : 1}">${lamp ? '<path d="M266 94L400 70V200H330z" fill="#ffe08a" opacity=".45"/>' : ''}<path d="M253 88h9q6 5 0 11h-9z" fill="${COL.ink}"/><path d="M262 88q7 5 0 11z" fill="#ffe08a"/></g>
      ${on('brake', `${curve('M240 76Q262 72 262 92T257 106', COL.ink, 1.8)}${line([[241, 76], lever], STEEL, 3.4)}<circle cx="241" cy="76" r="2.600" fill="${COL.ink}"/>${line([[254, 108], [mix(257, 259, pull), mix(122, 123, pull)]], LIGHT, 4)}<g transform="translate(${mix(256.500, 258.500, pull)} ${mix(121, 122, pull)}) rotate(-31)"><path d="M-10-3.500h20v7h-20z" fill="${pull > 0.5 ? '#d43f2a' : COL.ink}"/></g>`)}
      ${on('chain', BELT.band(chain, p * 17, { chain: true }))}${on('rearcog', gearwheel(REAR, n, r, (p * RING) / n) + nut(REAR))}
      ${on('pedals', gearwheel(PEDAL, RING, 17, p) + crank(p, LIGHT) + `<circle cx="${PEDAL[0]}" cy="${PEDAL[1]}" r="4" fill="${COL.ink}"/>`)}
      ${who ? person(0, 0, who, { s: P, hip: [163 / P, 76 / P], lean, feet: [foot(Math.PI), foot(0)], hands: [[232 / P, 73 / P], [230 / P, 73 / P]], helmet: true, effort, phase: q }) : ''}</g>`;
  };
  CYCLE.bike = bike;
  /** A small one whose back wheel touches the ground at (x, y). */
  const small = (x, y, s, tilt, o) => `<g transform="translate(${p2([x, y])}) rotate(${deg(tilt)}) scale(${s}) translate(${-REAR[0]} -200)">${bike(o)}</g>`;
  /** Looks closer: point f of the picture comes to the middle, z times as large. k 0..1 is the way there. */
  const look = (s, f, z, k, to = [200, 74]) => { const Z = mix(1, z, k); return `<g transform="translate(${(mix(0, to[0] - f[0] * z, k)).toFixed(1)} ${(mix(0, to[1] - f[1] * z, k)).toFixed(1)}) scale(${Z.toFixed(3)})">${s}</g>`; };
  /** The bicycle hangs on two ropes, so that everything can turn. */
  const hung = (o) => `<g transform="translate(0 -16)">${curve('M166-900V76M246-900V72', '#7b4c2c', 3)}${bike(o)}</g>`;
  /** A place that slides by. d: how far. */
  const road = (d) => `${outside(true)}${[0, 1, 2, 3].map((i) => tree(((i * 170 - d * 0.6) % 680 + 680) % 680 - 120, 202, 0.9)).join('')}${earth()}<path d="M-900 ${GROUND}H1300v12H-900z" fill="#5d6a84"/><path d="M-900 ${GROUND + 6}H1300" stroke="#fff" stroke-width="2.500" stroke-dasharray="26 24" stroke-dashoffset="${(d % 50).toFixed(1)}"/>`;
  /** A magnifying glass: a round picture that belongs to the point f. */
  const glass = (x, y, r, f, s) => { const a = Math.atan2(f[1] - y, f[0] - x); return `${line([polar(x, y, r, a), f], COL.ink, 3)}<circle cx="${f[0]}" cy="${f[1]}" r="7" fill="none" stroke="${COL.ink}" stroke-width="3"/><circle cx="${x}" cy="${y}" r="${r}" fill="#fff"/><g transform="translate(${x} ${y})">${s}</g><circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${COL.ink}" stroke-width="4"/>`; };

  // ================================================================ the parts
  {
    const VIEW = { pedals: [['pedals'], [188, 150], 2.3], chain: [['chain', 'pedals', 'rearcog'], [160, 142], 2.1], wheels: [['rear', 'front'], [202, 138], 1.25], brake: [['brake', 'front', 'bars'], [250, 84], 2.2] };
    CYCLE.parts = {
      sizes: Object.keys(VIEW), length: () => 5, cell: (s, w) => w.result[s],
      draw({ size, q }) {
        if (!size) return `${COG.wall()}${hung()}`;
        const [see, f, z] = VIEW[size], p = 1.5 * q, stop = size === 'brake', t = Math.min(q, 5), k = stop ? clamp((t - 2) / 0.4) : 0;
        // The brake takes the turn out of the front wheel within one and a half seconds
        const c = stop ? 4 * (t < 2.2 ? t : 2.2 + 0.75 * (1 - (1 - clamp((t - 2.2) / 1.5)) ** 2)) : p * CYCLE.ratio('normal');
        return `${COG.wall()}${look(hung({ p: stop ? 0 : p, c, pull: k, see }), f, z, smooth(clamp(q / 0.8)))}`;
      },
    };
  }
  {
    const STEPS = [['pedals', [188, 199], 'foot'], ['pedals', [238, 178], 'ring'], ['chain', [156, 124], 'chain'], ['rear', [98, 92], 'wheel']], LONG = 2.4;
    CYCLE.path = {
      T: 11.5,
      draw(q, w) {
        const i = Math.min(4, Math.floor(q / LONG)), p = 1.3 * q, c = p * CYCLE.ratio('normal'), see = i < 4 ? [...new Set(STEPS.slice(0, i + 1).map((s) => s[0])), ...(i > 1 ? ['rearcog'] : [])] : null, e = polar(...PEDAL, CRANK, p), down = Math.cos(p) > 0;
        const shoe = `${line([[e[0] - 6, e[1] - 22], [e[0] - 4, e[1] - 9]], COL.skin, 8)}<path d="M${e[0] - 11} ${e[1] - 12}h11q10 4 12 9h-23z" fill="${COL.short}"/>${down ? arrow(e[0] + 26, e[1] - 34, TAU / 4, 0.35, COL.short, 0.8) : ''}`;
        const tag = ([, [x, y], name], n) => { const s = `${n + 1} ${w[name]}`, b = wide(s) * 6.3 + 14; return `<rect x="${x - b / 2}" y="${y - 12}" width="${b}" height="19" rx="9.500" fill="#fff" stroke="${COL.ink}" stroke-width="1.500"/>${word(x, y + 2, s).replace('<text', `<text style="font-size:12px" fill="${COL.ink}"`)}`; };
        return `${COG.wall()}${look(`${hung({ p, c, see, dim: 0.22 })}<g transform="translate(0 -16)">${shoe}</g>${STEPS.slice(0, i + 1).map(tag).join('')}`, [178, 126], 1.45, 1, [200, 92])}`;
      },
    };
  }

  // ================================================================ riding
  {
    const S = 0.46, hill = -0.27;
    const trailer = (d) => `<g transform="translate(-112 0)"><path d="M-6-22H112" stroke="${COL.ink}" stroke-width="3"/><path d="M-34-48h72v28h-72z" fill="${COL.wood}" stroke="${COL.woodDark}" stroke-width="3"/>${[-20, 2, 24].map((x) => `<ellipse cx="${x}" cy="-54" rx="13" ry="10" fill="#e8622a"/><path d="M${x}-64v-5" stroke="${FRAME}" stroke-width="4"/>`).join('')}<circle cx="2" cy="-15" r="13" fill="#fff" stroke="${COL.ink}" stroke-width="4"/>${line([polar(2, -15, 11, d / 15), polar(2, -15, -11, d / 15)], STEEL, 2)}</g>`;
    const wind = (q) => [0, 1, 2].map((i) => { const x = ((q * 90 + i * 150) % 420) - 60; return curve(`M${x.toFixed(1)} ${20 + i * 34}h64q14 0 14-9t-10-7`, '#fff', 4); }).join('');
    const PLACES = {
      up: { tilt: hill, x: 40, y: 196 }, flat: { x: 40 }, light: { x: 60 }, down: { tilt: -hill, x: 40, y: 96 }, load: { x: 122 }, tail: { x: 40 },
    };
    CYCLE.shift = {
      T: 2.3, RATE: { easy: 3.2, fast: 2 }, items: { up: 'easy', flat: 'fast', light: 'easy', down: 'fast', load: 'easy', tail: 'fast' }, kinds: ['easy', 'fast'],
      /** How far the child gets in the time: one turn of the pedals brings more in the fast gear. */
      way(kind, q) { return this.RATE[kind] * CYCLE.ratio(kind) * R * S * q; },
      draw(k, pick, q = 0) {
        const kind = this.items[k], go = pick === kind ? Math.min(q, this.T) : 0, { tilt = 0, x, y = GROUND } = PLACES[k], d = this.way(kind, go), p = this.RATE[kind] * go, up = (n) => y + Math.tan(tilt) * (n - x);
        const ground = tilt ? `<path d="M-900 ${up(-900)}L1300 ${up(1300)}V1500H-900z" fill="#6d452e"/>${line([[-900, up(-900)], [1300, up(1300)]], '#5d6a84', 9)}` : `${earth()}<path d="M-900 ${GROUND}H1300v12H-900z" fill="#5d6a84"/>`;
        const lamp = k === 'light' ? `<path d="M314 ${GROUND}V60" stroke="${COL.ink}" stroke-width="6"/><rect x="299" y="8" width="30" height="66" rx="8" fill="${COL.ink}"/>${[['#d43f2a', !go], ['#ffc93c', false], ['#58d07a', go]].map(([col, on], i) => `<circle cx="314" cy="${20 + i * 21}" r="8" fill="${on ? col : '#5d6a84'}"/>`).join('')}` : '';
        const at = [x + d * Math.cos(tilt), y - 4 + d * Math.sin(tilt)];
        return `${outside(true)}${k === 'tail' ? wind(q) : ''}${ground}${lamp}${k === 'load' ? `<g transform="translate(${p2(at)})">${trailer(d)}</g>` : ''}${small(...at, S, tilt, { p, c: d / (R * S), gear: kind === 'easy' ? 'easy' : 'fast', who: 'long', q })}`;
      },
    };
  }
  {
    // The gear at the back has slanted teeth inside. The wheel carries little hooks that a spring pushes outwards.
    const N = 12, U = TAU / N, OUT = 58, DEEP = 46, LOW = 38;
    const ratchet = (ring, hub, drive) => {
      const rel = (((hub - ring) % U) + U) % U / U, tip = mix(DEEP - 1.5, LOW - 1.5, rel);
      const inner = Array.from({ length: N }, (_, i) => `${i ? 'L' : 'M'}${p2(polar(0, 0, DEEP, ring + i * U))}L${p2(polar(0, 0, LOW, ring + (i + 1) * U - 0.001))}`).join('');
      const outer = Array.from({ length: 24 }, (_, i) => [[-0.3, 0], [-0.13, 7], [0.13, 7], [0.3, 0]].map(([f, h]) => p2(polar(0, 0, OUT + h, ring + ((i + f) * TAU) / 24))).join('L')).join('L');
      const hooks = [0, 1, 2].map((i) => { const a = hub + (i * TAU) / 3; return `<path d="M${p2(polar(0, 0, tip, a + 0.02))}L${p2(polar(0, 0, 30, a + 0.62))}L${p2(polar(0, 0, 21, a + 0.5))}z" fill="${COL.short}" stroke="${COL.ink}" stroke-width="2" stroke-linejoin="round"/>`; }).join('');
      return `<path d="M${outer}z${inner}z" fill="#ffc93c" fill-rule="evenodd" stroke="${COL.ink}" stroke-width="2" stroke-linejoin="round"/><circle r="27" fill="${LIGHT}" stroke="${COL.ink}" stroke-width="2"/>${hooks}<circle r="7" fill="${COL.ink}"/>${line([polar(0, 0, 11, hub + 0.9), polar(0, 0, 22, hub + 0.9)], COL.ink, 3)}${drive ? COG.round(0, 0, 17, 1, 3) : ''}`;
    };
    CYCLE.freewheel = {
      sizes: ['push', 'rest'], length: () => 4.5, cell: (s, w) => w.result[s],
      /** Turns of the gear at the back and of the wheel. */
      turns(size, q) { const t = size ? Math.min(q, 4.5) : 0, start = Math.min(t, 0.8), a = 2.2; return size === 'rest' ? [a * (start - (start * start) / 1.6), a * t] : [a * t, a * t]; },
      draw({ size, q }) {
        const [ring, hub] = this.turns(size, q), s = 0.5, X = 206, p = (ring * COGS.normal) / RING;
        return `${road(hub * R * s * 1.6)}${small(X, GROUND + 3, s, 0, { p, c: hub, who: 'short', q })}${glass(96, 14, 72, [X, GROUND + 3 - R * s], ratchet(ring, hub, false))}`;
      },
    };
  }
  {
    const AIR = { flat: 11, soft: 5, full: 0 }, WAY = { flat: 34, soft: 96, full: 190 }, S = 0.52, X = 46;
    CYCLE.tyre = {
      sizes: Object.keys(AIR), AIR, WAY, length: (s) => 1.4 + WAY[s] / 70, cell: (s, w) => w.result[s],
      draw({ size, q }) {
        const T = size ? this.length(size) : 1, k = size ? clamp(q / T) : 0, d = size ? WAY[size] * (1 - (1 - k) ** 2) : 0;
        return `${road(0)}${flag(X, GROUND + 3, 0.7)}${d ? line([[X, GROUND + 6], [X + d, GROUND + 6]], '#ffc93c', 6) : ''}${small(X + d, GROUND + 2, S, 0, { c: d / (R * S), flat: size ? AIR[size] : 0, who: 'long', p: 0 })}`;
      },
    };
  }

  // ================================================================ riding safely
  {
    const PULL = { none: 0, soft: 0.6, hard: 1 }, STOP = { none: Infinity, soft: 205, hard: 70 }, V = 125, S = 0.46, X = 20, BALL = 344, NOSE = (FRONT[0] + R - REAR[0]) * S;
    /** The rim from the front, between the two pads. */
    const pads = (k, hot) => { const gap = 17 - 8 * k; return `<path d="M-9-72h18V30q-9 8-18 0z" fill="${RUBBER}"/><path d="M-9-72h18V10H-9z" fill="${LIGHT}" stroke="${COL.ink}" stroke-width="2"/>${[-1, 1].map((s) => `<g transform="scale(${s} 1)">${line([[gap + 13, 46], [gap + 13, -40]], STEEL, 7)}<path d="M${gap} -26h12v28h-12z" fill="${hot ? COL.short : COL.ink}"/><circle cx="${gap + 13}" cy="46" r="5" fill="${COL.ink}"/></g>${k ? arrow(s * (gap + 42), -12, s > 0 ? Math.PI : 0, 0.02 + 0.3 * k, COL.short, 0.7) : ''}`).join('')}`; };
    CYCLE.braking = {
      sizes: Object.keys(PULL), STOP, GAP: BALL - 9 - X - NOSE, length: () => 3.8, cell: (s, w) => w.result[s],
      way(size, q) { const D = STOP[size]; if (D === Infinity) return V * q; const T = (2 * D) / V, k = clamp(q / T); return D * (1 - (1 - k) ** 2); },
      draw({ size, q }) {
        const d = size ? this.way(size, q) : 0, k = size && q > 0 ? PULL[size] : 0, hit = size === 'none' ? Math.max(0, d - this.GAP) : 0, roll = hit * 1.7, live = size && k && d < STOP[size] - 0.5;
        const ball = `<g transform="translate(${(BALL + roll).toFixed(1)} ${GROUND - 6}) rotate(${deg(roll / 9)})"><circle r="9" fill="#fff" stroke="${COL.ink}" stroke-width="2"/><path d="M-9 0A9 9 0 0 1 0-9V9A9 9 0 0 1-9 0z" fill="${COL.short}"/></g>`;
        return `${road(0)}${ball}${small(X + d, GROUND + 3, S, 0, { c: d / (R * S), pull: k, who: 'short', q })}${size ? glass(330, 28, 56, [X + d + (258 - REAR[0]) * S, GROUND + 3 - 78 * S], `<clipPath id="lens"><circle r="54"/></clipPath><g clip-path="url(#lens)">${pads(k, live)}</g>`) : ''}`;
      },
    };
  }
  {
    CYCLE.balance = {
      sizes: ['still', 'ride'], length: () => 5, cell: (s, w) => w.result[s],
      /** Lean to the side and turn of the handlebars, both in radians. */
      tilt(size, q) { const t = Math.min(q, 5); return size === 'still' ? [0.24 * clamp((t - 0.6) / 1.2) ** 2, 0] : size === 'ride' ? [0.075 * Math.sin(3.1 * t), 0.5 * Math.sin(3.1 * t - 0.5)] : [0, 0]; },
      draw({ size, q }) {
        const [a, s] = this.tilt(size, q), run = size === 'ride' ? q : 0, out = size === 'still' ? clamp((q - 1.1) / 0.6) : 0, p = run * 4, X = 200, Y = GROUND + 14, wide = 4.5 + 17 * Math.abs(Math.sin(s));
        const leg = (d, up) => line([[d * 11, -78], [d * 20, -58 + up / 2], [d * 15, -34 + up]], d > 0 ? '#3b4870' : '#2b3550', 12) + line([[d * 13, -30 + up], [d * 19, -30 + up]], '#fff', 9), step = line([[11, -78], [mix(20, 34, out), -48], [mix(15, 44, out), mix(-34, -7, out)]], '#3b4870', 12) + line([[mix(13, 42, out), mix(-30, -4, out)], [mix(19, 50, out), mix(-30, -4, out)]], '#fff', 9);
        const far = (k) => 118 + (Y + 40 - 118) * k * k, dash = Array.from({ length: 7 }, (_, i) => { const k = (((i + run * 1.8) / 7) % 1), e = Math.min(1, k + 0.06), w = (n) => 1 + 7 * n * n; return `<path d="M${X - w(k)} ${far(k)}H${X + w(k)}L${X + w(e)} ${far(e)}H${X - w(e)}z" fill="#fff"/>`; }).join('');
        const grip = (d) => [d * 38 * Math.cos(s * 0.6), -104 + d * 8 * Math.sin(s)];
        return `${outside(true)}<path d="M-900 118H1300V1500H-900z" fill="#58b074"/><path d="M186 118H214L420 ${Y + 60}H-20z" fill="#5d6a84"/><path d="M-20 ${Y + 60}H420V1500H-20z" fill="#5d6a84"/>${dash}
          <ellipse cx="${X + 40 * Math.sin(a)}" cy="${Y}" rx="34" ry="6" fill="${COL.ink}" opacity=".25"/><g transform="translate(${X} ${Y}) rotate(${deg(a)})">${leg(-1, 9 * Math.sin(p))}${size === 'still' ? step : leg(1, -9 * Math.sin(p))}
          <ellipse cy="-34" rx="${wide.toFixed(1)}" ry="35" fill="#fff" fill-opacity=".5" stroke="${RUBBER}" stroke-width="7"/>${line([[-9, -34], [-9, -74], [9, -74], [9, -34]], FRAME, 5)}${line([[0, -74], [0, -102]], FRAME, 7)}
          ${line([[0, -88], [0, -128]], CAST.shirt('short'), 34)}${line([[-15, -130], [-34, -114], grip(-1)], KIDS[CAST.who('short')].far, 10)}${line([[15, -130], [34, -114], grip(1)], CAST.shirt('short'), 10)}${line([grip(-1), grip(1)], LIGHT, 5)}${[-1, 1].map((d) => `<circle cx="${grip(d)[0]}" cy="${grip(d)[1]}" r="7" fill="${COL.skin}"/>`).join('')}<circle cy="-88" r="8" fill="${COL.ink}"/><circle cy="-88" r="5.500" fill="#ffe08a"/>
          <circle cy="-160" r="18" fill="${COL.skin}"/><path d="M-20-164a20 20 0 0 1 40 0z" fill="#ffc93c"/><path d="M-9-183v18M0-184v19M9-183v18" stroke="#c98f12" stroke-width="3"/><circle cx="-7" cy="-157" r="2.200" fill="${COL.ink}"/><circle cx="7" cy="-157" r="2.200" fill="${COL.ink}"/><path d="M-6-149q6 ${size === 'still' && out ? -1 : 6} 12 0" fill="none" stroke="#7a2d1a" stroke-width="2.500" stroke-linecap="round"/></g>`;
      },
    };
  }

  // ================================================================ every day
  {
    const SPOTS = { brakelever: [['brake', 'bars'], [236, 78], 5], chainring: [['pedals'], [188, 162], 3.4], saddlebolt: [['seat'], [172, 93], 5], bell: [['bell', 'bars'], [249, 64], 5.4], rearcog: [['rearcog', 'chain'], [133, 154], 5], axlenut: [['rearcog'], [128, 154], 9] };
    CYCLE.machines = { items: { brakelever: 'lever', chainring: 'cogwheel', saddlebolt: 'screw', bell: 'lever', rearcog: 'cogwheel', axlenut: 'screw' }, kinds: ['lever', 'cogwheel', 'screw'], draw: (k) => { const [see, f, z] = SPOTS[k]; return `${COG.wall()}${look(bike({ see, dim: 0.35, p: 0.5 }), f, z, 1)}`; } };
  }
  /** A child rides along the road, for the start page of the station. */
  CYCLE.roll = (q) => `${road(q * 70)}${small(130, GROUND + 3, 0.86, 0, { c: (q * 70) / (R * 0.86), p: (q * 70) / (R * 0.86) / CYCLE.ratio('normal') + 0.6, who: 'long', q })}`;
  CYCLE.notes = () => `${road(0)}${small(130, GROUND + 3, 0.86, 0, { p: 0.6 })}`;
}
