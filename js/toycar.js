// Station ten: how electricity becomes movement, shown with a toy car. The car is drawn open, so
// that battery, motor and gears can be seen. It always drives to the right.
const TOYCAR = {};
{
  const { wire, lamp, cell } = MOTOR.kit, R = 36, K = 1.7, TEETH = { small: 6, big: 18 }, A = -0.62;
  const MESH = (TEETH.small + TEETH.big) * K, REAR = [-88, -R], FRONT = [88, -R], AXLE = [REAR[0] + MESH * Math.cos(A), REAR[1] + MESH * Math.sin(A)];
  const wheel = ([x, y], a, open) => `<circle cx="${x}" cy="${y}" r="${R - 4}" fill="${open ? '#fff' : '#c3ccdb'}" stroke="${COL.ink}" stroke-width="9"/>${[0, 1, 2].map((i) => line([COG.polar(x, y, R - 8, a + (i * TAU) / 6), COG.polar(x, y, 8 - R, a + (i * TAU) / 6)], '#8b97ad', 3)).join('')}${COG.axle(x, y, 6)}`;
  /** The open car. (x, y) is on the ground below its middle. a: turn of the wheels, motor: turn of the
   *  motor, go: how far the current has run (null: none), out: the part that is missing. */
  const car = (x, y, { a = 0, motor = null, go = null, out = null, direct = false, s = 1, tilt = 0, off = false } = {}) => {
    const m = direct ? REAR : AXLE, turn = motor ?? COG.angles([[...REAR, TEETH.big], [...AXLE, TEETH.small]], a)[1], [mx, my] = m;
    const gears = direct ? '' : `${COG.gear(...REAR, TEETH.big, TEETH.big * K, a, '#ffc93c', { h: 2.8 })}${out === 'gear' ? '' : COG.gear(...AXLE, TEETH.small, TEETH.small * K, turn, '#e8735f', { h: 2.8 })}`;
    const plus = `M48 -62H58V-104H${out === 'cable' || off ? 26 : 8}`, minus = `M-20 -62H${(mx + 16).toFixed(1)}`, back = `M${out === 'cable' ? -34 : -8} -104H${mx.toFixed(1)}V${(my - 14).toFixed(1)}`;
    return `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${((tilt * 360) / TAU).toFixed(1)}) scale(${s})">
      <path d="M-142 -34V-74Q-142 -90 -124 -92L-92 -96 -60 -132Q-56 -138 -46 -138H36Q46 -138 52 -131L84 -94 124 -86Q142 -82 142 -66V-34z" fill="#d43f2a" fill-opacity=".22" stroke="#d43f2a" stroke-width="6" stroke-linejoin="round"/><path d="M-128 -36H128" stroke="#8b97ad" stroke-width="7" stroke-linecap="round"/>
      ${wheel(FRONT, a)}${wheel(REAR, a, true)}
      ${out === 'cell' ? `<rect x="-24" y="-78" width="72" height="32" rx="5" fill="none" stroke="${COL.ink}" stroke-width="2.500" stroke-dasharray="6 5"/>` : ''}${wire(minus, go)}${wire(plus, go === null ? null : -go)}${wire(back, go === null ? null : -go)}
      ${out === 'cell' ? '' : cell(-24, -62, 66, { h: 32 })}
      ${out === 'cable' ? '' : `${line([[-8, -104], off ? [18, -122] : [22, -104]], '#c0692c', 5)}<circle cx="-8" cy="-104" r="5" fill="${COL.ink}"/><circle cx="26" cy="-104" r="5" fill="${COL.ink}"/>`}
      <rect x="${(mx - 19).toFixed(1)}" y="${(my - 19).toFixed(1)}" width="38" height="38" rx="9" fill="#2f7f86" stroke="${COL.ink}" stroke-width="2.500"/><circle cx="${mx.toFixed(1)}" cy="${my.toFixed(1)}" r="16" fill="#dfe5ef"/>${gears}${direct || out === 'gear' ? `${line([COG.polar(mx, my, 11, turn), COG.polar(mx, my, -11, turn)], '#e8735f', 6)}${COG.axle(mx, my, 5)}` : ''}</g>`;
  };
  /** The play room, d is how far the car has driven: the toys on the floor stay behind. */
  const room = (d) => `${COG.wall()}${Array.from({ length: 9 }, (_, i) => { const x = ((((i * 150 - d) % 1350) + 1350) % 1350) - 450, c = ['#ffc93c', '#46a3a8', '#e8735f'][i % 3]; return `<rect x="${x.toFixed(1)}" y="${GROUND - 30}" width="30" height="30" rx="3" fill="${c}"/><rect x="${(x + 30).toFixed(1)}" y="${GROUND - 24}" width="24" height="24" rx="3" fill="#fff"/>${i % 2 ? `<rect x="${(x + 8).toFixed(1)}" y="${GROUND - 56}" width="26" height="26" rx="3" fill="#1f62b5" opacity=".7"/>` : ''}`; }).join('')}`;
  const wind = (q) => [[20, 30], [44, 62], [10, 92]].map(([x, y], i) => `<path d="M${(x - ((q * 160 + i * 30) % 70)).toFixed(1)} ${y}h34" stroke="#fff" stroke-width="5" stroke-linecap="round"/>`).join('');
  const X = 200;

  // ================================================================ a look inside
  {
    const at = (p) => [X + p[0], GROUND + p[1]], SHOW = [['cell', [12, -62], 48], ['engine', AXLE, 32], ['gear', [REAR[0] + 14, REAR[1] - 8], 48], ['wheel', FRONT, 43]];
    TOYCAR.peek = {
      T: 11,
      draw(q, w) {
        const i = Math.floor((q - 0.6) / 1.6), hit = q > 0.6 && SHOW[i], run = Math.max(0, Math.min(q, 11) - 7.2), d = 95 * run, on = run > 0;
        const [px, py] = hit ? at(hit[1]) : [0, 0];
        return `${room(d)}${on ? wind(q) : ''}${car(X, GROUND, { a: d / R, go: on ? run * 40 : null, off: !on })}${hit ? `<circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="${(hit[2] + 2 * Math.sin(q * 6)).toFixed(1)}" fill="none" stroke="#fff" stroke-width="9"/><circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="${(hit[2] + 2 * Math.sin(q * 6)).toFixed(1)}" fill="none" stroke="${COL.ink}" stroke-width="4"/>${word(px.toFixed(1), 226, `${i + 1}. ${w[hit[0]]}`, 'tag')}` : ''}`;
      },
    };
    TOYCAR.missing = {
      sizes: ['cell', 'cable', 'gear', 'none'], length: () => 4, cell: (s, w) => w.result[s],
      draw({ size, q }) {
        const run = Math.min(q, 4), current = size === 'gear' || size === 'none', d = size === 'none' ? 95 * run : 0;
        return `${room(d)}${size === 'none' && q > 0 && q < 4 ? wind(q) : ''}${car(X, GROUND, { a: d / R, motor: size === 'gear' ? -9 * run : null, go: current && q > 0 ? run * 40 : null, out: size === 'none' ? null : size, off: !size })}`;
      },
    };
  }

  // ================================================================ from current to turning
  {
    const NX = 262, TIP = 126, clip = (x, y, a) => `<path transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${a.toFixed(0)})" d="M-9-4H8a4 4 0 0 1 0 8H-6a2.500 2.500 0 0 1 0-5H5" fill="none" stroke="#5d6a84" stroke-width="2.600" stroke-linecap="round"/>`;
    const CLIPS = [[-44, -9, 80], [-22, 9, 100], [2, 0, 90], [26, -5, 70], [46, 6, 110]];
    TOYCAR.nail = {
      sizes: ['off', 'on'], length: () => 3.5, cell: (s, w) => w.result[s],
      draw({ size, q }) {
        const on = size === 'on' && q > 0, k = on ? clamp((q - 0.4) / 0.5) ** 2 : 0, go = on ? q * 40 : null;
        return `${COG.wall()}${on ? `<ellipse cx="${NX}" cy="70" rx="46" ry="70" fill="#ffe08a" opacity=".4"/>` : ''}<path d="M${NX - 6} 18h12v${TIP - 32}l-6 14-6-14z" fill="${on ? '#c3ccdb' : '#8b97ad'}" stroke="${COL.ink}" stroke-width="2.500" stroke-linejoin="round"/><path d="M${NX - 17} 10h34v9h-34z" fill="#8b97ad" stroke="${COL.ink}" stroke-width="2.500"/>
          ${wire(`M${NX - 12} 36H60V160H78`, go)}${wire(size === 'on' ? `M182 160H200V92H${NX - 12}` : `M200 124V92H${NX - 12}`, go === null ? null : -go)}${size === 'on' ? '' : `${wire('M182 160H200')}${line([[200, 124], [222, 146]], '#c0692c', 5)}`}${Array.from({ length: 8 }, (_, i) => `<path d="M${NX - 12} ${38 + i * 7.5}l24-3" stroke="${on ? '#e88a3a' : '#c0692c'}" stroke-width="6" stroke-linecap="round"/>`).join('')}${cell(80, 160, 94, { h: 40 })}
          ${CLIPS.map(([x, dy, a], i) => clip(mix(NX - 60 + i * 30, NX + x * 0.42, k), mix(GROUND - 5, TIP - 8 + Math.abs(dy) + (i % 2) * 9, k), mix(i * 13 - 20, a, k))).join('')}`;
      },
    };
  }
  {
    const Y = 84, START = 0.35;
    TOYCAR.flip = {
      sizes: ['same', 'swap'], length: () => 6, cell: (s, w) => w.result[s],
      /** Angle of the coil. With the same current it swings to the other magnet and stays there. */
      angle: (size, q) => (size === 'swap' ? START + 2.1 * q : size === 'same' ? Math.PI - (Math.PI - START) * Math.exp(-1.1 * q) * Math.cos(2.4 * q) : START),
      draw({ size, q }) {
        const run = Math.min(q, 6), a = this.angle(size, run), on = size && q > 0, dir = size === 'swap' && Math.sin(a) < 0 ? -1 : 1, ends = dir > 0 ? ['#d43f2a', '#fff'] : ['#fff', '#d43f2a'];
        return `${COG.wall()}<path d="M84 ${Y - 48}h34q-10 48 0 96h-34z" fill="#d43f2a" stroke="${COL.ink}" stroke-width="2.500"/><path d="M316 ${Y - 48}h-34q10 48 0 96h34z" fill="#fff" stroke="${COL.ink}" stroke-width="2.500"/>${wire(`M156 184H128V${Y + 74}H192V${Y}`, on ? dir * q * 34 : null)}${wire(`M208 ${Y}V${Y + 74}H270V184H238`, on ? dir * q * 34 : null)}${cell(156, 184, 78, { h: 28, flip: dir < 0 })}
          <g transform="translate(${X} ${Y}) rotate(${((a * 360) / TAU).toFixed(1)})"><path d="M-54-15h108v30h-108z" fill="#8b97ad" stroke="${COL.ink}" stroke-width="2.500"/>${on ? `<path d="M36-15h18v30h-18z" fill="${ends[1]}" stroke="${COL.ink}" stroke-width="2"/><path d="M-54-15h18v30h-18z" fill="${ends[0]}" stroke="${COL.ink}" stroke-width="2"/>` : ''}${[-27, -18, 18, 27].map((x) => `<path d="M${x}-19v38" stroke="#c0692c" stroke-width="7" stroke-linecap="round"/>`).join('')}</g>${COG.axle(X, Y, 8)}`;
      },
    };
  }

  // ================================================================ from turning to driving
  {
    const HILL = [[-900, GROUND], [110, GROUND], [262, 132], [1300, 132]], S = 0.55, FROM = 938;
    TOYCAR.gearbox = {
      sizes: ['direct', 'geared'], length: () => 6, cell: (s, w) => w.result[s],
      /** The way driven. Without gears the car is quick on the flat floor but gets stuck on the hill. */
      way: (size, q) => (size === 'geared' ? 47.5 * Math.min(q, 6) : size === 'direct' ? (q < 1 ? 128 * q : 128 + 26 * Math.sin((clamp((q - 1) / 0.8) * TAU) / 4) - 20 * clamp((q - 2.2) / 0.8)) : 0),
      draw({ size, q }) {
        const d = this.way(size, q), at = (n) => track.at(HILL, FROM + d + n), b = at(REAR[0] * S), f = at(FRONT[0] * S), tilt = Math.atan2(f.y - b.y, f.x - b.x), on = size && q > 0 && q < 6;
        return `${outside(true)}${earth()}<path d="M110 ${GROUND}L262 132H1300V${GROUND}z" fill="#6d452e"/>${line([[-900, GROUND + 2], [110, GROUND + 2], [262, 134], [1300, 134]], '#4c9a5b', 6)}${flag(336, 131, 1.5)}${car((b.x + f.x) / 2, (b.y + f.y) / 2, { s: S, tilt, a: d / (R * S), go: on ? q * 40 : null, off: !on, direct: size === 'direct' })}`;
      },
    };
  }
  TOYCAR.grip = {
    sizes: ['ice', 'carpet'], length: () => 4, cell: (s, w) => w.result[s],
    draw({ size, q }) {
      const run = Math.min(q, 4), on = size && q > 0 && q < 4, d = size === 'carpet' ? 95 * run : size === 'ice' ? 5 * run : 0, a = size === 'ice' ? 6 * run : d / R, shift = (((-d % 40) + 40) % 40) - 40;
      const floor = size === 'ice' ? `<path d="M-900 ${GROUND}H1300v26H-900z" fill="#bfe6f5"/><path d="M-900 ${GROUND + 2}H1300" stroke="#fff" stroke-width="4"/>${[0, 1, 2, 3, 4, 5].map((i) => `<path d="M${(i * 90 - 30 - d).toFixed(1)} ${GROUND + 20}l24-12" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`).join('')}` : `<path d="M-900 ${GROUND}H1300v26H-900z" fill="#2f8a5b"/><path d="M${(-880 + shift).toFixed(1)} ${GROUND + 1}H1300" stroke="#58b074" stroke-width="7" stroke-dasharray="4 6"/>${[...Array(12)].map((_, i) => `<path d="M${(i * 40 + shift - 20).toFixed(1)} ${GROUND + 20}l10-9 10 9" fill="none" stroke="#ffc93c" stroke-width="4"/>`).join('')}`;
      return `${room(d)}${floor}${size === 'carpet' && on ? wind(q) : ''}${car(X, GROUND, { a, go: on ? q * 40 : null, off: !on })}${on ? COG.round(X + REAR[0], GROUND + REAR[1], R + 12, 1, 5) : ''}${on && size === 'carpet' ? `${arrow(X + REAR[0] + 14, GROUND + 13, Math.PI, 0.35, COL.short, 0.9)}${arrow(X + 60, GROUND - 158, 0, 0.6, COL.long, 0.9)}` : ''}`;
    },
  };

  // ================================================================ every day
  {
    const PICS = {
      racer: () => MOTOR.plug.draw('racer'),
      desk: () => `${inside()}<path d="M212 78L150 ${GROUND}H320L262 62z" fill="#ffe08a" opacity=".6"/><path d="M150 ${GROUND}q4-14 26-14h28q22 0 26 14z" fill="${COL.ink}"/>${line([[190, 188], [150, 110], [206, 50]], '#1f62b5', 9)}<path d="M190 46l30-22 48 38-58 24z" fill="#1f62b5"/>${lamp(238, 74, 1, 0.5)}`,
      toaster: () => `${inside()}<path d="M138 100q2-30 28-30t26 30zM204 100q2-30 28-30t26 30z" fill="#e9bd83" stroke="#a5672f" stroke-width="5"/><path d="M110 112q0-16 16-16h148q16 0 16 16v72H110z" fill="#c3ccdb" stroke="${COL.ink}" stroke-width="3"/><path d="M130 128h140M130 144h140M130 160h140" stroke="#e8622a" stroke-width="6" stroke-linecap="round"/><path d="M118 184h26v16h-26zM256 184h26v16h-26z" fill="${COL.ink}"/><path d="M290 120h16v14h-16z" fill="${COL.ink}"/>`,
      train: () => `${outside(true)}${earth()}<path d="M-900 6H1300" stroke="${COL.ink}" stroke-width="3"/><path d="M190 60L214 32 190 6" fill="none" stroke="${COL.ink}" stroke-width="5" stroke-linejoin="round"/><path d="M-60 62H286q56 4 84 74v36H-60z" fill="#fff"/><path d="M-60 146H372v26H-60z" fill="#d43f2a"/><path d="M-60 84H60v34H-60zM80 84h54v34H80zM154 84h54v34h-54zM228 84h54v34h-54z" fill="#3b4870"/><path d="M300 86q24 8 38 32h-38z" fill="#3b4870"/>${[20, 74, 250, 304].map((x) => `<circle cx="${x}" cy="182" r="16" fill="${COL.ink}"/><circle cx="${x}" cy="182" r="6" fill="#c3ccdb"/>`).join('')}<path d="M-900 ${GROUND - 2}H1300v5H-900z" fill="#8b94a6"/>`,
      torch: () => MOTOR.plug.draw('torch'),
      stove: () => `${inside()}<path d="M90 130h220v70H90z" fill="#fff" stroke="#8b97ad" stroke-width="4"/><path d="M84 120h232v12H84z" fill="${COL.ink}"/><path d="M150 117h100" stroke="#e8622a" stroke-width="7" stroke-linecap="round"/><path d="M146 58h108v44q0 12-12 12h-84q-12 0-12-12z" fill="#46a3a8"/><path d="M138 52h124v9H138z" fill="#2f7f86"/><path d="M192 42h16v10h-16z" fill="${COL.ink}"/><path d="M170 34q-8-12 0-22t0-22M230 34q-8-12 0-22t0-22" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/>${[122, 158, 194].map((x) => `<circle cx="${x}" cy="156" r="9" fill="#5d6a84"/>`).join('')}`,
    };
    TOYCAR.uses = { items: { racer: 'move', desk: 'light', toaster: 'heat', train: 'move', torch: 'light', stove: 'heat' }, kinds: ['move', 'light', 'heat'], draw: (k) => PICS[k]() };
  }
  TOYCAR.notes = () => TOYCAR.missing.draw({ size: 'none', q: 2 });
}
