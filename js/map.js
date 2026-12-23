// The map on the start page and the start picture of every station. draw(q) is the picture after q
// seconds, T its length before it starts again. On the map stands the moment `still`, cut out to a
// square: box = [left, top, size].
const COVERS = {
  ramp: { T: SIM.seconds(3), still: 4, box: [212, 18, 192], draw: (q, w) => LIFT.draw({ board: 3, q, load: 'pumpkins', plain: true, w }) },
  lever: { T: 3, still: 0, box: [48, -94, 312], draw: (q, w) => LEVER.seesaw.draw({ board: 3, q, w }) },
  crank: { T: 6, still: 2, box: [122, 46, 168], draw: (q, w) => CRANK.well.draw({ board: 3, q, plain: true, w }) },
  gears: { T: GEARS.clock.T, still: 0, box: [164, 10, 168], draw: (q) => GEARS.clock.draw(q) },
  belt: { T: 0, still: 0, box: [50, -70, 300], draw: () => BELT.links.draw('motorbike') },
  rope: { T: 6, still: 3, box: [194, -4, 212], draw: (q, w) => ROPE.tackle.draw({ board: 4, q, plain: true, w }) },
  motor: { T: 6, still: 2, box: [38, -100, 350], draw: (q, w) => MOTOR.circuit.draw({ size: 'closed', q, w }) },
  power: { T: 6, still: 2, box: [94, -88, 324], draw: (q, w) => POWER.plants.draw({ size: 'wind', q, w }) },
  hydro: { T: 4, still: 3, box: [18, -128, 350], draw: (q, w) => HYDRO.digger.draw({ size: 'below', q, w }) },
  magnet: { T: 3, still: 0, box: [102, 10, 212], draw: (q) => MAGNET.attract.draw('nail', 'stick', q) },
  toycar: { T: 14, still: 0.3, box: [-8, -132, 380], draw: (q) => TOYCAR.peek.draw(q, t('pages.peek.tags')) },
  cycle: { T: 60, still: 0, box: [68, -62, 270], draw: (q) => CYCLE.roll(q) },
  crane: { T: 5, still: 0, box: [22, -98, 352], draw: (q) => CRANE.moves.draw({ size: q ? 'up' : null, q }) },
  boat: { T: 60, still: 1, box: [60, -62, 262], draw: (q) => BOAT.trip(q) },
};
const MAP = {
  /** Places n stations on a winding way: every second row runs back. Everything in pixels. */
  layout(n, width, height) {
    const cols = width < 560 ? 3 : height < 500 ? 7 : width < 900 ? 4 : 5, rows = Math.ceil(n / cols), cw = width / cols;
    const rh = Math.max(height / rows, Math.min(cw + 14, 190)), size = Math.min(cw - 22, rh - 50, 210);
    const spot = (i) => { const r = Math.floor(i / cols), c = i % cols; return { x: cw * ((r % 2 ? cols - 1 - c : c) + 0.5), y: rh * r + 10 + size / 2 }; };
    return { cols, rows, cw, rh, size, height: rh * rows, spots: Array.from({ length: n }, (_, i) => spot(i)), free: Array.from({ length: cols * rows - n }, (_, i) => spot(n + i)) };
  },
  /** The land under the stations: meadows, the way, trees and the lake with the boat. */
  land({ cols, rows, cw, rh, size, height, spots, free }) {
    const W = cw * cols, n = (v) => v.toFixed(1), k = size / 100;
    // Round corners: straight along the row, then a bend to the next one
    const way = spots.map((p, i) => { const o = spots[i - 1]; return !i ? `M${n(p.x)} ${n(p.y)}` : o.y === p.y ? `L${n(p.x)} ${n(p.y)}` : `C${n(o.x + (o.x > W / 2 ? 0.5 : -0.5) * cw)} ${n(o.y + rh * 0.3)} ${n(p.x + (p.x > W / 2 ? 0.5 : -0.5) * cw)} ${n(p.y - rh * 0.3)} ${n(p.x)} ${n(p.y)}`; }).join('');
    const meadows = Array.from({ length: rows }, (_, r) => `<path d="M0 ${n(rh * r + rh * 0.55)}Q${n(W * 0.25)} ${n(rh * r + rh * 0.35)} ${n(W * 0.5)} ${n(rh * r + rh * 0.55)}T${n(W)} ${n(rh * r + rh * 0.5)}V${n(rh * (r + 1) - rh * 0.05)}Q${n(W * 0.7)} ${n(rh * (r + 1) + rh * 0.12)} ${n(W * 0.45)} ${n(rh * (r + 1) - rh * 0.05)}T0 ${n(rh * (r + 1))}z" fill="${r % 2 ? '#a5d98c' : '#8ccb84'}"/>`).join('');
    const trees = Array.from({ length: rows * (cols - 1) }, (_, i) => { const c = i % (cols - 1) + 1, r = Math.floor(i / (cols - 1)), dry = (d) => ![...free, spots.at(-1)].some((p) => p.y === rh * r + 10 + size / 2 && Math.abs(p.x - cw * (c + d)) < 1); return !dry(-0.5) && !dry(0.5) ? '' : tree(cw * c + ((i * 7) % 5 - 2) * 2, rh * r + 10 + size * (i % 3 ? 0.27 : 0.23) + 4, 0.52 * k * (1 + (i % 2) * 0.15)); }).join('');
    // The lake: the station "boat" lies in it, and it reaches over the free places next to it. There sails another boat.
    const at = spots[Object.keys(COVERS).indexOf('boat')], wide = free.filter((p) => at && p.y === at.y), xs = at ? [at, ...wide].map((p) => p.x) : [], lake = at ? (() => {
      const x = (Math.min(...xs) + Math.max(...xs)) / 2, y = at.y, rx = (cw * xs.length) / 2 + (wide.length ? -3 : 6 * k), ry = size * 0.5 + 9 * k, bx = wide.length ? wide.reduce((s, p) => s + p.x, 0) / wide.length : 0;
      const shape = (d) => `<rect x="${n(x - rx + d)}" y="${n(y - ry + d)}" width="${n(2 * (rx - d))}" height="${n(2 * (ry - d))}" rx="${n(ry - d)}"`;
      return `${shape(0)} fill="#f4dfa6"/>${shape(6)} fill="#6cc4e6"/>${wide.length ? `<g transform="translate(${n(bx)} ${n(y + 12 * k)}) scale(${n(k)})"><path d="M-46 22q8-7 16 0t16 0M14 32q8-7 16 0t16 0" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".8"/><path d="M0-34V8" stroke="${COL.woodDark}" stroke-width="3"/><path d="M3-33L24 0H3z" fill="#fff"/><path d="M-3-26L-16 0H-3z" fill="${COL.short}"/><path d="M-22 5H26l-8 13H-14z" fill="${COL.woodDark}"/></g>` : ''}`;
    })() : '';
    return `<rect width="${n(W)}" height="${n(height)}" fill="#98d28c"/>${meadows}${lake}<path d="${way}" fill="none" stroke="#c9a262" stroke-width="${n(20 * k + 4)}" stroke-linejoin="round" stroke-linecap="round"/><path d="${way}" fill="none" stroke="#f6e3b0" stroke-width="${n(20 * k)}" stroke-linejoin="round" stroke-linecap="round"/><path d="${way}" fill="none" stroke="#fff" stroke-width="2.500" stroke-dasharray="7 9"/>${trees}`;
  },
  cover: (s, w) => { const c = COVERS[s], [x, y, b] = c.box; return `<svg viewBox="${x} ${y} ${b} ${b}" aria-hidden="true">${c.draw(c.still, w)}</svg>`; },
};
