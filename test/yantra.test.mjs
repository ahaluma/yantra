// Run with: node --test
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import vm from 'node:vm';

const root = new URL('..', import.meta.url), read = (f) => readFileSync(new URL(f, root), 'utf8');
const scripts = [...read('index.html').matchAll(/src="(.*?\.js)"/g)].map((m) => m[1]);
const { LANG, SIM, DAILY, LIFT, HIDDEN, TRAIN, LEVER, CRANK, COG, GEARS, BELT, ROPE, MOTOR, POWER, HYDRO, MAGNET, TOYCAR, CYCLE, CRANE, BOAT, CAST, KIDS, COL, person, cast, I18N, STATIONS, TASKS, TRIALS, FILMS, SORTS, NOTES, BOARDS, ICONS, COVERS, MAP } = vm.runInNewContext(`${scripts.map(read).join('\n')}\n;({ LANG, SIM, DAILY, LIFT, HIDDEN, TRAIN, LEVER, CRANK, COG, GEARS, BELT, ROPE, MOTOR, POWER, HYDRO, MAGNET, TOYCAR, CYCLE, CRANE, BOAT, CAST, KIDS, COL, person, cast, I18N, STATIONS, TASKS, TRIALS, FILMS, SORTS, NOTES, BOARDS, ICONS, COVERS, MAP })`);
const de = LANG.de, pages = Object.values(STATIONS).flatMap((parts) => Object.values(parts).flat());
const same = (a, b, id) => assert.deepEqual([...a].sort(), [...b].sort(), id);
const clean = (svg, id) => assert.doesNotMatch(svg, /undefined|NaN|Infinity/, id);

