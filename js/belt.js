// The fifth station: chain and belt. They pass a turn on to a wheel that is far away, in the same
// direction. Crossed, a belt turns the direction round.
const BELT = {};
{
  const { polar } = COG;
  /** The way of a band around wheels {x, y, r, s} in clockwise order. s -1: the band runs round this wheel the other way. */
  const loop = (ws) => {
    const cut = ws.map((a, i) => { const b = ws[(i + 1) % ws.length], dx = b.x - a.x, dy = b.y - a.y, n = Math.atan2(dy, dx) - Math.acos((a.s * a.r - b.s * b.r) / Math.hypot(dx, dy)); return { n, from: polar(a.x, a.y, a.s * a.r, n), to: polar(b.x, b.y, b.s * b.r, n) }; });
    let d = `M${p2(cut[0].from)}`, len = 0;
    cut.forEach((c, i) => {
      const w = ws[(i + 1) % ws.length], out = cut[(i + 1) % ws.length], turn = (((out.n - c.n) * w.s) % TAU + TAU) % TAU;
      len += Math.hypot(c.to[0] - c.from[0], c.to[1] - c.from[1]) + turn * w.r;
      d += `L${p2(c.to)}A${w.r} ${w.r} 0 ${turn > Math.PI ? 1 : 0} ${w.s > 0 ? 1 : 0} ${p2(out.from)}`;
    });
    return { d: `${d}z`, len };
  };
  BELT.path = loop;
  /** The band itself. go: how far it has run. */
  const band = (ws, go, { chain, op = 1 } = {}) => {
    const { d, len } = loop(ws), step = len / Math.round(len / (chain ? 7 : 16));
    return `<g fill="none" opacity="${op}"><path d="${d}" stroke="${chain ? COL.ink : '#6b3f22'}" stroke-width="${chain ? 5 : 7}"/><path d="${d}" stroke="${chain ? '#c3ccdb' : '#c98d4f'}" stroke-width="${chain ? 2.6 : 3}" stroke-dasharray="${chain ? `${(step * 0.55).toFixed(3)} ${(step * 0.45).toFixed(3)}` : `${(step - 4).toFixed(3)} 4`}" stroke-dashoffset="${(-go).toFixed(2)}"/></g>`;
  };
  BELT.band = band;
  /** A smooth wheel for a belt. */
  const disc = (x, y, r, a, col, mark = true) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${col}" stroke="${COL.ink}" stroke-width="2.500"/>${r > 20 ? `<circle cx="${x}" cy="${y}" r="${r - 8}" fill="#fff" opacity=".28"/>` : ''}${mark ? line([[x, y], polar(x, y, r - 6, a)], COL.short, 4) : ''}${COG.axle(x, y)}`;
  const colour = (on, s) => (on ? (s > 0 ? COG.CW : COG.CCW) : COG.STEEL);
  const motor = (x, y, shake = 0) => `<g transform="translate(${shake.toFixed(1)} 0)"><path d="M${x - 24} ${GROUND}l5-14h38l5 14z" fill="#22304a"/><rect x="${x - 27}" y="${y - 24}" width="54" height="${GROUND - 10 - y + 24}" rx="9" fill="#2f7f86"/><path d="M${x - 18} ${GROUND - 22}h36" stroke="#8fd0c8" stroke-width="3" stroke-linecap="round"/></g>`;

  // ================================================================ which way?
  {
    const A = { x: 126, y: 124, r: 36, s: 1 }, B = { x: 306, y: 124, r: 36, s: 1 };
    BELT.reach = {
      T: 6.4,
      draw(q) {
        const a = 1.7 * q, run = Math.max(0, q - 2.4) * 1.7, on = clamp((q - 1.9) / 0.5), live = q > 2.4;
        return `${COG.wall()}${disc(A.x, A.y, A.r, a, COG.CW)}${disc(B.x, B.y, B.r, run, colour(live, 1))}${on ? band([A, B], run * A.r, { op: on }) : ''}${q > 0 ? COG.round(A.x, A.y, 20, 1, 3.5) : ''}${live ? COG.round(B.x, B.y, 20, 1, 3.5) : ''}${COG.child(A.x, A.y, a, { q, gap: 50 })}`;
      },
    };
    BELT.cross = {
      sizes: ['open', 'crossed'], SIDE: { open: 1, crossed: -1 }, length: () => 4, cell: (x, w) => w.result[x],
      draw({ size, q }) {
        const s = this.SIDE[size] || 1, a = size ? 1.7 * Math.min(q, 4) : 0, on = !!size && q > 0;
        return `${COG.wall()}${disc(A.x, A.y, A.r, a, COG.CW)}${disc(B.x, B.y, B.r, s * a, colour(on, s))}${size ? band([A, { ...B, s }], a * A.r) : ''}${COG.round(A.x, A.y, 20, 1, 3.5)}${on ? COG.round(B.x, B.y, 20, s, 3.5) : ''}${COG.child(A.x, A.y, a, { q, gap: 50 })}`;
      },
    };
  }
  {
    const at = (x, y) => ({ x, y, r: 28, s: 1 }), SETS = { two: [at(120, 146), at(312, 146)], three: [at(120, 146), at(216, 50), at(312, 146)], four: [at(120, 146), at(140, 50), at(292, 50), at(312, 146)] };
    BELT.loop = {
      sizes: Object.keys(SETS), SETS, length: () => 4, cell: (x, w) => w.result[x],
      draw({ size, q }) { const ws = SETS[size || 'two'], a = size ? 1.7 * Math.min(q, 4) : 0, on = !!size && q > 0; return `${COG.wall()}${ws.map((w, i) => disc(w.x, w.y, w.r, a, colour(on || !i, 1))).join('')}${band(ws, a * 28)}${ws.map((w, i) => (on || !i ? COG.round(w.x, w.y, 16, 1, 3) : '')).join('')}${COG.child(120, 146, a, { q, gap: 50, arm: 15 })}`; },
    };
  }

  // ================================================================ small and big
  {
    const M = { x: 96, y: 128, r: 30, s: 1 }, R = { small: 15, middle: 30, big: 60 };
    BELT.pulleys = {
      sizes: Object.keys(R), turns: (x) => (2 * M.r) / R[x], length: () => 4.2, cell: (x, w) => w.result[x],
      draw({ size, q, w }) { const r = R[size || 'small'], a = size ? 2 * TAU * clamp(q / 4) : 0, W = { x: 286, y: 128, r, s: 1 }, b = (a * M.r) / r; return `${COG.wall()}${motor(M.x, M.y)}${disc(M.x, M.y, M.r, a - TAU / 4, '#e8735f')}${disc(W.x, W.y, r, b - TAU / 4, COG.STEEL, r > 20)}${band([M, W], a * M.r)}${r < 20 ? line([[W.x, W.y], polar(W.x, W.y, 30, b - TAU / 4)], COL.long, 5) + COG.axle(W.x, W.y) : ''}${COG.count(w, size ? Math.floor((a / TAU) * (M.r / r) + 0.001) : 0)}`; },
    };
  }
  /** A bicycle with its chain, wheels on (x, y). d: how far it has rolled, rear: size of the gear at the back. */
  const FRONT = 10, WHEEL = 20;
  const bike = (x, y, tilt, d, rear, { s = 1, who, effort = 0, q = 0 } = {}) => {
    const c = d / s / WHEEL, p = (c * rear) / FRONT, B = [0, -19], H = [-36, -WHEEL], F = [32, -WHEEL], P = 1.6, foot = (z) => { const f = polar(...B, 9, p + z); return [f[0] / P, f[1] / P + 3]; };
    const wheel = ([wx, wy]) => `<circle cx="${wx}" cy="${wy}" r="${WHEEL - 2}" fill="#fff" fill-opacity=".4" stroke="${COL.ink}" stroke-width="4"/>${[0, 1, 2].map((i) => line([polar(wx, wy, 17, c + (i * TAU) / 6), polar(wx, wy, -17, c + (i * TAU) / 6)], '#8b97ad', 1.2)).join('')}`;
    const ring = [{ x: H[0], y: H[1], r: rear, s: 1 }, { x: B[0], y: B[1], r: FRONT, s: 1 }];
    return `<g transform="translate(${p2([x, y])}) rotate(${((tilt * 360) / TAU).toFixed(1)}) scale(${s})">${wheel(H)}${wheel(F)}${line([H, [-13, -46], [23, -48], B, H], COL.long, 4)}${line([B, [-15, -53]], COL.long, 4)}${line([F, [21, -56], [27, -60]], COL.ink, 4)}${line([[-21, -53], [-8, -53]], COL.ink, 5)}
      ${COG.gear(...H, Math.round(rear * 1.4), rear - 1, c, '#ffc93c', { h: 1.6 })}${COG.gear(...B, 14, FRONT - 1, p, '#ffc93c', { h: 1.6 })}${band(ring, p * FRONT, { chain: true })}${line([polar(...B, 9, p), polar(...B, -9, p)], COL.ink, 3.5)}
      ${who ? person(0, 0, who, { s: P, hip: [-13 / P, -54 / P], lean: 0.4 + 0.15 * effort, feet: [foot(Math.PI), foot(0)], hands: [[26 / P, -60 / P], [27 / P, -60 / P]], helmet: true, effort, phase: q }) : ''}</g>`;
  };
  BELT.bike = bike;
  {
    const T = 6, REAR = { short: 6, long: 12 }, rise = 0.18, tilt = -Math.atan(rise), RUN = 280 / Math.cos(tilt);
    DAILY.hill = {
      T, REAR, way: { short: 0.5, long: 1 }, force: { short: 1, long: 0.5 },
      draw(q, w) {
        const lane = (who, y0) => {
          const k = clamp(q / (T * this.way[who])), x = 50 + 280 * k, y = y0 - rise * (x - 50), busy = k > 0 && k < 1, up = (n) => y0 - rise * (n - 50);
          return `<path d="M-900 ${up(-900)}L1300 ${up(1300)}V${who === 'long' ? 1500 : up(1300) + 21}L-900 ${who === 'long' ? 1500 : up(-900) + 21}z" fill="#6d452e"/>${line([[-900, up(-900)], [1300, up(1300)]], '#4c9a5b', 5)}<g transform="translate(200 ${up(200)}) rotate(${((tilt * 360) / TAU).toFixed(1)})">${word(0, 17, w[who], 'tag')}</g>${bike(x, y - 2, tilt, RUN * k, REAR[who], { s: 0.55, who, effort: q > 0 && who === 'short' ? 1 : 0, q })}${busy ? arrow(x + 32, y - 34, tilt, this.force[who], COL[who], 0.7) : ''}`;
        };
        return `${outside(true)}${lane('short', 108)}${lane('long', 213)}`;
      },
    };
  }
  {
    const REAR = { small: 5, middle: 10, big: 15 };
    BELT.cogs = {
      sizes: Object.keys(REAR), REAR, FRONT, force: { small: 1, middle: 1 / 2, big: 1 / 3 }, way: (x) => (TAU * WHEEL * FRONT) / REAR[x], length: () => 3.2, cell: (x, w) => w.result[x],
      draw({ size, q, w }) { const k = size ? clamp(q / 3) : 0, d = k * (size ? this.way(size) : 0), X = 78, busy = k > 0 && k < 1; return `${outside(true)}${earth()}${size ? line([[X, GROUND + 5], [X + d, GROUND + 5]], '#ffc93c', 5) : ''}${flag(X, GROUND, 0.5)}${bike(X + d, GROUND, 0, d, REAR[size || 'small'], { who: 'short', effort: busy ? this.force[size] : 0, q })}${COG.gauge(w, size ? this.force[size] : 0)}`; },
    };
  }
  {
    // The motor turns against the clock, so a straight belt winds the rope up and a crossed one lets it down
    const M = { x: 92, y: 146, r: 16 }, KINDS = [null, { r: 48, s: 1, out: 'works' }, { r: 16, s: 1, out: 'heavy' }, { r: 48, s: -1, out: 'turned' }], X = 246, Y = 142;
    BELT.hoist = {
      outcome: (b) => KINDS[b].out, length: (b) => ({ works: 4.4, heavy: 2.6, turned: 2.6 })[KINDS[b].out],
      draw({ board, q }) {
        const { r, s, out } = KINDS[board || 1], on = board && q > 0, f = !on ? 0 : out === 'heavy' ? 0.05 * Math.sin(q * 16) * (q < 2.5) : clamp(q / this.length(board)), b = (out === 'heavy' ? 0.6 * f : s * f * (out === 'works' ? 4.6 : 2.2)), up = out === 'heavy' ? 24 : clamp(24 + 10 * b, 0, 200), a = (b * s * r) / M.r;
        return `${COG.wall()}${motor(M.x, M.y, out === 'heavy' && on ? 12 * f : 0)}${disc(M.x, M.y, M.r, -a, '#e8735f')}${disc(X, Y, r, -b, COG.STEEL)}${board ? band([{ ...M, s: 1 }, { x: X, y: Y, r, s }], -a * M.r) : ''}${COG.hoist(X, Y, up, -b)}${on ? COG.round(M.x, M.y - 2, 34, -1, 4) : ''}${on && out === 'heavy' && q < 2.6 ? COG.bang(M.x, M.y - 32) : ''}`;
      },
    };
  }

  // ================================================================ chain or belt?
  {
    const one = (x, chain, q, w) => {
      const M = { x, y: 160, r: 14, s: 1 }, W = { x: x + 66, y: 58, r: 28, s: 1 }, turn = -2.2 * q, run = chain ? turn : 0, b = (run * M.r) / W.r, up = clamp(-b * 9, 0, 62), foot = GROUND - up, rx = W.x + 9;
      const sack = `<path d="M${rx - 20} ${foot.toFixed(1)}q-7-30 14-36h12q21 6 14 36z" fill="#cfa25e"/><path d="M${rx - 7} ${(foot - 36).toFixed(1)}h14l3-7h-20z" fill="#a87a3a"/>`;
      const wheels = chain ? COG.gear(M.x, M.y, 12, M.r - 1, turn, '#e8735f', { h: 2.4 }) + COG.gear(W.x, W.y, 24, W.r - 1, b, COG.STEEL, { h: 2.4 }) : disc(M.x, M.y, M.r, turn, '#e8735f') + disc(W.x, W.y, W.r, 0, COG.STEEL);
      return `${motor(x, 160)}${line([[rx, W.y], [rx, foot - 40]], '#7b4c2c', 3)}${sack}${wheels}${band([W, M], run * M.r, { chain })}<circle cx="${W.x}" cy="${W.y}" r="9" fill="${COL.wood}" stroke="${COL.woodDark}" stroke-width="3"/>${COG.axle(W.x, W.y, 3)}${!chain && q > 0 && q < 5 ? COG.bang(x - 6, 142) : ''}${word(x + 34, 226, chain ? w.chain : w.belt, 'tag')}`;
    };
    BELT.slip = { T: 5, draw: (q, w) => `${COG.wall()}${one(66, false, Math.min(q, 5), w)}${one(258, true, Math.min(q, 5), w)}` };
  }
  {
    const PICS = {
      bicycle: () => `${outside()}${earth()}${bike(196, GROUND, 0, 0, 14, { s: 1.7 })}`,
      mixer: () => `${inside()}<path d="M186-20h28q10 0 10 10v52h-48v-52q0-10 10-10z" fill="#d43f2a"/><path d="M194 40h12v66h-12z" fill="#8b97ad"/>${[-1, 1].map((d) => `${line([[200 + d * 30, 118], [200 + d * 30, 150]], COL.ink, 4)}<g fill="none" stroke="#8b97ad" stroke-width="4"><ellipse cx="${200 + d * 30}" cy="172" rx="15" ry="24"/><ellipse cx="${200 + d * 30}" cy="172" rx="5" ry="24"/></g>`).join('')}${COG.gear(200, 74, 26, 44, 0.05, COG.CW)}${COG.gear(170, 118, 8, 10, 0.2, COG.STEEL, { h: 2.4 })}${COG.gear(230, 118, 8, 10, 0.2, COG.STEEL, { h: 2.4 })}${line([[200, 74], [226, 56]], COL.ink, 6)}<circle cx="228" cy="54" r="8" fill="#d43f2a"/>`,
      washer: () => { const W = { x: 190, y: 88, r: 52, s: 1 }, M = { x: 246, y: 172, r: 9, s: 1 }; return `${inside()}<rect x="112" y="6" width="164" height="194" rx="10" fill="#fff" stroke="#8b97ad" stroke-width="4"/><rect x="122" y="16" width="144" height="174" rx="6" fill="#dfe5ef"/><circle cx="190" cy="88" r="64" fill="#8b97ad"/>${motor(246, 172)}${disc(190, 88, 52, 0.8, COG.STEEL, false)}${[0, 1, 2, 3].map((i) => line([[190, 88], polar(190, 88, 44, 0.4 + (i * TAU) / 4)], COL.ink, 3)).join('')}${disc(246, 172, 9, 0, '#e8735f', false)}${band([W, M], 0)}`; },
      motorbike: () => { const w = (x) => `<circle cx="${x}" cy="164" r="32" fill="#fff" fill-opacity=".4" stroke="${COL.ink}" stroke-width="9"/>`, ring = [{ x: 118, y: 164, r: 17, s: 1 }, { x: 188, y: 156, r: 8, s: 1 }]; return `${outside()}${earth()}${w(118)}${w(286)}${line([[286, 164], [258, 88], [244, 82]], COL.ink, 7)}${line([[118, 164], [150, 112], [256, 108], [220, 160], [118, 164]], '#5d6a84', 7)}<path d="M176 116h54l-6 44h-46z" fill="#8b97ad"/><path d="M180 126h46M180 136h44M180 146h42" stroke="#5d6a84" stroke-width="3"/><path d="M178 112q6-28 40-28 30 0 38 26z" fill="#d43f2a"/><path d="M96 98q40-6 84 4l-4 14h-60z" fill="${COL.ink}"/><circle cx="264" cy="98" r="9" fill="#ffd45e"/>${COG.gear(118, 164, 20, 16, 0, '#ffc93c', { h: 2 })}${COG.gear(188, 156, 10, 7, 0, '#ffc93c', { h: 2 })}${band(ring, 0, { chain: true })}`; },
      watch: () => `${inside()}<path d="M172-60h56v80h-56zM172 180h56v90h-56z" fill="#8d5328"/><circle cx="200" cy="100" r="86" fill="#c98f12"/><circle cx="200" cy="100" r="77" fill="#f4f1e8"/>${COG.gear(178, 84, 24, 38, 0, COG.CW)}${COG.gear(178 + 38 + 15.8, 84, 10, 15.8, COG.next(0, 24, 0, 10), COG.STEEL)}${COG.gear(218, 137, 16, 25.3, 0.12, COG.CCW)}`,
      sewing: () => { const W = { x: 262, y: 158, r: 34, s: 1 }, M = { x: 262, y: 52, r: 13, s: 1 }; return `${inside()}<path d="M104 88H300v9H104z" fill="${COL.wood}"/>${line([[122, 97], [116, GROUND]], COL.ink, 6)}${line([[288, 97], [300, GROUND]], COL.ink, 6)}<path d="M126 88V44q0-20 20-20h92q16 0 16 16v48h-34V56h-56v14h-10v10h-18V70h-4v18z" fill="${COL.ink}"/>${line([[152, 70], [152, 88]], '#c3ccdb', 3)}<path d="M150 188h64l6 8h-76z" fill="#5d6a84"/>${line([[200, 190], [262, 172]], '#5d6a84', 4)}${disc(262, 158, 34, 0.7, COG.STEEL, false)}${disc(262, 52, 13, 0, '#ffc93c', false)}${band([M, W], 0)}`; },
    };
    BELT.links = { items: { bicycle: 'chain', mixer: 'teeth', washer: 'strap', motorbike: 'chain', watch: 'teeth', sewing: 'strap' }, kinds: ['teeth', 'chain', 'strap'], draw: (k) => PICS[k]() };
  }
  BELT.notes = () => BELT.cross.draw({ size: 'crossed', q: 3 });
}
