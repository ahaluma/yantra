// The sixth station: pulley and rope, from no pulley at all to four of them. A pulley that hangs
// still only turns the direction round. A pulley that moves with the load lets several pieces of
// rope carry it: with n pieces it takes 12 / n bottles of strength and n times as much rope.
const ROPE = {};
{
  const { polar, axle } = COG, R = 13, FOOT = GROUND, RISE = 60, S = 1.25;
  /** A rope with stripes. The points start at its fixed end, so that the stripes move as the rope does. */
  const cord = (d, light = '#f3d9b0') => `<path d="${d}" fill="none" stroke="#7b4c2c" stroke-width="4.500"/><path d="${d}" fill="none" stroke="${light}" stroke-width="2.500" stroke-dasharray="7 5"/>`;
  const wheel = (x, y, a = 0, r = R) => `<circle cx="${x}" cy="${y.toFixed(1)}" r="${r - 1}" fill="#ffc93c" stroke="${COL.ink}" stroke-width="2.500"/>${line([polar(x, y, r - 4, a), polar(x, y, 4 - r, a)], '#c98f12', 2.5)}${axle(x, y, 3.5)}`;
  const LOADS = {
    crate: (x, y) => `<path d="M${x - 21} ${y - 32}h42v32h-42z" fill="#c98d4f"/><path d="M${x + 12} ${y - 32}h9v32h-9z" fill="#ad733a"/><path d="M${x - 21} ${y - 19}h42v4h-42z" fill="#8d5328"/>`,
    basket: (x, y) => `<circle cx="${x - 8}" cy="${y - 20}" r="6" fill="#d43f2a"/><circle cx="${x + 7}" cy="${y - 20}" r="6" fill="#d43f2a"/><circle cx="${x}" cy="${y - 23}" r="6" fill="#e8735f"/><path d="M${x - 15} ${y - 17}Q${x} ${y - 52} ${x + 15} ${y - 17}" fill="none" stroke="#8d5328" stroke-width="3"/><path d="M${x - 18} ${y - 18}h36l-5 18h-26z" fill="#c98d4f"/><path d="M${x - 17} ${y - 11}h34" stroke="#8d5328" stroke-width="2.500"/>`,
    piano: (x, y) => `<path d="M${x - 27} ${y - 36}h54v33h-54z" fill="#22304a"/><path d="M${x - 27} ${y - 36}h54v5h-54z" fill="#5d6a84"/><path d="M${x - 24} ${y - 20}h48v7h-48z" fill="#fff"/><path d="M${x - 18} ${y - 20}v4M${x - 11} ${y - 20}v4M${x - 4} ${y - 20}v4M${x + 4} ${y - 20}v4M${x + 11} ${y - 20}v4M${x + 18} ${y - 20}v4" stroke="#22304a" stroke-width="3"/><path d="M${x - 24} ${y - 3}h6v3h-6zM${x + 18} ${y - 3}h6v3h-6z" fill="#8b97ad"/>`,
  };
  /** Loops of rope on the ground: the longer the way, the more of them. */
  const coil = (x, m) => Array.from({ length: Math.floor(m + 0.01) }, (_, i) => `<ellipse cx="${x}" cy="${FOOT - 3 - i * 4}" rx="12" ry="4" fill="none" stroke="#7b4c2c" stroke-width="4"/><ellipse cx="${x}" cy="${FOOT - 3 - i * 4}" rx="12" ry="4" fill="none" stroke="#f3d9b0" stroke-width="1.800"/>`).join('');
  /** A child on the ground that pulls a rope at x down, hand over hand. m: how much rope it has pulled. */
  const puller = (x, who, m, { dir = 1, effort = 0, q = 0, reach = 0 } = {}) => {
    const a = m * 5, y = (z) => (reach ? 104 - 5 * Math.sin(q * 6 + z) : 136 + 15 * Math.sin(a + z)), hand = (z) => [17 / S, (y(z) - FOOT) / S];
    return person(x - 17 * dir, FOOT, who, { dir, s: S, lean: 0.06 + 0.12 * effort, effort, phase: q, hands: [hand(0), hand(Math.PI)] });
  };
  /** A tackle with n pulleys. x: the rope that is pulled, up: 0 to 1, m: rope pulled. on: the carrying pieces in yellow with numbers.
   *  short: the rope is too short and ends in the air. */
  const rig = ({ n, x, up = 0, top = 36, load = 'crate', on, short }) => {
    const xs = Array.from({ length: n }, (_, i) => x + 2 * R * (i + 1)), foot = FOOT - RISE * up, tall = load === 'piano' ? 36 : load === 'basket' ? 34 : 32, low = foot - tall - 22, cx = (xs[0] + xs[n - 1]) / 2, free = short ? 78 : FOOT - 2, beam = top - 24;
    // From the fixed end to the free one
    let d = n % 2 ? `M${xs[n - 1]} ${low.toFixed(1)}` : `M${xs[n - 1]} ${beam}`;
    for (let i = n - 1; i >= 0; i--) { const down = (n - 1 - i) % 2 === (n % 2 ? 1 : 0), to = i ? xs[i - 1] : x; d += down ? `L${xs[i]} ${low.toFixed(1)}A${R} ${R} 0 0 1 ${to} ${low.toFixed(1)}` : `L${xs[i]} ${top}A${R} ${R} 0 0 0 ${to} ${top}`; }
    d += `L${x} ${free}`;
    const tops = [], lows = [];
    for (let i = 0; i < n; i++) (i % 2 ? lows : tops).push(x + R + i * 2 * R);
    const spin = (i) => ((n - i) * RISE * up) / R, hook = foot - tall;
    return `${tops.map((c) => line([[c, beam], [c, top]], COL.ink, 5)).join('')}${lows.length || n > 1 ? `<path d="M${xs[0] - 4} ${(low + 11).toFixed(1)}H${xs[n - 1] + 4}v5H${xs[0] - 4}z" fill="${COL.ink}"/>${lows.map((c) => line([[c, low], [c, low + 13]], COL.ink, 5)).join('')}` : ''}${line([[cx, n > 1 ? low + 13 : low], [cx, hook + 1]], COL.ink, 4)}
      ${tops.map((c, i) => wheel(c, top, -spin(2 * i))).join('')}${lows.map((c, i) => wheel(c, low, spin(2 * i + 1))).join('')}${cord(d)}${n % 2 && n > 1 ? line([[xs[n - 1], low], [xs[n - 1], low + 13]], COL.ink, 4) : ''}
      ${on ? xs.map((s, i) => `${line([[s, top + 4], [s, low - 2]], '#ffc93c', 6)}`).join('') + xs.map((s, i) => `<circle cx="${s}" cy="${((top + low) / 2 + (i % 2 ? 11 : -11)).toFixed(1)}" r="10" fill="#fff" stroke="${COL.ink}" stroke-width="2"/>${word(s, ((top + low) / 2 + (i % 2 ? 16 : -6)).toFixed(1), i + 1).replace('<text', `<text fill="${COL.ink}"`)}`).join('') : ''}${LOADS[load](cx, foot)}`;
  };
  const beam = (x1, x2, y, posts) => `${posts.map((p) => `<path d="M${p - 5} ${y}h10V${FOOT}h-10z" fill="${COL.woodDark}"/>`).join('')}<path d="M${x1} ${y - 10}H${x2}v12H${x1}z" fill="${COL.wood}"/><path d="M${x1} ${y - 2}H${x2}v4H${x1}z" fill="${COL.woodDark}"/>`;
  const busy = (k) => k > 0 && k < 1;

  // ================================================================ no pulley, one pulley
  DAILY.branch = {
    T: 4.5, rolls: true, way: { short: 1, long: 1 }, force: { short: 1, long: 0.6 },
    draw(q, w) {
      const k = clamp(q / this.T), foot = FOOT - 70 * k, m = 1.3 * k, go = busy(k), y = 44, dust = go ? [0, 1, 2].map((i) => { const f = (q * 2 + i / 3) % 1; return `<circle cx="${(112 + i * 7 - 5).toFixed(1)}" cy="${(y - 14 - 9 * f).toFixed(1)}" r="${(2 + 2 * f).toFixed(1)}" fill="#8a7358" opacity="${(0.8 - 0.8 * f).toFixed(2)}"/>`; }).join('') : '';
      return `${outside(true)}<path d="M186 ${FOOT + 2}q8-90 0-200h30q-8 110 2 200z" fill="#7b4c2c"/><circle cx="200" cy="-46" r="62" fill="#2f8a5b"/><circle cx="142" cy="-26" r="38" fill="#2f8a5b"/><circle cx="258" cy="-26" r="38" fill="#2f8a5b"/><circle cx="178" cy="-62" r="36" fill="#58b074"/><path d="M80 ${y - 8}Q200 ${y - 2} 320 ${y - 8}v14Q200 ${y + 14} 80 ${y + 6}z" fill="#7b4c2c"/>${earth()}
        ${cord(`M132 ${(foot - 34).toFixed(1)}V${y}A13 13 0 0 0 106 ${y}V${FOOT - 2}`)}${LOADS.basket(132, foot)}${dust}${line([[281, y], [281, y + 24]], COL.ink, 5)}${wheel(281, y + 24, (70 * k) / R)}${cord(`M268 ${(foot - 34).toFixed(1)}V${y + 24}A13 13 0 0 1 294 ${y + 24}V${FOOT - 2}`)}${LOADS.basket(268, foot)}
        ${puller(106, 'short', m, { effort: q > 0 ? 1 : 0, q })}${puller(294, 'long', m, { dir: -1, q })}${go ? arrow(62, 96, TAU / 4, 1, COL.short, 0.75) + arrow(338, 96, TAU / 4, 0.6, COL.long, 0.75) : ''}${tags(w.short, 92, w.long, 300)}`;
    },
  };
  ROPE.fixed = {
    T: 5,
    draw(q, w) {
      const k = clamp(q / 4.8), foot = FOOT - 76 * k, a = 9 * k, py = 98, go = busy(k), hand = (z) => [22 / S, (52 + 9 * Math.sin(a + z) - 98) / S];
      return `${outside(true)}${earth()}<path d="M20 ${py}h92v9H20z" fill="${COL.wood}"/><path d="M20 ${py + 5}h92v4H20z" fill="${COL.woodDark}"/><path d="M28 ${py + 9}h9V${FOOT}h-9zM82 ${py + 9}h9V${FOOT}h-9z" fill="${COL.woodDark}"/>
        ${cord(`M124 ${(foot - 34).toFixed(1)}V44`)}${LOADS.basket(124, foot)}${person(102, py, 'short', { s: S, lean: 0.25, effort: q > 0 ? 1 : 0, phase: q, hands: [hand(0), hand(Math.PI)] })}
        ${beam(238, 356, 26, [348])}${rig({ n: 1, x: 262, up: (76 / RISE) * k, top: 50, load: 'basket' })}${puller(262, 'long', 1.4 * k, { effort: q > 0 ? 1 : 0, q })}${go ? arrow(156, 96, -TAU / 4, 0.8, COL.short, 0.8) + arrow(222, 56, TAU / 4, 0.8, COL.long, 0.8) : ''}${tags(w.short, 100, w.long, 290)}`;
    },
  };
  DAILY.loose = {
    T: 5.5, way: { short: 0.5, long: 1 }, force: { short: 1, long: 0.5 },
    draw(q, w) {
      const ks = clamp(q / (this.T / 2)), kl = clamp(q / this.T);
      return `${outside(true)}${earth()}${beam(52, 168, 12, [160])}${beam(242, 372, 12, [364])}${coil(56, 1.2 * ks)}${coil(246, 2.2 * kl)}${rig({ n: 1, x: 76, up: ks })}${rig({ n: 2, x: 266, up: kl })}${puller(76, 'short', ks, { effort: q > 0 ? 1 : 0, q })}${puller(266, 'long', 2 * kl, { q })}
        ${busy(ks) ? arrow(40, 62, TAU / 4, 1, COL.short, 0.75) : ''}${busy(kl) ? arrow(230, 62, TAU / 4, 0.5, COL.long, 0.75) : ''}${tags(w.short, 100, w.long, 296)}`;
    },
  };

  // ================================================================ more and more pulleys
  ROPE.tackle = {
    force: SIM.bottles,
    /** space: for how many pulleys the rope is long enough */
    outcome: (n, { can = Infinity, space = Infinity } = {}) => (n > space ? 'fit' : SIM.bottles(n) > can ? 'heavy' : 'works'),
    length(n, o) { return { works: SIM.seconds(n), heavy: 2.4, fit: 2.4 }[this.outcome(n, o)]; },
    draw({ board, q, can, space, load = 'crate', w, plain }) {
      const n = board || 1, out = board && this.outcome(n, { can, space }), on = board && q > 0, end = board ? this.length(n, { can, space }) : 1, go = on && q < end;
      const up = !on || out === 'fit' ? 0 : out === 'works' ? clamp(q / end) : 0.05 * Math.sin(clamp(q / 2.4) * Math.PI), x = 246, fit = out === 'fit';
      return `${outside(true)}${earth()}${beam(228, 392, 12, [384])}${coil(x - 44, n * up)}${rig({ n, x, up, load, short: fit })}${puller(x, 'short', n * up, { effort: go ? (out === 'heavy' || fit ? 1 : clamp(SIM.bottles(n) / 9)) : 0, q, reach: fit })}
        ${go && !fit ? arrow(204, 84, TAU / 4, SIM.bottles(n) / 12, COL.short, 0.8) : ''}${plain ? '' : LIFT.meter({ need: board ? SIM.bottles(n) : 0, can, w, sec: on && out === 'works' ? Math.min(q, end) : 0, clock: [44, 116] })}`;
    },
  };
  {
    const PICS = {
      single: (on) => rig({ n: 1, x: 170, on }), double: (on) => rig({ n: 2, x: 156, on }), triple: (on) => rig({ n: 3, x: 142, on }),
      // The pulley hangs in the rope, and a hand above pulls up
      hanging: (on) => { const low = FOOT - 74; return `${line([[200, low], [200, FOOT - 30]], COL.ink, 5)}${wheel(200, low)}${cord(`M213 12V${low}A13 13 0 0 1 187 ${low}V44`)}${on ? [187, 213].map((s, i) => `${line([[s, 48], [s, low - 2]], '#ffc93c', 6)}<circle cx="${s}" cy="${i ? 96 : 76}" r="10" fill="#fff" stroke="${COL.ink}" stroke-width="2"/>${word(s, i ? 101 : 81, i + 1).replace('<text', `<text fill="${COL.ink}"`)}`).join('') : ''}${line([[187, 46], [160, 20], [120, 4]], CAST.shirt('short'), 13)}<circle cx="187" cy="46" r="8" fill="${COL.skin}"/>${LOADS.crate(200, FOOT)}`; },
      // Two pulleys, but both hang under the beam: only one piece of rope carries
      detour: (on) => { const low = FOOT - 30; return `${line([[150, 12], [150, 40]], COL.ink, 5)}${line([[240, 12], [240, 40]], COL.ink, 5)}${wheel(150, 40)}${wheel(240, 40)}${cord(`M253 ${low}V40A13 13 0 0 0 240 27H150A13 13 0 0 0 137 40V${FOOT - 2}`)}${on ? `${line([[253, 44], [253, low - 2]], '#ffc93c', 6)}<circle cx="253" cy="100" r="10" fill="#fff" stroke="${COL.ink}" stroke-width="2"/>${word(253, 105, 1).replace('<text', `<text fill="${COL.ink}"`)}` : ''}${LOADS.crate(253, FOOT)}`; },
    };
    const PULL = { single: 170, double: 156, triple: 142, detour: 137 }, ITEMS = { single: 'one', double: 'two', triple: 'three', hanging: 'two', detour: 'one' };
    ROPE.count = { items: ITEMS, kinds: ['one', 'two', 'three'], draw: (k, pick) => `${outside(true)}${earth()}${beam(100, 300, 12, [292])}${PICS[k](pick === ITEMS[k])}${PULL[k] ? puller(PULL[k], 'short', 0) : ''}` };
  }

  // ================================================================ pulleys in everyday life
  ROPE.elevator = {
    T: 6,
    draw(q) {
      const k = clamp(q / 5.6), e = k * k * (3 - 2 * k), go = 70 * e, y = FOOT - 4 - go, x = 150, g = 250, top = -22, r = 50, z = 72 + go;
      return `${COG.wall()}<path d="M84-900H316V${FOOT}H84z" fill="#c3ccdb"/><path d="M84-900h7V${FOOT}h-7zM309-900h7V${FOOT}h-7zM206-900h4V${FOOT}h-4z" fill="#8b97ad"/>
        ${line([[x, y - 68], [x, top]], COL.ink, 4)}${line([[g, z], [g, top]], COL.ink, 4)}<circle cx="200" cy="${top}" r="${r}" fill="#ffc93c" stroke="${COL.ink}" stroke-width="5"/><circle cx="200" cy="${top}" r="${r - 14}" fill="#ffe08a"/>${[0, 1, 2].map((i) => line([polar(200, top, r - 14, go / r + (i * TAU) / 6), polar(200, top, 14 - r, go / r + (i * TAU) / 6)], '#c98f12', 5)).join('')}<rect x="180" y="${top - 16}" width="40" height="32" rx="7" fill="#2f7f86"/>${axle(200, top, 6)}
        <path d="M${x - 31} ${(y - 70).toFixed(1)}h62v72h-62z" fill="#5d6a84"/><path d="M${x - 26} ${(y - 65).toFixed(1)}h52v63h-52z" fill="#fff2cf"/>${person(x, y - 2, 'short', { s: 0.9 })}<path d="M${g - 24} ${z.toFixed(1)}h48v50h-48z" fill="#22304a"/><path d="M${g - 24} ${(z + 16).toFixed(1)}h48M${g - 24} ${(z + 33).toFixed(1)}h48" stroke="#8b97ad" stroke-width="3"/>${busy(k) ? arrow(x - 48, y - 18, -TAU / 4, 0.5, COL.short, 0.8) + arrow(g + 44, z + 6, TAU / 4, 0.5, COL.ink, 0.8) : ''}`;
    },
  };
  {
    const PICS = {
      flagpole: () => `${outside()}${earth()}<path d="M196-30h8V${FOOT}h-8z" fill="#c3ccdb"/>${wheel(212, -22, 0.5, 11)}${cord(`M222 8V-22A10 10 0 0 0 202-22V${FOOT - 40}`)}<path d="M224 20q22-10 44 0t44 0v52q-22 10-44 0t-44 0z" fill="#2f7f86"/><circle cx="268" cy="46" r="14" fill="#fff"/>${line([[222, 8], [222, 78]], '#7b4c2c', 3)}${person(176, FOOT, 'short', { s: 1.4, hands: [[17, -46], [18, -36]] })}`,
      crane: () => `${outside()}${earth()}<path d="M70-60h22V${FOOT}H70z" fill="#ffc93c"/><path d="M70-40l22 30-22 30 22 30-22 30 22 30-22 30 22 30" stroke="#c98f12" stroke-width="4" fill="none"/><path d="M40-72H330v16H40z" fill="#ffc93c"/><path d="M40-72l20 16 20-16 20 16 20-16 20 16 20-16 20 16 20-16 20 16 20-16 20 16 20-16 20 16 10-16" stroke="#c98f12" stroke-width="3" fill="none"/>${cord('M232-56V78A20 20 0 0 1 192 78V-56')}<path d="M206 70h12v38h-12z" fill="${COL.ink}"/>${wheel(212, 78, 0.6, 20)}<path d="M212 108v8q14 4 10 15t-20 4" fill="none" stroke="${COL.ink}" stroke-width="6" stroke-linecap="round"/>${line([[212, 134], [164, 164]], COL.ink, 3)}${line([[212, 134], [260, 164]], COL.ink, 3)}<path d="M150 164H274v16H150z" fill="#d43f2a"/>`,
      sledge: () => `${outside()}<path d="M-900 ${GROUND}H1300V1500H-900z" fill="#e9f3fa"/><path d="M-900 ${GROUND}H1300v5H-900z" fill="#c3dcea"/>${line([[150, FOOT - 14], [274, FOOT - 48]], '#7b4c2c', 4)}<path d="M50 ${FOOT - 24}h92v7H50z" fill="${COL.wood}"/><path d="M60 ${FOOT - 18}v14M128 ${FOOT - 18}v14" stroke="${COL.woodDark}" stroke-width="5"/><path d="M44 ${FOOT - 3}h98q14 0 12-16" fill="none" stroke="${COL.woodDark}" stroke-width="6" stroke-linecap="round"/>${LOADS.crate(94, FOOT - 24)}${person(300, FOOT, 'long', { s: 1.4, lean: 0.3, feet: [[-10, 0], [8, 0]], hands: [[-18, -34], [-16, -34]] })}`,
      climber: () => `${inside()}<path d="M150-900H300V${FOOT}H150z" fill="#8b94a6"/>${[[170, 20, '#d43f2a'], [270, 50, '#ffc93c'], [182, 90, '#46a3a8'], [262, 120, '#d43f2a'], [176, 150, '#ffc93c'], [276, 178, '#46a3a8'], [262, -10, '#46a3a8'], [170, -40, '#ffc93c']].map(([x, y, c]) => `<circle cx="${x}" cy="${y}" r="7" fill="${c}"/>`).join('')}${line([[222, -64], [222, -44]], COL.ink, 6)}${wheel(222, -42)}${cord(`M235 44V-42A13 13 0 0 0 209-42L118 ${FOOT - 62}`)}${person(234, 104, 'short', { s: 1.4, hands: [[20, -42], [-12, -58]], feet: [[-12, -2], [14, -6]], helmet: true })}${person(94, FOOT, 'long', { s: 1.4, lean: -0.1, hands: [[17, -44], [18, -34]] })}`,
      engine: () => `${COG.wall()}${beam(90, 330, -30, [322, 98])}<g transform="translate(-8 0)">${rig({ n: 4, x: 142, top: -6, up: 0.1, load: 'crate' }).replace(/<path d="M[^"]*" fill="#c98d4f"\/>/, '')}</g><path d="M150 152h88v12h14v30H136v-30h14z" fill="#5d6a84"/><path d="M158 138h20v14h-20zM206 138h20v14h-20z" fill="#8b97ad"/><circle cx="194" cy="178" r="13" fill="#22304a"/><circle cx="194" cy="178" r="6" fill="#c3ccdb"/>`,
      swing: () => `${outside()}${earth()}${line([[90, FOOT], [120, -30]], COL.woodDark, 10)}${line([[310, FOOT], [280, -30]], COL.woodDark, 10)}${line([[104, -30], [296, -30]], COL.wood, 11)}${line([[178, -26], [186, 146]], '#7b4c2c', 4)}${line([[222, -26], [214, 146]], '#7b4c2c', 4)}<path d="M172 146h56v8h-56z" fill="#d43f2a"/>${person(196, 184, 'short', { s: 1.4, hip: [0, -27], feet: [[18, -10], [20, -6]], hands: [[-8, -48], [13, -48]] })}`,
    };
    ROPE.hooks = { items: { flagpole: 'rollfixed', crane: 'rollloose', sledge: 'rollnone', climber: 'rollfixed', engine: 'rollloose', swing: 'rollnone' }, kinds: ['rollnone', 'rollfixed', 'rollloose'], draw: (k) => PICS[k]() };
  }
  ROPE.notes = (w) => ROPE.tackle.draw({ board: 4, q: 8, plain: true, w });
}
