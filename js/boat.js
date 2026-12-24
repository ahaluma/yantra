// Station fourteen: the boat. Everything floats on the same water: sea() paints what lies behind the
// boat, water() the see-through part in front, so that you can see how deep something sinks in.
const BOAT = {};
{
  const WL = 110, SAND = 204, YELLOW = '#ffc93c', STEEL = '#8b94a6', RED = '#d43f2a', CLAY = '#e8735f', INK = `stroke="${COL.ink}" stroke-width="2.500" stroke-linejoin="round"`;
  const smooth = (k) => k * k * (3 - 2 * k), deg = (a) => ((a * 360) / TAU).toFixed(2), n1 = (v) => v.toFixed(1);
  const at = (x, y, s, turn = 0, size = 1) => `<g transform="translate(${n1(x)} ${n1(y)}) rotate(${deg(turn)}) scale(${size})">${s}</g>`;
  const wave = (y) => `M-900 ${n1(y)}${Array.from({ length: 56 }, () => 'q10-5 20 0t20 0').join('')}V1500H-900z`;
  const drift = (d, s) => `<g transform="translate(${n1(-(((d % 40) + 40) % 40))} 0)">${s}</g>`;
  /** Sky, far bank, water and sand. d: how far the boat has come. */
  const sea = (d = 0, y = WL) => `${outside(true)}${cloud(60, -20, 0.9)}${[0, 1, 2, 3, 4].map((i) => tree(((((i * 130 - d * 0.5) % 650) + 650) % 650) - 120, y + 2, 0.62)).join('')}<path d="M-900 ${y - 4}H1300V1500H-900z" fill="#4c9a5b"/><path d="M-900 ${y}H1300V1500H-900z" fill="#a9dcf0"/><path d="M-900 ${SAND}H1300V1500H-900z" fill="#e9cf94"/>${[0, 1, 2, 3, 4, 5].map((i) => `<ellipse cx="${n1(((((i * 113 - d) % 678) + 678) % 678) - 130)}" cy="${SAND + 5 + (i % 3) * 5}" rx="${9 + (i % 2) * 5}" ry="4" fill="#cdb27a"/>`).join('')}`;
  const water = (d = 0, y = WL) => `${drift(d, `<path d="${wave(y)}" fill="#2f93c9" opacity=".4"/><path d="${wave(y).replace('V1500H-900z', '')}" fill="none" stroke="#fff" stroke-width="3" opacity=".85"/>`)}`;
  /** A child with a life vest. */
  const sailor = (x, y, who, o) => person(x, y, who, o).replace(new RegExp(`stroke="${CAST.shirt(who)}" stroke-width="13"`), 'stroke="#ff8a1f" stroke-width="15"');
  const SEAT = { hip: [0, -20], feet: [[17, 0], [21, 0]] };
  /** Rowing boat from the side, 0/0 is the middle of its rim; it is 40 deep. The bow points to the right. */
  const HULL = 40, hull = (col = COL.wood) => `<path d="M-88 0H96Q82 38 52 ${HULL}H-66Q-84 32-88 0z" fill="${col}" ${INK}/><path d="M-84 14H86M-78 27H74" stroke="${COL.ink}" stroke-width="1.500" opacity=".35"/><path d="M-91-3H99v7H-91z" fill="${COL.woodDark}" ${INK}/>`;
  const RIM = -18;

  // ================================================================ why it floats
  {
    const THINGS = {
      log: ['swims', 14, `<path d="M-46-15H40a8 15 0 0 1 0 30H-46z" fill="#9a6236" ${INK}/><ellipse cx="-46" rx="9" ry="15" fill="#e2ab66" ${INK}/><ellipse cx="-46" rx="4" ry="8" fill="none" stroke="#9a6236" stroke-width="2"/><path d="M-26-6H24M-14 5H34" stroke="#6d452e" stroke-width="2"/>`, 3],
      stone: ['sinks', 22, `<path d="M-32 20L-26-12L-4-23L22-16L34 6L28 20z" fill="#aeb8ca" ${INK}/><path d="M-26-12L-6-2L22-16M-6-2L-2 20" fill="none" stroke="#7d879b" stroke-width="2"/>`],
      apple: ['swims', 18, `<path d="M0-14q-22-10-22 10q0 22 16 22q6 0 6-2q0 2 6 2q16 0 16-22q0-20-22-10z" fill="${RED}" ${INK}/><path d="M0-14q0-9 5-13" fill="none" stroke="#6d452e" stroke-width="3.500"/><path d="M4-20q8-9 16-3q-7 7-16 3z" fill="#58b074"/>`, 9],
      coin: ['sinks', 5, `<ellipse cy="2" rx="24" ry="8" fill="#c98f12" ${INK}/><ellipse cy="-2" rx="24" ry="8" fill="${YELLOW}" ${INK}/><ellipse cy="-2" rx="14" ry="4" fill="none" stroke="#c98f12" stroke-width="2"/>`],
      duck: ['swims', 16, `<path d="M-34-6q10 6 22 2q-4-22 12-24q18 0 16 18q14 0 14 10q-2 18-28 18q-32 0-36-24z" fill="${YELLOW}" ${INK}/><path d="M16-18l14 4l-13 6z" fill="#ff8a1f" ${INK}/><circle cx="7" cy="-17" r="2.500" fill="${COL.ink}"/><path d="M-14 4q12 8 20-2" fill="none" stroke="#c98f12" stroke-width="2.500"/>`, -11],
      key: ['sinks', 12, `<circle cx="-22" r="13" fill="${STEEL}" ${INK}/><circle cx="-22" r="5" fill="#fff" ${INK}/><path d="M-10-4H36V12H28V4H22V9H14V4H-10z" fill="${STEEL}" ${INK}/>`],
    };
    BOAT.stone = THINGS.stone[2];
    BOAT.floats = {
      T: 2.6, items: Object.fromEntries(Object.entries(THINGS).map(([k, v]) => [k, v[0]])), kinds: ['swims', 'sinks'],
      /** Height of a thing q seconds after it was let go. */
      y(k, q) { const [kind, low, , deep] = THINGS[k], fall = 190 * q * q, hit = Math.sqrt((WL + 14) / 190), s = q - hit; if (s < 0) return -14 + fall; return kind === 'sinks' ? mix(WL, SAND - low, smooth(clamp(s / 1.4))) : WL + deep + 26 * Math.exp(-2.6 * s) * Math.sin(6 * s) - deep * Math.exp(-5 * s); },
      draw(k, pick, q = 0) { const y = pick === this.items[k] ? this.y(k, q) : -14, s = q - Math.sqrt((WL + 14) / 190), splash = pick === this.items[k] && s > 0 && s < 0.6 ? [-1, 1].map((v) => `<path d="M${200 + v * (26 + 30 * s)} ${WL - 6}q${v * 10}-${n1(34 * Math.sin((s / 0.6) * Math.PI))} ${v * 18} 4" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/>`).join('') : ''; return `${sea()}${at(200, y, THINGS[k][2])}${water()}${splash}`; },
    };
  }
  {
    // The same lump of clay in three shapes, in a glass tank
    const L = 70, R = 330, TOP = 96, BED = 196, SHAPE = {
      ball: [16, `<circle r="17" fill="${CLAY}" ${INK}/><path d="M-9-6q4-6 10-6" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".6"/>`],
      roll: [8, `<path d="M-46-8H46a8 8 0 0 1 0 16H-46a8 8 0 0 1 0-16z" fill="${CLAY}" ${INK}/><path d="M-40-3H20" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".6"/>`],
      bowl: [16, `<path d="M-50-20Q-46 18-18 18H18Q46 18 50-20H42Q38 10 16 11H-16Q-38 10-42-20z" fill="${CLAY}" ${INK}/>`],
    };
    BOAT.clay = {
      sizes: Object.keys(SHAPE), length: () => 3, cell: (s, w) => w.result[s], floats: (s) => s === 'bowl',
      draw({ size, q }) {
        const [low, s] = SHAPE[size || 'ball'], k = size ? smooth(clamp(q / 1)) : 0, sink = size && !this.floats(size) ? smooth(clamp((q - 0.8) / 1.3)) : 0, y = mix(24, this.floats(size) ? TOP + 8 + 2 * Math.sin(3 * q) * clamp(q - 1) : TOP, k), Y = mix(y, BED - low, sink);
        const push = size === 'bowl' && q > 1.8 ? [-26, 0, 26].map((x) => arrow(200 + x, 168, -TAU / 4, 0.1, COL.long, 0.9)).join('') : '';
        return `${COG.wall()}<path d="M${L} 62H${R}V${BED + 4}H${L}z" fill="#fff" opacity=".45"/><path d="M${L} ${TOP}H${R}V${BED}H${L}z" fill="#a9dcf0"/>${at(200, Y, s)}<path d="M${L} ${TOP}H${R}V${BED}H${L}z" fill="#2f93c9" opacity=".42"/><path d="M${L} ${TOP}H${R}" stroke="#fff" stroke-width="3"/>${push}<path d="M${L} 58V${BED + 2}H${R}V58" fill="none" stroke="${COL.ink}" stroke-width="5" stroke-linejoin="round"/><path d="M${L + 12} 72V${BED - 14}" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".7"/>`;
      },
    };
  }
  // ================================================================ how much water it pushes away
  /** Water in a cut-open vessel: the back part, or the see-through front part with its surface. */
  const fill = (l, r, top, bed, front) => (bed - top < 0.5 ? '' : front ? `<path d="M${l} ${n1(top)}H${r}V${bed}H${l}z" fill="#2f93c9" opacity=".4"/><path d="M${l} ${n1(top)}H${r}" stroke="#fff" stroke-width="3"/>` : `<path d="M${l} ${n1(top)}H${r}V${bed}H${l}z" fill="#a9dcf0"/>`);
  {
    // Archimedes sits down in a tub that is full to the brim
    const L = 92, R = 308, RIM_Y = 126, BED = 190, S = 1.9, IN = `M${L} ${RIM_Y}Q${L + 2} ${BED + 3} ${L + 22} ${BED + 3}H${R - 22}Q${R - 2} ${BED + 3} ${R} ${RIM_Y}`;
    const man = (x, y, k, up) => {
      const hip = [0, mix(-25, -9, k)], h = up ? [[-17, hip[1] - 38], [19, hip[1] - 40]] : [[-13, hip[1] - 2], [17, hip[1] - 5]], head = [1, hip[1] - 32];
      const s = person(0, 0, 'long', { who: 'long', hip, feet: [[mix(-5, 13, k), 0], [mix(5, 18, k), 0]], hands: h }).replaceAll('#154a8c', '#b57a50').replaceAll(`stroke="${KIDS.long.shirt}"`, `stroke="${COL.skin}"`).replaceAll('#1d1a22', '#d9dce4').replaceAll('#2b3550', '#b57a50').replaceAll('#3b4870', COL.skin).replaceAll('stroke="#fff"', `stroke="${COL.skin}"`);
      const [a, b] = head, beard = `<path d="M${a - 6} ${b + 2}q-2 15 9 17q9-2 7-14q-4-3-8-1q-5 0-8-2z" fill="#d9dce4"/><path d="M${a + 2} ${b + 6}q3 3 6 0" fill="none" stroke="#7a2d1a" stroke-width="1.600" stroke-linecap="round"/>`;
      return `<g transform="translate(${x} ${n1(y)}) scale(${S})">${s}<path d="M-6 ${n1(hip[1] - 5)}h12l${n1(mix(3, 9, k))} ${n1(mix(12, 8, k))}h-${n1(mix(18, 20, k))}z" fill="#fff"/>${beard}</g>`;
    };
    BOAT.bathtub = {
      T: 8,
      draw(q, w) {
        const k = smooth(clamp((q - 1.6) / 2.4)), run = clamp((q - 1.7) / 0.5) * (1 - clamp((q - 4.2) / 0.7)), pool = smooth(clamp((q - 2.2) / 2.6)), aha = q > 5;
        const side = (x, v) => (run > 0.02 ? `<path d="M${x} ${RIM_Y}q${v * 13} 2 ${v * 13} 16V${GROUND}" fill="none" stroke="#5fb4dc" stroke-width="${n1(11 * run)}" stroke-linecap="round"/><path d="M${x + v * 13} ${RIM_Y + 18}V${GROUND}" stroke="#fff" stroke-width="2.500" stroke-dasharray="9 12" stroke-dashoffset="${n1(-90 * q)}" opacity=".8"/>` : '');
        const wet = pool > 0 ? [-1, 1].map((v) => `<ellipse cx="${v < 0 ? L - 24 : R + 24}" cy="${GROUND + 5}" rx="${n1(46 * pool)}" ry="${n1(7 * pool)}" fill="#5fb4dc"/><ellipse cx="${v < 0 ? L - 32 : R + 14}" cy="${GROUND + 3}" rx="${n1(16 * pool)}" ry="2" fill="#fff" opacity=".6"/>`).join('') : '';
        return `${COG.wall()}${wet}<path d="${IN}z" fill="#a9dcf0"/>${man(186, BED - 1, k, aha)}<path d="${IN}z" fill="#2f93c9" opacity=".4"/><path d="M${L} ${RIM_Y}H${R}" stroke="#fff" stroke-width="3"/><path d="M${L} ${RIM_Y - 3}Q${L + 2} ${BED + 3} ${L + 22} ${BED + 3}H${R - 22}Q${R - 2} ${BED + 3} ${R} ${RIM_Y - 3}" fill="none" stroke="${COL.ink}" stroke-width="13" stroke-linejoin="round" stroke-linecap="round"/><path d="M${L} ${RIM_Y - 3}Q${L + 2} ${BED + 3} ${L + 22} ${BED + 3}H${R - 22}Q${R - 2} ${BED + 3} ${R} ${RIM_Y - 3}" fill="none" stroke="#c98f12" stroke-width="8" stroke-linejoin="round" stroke-linecap="round"/><path d="M${L + 34} ${BED + 8}l-6 ${GROUND - BED - 8}M${R - 34} ${BED + 8}l6 ${GROUND - BED - 8}" stroke="${COL.ink}" stroke-width="8" stroke-linecap="round"/>${side(L - 6, -1)}${side(R + 6, 1)}${aha ? tag(272, 66, w.aha) : ''}`;
      },
    };
  }
  {
    // A loaded boat pushes water out of a full tank. Then the boat and that water go on a pair of scales
    const N = { empty: 1, one: 2, two: 3 }, W = 92, DEEP = 7, L = 30, R = 222, TOP = 112, BED = 194, JL = 262, JW = 46, SHOW = 4.2;
    const pumpkin = (x, y) => at(x, y, `<ellipse rx="15" ry="12" fill="#f08a24" ${INK}/><ellipse rx="6" ry="12" fill="#ffab4a"/><path d="M0-12v-6" stroke="#3f7a3a" stroke-width="4" stroke-linecap="round"/>`);
    /** 0/0 is the middle of its flat bottom. It has the same width all the way up, so each bottle of weight lets it sink by the same bit. */
    const tub = (n) => `${Array.from({ length: n - 1 }, (_, i) => pumpkin(n === 2 ? 0 : i * 34 - 17, -39)).join('')}<path d="M${-W / 2}-32V-5q0 5 5 5H${W / 2 - 5}q5 0 5-5V-32z" fill="${COL.wood}" ${INK}/><path d="M${-W / 2}-20H${W / 2}M${-W / 2}-9H${W / 2}" stroke="${COL.ink}" stroke-width="1.500" opacity=".35"/><path d="M${-W / 2 - 4}-36h${W + 8}v7h-${W + 8}z" fill="${COL.woodDark}" ${INK}/>`;
    const jug = (x, y, level) => `${fill(x, x + JW, y - level, y)}${fill(x, x + JW, y - level, y, true)}<path d="M${x} ${y - 58}V${y}H${x + JW}V${y - 58}" fill="none" stroke="${COL.ink}" stroke-width="4" stroke-linejoin="round"/>${[1, 2, 3].map((i) => `<path d="M${x} ${y - i * BOAT.overflow.UP}h11" stroke="${COL.ink}" stroke-width="2.500"/>${word(x + 20, y - i * BOAT.overflow.UP + 5, i, 'dark')}`).join('')}`;
    BOAT.overflow = {
      sizes: Object.keys(N), N, length: () => 7.4, cell: (s, w) => w.result[s], W, DEEP, JW,
      /** How far one bottle of water fills the jug: as much water as the boat pushes away when it sinks in by DEEP. */
      UP: (W * DEEP) / JW,
      deep: (n) => DEEP * n,
      /** Tilt of the scales: first only the boat is on them, then the water comes too. */
      tilt: (n, water, s) => (n === water ? 0.16 * (1 - smooth(clamp((s - 1.1) / 1))) : 0.16 * Math.sign(water - n)) + 0,
      draw({ size, q }) {
        const n = N[size] || 1;
        if (size && q > SHOW) {
          const s = q - SHOW, a = -this.tilt(n, n, s), C = [200, 84], A = 104, drop = smooth(clamp((s - 0.5) / 0.6)), end = (v) => [C[0] + v * A * Math.cos(a), C[1] + v * A * Math.sin(a)], pan = (v, load) => { const [x, y] = end(v); return `${line([[x - 50, y + 74], [x, y], [x + 50, y + 74]], COL.ink, 2.5)}${load(x, y + 74)}<path d="M${n1(x - 58)} ${n1(y + 74)}h116q-8 13-24 13h-68q-16 0-24-13z" fill="${YELLOW}" ${INK}/>`; };
          return `${COG.wall()}<path d="M192 84h16v${GROUND - 84}h-16z" fill="#2f7f86" ${INK}/><path d="M150 ${GROUND}q0-14 20-14h60q20 0 20 14z" fill="#2f7f86" ${INK}/>${pan(-1, (x, y) => at(x, y - 1, tub(n)))}${pan(1, (x, y) => jug(n1(x - JW / 2) * 1, n1(y - 2 - 70 * (1 - drop)) * 1, n * this.UP))}${line([end(-1), end(1)], COL.ink, 11)}${line([end(-1), end(1)], '#aeb8ca', 6)}<circle cx="200" cy="84" r="8" fill="${YELLOW}" ${INK}/>`;
        }
        const k = size ? smooth(clamp((q - 0.7) / 1.9)) : 0, y = mix(TOP - 10, TOP + this.deep(n), size ? smooth(clamp(q / 2.6)) : 0), out = clamp((y - TOP) / this.deep(n)) * n * this.UP, flow = size && y > TOP + 0.3 && y < TOP + this.deep(n) - 0.2;
        return `${COG.wall()}${fill(L, R, TOP, BED)}${at((L + R) / 2, y, tub(n))}${fill(L, R, TOP, BED, true)}<path d="M${R} ${TOP + 1}h22q14 0 14 14" fill="none" stroke="${COL.ink}" stroke-width="13"/><path d="M${R - 3} ${TOP + 1}h25q14 0 14 15" fill="none" stroke="#c9d1de" stroke-width="8"/>${flow ? `<path d="M${R} ${TOP + 1}h22q14 0 14 14V${n1(BED - out)}" fill="none" stroke="#5fb4dc" stroke-width="6"/><path d="M${R + 36} ${TOP + 16}V${n1(BED - out)}" stroke="#fff" stroke-width="2" stroke-dasharray="8 10" stroke-dashoffset="${n1(-90 * q)}"/>` : ''}<path d="M${L} ${TOP - 6}V${BED + 2}H${R}V${TOP + 7}" fill="none" stroke="${COL.ink}" stroke-width="5" stroke-linejoin="round"/>${jug(JL - 26, BED + 1, out)}`;
      },
    };
  }
  {
    // A child lets a stone down into the water. It takes the room of 2 bottles of water, so the water carries that much
    const STONE = 5, ROOM = 2, IN = { air: 0, half: 0.5, under: 1 }, Y = { air: 108, half: 144, under: 182 }, SEA = 144, DECK = 130, X = 261;
    BOAT.uplift = {
      sizes: Object.keys(IN), IN, STONE, ROOM, length: () => 2.6, cell: (s, w) => w.result[s], need: (s) => STONE - ROOM * IN[s],
      draw({ size, q, w }) {
        const k = size ? smooth(clamp(q / 1.6)) : 0, y = mix(108, Y[size || 'air'], k), at0 = clamp((y + 20 - SEA) / 40), need = STONE - ROOM * at0, H = [180, DECK - 46], P = [X - 11, 62];
        return `${sea(0, SEA)}<path d="M-900 ${DECK}H214v11H-900z" fill="${COL.wood}" ${INK}/><path d="M60 ${DECK + 11}V300M176 ${DECK + 11}V300" stroke="${COL.woodDark}" stroke-width="12"/>${line([[208, DECK], [208, 46]], COL.woodDark, 8)}${line([[186, 46], [272, 46]], COL.woodDark, 8)}${line([[P[0], 46], P], COL.ink, 4)}${line([H, [P[0] - 6, P[1] - 9]], '#8a5a2b', 3.5)}<path d="M${P[0] - 6} ${P[1] - 9}A11 11 0 0 1 ${X} ${P[1]}V${n1(y - 14)}" fill="none" stroke="#8a5a2b" stroke-width="3.500"/><circle cx="${P[0]}" cy="${P[1]}" r="9" fill="${YELLOW}" ${INK}/>${person(162, DECK, 'short', { lean: -0.1 - 0.03 * need, hands: [[15, -43], [18, -46]], effort: need / 6, phase: q })}${at(X, y, BOAT.stone)}${water(0, SEA)}${at0 > 0.02 ? arrow(X, y + 24 + 46 * at0 * (size === 'under' ? 0.45 : 0.75), -TAU / 4, 0.3 * at0, COL.long, 0.9) : ''}${LIFT.meter({ need: size ? Math.round(need) : 0, all: STONE, w })}`;
      },
    };
  }
  {
    const N = { none: 0, two: 2, four: 4, six: 6 }, box = (x, y) => `<path d="M${x - 13} ${y - 24}h26v24h-26z" fill="#d99a52" ${INK}/><path d="M${x - 13} ${y - 13}h26M${x - 4} ${y - 24}v24" stroke="#a86d2e" stroke-width="2"/>`;
    BOAT.cargo = {
      sizes: Object.keys(N), N, HULL, length: (s) => (s === 'six' ? 5 : 3), cell: (s, w) => w.result[s],
      /** How deep the hull lies in the water. More than its own height: water runs in. */
      deep: (n) => 10 + 7 * n,
      draw({ size, q }) {
        const n = N[size] || 0, on = size ? Math.min(n, Math.floor(q / 0.35)) : 0, k = size ? smooth(clamp(q / 2.3)) : 0, over = this.deep(n) > HULL, deep = mix(10, Math.min(this.deep(n), HULL + 2), k), sunk = over ? smooth(clamp((q - 2.6) / 2)) : 0;
        const y = mix(WL + deep - HULL, SAND - HULL - 2, sunk) + (sunk ? 0 : 1.2 * Math.sin(2.4 * q)), boxes = Array.from({ length: on }, (_, i) => box(-46 + (i % 3) * 30, 8 - Math.floor(i / 3) * 24)).join('');
        const drops = over && q > 2.2 && q < 4.4 ? [-70, -20, 40].map((x, i) => `<circle cx="${200 + x}" cy="${n1(y - 6 - ((q * 40 + i * 13) % 34))}" r="${4 + i}" fill="none" stroke="#fff" stroke-width="2.500"/>`).join('') : '';
        return `${sea()}${at(200, y, boxes + hull(), 0.05 * sunk)}${water()}${drops}`;
      },
    };
  }

  // ================================================================ how it moves
  /** A child rows and looks to the back: the handle comes closer and the blade goes to the back. */
  const STROKE = 2.2, WAY = 64, rower = (x, q, who = 'short', rest = false) => {
    const p = rest ? 0.75 : (q / STROKE) % 1, pull = p < 0.5, u = pull ? smooth(p * 2) : 1 - smooth(p * 2 - 1), h = [mix(-12, 22, u), pull ? -17 : -17 + 20 * Math.sqrt(Math.sin((p - 0.5) * TAU))], P = [x - 12, WL + RIM], H = [P[0] + h[0], P[1] + h[1]], B = [P[0] - 2.1 * h[0], P[1] - 2.1 * h[1]], sx = x + 24, sy = WL + 4, hand = [sx - H[0], H[1] - sy], lean = mix(0.3, -0.12, u);
    return { pull, B, s: `${sailor(sx, sy, who, { dir: -1, ...SEAT, lean, hands: [hand, hand], effort: 0.2 })}${at(x, WL + RIM, hull())}${line([H, B], COL.woodDark, 5)}${at(B[0], B[1], `<path d="M0-6q9 0 10 9v18q-10 6-20 0V3q1-9 10-9z" fill="${YELLOW}" ${INK}/>`, Math.atan2(B[1] - P[1], B[0] - P[0]) - TAU / 4)}<circle cx="${n1(P[0])}" cy="${P[1]}" r="5" fill="${COL.ink}"/>` };
  };
  BOAT.row = (q) => { const p = (q / STROKE) % 1; return WAY * (Math.floor(q / STROKE) + mix(p, p < 0.5 ? smooth(p * 2) : 1, 0.65)); };
  const tag = (x, y, s, col = COL.ink) => { const b = wide(s) * 7.4 + 16; return `<rect x="${x - b / 2}" y="${y - 14}" width="${b}" height="21" rx="10.500" fill="#fff" stroke="${col}" stroke-width="2"/>${word(x, y + 1.5, s).replace('<text', `<text style="font-size:14px" fill="${COL.ink}"`)}`; };
  BOAT.rowing = {
    T: 11,
    draw(q, w) { const d = BOAT.row(q), r = rower(190, q); return `${sea(d)}${r.s}${water(d)}${r.pull && q > 0.2 ? arrow(r.B[0] - 14, WL + 40, Math.PI, 0.45, COL.short) + arrow(292, WL - 14, 0, 0.45, COL.long) : ''}${tag(92, 180, w.water, COL.short)}${tag(304, 66, w.boat, COL.long)}`; },
  };
  const gust = (q, y = 0) => [0, 1, 2].map((i) => { const x = ((q * 90 + i * 90) % 280) - 70; return `<path d="M${n1(x)} ${y + i * 26}h44q12 0 12-9t-9-7" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity="${n1(Math.sin(clamp((x + 70) / 280) * Math.PI))}"/>`; }).join('');
  const mast = (belly = 1) => `<path d="M4 0V-128" stroke="${COL.woodDark}" stroke-width="6" stroke-linecap="round"/><path d="M8-124Q${n1(30 + 44 * belly)}-70 ${n1(70 + 10 * belly)}-20H8z" fill="#fff" ${INK}/><path d="M8-86Q${n1(28 + 28 * belly)}-76 ${n1(46 + 21 * belly)}-66" fill="none" stroke="${RED}" stroke-width="7"/><path d="M4-128l-22 7l22 7z" fill="${YELLOW}" ${INK}/>`;
  const screw = (a) => { const s = Math.cos(a); return `<ellipse cy="${n1(-9 * s)}" rx="4.500" ry="${n1(Math.abs(9 * s) + 1)}" fill="${YELLOW}" ${INK}/><ellipse cy="${n1(9 * s)}" rx="4.500" ry="${n1(Math.abs(9 * s) + 1)}" fill="#c98f12" ${INK}/><circle r="4" fill="${COL.ink}"/>`; };
  const foam = (x, y, q) => [0, 1, 2, 3, 4].map((i) => { const k = (q * 1.3 + i / 5) % 1; return `<circle cx="${n1(x - 8 - 74 * k)}" cy="${n1(y + 7 * Math.sin(i * 2.4 + 5 * k))}" r="${n1(3 + 4 * k)}" fill="#fff" opacity="${n1(0.9 - 0.8 * k)}"/>`; }).join('');
  const sailing = (x, q, d, live = true) => { const bob = 1.5 * Math.sin(2.2 * q); return `${sea(d)}${live ? gust(q, -42) : ''}${at(x, WL + RIM + bob, `${mast(live ? 1 + 0.06 * Math.sin(5 * q) : 0.2)}${sailor(-42, 22, 'short', { ...SEAT, hands: [[24, -30], [20, -26]] })}${line([[-20, -8], [40, -22]], '#fff', 2.5)}${hull()}`, live ? 0.03 : 0)}${water(d)}`; };
  const motorboat = (x, q, live = true) => `${at(x, WL + RIM, `${sailor(-34, 22, 'long', { ...SEAT, hands: [[-26, -20], [14, -24]] })}<path d="M-112-26h24v22h-24z" fill="${RED}" ${INK}/><path d="M-104-4h9V44h-9z" fill="${STEEL}" ${INK}/>${hull()}${at(-108, 42, screw(live ? 16 * q : 0.4))}`)}`;
  {
    const V = { oar: 0, wind: 42, engine: 90 };
    BOAT.drives = {
      sizes: Object.keys(V), length: () => STROKE * 2, cell: (s, w) => w.result[s],
      draw({ size, q }) {
        if (size === 'wind') return sailing(180, q, V.wind * q);
        if (size === 'engine') { const d = V.engine * q; return `${sea(d)}${motorboat(210, q)}${water(d)}${foam(94, WL + 24, q)}`; }
        const d = size ? BOAT.row(q) : 0; return `${sea(d)}${rower(190, size ? q : 0, 'short', !size).s}${water(d)}`;
      },
    };
  }
  {
    const TURN = { left: -1, ahead: 0, right: 1 }, V = 34, W = 0.42;
    BOAT.steer = {
      sizes: Object.keys(TURN), TURN, length: () => 3.4, cell: (s, w) => w.result[s],
      at(size, q) { const s = TURN[size] || 0, a = W * q; return s ? { x: 200 + (s * V * (1 - Math.cos(a))) / W, y: 146 - (V * Math.sin(a)) / W, a: s * a } : { x: 200, y: 146 - (size ? V * q : 0), a: 0 }; },
      draw({ size, q }) {
        const { x, y, a } = this.at(size, q), s = TURN[size] || 0, b = s * 0.65, trail = size ? Array.from({ length: Math.floor(q / 0.3) + 1 }, (_, i) => this.at(size, i * 0.3)) : [];
        const wake = trail.map((p) => `<circle cx="${n1(p.x - 34 * Math.sin(p.a))}" cy="${n1(p.y + 34 * Math.cos(p.a))}" r="6" fill="#fff" opacity=".5"/>`).join('');
        const ripple = Array.from({ length: 24 }, (_, i) => `<path d="M${(i * 97) % 640 - 120} ${((i * 53) % 330) - 90}q8-6 16 0t16 0" fill="none" stroke="#fff" stroke-width="2.500" stroke-linecap="round" opacity=".45"/>`).join('');
        const top = `<path d="M0-52Q28-22 22 34H-22Q-28-22 0-52z" fill="${COL.wood}" ${INK}/><path d="M0-40Q19-16 15 27H-15Q-19-16 0-40z" fill="#c98b4a"/><path d="M-19-8H19v9H-19zM-19 14H19v9H-19z" fill="${COL.woodDark}"/><ellipse cy="16" rx="15" ry="8" fill="#ff8a1f" ${INK}/><circle cy="14" r="8.500" fill="#1d1a22"/>${at(0, 36, `<path d="M-3-4h6V30h-6z" fill="${RED}" ${INK}/>`, -b)}<path d="M0 22V36" stroke="${COL.ink}" stroke-width="4"/>${size && s && q < 3.3 ? arrow(s * 34, 50, s > 0 ? Math.PI : 0, 0.12, COL.long) : ''}`;
        return `<rect x="-900" y="-900" width="2200" height="2400" fill="#5fb4dc"/>${ripple}${wake}${at(x, y, top, a)}`;
      },
    };
  }

  // ================================================================ out on the water
  {
    const X = 200, rib = `<path d="M-62-22Q-54 26 0 28Q54 26 62-22z" fill="${COL.wood}" ${INK}/><path d="M-57-4H57M-46 11H46" stroke="${COL.ink}" stroke-width="1.500" opacity=".35"/><path d="M-66-26H66v7H-66z" fill="${COL.woodDark}" ${INK}/>`;
    BOAT.sitting = {
      sizes: ['middle', 'edge', 'stand'], length: () => 4.4, cell: (s, w) => w.result[s],
      tilt: (s, q) => (s === 'middle' ? 0.05 * Math.sin(2.6 * q) : s === 'edge' ? 0.24 * (1 - Math.exp(-1.6 * q)) + 0.03 * Math.sin(2.6 * q) : s === 'stand' ? 0.27 * clamp(q / 1.4) * Math.sin(3.1 * q) : 0),
      draw({ size, q }) {
        const a = this.tilt(size, q), who = size === 'stand' ? sailor(0, 6, 'long', { effort: 0.8, phase: q, lean: -1.2 * a, hands: [[-24, -48 + 40 * a], [24, -48 - 40 * a]] }) : sailor(size === 'edge' ? 36 : -4, 2, 'long', { ...SEAT, effort: size === 'edge' ? 0.6 : 0, phase: q, hands: [[14, -20], [17, -21]] });
        return `${sea()}${at(X, WL + 4, who + rib, a)}${water(14 * Math.sin(1.3 * (size ? q : 0)))}`;
      },
    };
  }
  {
    const LOW = 152, HIGH = 72, A = 122, B = 286, SILL = 128, wall = '#b9a98c';
    BOAT.lock = {
      T: 14, LOW, HIGH,
      /** Boat, water in the chamber and both gates (0 shut, 1 open) after q seconds. */
      at(q) { const f = (a, b) => smooth(clamp((q - a) / (b - a))); const y = mix(LOW, HIGH, f(4.6, 9)); return { x: q < 9.5 ? mix(34, 204, f(0.3, 3.2)) : mix(204, 366, f(10.4, 13.4)), y, low: 1 - f(3.4, 4.4), high: f(9.2, 10.2) }; },
      draw(q, w) {
        const { x, y, low, high } = this.at(q), step = q < 3.4 ? 0 : q < 4.6 ? 1 : q < 9.2 ? 2 : 3, pool = (x0, x1, t, b, front) => (front ? `<path d="M${x0} ${n1(t)}H${x1}V${b}H${x0}z" fill="#2f93c9" opacity=".4"/><path d="M${x0} ${n1(t)}H${x1}" stroke="#fff" stroke-width="3"/>` : `<path d="M${x0} ${n1(t)}H${x1}V${b}H${x0}z" fill="#a9dcf0"/>`), pools = (f) => pool(-900, A, LOW, SAND, f) + pool(A, B, y, SAND, f) + pool(B, 1300, HIGH, SILL, f);
        const gate = (gx, t, b) => `<path d="M${gx - 6} ${n1(t)}h12V${n1(b)}h-12z" fill="#2f7f86" ${INK}/>`, boat = at(x, y - 10, `${sailor(-14, 12, 'short', { ...SEAT, hands: [[14, -20], [17, -21]] })}${at(0, 0, hull(), 0, 0.58)}`), flow = step === 2 && y > HIGH + 2 ? `<path d="M${B - 6} ${SILL - 8}q-26 2-34 ${n1(26 + 4 * Math.sin(9 * q))}" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-dasharray="12 8" stroke-dashoffset="${n1(-60 * q)}"/>${arrow(140, y + 40, -TAU / 4, 0.3, COL.long)}` : '';
        return `${outside(true)}<path d="M-900 ${SAND}H1300V1500H-900z" fill="${wall}"/>${pools(false)}${gate(B, mix(HIGH - 16, SILL + 4, high), mix(SILL, SILL + 74, high))}<path d="M${B - 7} ${SILL}H1300V${SAND + 2}H${B - 7}z" fill="${wall}"/><path d="M${B - 7} ${SAND}V${SILL}H1300M${B + 20} 154H1300M${B - 7} 180H1300M-900 ${SAND}H${B - 7}" stroke="#8d7f66" stroke-width="2.500" fill="none"/>${boat}${pools(true)}${flow}
          <path d="M${A - 15} -44h30v10h-30z" fill="${COL.ink}"/><path d="M${A - 12} -36V${SAND}M${A + 12} -36V${SAND}" stroke="${COL.ink}" stroke-width="2" opacity=".45"/>${gate(A, mix(HIGH - 16, -40, low), mix(SAND, 84, low))}${tag(200, 217, `${step + 1} ${[w.enter, w.shut, w.fill, w.leave][step]}`)}`;
      },
    };
  }
  {
    const seaPic = (s) => `${sea()}${s}${water(0)}`;
    const windows = (x, y, n, gap = 20) => Array.from({ length: n }, (_, i) => `<path d="M${x + i * gap} ${y}h12v11h-12z" fill="#9fd8ee" ${INK}/>`).join('');
    const PICS = {
      rowboat: () => seaPic(rower(190, 0, 'long', true).s),
      sailboat: () => sailing(180, 0, 0, false),
      ferry: (p, q) => seaPic(`<path d="M74 40H292v26H74z" fill="#fff" ${INK}/><path d="M112 14H232v26H112z" fill="#fff" ${INK}/>${windows(122, 21, 5)}${windows(86, 47, 10)}<path d="M150-14h26v28h-26z" fill="${RED}" ${INK}/><path d="M40 66H352L322 138H64z" fill="${COL.long}" ${INK}/><path d="M48 84H345" stroke="#fff" stroke-width="5"/><path d="M52 126h16" stroke="${STEEL}" stroke-width="6"/>${at(50, 126, screw(p ? 14 * q : 0.4))}`) + (p ? foam(46, 126, q) : ''),
      canoe: (p, q) => { const a = p ? 0.25 * Math.sin(3 * q) : 0; return seaPic(`${sailor(196, WL + 4, 'short', { ...SEAT, hands: [[10, -38], [22, -18]] })}<path d="M92 82Q110 92 200 92T308 82Q296 124 250 124H150Q104 124 92 82z" fill="${RED}" ${INK}/>${at(214, 76, `<path d="M-8-30L16 44" stroke="${COL.woodDark}" stroke-width="5" stroke-linecap="round"/><path d="M12 34l14-3l8 26q-10 8-16 1z" fill="${YELLOW}" ${INK}/>`, a)}`); },
      surfer: (p, q) => `${sea()}${p ? gust(q, -42) : ''}<path d="M110 104Q200 116 300 98Q290 116 250 118H140Q116 116 110 104z" fill="${YELLOW}" ${INK}/><path d="M222 104L212-34" stroke="${COL.ink}" stroke-width="5" stroke-linecap="round"/><path d="M212-34Q286 10 282 68L220 78z" fill="${RED}" ${INK}/><path d="M216 20Q250 26 277 32" stroke="#fff" stroke-width="6" fill="none"/>${sailor(176, 106, 'long', { lean: -0.22, feet: [[-10, 0], [10, 0]], hands: [[36, -44], [40, -40]] })}<path d="M196 62L262 70" stroke="${COL.ink}" stroke-width="4"/>${water()}`,
      submarine: (p, q) => `${sea()}<path d="M176 118h44v26h-44z" fill="${YELLOW}" ${INK}/><path d="M206 118V92h16" fill="none" stroke="${COL.ink}" stroke-width="5"/><path d="M96 164Q100 136 150 136H270Q316 138 318 164Q316 190 270 192H150Q100 192 96 164z" fill="${YELLOW}" ${INK}/>${[160, 206, 252].map((x) => `<circle cx="${x}" cy="162" r="13" fill="#9fd8ee" ${INK}/>`).join('')}<path d="M108 146L86 134V194L108 182z" fill="#c98f12" ${INK}/>${at(80, 164, screw(p ? 14 * q : 0.4))}${water()}${p ? foam(76, 164, q) : ''}`,
    };
    BOAT.kinds = { T: 3, items: { rowboat: 'muscles', sailboat: 'windpower', ferry: 'motorpower', canoe: 'muscles', surfer: 'windpower', submarine: 'motorpower' }, kinds: ['muscles', 'windpower', 'motorpower'],
      draw(k, pick, q = 0) { const p = pick === this.items[k]; return p && k === 'rowboat' ? `${sea(BOAT.row(q))}${rower(190, q, 'long').s}${water(BOAT.row(q))}` : p && k === 'sailboat' ? sailing(180, q, 42 * q) : PICS[k](p, q); } };
  }
  BOAT.trip = (q) => sailing(180, q, 42 * q);
  BOAT.notes = () => BOAT.trip(1);
}
