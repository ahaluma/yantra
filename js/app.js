// Shows the pages. Addresses: '#' is the map, '#parents' the page for parents, '#ramp' the start page of the station "ramp" and
// '#ramp-bike' its page "bike". A new station needs an entry in STATIONS, a start picture in COVERS
// (js/map.js), its words in lang/ and, for new pictures, a scene.
const STATIONS = {
  ramp: { daily: ['bike', 'stairs', 'mountain', 'box'], lab: ['compare', 'boards', 'strong', 'yard', 'train', 'wagon'], hidden: ['wedge', 'split', 'spiral', 'jack', 'find', 'notes'] },
  lever: { daily: ['door', 'tin', 'spanner', 'stone'], lab: ['changes', 'arm', 'pivot', 'seesaw', 'tight'], hidden: ['barrow', 'nut', 'turning', 'levernotes'] },
  crank: { daily: ['cart', 'step', 'tap', 'well'], lab: ['turned', 'winch', 'drum', 'far', 'roof'], hidden: ['spin', 'which', 'cranknotes'] },
  gears: { turn: ['mesh', 'row', 'ferris', 'ring'], size: ['teeth', 'driver', 'mill', 'between'], daily: ['clock', 'ways', 'gearnotes'] },
  belt: { turn: ['reach', 'cross', 'loop'], size: ['pulleys', 'hill', 'cogs', 'hoist'], daily: ['slip', 'links', 'beltnotes'] },
  rope: { daily: ['branch', 'fixed', 'loose'], lab: ['strands', 'tackle', 'count', 'piano'], hidden: ['elevator', 'hooks', 'ropenotes'] },
  motor: { need: ['limit', 'feed', 'plug'], lab: ['circuit', 'inside'], battery: ['battery', 'more', 'motornotes'] },
  power: { dynamo: ['dynamo', 'speed', 'makers'], wheel: ['steam', 'plants', 'turns'], whole: ['journey', 'powernotes'] },
  hydro: { push: ['press', 'hose'], strong: ['width', 'spots', 'carjack'], daily: ['digger', 'fluids', 'hydronotes'] },
  magnet: { test: ['attract', 'poles', 'through'], daily: ['hiding', 'magnetnotes'] },
  toycar: { look: ['peek', 'parts', 'missing'], turn: ['nail', 'flip', 'rotor'], drive: ['ninefold', 'gearbox', 'grip'], daily: ['uses', 'carnotes'] },
  cycle: { look: ['cycleparts', 'forceway'], ride: ['shift', 'freewheel', 'tyre'], safe: ['braking', 'balance'], daily: ['machines', 'bikenotes'] },
  crane: { look: ['cranepeek', 'moves'], strong: ['hoisting', 'strandtrial'], steady: ['counter', 'farout'], daily: ['mission', 'whichcrane', 'cranenotes'] },
  boat: { float: ['swimsink', 'clay', 'bathtub', 'overflow', 'uplift', 'cargo'], drive: ['rowing', 'drives', 'steer'], daily: ['sitting', 'shiplock', 'boatkinds', 'boatnotes'] },
};
const BOARDS = [1, 2, 3, 4];
/** Pages with numbered boards, poles or seats. The bench draws them and knows how a try ends. */
const TASKS = {
  boards: { bench: LIFT, boards: BOARDS }, strong: { bench: LIFT, load: 'pumpkins', can: 5, boards: [1, 2, 4] }, yard: { bench: LIFT, load: 'pumpkins', can: 5, space: 3.4, boards: [2, 3, 4] },
  arm: { bench: LEVER.arm, boards: BOARDS }, tight: { bench: LEVER.arm, load: 'pumpkins', can: 5, space: 3.4, boards: [2, 3, 4] }, seesaw: { bench: LEVER.seesaw, boards: [1, 2, 3] },
  winch: { bench: CRANK.well, boards: BOARDS }, roof: { bench: CRANK.well, can: 5, space: 3.4, boards: [2, 3, 4] },
  ferris: { bench: GEARS.ferris, boards: [2, 3, 4] }, mill: { bench: GEARS.mill, can: 5, boards: [1, 2, 3] }, hoist: { bench: BELT.hoist, boards: [1, 2, 3] },
  tackle: { bench: ROPE.tackle, boards: BOARDS }, piano: { bench: ROPE.tackle, load: 'piano', can: 5, space: 3.4, boards: [2, 3, 4] },
};
/** Experiments with two to four things to choose from. Without force the table only shows the result. */
const TRIALS = { split: HIDDEN.split, jack: HIDDEN.jack, train: TRAIN.one, wagon: TRAIN.two, pivot: LEVER.pivot, nut: LEVER.nut, drum: CRANK.drum, far: CRANK.far,
  row: GEARS.row, teeth: GEARS.teeth, driver: GEARS.driver, between: GEARS.between, cross: BELT.cross, loop: BELT.loop, pulleys: BELT.pulleys, cogs: BELT.cogs,
  feed: MOTOR.feed, circuit: MOTOR.circuit, more: MOTOR.more, speed: POWER.speed, plants: POWER.plants, press: HYDRO.press, width: HYDRO.width, digger: HYDRO.digger,
  poles: MAGNET.poles, through: MAGNET.through, missing: TOYCAR.missing, nail: TOYCAR.nail, flip: TOYCAR.flip, gearbox: TOYCAR.gearbox, grip: TOYCAR.grip, parts: TOYCAR.parts,
  cycleparts: CYCLE.parts, freewheel: CYCLE.freewheel, tyre: CYCLE.tyre, braking: CYCLE.braking, balance: CYCLE.balance,
  moves: CRANE.moves, strandtrial: CRANE.strands, counter: CRANE.counter, farout: CRANE.farout,
  clay: BOAT.clay, overflow: BOAT.overflow, uplift: BOAT.uplift, cargo: BOAT.cargo, drives: BOAT.drives, steer: BOAT.steer, sitting: BOAT.sitting };
