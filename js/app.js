// Shows the pages. Addresses: '#' is the start page, '#ramp-bike' the page "bike" of the station "ramp".
// A new station needs an entry in STATIONS, its words in lang/ and, for new pictures, a scene.
const STATIONS = { ramp: { daily: ['bike', 'stairs', 'mountain', 'box'], lab: ['compare', 'boards', 'strong', 'yard', 'train', 'wagon'], hidden: ['wedge', 'split', 'spiral', 'jack', 'find', 'notes'] } };
const TASKS = { strong: { load: 'pumpkins', can: 5, boards: [1, 2, 4] }, yard: { load: 'pumpkins', can: 5, space: 3.4, boards: [2, 3, 4] } };
/** Experiments with three or four sizes to choose from. */
const TRIALS = { split: HIDDEN.split, jack: HIDDEN.jack, train: TRAIN.one, wagon: TRAIN.two };
const BOARDS = [1, 2, 3, 4];

if (typeof document !== 'undefined') {
  const $ = (id) => document.getElementById(id), calm = matchMedia('(prefers-reduced-motion: reduce)');
  const order = Object.entries(STATIONS).flatMap(([s, parts]) => Object.values(parts).flat().map((p) => `${s}-${p}`));
  const store = { get() { try { return JSON.parse(localStorage.getItem('yantra')) || []; } catch { return []; } }, add(id) { try { localStorage.setItem('yantra', JSON.stringify([...new Set([...this.get(), id])])); } catch {} } };
  const finds = Object.keys(HIDDEN.find.items);
  let id, page, words, S, clock = 0, begun = 0, frame = 0;

  const button = (act, value, label, ico, cls = '') => `<button data-act="${act}" data-value="${value}" class="${cls}">${ico ? icon(ico) : ''}<span>${label}</span></button>`;
  const say = (s) => `<p>${s}</p>`;
  const finish = () => store.add(id);

  // ---------------------------------------------------------------- the picture
  const paint = () => {
    const tag = t('tags'), scene = t('scene');
    let s;
    if (!id) s = LIFT.draw({ board: 3, q: calm.matches ? 3 : (clock % 9), plain: true, w: scene });
    else if (words.kind === 'pair') s = DAILY[page].draw(clock, tag);
    else if (words.kind === 'compare') s = DAILY.box.draw(clock, tag);
    else if (words.kind === 'watch') s = HIDDEN[page].draw(clock, tag);
    else if (words.kind === 'trial') s = TRIALS[page].draw({ size: S.size, q: clock, w: { ...scene, count: words.count } });
    else if (words.kind === 'sort') s = HIDDEN.find.draw(finds[S.at]);
    else if (words.kind === 'notes') s = LIFT.draw({ board: 4, q: 8, plain: true, w: scene });
    else s = LIFT.draw({ ...TASKS[page], board: S.board, q: clock, w: scene });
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
  const bars = (d) => `<dl class="bars">${[['force', d.force], ['way', d.way], ['time', d.way]].map(([k, v]) => `<div><dt>${icon(k)}${t(`ui.${k}`)}</dt>${['short', 'long'].map((x) => `<dd class="${x}" style="--n:${(v[x] * 100).toFixed(0)}%"><i></i><span>${x === 'short' ? 'Mira' : 'Tashi'}</span></dd>`).join('')}</div>`).join('')}</dl>`;
  const bottles = (n) => `<span class="bottles" role="img" aria-label="${n}">${'<i></i>'.repeat(n)}</span><b>${n}</b>`;
  /** Scenes that play by themselves when the page opens, and their length. */
  const film = () => ({ compare: DAILY.box, watch: HIDDEN[page], pair: DAILY[page] })[words.kind].T + 0.6;
  /** A question to think about, with one right answer. */
  const think = (k) => `<section class="ask"><h2><span>${k.ask}</span></h2><div class="two">${Object.entries(k.options).map(([o, s]) => `<button data-act="think" data-value="${o}" aria-pressed="${S.think === o}"><span>${s}</span></button>`).join('')}</div>${S.think ? say(S.think === k.right ? k.yes : k.no) : ''}</section>`;
  const VIEWS = {
    // Once there is an answer the introduction makes room for it
    watch: () => `${S.think ? '' : say(words.what)}<div class="row">${button('replay', '', t('ui.again'), 'again')}</div>${think(words.think)}${S.think === words.think.right ? `<p class="lead">${words.end}</p>` : ''}`,
    trial: () => {
      const e = TRIALS[page], all = e.sizes.every((x) => S.seen.includes(x));
      return `${S.over ? `<p class="lead">${words.say[S.size]}</p>` : `${say(words.what)}<h2>${words.ask}</h2>`}<div class="${e.sizes.length === 4 ? 'four' : 'three'}">${e.sizes.map((x) => `<button class="slim ${e.icon ? 'tall' : ''}" data-act="size" data-value="${x}" aria-pressed="${S.size === x}">${e.icon ? e.icon(x) : ''}<span>${words.options[x]}</span></button>`).join('')}</div>
        <table><thead><tr><th>${words.table}</th><th>${icon('force')}${t('ui.force')}</th><th>${words.count}</th></tr></thead><tbody>${e.sizes.map((x) => `<tr class="${S.size === x ? 'on' : ''}"><th>${words.options[x]}</th>${S.seen.includes(x) ? `<td><span class="meter" style="--n:${(e.force[x] * 100).toFixed(0)}%"></span></td><td>${e.works ? (e.works(x) ? t('ui.seconds', { n: e.LENGTH[x] }) : words.fail) : `<b>${e.count[x]}</b>`}</td>` : '<td>?</td><td>?</td>'}</tr>`).join('')}</tbody></table>
        ${all && (S.over || S.think) ? `<p class="lead">${words.found}</p>${think(words.think)}` : ''}`;
    },
    sort: () => {
      const k = finds[S.at], w = words.items[k], right = S.sort === HIDDEN.find.items[k], last = S.at === finds.length - 1;
      return `${S.at || S.sort ? '' : say(words.what)}<h2>${w.ask}</h2><div class="three">${HIDDEN.find.kinds.map((x) => `<button class="slim tall" data-act="sort" data-value="${x}" aria-pressed="${S.sort === x}" ${right && S.sort !== x ? 'disabled' : ''}>${icon(x)}<span>${words.kinds[x]}</span></button>`).join('')}</div>${S.sort ? (right ? `<p class="lead">${w.yes}</p>${last ? say(words.end) : `<div class="row">${button('item', '', words.next, 'next')}</div>`}` : say(words.no[S.sort])) : ''}<p class="small">${words.at.replace('{n}', S.at + 1).replace('{all}', finds.length)}</p>`;
    },
    pair: () => {
      // While the children are on their way the question stays, with the child's guess
      if (!S.over) return `${say(words.what)}<h2>${words.ask}</h2><div class="choice">${['short', 'long'].map((o) => `<button data-act="pick" data-value="${o}" class="${o}" ${S.pick ? 'disabled' : ''} aria-pressed="${S.pick === o}"><span>${words.options[o]}</span></button>`).join('')}</div>`;
      return `<p class="lead">${words.say[S.pick]}</p>${bars(DAILY[page])}${say(words.why)}<div class="row">${button('replay', '', t('ui.again'), 'again')}</div>`;
    },
    compare: () => {
      const items = Object.entries(words.items), all = items.every(([k]) => S[k] === (k === 'force' ? 'less' : 'more'));
      return `${say(words.what)}<div class="row">${button('replay', '', t('ui.again'), 'again')}</div>${items.map(([k, w]) => {
        const right = S[k] === (k === 'force' ? 'less' : 'more');
        return `<section class="ask"><h2>${icon(k)}<span>${w.ask}</span></h2><div class="two">${Object.entries(w.options).map(([o, s]) => `<button data-act="answer" data-value="${k}/${o}" aria-pressed="${S[k] === o}" ${right && S[k] !== o ? 'disabled' : ''}>${right && S[k] === o ? icon('done') : ''}<span>${s}</span></button>`).join('')}</div>${S[k] ? say(right ? w.yes : w.no) : ''}</section>`;
      }).join('')}${all ? `<p class="lead">${words.end}</p>` : ''}`;
    },
    boards: () => {
      const all = BOARDS.every((b) => S.seen.includes(b));
      return `${S.over ? `<p class="lead">${words.say[S.board]}</p>` : `${say(words.what)}<h2>${words.ask}</h2>`}<div class="four">${BOARDS.map((b) => `<button class="slim" data-act="board" data-value="${b}" aria-pressed="${S.board === b}"><span>${words.options[b]}</span></button>`).join('')}</div>
        <table><thead><tr><th>${words.table.board}</th>${['force', 'way', 'time'].map((x) => `<th>${icon(x)}${t(`ui.${x}`)}</th>`).join('')}</tr></thead><tbody>${BOARDS.map((b) => `<tr class="${S.board === b ? 'on' : ''}"><th>${words.row[b]}</th>${S.seen.includes(b) ? `<td>${bottles(SIM.bottles(b))}</td><td>${t('ui.metres', { n: b })}</td><td>${t('ui.seconds', { n: SIM.seconds(b) })}</td>` : '<td>?</td><td>?</td><td>?</td>'}</tr>`).join('')}</tbody></table>
        ${all && (S.over || S.think) ? `<p class="lead">${words.found}</p>${think(words.think)}` : ''}`;
    },
    task: () => {
      const works = S.over && SIM.outcome(S.board, TASKS[page]) === 'works';
      return `${S.over ? `<p class="lead">${words.say[S.board]}</p>${works ? '' : say(t('ui.other'))}` : say(words.what)}<h2>${words.ask}</h2><div class="stack">${TASKS[page].boards.map((b) => `<button data-act="board" data-value="${b}" aria-pressed="${S.board === b}">${works && S.board === b ? icon('done') : ''}<span>${words.options[b]}</span></button>`).join('')}</div>`;
    },
    notes: () => `${say(words.what)}<ul class="swap">${Object.entries(words.swap).map(([k, s]) => `<li>${icon(k)}<span>${s}</span></li>`).join('')}</ul>${say(words.possible)}${say(words.family)}<h2>${words.home.name}</h2>${say(words.home.need)}<ol>${words.home.steps.map((s) => `<li>${s}</li>`).join('')}</ol>${say(words.home.look)}${say(words.find)}`,
  };
  const home = () => {
    const done = store.get(), next = order.find((x) => !done.includes(x)) || order[0];
    return `<h1>${t('home.title')}</h1><p class="lead">${t('home.lead')}</p>${Object.entries(STATIONS).map(([s, parts]) => `<h2>${t(`stations.${s}.name`)}</h2>${say(t(`stations.${s}.what`))}<div class="row"><a class="go" href="#${next}">${icon('go')}<span>${t(done.length ? 'ui.resume' : 'ui.begin')}</span></a></div>${Object.entries(parts).map(([k, list]) => `<h3>${t(`parts.${k}`)}</h3><ul class="list">${list.map((p) => `<li><a href="#${s}-${p}">${icon(p)}<span>${t(`pages.${p}.name`)}</span>${done.includes(`${s}-${p}`) ? `<em>${icon('done')}${t('ui.done')}</em>` : ''}</a></li>`).join('')}</ul>`).join('')}`).join('')}`;
  };

  // ---------------------------------------------------------------- reading aloud
  const voice = window.speechSynthesis;
  let reading = false;
  const hush = () => { reading = false; voice?.cancel(); };
  function read() {
    if (reading) { hush(); return bar(); }
    const u = new SpeechSynthesisUtterance([...$('text').querySelectorAll('h1,h2,h3,p,li,button')].filter((e) => !e.matches('[data-act="replay"]')).map((e) => e.innerText.trim().replace(/([^.!?…:])$/, '$1.')).join(' '));
    u.lang = I18N.code; u.rate = 0.9;
    u.onend = u.onerror = () => { reading = false; bar(); };
    reading = true; voice.cancel(); voice.speak(u); bar();
  }

  // ---------------------------------------------------------------- putting it together
  function bar() {
    const i = order.indexOf(id);
    $('bar').hidden = !id;
    $('read').hidden = !voice;
    $('read').innerHTML = `${icon(reading ? 'stop' : 'read')}<span>${t(reading ? 'ui.stop' : 'ui.read')}</span>`;
    if (!id) return;
    // The dots count the pages of this part only
    const part = Object.values(STATIONS[id.split('-')[0]]).find((p) => p.includes(page)), at = part.indexOf(page);
    const link = (to, k, cls = '') => `<a href="#${to}" class="${cls}">${k === 'next' ? '' : icon(k)}<span>${t(`ui.${k}`)}</span>${k === 'next' ? icon(k) : ''}</a>`;
    $('bar').innerHTML = `${link('', 'home')}${link(order[i - 1] || '', 'back')}<span class="dots" role="img" aria-label="${t('ui.page', { n: at + 1, all: part.length })}">${part.map((_, n) => `<i class="${n === at ? 'on' : n < at ? 'was' : ''}"></i>`).join('')}</span>${order[i + 1] ? link(order[i + 1], 'next', 'go') : link('', 'home', 'go')}`;
  }
  function show(focus) {
    $('text').innerHTML = id ? `<h1>${words.name}</h1>${VIEWS[words.kind]()}` : home();
    if (focus) { const e = $('text').querySelector(`[data-act="${focus.act}"][data-value="${focus.value}"]`); e?.focus({ preventScroll: true }); }
    bar();
  }
  function open() {
    cancelAnimationFrame(frame); hush();
    const want = location.hash.slice(1);
    id = order.includes(want) ? want : null;
    page = id?.split('-')[1]; words = id && t(`pages.${page}`);
    S = { seen: [], at: 0 }; clock = 0;
    document.body.className = id ? 'page' : 'home';
    document.title = id ? `${words.name} · Yantra` : 'Yantra';
    show(); paint(); $('text').scrollTop = 0; $('panel').scrollTop = 0;
    if (!id) { if (!calm.matches) run(Infinity); }
    else if (['compare', 'watch'].includes(words.kind)) run(film());
    else if (TRIALS[page]?.intro) run(TRIALS[page].intro);
    else if (words.kind === 'notes') finish();
  }
  const ACTS = {
    pick(v) { S.pick = v; S.over = false; run(film(), () => { S.over = true; finish(); show(); $('panel').scrollTop = 0; }); },
    replay() { run(film()); },
    answer(v) { const [k, o] = v.split('/'); S[k] = o; if (S.way === 'more' && S.time === 'more' && S.force === 'less') finish(); },
    board(v) {
      const b = +v, limits = TASKS[page] || {};
      S.board = b; S.over = false;
      run(LIFT.length(b, limits), () => {
        S.over = true;
        if (words.kind === 'boards') { S.seen = [...new Set([...S.seen, b])]; if (S.seen.length === BOARDS.length) finish(); } else if (SIM.outcome(b, limits) === 'works') finish();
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
    sort(v) { S.sort = v; if (S.at === finds.length - 1 && v === HIDDEN.find.items[finds[S.at]]) finish(); },
    item() { S.at++; S.sort = null; paint(); $('panel').scrollTop = 0; },
  };
  $('panel').addEventListener('click', (e) => {
    const b = e.target.closest('button[data-act]');
    if (!b) return;
    if (reading) hush();
    const { act, value } = b.dataset;
    ACTS[act](value);
    if (act !== 'replay') show({ act, value });
  });
  $('read').addEventListener('click', read);
  addEventListener('hashchange', open);
  I18N.start();
  open();
}
