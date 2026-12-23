// The third station: wheel and crank. Two different things are shown here. A wheel that rolls saves
// strength because nothing scrapes: there is no longer way to pay for it. A crank, a tap or any other
// wheel on an axle is a lever that goes round and round: less strength for a longer way of the hand.
const CRANK = {};
{
  const polar = (x, y, r, a) => [x + r * Math.cos(a), y + r * Math.sin(a)];
  const dot = ([x, y], r = 6) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="#ffc93c" stroke="${COL.ink}" stroke-width="3"/>`;
  const skin = ([x, y], r = 4.5) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${COL.skin}"/>`;
  const steps = (go, c) => (go ? [0, Math.PI].map((z) => [6 * Math.cos(c + z), -Math.max(0, 4 * Math.sin(c + z))]) : undefined);
  const wheel = (x, y, r, a, col = '#d43f2a') => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r - 2}" fill="#fff" fill-opacity=".45" stroke="${COL.ink}" stroke-width="4"/>${[0, 1, 2, 3].map((i) => line([polar(x, y, r - 4, a + (i * TAU) / 8), polar(x, y, 4 - r, a + (i * TAU) / 8)], col, 2)).join('')}<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="3.500" fill="${COL.ink}"/>`;
  const crate = (x, y, w = 38, h = 32) => `<g transform="translate(${p2([x, y])})"><path d="M${-w / 2} ${-h}h${w}V0h${-w}z" fill="#c98d4f"/><path d="M${w / 2 - 9} ${-h}h9V0h-9z" fill="#ad733a"/><path d="M${-w / 2} ${-h / 2 - 2}h${w}v4h${-w}z" fill="#8d5328"/></g>`;
  /** Rolling instead of scraping: the same way in the same time, with less strength. */
  const roll = (f) => ({ T: 4, rolls: true, way: { short: 1, long: 1 }, force: { short: 1, long: f } });
  const trade = (s, l) => ({ T: 5, way: { short: s / l, long: 1 }, force: { short: 1, long: s / l } });

  // ---------------------------------------------------------------- scraping or rolling
  {
    const d = roll(0.2), UP = 116;
    DAILY.cart = {
      ...d,
      draw(q, w) {
        const k = clamp(q / d.T), go = k > 0 && k < 1, x = 92 + 220 * k, c = q * 9;
        const dust = go ? [0, 1, 2].map((i) => { const f = (q * 2 + i / 3) % 1; return `<circle cx="${(x - 12 + i * 12 - 10 * f).toFixed(1)}" cy="${(UP - 2 - 7 * f).toFixed(1)}" r="${(2 + 3 * f).toFixed(1)}" fill="#8a7358" opacity="${(0.7 - 0.7 * f).toFixed(2)}"/>`; }).join('') : '';
        return `${outside(true)}<path d="M-900 ${UP}H1300v22H-900z" fill="#6d452e"/><path d="M-900 ${UP}H1300v4H-900z" fill="#a89479"/>${earth()}
          ${crate(x, UP)}${dust}${person(x - 40, UP, 'short', { lean: q > 0 ? 0.6 : 0, effort: q > 0 ? 1 : 0, phase: q, feet: steps(go, c), hands: q > 0 ? [[21, -20], [21, -14]] : null })}
          ${crate(x, GROUND - 14)}<path d="M${x - 23} ${GROUND - 14}h46v5h-46z" fill="#2f7f86"/>${wheel(x - 14, GROUND - 7, 7, (220 * k) / 7)}${wheel(x + 14, GROUND - 7, 7, (220 * k) / 7)}${person(x - 40, GROUND, 'long', { lean: q > 0 ? 0.2 : 0, feet: steps(go, c), hands: q > 0 ? [[21, -26], [21, -21]] : null })}
          ${go ? arrow(x + 26, UP - 18, 0, 1, COL.short, 0.85) + arrow(x + 26, GROUND - 30, 0, 0.2, COL.long, 0.85) : ''}${word(200, UP + 17, w.short, 'tag')}${word(200, 226, w.long, 'tag')}`;
      },
    };
  }

  // ---------------------------------------------------------------- a small and a big wheel meet a step
  {
    const H = 8, SIZE = { short: 14, long: 36 }, X = { short: 78, long: 262 };
    /** How hard the axle must be pulled forward to lift a wheel over the step. */
    const pull = (r) => Math.sqrt(2 * r * H - H * H) / (r - H), d = roll(pull(36) / pull(14));
    DAILY.step = {
      ...d, H, SIZE,
      draw(q, w) {
        const k = clamp(q / d.T), one = (who) => {
          const r = SIZE[who], edge = X[who], near = Math.sqrt(2 * r * H - H * H), from = edge - near - 34 + (who === 'long' ? 18 : 0), x = mix(from, edge + 34, k), y = x < edge - near ? GROUND - r : x < edge ? GROUND - H - Math.sqrt(r * r - (edge - x) ** 2) : GROUND - H - r, climb = q > 0 && x > edge - near - 1 && x < edge - 2, go = k > 0 && k < 1, me = x + r + 34, hand = [me - 14, GROUND - H - 24];
          return `${crate(x, y + 2, 34, 28)}${line([[x, y], hand], COL.woodDark, 4)}${wheel(x, y, r, (x - from) / r, COL[who])}${person(me, GROUND - H, who, { lean: go ? 0.25 : 0, effort: climb && who === 'short' ? 1 : 0, phase: q, feet: steps(go, q * 7), hands: [[-14, -24], [-12, -23]] })}${climb ? arrow(x + 6, y - (who === 'long' ? 50 : 44), 0, d.force[who], COL[who], 0.85) : ''}`;
        };
        return `${outside()}<path d="M${X.short} ${GROUND - H}H206V${GROUND}H${X.short}zM${X.long} ${GROUND - H}H1300V${GROUND}H${X.long}z" fill="#8b94a6"/><path d="M${X.short} ${GROUND - H}H206v3H${X.short}zM${X.long} ${GROUND - H}H1300v3H${X.long}z" fill="#c3ccdb"/>${earth()}${one('short')}${one('long')}${tags(w.short, 96, w.long, 300)}`;
      },
    };
  }

  // ---------------------------------------------------------------- a stiff tap: thin pin or wide wheel
  {
    const R = { short: 11, long: 38 }, d = trade(R.short, R.long), AT = { short: [92, 92], long: [270, 92] };
    const tap = (who, k, done, q) => {
      const [x, y] = AT[who], r = R[who], a = -0.9 + 1.9 * k, h = polar(x, y, r, a), from = [x + 86, Math.min(214, y + 96)], flow = done ? `<path d="M${x - 5} 146h10V178h-10z" fill="#4fb0dc"/><path d="M${x - 2} ${(146 + ((q * 60) % 24)).toFixed(1)}v8" stroke="#fff" stroke-width="2.500" stroke-linecap="round"/>` : '';
      return `<path d="M${x - 9} -900h18V${y}h-18z" fill="#8b97ad"/><path d="M${x - 9}-900h6V${y}h-6z" fill="#c3ccdb"/><path d="M${x - 18} ${y - 18}h36v36h-10v28h-16v-28h-10z" fill="#5d6a84"/>${flow}<path d="M${x - 22} 172h44l-5 28h-34z" fill="#2f7f86"/>${done ? `<path d="M${x - 21} 177h42l-1 6h-40z" fill="#4fb0dc"/>` : ''}
        ${who === 'long' ? `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#a92c1b" stroke-width="10"/><circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#d43f2a" stroke-width="6"/>${[0, 1, 2, 3].map((i) => line([[x, y], polar(x, y, r - 3, a + (i * TAU) / 4)], '#d43f2a', 5)).join('')}` : line([polar(x, y, -9, a), polar(x, y, 9, a)], '#d43f2a', 9)}${dot([x, y], 5)}
        ${line([from, [mix(from[0], h[0], 0.62), mix(from[1], h[1], 0.62)]], COL[who], 15)}${line([[mix(from[0], h[0], 0.62), mix(from[1], h[1], 0.62)], h], COL.skin, 11)}${skin(h, 9)}${k > 0 && k < 1 ? arrow(...polar(x, y, r + 26, a - 0.5), a + TAU / 4, d.force[who], COL[who], 0.75) : ''}`;
    };
    DAILY.tap = { ...d, draw: (q, w) => `<rect x="-900" y="-900" width="2200" height="1200" fill="#cfe9ea"/><path d="M-900 60H1300M-900 130H1300M20-900V200M160-900V200M340-900V200" stroke="#fff" stroke-width="3"/><path d="M-900 ${GROUND}H1300V1500H-900z" fill="#8a5636"/>${tap('short', clamp(q / (d.T * d.way.short)), q > d.T * d.way.short, q)}${tap('long', clamp(q / d.T), q > d.T, q)}${tags(w.short, 92, w.long, 280)}` };
  }

  // ---------------------------------------------------------------- the well
  const bucket = (x, y) => `<path d="M${x - 11} ${y.toFixed(1)}q11-20 22 0" fill="none" stroke="${COL.ink}" stroke-width="2"/><path d="M${x - 13} ${y.toFixed(1)}h26l-4 22h-18z" fill="#8b97ad"/><path d="M${x - 13} ${y.toFixed(1)}h9l1 22h-6z" fill="#c3ccdb"/><path d="M${x - 11} ${y.toFixed(1)}h22v3h-22z" fill="#4fb0dc"/>`;
  /** The shaft in the ground, and the ring of stones in front of the bucket. */
  const shaft = (x) => [`<path d="M${x - 20} ${GROUND - 26}h40V1500h-40z" fill="#3d2a20"/><path d="M${x - 20} 236h40V1500h-40z" fill="#2f86b5"/>`, `<path d="M${x - 28} ${GROUND - 26}h9V1500h-9zM${x + 19} ${GROUND - 26}h9V1500h-9z" fill="#8b94a6"/><path d="M${x - 28} ${GROUND - 26}h9v5h-9zM${x + 19} ${GROUND - 26}h9v5h-9z" fill="#c3ccdb"/>`];
  /** One child at a crank. C: axle, drum and arm: radius of both, turn: how far it is turned. */
  const winch = ({ C, drum, arm, turn, y, who = 'short', effort = 0, q = 0, busy, roof }) => {
    const a = TAU / 4 + turn, h = polar(...C, arm, a), rx = C[0] - drum, [hole, ring] = shaft(rx), mx = C[0] + 38, foot = GROUND - 16, S = 1.25;
    return `${hole}${line([[rx, C[1]], [rx, y - 9]], '#f3d9b0', 3)}${bucket(rx, y)}${ring}<path d="M${mx - 16} ${foot}h36v16h-36z" fill="#8d5328"/><path d="M${mx - 16} ${foot}h36v4h-36z" fill="#e9bd83"/>
      ${line([[C[0] + 26, GROUND], C], COL.woodDark, 7)}${roof ? `<path d="M${C[0] - 44} ${C[1] - roof - 10}h152v10h-152z" fill="#a92c1b"/><path d="M${C[0] - 44} ${C[1] - roof - 10}h152v4h-152z" fill="#d43f2a"/><path d="M${C[0] + 98} ${C[1] - roof}h7V${GROUND}h-7z" fill="${COL.woodDark}"/>` : ''}
      ${person(mx, foot, who, { dir: -1, s: S, lean: 0.12 + (busy || turn ? clamp((mx - h[0]) / 130) * 0.7 : 0), effort, phase: q, hands: [[(mx - h[0]) / S, (h[1] - foot) / S], [(mx - h[0]) / S, (h[1] - foot) / S]] })}
      <circle cx="${C[0]}" cy="${C[1]}" r="${drum}" fill="${COL.wood}" stroke="${COL.woodDark}" stroke-width="3"/>${line([C, h], COL.ink, 6)}${line([C, h], '#8b97ad', 3)}<circle cx="${h[0].toFixed(1)}" cy="${h[1].toFixed(1)}" r="5.500" fill="#d43f2a"/>${skin([h[0] + 1, h[1] + 1], 4)}${dot(C, 5)}`;
  };
  {
    const d = trade(1, 3), RISE = 60, DRUM = 11;
    DAILY.well = {
      ...d,
      draw(q, w) {
        const ks = clamp(q / (d.T * d.way.short)), kl = clamp(q / d.T), by = 224 - RISE * ks, [hole, ring] = shaft(66), go = ks > 0 && ks < 1, tug = go ? 6 * Math.sin(q * 6) : 0;
        return `${outside()}${earth()}${hole}${line([[66, by - 9], [66, 142]], '#f3d9b0', 3)}${bucket(66, by)}${ring}${person(96, GROUND, 'short', { dir: -1, s: 1.15, lean: q > 0 ? 0.35 : 0.2, effort: q > 0 ? 1 : 0, phase: q, hands: [[26, -50 + tug], [26, -43 - tug]] })}
          ${winch({ C: [262, 112], drum: DRUM, arm: 3 * DRUM, turn: (RISE * kl) / DRUM, y: 224 - RISE * kl, who: 'long', q, busy: kl > 0 && kl < 1 })}${go ? arrow(36, 134, -TAU / 4, 1, COL.short, 0.75) : ''}${kl > 0 && kl < 1 ? arrow(...polar(262, 112, 52, TAU / 4 + (RISE * kl) / DRUM), TAU / 2 + (RISE * kl) / DRUM, d.force.long, COL.long, 0.75) : ''}${word(144, 226, w.short, 'tag')}${word(338, 226, w.long, 'tag')}`;
      },
    };
  }

  // ---------------------------------------------------------------- the experiment: a short or a long crank
  {
    const C = [196, 116], U = 11, RISE = 66; // U: 10 cm in the picture
    CRANK.well = {
      force: SIM.bottles, way: (n) => 60 * n,
      /** space: free room above the axle, in steps of 10 cm */
      outcome: (n, { can = Infinity, space = Infinity } = {}) => (n > space ? 'fit' : SIM.bottles(n) > can ? 'heavy' : 'works'),
      length(n, o) { return { works: SIM.seconds(n), heavy: 2.4, fit: 2.4 }[this.outcome(n, o)]; },
      draw({ board: n, q, can, space, w, plain }) {
        const out = n && this.outcome(n, { can, space }), on = n && q > 0, all = RISE / U;
        // With a low roof the long crank stops where its end meets the roof
        const hit = space && n > space ? TAU / 4 + Math.asin(((space - 0.5) * U) / (n * U)) : 0;
        const turn = !on ? 0 : out === 'works' ? all * clamp(q / SIM.seconds(n)) : out === 'heavy' ? 0.35 * Math.sin(clamp(q / 2.4) * Math.PI) : hit * clamp(q / 1.6), busy = on && q < this.length(n, { can, space }) && !(out === 'fit' && q > 1.6);
        const scene = n ? winch({ C, drum: U, arm: n * U, turn, y: 226 - U * turn, q, busy, effort: busy ? (out === 'heavy' ? 1 : clamp(SIM.bottles(n) / 9)) : 0, roof: space && space * U }) : winch({ C, drum: U, arm: U, turn: 0, y: 226, roof: space && space * U });
        const circle = n ? `<circle cx="${C[0]}" cy="${C[1]}" r="${n * U}" fill="none" stroke="#fff" stroke-width="2.500" stroke-dasharray="2 6" stroke-linecap="round"/>` : '';
        const bang = out === 'fit' && q > 1.6 ? `<g transform="translate(${p2(polar(...C, n * U, TAU / 4 + hit))})" stroke="#ffc93c" stroke-width="4" stroke-linecap="round"><path d="M-9-3l-9-5M-9 4l-10 2M-5 10l-6 8"/></g>` : '';
        return `${outside(!plain)}${earth()}${circle}${scene}${bang}${busy && out !== 'fit' ? arrow(space ? 332 : 312, 88, TAU / 4, SIM.bottles(n) / 12, COL.short, 0.8) : ''}${plain ? '' : LIFT.meter({ need: n ? SIM.bottles(n) : 0, can, w, sec: on && out === 'works' ? Math.min(q, SIM.seconds(n)) : 0 })}`;
      },
    };
  }
  const gauge = (w, f) => `${word(14, 15, w.short, 'dark', 'start')}<rect x="14" y="22" width="150" height="18" rx="6" fill="#fff" opacity=".6"/><rect x="14" y="22" width="${(150 * f).toFixed(1)}" height="18" rx="6" fill="${COL.short}"/>`;

  // ---------------------------------------------------------------- the same crank, a thin or a thick drum
  {
    const C = [206, 112], ARM = 42, RISE = 60, DRUM = { thick: 32, middle: 16, thin: 8 };
    CRANK.drum = {
      sizes: ['thick', 'middle', 'thin'], DRUM,
      force: { thick: 1, middle: 1 / 2, thin: 1 / 4 }, way: { thick: 1, middle: 2, thin: 4 },
      length: (x) => 1.6 * (32 / DRUM[x]), cell: (x, words) => words.result[x],
      draw({ size, q, w }) {
        const r = DRUM[size] || 8, k = size ? clamp(q / this.length(size)) : 0, busy = k > 0 && k < 1;
        return `${outside(true)}${earth()}${winch({ C, drum: r, arm: ARM, turn: (RISE * k) / r, y: 226 - RISE * k, q, busy, effort: busy ? this.force[size] : 0 })}${busy ? arrow(326, 84, TAU / 4, this.force[size], COL.short, 0.8) : ''}${gauge(w, size ? this.force[size] : 0)}`;
      },
    };
  }

  // ---------------------------------------------------------------- the penny-farthing: one turn of the pedals
  {
    const R = { small: 10, middle: 20, big: 30 }, PEDAL = 9, X = 84;
    CRANK.far = {
      sizes: ['small', 'middle', 'big'], R,
      force: { small: 1 / 3, middle: 2 / 3, big: 1 },
      length: () => 3, cell: (x, words) => words.result[x],
      draw({ size, q, w }) {
        const r = R[size || 'small'], k = size ? clamp(q / 2.8) : 0, busy = k > 0 && k < 1, S = 1.25, near = 1.35;
        const x = X + TAU * r * k, a = TAU * k, cy = GROUND - r, seat = Math.max(2 * r + 6, 46), hip = [-3, -seat / S], pedal = (z) => { const p = polar(x, cy, PEDAL, a + z); return [(p[0] - x) / S, (p[1] - GROUND) / S + 3]; }, back = x - r - 24;
        const goal = (z) => X + TAU * R[z];
        const bike = `${line([[x, cy], [x - 2, GROUND - seat + 6], [back, GROUND - 9]], '#1f62b5', 4)}${wheel(back, GROUND - 9, 9, a * (r / 9), '#8b97ad')}${wheel(x, cy, r, a, '#d43f2a')}${line([polar(x, cy, PEDAL, a), polar(x, cy, -PEDAL, a)], COL.ink, 4)}${line([[x - 9, GROUND - seat + 3], [x + 3, GROUND - seat + 3]], COL.ink, 4)}${line([[x, GROUND - seat + 6], [x + 12, GROUND - seat - 10], [x + 27, GROUND - seat - 15]], COL.ink, 3)}`;
        return `${outside(true)}${earth()}<g transform="translate(0 ${GROUND}) scale(${near}) translate(-46 ${-GROUND})">${size ? line([[X, GROUND + 4], [x, GROUND + 4]], '#ffc93c', 4) : ''}${flag(X, GROUND, 0.3)}${size && !busy && k ? flag(goal(size), GROUND, 0.45) : ''}${bike}${person(x, GROUND, 'short', { s: S, hip, lean: 0.25, feet: [pedal(Math.PI), pedal(0)], hands: [[26 / S, -(seat + 15) / S], [27 / S, -(seat + 15) / S]], helmet: true, effort: busy ? this.force[size] : 0, phase: q })}</g>${gauge(w, size ? this.force[size] : 0)}`;
      },
    };
  }

  // ---------------------------------------------------------------- from the lever to the wheel
  CRANK.spin = {
    T: 6.4,
    draw(q) {
      const C = [200, 112], R = 74, swing = q < 2.2 ? -0.5 + 0.7 * Math.sin(q * 2.85) : -0.5 + 0.7 * Math.sin(2.2 * 2.85) + (q - 2.2) * 2.4, more = Math.floor(clamp((q - 3) / 2) * 7 + 0.001), rim = clamp((q - 4.6) / 1.2), h = polar(...C, R, swing), from = [Math.max(h[0], 200) + 60, 260];
      const spoke = (i) => line([C, polar(...C, R, swing + (i * TAU) / 8)], i ? '#e2ab66' : '#d43f2a', i ? 7 : 10);
      return `${inside()}<path d="M192 ${C[1]}h16V${GROUND}h-16z" fill="#2f7f86"/><path d="M170 ${GROUND - 8}h60v8h-60z" fill="#46a3a8"/>${rim ? `<circle cx="${C[0]}" cy="${C[1]}" r="${R}" fill="none" stroke="${COL.woodDark}" stroke-width="13" opacity="${rim}"/><circle cx="${C[0]}" cy="${C[1]}" r="${R}" fill="none" stroke="${COL.wood}" stroke-width="7" opacity="${rim}"/>` : ''}${Array.from({ length: more }, (_, i) => spoke(i + 1)).join('')}${spoke(0)}${rim ? '' : skin(h, 10) + line([h, polar(...h, 26, swing + 0.9)], COL.short, 13) + skin(h, 9)}${dot(C, 9)}`;
    },
  };

  // ---------------------------------------------------------------- which of the three is it?
  {
    const PICS = {
      board: () => `${outside()}${earth()}<path d="M84 160q18 14 34 14H282q16 0 34-14" fill="none" stroke="#d43f2a" stroke-width="9" stroke-linecap="round"/><path d="M128 176h26v8h-26zM246 176h26v8h-26z" fill="#8b97ad"/>${wheel(141, 189, 11, 0.4)}${wheel(259, 189, 11, 0.4)}${person(200, 169, 'short', { s: 1.4, lean: 0.12, feet: [[-14, 0], [14, 0]], hands: [[-24, -36], [24, -40]], helmet: true })}`,
      rod: () => `${outside()}<path d="M-900 172H1300V1500H-900z" fill="#2f86b5"/><path d="M-900 172H1300v4H-900z" fill="#8fd0ea"/>${line([[60, 176], [330, 52]], COL.woodDark, 7)}${line([[330, 52], [352, 70], [352, 184]], '#fff', 1.8)}<circle cx="352" cy="180" r="6" fill="#d43f2a"/><circle cx="164" cy="142" r="24" fill="#5d6a84"/><circle cx="164" cy="142" r="15" fill="#c3ccdb"/>${line([[164, 142], [196, 168]], COL.ink, 6)}<circle cx="198" cy="170" r="8" fill="#ffc93c"/>${dot([164, 142], 4)}`,
      car: () => `${inside()}<path d="M-900 150H1300V1500H-900z" fill="#3b4870"/><path d="M-900 150H1300v8H-900z" fill="#5d6a84"/><circle cx="200" cy="120" r="66" fill="none" stroke="${COL.ink}" stroke-width="17"/>${line([[136, 122], [264, 122]], COL.ink, 14)}${line([[200, 122], [200, 184]], COL.ink, 14)}<circle cx="200" cy="122" r="20" fill="#5d6a84"/>${line([[140, 98], [122, 176], [96, 260]], COL.long, 16)}${line([[260, 98], [278, 176], [304, 260]], COL.long, 16)}${skin([140, 94], 12)}${skin([260, 94], 12)}`,
      bag: () => `${outside()}${earth()}<g transform="translate(188 185) rotate(50) scale(.7) translate(-190 -190)"><path d="M150 78h70v104h-70z" fill="#1f62b5"/><path d="M150 78h22v104h-22z" fill="#4a8bdc"/><path d="M184 90v80M202 90v80" stroke="#154a8c" stroke-width="4" stroke-linecap="round"/><path d="M160 78V34h50V78" fill="none" stroke="${COL.ink}" stroke-width="5" stroke-linejoin="round"/></g>${wheel(190, 188, 12, 0.5)}${person(304, GROUND, 'long', { s: 1.4, lean: 0.1, feet: [[-9, 0], [9, 0]], hands: [[-16.5, -52], [8, -24]] })}`,
      sharp: () => `${inside()}<path d="M80 ${GROUND - 16}H330v16H80z" fill="${COL.wood}"/><path d="M150 96h84q12 0 12 12v76h-108v-76q0-12 12-12z" fill="#2f7f86"/><path d="M150 96h26v88h-38v-76q0-12 12-12z" fill="#46a3a8"/><path d="M60 122h78v14H60z" fill="#ffc93c"/><path d="M60 122l-14 7 14 7z" fill="#f3d9b0"/><path d="M154 150h70v26h-70z" fill="#cfeaf5"/>${line([[246, 128], [268, 128], [268, 72], [300, 72]], COL.ink, 7)}<path d="M284 62h34v20h-34z" fill="#d43f2a"/>`,
      knob: () => `<rect x="-900" y="-900" width="2200" height="2400" fill="#c98d4f"/><path d="M-900-900H70V1500H-900z" fill="#fff"/><path d="M70-900h8V1500h-8z" fill="#8d5328"/><path d="M140-900H1300V60H140zM140 190H1300V1500H140z" fill="#b97c3f"/><circle cx="196" cy="122" r="48" fill="#a8740c"/><circle cx="196" cy="122" r="44" fill="#ffc93c"/><path d="M196 78a44 44 0 0 0-38 66a50 50 0 0 1 62-58a44 44 0 0 0-24-8z" fill="#ffe08a"/><circle cx="196" cy="122" r="8" fill="#a8740c"/>`,
    };
    CRANK.which = { items: { board: 'roll', rod: 'crank', car: 'knob', bag: 'roll', sharp: 'crank', knob: 'knob' }, kinds: ['roll', 'crank', 'knob'], draw: (k) => PICS[k]() };
  }
}