/** Pages that show a scene of another page again. */
const FILMS = { compare: DAILY.box, changes: DAILY.stone, wedge: HIDDEN.wedge, spiral: HIDDEN.spiral, barrow: LEVER.barrow, turned: DAILY.well, spin: CRANK.spin, mesh: GEARS.mesh, ring: GEARS.ring, clock: GEARS.clock, reach: BELT.reach, slip: BELT.slip, fixed: ROPE.fixed, strands: DAILY.loose, elevator: ROPE.elevator,
  limit: MOTOR.limit, inside: MOTOR.inside, battery: MOTOR.battery, dynamo: POWER.dynamo, steam: POWER.steam, journey: POWER.journey, hose: HYDRO.hose, spots: HYDRO.spots, carjack: HYDRO.carjack, peek: TOYCAR.peek, rotor: TOYCAR.rotor, ninefold: TOYCAR.ninefold, forceway: CYCLE.path, cranepeek: CRANE.peek, hoisting: CRANE.hoisting, bathtub: BOAT.bathtub, rowing: BOAT.rowing, shiplock: BOAT.lock, ...DAILY };
const SORTS = { find: HIDDEN.find, turning: LEVER.turning, which: CRANK.which, ways: GEARS.ways, links: BELT.links, count: ROPE.count, hooks: ROPE.hooks, plug: MOTOR.plug, makers: POWER.makers, turns: POWER.turns, fluids: HYDRO.fluids, attract: MAGNET.attract, hiding: MAGNET.hiding, uses: TOYCAR.uses, shift: CYCLE.shift, machines: CYCLE.machines, mission: CRANE.mission, whichcrane: CRANE.which, swimsink: BOAT.floats, boatkinds: BOAT.kinds };
const NOTES = { notes: (w) => LIFT.draw({ board: 4, q: 8, plain: true, w }), levernotes: (w) => LEVER.arm.draw({ board: 4, q: 8, plain: true, w }), cranknotes: (w) => CRANK.well.draw({ board: 4, q: 8, plain: true, w }), gearnotes: GEARS.notes, beltnotes: BELT.notes, ropenotes: ROPE.notes, motornotes: MOTOR.notes, powernotes: POWER.notes, hydronotes: HYDRO.notes, magnetnotes: MAGNET.notes, carnotes: TOYCAR.notes, bikenotes: CYCLE.notes, cranenotes: CRANE.notes, boatnotes: BOAT.notes };

