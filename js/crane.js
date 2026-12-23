// Station thirteen: the tower crane. One drawing serves the parts, the movements, the balance and the
// building site. The arm lies h above and r beside the tower; when it swings round, r is seen from the side.
const CRANE = {};
{
  const { polar } = COG, YELLOW = '#ffc93c', SHADE = '#c98f12', STEEL = '#8b97ad', LIGHT = '#c3ccdb', STONE = '#aab3c4', ROPE_COL = '#4a3a30';
  const deg = (a) => ((a * 360) / TAU).toFixed(1), smooth = (k) => k * k * (3 - 2 * k), ink = `stroke="${COL.ink}" stroke-width="2" stroke-linejoin="round"`;
  const lines = (d, col, w) => `<path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;

  // ================================================================ what hangs on the hook
  /** Loads that hang from (0, 0), and how far down they reach. */
  const LOADS = {
    beam: [34, `${lines('M0 0L-34 22M0 0L34 22', ROPE_COL, 2.4)}<path d="M-52 22H52v12H-52z" fill="${COL.wood}" stroke="${COL.woodDark}" stroke-width="2.500"/><path d="M-52 28H52" stroke="${COL.woodDark}" stroke-width="1.500"/>`],
    stone: [48, `${lines('M0 0L-20 14M0 0L20 14', ROPE_COL, 2.4)}<path d="M-26 14H26V48H-26z" fill="${STONE}" ${ink}/><path d="M-26 25H26M-6 14v11M12 25v12M-26 37H26M-12 37v11" stroke="#7d879b" stroke-width="2"/>`],
    heavy: [62, `${lines('M0 0L-30 14M0 0L30 14', ROPE_COL, 2.4)}<path d="M-36 14H36V62H-36z" fill="${STONE}" ${ink}/><path d="M-36 30H36M-36 46H36M-10 14v16M14 30v16M-18 46v16M20 14v16" stroke="#7d879b" stroke-width="2"/>`],
    roof: [58, `${lines('M0 0L-24 24M0 0L24 24', ROPE_COL, 2.4)}<path d="M0 14L58 58H-58z" fill="#d43f2a" ${ink}/><path d="M-20 30H20M-38 44H38" stroke="#a92c1b" stroke-width="2.500"/>`],
  };
  /** Rope, hook and load below the point (x, y). len: from there to the hook. */
  const hang = (x, y, len, load) => `${lines(`M${(x - 5).toFixed(1)} ${y.toFixed(1)}V${(y + len).toFixed(1)}M${(x + 5).toFixed(1)} ${y.toFixed(1)}V${(y + len).toFixed(1)}`, ROPE_COL, 2)}<g transform="translate(${x.toFixed(1)} ${(y + len).toFixed(1)})"><path d="M-9-7H9V5L4 9H-4L-9 5z" fill="#d43f2a" ${ink}/>${lines('M0 9v4a5 5 0 1 1-5 5', COL.ink, 3)}${load ? `<g transform="translate(0 20)">${LOADS[load][1]}</g>` : ''}</g>`;
  /** The length of rope with which the load just stands on the floor below y. */
  const down = (y, load, floor = GROUND) => floor - y - 20 - LOADS[load][0];

  // ================================================================ the crane
  const M = 130, TOP = -4, ARM = 236, BACK = 74;
  /** o: x of the tower, height of the arm, turn th (0: to the right), r of the trolley, weights at the back. */
  const tower = ({ x = M, top = TOP, arm = ARM, back = BACK, th = 0, r = 150, weights = 3, foot = 34, see, driver = true } = {}) => {
    const c = Math.cos(th), s = Math.sin(th) * 0.2, at = (d, h = 0) => [x + d * c, top - h + d * s], on = (k, v) => (see && !see.includes(k) ? `<g opacity=".25">${v}</g>` : v);
    const lattice = (from, to, n, h) => { const low = [], step = (to - from) / n; let z = `M${p2(at(from))}`; for (let i = 0; i < n; i++) z += `L${p2(at(from + (i + 0.5) * step, h))}L${p2(at(from + (i + 1) * step))}`; low.push(at(from), at(to)); return `${lines(z, SHADE, 2)}${line(low, YELLOW, 4.5)}${line([at(from + step / 2, h), at(to - step / 2, h)], YELLOW, 3.5)}`; };
    const steps = Math.round((GROUND - 12 - top) / 18), h = (GROUND - 12 - top) / steps, mast = Array.from({ length: steps }, (_, i) => { const y = top + i * h; return `M${x - 9} ${y.toFixed(1)}L${x + 9} ${(y + h).toFixed(1)}M${x + 9} ${y.toFixed(1)}L${x - 9} ${(y + h).toFixed(1)}`; }).join('');
    const peak = [x, top - 44], block = (i) => { const [bx, by] = at(-back + 9 + i * 15); return `<path d="M${(bx - 7).toFixed(1)} ${(by - 4).toFixed(1)}h14v30h-14z" fill="${STEEL}" ${ink}/>`; }, t = at(r), cab = at(20 + 3 * Math.abs(c));
    const trolley = `<path d="M${(t[0] - 13).toFixed(1)} ${(t[1] - 2).toFixed(1)}h26v8h-26z" fill="#d43f2a" ${ink}/><circle cx="${(t[0] - 7).toFixed(1)}" cy="${(t[1] - 3).toFixed(1)}" r="3.500" fill="${COL.ink}"/><circle cx="${(t[0] + 7).toFixed(1)}" cy="${(t[1] - 3).toFixed(1)}" r="3.500" fill="${COL.ink}"/>`;
    const back2 = `${on('arm', lattice(-back, -8, 4, 9))}${on('weight', Array.from({ length: weights }, (_, i) => block(i)).join(''))}`, front = `${on('arm', lattice(8, arm, Math.round(arm / 20), 13))}`;
    const cabin = `<path d="M${(cab[0] - 11).toFixed(1)} ${(cab[1] + 4).toFixed(1)}h22v26h-22z" fill="#fff" ${ink}/><path d="M${(cab[0] - 7).toFixed(1)} ${(cab[1] + 8).toFixed(1)}h14v12h-14z" fill="#9fd8ee"/>${driver ? `<circle cx="${cab[0].toFixed(1)}" cy="${(cab[1] + 16).toFixed(1)}" r="4" fill="${COL.skin}"/><path d="M${(cab[0] - 5).toFixed(1)} ${(cab[1] + 14.5).toFixed(1)}a5 5 0 0 1 10 0z" fill="${COL.long}"/>` : ''}`;
    const body = on('mast', `${lines(mast, SHADE, 2)}${line([[x - 9, top], [x - 9, GROUND - 10]], YELLOW, 4.5)}${line([[x + 9, top], [x + 9, GROUND - 10]], YELLOW, 4.5)}<path d="M${x - foot} ${GROUND - 12}h${2 * foot}v12h${-2 * foot}z" fill="${STONE}" ${ink}/>`);
    const ties = on('arm', `${line([peak, at(arm * 0.62, 13)], STEEL, 2)}${line([peak, at(-back + 14, 5)], STEEL, 2)}${line([[x - 7, top], peak, [x + 7, top]], YELLOW, 4)}<path d="M${x - 13} ${top - 3}h26v7h-26z" fill="${COL.ink}"/>`);
    // Swung to the front the arm lies before the tower, swung to the back behind it
    return `${s > 0 ? back2 : front}${body}${ties}${on('arm', cabin)}${s > 0 ? front : back2}${on('trolley', trolley)}`;
  };
  const point = (r, th = 0, x = M, top = TOP) => [x + r * Math.cos(th), top + 6 + r * Math.sin(th) * 0.2];
  const site = () => `${outside(true)}${earth()}`;
  const tag = (x, y, s, col = COL.ink) => { const b = s.length * 7.4 + 16; return `<rect x="${x - b / 2}" y="${y - 14}" width="${b}" height="21" rx="10.500" fill="#fff" stroke="${col}" stroke-width="2"/>${word(x, y + 1.5, s).replace('<text', `<text style="font-size:14px" fill="${COL.ink}"`)}`; };

  {
    const STEPS = [['mast', 130, 150, 'mast'], ['arm', 337, 18, 'arm'], ['trolley', 262, 24, 'trolley'], ['hook', 292, 92, 'hook'], ['weight', 68, 44, 'weight']], LONG = 2.2;
    CRANE.peek = {
      T: 13,
      draw(q, w) {
        const i = Math.min(5, Math.floor(q / LONG)), see = i < 5 ? STEPS.slice(0, i + 1).map((s) => s[0]) : null, [x, y] = point(120), lift = i > 4 ? 40 * smooth(clamp((q - 11) / 1.8)) : 0, rope = hang(x, y, down(y, 'stone') - lift, 'stone');
        return `${site()}${tower({ r: 120, see })}${see && !see.includes('hook') ? `<g opacity=".25">${rope}</g>` : rope}${STEPS.slice(0, i + 1).map(([, a, b, k], n) => tag(a, b, `${n + 1} ${w[k]}`)).join('')}`;
      },
    };
  }
  {
    CRANE.moves = {
      sizes: ['up', 'along', 'round'], length: () => 5, cell: (s, w) => w.result[s],
      /** Trolley, length of the rope and turn after q seconds: there and back again. */
      at(size, q) { const k = size ? 0.5 - 0.5 * Math.cos((TAU * Math.min(q, 5)) / 5) : 0; return { r: size === 'along' ? 150 - 88 * k : 150, len: size === 'up' ? 104 - 72 * k : 84, th: size === 'round' ? 2.6 * k : 0 }; },
      draw({ size, q }) {
        const { r, len, th } = this.at(size, q), [x, y] = point(r, th), first = q < 2.5, live = size && q > 0.1 && q < 4.9, sign = first ? 1 : -1, body = tower({ r, th }), rope = hang(x, y, len, 'beam');
        const show = !live ? '' : size === 'up' ? arrow(x + 72, y + len + (first ? 30 : -20), (-sign * TAU) / 4, 0.4, COL.short) : size === 'along' ? arrow(x + sign * 22, y + len + 78, first ? Math.PI : 0, 0.4, COL.short) : `<g transform="translate(${M} ${TOP - 62}) scale(1 .4)">${COG.round(0, 0, 40, sign, 6)}</g>`;
        return `${site()}${body}${rope}${show}`;
      },
    };
  }

  // ================================================================ where the strength comes from
  {
    const A = [92, 128, 8], B = [92 + 36 * 1.9, 128, 28], STEPS = [[60, 172, 'engine'], [212, 176, 'gears'], [168, 58, 'drum'], [300, 48, 'rope']], LONG = 2.1;
    CRANE.hoisting = {
      T: 12, RATIO: B[2] / A[2],
      draw(q, w) {
        const i = Math.min(3, Math.floor(q / LONG)), a = 2.1 * q, b = COG.next(a, A[2], 0, B[2]), turn = (a * A[2]) / B[2], up = 10 * turn;
        return `${COG.wall()}<path d="M36 ${A[1] - 26}h34q8 0 8 8v36q0 8-8 8H36q-8 0-8-8v-36q0-8 8-8z" fill="#2f7f86" ${ink}/><path d="M40 ${A[1] - 14}h26M40 ${A[1] - 5}h26M40 ${A[1] + 4}h26M40 ${A[1] + 13}h26" stroke="#8fd0c8" stroke-width="3" stroke-linecap="round"/><path d="M34 ${A[1] + 26}l-8 46h52l-8-46z" fill="${COL.ink}"/>${line([[78, A[1]], [A[0], A[1]]], STEEL, 8)}<path d="M${B[0] - 10} ${B[1]}h20l10 72h-40z" fill="${COL.ink}"/>
          ${COG.gear(...B, B[2] * 1.9, b, COG.CCW, { mark: true })}${COG.gear(...A, A[2] * 1.9, a, COG.CW)}${COG.hoist(B[0], B[1], up, -turn, 16)}${COG.round(B[0], B[1], 36, -1, 3.5)}${STEPS.slice(0, i + 1).map(([x, y, k], n) => tag(x, y, `${n + 1} ${w[k]}`)).join('')}`;
      },
    };
  }
  {
    const N = { one: 1, two: 2, four: 4 }, W = 28, R = W / 2, X = 236, Y = -14, RISE = 104;
    CRANE.strands = {
      sizes: Object.keys(N), N, force: { one: 1, two: 1 / 2, four: 1 / 4 }, length: () => 4, cell: (s, w) => w.result[s],
      /** The drum always winds up the same rope. Every piece that carries gets its share of it. */
      rise: (s, q) => (RISE * clamp(q / 3.6)) / N[s],
      draw({ size, q, w }) {
        const n = N[size || 'one'], up = size ? this.rise(size, q) : 0, wound = size ? RISE * clamp(q / 3.6) : 0, x0 = X - ((n - 1) * W) / 2, low = 128 - up, X1 = (i) => x0 + i * W, D = [66, Y + 6], pulley = (x, y) => `<circle cx="${x}" cy="${y.toFixed(1)}" r="${R - 1}" fill="${YELLOW}" ${ink}/>${COG.axle(x, y, 3.5)}`;
        const rope = Array.from({ length: n }, (_, i) => `M${X1(i)} ${Y}V${(n > 1 ? low : low + 4).toFixed(1)}`).join('') + `M${D[0]} ${D[1] - 20}L${x0 - R} ${Y - R}`, tops = [x0 - R, ...Array.from({ length: Math.max(0, n / 2 - 1) }, (_, i) => X1(2 * i + 1) + R)], lows = n > 1 ? Array.from({ length: n / 2 }, (_, i) => X1(2 * i) + R) : [];
        const half = Math.max(22, (n * W) / 2 + 2);
        return `${COG.wall()}<path d="M-900 -46H1300v14H-900z" fill="${YELLOW}" stroke="${SHADE}" stroke-width="2"/><path d="M${x0 - R - 5} -34h10V${Y}h-10z" fill="${STEEL}"/>${tops.slice(1).map((x) => `<path d="M${x - 5} -34h10V${Y}h-10z" fill="${STEEL}"/>`).join('')}${n > 1 ? `<path d="M${X1(n - 1) - 6} -34h12V${Y}h-12z" fill="${STEEL}"/>` : ''}<path d="M${D[0] - 32} -34h64v18h-64z" fill="${STEEL}"/>
          ${lines(rope, ROPE_COL, 4)}${tops.map((x) => pulley(x, Y)).join('')}${lows.map((x) => pulley(x, low)).join('')}<circle cx="${D[0]}" cy="${D[1]}" r="20" fill="${COL.wood}" stroke="${COL.woodDark}" stroke-width="4"/>${line([D, polar(...D, 16, -wound / 20)], COL.woodDark, 4)}${COG.axle(...D)}
          <path d="M${X - half} ${(low + (n > 1 ? 2 : 4)).toFixed(1)}h${2 * half}v10h${-2 * half}z" fill="#d43f2a" ${ink}/><g transform="translate(${X} ${(low + 12).toFixed(1)})"><path d="M-40 0H40V44H-40z" fill="${STONE}" ${ink}/><path d="M-40 15H40M-40 30H40M-12 0v15M16 15v15M-18 30v14" stroke="#7d879b" stroke-width="2"/></g>
          <g transform="translate(0 104)">${word(14, 0, w.engine2, 'dark', 'start')}<rect x="14" y="8" width="120" height="18" rx="6" fill="#fff" opacity=".7"/><rect x="14" y="8" width="${size ? 120 * this.force[size] : 0}" height="18" rx="6" fill="${COL.short}"/></g>`;
      },
    };
  }

  // ================================================================ why it does not fall over
  {
    const FAR = 190, OWN = 1, PIVOT = [M + 34, GROUND];
    /** Does the toy crane stay up? A load counts more, the further out it hangs (r 0..1). */
    CRANE.stays = (weights, load, r) => weights + OWN >= load * r;
    const toy = ({ weights, load, r, kind, q, live }) => {
      const ok = CRANE.stays(weights, load, r), k = live ? smooth(clamp((q - 0.4) / 2.6)) : 0, lack = clamp((load * r - weights - OWN) / 2, 0.5, 1), a = ok ? 0 : 0.17 * lack * k, d = FAR * r, [x, y] = point(d), c = Math.cos(a), s = Math.sin(a);
      const X = PIVOT[0] + (x - PIVOT[0]) * c - (y - PIVOT[1]) * s, Y = PIVOT[1] + (x - PIVOT[0]) * s + (y - PIVOT[1]) * c, len = down(Y, kind) - (ok ? 62 * k : 0);
      return `${COG.wall()}<g transform="rotate(${deg(a)} ${PIVOT.join(' ')})">${tower({ r: d, weights, driver: false })}</g>${hang(X, Y, len, kind)}${a > 0.05 ? COG.bang(M - 50, 178) : ''}`;
    };
    const WEIGHTS = { none: 0, little: 1, enough: 2 }, OUT = { near: 1 / 3, middle: 2 / 3, far: 1 };
    CRANE.counter = { sizes: Object.keys(WEIGHTS), WEIGHTS, LOAD: 3, length: () => 3.4, cell: (s, w) => w.result[s], draw({ size, q }) { return toy({ weights: size ? WEIGHTS[size] : 2, load: this.LOAD, r: 1, kind: 'stone', q, live: size }); } };
    CRANE.farout = { sizes: Object.keys(OUT), OUT, LOAD: 4.5, force: OUT, length: () => 3.4, cell: (s, w) => w.result[s], draw({ size, q }) { return toy({ weights: 2, load: this.LOAD, r: OUT[size || 'near'], kind: 'heavy', q, live: size }); } };
  }

  // ================================================================ on the building site
  {
    const X = 200, UP = -10, NEAR = 92, WIDE = 138, HOUSE = 338, WALL = 66, LOW = 28;
    const START = { r: NEAR, len: down(point(NEAR, Math.PI, X, UP)[1], 'roof'), th: Math.PI };
    const STEPS = [['lift', 'updown', { len: LOW }], ['swing', 'round2', { th: 0 }], ['out', 'inout', { r: WIDE }], ['lower', 'updown', { len: down(UP + 6, 'roof', GROUND - WALL) }]];
    CRANE.mission = {
      T: 2.6, STEPS, items: Object.fromEntries(STEPS.map(([k, v]) => [k, v])), kinds: ['updown', 'round2', 'inout'], HOUSE, X,
      /** Where everything is while step k runs, f 0..1. */
      at(k, f) { let s = { ...START }; for (const [id, , to] of STEPS) { const [key, v] = Object.entries(to)[0]; if (id === k) return { ...s, [key]: mix(s[key], v, f) }; s = { ...s, ...to }; } },
      draw(k, pick, q = 0) {
        const { r, len, th } = this.at(k, pick === this.items[k] ? smooth(clamp(q / 2.4)) : 0), [x, y] = point(r, th, X, UP);
        const house = `<path d="M${HOUSE - 46} ${GROUND - WALL}h92V${GROUND}h-92z" fill="#f4e3c0" ${ink}/><path d="M${HOUSE - 32} ${GROUND - 48}h22v20h-22z" fill="#9fd8ee" ${ink}/><path d="M${HOUSE + 8} ${GROUND - 48}h22v48h-22z" fill="${COL.woodDark}" ${ink}/>`;
        return `${site()}${house}${tower({ x: X, top: UP, arm: 178, back: 64, r, th, foot: 28 })}${hang(x, y, len, 'roof')}`;
      },
    };
  }
  {
    const wheelAt = (x, r = 13) => `<circle cx="${x}" cy="${GROUND - r}" r="${r}" fill="${COL.ink}"/><circle cx="${x}" cy="${GROUND - r}" r="${r * 0.42}" fill="${LIGHT}"/>`, box = (x, y, col, w = 62, h = 26) => `<path d="M${x} ${y}h${w}v${h}h${-w}z" fill="${col}" ${ink}/>${Array.from({ length: Math.floor(w / 9) - 1 }, (_, i) => `<path d="M${x + 9 * (i + 1)} ${y + 4}v${h - 8}" stroke="${COL.ink}" stroke-width="1" opacity=".5"/>`).join('')}`;
    /** A crane on a lorry. (x, y): where its hook hangs. */
    const truck = (x, y) => { const root = [70, 152], tip = [x, y - 46], mid = [mix(root[0], tip[0], 0.55), mix(root[1], tip[1], 0.55)]; return `${line([root, tip], SHADE, 9)}${line([root, mid], YELLOW, 15)}${line([[96, 160], [mix(root[0], tip[0], 0.36), mix(root[1], tip[1], 0.36) + 5]], STEEL, 7)}<path d="M14 158H140v22H14z" fill="${YELLOW}" ${ink}/><path d="M112 126h22l16 26v28h-38z" fill="${YELLOW}" ${ink}/><path d="M120 132h12l11 19h-23z" fill="#9fd8ee" ${ink}/><path d="M46 138h44v22H46z" fill="${SHADE}" ${ink}/>${[34, 62, 128].map((c) => wheelAt(c)).join('')}<path d="M4 178h10v18h8v4H-4v-4h8z" fill="${STEEL}" ${ink}/>${hang(...tip, 40)}`; };
    /** A gate on rails that lifts containers. */
    const gate = (x, y) => `${[28, 366].map((c) => `<path d="M${c - 14} ${GROUND - 8}L${c - 5} -22h10L${c + 14} ${GROUND - 8}z" fill="#2b6cb8" ${ink}/><path d="M${c - 8} 70h16" stroke="${COL.ink}" stroke-width="2"/>${[c - 11, c + 11].map((e) => wheelAt(e, 7)).join('')}`).join('')}<path d="M4-34H392v14H4z" fill="#2b6cb8" ${ink}/><path d="M${x - 16}-22h32v10h-32z" fill="#d43f2a" ${ink}/>${lines(`M${x - 12}-12V${y - 5}M${x + 12}-12V${y - 5}`, ROPE_COL, 2.4)}<path d="M${x - 32} ${y - 6}h64v6h-64z" fill="${YELLOW}" ${ink}/>`;
    const water = (from, to) => `<path d="M${from} 172H${to}V1500H${from}z" fill="#3d8fc0"/><path d="M${from} 172${Array.from({ length: Math.ceil((to - from) / 40) }, () => 'q10-7 20 0t20 0').join('')}V182H${from}z" fill="#6fb9dc"/>`;
    const floors = (x, n, w) => `${Array.from({ length: n }, (_, i) => { const y = GROUND - (i + 1) * 30; return `<path d="M${x} ${y}h${w}v30h${-w}z" fill="${i === n - 1 ? '#e6d2a6' : '#f4e3c0'}" ${ink}/>${Array.from({ length: Math.floor(w / 24) }, (_, j) => `<path d="M${x + 7 + j * 24} ${y + 8}h12v14h-12z" fill="${i === n - 1 ? STONE : '#9fd8ee'}"/>`).join('')}`; }).join('')}`;
    const container = (x, y) => box(x - 31, y, '#e8735f'), show = (pick, kind, s) => (pick === kind ? s : '');
    const PICS = {
      highrise: (p) => `${site()}${show(p, 'towercrane', tower({ x: 90, r: 150, arm: 214, back: 60 }) + hang(...point(150, 0, 90), 14, null))}${floors(188, 5, 124)}`,
      tree: (p) => `${site()}<path d="M-900 ${GROUND}H1300v12H-900z" fill="#5d6a84"/><path d="M190 186H330v12H190z" fill="#7b4c2c"/><circle cx="330" cy="172" r="26" fill="#2f8a5b"/><circle cx="356" cy="180" r="20" fill="#58b074"/><path d="M190 184l-12-6M192 198l-14 0" stroke="#7b4c2c" stroke-width="5" stroke-linecap="round"/>${show(p, 'truckcrane', truck(262, 142) + lines('M262 160L226 188M262 160L300 188', ROPE_COL, 2.4))}`,
      ship: (p) => `${site()}${water(96, 332)}<path d="M112 152H316L296 190H130z" fill="#22304a"/>${box(130, 126, '#46a3a8', 54)}${box(188, 126, YELLOW, 54)}${box(246, 126, '#58b074', 54)}${box(160, 100, '#1f62b5', 54)}${p === 'portcrane' ? gate(245, 62) + container(245, 62) : box(218, 100, '#e8735f', 54)}`,
      boat: (p) => { const lift = p === 'truckcrane' ? 34 : 0; return `${site()}${water(180, 1300)}${show(p, 'truckcrane', truck(290, 90))}<g transform="translate(290 ${172 - lift})"><path d="M-58-12H62L44 14H-42z" fill="#d43f2a" ${ink}/><path d="M-20-12v-20h38l10 20z" fill="#fff" ${ink}/><path d="M-12-28h12v10h-12zM4-28h10l5 10H4z" fill="#9fd8ee"/>${lift ? lines('M0-36L-46-12M0-36L50-12', ROPE_COL, 2.4) : ''}</g>`; },
      houses: (p) => `${site()}${show(p, 'towercrane', tower({ x: 200, r: 118, arm: 178, back: 64, foot: 26 }) + hang(...point(118, 0, 200), 40, 'beam'))}${floors(20, 3, 100)}${floors(276, 2, 100)}`,
      train: (p) => `${site()}<path d="M-900 ${GROUND - 3}H1300v6H-900z" fill="#8b94a6"/>${[60, 166, 272].map((x, i) => `<path d="M${x} 176h96v10h-96z" fill="${COL.ink}"/>${wheelAt(x + 18, 8)}${wheelAt(x + 78, 8)}${i === 1 && p === 'portcrane' ? '' : box(x + 14, 148, ['#46a3a8', '#e8735f', '#58b074'][i], 68, 28)}`).join('')}${show(p, 'portcrane', gate(214, 74) + box(180, 74, '#e8735f', 68, 28))}`,
    };
    CRANE.which = { items: { highrise: 'towercrane', tree: 'truckcrane', ship: 'portcrane', boat: 'truckcrane', houses: 'towercrane', train: 'portcrane' }, kinds: ['towercrane', 'truckcrane', 'portcrane'], draw(k, pick) { return PICS[k](pick === this.items[k] ? pick : null); } };
  }
  /** The crane to build at home: a carton, a ruler, a pencil as a crank and a thread. */
  CRANE.notes = () => `${COG.wall()}<path d="M70 92h84V${GROUND}H70z" fill="${COL.wood}" stroke="${COL.woodDark}" stroke-width="3"/><path d="M112 92v22" stroke="${COL.woodDark}" stroke-width="3"/><path d="M84 176h20v12h-20z" fill="#fff" opacity=".5"/>${[0, 1, 2].map((i) => `<ellipse cx="62" cy="${70 - i * 7}" rx="17" ry="5" fill="${i % 2 ? '#e0a52c' : YELLOW}" ${ink}/>`).join('')}<path d="M36 78H300v11H36z" fill="${YELLOW}" ${ink}/>${Array.from({ length: 25 }, (_, i) => `<path d="M${46 + i * 10} 78v${i % 5 ? 4 : 7}" stroke="${COL.ink}" stroke-width="1.200"/>`).join('')}${lines('M112 140L170 96L292 74V146', ROPE_COL, 2.4)}<path d="M84 140H176" stroke="#2f8a5b" stroke-width="8"/><path d="M84 140h-9" stroke="${COL.wood}" stroke-width="7"/><circle cx="118" cy="140" r="8" fill="${ROPE_COL}"/>${lines('M176 140v16h14', COL.ink, 4)}<g transform="translate(292 146)">${lines('M0 0v14a7 7 0 0 1-14 0V6', '#5d6a84', 3)}<path d="M-26 22h38v24h-38z" fill="#46a3a8" ${ink}/><path d="M-26 34h38M-14 22v24M0 22v24" stroke="${COL.ink}" stroke-width="1.500"/></g>${person(238, GROUND, 'long', { s: 1.35, dir: -1, hands: [[28, -34], [34, -34]] })}`;
}
