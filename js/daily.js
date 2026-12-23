// Four pairs from everyday life. Both ways go equally high and both children are equally fast.
// way and force say how the ways compare (1 is the larger one), for the bars and the arrows.
// draw(q, w): the picture after q seconds. T: seconds until the slower child is there.
const DAILY = {};
{
  const T = 6, there = (q, share) => clamp(q / (T * share));
  /** Both numbers for the steep way s and the long way l, which climb the same height. */
  const pair = (s, l) => ({ T, way: { short: s / l, long: 1 }, force: { short: 1, long: s / l } });
  const lift = (p, n) => [p.x + n * Math.sin(p.a), p.y - n * Math.cos(p.a)];

  /** A bicycle with a child, wheels on (x, y), rolled d far. */
  function rider(x, y, a, d, who, dir, effort, q) {
    const c = d / 9, C = [-1, -11], foot = (k) => [C[0] + 5.5 * Math.cos(c + k), C[1] + 5.5 * Math.sin(c + k) + 3];
    const wheel = (wx) => `<circle cx="${wx}" cy="-10" r="9" fill="#fff" fill-opacity=".35" stroke="${COL.ink}" stroke-width="3"/>${line([0, 1, 2].flatMap((i) => [[wx + 8 * Math.cos(c + i * 2.09), -10 + 8 * Math.sin(c + i * 2.09)], [wx, -10]]), '#6b7690', 1.2)}`;
    return `<g transform="translate(${p2([x, y])}) rotate(${((a * 360) / TAU).toFixed(1)}) scale(${dir * 0.88} .88)">${wheel(-17)}${wheel(17)}${line([[-17, -10], [-7, -25], [11, -25], C, [-17, -10]], '#ffc93c', 3)}${line([C, [-9, -30]], '#ffc93c', 3)}${line([[17, -10], [10, -31], [14, -33]], COL.ink, 3)}${line([[-13, -31], [-5, -31]], COL.ink, 4)}
      ${person(0, 0, who, { hip: [-9, -34], lean: 0.45 + 0.2 * effort, feet: [foot(Math.PI), foot(0)], hands: [[13, -34], [14, -34]], helmet: true, effort, phase: q })}</g>`;
  }
  {
    const A = [[30, GROUND], [54, GROUND], [124, 112], [137, 112]], B = [[374, GROUND], [356, GROUND], [202, 112], [184, 112]];
    const s = track.length(A.slice(1, 3)), l = track.length(B.slice(1, 3)), v = track.length(B) / T;
    DAILY.bike = {
      ...pair(s, l),
      draw(q, w) {
        const a = track.at(A, q * v), b = track.at(B, q * v), up = (p) => p.y > 113 && p.y < GROUND;
        return `${outside()}${tree(20, 202, 0.9)}${flag(161, 114, 0.9)}<path d="M54 ${GROUND + 2}L124 112H202L356 ${GROUND + 2}z" fill="#4c9a5b"/><path d="M124 112H202L262 202H170z" fill="#5fb06b"/>${line([A[1], A[2]], COL.short, 6)}${line([B[1], B[2]], COL.long, 6)}${line([A[2], B[2]], '#e8d6a4', 6)}${earth()}
          ${rider(a.x, a.y - 3, a.a, Math.min(q * v, track.length(A)), 'short', 1, q > 0 ? 1 : 0, q)}${rider(b.x, b.y - 3, b.a + Math.PI, Math.min(q * v, track.length(B)), 'long', -1, up(b) ? 0.2 : 0, q)}
          ${up(a) ? arrow(...lift(a, 72), a.a, 1, COL.short, 0.8) : ''}${up(b) ? arrow(...lift(b, -74), b.a, s / l, COL.long, 0.8) : ''}${tags(w.short, 74, w.long, 306)}`;
      },
    };
  }
  {
    const H = 88, stairs = { short: { x: 82, n: 5, run: 12, dir: 1 }, long: { x: 392, n: 10, run: 19, dir: -1 } };
    const spot = (s, k) => (k < 1 ? [s.x - s.dir * 9, GROUND] : [s.x + s.dir * (Math.min(k, s.n + 1) - 0.5) * s.run, GROUND - (H / s.n) * Math.min(k, s.n)]);
    const shape = (s) => { let d = `M${s.x} ${GROUND}`; for (let i = 0; i < s.n; i++) d += `v${-H / s.n}h${s.dir * s.run}`; return `${d}V${GROUND}z`; };
    const walker = (s, who, k, effort, q) => {
      const u = k * s.n, i = Math.min(Math.floor(u), s.n - (k === 1 ? 0 : 1)), f = k === 1 ? 0 : u - i, a = spot(s, i), b = spot(s, i + 1), e = f * f * (3 - 2 * f), base = [mix(a[0], b[0], e), mix(a[1], b[1], e)];
      const old = k === 0 || k === 1 ? a : spot(s, i - 1), swing = [mix(old[0], b[0], e), mix(old[1], b[1], Math.min(1, e * 1.6)) - 5 * Math.sin(Math.PI * f)], rel = (p) => [s.dir * (p[0] - base[0]), p[1] - base[1]];
      const still = k === 0 || k === 1, feet = still ? [[-4, 0], [4, 0]] : i % 2 ? [rel(a), rel(swing)] : [rel(swing), rel(a)];
      return { at: base, a: Math.atan2(b[1] - a[1], b[0] - a[0]), svg: person(...base, who, { dir: s.dir, feet, lean: still ? 0 : 0.1 + 0.25 * effort, effort, phase: q, hands: still ? null : [[8 * Math.sin(u * Math.PI) - 1, -27], [-8 * Math.sin(u * Math.PI) + 5, -27]] }) };
    };
    DAILY.stairs = {
      T, way: { short: 0.5, long: 1 }, force: { short: 1, long: 0.5 },
      draw(q, w) {
        const ka = there(q, 0.5), kb = there(q, 1), a = walker(stairs.short, 'short', ka, q > 0 ? 1 : 0, q), b = walker(stairs.long, 'long', kb, 0, q), on = (k) => k > 0 && k < 1;
        return `${inside()}<path d="M142 112H202V${GROUND}H142z" fill="#d9925a"/><path d="M142 112H202v7H142z" fill="#f6c48c"/><path d="M160 ${GROUND}v-42q12-16 24 0v42z" fill="#7b4527"/><path d="${shape(stairs.short)}" fill="${COL.short}"/><path d="${shape(stairs.long)}" fill="${COL.long}"/>
          ${a.svg}${b.svg}${on(ka) ? arrow(a.at[0] - 30, a.at[1] - 34, -TAU / 4, 1, COL.short, 0.8) : ''}${on(kb) ? arrow(b.at[0] + 30, b.at[1] - 34, -TAU / 4, 0.5, COL.long, 0.8) : ''}${tags(w.short, 74, w.long, 300)}`;
      },
    };
  }
  {
    const A = [[118, GROUND], [150, 140], [174, 92], [199, 45]], B = [[228, GROUND], [330, 177], [222, 152], [292, 128], [214, 105], [250, 84], [212, 64], [209, 45]];
    const s = track.length(A), l = track.length(B), v = l / T;
    const hiker = (pts, who, q, effort) => { const d = q * v, p = track.at(pts, d), k = d / track.length(pts), on = k > 0 && k < 1, f = d / 4, step = (z) => [6 * Math.cos(f + z), -Math.max(0, 5 * Math.sin(f + z))]; const dir = Math.cos(p.a) >= 0 || k >= 1 ? 1 : -1; return person(p.x + (k >= 1 ? (who === 'short' ? -9 : 9) : 0), p.y, who, { s: 0.55, dir: k >= 1 && who === 'long' ? -1 : dir, feet: on ? [step(0), step(Math.PI)] : undefined, lean: on ? 0.1 + 0.3 * effort : 0, effort: q > 0 ? effort : 0, phase: q }) + (on ? arrow(p.x - 26 * dir * (who === 'short' ? 1 : 0), p.y - (who === 'short' ? 12 : 44), p.a, who === 'short' ? 1 : s / l, COL[who], 0.6) : ''); };
    DAILY.mountain = {
      ...pair(s, l),
      draw: (q, w) => `${outside()}<path d="M-60 202L62 96L120 150L160 202z" fill="#8fa7bd"/><path d="M262 202L345 104L470 202z" fill="#8fa7bd"/><path d="M8 202L118 118L150 92L193 42Q205 34 217 44L262 92L300 122L398 202z" fill="#7b8a6d"/><path d="M205 38Q212 38 217 44L262 92L300 122L398 202H232Q262 160 236 130T224 80z" fill="#687859"/><path d="M168 71L193 42Q205 34 217 44L243 71L228 66L217 76L204 65L191 77L181 67z" fill="#fff"/>
        <path d="M${A.map(p2).join('L')}" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" opacity=".8"/><path d="M${B.map(p2).join('L')}" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" opacity=".8"/>${line(A, COL.short, 4)}${line(B, COL.long, 4)}${flag(204, 42, 0.55)}${earth()}${tree(24, 202, 0.8)}${tree(374, 202, 0.9)}${tree(348, 203, 0.6)}
        ${hiker(A, 'short', q, 1)}${hiker(B, 'long', q, 0.1)}${tags(w.short, 100, w.long, 292)}`,
    };
  }
  {
    const TOP = 142, foot = [346, GROUND], edge = [204, TOP], s = GROUND - TOP, l = Math.hypot(foot[0] - edge[0], s), a = Math.atan2(TOP - GROUND, edge[0] - foot[0]);
    const parcel = (x, y, deg = 0) => `<g transform="translate(${p2([x, y])}) rotate(${deg.toFixed(1)})"><path d="M-14-23h28V0h-28z" fill="#c98d4f"/><path d="M6-23h8V0h-8z" fill="#ad733a"/><path d="M-3-23h6V0h-6z" fill="#f6e2b8"/></g>`;
    DAILY.box = {
      ...pair(s, l), words: ['lift', 'ramp'],
      draw(q, w) {
        const ka = there(q, s / l), kb = there(q, 1), after = clamp((q - T * (s / l)) / 0.6), over = clamp((q - T) / 0.5);
        const bx = 100 + 38 * after, by = GROUND - s * ka, bend = clamp(1 - ka * 1.7), hip = [-6 * bend, -25 + 9 * bend], grip = ka < 1 || after < 1;
        const mira = person(74, GROUND, 'short', { hip, lean: 0.7 * bend + 0.1 + 0.3 * after, effort: q > 0 ? 1 : 0, phase: q, hands: grip && q > 0 ? [[bx - 74 - 12, by - GROUND - 7], [bx - 74 - 10, by - GROUND - 5]] : null });
        const d = 0.08 + 0.92 * kb, P = [mix(foot[0], edge[0], d), mix(foot[1], edge[1], d)], X = P[0] - 24 * over, tilt = ((a + Math.PI) * 360) / TAU * (1 - over);
        const back = 40, bk = d - back / l, F = [mix(foot[0], edge[0], bk), bk > 0 ? mix(foot[1], edge[1], bk) : GROUND], c = q * 8, go = kb > 0 && kb < 1, step = (z) => [6 * Math.cos(c + z), -Math.max(0, 4 * Math.sin(c + z)) - (bk > 0 ? 2.5 * Math.cos(c + z) : 0)];
        const tashi = person(F[0], F[1] - (bk > 0 ? 3 : 0), 'long', { dir: -1, lean: go ? 0.4 : q > 0 ? 0.15 : 0, effort: 0.1, feet: go ? [step(0), step(Math.PI)] : undefined, hands: q > 0 && over < 1 ? [[F[0] - P[0] - 13, P[1] - F[1] - 14], [F[0] - P[0] - 12, P[1] - F[1] - 11]] : null });
        return `${inside()}<path d="M126 ${TOP + 6}h8V${GROUND}h-8zM188 ${TOP + 6}h8V${GROUND}h-8z" fill="#2f7f86"/><path d="M116 ${TOP}H206v8H116z" fill="#46a3a8"/>${line([[foot[0], foot[1] - 1], [edge[0], edge[1] + 2]], COL.woodDark, 7)}${line([[foot[0], foot[1] - 3], edge], COL.wood, 4)}
          ${parcel(bx, by)}${mira}${parcel(X, P[1] - 2 * (1 - over), tilt)}${tashi}${ka > 0 && ka < 1 ? arrow(bx, by - 30, -TAU / 4, 1, COL.short, 0.75) : ''}${go ? arrow(P[0] + 12, P[1] - 38, a, s / l, COL.long, 0.8) : ''}${tags(w.lift, 78, w.ramp, 290)}`;
      },
    };
  }
}
