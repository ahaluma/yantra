// Station nine: hydraulics. Water is blue, oil is amber. All vessels are drawn flat, so the width of
// a piston stands for its area: the coloured area that leaves one side arrives on the other.
const HYDRO = {};
{
  const WATER = '#4fb0dc', OIL = '#c9781a', GLASS = '#8b97ad', S = 1.2;
  const rect = (x, y, w, h, fill, more = '') => `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${Math.max(0, h).toFixed(1)}" fill="${fill}" ${more}/>`;
  /** An open cylinder with its bottom at y = to. x is the middle, y the lower side of the piston. */
  const tube = (x, w, from, to, y, fill) => `${rect(x - w / 2, from, w, to - from, '#fff', 'opacity=".55"')}${rect(x - w / 2, y, w, to - y, fill)}<path d="M${x - w / 2} ${from}V${to}M${x + w / 2} ${from}V${to}" stroke="${GLASS}" stroke-width="5" stroke-linecap="round"/>`;
  const piston = (x, w, y, h = 12) => rect(x - w / 2 + 2.5, y - h, w - 5, h, COL.ink, 'rx="2"');
  /** The rod with a handle that a child pushes down. It reaches past the wall on the child's side. */
  const handle = (x, w, y, top, side = -1) => `${line([[x, y - 10], [x, top]], '#5d6a84', 8)}${line([[x + side * (w / 2 + 9), top], [x - side * 10, top]], '#e8735f', 9)}${piston(x, w, y)}`;
  /** A child on a stool whose hands hold the handle at (x, y). side -1: standing to the left of it. */
  const pusher = (x, y, who, w, { side = -1, effort = 0, q = 0, stool = 50, s = S } = {}) => {
    const X = x + side * (w / 2 + 27), Y = GROUND - stool, h = [((x + side * (w / 2 + 5) - X) * -side) / s, (y - 3 - Y) / s];
    return `${stool ? `<path d="M${X - 22} ${Y}h44v${stool}h-44z" fill="${COL.wood}"/><path d="M${X - 22} ${Y}h44v7h-44z" fill="${COL.woodDark}"/>` : ''}${person(X, Y, who, { s, dir: -side, effort, phase: q, lean: 0.12, hands: [[h[0] + 6, h[1]], h] })}`;
  };
  /** A pipe with liquid. go moves the bright dots along it. */
  const pipe = (d, fill, go = null, w = 12) => `<path d="${d}" fill="none" stroke="${GLASS}" stroke-width="${w + 7}" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${fill}" stroke-width="${w}" stroke-linejoin="round"/>${go === null ? '' : `<path d="${d}" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-dasharray="0 16" stroke-dashoffset="${(-go).toFixed(1)}"/>`}`;
  const crate = (x, y, w = 62, h = 44) => `${rect(x - w / 2, y - h, w, h, COL.wood, `stroke="${COL.woodDark}" stroke-width="4"`)}<path d="M${x - w / 2} ${y - h / 2}h${w}" stroke="${COL.woodDark}" stroke-width="4"/>${[-18, 0, 17].map((d, i) => `<path d="M${x + d - 12} ${y - h - 2}q1-15 13-15t12 15z" fill="${i % 2 ? '#8b94a6' : '#aab3c4'}"/>`).join('')}`;
  const car = (x, y) => `<g transform="translate(${x - 199} ${y - 198})"><path d="M96 168q0-26 32-30l26-30h74l32 30q42 4 44 30v10H96z" fill="#d43f2a"/><path d="M162 116h28v24h-50zM198 116h26l22 24h-48z" fill="#cfeaf5"/>${[142, 256].map((c) => `<circle cx="${c}" cy="176" r="22" fill="${COL.ink}"/><circle cx="${c}" cy="176" r="9" fill="#c3ccdb"/>`).join('')}</g>`;

  // ================================================================ water pushes
  {
    const X = 200, W = 70, TOP = 98, END = 192;
    HYDRO.press = {
      sizes: ['air', 'water'], length: () => 4, cell: (s, w) => w.result[s],
      draw({ size, q }) {
        const push = size && q > 0 ? clamp(q / 1.2) * clamp((4 - q) / 0.6) : 0, y = 112 + (size === 'water' ? 0 : 34 * push), n = size === 'water' ? 7 : 4, rows = size === 'water' ? 8 : 4;
        const dots = Array.from({ length: n * rows }, (_, i) => `<circle cx="${(X - W / 2 + 8 + ((i % n) + 0.5) * ((W - 16) / n)).toFixed(1)}" cy="${mix(y + 7, END - 7, Math.floor(i / n) / (rows - 1)).toFixed(1)}" r="${size === 'water' ? 3.6 : 3}" fill="${size === 'water' ? '#fff' : '#8b97ad'}" opacity=".85"/>`).join('');
        return `${COG.wall()}${tube(X, W, TOP, END, y, size === 'water' ? WATER : '#e8f3f8')}${size ? dots : ''}<path d="M${X - W / 2 - 8} ${END - 2}h${W + 16}v10h${-W - 16}z" fill="${GLASS}"/>${handle(X, W, y, y - 70)}${pusher(X, y - 70, 'short', W, { q, stool: 80, effort: size === 'water' ? push : 0.3 * push })}${push ? arrow(X, y - 122, TAU / 4, 0.4 * push, COL.short) : ''}`;
      },
    };
  }
  HYDRO.hose = {
    T: 7,
    draw(q) {
      const d = q < 3.4 ? clamp((q - 0.4) / 2.4) : 1 - clamp((q - 3.8) / 2.4), first = q < 3.6, live = q > 0.4 && q < 2.8 ? 1 : q > 3.8 && q < 6.2 ? -1 : 0, A = 116, B = 284, W = 34, yl = 112 + 40 * d, yr = 152 - 40 * d;
      return `${COG.wall()}${pipe(`M${A} 178V190H${B}V178`, WATER, live ? 40 * d : null)}${tube(A, W, 98, 182, yl, WATER)}${tube(B, W, 98, 182, yr, WATER)}${handle(A, W, yl, yl - 56)}${handle(B, W, yr, yr - 56, 1)}${pusher(A, yl - 56, 'short', W, { q, stool: 66, effort: live > 0 ? 0.3 : 0 })}${pusher(B, yr - 56, 'long', W, { side: 1, q, stool: 66, effort: live < 0 ? 0.3 : 0 })}${live ? arrow(first ? A : B, (first ? yl : yr) - 104, TAU / 4, 0.3, first ? COL.short : COL.long) : ''}`;
    },
  };

  // ================================================================ a small piston lifts a big one
  /** The left piston is always the same and goes down 48. The right one is w wide. */
  const lift = (w, f, q, { effort = 0, tiles = 0, load = true } = {}) => {
    const A = 122, L = 26, B = 274, yl = 112 + 48 * f, yr = 162 - 48 * f * (L / w), top = yr - 26;
    const plate = `${line([[B, yr - 10], [B, top]], '#5d6a84', 12)}${rect(B - Math.max(w, 70) / 2, top - 6, Math.max(w, 70), 7, '#5d6a84', 'rx="3"')}`;
    const fields = tiles ? [0, 1, 2, 3].map((i) => rect(B - w / 2 + 2.5 + (i * (w - 5)) / 4, yr - 14, (w - 5) / 4, 14, i % 2 ? '#8fa3c9' : '#5d78ad', `stroke="${COL.ink}" stroke-width="1.500"`)).join('') : piston(B, w, yr);
    return { A, B, yl, yr, top, w, svg: `${pipe(`M${A} 184H${B + w / 2}`, WATER, f > 0 && f < 1 ? 48 * f : null)}${tube(A, L, 98, 191, yl, WATER)}${tube(B, w, 104, 191, yr, WATER)}${plate}${fields}${load ? crate(B, top - 6) : ''}${handle(A, L, yl, yl - 64)}${pusher(A, yl - 64, 'short', L, { q, effort, stool: 72 })}` };
  };
  {
    const W = { thin: 26, middle: 52, thick: 104 };
    HYDRO.width = {
      sizes: Object.keys(W), W, force: { thin: 1, middle: 0.5, thick: 0.25 }, rise: { thin: 40, middle: 20, thick: 10 }, length: () => 4, cell: (s, w) => w.result[s],
      draw({ size, q }) {
        const f = size ? clamp(q / 3.4) : 0, force = this.force[size] || 0, k = lift(W[size] || 26, f, q, { effort: f > 0 && f < 1 ? force : 0 });
        return `${COG.wall()}${k.svg}${f > 0 && f < 1 ? arrow(k.A, k.yl - 94 - 38 * force, TAU / 4, force, COL.short) : ''}`;
      },
    };
  }
  HYDRO.spots = {
    T: 8,
    draw(q) {
      const f = 0.02 * clamp(q / 0.8) + 0.98 * clamp((q - 5) / 2.6), k = lift(104, f, q, { effort: q > 0.4 && q < 7.6 ? 0.3 : 0, tiles: 4 }), push = q > 0.4;
      return `${COG.wall()}${k.svg}${push ? `${arrow(k.A, k.yl - 104, TAU / 4, 0.25, COL.short)}<circle cx="${k.A + 24}" cy="${k.yl - 90}" r="11" fill="#fff"/>${word(k.A + 24, k.yl - 85, 1, 'num')}` : ''}${[0, 1, 2, 3].map((i) => (q > 1.2 + i * 0.8 ? `${arrow(k.B - 39 + i * 26, k.yr + 27, -TAU / 4, 0.12, COL.short, 0.85)}<circle cx="${k.B - 39 + i * 26}" cy="${k.top - 84}" r="11" fill="#fff"/>${word(k.B - 39 + i * 26, k.top - 79, i + 1, 'num')}` : '')).join('')}`;
    },
  };
  {
    const N = 6, A = 104, B = 284, D = 28, SMALL = 14, BIG = 68;
    HYDRO.carjack = {
      T: 9, N,
      /** Strokes made so far. In the first half of a stroke the piston goes up and takes in new oil. */
      draw(q) {
        const n = clamp((q - 0.3) / 8.2) * N, whole = Math.min(N - 1, Math.floor(n)), part = n >= N ? 1 : n - whole, down = part > 0.5, up = down ? 1 - (part - 0.5) * 2 : part * 2;
        const pushed = whole + (down || n >= N ? 1 - up : 0), yl = 168 - D * up, yr = 178 - (pushed * D * SMALL) / BIG, oil = 122 + (whole + (part > 0 ? (down ? 1 : up) : 0)) * ((D * SMALL) / 40), live = n > 0 && n < N, top = yr - 24, hy = yl - 46;
        return `${COG.wall()}${pipe(`M${A} 187H${B + BIG / 2}`, OIL, live && down ? 28 * (1 - up) : null)}${tube(154, 40, 106, 192, oil, OIL)}${tube(A, SMALL, 126, 192, yl, OIL)}${tube(B, BIG, 142, 192, yr, OIL)}${piston(B, BIG, yr)}${line([[B, yr - 10], [B, top]], '#5d6a84', 16)}${rect(B - 92, top - 7, 184, 8, '#5d6a84', 'rx="3"')}${car(B, top - 7)}${handle(A, SMALL, yl, hy)}${pusher(A, hy, 'short', SMALL, { q, stool: 26, effort: live && down ? 0.3 : 0 })}${n > 0 ? `<circle cx="${A + 12}" cy="50" r="17" fill="#fff"/>${word(A + 12, 57, Math.min(N, whole + 1), 'num')}` : ''}`;
      },
    };
  }

  // ================================================================ every day
  /** A cylinder from P towards Q with a rod that reaches Q. k: how far the piston is out, 0 to 1. */
  const ram = (P, Q, len, w, k) => {
    const a = (Math.atan2(Q[1] - P[1], Q[0] - P[0]) * 360) / TAU, d = Math.hypot(Q[0] - P[0], Q[1] - P[1]), at = 10 + (len - 24) * k;
    return `<g transform="translate(${p2(P)}) rotate(${a.toFixed(1)})">${line([[at, 0], [d, 0]], '#8b97ad', 9)}${rect(0, -w / 2, len, w, OIL, `stroke="${COL.ink}" stroke-width="4" rx="4"`)}${line([[at, 0], [len, 0]], '#dfe5ef', 7)}${rect(at - 4, -w / 2 + 1, 9, w - 2, COL.ink)}</g><circle cx="${P[0]}" cy="${P[1]}" r="6" fill="#5d6a84"/><circle cx="${Q[0].toFixed(1)}" cy="${Q[1].toFixed(1)}" r="6" fill="#5d6a84"/>`;
  };
  {
    const P = [128, 134], Q = [176, 184], LOW = 0.12, HIGH = 0.72, YELLOW = '#ffc93c';
    HYDRO.digger = {
      sizes: ['shut', 'below', 'above'], length: () => 4, cell: (s, w) => w.result[s],
      k: (size, q) => { const f = clamp(q / 3.4); return size === 'below' ? f : size === 'above' ? 1 - f : 0; },
      draw({ size, q }) {
        const k = this.k(size, q), a = mix(LOW, HIGH, k), on = (r, up = 0) => [P[0] + r * Math.cos(a) - up * Math.sin(a), P[1] - r * Math.sin(a) - up * Math.cos(a)], live = size && size !== 'shut' && q > 0 && q < 3.4, R = on(112, -4), T = on(196), u = Math.atan2(R[1] - Q[1], R[0] - Q[0]), low = [Q[0] + 8 * Math.cos(u) + 14 * Math.sin(u), Q[1] + 8 * Math.sin(u) - 14 * Math.cos(u)], high = [Q[0] + 66 * Math.cos(u) + 14 * Math.sin(u), Q[1] + 66 * Math.sin(u) - 14 * Math.cos(u)];
        const hose = (e, active) => { const d = `M120 164Q${((120 + e[0]) / 2).toFixed(1)} ${(e[1] - 12).toFixed(1)} ${p2(e)}`; return `<path d="${d}" fill="none" stroke="${COL.ink}" stroke-width="8" stroke-linecap="round"/>${active ? `<path d="${d}" fill="none" stroke="#ffd45e" stroke-width="5" stroke-linecap="round" stroke-dasharray="0 11" stroke-dashoffset="${(-active * q * 26).toFixed(1)}"/>` : ''}`; };
        return `${outside(true)}${earth()}<path d="M22 178q0-16 16-16h134q16 0 16 16t-16 22H38q-16 0-16-22z" fill="${COL.ink}"/>${[42, 78, 114, 150].map((x) => `<circle cx="${x + 9}" cy="182" r="10" fill="#8b97ad"/>`).join('')}<path d="M24 122h118v42H24z" fill="${YELLOW}"/><path d="M46 62h58q8 0 10 8l12 52H46z" fill="${YELLOW}"/><path d="M58 72h42l11 40H58z" fill="#cfeaf5"/>${person(72, 137, 'long', { s: 0.95, hands: [[14, -28], [17, -26]] })}<path d="M46 112h82v52H46z" fill="${YELLOW}"/><path d="M160 164h28v28h-28z" fill="${COL.ink}"/>
          ${line([P, on(110, 14), T], '#e0a21c', 22)}${line([P, on(110, 14), T], YELLOW, 16)}${line([T, [T[0] + 12, T[1] + 34]], YELLOW, 14)}<path transform="translate(${(T[0] + 12).toFixed(1)} ${(T[1] + 34).toFixed(1)})" d="M-26 0h52l-7 26q-19 9-38 0z" fill="#5d6a84" stroke="${COL.ink}" stroke-width="2.500"/><path transform="translate(${(T[0] + 12).toFixed(1)} ${(T[1] + 34).toFixed(1)})" d="M-22-1q3-15 15-14 9-10 18 0 11 0 12 14z" fill="#8d5328"/><circle cx="${P[0]}" cy="${P[1]}" r="8" fill="#5d6a84"/>
          ${hose(low, live ? (size === 'below' ? 1 : -1) : 0)}${hose(high, live ? (size === 'above' ? 1 : -1) : 0)}${ram(Q, R, 74, 28, k)}`;
      },
    };
  }
  {
    const wheel = (x, r) => `<circle cx="${x}" cy="${GROUND - r}" r="${r}" fill="${COL.ink}"/><circle cx="${x}" cy="${GROUND - r}" r="${r * 0.42}" fill="#c3ccdb"/>`;
    const PICS = {
      tipper: () => `${outside(true)}${earth()}<path d="M30 160h300v14H30z" fill="${COL.ink}"/><path d="M262 96h44q12 0 18 14l14 34v28h-76z" fill="#1f62b5"/><path d="M282 106h22q6 0 9 8l9 24h-40z" fill="#cfeaf5"/>${ram([226, 164], [206, 72], 60, 20, 0.9)}<g transform="translate(58 158) rotate(-28)"><path d="M0-8h206v-58H-14z" fill="#d43f2a"/><path d="M-10-54q40-28 90-22t118 18v6z" fill="#b98a4e"/><path d="M50-12v-50M104-12v-50M156-12v-50" stroke="#a92c1b" stroke-width="5"/></g><path d="M-6 ${GROUND}q14-44 40-50 20 20 24 50z" fill="#b98a4e"/>${wheel(96, 22)}${wheel(146, 22)}${wheel(296, 22)}`,
      crane: () => ROPE.hooks.draw('crane'),
      chair: () => `${inside()}<path d="M150 ${GROUND}q4-12 22-12h56q18 0 22 12z" fill="${COL.ink}"/>${rect(184, 142, 32, 48, OIL, `stroke="${COL.ink}" stroke-width="4"`)}${rect(192, 116, 16, 44, '#c3ccdb')}<g transform="translate(26 0)"><path d="M140 104h64q8 0 8 8t-8 8h-64z" fill="#d43f2a"/><path d="M130 44q0-8 8-8t9 8l4 72h-14z" fill="#d43f2a"/>${line([[192, 188], [240, 178]], '#5d6a84', 8)}${person(166, 134, 'long', { s: 1.2, hip: [0, -27], feet: [[24, -6], [27, -4]], hands: [[16, -32], [18, -31]] })}</g>`,
      flagpole: () => ROPE.hooks.draw('flagpole'),
      loader: () => `${outside(true)}${earth()}<path d="M92 92h72v70H92z" fill="none" stroke="#2f8a5b" stroke-width="9" stroke-linejoin="round"/><path d="M96 98h64v40H96z" fill="#cfeaf5"/><path d="M86 136h158q12 0 12 12v26H86z" fill="#2f8a5b"/>${line([[206, 150], [262, 84], [322, 92]], '#22304a', 12)}${ram([212, 176], [266, 92], 66, 18, 0.8)}<path d="M316 66h54l-8 40h-38z" fill="#8b97ad" stroke="${COL.ink}" stroke-width="3"/><path d="M318 66q8-22 26-20t24 20z" fill="#e3b44a"/>${wheel(112, 38)}${wheel(236, 24)}`,
      garage: () => `${inside()}${rect(180, 128, 40, 72, OIL, `stroke="${COL.ink}" stroke-width="4"`)}${rect(190, 84, 20, 62, '#c3ccdb')}${rect(100, 78, 200, 9, '#5d6a84', 'rx="3"')}${car(200, 78)}${person(290, GROUND, 'short', { s: 1.15, dir: -1, hands: [[10, -64], [14, -66]] })}`,
    };
    HYDRO.fluids = { items: { tipper: 'fluid', crane: 'cord', chair: 'fluid', flagpole: 'cord', loader: 'fluid', garage: 'fluid' }, kinds: ['fluid', 'cord'], draw: (k) => PICS[k]() };
  }
  HYDRO.notes = () => HYDRO.width.draw({ size: 'thick', q: 3.39 });
}
