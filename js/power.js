// Stations seven and eight: motor and battery, dynamo and power station. Yellow dots in a wire are
// the tiny parts (electrons) that move from minus to plus. A magnet is red and white, a coil copper.
const MOTOR = {}, POWER = {};
{
  const { polar, axle } = COG;
  const wire = (d, go = null) => `<path d="${d}" fill="none" stroke="${COL.ink}" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/>${go === null ? '' : `<path d="${d}" fill="none" stroke="#ffd45e" stroke-width="5" stroke-linecap="round" stroke-dasharray="0 15" stroke-dashoffset="${(-go).toFixed(1)}"/>`}`;
  const lamp = (x, y, glow, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">${glow ? `<circle r="50" fill="#ffe08a" opacity="${(0.45 * glow).toFixed(2)}"/><circle r="34" fill="#ffe08a" opacity="${(0.6 * glow).toFixed(2)}"/>` : ''}<path d="M-9 18h18v14q-9 7-18 0z" fill="#8b97ad"/><circle r="21" fill="#fff" stroke="${COL.ink}" stroke-width="2.500"/><circle r="19" fill="#ffc93c" opacity="${glow.toFixed(2)}"/><path d="M-6 17V2l6-6 6 6v15" fill="none" stroke="${glow > 0.3 ? '#d4720c' : '#8b97ad'}" stroke-width="2.500"/></g>`;
  /** A battery from x to x + w. full: 0 to 1. flip: plus on the left. */
  const cell = (x, y, w, { h = 34, full = null, flip } = {}) => {
    const body = `<rect x="${w}" y="${-h * 0.18}" width="7" height="${h * 0.36}" rx="2" fill="#8b97ad"/><rect width="${w}" height="${h}" y="${-h / 2}" rx="5" fill="#22304a"/><path d="M${w * 0.7} ${-h / 2}h${w * 0.3 - 5}q5 0 5 5v${h - 10}q0 5-5 5h${5 - w * 0.3}z" fill="#ffc93c"/><path d="M4 ${-h / 2 + 4}h${w - 8}v4h${8 - w}z" fill="#fff" opacity=".25"/>${full === null ? '' : `<rect x="${w * 0.2}" y="-6" width="${w * 0.44}" height="14" rx="3" fill="#5d6a84"/><rect x="${w * 0.2}" y="-6" width="${(w * 0.44 * full).toFixed(1)}" height="14" rx="3" fill="${full > 0.25 ? '#7fd08a' : '#d43f2a'}"/>`}`;
    const signs = `<path d="M${w * 0.06} 1h${w * 0.09}" stroke="#fff" stroke-width="3.500" stroke-linecap="round"/><path d="M${w * 0.85 - 6} 1h12M${w * 0.85} -5v12" stroke="${COL.ink}" stroke-width="3.500" stroke-linecap="round"/>`;
    return `<g transform="${flip ? `translate(${x + w} ${y}) scale(-1 1)` : `translate(${x} ${y})`}">${body}${signs}</g>`;
  };
  /** A motor with a propeller that shows how it turns. */
  const fan = (x, y, a, stand = true) => `${stand ? `<path d="M${x - 6} ${y}h12V${GROUND - 6}h-12z" fill="#5d6a84"/><path d="M${x - 30} ${GROUND}q4-12 16-12h28q12 0 16 12z" fill="${COL.ink}"/>` : ''}<circle cx="${x}" cy="${y}" r="24" fill="#2f7f86" stroke="${COL.ink}" stroke-width="2.500"/>${[0, 1, 2].map((i) => `<path transform="translate(${x} ${y}) rotate(${((a * 360) / TAU + i * 120).toFixed(1)})" d="M0-4q22-18 42-8 6 12-6 17-18 5-36-3z" fill="${i ? '#ffc93c' : '#e8735f'}" stroke="${COL.ink}" stroke-width="2" stroke-linejoin="round"/>`).join('')}${axle(x, y, 7)}`;
  const magnet = (x, y, a, n = 34, h = 16) => `<g transform="translate(${x} ${y}) rotate(${((a * 360) / TAU).toFixed(1)})"><path d="M0 ${-h / 2}H${n}V${h / 2}H0z" fill="#d43f2a"/><path d="M0 ${-h / 2}H${-n}V${h / 2}H0z" fill="#fff"/><path d="M${-n} ${-h / 2}H${n}V${h / 2}H${-n}z" fill="none" stroke="${COL.ink}" stroke-width="2.500"/></g>${axle(x, y, 5)}`;
  /** Copper wire wound round a piece of iron, w wide and h high. */
  const coil = (x, y, w, h, hot = 0) => `<path d="M${x - w / 2} ${y - h / 2 - 7}h${w}v${h + 14}h${-w}z" fill="#8b97ad" stroke="${COL.ink}" stroke-width="2"/>${Array.from({ length: Math.round(h / 8) }, (_, i) => `<path d="M${x - w / 2 - 4} ${(y - h / 2 + 5 + i * 8).toFixed(1)}l${w + 8}-3" stroke="${hot ? '#e88a3a' : '#c0692c'}" stroke-width="6" stroke-linecap="round"/>`).join('')}`;
  /** The inside of a generator: a magnet that turns between two coils. */
  const maker = (x, y, a, r = 34) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#dfe5ef" stroke="#2f7f86" stroke-width="6"/>${[-1, 1].map((d) => `<path d="M${x - r * 0.42} ${(y + d * r * 0.72).toFixed(1)}h${r * 0.84}" stroke="#c0692c" stroke-width="${r * 0.28}" stroke-dasharray="4 1.500"/>`).join('')}${magnet(x, y, a, r * 0.52, r * 0.3)}`;
  const flame = (x, y, q, s = 1) => { const f = 1 + 0.12 * Math.sin(q * 11 + x); return `<g transform="translate(${x} ${y}) scale(${s} ${(s * f).toFixed(3)})"><path d="M0 0q-16-2-13-17 2-9 9-19 1 8 6 11 3-5 3-10 11 13 9 24-2 10-14 11z" fill="#e8622a"/><path d="M0 0q-9-1-7-10 2-5 6-10 8 9 8 13-1 7-7 7z" fill="#ffc93c"/></g>`; };
  /** Puffs of steam from (x, y) to (x + dx, y + dy). */
  const steam = (x, y, dx, dy, q, size = 7, col = '#fff') => [0, 1, 2, 3, 4].map((i) => { const f = (q * 1.3 + i / 5) % 1; return `<circle cx="${(x + dx * f).toFixed(1)}" cy="${(y + dy * f + 3 * Math.sin(i * 2 + q * 5)).toFixed(1)}" r="${(size * (0.6 + 0.7 * f)).toFixed(1)}" fill="${col}" opacity="${(0.95 - 0.7 * f).toFixed(2)}"/>`; }).join('');
  /** A wheel with paddles, pushed by water or steam. */
  const paddles = (x, y, r, a, col = '#5d6a84') => `${Array.from({ length: 8 }, (_, i) => { const t = a + (i * TAU) / 8, e = polar(x, y, r, t), s = polar(...e, r * 0.28, t + TAU / 4), z = polar(...e, r * 0.12, t - TAU / 4); return line([[x, y], e], col, 4) + line([z, s], col, 5); }).join('')}<circle cx="${x}" cy="${y}" r="${r * 0.62}" fill="none" stroke="${col}" stroke-width="4"/>${axle(x, y, 6)}`;
  const blades = (x, y, r, a) => `${[0, 1, 2].map((i) => `<path transform="translate(${x} ${y}) rotate(${((a * 360) / TAU + i * 120).toFixed(1)})" d="M0-3Q${r * 0.3}-${r * 0.2} ${r} 0 ${r * 0.3} ${r * 0.08} 0 3z" fill="#fff" stroke="#8b97ad" stroke-width="1.500"/>`).join('')}${axle(x, y, 6)}`;
  const socket = (x, y) => `<rect x="${x - 26}" y="${y - 26}" width="52" height="52" rx="8" fill="#fff" stroke="#8b97ad" stroke-width="2.500"/><circle cx="${x}" cy="${y}" r="18" fill="#dfe5ef" stroke="#8b97ad" stroke-width="2"/><circle cx="${x - 7}" cy="${y}" r="3" fill="${COL.ink}"/><circle cx="${x + 7}" cy="${y}" r="3" fill="${COL.ink}"/>`;
  const plug = (x, y) => `<circle cx="${x}" cy="${y}" r="15" fill="${COL.ink}"/><circle cx="${x}" cy="${y}" r="9" fill="#5d6a84"/>`;
  const night = () => `<rect x="-900" y="-900" width="2200" height="1200" fill="#26365c"/><circle cx="300" cy="-60" r="18" fill="#fff2cf"/>${[[40, 10], [90, -40], [150, 0], [210, -70], [250, 20], [370, -10], [20, -80], [340, 60]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.800" fill="#fff"/>`).join('')}<path d="M-900 205V170Q-500 135-200 172T180 166T520 168T1300 161V205z" fill="#1c2a4a"/><path d="M-900 ${GROUND}H1300V1500H-900z" fill="#4a4f63"/>`;

  // ================================================================ when our own strength is not enough
  {
    const X = 272, Y = 142, K = 2.2, x = X - 32 * K;
    MOTOR.limit = {
      T: 8,
      draw(q) {
        const tired = q > 3.2, run = clamp((q - 4.2) / 3.6), f = tired ? 0.22 * (1 - clamp((q - 3.2) / 0.5)) + run : 0.22 * Math.sin((clamp(q / 3) * TAU) / 4), a = f * TAU * 3, at = COG.angles([[x, Y, 8], [X, Y, 24]], a), on = q > 4;
        const mira = tired ? person(on ? 70 : 118, GROUND, 'short', { s: 1.25, effort: on ? 0 : 1, phase: q, lean: on ? 0 : 0.3, hands: on ? [[-10, -66], [14, -66]] : [[8, -16], [10, -16]] }) : '';
        return `${COG.wall()}${on ? `<path d="M${x - 34} ${Y - 28}h50v${GROUND - Y + 22}h-50z" fill="#2f7f86"/><path d="M${x - 38} ${GROUND - 7}h58v7h-58z" fill="${COL.ink}"/><path d="M${x - 28} ${Y + 32}h36M${x - 28} ${Y + 40}h36" stroke="#8fd0c8" stroke-width="3" stroke-linecap="round"/>${wire(`M${x - 34} 176H128V${GROUND - 4}H-900`, run && run < 1 ? -q * 40 : null)}` : ''}${COG.gear(x, Y, 8, 8 * K, at[0], '#e8735f')}${COG.gear(X, Y, 24, 24 * K, at[1], COG.STEEL)}${COG.hoist(X, Y, 63 * f, at[1])}${tired ? mira : COG.child(x, Y, a, { q, effort: q > 0 ? 1 : 0 })}`;
      },
    };
  }
  {
    const X = 292, Y = 104;
    /** How far the fan has turned: with the battery it runs down at the end. */
    const turned = (size, q) => (size === 'cell' ? 7 * Math.min(q, 4) + (q > 4 ? 7 * (1 - (1 - clamp((q - 4) / 1.6)) ** 2) * 0.8 : 0) : size === 'outlet' ? 7 * q : 0);
    MOTOR.feed = {
      sizes: ['none', 'cell', 'outlet'], length: () => 6, cell: (s, w) => w.result[s],
      draw({ size, q }) {
        const a = turned(size, q), on = q > 0 && (size === 'outlet' ? q < 6 : q < 5.6);
        return `${COG.wall()}${size === 'cell' ? `${wire(`M70 166H40V40H${X}V${Y}`, on ? a * 6 : null)}${wire(`M${X} 166H172`, on ? a * 6 : null)}${cell(64, 166, 100, { h: 42, full: 1 - clamp(q / 5.6) })}` : size === 'outlet' ? `${socket(90, 96)}${wire(`M90 96V${GROUND - 10}H${X - 10}`, on ? a * 6 : null)}${plug(90, 96)}` : `${socket(90, 96)}${wire(`M150 ${GROUND - 8}q30-22 60-4T${X - 10} ${GROUND - 10}`)}<g transform="translate(142 ${GROUND - 14})">${plug(0, 0)}</g>`}${fan(X, Y, a)}`;
      },
    };
  }
  {
    const PICS = {
      torch: () => `${night()}<path d="M214 92L900-60V270L214 128z" fill="#ffe08a" opacity=".55"/><path d="M90 96h84l22-14h18v56h-18l-22-14H90q-8 0-8-8v-12q0-8 8-8z" fill="#d43f2a"/><path d="M196 82h18v56h-18z" fill="#8b97ad"/><rect x="120" y="90" width="22" height="9" rx="4" fill="${COL.ink}"/>`,
      washer: () => `${inside()}<rect x="120" y="20" width="150" height="180" rx="10" fill="#fff" stroke="#8b97ad" stroke-width="4"/><path d="M122 56h146" stroke="#8b97ad" stroke-width="3"/><circle cx="146" cy="38" r="8" fill="#5d6a84"/><path d="M200 38h50" stroke="#8b97ad" stroke-width="8" stroke-linecap="round"/><circle cx="195" cy="124" r="50" fill="#8b97ad"/><circle cx="195" cy="124" r="40" fill="#4fb0dc"/><path d="M165 134q14-24 32-8t32-2q0 26-32 30-26-2-32-20z" fill="#e8735f"/>`,
      bicycle: () => BELT.links.draw('bicycle'),
      racer: () => `${outside()}${earth()}<path d="M96 168q0-26 32-30l26-30h74l32 30q42 4 44 30z" fill="#d43f2a"/><path d="M162 116h28v24h-50zM198 116h26l22 24h-48z" fill="#cfeaf5"/><circle cx="142" cy="174" r="24" fill="${COL.ink}"/><circle cx="256" cy="174" r="24" fill="${COL.ink}"/><circle cx="142" cy="174" r="10" fill="#c3ccdb"/><circle cx="256" cy="174" r="10" fill="#c3ccdb"/>${line([[118, 140], [106, 60]], '#8b97ad', 3)}<circle cx="106" cy="58" r="5" fill="#ffc93c"/>`,
      fridge: () => `${inside()}<rect x="140" y="-40" width="110" height="238" rx="10" fill="#fff" stroke="#8b97ad" stroke-width="4"/><path d="M142 40h106" stroke="#8b97ad" stroke-width="4"/><path d="M156-10v32M156 60v46" stroke="#5d6a84" stroke-width="7" stroke-linecap="round"/><path d="M206 74l14 14M220 74l-14 14" stroke="#d43f2a" stroke-width="5" stroke-linecap="round"/>`,
      whisk: () => BELT.links.draw('mixer'),
    };
    MOTOR.plug = { items: { torch: 'cell', washer: 'outlet', bicycle: 'muscle', racer: 'cell', fridge: 'outlet', whisk: 'muscle' }, kinds: ['muscle', 'cell', 'outlet'], draw: (k) => PICS[k]() };
  }

  // ================================================================ current and motor
  {
    const X = 296, Y = 108, W = 96;
    MOTOR.circuit = {
      sizes: ['open', 'closed', 'swapped'], DIR: { open: 0, closed: 1, swapped: -1 }, length: () => 4, cell: (s, w) => w.result[s],
      draw({ size, q }) {
        const dir = this.DIR[size] || 0, on = dir && q > 0, a = dir * 6 * Math.min(q, 4), go = on ? 40 * Math.min(q, 4) * dir : null, gap = size === 'open' || !size;
        return `${COG.wall()}${wire(gap ? 'M70 160H36V40H150' : `M70 160H36V40H${X}V${Y}`, go)}${gap ? wire(`M196 40H${X}V${Y}`) : ''}${gap ? line([[150, 40], [186, 18]], '#c0692c', 5) + COG.bang(173, 66) : ''}${wire(`M${X} ${Y}V160H172`, go)}${cell(74, 160, W, { h: 42, flip: dir < 0 })}${fan(X, Y, a, false)}${on ? COG.round(X, Y, 58, dir, 5) : ''}`;
      },
    };
  }
  MOTOR.inside = {
    T: 7,
    draw(q) {
      const on = q > 1.6, a = on ? 2.6 * (q - 1.6) + 0.5 : 0.5, X = 200, Y = 84;
      // The current changes sides at every half turn: the upper end is always red, the lower one white, and so the magnets always pull it on
      const down = Math.sin(a) > 0, ends = down ? ['#d43f2a', '#fff'] : ['#fff', '#d43f2a'];
      return `${COG.wall()}<path d="M84 ${Y - 48}h34q-10 48 0 96h-34z" fill="#d43f2a" stroke="${COL.ink}" stroke-width="2.500"/><path d="M316 ${Y - 48}h-34q10 48 0 96h34z" fill="#fff" stroke="${COL.ink}" stroke-width="2.500"/>${wire(`M150 184H128V${Y + 74}H192V${Y}`, on ? q * 40 : null)}${wire(on ? `M208 ${Y}V${Y + 74}H270V184H240` : `M208 ${Y}V${Y + 74}H270V166`, on ? q * 40 : null)}${on ? '' : `${line([[270, 166], [288, 146]], '#c0692c', 5)}${wire('M270 184H240')}`}${cell(152, 184, 82, { h: 28 })}
        <g transform="translate(${X} ${Y}) rotate(${((a * 360) / TAU).toFixed(1)})">${on ? '<circle r="60" fill="#ffe08a" opacity=".45"/>' : ''}<path d="M-46-14h92v28h-92z" fill="#8b97ad" stroke="${COL.ink}" stroke-width="2.500"/>${on ? `<path d="M34-14h12v28h-12z" fill="${ends[1]}"/><path d="M-46-14h12v28h-12z" fill="${ends[0]}"/>` : ''}${[-26, -17, 17, 26].map((x) => `<path d="M${x}-18v36" stroke="#c0692c" stroke-width="7" stroke-linecap="round"/>`).join('')}</g>${axle(X, Y, 8)}`;
    },
  };

  // ================================================================ the battery
  MOTOR.battery = {
    T: 8, N: 12,
    draw(q) {
      const k = clamp((q - 2.2) / 5.6), on = q > 2.2, gone = Math.floor(k * 8 + 0.001), seat = (x, i) => [x + (i % 4) * 26, 142 + Math.floor(i / 4) * 20], dots = (x, n) => Array.from({ length: n }, (_, i) => { const [a, b] = seat(x, i); return `<circle cx="${a}" cy="${b}" r="6" fill="#ffd45e" stroke="${COL.ink}" stroke-width="1.500"/>`; }).join('');
      return `${COG.wall()}${wire('M60 162H34V34H112')}${on ? wire('M60 162H34V34H200') : line([[112, 34], [150, 8]], '#c0692c', 5) + wire('M156 34H200')}${on ? wire('M60 162H34V34H200', q * 44) : ''}${wire('M200 34H366V162H344', on ? q * 44 : null)}${lamp(200, 34, on ? 1 : 0)}
        <rect x="340" y="148" width="12" height="28" rx="3" fill="#8b97ad"/><rect x="54" y="120" width="288" height="82" rx="10" fill="${COL.ink}"/><path d="M62 128h130v66H62z" fill="#a9b4c8"/><path d="M204 128h130v66H204z" fill="#7a5a48"/><path d="M192 128h12v66h-12z" fill="#f3d9b0"/>${dots(82, this.N - gone)}${dots(226, gone)}<path d="M66 112h18M322 112h18M331 103v18" stroke="${COL.ink}" stroke-width="5" stroke-linecap="round"/>`;
    },
  };
  {
    const N = { one: 1, two: 2, three: 3 }, X = 312, Y = 92;
    MOTOR.more = {
      sizes: Object.keys(N), N, length: () => 4, cell: (s, w) => w.result[s],
      draw({ size, q }) {
        const n = N[size] || 1, on = size && q > 0, a = on ? 3.2 * n * Math.min(q, 4) : 0, go = on ? 18 * n * Math.min(q, 4) : null, end = 40 + n * 64;
        return `${COG.wall()}${wire(`M42 172H20V60H${X}V${Y}`, go)}${wire(`M${X} ${Y}V172H${end}`, go)}${Array.from({ length: n }, (_, i) => cell(40 + i * 64, 172, 56, { h: 32 })).join('')}${fan(X, Y, a, false)}`;
      },
    };
  }
  MOTOR.notes = () => MOTOR.circuit.draw({ size: 'closed', q: 2 });

  // ================================================================ the dynamo
  POWER.dynamo = {
    T: 7,
    draw(q) {
      const run = Math.min(q, 4.6), a = 4 * run, on = q > 0 && q < 4.6, glow = on ? clamp(q / 0.5) : clamp(1 - (q - 4.6) / 0.3) * (q > 0 ? 1 : 0);
      return `${COG.wall()}${wire('M236 90V40H330V70', on ? q * 40 : null)}${wire('M330 100V172H236V150', on ? q * 40 : null)}${coil(236, 120, 34, 60, glow)}${magnet(156, 120, a, 48, 26)}${lamp(330, 74, glow)}${COG.child(156, 120, a, { q, gap: 62, arm: 18 })}`;
    },
  };
  {
    const V = { stop: 0, slow: 45, fast: 130 };
    POWER.speed = {
      sizes: Object.keys(V), V, force: { stop: 0, slow: 0.3, fast: 0.85 }, glow: { stop: 0, slow: 0.35, fast: 1 }, length: () => 4, cell: (s, w) => w.result[s],
      draw({ size, q, w }) {
        const go = size && q > 0, d = go ? V[size] * q : 0, g = go ? this.glow[size] : 0, x = 150, posts = [0, 1, 2, 3].map((i) => { const p = (((i * 130 - d) % 520) + 520) % 520 - 60; return `<path d="M${p.toFixed(1)} ${GROUND}v-26h7v26z" fill="#fff"/><path d="M${p.toFixed(1)} ${GROUND - 20}h7v7h-7z" fill="#d43f2a"/>`; }).join('');
        return `${night()}${posts}<path d="M${-900 - (d % 60)} 216H1300" stroke="#fff" stroke-width="4" stroke-dasharray="34 26"/>${g ? `<path d="M${x + 38} ${GROUND - 44}L${x + 260} ${GROUND - 76}V${GROUND + 6}z" fill="#ffe08a" opacity="${(0.7 * g).toFixed(2)}"/>` : ''}${BELT.bike(x, GROUND, 0, d, 9, { who: 'short', effort: size === 'fast' && go && q < 4 ? 0.4 : 0, q })}<circle cx="${x + 36}" cy="${GROUND - 44}" r="6" fill="${g ? '#ffd45e' : '#8b97ad'}" stroke="${COL.ink}" stroke-width="2"/>
          <path d="M${x + 24} ${GROUND - 40}L284 104" stroke="#fff" stroke-width="2" stroke-dasharray="3 5"/><circle cx="320" cy="74" r="48" fill="#fff" opacity=".95"/>${maker(320, 74, d / 12, 36)}${COG.gauge({ short: '' }, go ? this.force[size] : 0)}${word(14, 15, w.short, 'tag', 'start')}`;
      },
    };
  }
  const windmill = (x, y, a, r = 62) => `<path d="M${x - 4} ${y}h8l4 ${GROUND - y}h-16z" fill="#fff"/><path d="M${x} ${y}h4l4 ${GROUND - y}h-8z" fill="#c3ccdb"/>${blades(x, y, r, a)}`;
  {
    const hand = '#e8735f', PICS = {
      ventilator: () => `${inside()}${fan(200, 96, 0.3)}${wire(`M200 ${GROUND - 8}H-900`)}`,
      bikelight: () => `${night()}<path d="M194-12L900-150V210L194 18z" fill="#ffe08a" opacity=".5"/><circle cx="190" cy="126" r="70" fill="#fff" fill-opacity=".4" stroke="#8b97ad" stroke-width="9"/>${[0, 1, 2, 3, 4, 5].map((i) => line([polar(190, 126, 65, (i * TAU) / 12), polar(190, 126, -65, (i * TAU) / 12)], '#8b97ad', 1.8)).join('')}${line([[190, 126], [160, -20]], COL.long, 10)}${axle(190, 126, 9)}<path d="M226 22h18v44h-18z" fill="#2f7f86" stroke="${COL.ink}" stroke-width="2.500"/><path d="M230 66h10v9h-10z" fill="${COL.ink}"/>${line([[226, 40], [173, 40]], COL.ink, 5)}${wire('M235 22V4H196')}<path d="M172-12h22v30h-22z" fill="${COL.ink}"/>`,
      racer: () => MOTOR.plug.draw('racer'),
      turbine: () => `${outside(true)}${earth()}${windmill(200, 40, 0.5, 92)}`,
      drill: () => `${inside()}<path d="M120 60h110q14 0 14 14v26q0 14-14 14H170l10 62h-44l-10-62h-6q-14 0-14-14V74q0-14 14-14z" fill="#d43f2a"/><path d="M244 76h22v22h-22z" fill="#5d6a84"/><path d="M266 83h52l8 4-8 4h-52z" fill="#8b97ad"/><path d="M170 118h14v16h-12z" fill="${COL.ink}"/><path d="M126 172h62v18h-62z" fill="${COL.ink}"/>`,
      cranktorch: () => `${night()}<path d="M224 82L900-70V260L224 126z" fill="#ffe08a" opacity=".55"/><path d="M96 84h90l22-14h16v68h-16l-22-14H96q-8 0-8-8V92q0-8 8-8z" fill="#46a3a8"/><path d="M208 70h16v68h-16z" fill="#8b97ad"/>${line([[136, 104], [116, 150]], '#fff', 7)}${line([[116, 150], [98, 150]], hand, 13)}${axle(136, 104, 7)}`,
    };
    POWER.makers = { items: { ventilator: 'engine', bikelight: 'maker', racer: 'engine', turbine: 'maker', drill: 'engine', cranktorch: 'maker' }, kinds: ['engine', 'maker'], draw: (k) => PICS[k]() };
  }

  // ================================================================ who turns the wheel?
  /** Generator and lamp, the same for every power station. The wheel at (x, y) drives it. */
  const output = (x, y, a, go, r = 14) => { const W = { x, y, r, s: 1 }, G = { x: 262, y: 126, r: 14, s: 1 }; return `${BELT.band([W, G], a * r)}${wire('M254 156V194H359V100', go)}${wire('M271 156V178H346V100', go === null ? null : -go)}${maker(262, 126, a, 32)}${lamp(352, 78, go === null ? 0 : 1)}`; };
  POWER.steam = {
    T: 7,
    draw(q) {
      const hot = clamp(q / 2.2), run = Math.max(0, q - 2.2), a = 2.4 * run, on = run > 0;
      return `${COG.wall()}<path d="M34 ${GROUND - 4}h96v4H34z" fill="${COL.ink}"/>${q > 0 ? flame(60, GROUND - 4, q, 0.8) + flame(82, GROUND - 4, q + 1, 0.95) + flame(104, GROUND - 4, q + 2, 0.8) : ''}<path d="M42 104h82v50q0 10-10 10H52q-10 0-10-10z" fill="#8b97ad"/><path d="M42 104h16v60h-6q-10 0-10-10z" fill="#c3ccdb"/><path d="M36 96h94v10H36z" fill="#5d6a84"/><path d="M76 96v-26h14l22 0v-14h-36q-14 0-14 14v26z" fill="#5d6a84"/><path d="M50 116h66v36H50z" fill="#4fb0dc"/>${q > 0 ? [0, 1, 2, 3, 4].map((i) => { const f = (q * (0.5 + hot) + i / 5) % 1; return `<circle cx="${58 + i * 12}" cy="${(150 - 30 * f).toFixed(1)}" r="${(1.5 + 2.5 * hot).toFixed(1)}" fill="#fff" opacity=".8"/>`; }).join('') : ''}${paddles(172, 100, 34, a)}${on ? steam(112, 63, 62, 4, q) : ''}${output(172, 100, a, on ? q * 40 : null)}`;
    },
  };
  {
    const X = 176, Y = 112, boiler = (fill, inner) => `<path d="M34 100q0-18 18-18h44q18 0 18 18v62H34z" fill="${fill}"/><path d="M42 112h64v42H42z" fill="#4fb0dc"/>${inner}<path d="M66 82V62h66v12H78v8z" fill="#5d6a84"/>`;
    const SOURCES = {
      water: (q, go) => `<path d="M-900 40H92q14 0 14 14v14H92V60H-900z" fill="#8b94a6"/><path d="M-900 26H112q22 0 26 28v0h-16q-2-14-14-14H-900z" fill="#4fb0dc"/>${go ? `<path d="M122 52h16q8 40 4 132h-22q6-90 2-132z" fill="#4fb0dc"/><path d="M130 ${(60 + ((q * 90) % 30)).toFixed(1)}v18M133 ${(110 + ((q * 90) % 30)).toFixed(1)}v18" stroke="#fff" stroke-width="3" stroke-linecap="round"/>` : `<path d="M112 26h28v32h-28z" fill="#8d5328"/>`}<path d="M-900 184H216v16H-900z" fill="#4fb0dc"/>`,
      wind: (q, go) => (go ? [[8, 30], [30, 70], [0, 112]].map(([x, y], i) => { const s = ((q * 60 + i * 30) % 60) - 20; return `<path d="M${(x + s).toFixed(1)} ${y}h52q14 0 14-10t-10-9" fill="none" stroke="#fff" stroke-width="4.500" stroke-linecap="round"/>`; }).join('') : ''),
      coal: (q, go) => `<path d="M10-20h18V${GROUND}H10z" fill="#a4553c"/>${go ? steam(19, -22, 30, -50, q * 0.6, 10, '#6f788b') : ''}${boiler('#5d6a84', '')}<path d="M34 162h80v38H34z" fill="${COL.ink}"/>${go ? flame(56, 194, q, 0.75) + flame(76, 194, q + 1, 0.85) + flame(96, 194, q + 2, 0.75) : ''}<path d="M42 200l6-8 9 2 6-6 10 5 8-5 9 6 8-3 8 9z" fill="#111827" stroke="#5d6a84" stroke-width="1.500"/>`,
      atom: (q, go) => `<path d="M18 ${GROUND}V96q0-46 56-46t56 46v${GROUND - 96}z" fill="#dfe5ef" stroke="#8b97ad" stroke-width="4"/>${boiler('#8b97ad', [56, 74, 92].map((x) => `${go ? `<path d="M${x - 7} 114h14v38h-14z" fill="#b8f26a" opacity=".6"/>` : ''}<path d="M${x - 3} 116h6v34h-6z" fill="${go ? '#6bbf1f' : '#3b4870'}"/>`).join(''))}<path d="M34 162h80v38H34z" fill="#8b97ad"/>`,
    };
    POWER.plants = {
      sizes: Object.keys(SOURCES), length: () => 4.5, cell: (s, w) => w.result[s],
      draw({ size, q }) {
        const s = size || 'water', go = !!size && q > 0, a = go ? (s === 'water' ? -2.2 : 2.2) * Math.min(q, 4.5) : 0, hot = s === 'coal' || s === 'atom';
        return `${outside(true)}${earth()}${s === 'wind' ? `<path d="M${X - 4} ${Y - 30}h8l4 ${GROUND - Y + 30}h-16z" fill="#fff"/>` : ''}${SOURCES[s](q, go)}${s === 'wind' ? '' : `<path d="M${X - 5} ${Y}h10V${GROUND}h-10z" fill="#5d6a84"/>${paddles(X, Y, 36, a)}`}${go && hot ? steam(134, 68, 46, 12, q) : ''}${output(X, Y, a, go ? q * 40 : null)}${s === 'wind' ? blades(X, Y, 76, a) : ''}`;
      },
    };
  }
  {
    const tower = (x, w, h) => `<path d="M${x - w} ${GROUND}Q${x - w * 0.5} ${GROUND - h * 0.6} ${x - w * 0.66} ${GROUND - h}H${x + w * 0.66}Q${x + w * 0.5} ${GROUND - h * 0.6} ${x + w} ${GROUND}z" fill="#dfe5ef"/><path d="M${x} ${GROUND}Q${x + w * 0.1} ${GROUND - h * 0.6} ${x + w * 0.2} ${GROUND - h}H${x + w * 0.66}Q${x + w * 0.5} ${GROUND - h * 0.6} ${x + w} ${GROUND}z" fill="#c3ccdb"/>${steam(x, GROUND - h - 6, 40, -40, 0.4, 14)}`;
    const PICS = {
      mill: () => `${outside()}${earth()}<path d="M200 60h130v140H200z" fill="#e9bd83"/><path d="M186 62l79-62 79 62z" fill="#a92c1b"/><path d="M280 140h30v60h-30z" fill="#8d5328"/><path d="M226 84h30v30h-30z" fill="#cfeaf5"/><path d="M-900 60H128q10 0 10 14l4 110h-18l-6-108H-900z" fill="#4fb0dc"/><path d="M-900 186H196v14H-900z" fill="#4fb0dc"/>${paddles(168, 128, 48, 0.2, '#8d5328')}`,
      park: () => `${outside(true)}<path d="M-900 160H1300V1500H-900z" fill="#2f86b5"/><path d="M-900 160H1300v5H-900z" fill="#8fd0ea"/>${[[80, 40, 0.2, 52], [210, 10, 0.9, 66], [330, 50, 1.5, 48]].map(([x, y, a, r]) => `<path d="M${x - 3} ${y}h6l3 ${176 - y}h-12z" fill="#fff"/>${blades(x, y, r, a)}`).join('')}`,
      coalplant: () => `${outside(true)}${earth()}<path d="M150 90h130v110H150z" fill="#8b94a6"/><path d="M162 104h22v18h-22zM196 104h22v18h-22zM230 104h22v18h-22z" fill="#ffd45e"/><path d="M290-10h22V${GROUND}h-22z" fill="#a4553c"/><path d="M290 8h22v12h-22z" fill="#fff"/>${steam(301, -14, 50, -46, 0.4, 13, '#6f788b')}<path d="M20 ${GROUND}l24-34 16 6 18-22 22 14 14-4 26 40z" fill="#111827"/>`,
      pinwheel: () => `${outside()}${earth()}${line([[200, 70], [200, GROUND + 20]], COL.woodDark, 7)}${[0, 1, 2, 3].map((i) => `<path transform="translate(200 70) rotate(${20 + i * 90})" d="M0 0L52-34Q62 6 0 0z" fill="${['#d43f2a', '#ffc93c', '#1f62b5', '#2f8a5b'][i]}"/>`).join('')}${axle(200, 70, 6)}<path d="M40 60h60q16 0 16-12t-12-10M30 84h96" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/>`,
      atomplant: () => `${outside(true)}${earth()}${tower(300, 60, 170)}<path d="M80 ${GROUND}V110q0-46 50-46t50 46v90z" fill="#fff" stroke="#8b97ad" stroke-width="3"/><path d="M180 140h54v60h-54z" fill="#8b94a6"/>`,
      dam: () => `${outside()}<path d="M-900 60H170v140H-900z" fill="#2f86b5"/><path d="M-900 60H170v5H-900z" fill="#8fd0ea"/>${earth()}<path d="M150 44h40l46 156H150z" fill="#c3ccdb"/><path d="M176 44h14l46 156h-26z" fill="#8b94a6"/><path d="M212 150h22q34 6 38 50h-44z" fill="#4fb0dc"/><path d="M228 194H1300v12H228z" fill="#4fb0dc"/><path d="M270 130h70v64h-70z" fill="#e9bd83"/><path d="M262 132l43-26 43 26z" fill="#a92c1b"/>`,
    };
    POWER.turns = { items: { mill: 'water', park: 'wind', coalplant: 'steam', pinwheel: 'wind', atomplant: 'steam', dam: 'water' }, kinds: ['water', 'wind', 'steam'], draw: (k) => PICS[k]() };
  }
  POWER.journey = {
    T: 7,
    draw(q) {
      const run = Math.min(q, 6.6), a = -2.4 * run, on = q > 0 && q < 6.6, X = 262, Y = 150, f = run / 6.6, W = { x: 58, y: 146, r: 10, s: 1 }, G = { x: 124, y: 146, r: 10, s: 1 };
      return `${outside(true)}${earth()}<path d="M-900 74H22q12 0 14 16v98H18V94H-900z" fill="#4fb0dc"/><path d="M-900 188H94v12H-900z" fill="#4fb0dc"/>${on ? `<path d="M27 ${(100 + ((q * 80) % 40)).toFixed(1)}v18" stroke="#fff" stroke-width="3" stroke-linecap="round"/>` : ''}${paddles(58, 146, 32, a, '#8d5328')}${BELT.band([W, G], a * 10)}${maker(124, 146, a, 22)}
        <path d="M184 40h6V${GROUND}h-6z" fill="${COL.woodDark}"/><path d="M168 48h38v5h-38z" fill="${COL.woodDark}"/>${wire('M118 126V92Q150 60 176 44Q214 66 236 126', on ? q * 40 : null)}${wire('M132 126V104Q160 70 198 46Q228 66 250 126', on ? -q * 40 : null)}<path d="M${X - 34} ${Y - 26}h52v${GROUND - Y + 19}h-52z" fill="#2f7f86"/><path d="M${X - 38} ${GROUND - 7}h60v7h-60z" fill="${COL.ink}"/>${COG.hoist(X, Y, 63 * f, -f * TAU)}`;
    },
  };
  POWER.notes = () => POWER.plants.draw({ size: 'wind', q: 2 });
  /** Parts that the toy car uses too. */
  MOTOR.kit = { wire, lamp, cell };
}