if (typeof document !== 'undefined') {
  /** The map keeps the title of index.html in every language, because search engines show it. */
  const TITLE = document.title;
  const $ = (id) => document.getElementById(id), calm = matchMedia('(prefers-reduced-motion: reduce)');
  const order = Object.entries(STATIONS).flatMap(([s, parts]) => Object.values(parts).flat().map((p) => `${s}-${p}`));
  const store = { get() { try { return JSON.parse(localStorage.getItem('yantra')) || []; } catch { return []; } }, add(id) { try { localStorage.setItem('yantra', JSON.stringify([...new Set([...this.get(), id])])); } catch {} } };
  const finds = () => Object.keys(SORTS[page].items);
  let id, sheet, station, page, words, S, clock = 0, begun = 0, frame = 0;

  const button = (act, value, label, ico, cls = '') => `<button data-act="${act}" data-value="${value}" class="${cls}">${ico ? icon(ico) : ''}<span>${label}</span></button>`;
  const say = (s) => `<p>${s}</p>`;
  const finish = () => store.add(id);
  /** Pages that look at the same scene again: the children keep their parts. */
  const AGAIN = { compare: 'box', changes: 'stone', turned: 'well', strands: 'loose' }, parts = {}, drawn = [];
  /** Draws lots for who plays which part on this page, but never the same way more than twice running. */
  const drawLots = () => {
    CAST.both = !!page && ['pair', 'compare'].includes(words.kind) || ['wedge', 'fixed', 'hose'].includes(page);
    if (!page) { CAST.flip = false; return; }
    const [a, b] = drawn.slice(-2);
    CAST.flip = AGAIN[page] in parts ? parts[AGAIN[page]] : drawn.length > 1 && a === b ? !a : Math.random() < 0.5;
    parts[page] = CAST.flip; drawn.push(CAST.flip);
  };

  // ---------------------------------------------------------------- the picture
  const paint = () => {
    const tag = { ...t('tags'), ...words?.tags }, scene = t('scene');
    let s;
    if (!station) s = '';
    else if (!id) { const c = COVERS[station]; s = c.draw(calm.matches || !c.T ? c.still : clock % (c.T + 1.5), scene); }
    else if (FILMS[page]) s = FILMS[page].draw(clock, tag);
    else if (words.kind === 'trial') s = TRIALS[page].draw({ size: S.size, q: clock, w: { ...scene, count: words.count } });
    else if (words.kind === 'sort') s = SORTS[page].draw(finds()[S.at], S.sort, clock);
    else if (words.kind === 'notes') s = NOTES[page](scene);
    else s = TASKS[page].bench.draw({ ...TASKS[page], board: S.board, q: clock, w: scene });
    $('scene').innerHTML = DEFS + s;
  };
  /** Runs the picture for n seconds, then calls then(). */
  function run(n, then) {
    cancelAnimationFrame(frame);
    if (calm.matches && n !== Infinity) { clock = n; paint(); return then?.(); }
    begun = performance.now();
    const tick = (now) => {
      clock = Math.max(0.001, Math.min(n, (now - begun) / 1000));
      paint();
      if (clock < n) frame = requestAnimationFrame(tick); else then?.();
    };
    frame = requestAnimationFrame(tick);
  }

  // ---------------------------------------------------------------- the words beside it
  /** The girl always comes first, so the answer is not always in the same place. */
  const girlFirst = () => (CAST.flip ? ['long', 'short'] : ['short', 'long']);
  const bars = (d) => `<dl class="bars">${[['force', d.force], ['way', d.way], ['time', d.way]].map(([k, v]) => `<div><dt>${icon(k)}${t(`ui.${k}`)}</dt>${girlFirst().map((x) => `<dd class="${x}" style="--n:${(v[x] * 100).toFixed(0)}%"><i></i><span>${t(`names.${x}`)}</span></dd>`).join('')}</div>`).join('')}</dl>`;
  const bottles = (n) => `<span class="bottles" role="img" aria-label="${n}">${'<i></i>'.repeat(n)}</span><b>${n}</b>`;
  /** Scenes that play by themselves when the page opens, and their length. */
  const film = () => FILMS[page].T + 0.6;
  /** A question to think about, with one right answer. */
  const goal = (k) => (k === 'force' ? 'less' : 'more');
  const think = (k) => `<section class="ask"><h2><span>${k.ask}</span></h2><div class="two">${Object.entries(k.options).map(([o, s]) => `<button data-act="think" data-value="${o}" aria-pressed="${S.think === o}"><span>${s}</span></button>`).join('')}</div>${S.think ? say(S.think === k.right ? k.yes : k.no) : ''}</section>`;
  const VIEWS = {
    // Once there is an answer the introduction makes room for it
    watch: () => `${S.think ? '' : say(words.what)}<div class="row">${button('replay', '', t('ui.again'), 'again')}</div>${think(words.think)}${S.think === words.think.right ? `<p class="lead">${words.end}</p>` : ''}`,
    trial: () => {
      const e = TRIALS[page], all = e.sizes.every((x) => S.seen.includes(x));
      return `${S.over ? `<p class="lead">${words.say[S.size]}</p>` : `${say(words.what)}<h2>${words.ask}</h2>`}<div class="${['two', 'three', 'four'][e.sizes.length - 2]}">${e.sizes.map((x) => `<button class="slim ${e.icon ? 'tall' : ''}" data-act="size" data-value="${x}" aria-pressed="${S.size === x}">${e.icon ? e.icon(x) : ''}<span>${words.options[x]}</span></button>`).join('')}</div>
        <table><thead><tr><th>${words.table}</th>${e.force ? `<th>${icon('force')}${t('ui.force')}</th>` : ''}<th>${words.count}</th></tr></thead><tbody>${e.sizes.map((x) => `<tr class="${S.size === x ? 'on' : ''}"><th>${words.options[x]}</th>${S.seen.includes(x) ? `${e.force ? `<td><span class="meter" style="--n:${(e.force[x] * 100).toFixed(0)}%"></span></td>` : ''}<td>${e.cell ? e.cell(x, words) : e.works ? (e.works(x) ? t('ui.seconds', { n: e.LENGTH[x] }) : words.fail) : `<b>${e.count[x]}</b>`}</td>` : `${e.force ? '<td>?</td>' : ''}<td>?</td>`}</tr>`).join('')}</tbody></table>
        ${all && (S.over || S.think) ? `<p class="lead">${words.found}</p>${think(words.think)}` : ''}`;
    },
    sort: () => {
      const list = finds(), k = list[S.at], w = words.items[k], right = S.sort === SORTS[page].items[k], last = S.at === list.length - 1;
      return `${S.at || S.sort ? '' : say(words.what)}<h2>${w.ask}</h2><div class="${SORTS[page].kinds.length === 2 ? 'two' : 'three'}">${SORTS[page].kinds.map((x) => `<button class="slim tall" data-act="sort" data-value="${x}" aria-pressed="${S.sort === x}" ${right && S.sort !== x ? 'disabled' : ''}>${icon(x)}<span>${words.kinds[x]}</span></button>`).join('')}</div>${S.sort ? (right ? `<p class="lead">${w.yes}</p>${last ? say(words.end) : `<div class="row">${button('item', '', words.next, 'next')}</div>`}` : say(words.no[S.sort] || words.no.any)) : ''}<p class="small">${words.at.replace('{n}', S.at + 1).replace('{all}', list.length)}</p>`;
    },
    pair: () => {
      // While the children are on their way the question stays, with the child's guess
      if (!S.over) return `${say(words.what)}<h2>${words.ask}</h2><div class="choice">${girlFirst().map((o) => `<button data-act="pick" data-value="${o}" class="${o}" ${S.pick ? 'disabled' : ''} aria-pressed="${S.pick === o}"><span>${words.options[o]}</span></button>`).join('')}</div>`;
      return `<p class="lead">${words.say[S.pick]}</p>${bars(DAILY[page])}${say(words.why)}<div class="row">${button('replay', '', t('ui.again'), 'again')}</div>`;
    },
    compare: () => {
      const items = Object.entries(words.items), all = items.every(([k]) => S[k] === goal(k));
      return `${say(words.what)}<div class="row">${button('replay', '', t('ui.again'), 'again')}</div>${items.map(([k, w]) => {
        const right = S[k] === goal(k);
        return `<section class="ask"><h2>${icon(k)}<span>${w.ask}</span></h2><div class="two">${Object.entries(w.options).map(([o, s]) => `<button data-act="answer" data-value="${k}/${o}" aria-pressed="${S[k] === o}" ${right && S[k] !== o ? 'disabled' : ''}>${right && S[k] === o ? icon('done') : ''}<span>${s}</span></button>`).join('')}</div>${S[k] ? say(right ? w.yes : w.no) : ''}</section>`;
      }).join('')}${all ? `<p class="lead">${words.end}</p>` : ''}`;
    },
    boards: () => {
      const all = BOARDS.every((b) => S.seen.includes(b));
      return `${S.over ? `<p class="lead">${words.say[S.board]}</p>` : `${say(words.what)}<h2>${words.ask}</h2>`}<div class="four">${BOARDS.map((b) => `<button class="slim" data-act="board" data-value="${b}" aria-pressed="${S.board === b}"><span>${words.options[b]}</span></button>`).join('')}</div>
        <table><thead><tr><th>${words.table.board}</th>${['force', 'way', 'time'].map((x) => `<th>${icon(x)}${t(`ui.${x}`)}</th>`).join('')}</tr></thead><tbody>${BOARDS.map((b) => `<tr class="${S.board === b ? 'on' : ''}"><th>${words.row[b]}</th>${S.seen.includes(b) ? `<td>${bottles(SIM.bottles(b))}</td><td>${words.way ? words.way[b] : t('ui.metres', { n: b })}</td><td>${t('ui.seconds', { n: SIM.seconds(b) })}</td>` : '<td>?</td><td>?</td><td>?</td>'}</tr>`).join('')}</tbody></table>
        ${all && (S.over || S.think) ? `<p class="lead">${words.found}</p>${think(words.think)}` : ''}`;
    },
    task: () => {
      const works = S.over && TASKS[page].bench.outcome(S.board, TASKS[page]) === 'works';
      return `${S.over ? `<p class="lead">${words.say[S.board]}</p>${works ? '' : say(t('ui.other'))}` : say(words.what)}<h2>${words.ask}</h2><div class="stack">${TASKS[page].boards.map((b) => `<button data-act="board" data-value="${b}" aria-pressed="${S.board === b}">${works && S.board === b ? icon('done') : ''}<span>${words.options[b]}</span></button>`).join('')}</div>`;
    },
    notes: () => `${say(words.what)}<ul class="swap">${Object.entries(words.swap).map(([k, s]) => `<li>${icon(k)}<span>${s}</span></li>`).join('')}</ul>${say(words.possible)}${say(words.family)}<h2>${t('ui.observe')}</h2><ul class="observe">${words.observe.map((s) => `<li>${icon('observe')}<span>${s}</span></li>`).join('')}</ul>${words.care ? say(words.care) : ''}`,
  };
  const pagesOf = (s) => Object.values(STATIONS[s]).flat().map((p) => `${s}-${p}`);
  const progress = (s) => { const done = store.get(), all = pagesOf(s), n = all.filter((x) => done.includes(x)).length; return { done, all: all.length, n, next: all.find((x) => !done.includes(x)) || all[0] }; };
  /** Links to the main site: the page about Yantra in the chosen language, the imprint and the privacy page. The imprint and the privacy page stand there once for all games, in German only. */
  const SITE = 'https://ahaluma.org/';
  const legal = () => `<nav class="legal">${[[`${I18N.code === 'de' ? '' : `${I18N.code}/`}yantra/`, 'about'], ['impressum.html', 'imprint'], ['datenschutz.html', 'privacy']].map(([file, k]) => `<a href="${SITE}${file}">${t(`legal.${k}`)}</a>`).join('')}</nav>`;
  /** The map: all stations along a way. A ring around each picture fills up, the girl stands where the child was last. */
  const map = () => {
    const names = Object.keys(STATIONS), box = $('panel'), head = box.clientWidth < 560 ? 116 : 90;
    const l = MAP.layout(names.length, box.clientWidth, box.clientHeight - head - 96), here = names.includes(store.get().at(-1)?.split('-')[0]) ? store.get().at(-1).split('-')[0] : names[0];
    return `<header><h1>${t('home.title')}</h1><p>${t('home.lead')}</p></header><div id="map" style="height:${l.height.toFixed(0)}px;--d:${l.size.toFixed(0)}px;--w:${l.cw.toFixed(1)}px"><svg class="land" aria-hidden="true" width="100%" height="100%">${MAP.land(l)}</svg><ol>${names.map((s, i) => {
      const { n, all } = progress(s), { x, y } = l.spots[i];
      return `<li><a class="place" href="#${s}" style="left:${x.toFixed(1)}px;top:${(y - l.size / 2).toFixed(1)}px;--n:${((n / all) * 100).toFixed(0)}%" aria-label="${i + 1}. ${t(`stations.${s}.name`)}, ${t('ui.count', { n, all })}"><span class="ring">${MAP.cover(s, t('scene'))}</span><b class="nr ${n === all ? 'full' : ''}">${n === all ? icon('done') : i + 1}</b>${s === here ? `<svg class="here" viewBox="-20 -66 40 70" aria-hidden="true">${person(0, 0, 'short', { hands: [[-8, -26], [17, -52]] })}</svg>` : ''}<span class="name">${t(`stations.${s}.name`)}</span></a></li>`;
    }).join('')}</ol></div><footer><a href="#parents">${icon('parents')}<span>${t('parents.title')}</span></a><label>${icon('language')}<select id="language" aria-label="${Object.values(LANG).map((l) => l.ui.language).join(', ')}">${Object.entries(LANG).map(([k, l]) => `<option value="${k}" lang="${k}"${k === I18N.code ? ' selected' : ''}>${l.ui.language}</option>`).join('')}</select></label>${legal()}</footer>`;
  };
  /** The page for parents: a letter without a picture, and what there is to discover at every station. */
  const parents = () => {
    const w = t('parents'), vars = { stations: Object.keys(STATIONS).length, pages: order.length };
    const parts = w.parts.map(([title, ...text]) => `<h2>${title}</h2>${text.map((s) => say(s.replace(/\{(\w+)\}/g, (_, k) => vars[k]))).join('')}`);
    // Only a language that still needs readers who know it well has a note
    const [head, ...rest] = I18N.own('parents.note') || [], note = head ? `<div class="note"><h2>${head}</h2>${rest.map((s) => `<p>${s}</p>`).join('')}</div>` : '';
    return `<h1>${w.title}</h1><p class="lead">${w.lead}</p>${note}${parts.slice(0, 3).join('')}<h2>${w.learnTitle}</h2><ul class="learn">${Object.keys(STATIONS).map((s) => `<li><a href="#${s}">${MAP.cover(s, t('scene'))}<span><b>${t(`stations.${s}.name`)}</b> ${w.learn[s]}</span></a></li>`).join('')}</ul>${parts.slice(3).join('')}${legal()}`;
  };
  /** The start page of one station: its picture, what it is about and all its pages. */
  const start = () => {
    const { done, all, n } = progress(station), [age, story] = t(`since.${station}`);
    return `<h1>${t(`stations.${station}.name`)}</h1><p class="lead">${t(`stations.${station}.what`)}</p><section class="note"><h2>${icon('since')}<span>${t('since.title')}</span></h2><p class="lead">${age}</p><p>${story}</p></section><p class="count"><span class="bar" style="--n:${((n / all) * 100).toFixed(0)}%"></span>${t('ui.count', { n, all })}</p>${Object.entries(STATIONS[station]).map(([k, list]) => `<h2>${t(`parts.${station}.${k}`)}</h2><ul class="list">${list.map((p) => `<li><a href="#${station}-${p}">${icon(p)}<span>${t(`pages.${p}.name`)}</span>${done.includes(`${station}-${p}`) ? `<em>${icon('done')}${t('ui.done')}</em>` : ''}</a></li>`).join('')}</ul>`).join('')}`;
  };

  // ---------------------------------------------------------------- reading aloud
  const voice = window.speechSynthesis;
  let reading = false;
  /** The voice for this language. A Hindi voice can read Nepali as well, both use the same letters. A device that does not list its voices gets the benefit of the doubt. */
  const speaker = () => {
    const all = voice?.getVoices() || [], find = (code) => all.find((v) => v.lang.toLowerCase().startsWith(code));
    return all.length ? find(I18N.code) || (I18N.code === 'ne' && find('hi')) || null : voice && { lang: I18N.code };
  };
  const hush = () => { reading = false; voice?.cancel(); };
  function read() {
    if (reading) { hush(); return bar(); }
    const u = new SpeechSynthesisUtterance([...$('text').querySelectorAll('h1,h2,h3,p,#map .name,#panel li:not(#map li),button')].filter((e) => !e.matches('[data-act="replay"]')).map((e) => e.innerText.trim().replace(/([^.!?…:।])$/, '$1.')).join(' '));
    const who = speaker(); u.lang = who.lang; if (who.name) u.voice = who;
    u.rate = 0.9;
    u.onend = u.onerror = () => { reading = false; bar(); };
    reading = true; voice.cancel(); voice.speak(u); bar();
  }

  // ---------------------------------------------------------------- putting it together
  function bar() {
    const i = order.indexOf(id);
    $('bar').hidden = !station && !sheet;
    $('read').hidden = !speaker();
    $('read').innerHTML = `${icon(reading ? 'stop' : 'read')}<span>${t(reading ? 'ui.stop' : 'ui.read')}</span>`;
    const link = (to, k, cls = '') => `<a href="#${to}" class="${cls}">${k === 'next' ? '' : icon(ICONS[k] ? k : 'go')}<span>${t(`ui.${k}`)}</span>${k === 'next' ? icon(k) : ''}</a>`;
    if (sheet) { $('bar').innerHTML = `${link('', 'home')}${link('', 'back')}`; return; }
    if (!station) return;
    if (!id) { const { n, all, next } = progress(station); $('bar').innerHTML = `${link('', 'home')}${link('', 'back')}<span class="dots"></span>${link(next, n && n < all ? 'resume' : 'begin', 'go')}`; return; }
    // Before the first page and after the last one comes the start page of a station. The dots count the pages of this part only
    const names = Object.keys(STATIONS), mine = pagesOf(station), part = Object.values(STATIONS[station]).find((p) => p.includes(page)), at = part.indexOf(page);
    const before = id === mine[0] ? station : order[i - 1], after = id === mine.at(-1) ? names[names.indexOf(station) + 1] : order[i + 1];
    $('bar').innerHTML = `${link('', 'home')}${link(before, 'back')}<span class="dots" role="img" aria-label="${t('ui.page', { n: at + 1, all: part.length })}">${part.map((_, n) => `<i class="${n === at ? 'on' : n < at ? 'was' : ''}"></i>`).join('')}</span>${after ? link(after, 'next', 'go') : link('', 'home', 'go')}`;
  }
  function show(focus) {
    $('text').innerHTML = id ? `<h1>${words.name}</h1>${VIEWS[words.kind]()}` : station ? start() : sheet ? parents() : map();
    if (focus) { const e = $('text').querySelector(`[data-act="${focus.act}"][data-value="${focus.value}"]`); e?.focus({ preventScroll: true }); }
    bar();
  }
  function open() {
    cancelAnimationFrame(frame); hush();
    const want = location.hash.slice(1);
    id = order.includes(want) ? want : null; sheet = want === 'parents';
    const from = station;
    station = id ? id.split('-')[0] : Object.hasOwn(STATIONS, want) ? want : null;
    page = id?.split('-')[1]; words = id && t(`pages.${page}`);
    drawLots(); words = id && t(`pages.${page}`);
    S = { seen: [], at: 0 }; clock = 0;
    document.body.className = station ? 'page' : sheet ? 'sheet' : 'home';
    document.body.classList.toggle('flip', CAST.flip && CAST.both);
    document.title = station ? `${id ? words.name : t(`stations.${station}.name`)} · Yantra` : sheet ? `${t('parents.title')} · Yantra` : TITLE;
    show(); paint(); $('text').scrollTop = 0; $('panel').scrollTop = 0; $('stage').style.top = '';
    if (!station) $('panel').querySelector(`.place[href="#${from}"]`)?.scrollIntoView({ block: 'center' });
    else if (!id) { if (!calm.matches && COVERS[station].T) run(Infinity); }
    else if (['compare', 'watch'].includes(words.kind)) run(film());
    else if (TRIALS[page]?.intro) run(TRIALS[page].intro);
    else if (words.kind === 'notes') finish();
  }
  const ACTS = {
    pick(v) { S.pick = v; S.over = false; run(film(), () => { S.over = true; finish(); show(); $('panel').scrollTop = 0; }); },
    replay() { run(film()); },
    answer(v) { const [k, o] = v.split('/'); S[k] = o; if (Object.keys(words.items).every((x) => S[x] === goal(x))) finish(); },
    board(v) {
      const b = +v, limits = TASKS[page], { bench } = limits;
      S.board = b; S.over = false;
      run(bench.length(b, limits), () => {
        S.over = true;
        if (words.kind === 'boards') { S.seen = [...new Set([...S.seen, b])]; if (S.seen.length === BOARDS.length) finish(); } else if (bench.outcome(b, limits) === 'works') finish();
        const had = document.activeElement?.dataset;
        show(had?.act ? { ...had } : null); $('panel').scrollTop = 0;
      });
    },
    think(v) { S.think = v; if (words.kind === 'watch' && v === words.think.right) finish(); },
    size(v) {
      const e = TRIALS[page];
      S.size = v; S.over = false;
      run(e.length ? e.length(v) : e.count[v] * e.seconds, () => {
        S.over = true; S.seen = [...new Set([...S.seen, v])];
        if (S.seen.length === e.sizes.length) finish();
        const had = document.activeElement?.dataset;
        show(had?.act ? { ...had } : null); $('panel').scrollTop = 0;
      });
    },
    sort(v) {
      const e = SORTS[page];
      S.sort = v;
      if (e.T && v === e.items[finds()[S.at]]) run(e.T); else { cancelAnimationFrame(frame); clock = 0; paint(); }
      if (S.at === finds().length - 1 && v === e.items[finds()[S.at]]) finish();
    },
    item() { cancelAnimationFrame(frame); clock = 0; S.at++; S.sort = null; paint(); $('panel').scrollTop = 0; },
  };
  $('panel').addEventListener('click', (e) => {
    const b = e.target.closest('button[data-act]');
    if (!b) return;
    if (reading) hush();
    const { act, value } = b.dataset;
    ACTS[act](value);
    if (act !== 'replay') show({ act, value });
  });
  $('panel').addEventListener('change', (e) => {
    if (e.target.id !== 'language') return;
    hush(); I18N.choose(e.target.value); show(); $('language').focus({ preventScroll: true });
  });
  $('read').addEventListener('click', read);
  voice?.addEventListener?.('voiceschanged', bar);
  // Without a picture the button for reading aloud scrolls away with the page
  const follow = () => { $('stage').style.top = station ? '' : `${-$('panel').scrollTop}px`; };
  $('panel').addEventListener('scroll', follow);
  addEventListener('hashchange', open);
  addEventListener('resize', () => { if (!station && !sheet) show(); });
  // Offline after the first visit. Opened as a file there is no service worker
  if (location.protocol.startsWith('http')) navigator.serviceWorker?.register('sw.js').catch(() => {});
  I18N.start();
  open();
}
