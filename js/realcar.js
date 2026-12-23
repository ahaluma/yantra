// A real toy car, taken apart. It is drawn at an angle: x runs along the car, y into the picture and
// z up. All axles run along y, so every wheel and gear keeps its true round shape. Units are pixels.
{
  const O = [16, 206], DX = 0.42, DZ = 0.33, P = (x, y, z) => [O[0] + x + DX * y, O[1] - z - DZ * y];
  const poly = (pts, fill, more = '') => `<path d="M${pts.map(p2).join('L')}z" fill="${fill}" ${more}/>`;
  const EDGE = `stroke="${COL.ink}" stroke-width="2" stroke-linejoin="round"`;
  /** A box between two corners: front, top and right side. */
  const box = ([x, y, z], [X, Y, Z], [front, top, side]) => poly([P(x, y, z), P(X, y, z), P(X, y, Z), P(x, y, Z)], front, EDGE) + poly([P(x, y, Z), P(X, y, Z), P(X, Y, Z), P(x, Y, Z)], top, EDGE) + poly([P(X, y, z), P(X, Y, z), P(X, Y, Z), P(X, y, Z)], side, EDGE);
  /** A round bar along y with radius r. */
  const bar = (x, z, y, Y, r, col, shine) => { const a = P(x, y, z), b = P(x, Y, z); return line([a, b], COL.ink, 2 * r + 4) + line([a, b], col, 2 * r) + (shine ? line([[a[0] - r * 0.3, a[1] - r * 0.5], [b[0] - r * 0.3, b[1] - r * 0.5]], shine, r * 0.45) : ''); };
  const wire = (pts, col, go = null) => { const [a, b, c, e] = pts.map(p2), d = `M${a}C${b} ${c} ${e}`; return `<path d="${d}" fill="none" stroke="${col}" stroke-width="6" stroke-linecap="round"/>${go === null ? '' : `<path d="${d}" fill="none" stroke="#ffd45e" stroke-width="4" stroke-linecap="round" stroke-dasharray="0 10" stroke-dashoffset="${(-go).toFixed(1)}"/>`}`; };

  // ================================================================ the parts
  const R = 32, REAR = 60, FRONT = 250, K = 0.95, N = { small: 8, big: 24 }, D = (N.small + N.big) * K;
  const MID = [REAR + D * Math.cos(0.55), R + D * Math.sin(0.55)], ENGINE = [MID[0] + D * Math.cos(0.12), MID[1] + D * Math.sin(0.12)], RATIO = (N.big / N.small) ** 2;
  /** Turns of all gears when the wheels have turned by a: rear axle, the double gear, motor. */
  const turns = (a) => {
    const at = (p, y) => P(p[0], y, p[1]), [axle, small] = COG.angles([[...at([REAR, R], 20), N.big], [...at(MID, 20), N.small]], a), [big, engine] = COG.angles([[...at(MID, 28), N.big], [...at(ENGINE, 28), N.small]], small);
    return { axle, small, big, engine };
  };
  const tyre = (x, y, a) => {
    const [cx, cy] = P(x, y, R), spokes = [0, 1, 2, 3, 4].map((i) => `<circle cx="${COG.polar(cx, cy, 11.5, a + (i * TAU) / 5)[0].toFixed(1)}" cy="${COG.polar(cx, cy, 11.5, a + (i * TAU) / 5)[1].toFixed(1)}" r="3.800" fill="#5d6a84"/>`).join('');
    const tread = Array.from({ length: 16 }, (_, i) => line([COG.polar(cx, cy, R - 6, a + (i * TAU) / 16), COG.polar(cx, cy, R - 1, a + (i * TAU) / 16 + 0.08)], '#5d6a84', 2.5)).join('');
    return `${bar(x, R, y, y + 18, R - 2, '#1a2438')}<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${R - 1}" fill="#2b3550"/>${tread}<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="19" fill="#dfe5ef" stroke="#8b97ad" stroke-width="2.500"/>${spokes}<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="4" fill="#d43f2a"/>`;
  };
  /** A gear with real thickness; a tooth sits at the angle a, as in COG.gear. The red dot shows how it turns. */
  const gear = (x, z, y, depth, n, a, col, dark) => {
    const r = n * K, u = TAU / n, near = P(x, y, z), far = P(x, y + depth, z), edge = n > 10 ? 1.1 : 0.9;
    const face = ([cx, cy], fill, w) => poly(Array.from({ length: n }, (_, k) => [[-0.32, -2.4], [-0.15, 2.1], [0.15, 2.1], [0.32, -2.4]].map(([f, h]) => COG.polar(cx, cy, r + h, a + (k + f) * u))).flat(), fill, `stroke="${COL.ink}" stroke-width="${w}" stroke-linejoin="round"`);
    const dot = COG.polar(...near, r * 0.62, a);
    return `${[1, 0.75, 0.5, 0.25].map((k) => face([mix(near[0], far[0], k), mix(near[1], far[1], k)], dark, k === 1 ? edge : 0)).join('')}${face(near, col, edge)}${n > 10 ? `<circle cx="${near[0].toFixed(1)}" cy="${near[1].toFixed(1)}" r="${(r * 0.75).toFixed(1)}" fill="#fff" opacity=".3"/>` : ''}<circle cx="${near[0].toFixed(1)}" cy="${near[1].toFixed(1)}" r="2.600" fill="${COL.ink}"/><circle cx="${dot[0].toFixed(1)}" cy="${dot[1].toFixed(1)}" r="${n > 10 ? 3.4 : 1.5}" fill="#d43f2a" stroke="#fff" stroke-width=".800"/>`;
  };
  /** A battery that lies along the car, plus on the right. */
  const battery = (y) => { const [x, z] = P(154, y, 38), L = 82, r = 13; return `<path d="M${(x - 12).toFixed(1)} ${z.toFixed(1)}l3-8 3 15 3-15 3 8" fill="none" stroke="#8b97ad" stroke-width="2.500" stroke-linejoin="round"/><ellipse cx="${(x + L + 3).toFixed(1)}" cy="${z.toFixed(1)}" rx="6" ry="5" fill="#c3ccdb" ${EDGE}/><path d="M${x.toFixed(1)} ${(z - r).toFixed(1)}h${L}a5 ${r} 0 0 1 0 ${2 * r}h${-L}a5 ${r} 0 0 1 0 ${-2 * r}z" fill="#22304a" ${EDGE}/><path d="M${(x + L - 24).toFixed(1)} ${(z - r).toFixed(1)}h24a5 ${r} 0 0 1 0 ${2 * r}h-24a5 ${r} 0 0 0 0 ${-2 * r}z" fill="#ffc93c"/><path d="M${x.toFixed(1)} ${(z - r + 5).toFixed(1)}h${L}" stroke="#fff" stroke-width="3" opacity=".35" stroke-linecap="round"/><path d="M${(x + 8).toFixed(1)} ${(z + 1).toFixed(1)}h9" stroke="#fff" stroke-width="3" stroke-linecap="round"/><path d="M${(x + L - 15).toFixed(1)} ${(z + 1).toFixed(1)}h10m-5-5v10" stroke="${COL.ink}" stroke-width="3" stroke-linecap="round"/>`; };
  /** The red body, already lifted by up. It is one shape pulled along y, with holes for the wheels. */
  const shell = (up) => {
    const T = [[12, 60], [22, 70], [78, 78], [108, 112], [196, 112], [232, 78], [288, 68], [300, 56]], Y0 = 10, Y1 = 112, at = (x, y, z) => P(x, y, z + up), q = (i, col) => poly([at(T[i][0], Y0, T[i][1]), at(T[i + 1][0], Y0, T[i + 1][1]), at(T[i + 1][0], Y1, T[i + 1][1]), at(T[i][0], Y1, T[i][1])], col, `stroke="${col}" stroke-width="1.500" stroke-linejoin="round"`);
    const arch = (x) => `L${p2(at(x + 38, Y0, 26))}A38 38 0 0 0 ${p2(at(x - 38, Y0, 26))}`, inset = (i, y, Y, k) => { const m = (f, yy) => at(mix(T[i][0], T[i + 1][0], f), yy, mix(T[i][1], T[i + 1][1], f)); return poly([m(k, y), m(1 - k, y), m(1 - k, Y), m(k, Y)], '#bfe6f5', 'stroke="#fff" stroke-width="2"'); };
    return `${[0, 1, 2, 3, 4, 5, 6].map((i) => q(i, ['#c23622', '#e4553f', '#cf412c', '#ee6a52', '#d94a34', '#e4553f', '#c23622'][i])).join('')}${inset(4, 20, 102, 0.12)}${poly([at(300, Y0, 26), at(300, Y1, 26), at(300, Y1, 56), at(300, Y0, 56)], '#a92c1b')}${[24, 86].map((y) => poly([at(300, y, 42), at(300, y + 14, 42), at(300, y + 14, 53), at(300, y, 53)], '#ffe08a')).join('')}
      <path d="M${p2(at(12, Y0, 26))}L${T.map(([x, z]) => p2(at(x, Y0, z))).join('L')}L${p2(at(300, Y0, 26))}${arch(FRONT)}${arch(REAR)}z" fill="#d43f2a" stroke="#a92c1b" stroke-width="2" stroke-linejoin="round"/>${poly([at(94, Y0, 82), at(114, Y0, 105), at(146, Y0, 105), at(146, Y0, 82)], '#bfe6f5', 'stroke="#fff" stroke-width="2"')}${poly([at(154, Y0, 82), at(154, Y0, 105), at(192, Y0, 105), at(216, Y0, 82)], '#bfe6f5', 'stroke="#fff" stroke-width="2"')}${poly([at(106, Y0, 52), at(204, Y0, 52), at(204, Y0, 60), at(106, Y0, 60)], '#fff')}`;
  };
  /** The bench with a mat; the lines on the mat run past when the car drives. */
  const bench = (d) => `<rect x="-900" y="-900" width="2200" height="1200" fill="#f8dfae"/><path d="M-900 142H1300V1500H-900z" fill="#cfe3dc"/><path d="M-900 142H1300v5H-900z" fill="#9dbfb4"/>${Array.from({ length: 24 }, (_, i) => { const x = i * 60 - 560 - (d % 60); return line([P(x, -900, 0), P(x, 176, 0)], '#b4d2c8', 2); }).join('')}${[0, 60, 120].map((y) => line([[-900, P(0, y - 30, 0)[1]], [1300, P(0, y - 30, 0)[1]]], '#b4d2c8', 2)).join('')}`;
  /** The whole car. a: turn of the wheels. lift: how far the body is up, null: no body. only: the part
   *  that stays clear while the others fade. go: how far the current has run. see: near wheel see-through. */
  const car = ({ a = 0, lift = null, only = null, fade = 0.16, go = null, see = true, on = go !== null } = {}) => {
    const t = turns(a), g = (name, s, o = 1) => { const f = only && only !== name ? fade : o; return f === 1 ? s : `<g opacity="${f}">${s}</g>`; }, GREY = ['#5d6a84', '#8b97ad', '#4a556d'];
    const axles = (y, Y) => bar(REAR, R, y, Y, 3, '#c3ccdb') + bar(FRONT, R, y, Y, 3, '#c3ccdb'), front = P(ENGINE[0], 38, ENGINE[1]), sw = on ? 10 : 0;
    const inner = `${g('frame', box([26, 36, 16], [288, 98, 23], ['#3b4870', '#566596', '#2b3550']))}${g('wheels', axles(20, 104))}
      ${g('cells', box([142, 42, 23], [250, 96, 27], GREY) + battery(82) + battery(56) + box([142, 40, 23], [250, 43, 32], GREY))}
      ${g('cells', wire([P(142, 66, 38), P(128, 66, 44), P(134, 88, 62), P(ENGINE[0] + 6, 82, ENGINE[1] + 14)], '#22304a', go) + wire([P(268, 80, 32), P(262, 96, 92), P(160, 96, 100), P(ENGINE[0] - 4, 82, ENGINE[1] + 16)], '#d43f2a', go === null ? null : -go) + wire([P(248, 56, 38), P(258, 56, 40), P(258, 62, 34), P(264, 64, 30)], '#d43f2a', go === null ? null : -go) + box([262, 56, 23], [282, 88, 32], ['#8b97ad', '#dfe5ef', '#5d6a84']) + box([267, 62 + sw, 32], [277, 72 + sw, 38], ['#e8735f', '#d43f2a', '#a92c1b']))}
      ${g('engine', `${bar(...ENGINE, 42, 80, 19, '#a9b4c8', '#e9edf4')}<circle cx="${front[0].toFixed(1)}" cy="${front[1].toFixed(1)}" r="19" fill="#c3ccdb" ${EDGE}/><circle cx="${front[0].toFixed(1)}" cy="${front[1].toFixed(1)}" r="9" fill="#8b97ad"/>${bar(...ENGINE, 28, 38, 2, '#dfe5ef')}`)}
      ${g(only === 'engine' ? 'engine' : 'gears', gear(...ENGINE, 28, 7, N.small, t.engine, '#ffc93c', '#b98a1a'))}
      ${g('gears', `${gear(...MID, 28, 6, N.big, t.big, '#46a3a8', '#2f7f86')}${gear(...MID, 20, 7, N.small, t.big, '#46a3a8', '#2f7f86')}${gear(REAR, R, 20, 6, N.big, t.axle, '#f2f4f8', '#a9b4c8')}`)}`;
    return `<path d="M${p2(P(20, -4, 0))}L${p2(P(296, -4, 0))}L${p2(P(296, 122, 0))}L${p2(P(20, 122, 0))}z" fill="${COL.ink}" opacity=".12"/>${g('wheels', tyre(REAR, 104, a) + tyre(FRONT, 104, a))}${lift === null || lift > 8 ? inner : ''}${lift === null ? '' : `<g opacity="${clamp(1.6 - lift / 130).toFixed(2)}">${shell(lift)}</g>`}${g('wheels', tyre(FRONT, 0, a))}${only === 'gears' || only === 'engine' ? '' : g('wheels', tyre(REAR, 0, a), see && only !== 'wheels' ? 0.2 : 1)}`;
  };
  const zoom = ([x, y], k, s, body) => `<g transform="translate(${(mix(x, 200, k)).toFixed(1)} ${mix(y, 96, k).toFixed(1)}) scale(${mix(1, s, k).toFixed(3)}) translate(${(-x).toFixed(1)} ${(-y).toFixed(1)})">${body}</g>`;
  const label = (x, y, s) => `<g><rect x="${x - s.length * 4.6 - 10}" y="${y - 17}" width="${s.length * 9.2 + 20}" height="25" rx="9" fill="#fff" stroke="${COL.ink}" stroke-width="2"/>${word(x, y + 1, s, 'dark')}</g>`;
  const SPOT = { cells: P(196, 66, 40), engine: P(ENGINE[0], 50, ENGINE[1]), gears: P(MID[0], 24, MID[1] - 2), wheels: P(REAR + 95, 50, R) };

  // ================================================================ the body comes off
  TOYCAR.peek = {
    T: 13,
    draw(q, w) {
      const lift = q < 1 ? 0 : 230 * clamp((q - 1) / 1.6) ** 2, open = q > 2.6, i = Math.floor((q - 3) / 1.6), name = q >= 3 && ['cells', 'engine', 'gears', 'wheels'][i], run = Math.max(0, Math.min(q, 13) - 9.6), a = 2.2 * run;
      return `${bench(a * R)}${car({ a, lift: open ? null : lift, see: q > 1.4, only: name || null, go: run ? run * 40 : null })}${name ? label(SPOT[name][0], 46, `${i + 1}. ${w[name]}`) : ''}`;
    },
  };
  // ================================================================ one part at a time
  TOYCAR.parts = {
    sizes: ['cells', 'engine', 'gears', 'wheels'], length: () => 5, cell: (s, w) => w.result[s], RATIO,
    draw({ size, q }) {
      const run = Math.min(q, 5), a = size ? 0.85 * run : 0, k = size ? clamp(q / 0.7) : 0, s = { cells: 1.6, engine: 2, gears: 1.9, wheels: 1.12 }[size] || 1, live = size && q > 0.7 && q < 5;
      const ring = { engine: () => COG.round(...P(ENGINE[0], 28, ENGINE[1]), 25, 1, 2.6), gears: () => COG.round(...P(REAR, 20, R), 15, 1, 2.6) + COG.round(...P(MID[0], 20, MID[1]), 16, -1, 2.6), wheels: () => COG.round(...P(REAR, 0, R), 40, 1, 4.5) + COG.round(...P(FRONT, 0, R), 40, 1, 4.5) }[size];
      return `${zoom(SPOT[size] || [0, 0], k, s, `${bench(size === 'wheels' ? a * R : 0)}${car({ a, only: size || null, go: size ? run * 26 : null })}${live && ring ? ring() : ''}`)}`;
    },
  };
  // ================================================================ counting the turns
  TOYCAR.ninefold = {
    T: 10, RATIO,
    draw(q, w) {
      const f = clamp((q - 0.6) / 9), a = f * TAU, chip = (x, name, n, col) => `<rect x="${x}" y="-34" width="112" height="46" rx="10" fill="#fff" stroke="${col}" stroke-width="3"/>${word(x + 12, -6, name, 'dark', 'start')}${word(x + 100, -4, n, 'dark', 'end').replace('<text', '<text font-size="22"')}`;
      return `${zoom([SPOT.gears[0], SPOT.gears[1] - 8], 1, 2.2, bench(0) + car({ a, only: 'gears', fade: 0.07 }))}${chip(8, w.wheel, Math.floor(f + 1e-6), '#8b97ad')}${chip(128, w.engine, Math.floor(f * RATIO + 1e-6), '#c98f12')}`;
    },
  };
  // ================================================================ the motor, opened
  TOYCAR.rotor = {
    T: 11,
    draw(q) {
      const k = 1 - clamp((q - 1.6) / 1.8), e = k * k * (3 - 2 * k), run = Math.max(0, Math.min(q, 11) - 4), a = 0.4 + 1.7 * run, on = run > 0, Y = 74, CX = 200 + 78 * e, X = 200 - 92 * e, go = on ? q * 36 : null;
      const arc = (r0, r1, from, to, x) => `M${p2(COG.polar(x, Y, r1, from))}A${r1} ${r1} 0 0 1 ${p2(COG.polar(x, Y, r1, to))}L${p2(COG.polar(x, Y, r0, to))}A${r0} ${r0} 0 0 0 ${p2(COG.polar(x, Y, r0, from))}z`;
      const pole = (i) => {
        const b = a + (i * TAU) / 3, s = Math.sin(b), col = !on || Math.abs(s) < 0.14 ? '#8b97ad' : s > 0 ? '#fff' : '#d43f2a', deg = ((b * 360) / TAU).toFixed(1);
        return `<g transform="translate(${X.toFixed(1)} ${Y}) rotate(${deg})"><path d="M8-8H40V8H8z" fill="#8b97ad" ${EDGE}/>${[17, 24, 31].map((x) => `<path d="M${x}-13V13" stroke="#c0692c" stroke-width="6.500" stroke-linecap="round"/>`).join('')}</g><path d="${arc(40, 52, b - 0.62, b + 0.62, X)}" fill="${col}" ${EDGE}/>`;
      };
      return `${COG.wall()}<circle cx="${CX.toFixed(1)}" cy="${Y}" r="84" fill="#dfe5ef" stroke="#8b97ad" stroke-width="9"/><circle cx="${CX.toFixed(1)}" cy="${Y}" r="56" fill="#f8dfae" opacity=".7"/><path d="${arc(58, 78, TAU / 2 - 0.95, TAU / 2 + 0.95, CX)}" fill="#d43f2a" ${EDGE}/><path d="${arc(58, 78, -0.95, 0.95, CX)}" fill="#fff" ${EDGE}/>${[0, 1, 2].map(pole).join('')}
        ${[0, 1, 2].map((i) => `<path d="${arc(6, 14, a + (i * TAU) / 3 + 0.1, a + ((i + 1) * TAU) / 3 - 0.1, X)}" fill="#e88a3a" stroke="${COL.ink}" stroke-width="1.500"/>`).join('')}${COG.axle(X, Y, 6)}
        ${e < 0.02 ? `${MOTOR.kit.wire(`M${X - 17} ${Y}V184H158`, go)}${MOTOR.kit.wire(`M${X + 17} ${Y}V184H242`, go === null ? null : -go)}${MOTOR.kit.cell(160, 184, 76, { h: 28 })}` : ''}${on && q < 11 ? COG.round(X, Y, 100, 1, 5) : ''}`;
    },
  };
}