test('a longer board needs less strength, a longer way and more time', () => {
  assert.deepEqual([...BOARDS].map(SIM.bottles), [12, 6, 4, 3]);
  assert.deepEqual([...BOARDS].map(SIM.seconds), [2, 4, 6, 8]);
  for (const b of BOARDS) assert.equal(SIM.bottles(b) * b, SIM.LOAD, 'nothing is gained: strength times way stays the same');
});
test('every task has exactly one board that works', () => {
  for (const [id, k] of Object.entries(TASKS)) if (de.pages[id].kind === 'task') assert.equal(k.boards.filter((b) => k.bench.outcome(b, k) === 'works').length, 1, id);
  assert.deepEqual([2, 3, 4].map((b) => LEVER.arm.outcome(b, TASKS.tight)), ['heavy', 'works', 'fit']);
  assert.deepEqual([2, 3, 4].map((b) => SIM.outcome(b, TASKS.yard)), ['heavy', 'works', 'fit']);
});
test('every page has words and an icon', () => {
  same(pages, Object.keys(de.pages));
  for (const p of pages) { assert.ok(ICONS[p], p); assert.ok(de.pages[p].name, p); }
  for (const s of Object.keys(STATIONS)) { assert.ok(de.stations[s].name); same(Object.keys(STATIONS[s]), Object.keys(de.parts[s])); }
  same(BOARDS.map(String), Object.keys(de.pages.boards.say));
  for (const [id, k] of Object.entries(TASKS)) for (const o of ['options', 'say']) same(k.boards.map(String), Object.keys(de.pages[id][o]), id);
});
test('both ways climb equally high: less strength goes with a longer way', () => {
  for (const [id, d] of Object.entries(DAILY)) {
    if (d.rolls) { assert.ok(d.force.long < d.force.short && d.way.long === d.way.short, id); continue; } // nothing scrapes, no longer way
    for (const o of ['short', 'long']) assert.ok(de.pages[id].options[o] && de.pages[id].say[o], id);
    assert.ok(d.force.long < d.force.short && d.way.long > d.way.short, id);
    assert.ok(Math.abs(d.force.long * d.way.long - d.force.short * d.way.short) < 1e-9, id);
  }
});
test('all pictures are clean at any time', () => {
  for (const [id, d] of Object.entries(DAILY)) for (let q = 0; q <= d.T + 1; q += 0.13) clean(d.draw(q, de.tags), `${id} ${q}`);
  for (const [id, k] of Object.entries(TASKS)) for (const board of [null, ...k.boards]) for (let q = 0; q <= 9; q += 0.31) clean(k.bench.draw({ ...k, board, q, w: de.scene }), `${id} ${board} ${q}`);
});
test('wedge and screw: strength times strokes or turns stays the same, and so does the result', () => {
  for (const id of ['split', 'jack']) {
    const e = HIDDEN[id], w = de.pages[id];
    for (const k of ['options', 'say']) same(e.sizes, Object.keys(w[k]), id);
    assert.ok(w.think.options[w.think.right], id);
    for (const s of e.sizes) {
      assert.ok(Math.abs(e.force[s] * e.count[s] - e.force[e.sizes[0]] * e.count[e.sizes[0]]) < 1e-9, s);
      assert.match(w.say[s], new RegExp(`\\b${e.count[s]} (Mal|Schlägen|Drehungen)`), s);
    }
  }
  const { split, jack } = HIDDEN;
  for (const s of split.sizes) { assert.equal((split.WIDTH[s] * split.HIT * split.count[s]) / split.LEN, split.GAP, s); assert.ok(split.HIT * split.count[s] <= split.LEN, s); }
  for (const s of jack.sizes) assert.equal(jack.PITCH[s] * jack.count[s], jack.RISE, s);
});
test('hidden ramps: words for everything and clean pictures', () => {
  for (const id of ['wedge', 'spiral']) { const k = de.pages[id].think; assert.ok(k.options[k.right], id); for (let q = 0; q <= HIDDEN[id].T + 1; q += 0.13) clean(HIDDEN[id].draw(q, de.tags), `${id} ${q}`); }
  for (const id of ['split', 'jack']) for (const size of [null, ...HIDDEN[id].sizes]) for (let q = 0; q <= 8; q += 0.13) clean(HIDDEN[id].draw({ size, q, w: { ...de.scene, count: 'x' } }), `${id} ${size} ${q}`);
  const { items, kinds, draw } = HIDDEN.find, w = de.pages.find;
  same(Object.keys(items), Object.keys(w.items)); same(kinds, Object.keys(w.kinds)); same(kinds, Object.keys(w.no));
  for (const [k, kind] of Object.entries(items)) { assert.ok(kinds.includes(kind), k); clean(draw(k), k); }
});
test('railway: the second wagon needs a longer ramp', () => {
  const works = (e) => e.sizes.filter((x) => e.works(x));
  assert.deepEqual([...works(TRAIN.one)], ['short', 'long', 'huge']);
  assert.deepEqual([...works(TRAIN.two)], ['long', 'huge']);
  for (const [id, e] of [['train', TRAIN.one], ['wagon', TRAIN.two]]) {
    assert.ok(e.train <= Math.min(...Object.values(e.LENGTH)), 'the whole train fits on every ramp');
    for (const k of ['options', 'say']) same(e.sizes, Object.keys(de.pages[id][k]), id);
    assert.ok(de.pages[id].think.options[de.pages[id].think.right], id);
    for (const size of [null, ...e.sizes]) for (let q = 0; q <= 10; q += 0.13) clean(e.draw({ size, q, w: de.scene }), `${id} ${size} ${q}`);
  }
});
test('every page can be shown, and its questions have a right answer', () => {
  const by = { pair: DAILY, compare: FILMS, watch: FILMS, trial: TRIALS, sort: SORTS, notes: NOTES, boards: TASKS, task: TASKS };
  for (const p of pages) {
    const w = de.pages[p];
    assert.ok(by[w.kind][p], `${p}: ${w.kind}`);
    if (w.think) assert.ok(w.think.options[w.think.right], p);
    if (w.kind === 'notes') { clean(NOTES[p](de.scene), p); assert.ok(w.observe.length >= 3, `${p}: something to observe`); }
  }
});
test('lever: the longer side needs less strength, and the way grows by as much', () => {
  for (const n of BOARDS) { assert.equal(LEVER.arm.force(n) * LEVER.arm.way(n), 240); assert.equal(de.pages.arm.way[n], `${LEVER.arm.way(n)} cm`); }
  const { pivot, nut, seesaw, turning, barrow } = LEVER;
  for (const x of pivot.sizes) assert.ok(Math.abs(pivot.force[x] * 3 - pivot.rise[x]) < 1e-9, 'the load rises more when the hand pushes harder');
  assert.deepEqual([1, 2, 3].map(seesaw.outcome), ['heavy', 'heavy', 'works']);
  for (const [id, e] of [['pivot', pivot], ['nut', nut]]) {
    for (const k of ['options', 'say', 'result']) same(e.sizes, Object.keys(de.pages[id][k]), id);
    for (const size of [null, ...e.sizes]) for (let q = 0; q <= 3; q += 0.07) clean(e.draw({ size, q, w: de.scene }), `${id} ${size} ${q}`);
  }
  same(Object.keys(turning.items), Object.keys(de.pages.turning.items));
  for (const [k, v] of Object.entries(turning.items)) { assert.ok(turning.kinds.includes(v) && ICONS[v]); clean(turning.draw(k, v), k); }
  for (let q = 0; q <= 6; q += 0.13) clean(barrow.draw(q), `barrow ${q}`);
});
test('crank: a longer crank and a thinner drum need less strength for a longer way', () => {
  for (const n of BOARDS) { assert.equal(CRANK.well.force(n) * CRANK.well.way(n), 720); assert.equal(de.pages.winch.way[n], `${CRANK.well.way(n)} cm`); }
  assert.deepEqual([2, 3, 4].map((b) => CRANK.well.outcome(b, TASKS.roof)), ['heavy', 'works', 'fit']);
  const { drum, far, which, spin } = CRANK;
  for (const x of drum.sizes) { assert.equal(drum.force[x] * drum.way[x], 1); assert.equal(drum.DRUM[x] / drum.DRUM.thick, drum.force[x]); }
  for (const x of far.sizes) assert.ok(Math.abs(far.R[x] / far.R.big - far.force[x]) < 1e-9, x);
  for (const [id, e] of [['drum', drum], ['far', far]]) {
    for (const k of ['options', 'say', 'result']) same(e.sizes, Object.keys(de.pages[id][k]), id);
    for (const size of [null, ...e.sizes]) for (let q = 0; q <= 7; q += 0.13) clean(e.draw({ size, q, w: de.scene }), `${id} ${size} ${q}`);
  }
  same(Object.keys(which.items), Object.keys(de.pages.which.items)); same(which.kinds, Object.keys(de.pages.which.no));
  for (const [k, v] of Object.entries(which.items)) { assert.ok(which.kinds.includes(v) && ICONS[v]); clean(which.draw(k), k); }
  for (let q = 0; q <= 7; q += 0.13) clean(spin.draw(q), `spin ${q}`);
});
/** Teeth of neighbouring gears must not run into each other: at the point where they meet a tooth faces a gap. */
const fits = (list, at) => list.slice(1).every((g, i) => {
  const o = list[i], d = Math.atan2(g[1] - o[1], g[0] - o[0]), part = (a, n, dir) => ((((dir - a) * n) / (2 * Math.PI)) % 1 + 1) % 1;
  return Math.abs(((part(at[i], o[2], d) + part(at[i + 1], g[2], d + Math.PI)) % 1) - 0.5) < 1e-6;
});
test('gears: directions, turns and strength', () => {
  const { row, ferris, teeth, driver, mill, between, clock, ways } = GEARS;
  for (const a of [0, 0.4, 2.9]) for (const n of [8, 14, 24]) { const list = between.list(n), at = COG.angles(list, a), at0 = COG.angles(list, 0); assert.ok(fits(list, at)); assert.ok(Math.abs(at[2] - at0[2] - a) < 1e-9, 'the wheel in the middle changes nothing'); assert.ok(a === 0 || at[1] < at0[1], 'neighbours turn the other way'); }
  for (const x of row.sizes) assert.equal(de.pages.row.result[x], row.COUNT[x] % 2 ? 'rechtsherum' : 'linksherum');
  assert.deepEqual([2, 3, 4].map(ferris.outcome), ['turned', 'works', 'turned']);
  for (const x of teeth.sizes) { assert.match(de.pages.teeth.result[x], new RegExp(`^${teeth.turns(x)} `)); assert.equal(de.pages.teeth.options[x], `${teeth.TEETH[x]} Zähne`); }
  for (const x of driver.sizes) { assert.ok(Math.abs(driver.force[x] * driver.turns[x] - 1) < 1e-9); assert.equal(driver.turns[x], 24 / driver.TEETH[x]); assert.match(de.pages.driver.result[x], new RegExp(`^${driver.turns[x]} `)); }
  assert.deepEqual([1, 2, 3].map(mill.force), [4, 6, 12]);
  assert.equal(clock.RATIO, 12);
  // Count the neighbours: a wheel an even number of steps away turns alike, three in a triangle are stuck
  for (const [k, { g, star, kind }] of Object.entries(ways.ITEMS)) if (kind !== 'stuck') assert.equal(kind, star % 2 ? 'other' : 'alike', k);
});
test('belts: sizes, directions and the crane', () => {
  const { pulleys, cogs, hoist, cross } = BELT;
  for (const x of pulleys.sizes) assert.match(de.pages.pulleys.result[x], new RegExp(`^${pulleys.turns(x)} `));
  for (const x of cogs.sizes) assert.ok(Math.abs(cogs.way(x) / cogs.way('small') - cogs.force[x]) < 1e-9, 'strength and distance change together');
  assert.deepEqual([1, 2, 3].map(hoist.outcome), ['works', 'heavy', 'turned']);
  assert.equal(DAILY.hill.REAR.long / DAILY.hill.REAR.short, DAILY.hill.force.short / DAILY.hill.force.long);
  // A straight belt around two equal wheels: two straight parts and two half circles
  const ws = (s) => [{ x: 0, y: 0, r: 10, s: 1 }, { x: 100, y: 0, r: 10, s }];
  assert.ok(Math.abs(BELT.path(ws(1)).len - (200 + 20 * Math.PI)) < 1e-6);
  assert.ok(BELT.path(ws(cross.SIDE.crossed)).len > BELT.path(ws(1)).len);
});
test('tackle: as many pieces of rope as pulleys share the load', () => {
  for (const n of BOARDS) assert.equal(ROPE.tackle.force(n) * n, SIM.LOAD);
  assert.deepEqual([2, 3, 4].map((n) => ROPE.tackle.outcome(n, TASKS.piano)), ['heavy', 'works', 'fit']);
  // The pieces that carry are marked in yellow after the right answer
  const { items, draw } = ROPE.count, n = { one: 1, two: 2, three: 3 };
  for (const [k, v] of Object.entries(items)) assert.equal((draw(k, v).match(/stroke="#ffc93c" stroke-width="6"/g) || []).length, n[v], k);
});
test('motor and power: what the pictures show agrees with the words', () => {
  for (const [s, dir] of Object.entries(MOTOR.circuit.DIR)) assert.equal(de.pages.circuit.result[s], { 0: 'steht still', 1: 'rechtsherum', '-1': 'linksherum' }[dir]);
  const { speed, plants } = POWER;
  for (const k of ['V', 'force', 'glow']) assert.ok(speed[k].stop === 0 && speed[k].slow > 0 && speed[k].slow < speed[k].fast, k);
  // The right half with generator and lamp is the same picture in every power station
  const lamp = (s) => plants.draw({ size: s, q: 2, w: de.scene }).match(/<g transform="translate\(352 78\).*?<\/g>/s)[0];
  for (const s of plants.sizes) assert.equal(lamp(s), lamp('water'), s);
});
test('hydraulics: a wider piston needs less strength and rises less', () => {
  const { width, digger, fluids, carjack } = HYDRO;
  for (const x of width.sizes) { assert.equal(width.force[x] * width.W[x], width.W.thin); assert.equal(width.rise[x] / width.rise.thin, width.force[x]); assert.equal(de.pages.width.result[x], `${width.rise[x]} cm`); }
  for (const [x, from, to] of [['shut', 0, 0], ['below', 0, 1], ['above', 1, 0]]) { assert.equal(digger.k(x, 0), from); assert.equal(digger.k(x, 4), to); }
  assert.ok(fluids.draw('crane') === ROPE.hooks.draw('crane'));
  for (let q = 0; q <= 10; q += 0.09) clean(carjack.draw(q), `carjack ${q}`);
});
test('magnets: iron sticks, equal ends push away, a thick book is too far', () => {
  const { attract, poles, through } = MAGNET;
  for (const [k, v] of Object.entries(attract.items)) assert.equal(attract.move(k, attract.T).thing < 200, v === 'stick', k);
  for (const s of poles.sizes) { const [a, b] = poles.ends(s, 3.4), from = poles.ends(s, 0)[1]; assert.equal(b < from, s === 'mixed', s); assert.equal(Math.abs(a - b) < 1e-9, s === 'mixed', s); for (let q = 0; q <= 3.4; q += 0.05) assert.ok(poles.ends(s, q)[1] >= poles.ends(s, q)[0] - 1e-9, 'they never run into each other'); }
  for (const s of through.sizes) assert.equal(de.pages.through.result[s], through.follows(s) ? 'rutscht mit' : 'bleibt liegen');
});
test('toy car: the motor needs a turning current, gears get it up the hill', () => {
  const { flip, gearbox, missing } = TOYCAR;
  assert.equal(TOYCAR.ninefold.RATIO, 9);
  assert.ok(Math.abs(flip.angle('same', 6) - Math.PI) < 0.02, 'half a turn, then it stays'); assert.ok(flip.angle('swap', 6) > 4 * Math.PI);
  assert.ok(gearbox.way('direct', 1) > gearbox.way('geared', 1), 'quicker on the flat floor'); assert.ok(gearbox.way('direct', 6) < gearbox.way('geared', 6));
  assert.ok(missing.draw({ size: 'gear', q: 1 }) !== missing.draw({ size: 'gear', q: 2 }), 'the motor still turns'); assert.equal(missing.draw({ size: 'cell', q: 1 }), missing.draw({ size: 'cell', q: 2 }));
});
test('bicycle: gears, freewheel, brake and balance do what the words say', () => {
  const { shift, freewheel, tyre, braking, balance } = CYCLE;
  assert.ok(CYCLE.ratio('fast') > CYCLE.ratio('normal') && CYCLE.ratio('normal') > CYCLE.ratio('easy'));
  assert.ok(shift.way('fast', 3) > shift.way('easy', 3), 'the fast gear is faster although the feet turn more slowly');
  const [ring, hub] = freewheel.turns('push', 4); assert.equal(ring, hub); const [still, rolls] = freewheel.turns('rest', 4); assert.equal(still, freewheel.turns('rest', 2)[0]); assert.ok(rolls > still);
  assert.ok(tyre.WAY.flat < tyre.WAY.soft && tyre.WAY.soft < tyre.WAY.full);
  assert.ok(braking.way('hard', 3.8) < braking.way('soft', 3.8) && braking.way('soft', 3.8) < braking.GAP, 'both stop in front of the ball'); assert.ok(braking.way('none', 3.8) > braking.GAP);
  assert.ok(balance.tilt('still', 5)[0] > 0.2); for (let q = 0; q <= 5; q += 0.1) assert.ok(Math.abs(balance.tilt('ride', q)[0]) < 0.1);
});
test('crane: what tips over, what the rope shares and how the roof gets onto the house', () => {
  const { counter, farout, strands, mission, moves, stays } = CRANE;
  for (const s of counter.sizes) assert.equal(de.pages.counter.result[s] === 'bleibt stehen', stays(counter.WEIGHTS[s], counter.LOAD, 1), s);
  for (const s of farout.sizes) assert.equal(de.pages.farout.result[s] === 'bleibt stehen', stays(2, farout.LOAD, farout.OUT[s]), s);
  for (const s of strands.sizes) { assert.equal(strands.force[s] * strands.N[s], 1); assert.ok(Math.abs(strands.rise(s, 4) * strands.N[s] - strands.rise('one', 4)) < 1e-9, 'half the strength, half the height'); }
  for (const s of moves.sizes) { const a = moves.at(s, 0), b = moves.at(s, 2.5); assert.equal(Object.keys(a).filter((k) => Math.abs(a[k] - b[k]) > 1e-9).length, 1, 'one movement at a time'); }
  const ids = Object.keys(mission.items), end = mission.at('lower', 1);
  ids.slice(1).forEach((k, i) => { const a = mission.at(ids[i], 1), b = mission.at(k, 0); for (const x of ['r', 'len', 'th']) assert.ok(Math.abs(a[x] - b[x]) < 1e-9, `${k} starts where ${ids[i]} ended`); });
  assert.equal(mission.X + end.r * Math.cos(end.th), mission.HOUSE, 'the roof hangs above the house');
});
test('gears, belts, ropes, power, hydraulics, magnets, toy car, bicycle, crane and boat: words for everything and clean pictures', () => {
  for (const s of ['gears', 'belt', 'rope', 'motor', 'power', 'hydro', 'magnet', 'toycar', 'cycle', 'crane', 'boat']) for (const p of Object.values(STATIONS[s]).flat()) {
    const w = de.pages[p], e = { trial: TRIALS, watch: FILMS, sort: SORTS }[w.kind]?.[p];
    if (w.kind === 'trial') { for (const k of ['options', 'say', 'result']) same(e.sizes, Object.keys(w[k]), p); for (const size of [null, ...e.sizes]) for (let q = 0; q <= 7; q += 0.13) clean(e.draw({ size, q, w: de.scene }), `${p} ${size} ${q}`); }
    if (w.kind === 'watch') for (let q = 0; q <= e.T + 1; q += 0.13) clean(e.draw(q, { ...de.tags, ...w.tags }), `${p} ${q}`);
    if (w.kind === 'sort') { same(Object.keys(e.items), Object.keys(w.items), p); same(e.kinds, Object.keys(w.kinds)); if (!w.no.any) same(e.kinds, Object.keys(w.no)); for (const [k, v] of Object.entries(e.items)) { assert.ok(ICONS[v], v); for (let q = 0; q <= 4; q += 0.13) clean(e.draw(k, v, q), k); } }
    if (w.kind === 'notes') for (const k of Object.keys(w.swap)) assert.ok(ICONS[k], k);
  }
});
test('every language has the keys of German, and every file the page names is there', () => {
  const flat = (o, at = '') => Object.entries(o).flatMap(([k, v]) => (typeof v === 'object' ? flat(v, `${at}${k}.`) : [at + k]));
  for (const f of readdirSync(new URL('lang/', root))) { assert.ok(scripts.includes(`lang/${f}`), f); same(flat(LANG[f.slice(0, -3)]).filter((k) => !k.startsWith('parents.note.')), flat(de), f); }
  assert.deepEqual({ ...I18N.names }, Object.fromEntries(Object.entries(LANG).map(([k, l]) => [k, l.ui.language])));
  for (const m of read('index.html').matchAll(/(?:src|href)="(?!https:)(.*?)"/g)) assert.ok(existsSync(new URL(m[1], root)), m[1]);
  for (const m of read('css/style.css').matchAll(/url\('\.\.\/(.*?)'\)/g)) assert.ok(existsSync(new URL(m[1], root)), m[1]);
});
test('parents: something to discover at every station, and no gaps in the text', () => {
  same(Object.keys(de.parents.learn), Object.keys(STATIONS));
  for (const [title, ...text] of de.parents.parts) { assert.ok(title && text.length); for (const [, k] of text.join(' ').matchAll(/\{(\w+)\}/g)) assert.ok(['stations', 'pages'].includes(k), k); }
});
test('map: every station has its own start picture and its own place', () => {
  same(Object.keys(COVERS), Object.keys(STATIONS));
  const seen = new Set();
  for (const [s, c] of Object.entries(COVERS)) { seen.add(c.draw(c.still, de.scene)); clean(MAP.cover(s, de.scene), s); for (let q = 0; q <= c.T + 1.5; q += 0.13) clean(c.draw(q, de.scene), `${s} ${q}`); }
  assert.equal(seen.size, Object.keys(STATIONS).length, 'no picture twice');
  const n = seen.size;
  for (const [w, h] of [[320, 480], [390, 660], [768, 900], [844, 280], [1280, 640], [1920, 960]]) {
    const l = MAP.layout(n, w, h), { spots, size, cw, rh } = l;
    clean(MAP.land(l), w); assert.ok(size >= 60, `${w}: big enough for a finger`); assert.equal(spots.length, n);
    for (const p of spots) { assert.ok(p.x - size / 2 >= 0 && p.x + size / 2 <= w); assert.ok(p.y + size / 2 <= l.height); }
    spots.slice(1).forEach((p, i) => assert.ok(Math.abs(p.x - spots[i].x) < 1e-6 ? Math.abs(p.y - spots[i].y - rh) < 1e-6 : Math.abs(Math.abs(p.x - spots[i].x) - cw) < 1e-6, 'the next station is next door'));
  }
});
test('boat: what floats, how deep it lies and where it turns', () => {
  const { floats, clay, cargo, steer, sitting, lock, row } = BOAT;
  for (const [k, v] of Object.entries(floats.items)) { assert.equal(floats.y(k, 9) > 150, v === 'sinks', k); for (let q = 0; q < 4; q += 0.02) assert.ok(floats.y(k, q) < 204, `${k} stays above the sand`); }
  for (const s of clay.sizes) assert.equal(de.pages.clay.result[s] === 'schwimmt', clay.floats(s), s);
  for (const s of cargo.sizes) assert.equal(de.pages.cargo.result[s] === 'geht unter', cargo.deep(cargo.N[s]) > cargo.HULL, s);
  assert.ok(steer.at('left', 3).x < 200 && steer.at('right', 3).x > 200 && steer.at('ahead', 3).x === 200);
  const most = (s) => Math.max(...Array.from({ length: 40 }, (_, i) => Math.abs(sitting.tilt(s, i / 9)))); assert.ok(most('middle') < most('edge') && most('middle') < most('stand') / 3);
  for (let q = 0; q <= 14; q += 0.05) { const a = lock.at(q), b = lock.at(q + 0.05); assert.ok(Math.min(a.low, a.high) < 1e-9, 'never both gates open'); assert.ok(b.y <= a.y + 1e-9); assert.ok(row(q + 0.05) >= row(q)); if (a.y !== b.y) assert.ok(a.low === 0 && a.high === 0, 'shut while the water rises'); }
});
test('boat: Archimedes’ principle holds in every picture and in every language', () => {
  const { overflow: o, uplift: u } = BOAT, number = (s) => parseInt(s, 10);
  for (const s of o.sizes) {
    assert.ok(Math.abs(o.W * o.deep(o.N[s]) - o.JW * o.UP * o.N[s]) < 1e-9, 'as much water in the jug as the boat pushes away');
    assert.equal(o.tilt(o.N[s], o.N[s], 3), 0, 'the scales are level'); assert.ok(o.tilt(o.N[s], o.N[s], 0) > 0);
  }
  assert.deepEqual([...u.sizes].map(u.need), [5, 4, 3]);
  for (const l of ['de', 'en', 'ne']) {
    for (const s of o.sizes) assert.equal(number(LANG[l].pages.overflow.result[s]), o.N[s], `${l} ${s}`);
    for (const s of u.sizes) assert.equal(number(LANG[l].pages.uplift.result[s]), u.need(s), `${l} ${s}`);
  }
});
test('English: the results say what the pictures show, and nothing is left in German', () => {
  const en = LANG.en.pages, number = (s) => parseInt(s, 10);
  const spin = { clockwise: 1, anticlockwise: -1, 'doesn’t move': 0 }, wie = { rechtsherum: 1, linksherum: -1, 'steht still': 0 };
  for (const p of ['row', 'cross', 'loop', 'circuit']) for (const [k, v] of Object.entries(de.pages[p].result)) { assert.ok(v in wie && en[p].result[k] in spin, `${p} ${k}`); assert.equal(spin[en[p].result[k]], wie[v], `${p} ${k}`); }
  for (const p of ['teeth', 'driver', 'between', 'pulleys', 'width']) for (const [k, v] of Object.entries(de.pages[p].result)) assert.equal(number(en[p].result[k]), number(v), `${p} ${k}`);
  for (const p of ['arm', 'winch']) assert.deepEqual(Object.values(en[p].way), Object.values(de.pages[p].way), p);
  for (const s of CRANE.counter.sizes) assert.equal(en.counter.result[s] === 'stays up', CRANE.stays(CRANE.counter.WEIGHTS[s], CRANE.counter.LOAD, 1), s);
  for (const s of CRANE.farout.sizes) assert.equal(en.farout.result[s] === 'stays up', CRANE.stays(2, CRANE.farout.LOAD, CRANE.farout.OUT[s]), s);
  for (const s of BOAT.clay.sizes) assert.equal(en.clay.result[s] === 'floats', BOAT.clay.floats(s), s);
  for (const s of BOAT.cargo.sizes) assert.equal(en.cargo.result[s] === 'sinks', BOAT.cargo.deep(BOAT.cargo.N[s]) > BOAT.cargo.HULL, s);
  for (const [p, w] of Object.entries(de.pages)) { assert.equal(en[p].kind, w.kind, p); assert.equal(en[p].think?.right, w.think?.right, p); for (const k of ['next', 'at']) if (w[k]) assert.deepEqual(en[p][k].match(/\{\w+\}/g), w[k].match(/\{\w+\}/g), p); }
  assert.doesNotMatch(read('lang/en.js'), /[äöüßÄÖÜ„]|\b(und|der|die|das|nicht|mit)\b/);
  // An apostrophe is a curly one, so that no text ends early
  assert.doesNotMatch(JSON.stringify(LANG.en), /[a-z]'[a-z]/);
});
test('Nepali: the results say what the pictures show, and parents read who wrote the words', () => {
  const ne = LANG.ne.pages, number = (s) => parseInt(s, 10);
  const spin = { 'घडीजस्तै': 1, 'घडीको उल्टो': -1, 'चल्दैन': 0 }, wie = { rechtsherum: 1, linksherum: -1, 'steht still': 0 };
  for (const p of ['row', 'cross', 'loop', 'circuit']) for (const [k, v] of Object.entries(de.pages[p].result)) { assert.ok(ne[p].result[k] in spin, `${p} ${k}`); assert.equal(spin[ne[p].result[k]], wie[v], `${p} ${k}`); }
  for (const p of ['teeth', 'driver', 'between', 'pulleys', 'width']) for (const [k, v] of Object.entries(de.pages[p].result)) assert.equal(number(ne[p].result[k]), number(v), `${p} ${k}`);
  for (const p of ['arm', 'winch']) for (const [k, v] of Object.entries(de.pages[p].way)) assert.equal(number(ne[p].way[k]), number(v), `${p} ${k}`);
  for (const s of CRANE.counter.sizes) assert.equal(ne.counter.result[s] === 'ढल्दैन', CRANE.stays(CRANE.counter.WEIGHTS[s], CRANE.counter.LOAD, 1), s);
  for (const s of CRANE.farout.sizes) assert.equal(ne.farout.result[s] === 'ढल्दैन', CRANE.stays(2, CRANE.farout.LOAD, CRANE.farout.OUT[s]), s);
  for (const s of BOAT.clay.sizes) assert.equal(ne.clay.result[s] === 'तैरिन्छ', BOAT.clay.floats(s), s);
  for (const s of BOAT.cargo.sizes) assert.equal(ne.cargo.result[s] === 'डुब्छ', BOAT.cargo.deep(BOAT.cargo.N[s]) > BOAT.cargo.HULL, s);
  for (const [p, w] of Object.entries(de.pages)) { assert.equal(ne[p].kind, w.kind, p); assert.equal(ne[p].think?.right, w.think?.right, p); for (const k of ['next', 'at']) if (w[k]) assert.deepEqual([...(ne[p][k].match(/\{\w+\}/g) || [])].sort(), [...(w[k].match(/\{\w+\}/g) || [])].sort(), p); }
  assert.match(LANG.ne.parents.note.join(' '), /AI.*github\.com\/ahaluma\/yantra\/issues/);
  assert.equal(LANG.de.parents.note, undefined);
});
test('the build has everything the page and offline use need', async () => {
  await import('../build.mjs');
  const site = new URL('_site/', root), sw = readFileSync(new URL('sw.js', site), 'utf8'), files = JSON.parse(sw.match(/FILES = (\[.*\])/)[1]);
  assert.match(sw, /CACHE = 'yantra-[0-9a-f]{12}'/);
  for (const f of files) assert.ok(existsSync(new URL(f, site)), f);
  const built = readFileSync(new URL('index.html', site), 'utf8'), code = readFileSync(new URL('js/yantra.js', site), 'utf8');
  assert.deepEqual([...built.matchAll(/<script src="(.*?)"/g)].map((m) => m[1]), ['js/yantra.js']);
  assert.deepEqual(Object.keys(vm.runInNewContext(`${code}; LANG`, {})), ['de'], 'one script, with German only');
  for (const l of Object.keys(I18N.names)) if (l !== 'de') assert.ok(files.includes(`lang/${l}.js`), l);
  const used = [...built.matchAll(/(?:src|href)="(?!https:)(.*?)"/g), ...read('css/style.css').matchAll(/url\('\.\.\/(.*?)'\)/g)].map((m) => m[1]);
  for (const f of ['./', ...used, ...JSON.parse(read('manifest.webmanifest')).icons.map((i) => i.src)]) assert.ok(files.includes(f), f);
  assert.match(read('wrangler.jsonc'), /"name": "yantra"/);
});
test('children: names fit the language, both can play both parts, and every sentence follows', () => {
  assert.deepEqual(['de', 'en', 'ne'].map((l) => Object.values(LANG[l].names).join()), ['Mia,Ben', 'Lucy,Tom', 'मीरा,टासी']);
  for (const l of Object.keys(LANG)) {
    const { short, long } = LANG[l].names, count = (s, n) => s.split(n).length - 1;
    I18N.code = l;
    CAST.flip = false; const plain = JSON.stringify(cast(LANG[l].pages));
    CAST.flip = true; const swapped = JSON.stringify(cast(LANG[l].pages));
    CAST.flip = false;
    for (const s of [plain, swapped]) assert.doesNotMatch(s, /\|/, `${l}: no open choice of words`);
    assert.equal(count(plain, short), count(swapped, long), l); assert.equal(count(plain, long), count(swapped, short), l);
    if (l !== 'ne') assert.doesNotMatch(plain + swapped, /Mira|Tashi/);
  }
  I18N.code = 'en'; CAST.flip = true;
  assert.equal(cast('Lucy pulls with {her|his} hands. Lucy’s rope, Tom’s box, tomorrow.'), 'Tom pulls with his hands. Tom’s rope, Lucy’s box, tomorrow.');
  assert.ok(person(0, 0, 'short').includes(KIDS.long.shirt)); assert.equal(COL.short, KIDS.short.shirt);
  CAST.both = true; assert.equal(COL.short, KIDS.long.shirt); assert.equal(COL.long, KIDS.short.shirt);
  CAST.flip = CAST.both = false; assert.ok(person(0, 0, 'short').includes(KIDS.short.shirt));
});
test('every station says roughly since when people have used its machine, without a year', () => {
  for (const [l, { since }] of Object.entries(LANG)) {
    assert.ok(since.title); same(Object.keys(since), ['title', ...Object.keys(STATIONS)], l);
    for (const s of Object.keys(STATIONS)) {
      assert.ok(since[s].length === 2 && since[s].every(Boolean), `${l} ${s}`);
      assert.doesNotMatch(since[s].join(' '), /\b1[5-9]\d\d\b|\b20[1-9]\d\b/, `${l} ${s}: no exact year`);
    }
  }
});
