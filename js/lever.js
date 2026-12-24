// The second station: the lever. A stick turns around one point. The further away from it a hand
// pushes, the less strength it needs and the longer its way. The numbers are those of the boards:
// a load as heavy as 12 bottles sits 1 metre from the turning point, the hand 1 to 4 metres.
const LEVER = {};
{
  const pair = (s, l) => ({ T: 5, way: { short: s / l, long: 1 }, force: { short: 1, long: s / l } });
  /** Both hands move at the same speed, so the one on the short lever is done first. */
  const both = (d, q) => ({ short: clamp(q / (d.T * d.way.short)), long: clamp(q / d.T) });
  const polar = (x, y, r, a) => [x + r * Math.cos(a), y + r * Math.sin(a)];
  const dot = ([x, y], r = 6) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="#ffc93c" stroke="${COL.ink}" stroke-width="3"/>`;
  /** Hand and sleeve at (x, y), the arm comes from (fx, fy). */
  const fist = ([x, y], [fx, fy], who) => line([[fx, fy], [mix(fx, x, 0.62), mix(fy, y, 0.62)]], CAST.shirt(who), 15) + line([[mix(fx, x, 0.62), mix(fy, y, 0.62)], [x, y]], COL.skin, 11) + `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="9.500" fill="${COL.skin}"/><path d="M${(x - 4).toFixed(1)} ${(y + 2).toFixed(1)}v5M${x.toFixed(1)} ${(y + 3).toFixed(1)}v5M${(x + 4).toFixed(1)} ${(y + 2).toFixed(1)}v5" stroke="#9c6640" stroke-width="1.500" stroke-linecap="round"/>`;
  const rockShape = '<path d="M-33 0Q-43-46-8-56Q34-60 34-27H15L10 0z" fill="#8b94a6"/><path d="M10 0L15-27H34Q34-60-8-56Q22-46 4-20Q-2-8 0 0z" fill="#6f788b"/>';

  // ---------------------------------------------------------------- a door seen from above
  {
    const NEAR = 38, FAR = 118, d = pair(NEAR, FAR), Y = 112, HINGE = { short: 36, long: 236 };
    const above = (x, y, a, who, q, go) => { const s = go ? 4 * Math.sin(q * 8) : 0; return `<g transform="translate(${p2([x, y])}) rotate(${((a * 360) / TAU + 90).toFixed(1)})"><ellipse cx="-5" cy="${12 + s}" rx="4" ry="7" fill="#2b3550"/><ellipse cx="5" cy="${12 - s}" rx="4" ry="7" fill="#3b4870"/>${line([[-10, 0], [-6, -18]], COL.skin, 5)}${line([[10, 0], [6, -18]], COL.skin, 5)}<ellipse rx="15" ry="8" fill="${CAST.shirt(who)}"/><circle r="9.500" fill="${CAST.who(who) === 'short' ? '#4b2a1d' : '#1d1a22'}"/>${who === 'short' ? '<path d="M-3 7h6l2 12h-10z" fill="#4b2a1d"/>' : ''}</g>`; };
    const door = (who, r, k, q) => {
      const x = HINGE[who], a = -1.1 * k, p = polar(x, Y, r, a), n = a - TAU / 4, me = polar(...p, 25, n + Math.PI), go = k > 0 && k < 1;
      return `${line([[x, Y], polar(x, Y, 126, a)], '#2f7f86', 10)}${line([[x, Y - 1], polar(x, Y - 1, 126, a)], '#46a3a8', 5)}<circle cx="${polar(x, Y, 118, a)[0].toFixed(1)}" cy="${(polar(x, Y, 118, a)[1] + 6).toFixed(1)}" r="4" fill="#ffc93c"/>${dot([x, Y], 7)}${above(...me, n, who, q, go)}${go ? arrow(...polar(...p, 12, n), n, d.force[who], COL[who], 0.8) : ''}`;
    };
    DAILY.door = { ...d, draw: (q, w) => { const k = both(d, q); return `<path d="M-900-900H1300V${Y}H-900z" fill="#e8c48a"/><path d="M-900 ${Y}H1300V1500H-900z" fill="#8a5636"/><path d="M-900 ${Y - 8}H${HINGE.short - 4}v16H-900zM${HINGE.short + 128} ${Y - 8}H${HINGE.long - 4}v16H${HINGE.short + 128}zM${HINGE.long + 128} ${Y - 8}H1300v16H${HINGE.long + 128}z" fill="#fff"/>${door('short', NEAR, k.short, q)}${door('long', FAR, k.long, q)}${tags(w.short, 90, w.long, 310)}`; } };
  }

  // ---------------------------------------------------------------- a paint tin with a tight lid
  {
    const IN = 9, d = pair(26, 96), RIM = { short: 118, long: 262 }, TOP = 132;
    const tin = (who, r, k, over, col) => {
      const x = RIM[who], a = -0.42 + 0.5 * k, end = polar(x, TOP - 3, r, a), pop = 0.1 * k + 0.25 * over;
      const tool = who === 'short' ? `${line([polar(x, TOP - 3, -IN, a), polar(x, TOP - 3, r, a)], '#c98f12', 6)}` : `${line([polar(x, TOP - 3, -IN, a), polar(x, TOP - 3, r, a)], '#5d6a84', 6)}<g transform="translate(${p2(end)}) rotate(${((a * 360) / TAU).toFixed(1)})"><ellipse cx="6" rx="15" ry="7" fill="#8b97ad"/></g>`;
      return `<path d="M${x - 86} ${TOP}h86v68h-86z" fill="#e4e9f0"/><path d="M${x - 86} ${TOP + 14}h86v40h-86z" fill="${col}"/><path d="M${x - 16} ${TOP}h16v68h-16z" fill="${COL.ink}" opacity=".12"/><g transform="translate(${x - 84} ${TOP}) rotate(${(-pop * 57.3).toFixed(1)})"><path d="M0-7h80v8H0z" fill="#aeb8ca"/><path d="M0-7h80v3H0z" fill="#d5dce8"/></g>${tool}${dot([x, TOP - 1], 5)}${fist([end[0], end[1] - 7], [end[0] + 26, end[1] - 74], who)}${k > 0 && k < 1 ? arrow(end[0] - 24, end[1] - 74, TAU / 4, d.force[who], COL[who], 0.75) : ''}`;
    };
    DAILY.tin = { ...d, draw: (q, w) => { const k = both(d, q); return `${inside()}${tin('short', 26, k.short, clamp((q - d.T * d.way.short) / 0.3), '#3f9a5b')}${tin('long', 96, k.long, clamp((q - d.T) / 0.3), '#f08a24')}${tags(w.short, 80, w.long, 270)}`; } };
  }

  // ---------------------------------------------------------------- a tight nut, two spanners
  {
    const d = pair(42, 126), AT = { short: [52, 118], long: [216, 118] };
    const spanner = (who, r, k) => {
      const [x, y] = AT[who], a = -0.55 + 0.95 * k, end = polar(x, y, r, a), deg = (a * 360) / TAU;
      return `<g transform="translate(${x} ${y}) rotate(${deg.toFixed(1)})"><path d="M10-7H${r + 8}q8 0 8 7t-8 7H10z" fill="#8b97ad"/><path d="M10-7H${r + 8}q6 0 8 5H10z" fill="#c3ccdb"/><path d="M-17-13Q-4-26 14-16L20 0L14 16Q-4 26-17 13L-4 11L-11 0L-4-11z" fill="#8b97ad"/><path d="M12 0L6 10.400H-6L-12 0L-6-10.400H6z" fill="#ffc93c" stroke="${COL.ink}" stroke-width="2.500"/><circle r="4" fill="${COL.ink}"/></g>${fist(end, [end[0] + (who === 'short' ? 52 : 30), Math.max(end[1] + 78, 214)], who)}${k > 0 && k < 1 ? arrow(end[0] + 24, end[1] - 34, a + TAU / 4, d.force[who], COL[who], 0.75) : ''}`;
    };
    DAILY.spanner = { ...d, draw: (q, w) => { const k = both(d, q); return `${inside()}<path d="M14 82H380v74H14z" fill="${COL.wood}"/><path d="M14 148H380v8H14z" fill="${COL.woodDark}"/><path d="M34 100h70M140 138h90M260 98h90" stroke="${COL.woodDark}" stroke-width="2" stroke-linecap="round" opacity=".6"/>${spanner('short', 42, k.short)}${spanner('long', 126, k.long)}<path d="M-900 208H1300V1500H-900z" fill="#8a5636"/>${tags(w.short, 74, w.long, 290)}`; } };
  }

  // ---------------------------------------------------------------- a heavy stone, by hand or with a pole
  {
    const UP = 14, ARM = 38, d = pair(1, 3), PIV = [272, 166];
    DAILY.stone = {
      ...d,
      draw(q, w) {
        const k = both(d, q), a = Math.asin(UP / 2 / ARM) * (2 * k.long - 1), tip = polar(...PIV, -ARM, a), end = polar(...PIV, 3 * ARM, a), sy = GROUND - UP * k.short, low = (end[1] - 146) / 42, mx = end[0] + 2;
        const key = (x) => `<g transform="translate(${x} ${GROUND - 4})"><circle r="4.500" fill="none" stroke="#ffc93c" stroke-width="3"/><path d="M4 0h14m-3 0v4m-5-4v4" stroke="#ffc93c" stroke-width="3"/></g>`;
        const go = (x) => x > 0 && x < 1;
        return `${outside()}${earth()}${key(56)}${key(202)}<g transform="translate(64 ${sy.toFixed(1)})">${rockShape}</g>${person(116, GROUND, 'short', { dir: -1, hip: [-7, -17], lean: 0.55, effort: q > 0 ? 1 : 0, phase: q, hands: [[24, sy - GROUND - 25], [27, sy - GROUND - 25]] })}
          <g transform="translate(${(tip[0] - 24).toFixed(1)} ${(tip[1] + 27).toFixed(1)})">${rockShape}</g><path d="M${PIV[0] - 22} ${GROUND}Q${PIV[0] - 16} ${PIV[1] + 6} ${PIV[0]} ${PIV[1] + 3}Q${PIV[0] + 18} ${PIV[1] + 6} ${PIV[0] + 24} ${GROUND}z" fill="#b5523a"/>${person(mx - 14, GROUND, 'long', { hip: [-4 * low, -25 + 6 * low], lean: 0.15 + 0.35 * low, hands: [[14, end[1] - GROUND - 3], [18, end[1] - GROUND - 3]] })}${line([tip, polar(...PIV, 3 * ARM + 8, a)], COL.woodDark, 8)}${line([[tip[0], tip[1] - 1.5], polar(PIV[0], PIV[1] - 1.5, 3 * ARM + 8, a)], COL.wood, 4)}${dot(PIV)}
          ${go(k.short) ? arrow(100, 118, -TAU / 4, 1, COL.short, 0.75) : ''}${go(k.long) ? arrow(end[0] - 40, 104, TAU / 4, 1 / 3, COL.long, 0.8) : ''}${tags(w.short, 80, w.long, 290)}`;
      },
    };
  }

  // ---------------------------------------------------------------- the experiment: 1, 2, 3 or 4 metres
  {
    const M = 66, P = [110, 150], UP = 13, WALL = 334, CM = 20;
    LEVER.arm = {
      force: SIM.bottles, seconds: SIM.seconds, way: (n) => n * CM,
      /** space: metres between the turning point and a wall */
      outcome: (n, { can = Infinity, space = Infinity } = {}) => (n > space ? 'fit' : SIM.bottles(n) > can ? 'heavy' : 'works'),
      length(n, o) { return { works: SIM.seconds(n), heavy: 2.4, fit: 2 }[this.outcome(n, o)]; },
      draw({ board: n, q, load = 'bottles', can, space, w, plain }) {
        const out = n && this.outcome(n, { can, space }), on = n && q > 0, L = n || 1, sweep = Math.asin(UP / 2 / M);
        // With a wall in the way the pole comes to rest on top of it
        const k = !on ? 0 : out === 'works' ? clamp(q / SIM.seconds(n)) : out === 'heavy' ? 0.07 * Math.sin(clamp(q / 2.4) * Math.PI) : 0.42 * clamp(q / 1.2);
        const a = sweep * (2 * k - 1), tip = polar(...P, -M, a), end = polar(...P, L * M, a), busy = on && k < 1 && q < this.length(n, { can, space }), effort = busy ? (out === 'heavy' ? 1 : clamp(SIM.bottles(n) / 9)) : 0;
        const reach = GROUND - end[1], low = clamp((62 - reach) / 40), shelf = GROUND - polar(...P, -M, -sweep)[1] - 3, mx = n ? end[0] - 15 : 250;
        let ticks = '';
        if (n) for (let i = 1; i <= n; i++) { const m = polar(...P, (i - 0.5) * M, a), e = polar(...P, i * M, a); if (i < n) ticks += line([[e[0], e[1] - 6], [e[0], e[1] + 5]], '#fff', 2.5); ticks += word(m[0].toFixed(1), (m[1] + 22).toFixed(1), i, 'num'); }
        const pole = (x) => line([[tip[0] - 12, tip[1] - (12 * Math.sin(a))], end], COL.woodDark, 9) + line([[tip[0] - 12, tip[1] - 2 - (12 * Math.sin(a))], [end[0], end[1] - 2]], COL.wood, 5) + x;
        const wallTop = 146, wall = space ? `<path d="M${WALL} ${wallTop}h16V${GROUND}h-16z" fill="#8b94a6"/><path d="M${WALL} ${wallTop}h16v5h-16z" fill="#b9c0cd"/><path d="M${WALL} ${wallTop + 18}h16M${WALL} ${wallTop + 34}h16M${WALL + 8} ${wallTop + 5}v13M${WALL + 5} ${wallTop + 18}v16M${WALL + 10} ${wallTop + 34}v20" stroke="#6f788b" stroke-width="1.500"/>` : '';
        return `${outside(!plain)}${earth()}<path d="M${P[0] - M - 24} ${(GROUND - shelf).toFixed(1)}h40V${GROUND}h-40z" fill="#8d5328"/><path d="M${P[0] - M - 24} ${(GROUND - shelf).toFixed(1)}h40v5h-40z" fill="#e9bd83"/>
          ${person(mx, GROUND, 'short', { s: 1.1, hip: [-5 * low, -25 + 9 * low], lean: n ? 0.1 + 0.55 * low : 0, effort, phase: q, hands: n ? [[13, -reach / 1.1 - 3], [16, -reach / 1.1 - 3]] : null })}${wall}
          <path d="M${P[0]} ${P[1] + 2}L${P[0] + 22} ${GROUND}h-44z" fill="#d43f2a"/><path d="M${P[0]} ${P[1] + 2}L${P[0] - 22} ${GROUND}h16z" fill="#f0705a"/>${n ? pole(ticks) : ''}${dot(P)}<g transform="translate(${tip[0].toFixed(1)} ${(tip[1] + 8).toFixed(1)}) rotate(${((a * 360) / TAU).toFixed(1)})">${LIFT.load(load)}</g>
          ${busy && out !== 'fit' ? arrow(end[0] + (n > 3 ? -44 : 26), Math.max(end[1] - 56, 84), TAU / 4, SIM.bottles(n) / 12, COL.short, 0.7) : ''}${plain ? '' : LIFT.meter({ need: n ? SIM.bottles(n) : 0, can, w, sec: on && out === 'works' ? Math.min(q, SIM.seconds(n)) : 0 })}`;
      },
    };
  }

  /** Strength as a bar at the top left. */
  const gauge = (w, f) => `${word(14, 15, w.short, 'dark', 'start')}<rect x="14" y="22" width="150" height="18" rx="6" fill="#fff" opacity=".6"/><rect x="14" y="22" width="${(150 * f).toFixed(1)}" height="18" rx="6" fill="${COL.short}"/>`;

  // ---------------------------------------------------------------- the same pole, the turning point moves
  {
    const X = 56, U = 62, Y = 158, HAND = 24, AT = { near: 1, middle: 2, far: 3 };
    LEVER.pivot = {
      sizes: ['near', 'middle', 'far'], AT,
      force: Object.fromEntries(Object.entries(AT).map(([k, n]) => [k, n / (4 - n) / 3])),
      rise: Object.fromEntries(Object.entries(AT).map(([k, n]) => [k, n / (4 - n)])),
      length: () => 2.6,
      cell: (x, words) => words.result[x],
      draw({ size, q, w }) {
        const n = AT[size || 'near'], px = X + n * U, arm = (4 - n) * U, s = Math.asin(HAND / 2 / arm), k = size ? clamp(q / 2.4) : 0, a = s * (2 * k - 1), tip = polar(px, Y, -n * U, a), end = polar(px, Y, arm, a), floor = polar(px, Y, -n * U, -s)[1], busy = k > 0 && k < 1, reach = GROUND - end[1], low = clamp((58 - reach) / 40);
        return `${outside(true)}${earth()}${size && floor < GROUND - 10 ? `<path d="M${X - 20} ${(floor + 4).toFixed(1)}h40V${GROUND}h-40z" fill="#8d5328"/><path d="M${X - 20} ${(floor + 4).toFixed(1)}h40v4h-40z" fill="#e9bd83"/>` : ''}
          ${person(size ? end[0] + 15 : 340, GROUND, 'short', { dir: -1, hip: [-4 * low, -25 + 8 * low], lean: size ? 0.1 + 0.4 * low : 0, effort: busy ? this.force[size] : 0, phase: q, hands: size ? [[14, -reach - 4], [17, -reach - 4]] : null })}
          ${size ? `<path d="M${px} ${Y + 2}l20 ${GROUND - Y - 2}h-40z" fill="#d43f2a"/><path d="M${px} ${Y + 2}l-20 ${GROUND - Y - 2}h15z" fill="#f0705a"/>${line([[tip[0], tip[1]], end], COL.woodDark, 9)}${line([[tip[0], tip[1] - 2], [end[0], end[1] - 2]], COL.wood, 5)}${dot([px, Y])}<path d="M${X - 32} ${(floor - 4).toFixed(1)}V${(tip[1] - 4).toFixed(1)}" stroke="#fff" stroke-width="5" stroke-linecap="round"/><g transform="translate(${tip[0].toFixed(1)} ${(tip[1] + 8).toFixed(1)})">${LIFT.load('pumpkins')}</g>` : `<g transform="translate(${X} ${GROUND + 8})">${LIFT.load('pumpkins')}</g>${line([[120, 194], [300, 194]], COL.woodDark, 9)}${line([[120, 192], [300, 192]], COL.wood, 5)}`}
          ${busy ? arrow(end[0] + 6, end[1] - 92, TAU / 4, this.force[size], COL.short, 0.75) : ''}${gauge(w, size ? this.force[size] : 0)}`;
      },
    };
  }

  // ---------------------------------------------------------------- the seesaw with a big bear
  {
    const C = [200, 168], U = 46, BEAR = 2.5;
    LEVER.seesaw = {
      BEAR,
      outcome: (n) => (n > BEAR ? 'works' : 'heavy'),
      length(n) { return this.outcome(n) === 'works' ? 2 : 1.6; },
      draw({ board: n, q }) {
        const down = -0.17, k = !n ? 0 : this.outcome(n) === 'works' ? clamp(q / 1.6) : 0.06 * Math.abs(Math.sin(clamp(q / 1.4) * TAU)), a = down * (1 - 2 * (k * k * (3 - 2 * k))), deg = (a * 360) / TAU;
        const seat = (i) => polar(C[0], C[1] - 7, i * U, a), B = seat(-1), me = n ? seat(n) : [350, GROUND];
        const bear = `<g transform="translate(${p2(B)}) rotate(${deg.toFixed(1)})"><circle cx="-15" cy="-66" r="8" fill="#8d5328"/><circle cx="15" cy="-66" r="8" fill="#8d5328"/><ellipse cy="-20" rx="25" ry="22" fill="#a8693a"/><ellipse cy="-17" rx="14" ry="14" fill="#e2ab66"/><circle cy="-51" r="20" fill="#a8693a"/><ellipse cy="-45" rx="9" ry="7" fill="#e2ab66"/><circle cx="-7" cy="-55" r="2.200" fill="${COL.ink}"/><circle cx="7" cy="-55" r="2.200" fill="${COL.ink}"/><ellipse cy="-48" rx="3.500" ry="2.500" fill="${COL.ink}"/><ellipse cx="-19" cy="-5" rx="9" ry="7" fill="#8d5328"/><ellipse cx="19" cy="-5" rx="9" ry="7" fill="#8d5328"/><ellipse cx="-25" cy="-26" rx="7" ry="12" fill="#8d5328"/><ellipse cx="25" cy="-26" rx="7" ry="12" fill="#8d5328"/></g>`;
        const kid = n ? person(...me, 'long', { dir: -1, hip: [0, -5], lean: 0.05, feet: [[9, 9], [13, 10]], hands: [[12, -7], [13, -6]] }) : person(...me, 'long', { dir: -1 });
        return `${outside()}${tree(24, 202, 1.1)}${earth()}<path d="M200 166l20 34h-40z" fill="#5d6a84"/>${line([polar(C[0], C[1] - 3, -150, a), polar(C[0], C[1] - 3, 150, a)], '#c98f12', 9)}${line([polar(C[0], C[1] - 5, -150, a), polar(C[0], C[1] - 5, 150, a)], '#ffc93c', 5)}${[1, 2, 3].map((i) => { const s = seat(i); return `<g transform="translate(${p2(s)}) rotate(${deg.toFixed(1)})"><path d="M-9-1h18v5h-18z" fill="${COL.long}"/></g>${word(s[0].toFixed(1), 220, i, 'tag')}`; }).join('')}${dot(C)}${bear}${kid}`;
      },
    };
  }

  // ---------------------------------------------------------------- levers in disguise: the wheelbarrow
  LEVER.barrow = {
    T: 5,
    draw(q) {
      const up = clamp(q / 1.4), a = 0.2 * up, go = clamp((q - 1.8) / 3), W = [178 - 90 * go, GROUND - 17], H = polar(...W, 158, -0.12 - a), walking = go > 0 && go < 1, c = q * 7, step = (z) => [6 * Math.cos(c + z), -Math.max(0, 4 * Math.sin(c + z))], mx = H[0] + 12, low = 1 - up;
      return `${outside()}${earth()}${person(mx, GROUND, 'short', { dir: -1, hip: [-5 * low, -25 + 7 * low], lean: 0.05 + 0.5 * low, effort: 0.2, feet: walking ? [step(0), step(Math.PI)] : undefined, hands: [[12, H[1] - GROUND], [14, H[1] - GROUND + 1]] })}
        <g transform="translate(${p2(W)}) rotate(${(-a * 57.3).toFixed(1)})"><g transform="translate(66 -14) scale(1.7)">${LIFT.load('pumpkins')}</g>${line([[0, 0], [158, -19]], COL.woodDark, 6)}<path d="M96-10l8 26" stroke="#5d6a84" stroke-width="5" stroke-linecap="round"/><path d="M24-36L112-40L98-10L46-6z" fill="#2f7f86"/><path d="M24-36L112-40L110-34L27-30z" fill="#46a3a8"/></g>
        <circle cx="${W[0].toFixed(1)}" cy="${W[1]}" r="15" fill="#fff" fill-opacity=".4" stroke="${COL.ink}" stroke-width="5"/>${[0, 1, 2].map((i) => line([polar(...W, 13, -go * 6 + (i * TAU) / 6), polar(...W, -13, -go * 6 + (i * TAU) / 6)], '#5d6a84', 2)).join('')}<circle cx="${W[0].toFixed(1)}" cy="${W[1]}" r="4" fill="${COL.ink}"/>${up > 0 && up < 1 ? arrow(H[0] + 4, H[1] - 24, -TAU / 4, 0.4, COL.short, 0.8) : ''}`;
    },
  };

  // ---------------------------------------------------------------- the nutcracker
  {
    const H = [66, 116], L = 210, R = 17, AT = { front: 210 / 3, middle: 420 / 3, back: 195 };
    LEVER.nut = {
      sizes: ['back', 'middle', 'front'], AT,
      force: Object.fromEntries(Object.entries(AT).map(([k, d]) => [k, d / 195])),
      length: () => 2.4,
      cell: (x, words) => words.result[x],
      draw({ size, q, w }) {
        const d = AT[size] || 0, k = size ? clamp(q / 1.6) : 0, r = R - 5 * k, over = size && q >= 1.6, a = size ? Math.asin((over ? R - 8 : r) / d) : 0.3, top = polar(...H, L, -a), bottom = polar(...H, L, a), busy = k > 0 && k < 1, f = size ? this.force[size] : 0;
        const bar = (s) => `<g transform="translate(${H[0]} ${H[1]}) rotate(${((s * a * 360) / TAU).toFixed(1)}) scale(1 ${s})"><path d="M-6 2H70q60 0 140 0q12 5 0 11H-6z" fill="#8b97ad"/><path d="M-6 9H${L}q5 2 0 4H-6z" fill="${s < 0 ? '#c3ccdb' : '#5d6a84'}"/></g>`;
        const shell = (dx, dy, t) => `<g transform="translate(${H[0] + (d || 0) + dx} ${H[1] + dy}) rotate(${t})"><path d="M-${R} 0a${R} ${R} 0 0 1 ${2 * R} 0z" fill="#b97c3f"/><path d="M-9-4q9-9 18 0" stroke="#8d5328" stroke-width="2" fill="none"/></g>`;
        const nut = !size ? `<circle cx="200" cy="184" r="${R}" fill="#b97c3f"/><path d="M190 178q10-9 20 0M188 188q12 8 24 0" stroke="#8d5328" stroke-width="2" fill="none"/>` : over ? `${shell(-9, 2, -62)}${shell(9, 2, 62)}<circle cx="${H[0] + d}" cy="${H[1]}" r="7" fill="#f3d9b0"/>` : `<ellipse cx="${H[0] + d}" cy="${H[1]}" rx="${R + 2 * k}" ry="${r}" fill="#b97c3f"/><path d="M${H[0] + d - 10} ${H[1] - 4}q10-8 20 0M${H[0] + d - 11} ${H[1] + 5}q11 7 22 0" stroke="#8d5328" stroke-width="2" fill="none"/>`;
        return `${inside()}<path d="M-900 200H1300v12H-900z" fill="#46a3a8"/>${bar(1)}${nut}${bar(-1)}${dot(H, 9)}${fist([top[0] - 4, top[1] - 12], [top[0] + 66, top[1] - 50], 'short')}${fist([bottom[0] - 4, bottom[1] + 12], [bottom[0] + 66, bottom[1] + 50], 'short')}${busy ? arrow(top[0] - 40, top[1] - 62, TAU / 4, f, COL.short, 0.75) : ''}${gauge(w, f)}`;
      },
    };
  }

  // ---------------------------------------------------------------- where is the turning point?
  {
    const PICS = {
      board: [{ a: [66, 158], b: [200, 164], c: [334, 158] }, () => `${outside()}${earth()}<path d="M200 166l22 34h-44z" fill="#5d6a84"/>${line([[56, 166], [344, 166]], '#ffc93c', 9)}${person(104, 162, 'short', { hip: [0, -5], feet: [[9, 9], [13, 10]], hands: [[12, -7], [13, -6]] })}${person(296, 162, 'long', { dir: -1, hip: [0, -5], feet: [[9, 9], [13, 10]], hands: [[12, -7], [13, -6]] })}`],
      scissors: [{ a: [84, 152], b: [330, 82], c: [196, 112] }, () => `${inside()}<g stroke-linejoin="round"><path d="M196 104L336 72L204 122z" fill="#aeb8ca"/><path d="M196 120L338 150L204 100z" fill="#d5dce8"/></g>${line([[200, 113], [112, 82]], '#d43f2a', 11)}${line([[200, 111], [112, 142]], '#a92c1b', 11)}<ellipse cx="92" cy="72" rx="26" ry="18" fill="none" stroke="#d43f2a" stroke-width="10"/><ellipse cx="92" cy="152" rx="26" ry="18" fill="none" stroke="#a92c1b" stroke-width="10"/>`],
      tweezers: [{ a: [82, 112], b: [210, 72], c: [336, 112] }, () => `${inside()}<path d="M82 112Q200 34 332 104" fill="none" stroke="#c3ccdb" stroke-width="11" stroke-linecap="round"/><path d="M82 112Q200 190 332 120" fill="none" stroke="#8b97ad" stroke-width="11" stroke-linecap="round"/><path d="M64 104h30v16H64q-6-8 0-16z" fill="#8b97ad"/><circle cx="342" cy="112" r="8" fill="#d43f2a"/>`],
      hammer: [{ a: [214, 172], b: [150, 156], c: [330, 60] }, () => `${inside()}<path d="M40 ${GROUND - 16}H360v16H40z" fill="${COL.wood}"/><path d="M150 ${GROUND - 14}V150M142 150h16" stroke="#5d6a84" stroke-width="5" stroke-linecap="round"/>${line([[212, 146], [330, 46]], COL.woodDark, 14)}<path d="M146 154Q170 120 206 128L232 158L214 184Q206 178 200 164Q176 146 154 160z" fill="${COL.ink}"/>`],
      handle: [{ a: [246, 88], b: [150, 88], c: [150, 156] }, () => `<rect x="-900" y="-900" width="2200" height="2400" fill="#46a3a8"/><path d="M-900-900H40V1500H-900z" fill="#fff"/><path d="M40-900h8V1500h-8z" fill="#2f7f86"/><rect x="122" y="50" width="56" height="132" rx="14" fill="#c98f12"/><rect x="122" y="50" width="48" height="132" rx="14" fill="#ffc93c"/><path d="M144 146h12l4 26h-20z" fill="${COL.ink}"/><circle cx="150" cy="142" r="9" fill="${COL.ink}"/><path d="M138 76h108q14 0 14 12t-14 12H138z" fill="#8b97ad"/><path d="M138 76h108q10 0 13 7H138z" fill="#d5dce8"/>`],
      opener: [{ a: [322, 60], b: [214, 104], c: [166, 88] }, () => `${inside()}<path d="M166 200V146q0-10 8-20V104h34v22q8 10 8 20V200z" fill="#3f9a5b"/><path d="M166 200V146q0-10 8-20V104h9V200z" fill="#6cbf80"/><path d="M168 92h46l4 14h-54z" fill="#d43f2a"/><path d="M168 154h48v26h-48z" fill="#fff"/><g transform="rotate(-15 190 86)"><path d="M156 74H326q12 0 12 9t-12 9H232v16h-14V92H156z" fill="#5d6a84"/><path d="M156 74H326q9 0 12 6H156z" fill="#aeb8ca"/></g>`],
    };
    const mark = ([x, y], k, on) => `<circle cx="${x}" cy="${y}" r="13" fill="${on ? '#ffc93c' : '#fff'}" stroke="${COL.ink}" stroke-width="3"/>${word(x, y + 5.5, k.toUpperCase(), 'clock')}`;
    LEVER.turning = {
      items: { board: 'b', scissors: 'c', tweezers: 'a', hammer: 'a', handle: 'b', opener: 'c' }, kinds: ['a', 'b', 'c'],
      draw(k, picked) { const [marks, pic] = PICS[k]; return pic() + Object.entries(marks).map(([m, p]) => mark(p, m, picked === m && this.items[k] === m)).join(''); },
    };
  }
}
