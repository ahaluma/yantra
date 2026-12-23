// Run with: node --test
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import vm from 'node:vm';

const root = new URL('..', import.meta.url), read = (f) => readFileSync(new URL(f, root), 'utf8');
const scripts = [...read('index.html').matchAll(/src="(.*?\.js)"/g)].map((m) => m[1]);
const { LANG, SIM, DAILY, LIFT, HIDDEN, TRAIN, LEVER, CRANK, STATIONS, TASKS, TRIALS, FILMS, SORTS, NOTES, BOARDS, ICONS } = vm.runInNewContext(`${scripts.map(read).join('\n')}\n;({ LANG, SIM, DAILY, LIFT, HIDDEN, TRAIN, LEVER, CRANK, STATIONS, TASKS, TRIALS, FILMS, SORTS, NOTES, BOARDS, ICONS })`);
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
    if (w.kind === 'notes') clean(NOTES[p](de.scene), p);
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
test('every language has the keys of German, and every file the page names is there', () => {
  const flat = (o, at = '') => Object.entries(o).flatMap(([k, v]) => (typeof v === 'object' ? flat(v, `${at}${k}.`) : [at + k]));
  for (const f of readdirSync(new URL('lang/', root))) { assert.ok(scripts.includes(`lang/${f}`), f); same(flat(LANG[f.slice(0, -3)]), flat(de), f); }
  for (const m of read('index.html').matchAll(/(?:src|href)="(.*?)"/g)) assert.ok(existsSync(new URL(m[1], root)), m[1]);
  for (const m of read('css/style.css').matchAll(/url\('\.\.\/(.*?)'\)/g)) assert.ok(existsSync(new URL(m[1], root)), m[1]);
});
