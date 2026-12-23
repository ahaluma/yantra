// Station ten: magnets. A magnet always has a red and a white end, as in the motor of the toy car.
const MAGNET = {};
{
  const RED = '#d43f2a', WHITE = '#fff', IRON = '#8b97ad', OUT = `stroke="${COL.ink}" stroke-width="2.500" stroke-linejoin="round"`;
  const at = (x, y, s, a = 0, k = 1) => `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${a.toFixed(1)}) scale(${k})">${s}</g>`;
  /** A bar magnet, x and y are its upper left corner. */
  const bar = (x, y, w, h, left, right) => at(x, y, `<path d="M0 0h${w / 2}v${h}H0z" fill="${left}" ${OUT}/><path d="M${w / 2} 0h${w / 2}v${h}h${-w / 2}z" fill="${right}" ${OUT}/>`);
  /** A horseshoe magnet that hangs on a string. (x, y) is the middle between its two ends. */
  const horseshoe = (x, y) => at(x, y, `<path d="M0-74V-900" stroke="${COL.ink}" stroke-width="3"/><path d="M-44 0V-32A44 44 0 0 1 0-76V-50A18 18 0 0 0-18-32V0z" fill="${RED}" ${OUT}/><path d="M44 0V-32A44 44 0 0 0 0-76V-50A18 18 0 0 1 18-32V0z" fill="${WHITE}" ${OUT}/>`);
  /** A paper clip that lies on (0, 0). */
  const clip = `<path d="M-30-3H24a9 9 0 0 0 0-18H-18a6 6 0 0 0 0 12H18" fill="none" stroke="#5d6a84" stroke-width="4.500" stroke-linecap="round"/>`;

  // ================================================================ what a magnet attracts
  {
    /** Things that lie on (0, 0), and their height in the middle, where the magnet touches them. */
    const THINGS = {
      nail: [13, `<path d="M-60-20h8v20h-8z" fill="#5d6a84" ${OUT}/><path d="M-52-14H46L62-9 46-5H-52z" fill="${IRON}" ${OUT}/>`],
      spoon: [13, `<path d="M-14-13H62v9H-14z" fill="${COL.wood}" stroke="${COL.woodDark}" stroke-width="2.500" stroke-linejoin="round"/><ellipse cx="-38" cy="-10" rx="28" ry="10" fill="${COL.wood}" stroke="${COL.woodDark}" stroke-width="2.500"/><ellipse cx="-39" cy="-12" rx="18" ry="4.500" fill="${COL.woodDark}"/>`],
      scissors: [25, `<path d="M-12-10L68-24Q40-6-6-3zM-12-20L68-6Q40-24-6-27z" fill="#c3ccdb" ${OUT}/><path d="M-14-22L-30-10M-14-8L-30-22" stroke="#1f62b5" stroke-width="7"/><ellipse cx="-44" cy="-25" rx="16" ry="8" fill="none" stroke="#1f62b5" stroke-width="6"/><ellipse cx="-44" cy="-7" rx="16" ry="6" fill="none" stroke="#1f62b5" stroke-width="6"/><circle cx="-8" cy="-15" r="3.500" fill="${COL.ink}"/>`],
      foil: [34, `<path d="M-50-34H50V0H-50z" fill="#d5dce7" ${OUT}/><path d="M-50-25H50M-50-9H50" stroke="#fff" stroke-width="4"/><ellipse cx="50" cy="-17" rx="8" ry="17" fill="#eef2f7" ${OUT}/><ellipse cx="50" cy="-17" rx="3.500" ry="8" fill="${COL.woodDark}"/><path d="M-50-2H34l10 5-9 3H-56z" fill="#eef2f7" ${OUT}/>`],
      clip: [25, `<g transform="scale(1.200)">${clip}</g>`],
      eraser: [28, `<path d="M-42-28H42a5 5 0 0 1 5 5V-5a5 5 0 0 1-5 5H-42a5 5 0 0 1-5-5V-23a5 5 0 0 1 5-5z" fill="#f4a3b5" ${OUT}/><path d="M-18-28H42a5 5 0 0 1 5 5V-5a5 5 0 0 1-5 5H-18z" fill="#1f62b5" ${OUT}/>`],
    };
    const X = 200, HIGH = 104, LIFTED = 118;
    MAGNET.attract = {
      T: 3.2, items: { nail: 'stick', spoon: 'lie', scissors: 'stick', foil: 'lie', clip: 'stick', eraser: 'lie' }, kinds: ['stick', 'lie'],
      /** Height of the magnet and of the thing: iron jumps up the last bit by itself. */
      move(k, q) {
        const h = THINGS[k][0], low = GROUND - h - 16, down = clamp(q / 1.1), up = clamp((q - 1.8) / 1.2), magnet = q < 1.5 ? mix(HIGH, low, down) : mix(low, LIFTED, up);
        const jump = this.items[k] === 'stick' ? clamp((q - 1.15) / 0.2) ** 2 : 0;
        return { magnet, thing: mix(GROUND, magnet + h, jump) };
      },
      draw(k, pick, q = 0) {
        const m = this.move(k, pick === this.items[k] ? q : 0);
        return `${COG.wall()}${at(X, m.thing, THINGS[k][1])}${horseshoe(X, m.magnet)}`;
      },
    };
  }

  // ================================================================ two magnets meet
  {
    const ENDS = { mixed: [RED, WHITE], red: [RED, RED], white: [WHITE, WHITE] }, other = (c) => (c === RED ? WHITE : RED), W = 84, H = 26, Y = 146, FROM = 218;
    MAGNET.poles = {
      sizes: Object.keys(ENDS), length: () => 3.4, cell: (s, w) => w.result[s],
      icon: (s) => `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true">${ENDS[s].map((c, i) => `<path d="M${i ? 13.5 : 1} 7h9.500v10H${i ? 13.5 : 1}z" style="fill:${c};stroke:${COL.ink};stroke-width:1.500"/>`).join('')}</svg>`,
      /** Right end of Mira's magnet and left end of the one on the wagon. */
      ends(size, q) {
        const hand = mix(122, 166, clamp(q / 1.4));
        return [hand, size === 'mixed' ? mix(FROM, 166, clamp((q - 1.2) / 0.6) ** 2) : FROM + 84 * (1 - Math.exp(-2.2 * Math.max(0, q - 0.9)))];
      },
      draw({ size, q }) {
        const go = size ? q : 0, [a, b] = this.ends(size, go), [l, r] = ENDS[size] || ENDS.mixed, x = a - W - 16, s = 1.35, step = go < 1.4 ? 5 * Math.sin(go * 9) : 0, turn = ((b - FROM) / 13) * (360 / TAU);
        const wheel = (c) => at(c, GROUND - 13, `<circle r="13" fill="${COL.ink}"/><circle r="8" fill="#ffc93c"/><path d="M-8 0H8M0-8V8" stroke="${COL.ink}" stroke-width="2"/>`, turn);
        const hold = [[21, (Y + H / 2 - GROUND) / s], [25, (Y + H / 2 + 5 - GROUND) / s]], sign = size && go > 1.1 && go < 2.6 ? (size === 'mixed' ? (go < 1.9 ? -1 : 0) : 1) : 0;
        return `${COG.wall()}${bar(a - W, Y, W, H, other(l), l)}${person(x, GROUND, 'short', { s, lean: 0.08, feet: [[-5 - step, 0], [5 + step, 0]], hands: hold })}
          <path d="M${(b - 2).toFixed(1)} ${Y + H}h${W + 4}v10h${-W - 4}z" fill="${COL.wood}" stroke="${COL.woodDark}" stroke-width="2.500"/>${wheel(b + 18)}${wheel(b + W - 18)}${bar(b, Y, W, H, r, other(r))}${sign ? arrow(b + W / 2 - sign * 22, Y - 22, sign > 0 ? 0 : Math.PI, 0.5, COL.ink) : ''}`;
      },
    };
  }

  // ================================================================ through paper and books
  {
    const THICK = { paper: 3, booklet: 10, book: 52 }, REACH = 20, Y = 116, FROM = 118, TO = 276;
    MAGNET.through = {
      sizes: Object.keys(THICK), length: () => 3.6, cell: (s, w) => w.result[s], follows: (s) => THICK[s] < REACH,
      draw({ size, q }) {
        const t = THICK[size] || THICK.paper, x = mix(FROM, TO, size ? clamp((q - 0.4) / 2.8) : 0), top = Y - t, c = this.follows(size || 'paper') ? x : FROM;
        const sheet = size === 'book' ? `<path d="M44 ${top}H356v${t}H44z" fill="#fff" ${OUT}/>${[1, 2, 3, 4, 5].map((i) => `<path d="M48 ${top + i * 8.6}H354" stroke="#c3ccdb" stroke-width="2"/>`).join('')}<path d="M40 ${top}H360M40 ${Y}H360" stroke="#7a4fa0" stroke-width="7" stroke-linecap="round"/><path d="M40 ${top}V${Y}" stroke="#7a4fa0" stroke-width="9"/>`
          : size === 'booklet' ? `<path d="M40 ${top}H360v${t}H40z" fill="#2f8a5b" ${OUT}/><path d="M46 ${top + 5}H358" stroke="#fff" stroke-width="3"/>` : `<path d="M40 ${top}H360v${t}H40z" fill="#fff" stroke="${IRON}" stroke-width="1.500"/>`;
        const block = (b) => `<path d="M${b} ${Y + 2}h44v${GROUND - Y - 2}h-44z" fill="${COL.wood}" stroke="${COL.woodDark}" stroke-width="3"/>`;
        return `${COG.wall()}${block(30)}${block(326)}${sheet}${at(c, top, clip)}${line([[x - 46, 250], [x - 12, 170]], COL.short, 24)}${line([[x - 12, 170], [x - 4, 152]], COL.skin, 17)}${bar(x - 34, Y + 5, 68, 24, RED, WHITE)}${[-13, -4, 5].map((d) => line([[x + d, 152], [x + d, 143]], COL.skin, 8)).join('')}`;
      },
    };
  }

  // ================================================================ every day
  {
    const picture = (x, y) => at(x, y, `<path d="M-38-30h76v60h-76z" fill="#fff" stroke="${IRON}" stroke-width="2"/><circle cx="20" cy="-14" r="8" fill="#ffc93c"/><path d="M-32 24V2l16-14L0 2v22z" fill="${RED}"/><path d="M10 24q10-16 20 0z" fill="#2f8a5b"/>`, -3);
    const wagon = (x, col) => at(x, GROUND, `<path d="M-52-34H52v20H-52z" fill="${COL.wood}" stroke="${COL.woodDark}" stroke-width="3"/><path d="M-40-66H40v32H-40z" fill="${col}" stroke="${COL.ink}" stroke-width="2.500"/>${[-30, 30].map((c) => `<circle cx="${c}" cy="-12" r="12" fill="${COL.ink}"/><circle cx="${c}" cy="-12" r="5" fill="#c3ccdb"/>`).join('')}`);
    const PICS = {
      fridge: () => `${inside()}<path d="M126 8h148v192H126z" fill="#fff" stroke="${IRON}" stroke-width="4"/><path d="M126 58h148" stroke="${IRON}" stroke-width="3"/><path d="M138 28v20M138 74v40" stroke="#5d6a84" stroke-width="6" stroke-linecap="round"/>${picture(208, 118)}<circle cx="208" cy="92" r="9" fill="${RED}" ${OUT}/>`,
      tape: () => `${COG.wall()}${at(200, 104, picture(0, 0), 0, 1.7)}${[[136, 58, -42], [262, 52, 40], [142, 160, 40], [268, 152, -42]].map(([x, y, a]) => at(x, y, '<path d="M-22-8h44v16h-44z" fill="#ffe08a" opacity=".9" stroke="#c98f12" stroke-width="1.500"/>', a)).join('')}`,
      compass: () => `${COG.wall()}${at(200, 118, `<circle r="76" fill="#ffc93c" ${OUT}/><circle r="62" fill="#eef7fa" ${OUT}/>${Array.from({ length: 12 }, (_, i) => `<path d="M0-56V${i % 3 ? -50 : -44}" transform="rotate(${i * 30})" stroke="${COL.ink}" stroke-width="3"/>`).join('')}<g transform="rotate(24)"><path d="M-10 0L0-46 10 0z" fill="${RED}" ${OUT}/><path d="M-10 0L0 46 10 0z" fill="#fff" ${OUT}/></g><circle r="4.500" fill="${COL.ink}"/>`)}`,
      racer: () => MOTOR.plug.draw('racer'),
      shirt: () => `${COG.wall()}<path d="M164 40L112 62 92 122l32 10 12-26v92h128v-92l12 26 32-10-20-60-52-22-36 18z" fill="#46a3a8" ${OUT}/><path d="M164 40l18 32 18-14 18 14 18-32-36 18z" fill="#2f7f86" ${OUT}/><path d="M200 60V198" stroke="#2f7f86" stroke-width="3"/>${[88, 118, 148, 178].map((y) => `<circle cx="200" cy="${y}" r="7" fill="#fff" ${OUT}/>`).join('')}`,
      wagons: () => `${COG.wall()}<path d="M-900 ${GROUND - 3}H1300v6H-900z" fill="${COL.woodDark}"/>${wagon(128, '#1f62b5')}${wagon(272, '#2f8a5b')}<path d="M180 ${GROUND - 24}h20" stroke="${RED}" stroke-width="15"/><path d="M200 ${GROUND - 24}h20" stroke="#fff" stroke-width="15"/><path d="M180 ${GROUND - 31.5}h40v15h-40zM200 ${GROUND - 31.5}v15" fill="none" stroke="${COL.ink}" stroke-width="2.500"/>`,
    };
    MAGNET.hiding = { items: { fridge: 'magnet', tape: 'nomagnet', compass: 'magnet', racer: 'magnet', shirt: 'nomagnet', wagons: 'magnet' }, kinds: ['magnet', 'nomagnet'], draw: (k) => PICS[k]() };
  }
  /** The game for home: fishing with a magnet. */
  MAGNET.notes = () => {
    const fish = (x, y, col, a = 0) => at(x, y, `<path d="M-22 0q20-20 42 0l14-12v24L20 0q-22 20-42 0z" fill="${col}" ${OUT}/><circle cx="-10" cy="-3" r="2.500" fill="${COL.ink}"/><path d="M-20-4h-12a4 4 0 0 0 0 8h9" fill="none" stroke="#5d6a84" stroke-width="3" stroke-linecap="round"/>`, a);
    return `${COG.wall()}${person(96, GROUND, 'long', { s: 1.5, hands: [[18, -34], [24, -38]] })}${line([[118, 152], [246, 62]], COL.woodDark, 6)}<path d="M246 62V112" stroke="${COL.ink}" stroke-width="2.500"/>${bar(222, 112, 48, 18, RED, WHITE)}${fish(246, 160, '#ffc93c', 90)}${fish(192, 188, '#46a3a8')}${fish(296, 187, '#e8735f')}${fish(364, 188, '#58b074')}`;
  };
}
