// The board experiment: a cart goes up a wall of 1 metre, straight up or on a board of 2, 3 or 4 metres.
const LIFT = {};
{
  const M = 74, EDGE = 318, TOP = GROUND - M; // M: one metre in the picture
  const bottle = (x, y, on) => `<path transform="translate(${x} ${y})" d="M4 0h5v5q4 3 4 8v13q0 3-3 3H3q-3 0-3-3V13q0-5 4-8z" fill="${on ? '#1f8fd6' : '#fff'}" fill-opacity="${on ? 1 : 0.45}"/>${on ? `<path transform="translate(${x} ${y})" d="M4-2h5v4h-5z" fill="#ffc93c"/><path transform="translate(${x} ${y})" d="M0 14h13v7H0z" fill="#fff" opacity=".85"/>` : ''}`;
  const LOADS = {
    bottles: [-13, -4, 5].map((x) => `<g transform="translate(${x} -31) scale(.62)">${bottle(0, 0, true)}</g>`).join('') + '<path d="M-19-23h38v11h-38z" fill="#d43f2a"/><path d="M-19-23h38v3h-38z" fill="#f0705a"/>',
    pumpkins: [[-9, 8], [9, 8], [0, 7]].map(([x, r], i) => `<g transform="translate(${x} ${i === 2 ? -30 : -20})"><ellipse rx="${r + 1}" ry="${r}" fill="#f08a24"/><ellipse rx="${r / 2.4}" ry="${r}" fill="#ffab4a"/><path d="M0-${r}v-4" stroke="#3f7a3a" stroke-width="3"/></g>`).join(''),
  };
  LIFT.load = (k) => LOADS[k];
  /** The cart, wheels on (x, y). */
  const cart = (x, y, a, roll, load) => `<g transform="translate(${p2([x, y])}) rotate(${((a * 360) / TAU).toFixed(1)})">${LOADS[load]}<path d="M-20-13h40v5h-40z" fill="#2f7f86"/>${[-12, 12].map((wx) => `<g transform="translate(${wx} -5) rotate(${roll.toFixed(0)})"><circle r="5.500" fill="${COL.ink}"/><path d="M-3 0h6M0-3v6" stroke="#fff" stroke-width="1.600"/></g>`).join('')}</g>`;
  const bricks = (x, y, w, h, col, dark) => { let d = ''; for (let r = 0, yy = y; yy < y + h - 1; r++, yy += 12) { d += `M${x} ${yy}h${w}`; for (let xx = x + (r % 2 ? 10 : 22); xx < x + w; xx += 24) d += `M${xx} ${yy}v${Math.min(12, y + h - yy)}`; } return `<path d="M${x} ${y}h${w}v${h}h${-w}z" fill="${col}"/><path d="${d}" stroke="${dark}" stroke-width="1.500" fill="none"/>`; };

  /** Strength in bottles, with a mark for the strength that the child has (can), a stopwatch (sec) or nothing. */
  LIFT.meter = ({ need, can, w, sec, all = SIM.LOAD, clock = [358, 36] }) => {
    const h = (sec / 8) * TAU - TAU / 4;
    let m = word(14, 19, w.full, 'dark', 'start');
    for (let i = 0; i < all; i++) m += bottle(14 + i * 18, 30, i < need);
    if (can) return `${m}<path d="M${14 + can * 18 - 2.5} 22V66" stroke="${COL.short}" stroke-width="4" stroke-linecap="round"/>${word(14 + can * 18 - 2, 80, w.can, 'dark')}`;
    if (sec === undefined) return m;
    return `${m}<g transform="translate(${clock.join(' ')})"><path d="M-5-29h10v8h-10z" fill="${COL.ink}"/><circle r="23" fill="${COL.ink}"/><circle r="19" fill="#fff"/><path d="M0 0L0 -19A19 19 0 ${sec > 4 ? 1 : 0} 1 ${p2([19 * Math.cos(h), 19 * Math.sin(h)])}z" fill="#ffc93c"/>${sec >= 8 ? '<circle r="19" fill="#ffc93c"/>' : ''}${word(0, 6, Math.floor(sec + 0.001), 'clock')}</g>`;
  };

  /** Seconds until the result can be told. */
  LIFT.outcome = (board, limits) => SIM.outcome(board, limits);
  LIFT.length = (board, limits) => ({ works: SIM.seconds(board), heavy: 2.4, fit: 1 })[SIM.outcome(board, limits)];
  /** o: board (null: none chosen), q: seconds, load, can, space, w: words */
  LIFT.draw = ({ board, q, load = 'bottles', can, space, w, plain }) => {
    const out = board && SIM.outcome(board, { can, space }), run = board ? SIM.floor(board) * M : 0, foot = [EDGE - run, GROUND], started = board && q > 0;
    const k = !started ? 0 : out === 'works' ? clamp(q / SIM.seconds(board)) : out === 'heavy' ? 0.09 * Math.sin(clamp(q / 2.4) * Math.PI) : 0;
    const a = board > 1 ? -Math.atan2(M, run) : 0, straight = board === 1;
    let P, turn = a;
    if (!board || out === 'fit') { P = [out === 'fit' ? 120 : 190, GROUND]; turn = 0; }
    else if (straight) P = [EDGE - 26, GROUND - M * k];
    else P = [foot[0] + run * k, GROUND - M * k - 3];
    const effort = started && out !== 'fit' ? (out === 'heavy' ? 1 : clamp(SIM.bottles(board) / 9)) : 0, busy = started && k < 1 && out !== 'fit';
    // The child pulls hand over hand: near the edge when there is no board
    const px = straight ? 338 : 372, tug = busy ? 5 * Math.sin(q * 5) : 0, lean = busy ? (straight ? 0.1 : -0.12 - 0.25 * effort) : 0;
    const hold = straight ? [EDGE - 26, TOP - 44] : [px - 24 + tug * 0.6, TOP - 34], hook = straight ? [P[0], P[1] - 32] : [P[0] + 20 * Math.cos(turn) + 10 * Math.sin(turn), P[1] + 20 * Math.sin(turn) - 10 * Math.cos(turn)];
    const rope = board && out !== 'fit' && k < 1 ? line([hook, hold], '#fff3cf', 3) : '';
    const mira = person(px, TOP, 'short', { dir: -1, lean, effort, phase: q, hands: rope ? [[px - hold[0] - 2, hold[1] - TOP + (straight ? tug : 0)], [px - hold[0] + 4, hold[1] - TOP - (straight ? tug : 1)]] : null, feet: [[-8, 0], [7, 0]] });
    let plank = '', numbers = '';
    if (board > 1) {
      // Too long for the yard: the board lies on the stone wall instead of on the ground
      const b = out === 'fit' ? Math.atan2(34, EDGE - 52) : -a, end = [EDGE - board * M * Math.cos(b), TOP + board * M * Math.sin(b)], n = [Math.sin(-b), Math.cos(b)];
      plank = line([[end[0], end[1] + 1], [EDGE, TOP + 3]], COL.woodDark, 7) + line([[end[0], end[1] - 1], [EDGE, TOP]], COL.wood, 4);
      for (let i = 1; i <= board; i++) { const m = [EDGE - (board - i + 0.5) * M * Math.cos(b), TOP + (board - i + 0.5) * M * Math.sin(b)], e = [EDGE - (board - i) * M * Math.cos(b), TOP + (board - i) * M * Math.sin(b)]; plank += (i < board ? line([[e[0] + 5 * n[0], e[1] - 4 * n[1]], [e[0] - 5 * n[0], e[1] + 6 * n[1]]], '#fff', 2.5) : ''); numbers += word((m[0] + 6).toFixed(1), (m[1] > 178 && out !== 'fit' ? GROUND + 24 : m[1] + 23).toFixed(1), i, 'num'); }
    }
    const meter = plain ? '' : LIFT.meter({ need: board ? SIM.bottles(board) : 0, can, w, sec: started && out === 'works' ? Math.min(q, SIM.seconds(board)) : 0 });
    const height = plain ? '' : `<path d="M${EDGE + 14} ${TOP + 14}V${GROUND - 8}m-5-6l5 6l5-6M${EDGE + 9} ${TOP + 20}l5-6l5 6" stroke="#fff" stroke-width="2.500" fill="none" stroke-linecap="round" stroke-linejoin="round"/>${word(EDGE + 25, TOP + 45, '1 m', 'tag', 'start')}`;
    return `${outside(!plain)}${plain ? tree(60, 202) : ''}${bricks(EDGE, TOP, 900, M, '#b5523a', '#944029')}<path d="M${EDGE - 3} ${TOP}H1300v7H${EDGE - 3}z" fill="#f3d9b0"/>${height}${space ? bricks(-300, GROUND - 40, 352, 40, '#8b94a6', '#6f788b') : ''}${plank}${earth()}${numbers}${meter}
      ${cart(...P, turn, (k * (board || 0) * M * 360) / (TAU * 5.5), load)}${rope}${mira}`;
  };
}
