// A real toy car, taken apart. It is drawn at an angle: x runs along the car, y into the picture and
// z up. All axles run along y, so wheels and gears keep their true round shape. Units are pixels.
// Two batteries lie head to tail in their box. The current runs from the minus end of the front one
// through the motor and the switch to the plus end of the back one.
{
  const DX = 0.42, DZ = 0.33, HOME = { x: 16, y: 206, tilt: 0 };
  let at = HOME; // where the car stands and how far it leans back on a hill
  const P = (x, y, z) => { const c = Math.cos(at.tilt), s = Math.sin(at.tilt); return [at.x + x * c - z * s + DX * y, at.y - x * s - z * c - DZ * y]; };
  const d = (pts) => `M${pts.map(p2).join('L')}z`;
  const poly = (pts, fill, more = '') => `<path d="${d(pts)}" fill="${fill}" ${more}/>`;
  /** A colour made lighter (k up to 1) or darker (down to -1). */
  const tone = (hex, k) => `#${[1, 3, 5].map((i) => { const v = parseInt(hex.slice(i, i + 2), 16); return Math.round(k > 0 ? mix(v, 255, k) : v * (1 + k)).toString(16).padStart(2, '0'); }).join('')}`;
  const INK = `stroke="${COL.ink}" stroke-width="1.600" stroke-linejoin="round"`;
  const dot = ([x, y], r, fill, more = '') => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${fill}" ${more}/>`;
  const around = ([x, z], r, n, a = 0) => Array.from({ length: n }, (_, i) => [x + r * Math.cos(a + (i * TAU) / n), z - r * Math.sin(a + (i * TAU) / n)]);

  /** A shape [x, z], listed clockwise as you see it, pulled from y to Y. Every side gets its own light. */
  const prism = (shape, y, Y, side, face, { paint, line: edge = 2.4, sides = shape.length, shine = 0.5 } = {}) => {
    const quads = shape.map((p, i) => {
      const e = shape[(i + 1) % shape.length], n = Math.hypot(e[0] - p[0], e[1] - p[1]) || 1, nx = -(e[1] - p[1]) / n, nz = (e[0] - p[0]) / n, c = Math.cos(at.tilt), s = Math.sin(at.tilt), sx = nx * c - nz * s, sz = nx * s + nz * c;
      return i < sides && sx * DX + sz * DZ > 0.001 && [[P(p[0], y, p[1]), P(e[0], y, e[1]), P(e[0], Y, e[1]), P(p[0], Y, p[1])], tone(paint?.(i) || side, clamp(0.55 * (0.9 * sz - 0.5 * sx), -0.4, shine))];
    }).filter(Boolean);
    const near = shape.map(([x, z]) => P(x, y, z));
    return `<path d="${quads.map(([q]) => d(q)).join('')}${d(near)}" fill="${COL.ink}" stroke="${COL.ink}" stroke-width="${edge}" stroke-linejoin="round"/>${quads.map(([q, col]) => poly(q, col, `stroke="${col}" stroke-width=".500"`)).join('')}${poly(near, face)}`;
  };
  const box = ([x, y, z], [X, Y, Z], col) => prism([[x, z], [x, Z], [X, Z], [X, z]], y, Y, col, col, { line: 2 });
  const bar = (c, r, y, Y, col, face = col, edge) => prism(around(c, r, r > 8 ? 28 : 12), y, Y, col, face, { line: edge ?? 2 });
  /** A round rod along x, from x to X, with its end at X. */
  const rod = (y, z, r, x, X, col, end = col) => {
    const T = Math.atan2(1, DZ), ring = (f) => [y + r * Math.cos(f), z + r * Math.sin(f)], from = T, N = 9, pt = (xx, f) => P(xx, ...ring(f));
    const cap = Array.from({ length: 20 }, (_, i) => pt(X, (i * TAU) / 20)), outline = [...Array.from({ length: 11 }, (_, i) => pt(x, from + (i * Math.PI) / 10)), ...Array.from({ length: 11 }, (_, i) => pt(X, from + Math.PI + (i * Math.PI) / 10))];
    return `${poly(outline, col, INK)}${Array.from({ length: N }, (_, i) => { const a = from + (i * Math.PI) / N, b = from + ((i + 1) * Math.PI) / N, k = Math.sin((a + b) / 2), c = tone(col, i === 1 ? 0.55 : 0.32 * k - 0.05); return poly([pt(x, a), pt(X, a), pt(X, b), pt(x, b)], c, `stroke="${c}" stroke-width=".500"`); }).join('')}${poly(cap, end, `stroke="${COL.ink}" stroke-width="1"`)}`;
  };
  /** A cable through points in space, with the current as yellow dots. */
  const cable = (list, col, go = null) => {
    const q = list.map((p) => P(...p)), m = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], path = `M${p2(q[0])}${q.slice(1, -1).map((p, i) => `Q${p2(p)} ${p2(i === q.length - 3 ? q[q.length - 1] : m(p, q[i + 2]))}`).join('')}`, s = (c, w, more = '') => `<path d="${path}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${more}/>`;
    return s(COL.ink, 6.5) + s(col, 4.6) + (go === null ? '' : s('#ffe08a', 3.6, `stroke-dasharray="0 9" stroke-dashoffset="${(-go).toFixed(1)}"`));
  };

  // ================================================================ sizes
  const R = 32, REAR = [60, R], FRONT = [250, R], K = 0.95, N = { small: 8, big: 24 }, D = (N.small + N.big) * K, RATIO = (N.big / N.small) ** 2;
  const MID = [REAR[0] + D * Math.cos(0.55), R + D * Math.sin(0.55)], ENGINE = [MID[0] + D * Math.cos(0.12), MID[1] + D * Math.sin(0.12)];
  const STEEL = '#b4bfd0', BRASS = '#f0b429', TEAL = '#46a3a8', PLATE = '#4b5b8c', GREY = '#8b97ad';
  /** Turns of all gears when the wheels have turned by a: rear axle, the double gear, motor. */
  const turns = (a) => {
    const g = ([x, z], n) => [x, -z, n], [axle, small] = COG.angles([g(REAR, N.big), g(MID, N.small)], a), [big, engine] = COG.angles([g(MID, N.big), g(ENGINE, N.small)], small);
    return { axle, small, big, engine };
  };

  // ================================================================ the parts
  const tyre = (c, y, a) => {
    const n = 40, o = P(c[0], y, c[1]), pt = (r, b) => P(c[0] + r * Math.cos(b), y, c[1] - r * Math.sin(b));
    return `${prism(around(c, R, n, a), y, y + 18, '#333e58', '#2b3550', { paint: (i) => (i % 4 < 2 ? '#46526f' : '#232c44') })}${dot(o, R - 3.5, 'none', 'stroke="#46526f" stroke-width="1.500"')}${dot(o, 20.5, '#1a2438')}${dot(o, 19, '#dfe5ef', 'stroke="#8b97ad" stroke-width="1.500"')}${dot(o, 15.5, '#5d6a84')}
      ${[0, 1, 2, 3, 4].map((i) => { const b = a + (i * TAU) / 5; return poly([pt(4, b - 0.7), pt(16.5, b - 0.2), pt(16.5, b + 0.2), pt(4, b + 0.7)], '#f4f6fa', 'stroke="#8b97ad" stroke-width=".800"'); }).join('')}${dot(o, 5.5, '#dfe5ef', 'stroke="#8b97ad" stroke-width="1"')}${dot(o, 2.6, '#d43f2a')}`;
  };
  /** Only the outline of a wheel, so that the gears behind it can be seen. */
  const ghost = (c, a) => { const o = P(c[0], 0, c[1]); return dot(o, R, 'none', `stroke="#fff" stroke-width="5" opacity=".8"`) + dot(o, R, 'none', `stroke="${COL.ink}" stroke-width="2.200" stroke-dasharray="7 5" transform="rotate(${((a * 360) / TAU).toFixed(1)} ${p2(o)})"`); };
  /** A gear from y to Y, a tooth at the angle a. The red dot shows how it turns. */
  const gear = ([x, z], y, Y, n, a, col) => {
    const r = n * K, u = TAU / n, big = n > 10, pt = (q, b) => P(x + q * Math.cos(b), y, z - q * Math.sin(b)), o = P(x, y, z);
    const shape = Array.from({ length: n }, (_, k) => [[-0.35, -2.1], [-0.25, 0], [-0.13, 1.7], [0.13, 1.7], [0.25, 0], [0.35, -2.1]].map(([f, h]) => [x + (r + h) * Math.cos(a + (k + f) * u), z - (r + h) * Math.sin(a + (k + f) * u)])).flat();
    return `${prism(shape, y, Y, tone(col, -0.25), col, { line: 1.5 })}${big ? `${dot(o, r * 0.8, tone(col, -0.14))}${dot(o, r * 0.74, tone(col, 0.22))}${[0.5, 1.5, 2.5, 3.5].map((i) => dot(pt(r * 0.5, a + (i * TAU) / 4), 2.8, tone(col, -0.4))).join('')}${dot(o, r * 0.26, col, `stroke="${tone(col, -0.4)}" stroke-width="1"`)}` : ''}${dot(o, 2.6, '#dfe5ef', `stroke="${COL.ink}" stroke-width="1.200"`)}${dot(pt(big ? r * 0.88 : r * 0.7, a), big ? 2.2 : 1.4, '#d43f2a', 'stroke="#fff" stroke-width=".700"')}`;
  };
  /** The battery box. The batteries lie head to tail; metal strips and springs join them. */
  const cells = (y, flip) => {
    const z = 39, r = 12, [x, X] = [156, 234], front = (f) => P(f, y - r, z), plus = flip ? x + 11 : X - 11, minus = flip ? X - 11 : x + 11, [mx, my] = front(minus), [px, py] = front(plus);
    const nub = flip ? rod(y, z, 4, x - 5, x, STEEL) : '', tip = flip ? '' : rod(y, z, 4, X, X + 5, STEEL, '#dfe5ef');
    return `${nub}${flip ? rod(y, z, r, x, x + 20, BRASS) + rod(y, z, r, x + 20, X, '#2f8a5b', STEEL) : rod(y, z, r, x, X - 20, '#2f8a5b') + rod(y, z, r, X - 20, X, BRASS, '#5d6a84')}${tip}<path d="M${(mx - 4).toFixed(1)} ${my.toFixed(1)}h8" stroke="#fff" stroke-width="2.600" stroke-linecap="round"/><path d="M${(px - 4).toFixed(1)} ${py.toFixed(1)}h8m-4-4v8" stroke="${COL.ink}" stroke-width="2.600" stroke-linecap="round"/>`;
  };
  const spring = (x, y, dir) => { const [a, b] = P(x, y, 39); return `<path d="M${a.toFixed(1)} ${(b - 7).toFixed(1)}l${1.5 * dir} 14 ${1.5 * dir}-12 ${1.5 * dir} 10 ${1.5 * dir}-8" fill="none" stroke="#5d6a84" stroke-width="1.800" stroke-linejoin="round"/>`; };
  const tray = (inside) => `${box([146, 42, 23], [246, 96, 27], GREY)}${box([146, 93, 27], [246, 96, 44], GREY)}${box([146, 45, 27], [149, 93, 40], GREY)}${inside}${box([243, 45, 27], [246, 93, 40], GREY)}${box([146, 42, 27], [246, 45, 33], GREY)}`;
  const toggle = (on) => `${box([262, 58, 23], [284, 92, 31], '#dfe5ef')}${poly([P(267, 63, 31), P(279, 63, 31), P(279, 87, 31), P(267, 87, 31)], COL.ink)}${box([267, on ? 75 : 63, 31], [279, on ? 87 : 75, 38], '#d43f2a')}`;
  /** The motor: a steel can with two flat sides, a plastic lid at the back with two contacts, a shaft. */
  const engine = (c) => {
    const can = (r, h) => around(c, r, 36, Math.PI / 36).map(([x, z]) => [x, clamp(z, c[1] - h, c[1] + h)]), o = P(c[0], 42, c[1]), hole = (b) => dot(P(c[0] + 12.5 * Math.cos(b), 42, c[1] - 12.5 * Math.sin(b)), 2, COL.ink);
    return `${box([c[0] - 13, 46, 23], [c[0] + 13, 76, Math.max(24, c[1] - 14)], PLATE)}${prism(can(18, 14), 72, 80, '#f4f6fa', '#f4f6fa')}${[-7, 7].map((x) => box([c[0] + x - 2, 75, c[1] + 14], [c[0] + x + 2, 77, c[1] + 20], '#e88a3a')).join('')}${prism(can(19, 15), 42, 72, STEEL, tone(STEEL, 0.3))}${hole(0.5)}${hole(Math.PI + 0.5)}${bar(c, 6.5, 39, 42, STEEL, tone(STEEL, 0.45), 1.2)}${bar(c, 2.2, 24, 39, '#dfe5ef', '#fff', 1)}`;
  };
  /** The bracket that holds the shaft of the double gear. */
  const bracket = () => { const [a, b] = [P(REAR[0] + 6, 40, 30), P(MID[0], 40, MID[1])], [e, f] = [P(REAR[0] + 6, 37, 30), P(MID[0], 37, MID[1])]; return line([a, b], COL.ink, 16) + line([e, f], COL.ink, 16) + line([a, b], tone(PLATE, -0.2), 13.5) + line([e, f], tone(PLATE, 0.2), 13.5); };

  /** The red body, lifted by up. One shape pulled along y, with holes for the wheels. */
  const shell = (up) => {
    const top = [[12, 40], [12, 58], [18, 68], [32, 73], [74, 79], [84, 86], [104, 109], [114, 114], [128, 116], [176, 116], [190, 114], [201, 109], [231, 82], [242, 78], [278, 72], [292, 66], [299, 56], [300, 40]], Y0 = 8, Y1 = 114;
    const v = (x, y, z) => P(x, y, z + up), arch = ([c]) => Array.from({ length: 13 }, (_, i) => { const b = (i * Math.PI) / 12; return [c + 38 * Math.cos(b), 26 + 33 * Math.sin(b)]; }), shape = [[12, 26], ...top, [300, 26], ...arch(FRONT), ...arch(REAR)].map(([x, z]) => [x, z + up]);
    const RED = '#d43f2a', DARK = '#a92c1b', GLASS = '#bfe6f5', win = (pts) => poly(pts.map(([x, z]) => v(x, Y0, z)), GLASS, `stroke="${COL.ink}" stroke-width="1.800" stroke-linejoin="round"`), slope = (k, y) => v(mix(201, 231, k), y, mix(109, 82, k)), cut = (pts, w = 1.6) => `<path d="M${pts.map(([x, z]) => p2(v(x, Y0, z))).join('L')}" fill="none" stroke="${DARK}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
    const light = (y) => `${poly([v(300, y, 42), v(300, y + 18, 42), v(299.500, y + 18, 54), v(299.500, y, 54)], '#fff2c4', `stroke="${COL.ink}" stroke-width="1.500" stroke-linejoin="round"`)}`;
    return `${prism(shape, Y0, Y1, RED, RED, { sides: top.length + 1, shine: 0.22 })}${poly([slope(0.1, 18), slope(0.1, 104), slope(0.9, 108), slope(0.9, 14)], GLASS, `stroke="${COL.ink}" stroke-width="1.800" stroke-linejoin="round"`)}${poly([slope(0.1, 34), slope(0.1, 50), slope(0.9, 34), slope(0.9, 18)], '#fff', 'opacity=".5"')}${light(16)}${light(88)}${poly([v(300, 44, 42), v(300, 78, 42), v(300, 78, 51), v(300, 44, 51)], COL.ink)}${box([298, 6, 26 + up], [306, 116, 36 + up], '#c3ccdb')}
      ${win([[92, 84], [110, 107], [119, 110], [146, 110], [146, 84]])}${win([[153, 84], [153, 110], [178, 110], [192, 108], [218, 84]])}${poly([[98, 86], [112, 105], [120, 105], [106, 86]].map(([x, z]) => v(x, Y0, z)), '#fff', 'opacity=".5"')}${cut([[149.500, 112], [149.500, 34], [204, 34], [210, 60], [222, 82]])}${cut([[149.500, 80], [100, 80], [101, 56]])}${cut([[158, 72], [170, 72]], 4)}${cut([[14, 60], [22, 60]], 5)}
      ${[FRONT, REAR].map((c) => `<path d="M${arch(c).map(([x, z]) => p2(v(x, Y0, z))).join('L')}" fill="none" stroke="${COL.ink}" stroke-width="4" stroke-linecap="round"/>`).join('')}${poly([[100, 40], [208, 40], [208, 46], [100, 46]].map(([x, z]) => v(x, Y0, z)), '#fff')}${box([222, 0, 80 + up], [230, 8, 90 + up], RED)}`;
  };
  /** The bench with a mat. The lines on the mat run past when the car drives. */
  const FLOOR = { mat: ['#cfe3dc', '#b4d2c8'], ice: ['#d5f0fa', '#fff'], carpet: ['#3f9a68', '#58b074'] };
  const bench = (way, kind = 'mat') => { const [c, l] = FLOOR[kind]; return `<rect x="-900" y="-900" width="2200" height="1200" fill="#f8dfae"/><path d="M-900 142H1300V1500H-900z" fill="${c}"/><path d="M-900 142H1300v4H-900z" fill="${COL.ink}" opacity=".18"/>${Array.from({ length: 26 }, (_, i) => { const x = i * 60 - 560 - (((way % 60) + 60) % 60); return kind === 'ice' ? line([[x + 250, 214 - ((i * 37) % 62)], [x + 276, 206 - ((i * 37) % 62)]], l, 2.5) : line([P(x, -900, 0), P(x, 193, 0)], l, kind === 'carpet' ? 7 : 2); }).join('')}`; };

  /** The whole car. a: turn of the wheels. lift: how far the body is up, null: no body. only: the part
   *  that stays clear while the others fade. go: how far the current has run. see: the near rear wheel
   *  is only an outline. out: a missing part. free: turn of a motor that drives nothing. direct: the
   *  motor sits on the rear axle, without gears. */
  const car = ({ a = 0, lift = null, only = null, fade = 0.13, go = null, see = true, on = go !== null, out = null, free = null, direct = false } = {}) => {
    const t = turns(a), c = direct ? REAR : ENGINE, g = (name, s) => (only && only !== name ? `<g opacity="${fade}">${s}</g>` : s), back = go === null ? null : -go;
    const wires = `${cable([[245, 56, 38], [256, 62, 46], [256, 96, 48], [236, 100, 50], [160, 100, 52], [142, 98, 66], [c[0] + 7, 76, c[1] + 19]], '#3b4256', go)}${out === 'cable' ? cable([[273, 90, 31], [276, 98, 44], [262, 108, 50]], '#d43f2a') + cable([[c[0] - 7, 76, c[1] + 19], [c[0] - 4, 82, c[1] + 34], [c[0] + 14, 90, c[1] + 34]], '#d43f2a') : cable([[273, 90, 31], [276, 100, 48], [262, 108, 60], [236, 108, 62], [150, 108, 64], [126, 98, 80], [c[0] - 7, 76, c[1] + 19]], '#d43f2a', back)}`;
    const inner = () => `${g('frame', box([24, 36, 15], [288, 98, 23], PLATE))}${g('wheels', bar(REAR, 2.6, 18, 104, STEEL, STEEL, 1.4) + (only === 'wheels' && !direct ? gear(REAR, 20, 26, N.big, t.axle, '#eef1f6') : ''))}${g('cells', wires)}
      ${g('cells', tray(out === 'cell' ? '' : `${box([149, 50, 32], [151, 90, 46], '#e88a3a')}${spring(152, 82, 1)}${cells(82, false)}${cells(57, true)}${spring(242, 57, -1)}`) + cable([[245, 82, 38], [254, 82, 40], [264, 72, 30]], '#d43f2a', back))}${g('wheels', bar(FRONT, 2.6, 18, 104, STEEL, STEEL, 1.4))}${g('cells', toggle(on))}
      ${direct ? '' : g('frame', box([54, 36, 23], [66, 41, 38], PLATE))}${g('engine', engine(c))}${direct ? g('engine', gear(REAR, 26, 33, N.small, a, BRASS)) : `${g(only === 'engine' ? 'engine' : 'gears', gear(ENGINE, 28, 35, N.small, free ?? t.engine, BRASS))}${g('gears', bracket())}
      ${g('gears', out === 'gear' ? dot(P(MID[0], 36, MID[1]), 3, '#dfe5ef', INK) + dot(P(MID[0], 28, MID[1]), N.big * K, 'none', `stroke="${COL.ink}" stroke-width="2" stroke-dasharray="5 4"`) : gear(MID, 29, 34, N.big, t.big, TEAL) + gear(MID, 20, 29, N.small, t.big, TEAL))}${only === 'wheels' ? '' : g('gears', gear(REAR, 20, 26, N.big, t.axle, '#eef1f6'))}`}`;
    const rear = only === 'gears' || only === 'engine' ? '' : see && only !== 'wheels' ? g('wheels', ghost(REAR, a)) : g('wheels', tyre(REAR, 0, a));
    return `${poly([P(16, -6, 0), P(300, -6, 0), P(300, 126, 0), P(16, 126, 0)], COL.ink, 'opacity=".14"')}${g('wheels', tyre(REAR, 104, a) + tyre(FRONT, 104, a))}${lift === null || lift > 6 ? inner() : ''}${lift === null ? '' : `<g opacity="${clamp(1.7 - lift / 130).toFixed(2)}">${shell(lift)}</g>`}${g('wheels', tyre(FRONT, 0, a))}${rear}`;
  };
  const zoom = ([x, y], k, s, body) => `<g transform="translate(${(mix(x, 200, k)).toFixed(1)} ${mix(y, 100, k).toFixed(1)}) scale(${mix(1, s, k).toFixed(3)}) translate(${(-x).toFixed(1)} ${(-y).toFixed(1)})">${body}</g>`;
  const label = (x, y, s) => `<rect x="${x - s.length * 4.6 - 10}" y="${y - 17}" width="${s.length * 9.2 + 20}" height="25" rx="9" fill="#fff" stroke="${COL.ink}" stroke-width="2"/>${word(x, y + 1, s, 'dark')}`;
  const SPOT = { cells: P(206, 66, 44), engine: P(ENGINE[0] + 4, 54, ENGINE[1] + 2), gears: P(MID[0], 24, MID[1] - 1), wheels: P(155, 60, R) };
  const wind = (q) => [[20, 30], [44, 58], [8, 86]].map(([x, y], i) => `<path d="M${(x - ((q * 160 + i * 30) % 70)).toFixed(1)} ${y}h34" stroke="#fff" stroke-width="5" stroke-linecap="round"/>`).join('');

  // ================================================================ the body comes off
  TOYCAR.peek = {
    T: 14,
    draw(q, w) {
      const lift = q < 1 ? 0 : 230 * clamp((q - 1) / 1.8) ** 2, open = q > 2.8, i = Math.floor((q - 3.2) / 1.8), name = q >= 3.2 && ['cells', 'engine', 'gears', 'wheels'][i], run = Math.max(0, Math.min(q, 14) - 10.8), a = 2.4 * run;
      return `${bench(a * R)}${run && q < 14 ? wind(q) : ''}${car({ a, lift: open ? null : lift, see: q > 1.3, only: name || null, go: run ? run * 34 : null })}${name ? label(SPOT[name][0], 42, `${i + 1}. ${w[name]}`) : ''}`;
    },
  };
  // ================================================================ one part at a time
  TOYCAR.parts = {
    sizes: ['cells', 'engine', 'gears', 'wheels'], length: () => 5, cell: (s, w) => w.result[s], RATIO,
    draw({ size, q }) {
      const run = Math.min(q, 5), a = size ? 0.85 * run : 0, k = size ? clamp(q / 0.7) : 0, s = { cells: 1.7, engine: 2.6, gears: 2.1, wheels: 1.12 }[size] || 1, live = size && q > 0.7 && q < 5;
      const ring = { engine: () => COG.round(...P(ENGINE[0], 28, ENGINE[1]), 23, 1, 2.2), gears: () => COG.round(...P(REAR[0], 20, REAR[1]), 14, 1, 2.2) + COG.round(...P(MID[0], 24, MID[1]), 17, -1, 2.2), wheels: () => COG.round(...P(REAR[0], 0, R), 41, 1, 4.5) + COG.round(...P(FRONT[0], 0, R), 41, 1, 4.5) }[size];
      return zoom(SPOT[size] || [0, 0], k, s, `${bench(size === 'wheels' ? a * R : 0)}${car({ a, only: size || null, go: size ? run * 24 : null })}${live && ring ? ring() : ''}`);
    },
  };
  // ================================================================ something is missing, two floors
  TOYCAR.missing = {
    sizes: ['cell', 'cable', 'gear', 'none'], length: () => 4, cell: (s, w) => w.result[s],
    draw({ size, q }) {
      const run = Math.min(q, 4), current = (size === 'gear' || size === 'none') && q > 0, a = size === 'none' ? 2.6 * run : 0;
      return `${bench(a * R)}${size === 'none' && q > 0 && q < 4 ? wind(q) : ''}${car({ a, free: size === 'gear' ? 9 * run : null, go: current ? run * 34 : null, on: !!size, out: size === 'none' ? null : size })}`;
    },
  };
  TOYCAR.grip = {
    sizes: ['ice', 'carpet'], length: () => 4, cell: (s, w) => w.result[s],
    draw({ size, q }) {
      const run = Math.min(q, 4), on = !!size && q > 0 && q < 4, a = (size === 'ice' ? 5 : 2.6) * run, way = size === 'carpet' ? a * R : size === 'ice' ? 4 * run : 0, [x, y] = P(REAR[0], 0, 0);
      return `${bench(way, size || 'mat')}${size === 'carpet' && on ? wind(q) : ''}${car({ a: size ? a : 0, see: false, go: on ? run * 34 : null })}${on ? COG.round(...P(REAR[0], 0, R), 41, 1, 4.5) : ''}${on && size === 'carpet' ? arrow(x + 22, y + 11, Math.PI, 0.5, COL.short, 0.9) + arrow(168, 30, 0, 0.7, COL.long) : ''}`;
    },
  };
  // ================================================================ counting the turns
  TOYCAR.ninefold = {
    T: 10, RATIO,
    draw(q, w) {
      const f = clamp((q - 0.6) / 9), a = f * TAU, chip = (x, name, n, col) => `<rect x="${x}" y="-34" width="112" height="46" rx="10" fill="#fff" stroke="${col}" stroke-width="3"/>${word(x + 12, -6, name, 'dark', 'start')}${word(x + 100, -4, n, 'dark', 'end').replace('<text', '<text font-size="22"')}`;
      return `${zoom([SPOT.gears[0], SPOT.gears[1] - 8], 1, 2.3, bench(0) + car({ a, only: 'gears', fade: 0.06 }))}${chip(8, w.wheel, Math.floor(f + 1e-6), '#8b97ad')}${chip(128, w.engine, Math.floor(f * RATIO + 1e-6), '#c98f12')}`;
    },
  };
  // ================================================================ up the hill
  {
    const S = 0.48, BACK = [45, -35], HILL = [[-900, 206], [114, 206], [232, 150], [1300, 150]], FROM = 922, up = (p) => [p[0] + BACK[0], p[1] + BACK[1]], front = (p) => [p[0] - 5, p[1] + 4];
    TOYCAR.gearbox = {
      sizes: ['direct', 'geared'], length: () => 6, cell: (s, w) => w.result[s],
      /** The way driven. Without gears the car is quick on the flat floor but gets stuck on the hill. */
      way: (size, q) => (size === 'geared' ? 38.5 * Math.min(q, 6) : size === 'direct' ? (q < 1 ? 90 * q : 90 + 22 * Math.sin((clamp((q - 1) / 0.8) * TAU) / 4) - 18 * clamp((q - 2.2) / 0.8)) : 0),
      draw({ size, q }) {
        const way = this.way(size, q), b = track.at(HILL, FROM + way), f = track.at(HILL, FROM + way + (FRONT[0] - REAR[0]) * S), tilt = -Math.atan2(f.y - b.y, f.x - b.x), on = !!size && q > 0 && q < 6;
        at = { x: 0, y: 0, tilt };
        const o = P(REAR[0], 0, 0), body = car({ a: way / (R * S), go: on ? q * 34 : null, direct: size === 'direct', see: size !== 'direct' });
        at = HOME;
        const strip = (i, col) => poly([front(HILL[i]), front(HILL[i + 1]), up(HILL[i + 1]), up(HILL[i])], col);
        return `${outside(true)}${strip(0, '#5fb27a')}${strip(1, '#86cc94')}${strip(2, '#5fb27a')}<g transform="translate(${(b.x - o[0] * S).toFixed(1)} ${(b.y - o[1] * S).toFixed(1)}) scale(${S})">${body}</g>${poly([...HILL.map(front), [1300, 1500], [-900, 1500]], '#6d452e')}${line(HILL.map(front), '#4c9a5b', 5)}${flag(376, 122, 1)}`;
      },
    };
  }
  // ================================================================ the motor, opened
  TOYCAR.rotor = {
    T: 11,
    draw(q) {
      const k = 1 - clamp((q - 1.6) / 1.8), e = k * k * (3 - 2 * k), run = Math.max(0, Math.min(q, 11) - 4), a = 0.4 + 1.5 * run, on = run > 0, Y = 70, CX = 200 + 74 * e, X = 200 - 100 * e, go = on ? q * 30 : null, near = e < 0.02, { wire, cell } = MOTOR.kit;
      const arc = (r0, r1, from, to, x) => `M${p2(COG.polar(x, Y, r1, from))}A${r1} ${r1} 0 0 1 ${p2(COG.polar(x, Y, r1, to))}L${p2(COG.polar(x, Y, r0, to))}A${r0} ${r0} 0 0 0 ${p2(COG.polar(x, Y, r0, from))}z`;
      const can = (r, h, x) => { const b = Math.asin(h / r), w = r * Math.cos(b); return `M${(x - w).toFixed(1)} ${Y - h}H${(x + w).toFixed(1)}A${r} ${r} 0 0 1 ${(x + w).toFixed(1)} ${Y + h}H${(x - w).toFixed(1)}A${r} ${r} 0 0 1 ${(x - w).toFixed(1)} ${Y - h}z`; };
      const pole = (i) => {
        const b = a + (i * TAU) / 3, s = Math.sin(b), col = !on || Math.abs(s) < 0.14 ? '#a9b4c8' : s > 0 ? '#fff' : '#d43f2a', deg = ((b * 360) / TAU).toFixed(1);
        return `<path d="${arc(45, 58, b - 0.78, b + 0.78, X)}" fill="${col}" ${INK}/><g transform="translate(${X.toFixed(1)} ${Y}) rotate(${deg})"><path d="M10-7H47V7H10z" fill="#a9b4c8" ${INK}/><path d="M22-15H43V15H22z" fill="#8f4a1c" stroke="${COL.ink}" stroke-width="1.600"/>${[24.5, 28.5, 32.5, 36.5, 40.5].map((x) => `<path d="M${x}-14V14" stroke="${on ? '#f09a4a' : '#d9823a'}" stroke-width="2.800"/>`).join('')}</g>`;
      };
      const brush = (s) => `<path d="M${X + s * 34} 158L${X + s * 34} 100Q${X + s * 34} ${Y + 8} ${X + s * 20} ${Y}" fill="none" stroke="${COL.ink}" stroke-width="7" stroke-linecap="round"/><path d="M${X + s * 34} 158L${X + s * 34} 100Q${X + s * 34} ${Y + 8} ${X + s * 20} ${Y}" fill="none" stroke="#ffd45e" stroke-width="3.600" stroke-linecap="round"/>`;
      return `${COG.wall()}<path d="${can(92, 76, CX)}" fill="${STEEL}" ${INK}/><path d="${can(85, 70, CX)}" fill="#eef1f6" ${INK}/><path d="${arc(62, 82, TAU / 2 - 0.8, TAU / 2 + 0.8, CX)}" fill="#d43f2a" ${INK}/><path d="${arc(62, 82, -0.8, 0.8, CX)}" fill="#fff" ${INK}/>${[0, 1, 2].map(pole).join('')}
        ${dot([X, Y], 19, COL.ink)}${[0, 1, 2].map((i) => `<path d="${arc(8, 18, a + (i * TAU) / 3 + 0.12, a + ((i + 1) * TAU) / 3 - 0.12, X)}" fill="#e88a3a"/>`).join('')}${dot([X, Y], 6, '#dfe5ef', INK)}
        ${near ? `${brush(-1)}${brush(1)}${wire(`M${X - 34} 156V184H158`, go)}${wire(`M${X + 34} 156V184H242`, go === null ? null : -go)}${cell(160, 184, 76, { h: 28 })}` : ''}${on && q < 11 ? COG.round(X, Y, 104, 1, 5) : ''}`;
    },
  };
  TOYCAR.notes = () => TOYCAR.missing.draw({ size: 'none', q: 2 });
}
