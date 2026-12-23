// A wooden railway with a bridge. The child picks the ramp, 3 to 6 blocks long, the bridge is 1 block
// high. The engine has a battery and always the same strength. A second wagon makes the train heavier.
// Strength = weight / length of the ramp, as with the boards. This holds only while the whole train
// fits on the ramp, so the longest train is shorter than the shortest ramp.
const TRAIN = {};
{
  const U = 34, DECK = 296, HIGH = GROUND - U, SPEED = U; // U: one block, and the way in one second
  const LENGTH = { tiny: 3, short: 4, long: 5, huge: 6 }, WEIGHT = { engine: 6, wagon: 6 }, CAN = 3.7, MOST = 6;
  const CARS = [{ w: 36, col: COL.short }, { w: 27, col: COL.long }, { w: 27, col: '#3f9a5b' }], GAPS = 4;
  const long = (n) => CARS.slice(0, n + 1).reduce((s, c) => s + c.w, GAPS * n);

  const wheel = (x, roll) => `<g transform="translate(${x} -4.500) rotate(${roll.toFixed(0)})"><circle r="4.800" fill="#7b4c2c"/><circle r="1.800" fill="#f3d9b0"/><path d="M0-4.500V-2" stroke="#f3d9b0" stroke-width="1.500"/></g>`;
  const engine = () => `<path d="M-17-9h34v5h-34z" fill="${COL.wood}"/><path d="M-3-21h15q5 0 5 6v6H-3z" fill="${COL.short}"/><path d="M-3-21h15q4 0 5 4H-3z" fill="#f0705a"/><path d="M7-30h6v9H7z" fill="${COL.ink}"/><path d="M-17-31h15v22h-15z" fill="#a92c1b"/><path d="M-19-34h19v4h-19z" fill="#ffc93c"/><path d="M-13.500-27h8v8h-8z" fill="#cfeaf5"/>`;
  const wagon = (w, col, i) => `<path d="M${-w / 2}-9h${w}v5h${-w}z" fill="${COL.wood}"/><path d="M${-w / 2 + 1}-19h${w - 2}v10h${2 - w}z" fill="${col}"/>${i === 1 ? '<circle cx="-5" cy="-21" r="5" fill="#ffab4a"/><circle cx="5" cy="-21" r="5" fill="#f08a24"/>' : '<path d="M-9-27h8v8h-8z" fill="#ffc93c"/><path d="M0-25h9v6H0z" fill="#d43f2a"/>'}<path d="M${-w / 2 + 1}-15h${w - 2}v6h${2 - w}z" fill="${col}"/>`;
  /** The cars on the line, the nose of the engine after d. extra: how far the last wagon is still away. */
  const cars = (pts, d, n, extra = 0) => {
    let s = '', back = 0;
    CARS.slice(0, n + 1).forEach((c, i) => {
      const mid = d - back - c.w / 2 - (i === n ? extra : 0), a = track.at(pts, mid + c.w * 0.3), b = track.at(pts, mid - c.w * 0.3), x = (a.x + b.x) / 2, y = (a.y + b.y) / 2, roll = (mid / 4.8) * 57.3;
      s += `<g transform="translate(${p2([x, y])}) rotate(${(Math.atan2(a.y - b.y, a.x - b.x) * 57.3).toFixed(1)})">${i ? `<path d="M${c.w / 2 - 1}-7h${GAPS + 2}" stroke="${COL.ink}" stroke-width="2.500"/>` : ''}${i ? wagon(c.w, c.col, i) : engine()}${wheel(-c.w * 0.3, roll)}${wheel(c.w * 0.3, roll)}</g>`;
      back += c.w + GAPS;
    });
    return s;
  };
  const rail = (a, b) => line([a, b], COL.woodDark, 8) + line([[a[0], a[1] - 2], [b[0], b[1] - 2]], COL.wood, 4);
  const room = () => `${inside()}<path d="M20 170h22v30H20z" fill="${COL.long}"/><path d="M42 170h22v30H42z" fill="#ffc93c"/><path d="M31 140h22v30H31z" fill="#3f9a5b"/>`;

  const line3 = (n) => ({
    sizes: Object.keys(LENGTH), LENGTH, CAN, train: long(n) / U,
    need: (x) => ((WEIGHT.engine + WEIGHT.wagon * n) / LENGTH[x]),
    get force() { return Object.fromEntries(this.sizes.map((x) => [x, this.need(x) / MOST])); },
    mark: CAN / MOST,
    works(x) { return this.need(x) <= CAN; },
    /** How far the train gets on a ramp that is too steep: until too much of it hangs on the slope. */
    reach(x) { return (long(n) * CAN) / this.need(x); },
    length(x) { return this.works(x) ? LENGTH[x] + 3 : (2 * this.reach(x)) / SPEED + 1; },
    intro: n > 1 ? 1.8 : 0,
    icon: (x) => `<svg class="ico slope" viewBox="0 0 64 16" aria-hidden="true"><path d="M${62 - LENGTH[x] * 10} 14.500H62V4z" fill="currentColor"/></svg>`,
    draw({ size, q, w }) {
      const L = size ? LENGTH[size] : 0, foot = DECK - Math.sqrt(L * L - 1 || 0) * U, sky = room();
      let d, extra = 0, busy = false, stuck = false, sec = 0;
      const pts = size ? [[-300, GROUND - 4], [foot, GROUND - 4], [DECK, HIGH - 4], [700, HIGH - 4]] : [[-300, GROUND - 4], [700, GROUND - 4]], start = size ? foot + 300 : 500;
      if (!size) { d = start; if (n > 1) extra = 190 * (1 - clamp(q / 1.5)); }
      else if (this.works(size)) { d = start + SPEED * Math.min(q, L + 3); busy = q > 0 && q < L; sec = Math.min(q, L); }
      else { const r = this.reach(size), t1 = r / SPEED; stuck = q > t1 && q < t1 + 1; busy = q > 0 && q < t1 + 1; d = start + (q < t1 ? SPEED * q : stuck ? r + 1.2 * Math.sin(q * 40) : Math.max(0, r - SPEED * (q - t1 - 1))); sec = Math.min(q, t1); }
      let posts = '';
      for (let i = 1; i < L; i++) { const x = foot + ((DECK - foot) * i) / L, h = (U * i) / L; if (h > 9) posts += `<path d="M${(x - 4).toFixed(1)} ${(GROUND - h).toFixed(1)}h8V${GROUND}h-8z" fill="#d9925a"/>`; }
      const nose = track.at(pts, d - 10), need = size ? this.need(size) : 0, puff = busy ? [0, 0.33, 0.66].map((k) => { const f = (q * 1.5 + k) % 1; return `<circle cx="${(nose.x + 2 - 16 * f).toFixed(1)}" cy="${(nose.y - 36 - 22 * f).toFixed(1)}" r="${(2 + 5 * f).toFixed(1)}" fill="#fff" opacity="${(0.9 - 0.9 * f).toFixed(2)}"/>`; }).join('') : '';
      return `${sky}<path d="M322 ${GROUND + 1}h58q-8 14 10 40h-84q24-22 16-40z" fill="#4fb0dc"/><path d="M${DECK} ${HIGH}h26v${U}h-26zM380 ${HIGH}H1300v${U}H380z" fill="#d43f2a"/><path d="M318 ${HIGH}h66v${U}h-4q0-22-29-22t-29 22h-4z" fill="#f0705a"/>${posts}
        ${rail([-900, GROUND - 1], [size ? foot : 240, GROUND - 1])}${size ? rail([foot, GROUND - 1], [DECK, HIGH - 1]) : ''}${rail([DECK, HIGH - 1], [1300, HIGH - 1])}
        ${cars(pts, d, n, extra)}${puff}${stuck ? `<g fill="none" stroke="${COL.ink}" stroke-width="2.500" stroke-linecap="round"><path d="M${nose.x + 20} ${nose.y - 24}l8-5M${nose.x + 21} ${nose.y - 15}h9"/></g>` : ''}
        ${word(14, 15, w.train, 'dark', 'start')}<rect x="14" y="22" width="180" height="18" rx="6" fill="#fff" opacity=".7"/><rect x="14" y="22" width="${(180 * need) / MOST}" height="18" rx="6" fill="${COL.short}"/><path d="M${14 + (180 * CAN) / MOST} 17v28" stroke="${COL.ink}" stroke-width="4" stroke-linecap="round"/>${word(14 + (180 * CAN) / MOST, 61, w.engine, 'dark')}
        <circle cx="252" cy="32" r="20" fill="#fff" stroke="${COL.ink}" stroke-width="4"/>${word(252, 38, Math.floor(sec + 0.001), 'clock')}`;
    },
  });
  TRAIN.one = line3(1);
  TRAIN.two = line3(2);
}
