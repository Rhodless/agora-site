// The app at the top of the page: it plays a recorded debate from the text already in the page, then answers to clicks.
(() => {
  const $ = (id) => document.getElementById(id);
  const app = $('app'), chat = $('chat'), pane = $('pane'), hold = $('hold'), item = $('item');
  const words = JSON.parse(app.dataset.words);
  const END = +app.dataset.end; // seconds of the real debate
  const SPEED = 5;
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const say = (text) => { $('say').textContent = text; };
  const fill = (text, values) => text.replace(/{(\w+)}/g, (_, key) => values[key]);

  // ------------------------------------------------------------ a turn at a given second

  const read = (el) => ({
    el, ...el.dataset, round: +el.dataset.round, from: +el.dataset.from, end: +el.dataset.end,
    parts: [...el.querySelectorAll('.text p')].map((p) => ({ p, words: p.textContent.match(/\S+\s*/g) })),
  });
  const all = [...app.querySelectorAll('[data-turn]')].map(read);
  const turns = all.filter((t) => pane.contains(t.el)), answer = all.find((t) => !pane.contains(t.el));
  const rounds = [...pane.querySelectorAll('section')], bars = [...app.querySelectorAll('.steps i i')], who = [...$('who').children];

  /** Who had answered at second `t` is what the app recorded. How far a sentence had got is a guess: the second half of the turn. */
  function draw(turn, t) {
    const share = (t - turn.from) / (turn.end - turn.from);
    const state = share < 0 ? 'none' : share < (calm.matches ? 1 : 0.5) ? 'wait' : share < 1 ? 'write' : 'done';
    if (state !== turn.state) turn.el.dataset.state = turn.state = state;
    if (state === 'none' || state === 'wait') return state;
    let left = Math.ceil(turn.parts.reduce((n, part) => n + part.words.length, 0) * Math.min(1, (share - 0.5) * 2));
    if (left === turn.shown) return state;
    turn.shown = left;
    for (const { p, words } of turn.parts) {
      p.textContent = words.slice(0, left).join('');
      p.hidden = left <= 0;
      left = Math.max(0, left - words.length);
    }
    return state;
  }

  function status(turn, state) {
    if (state === 'done') return words.answered;
    if (state === 'wait' || state === 'none') return turn.round === 1 ? words.thinking : words.reading;
    return turn.aim ? words.answering : words.writing;
  }

  let now = 0, round = 1;
  function render(t) {
    const atEnd = pane.scrollHeight - pane.scrollTop - pane.clientHeight < 40;
    const states = turns.map((turn) => draw(turn, t));
    rounds.forEach((el) => { el.dataset.state = t < +el.dataset.from ? 'none' : 'done'; });
    round = turns.reduce((n, turn) => (t >= turn.from ? turn.round : n), 1);
    bars.forEach((bar, i) => {
      const done = states.filter((state, k) => turns[k].round === i + 1 && state === 'done').length;
      bar.style.transform = `scaleX(${i + 1 > round ? 0 : Math.max(done / 3, 0.06)})`;
    });
    who.forEach((li) => {
      const k = turns.findIndex((turn) => turn.round === round && turn.name === li.dataset.name);
      const text = fill(status(turns[k], states[k]), { name: turns[k].name, other: turns[k].aim });
      li.toggleAttribute('data-ok', states[k] === 'done');
      if (li.lastChild.textContent !== text) li.lastChild.textContent = text;
    });
    app.toggleAttribute('data-writing', states.every((state) => state === 'done'));
    $('round').textContent = fill(words.progress, { round });
    const s = Math.floor(t);
    $('clock').textContent = s < 60 ? `${s} s` : `${Math.floor(s / 60)} min ${String(s % 60).padStart(2, '0')} s`;
    if (atEnd) pane.scrollTop = pane.scrollHeight;
  }

  // ------------------------------------------------------------ playing

  const RESULT_SOON = 92; // Claude and GPT have given their last answers, Muse is writing: the result opens nine seconds later
  let running = false, last = 0, frame = 0, place = 0;
  const narrow = () => app.clientWidth <= 720; // one pane at a time, as in the app
  const smooth = () => (calm.matches ? 'auto' : 'smooth');
  const phase = (value) => { app.dataset.phase = value; };

  function step(time) {
    // Out of sight, the debate waits. On a phone the result makes the page longer: it must not push what someone is reading below.
    const { top, bottom } = app.getBoundingClientRect();
    if (top < innerHeight && bottom > innerHeight / 2) now += (Math.min(time - last, 100) / 1000) * SPEED;
    last = time;
    render(Math.min(now, END));
    if (now >= END) return finish();
    frame = requestAnimationFrame(step);
  }
  function run(on) {
    cancelAnimationFrame(frame);
    running = on;
    hold.toggleAttribute('data-off', !on);
    hold.lastElementChild.textContent = on ? words.pause : words.play;
    if (on) { last = performance.now(); frame = requestAnimationFrame(step); }
  }
  function clear() {
    app.removeAttribute('data-decided');
    app.dataset.asked = '';
    app.querySelectorAll('[data-chosen]').forEach((li) => li.removeAttribute('data-chosen'));
    $('own').reset();
    $('own').lastElementChild.disabled = true;
  }
  function start(from = 0) {
    clear();
    now = from;
    phase('live');
    app.dataset.view = 'debate';
    app.dataset.pane = narrow() ? '' : 'open';
    chat.scrollTop = 0;
    render(now);
    pane.scrollTop = now ? pane.scrollHeight : 0;
    run(true);
  }
  function finish() {
    run(false);
    now = END;
    render(END);
    phase('ready');
    if (narrow()) app.dataset.pane = '';
    // The question and the result do not fit together: the result first. On a phone the page scrolls, not the window.
    chat.scrollTo({ top: app.querySelector('.result').closest('.msg').offsetTop - chat.offsetTop - 4, behavior: smooth() });
  }

  document.querySelectorAll('[data-play]').forEach((b) => b.addEventListener('click', () => {
    const lost = b.closest('.stopped, .home, .pane');
    start();
    if (narrow()) app.scrollIntoView({ block: 'start', behavior: 'instant' });
    if (lost) $('stop').focus({ preventScroll: true });
  }));
  hold.addEventListener('click', () => run(!running));
  $('skip').addEventListener('click', finish);
  $('stop').addEventListener('click', () => {
    run(false);
    $('stopped').textContent = fill(words.stoppedAt, { round });
    phase('stopped');
    app.querySelector('.stopped [data-play]').focus({ preventScroll: true });
  });

  // ------------------------------------------------------------ what a click does in the app

  app.querySelectorAll('[data-go]').forEach((b) => b.addEventListener('click', () => { app.dataset.view = b.dataset.go; }));
  app.querySelectorAll('[data-pane-to]').forEach((b) => b.addEventListener('click', () => {
    const open = b.dataset.paneTo;
    if (open) place = scrollY;
    app.dataset.pane = open;
    if (open && app.dataset.phase === 'live') pane.scrollTop = pane.scrollHeight;
    // One takes the place of the other: the top of what opens, then back to where the reader was.
    if (narrow()) open ? app.scrollIntoView({ block: 'start', behavior: 'instant' }) : scrollTo({ top: place, behavior: 'instant' });
    const next = open ? app.querySelector('.back') : [...app.querySelectorAll('.open-pane')].find((x) => x.offsetParent);
    next?.focus({ preventScroll: true });
  }));

  const fold = (text) => text.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();
  $('find').addEventListener('input', (e) => {
    const typed = e.target.value.trim();
    const found = fold(chat.querySelector('.msg').textContent).includes(fold(typed));
    item.hidden = !found;
    item.style.display = item.previousElementSibling.style.display = found ? '' : 'none';
    $('none').textContent = found ? '' : words.none.replace('{words}', typed);
  });

  function decide(text, li) {
    app.querySelectorAll('[data-chosen]').forEach((x) => x.removeAttribute('data-chosen'));
    li?.setAttribute('data-chosen', '');
    $('decision').textContent = text;
    app.setAttribute('data-decided', '');
    say(`${$('decision').previousElementSibling.textContent} ${text}`);
    $('undo').focus({ preventScroll: true });
    $('decision').closest('.msg').scrollIntoView({ block: 'nearest', behavior: smooth() });
  }
  app.querySelectorAll('[data-choose]').forEach((b) => b.addEventListener('click', () => {
    const li = b.closest('li');
    decide(li.querySelector('.claim').textContent, li);
  }));
  $('own').addEventListener('input', (e) => { $('own').lastElementChild.disabled = !e.target.value.trim(); });
  $('own').addEventListener('submit', (e) => {
    e.preventDefault();
    const text = $('own').elements.own.value.trim();
    if (!text) return;
    decide(text);
    e.target.reset();
    e.target.lastElementChild.disabled = true;
  });
  $('undo').addEventListener('click', () => {
    const li = app.querySelector('[data-chosen]');
    li?.removeAttribute('data-chosen');
    app.removeAttribute('data-decided');
    (li ? li.querySelector('[data-choose]') : $('own').elements.own).focus({ preventScroll: true });
  });

  $('send').addEventListener('click', () => {
    app.dataset.asked = 'live';
    const began = performance.now(), length = answer.end - answer.from;
    const tick = (time) => {
      if (app.dataset.asked !== 'live') return;
      const t = calm.matches ? length : ((time - began) / 1000) * (SPEED / 2);
      const stuck = chat.scrollHeight - chat.scrollTop - chat.clientHeight < 60;
      draw(answer, answer.from + Math.max(0, Math.min(t, length)));
      if (stuck || t < 0.1) chat.scrollTop = chat.scrollHeight;
      if (t < length) return requestAnimationFrame(tick);
      app.dataset.asked = 'done';
      chat.scrollTop = chat.scrollHeight;
      chat.focus({ preventScroll: true });
    };
    requestAnimationFrame(tick);
  });

  // ------------------------------------------------------------ the page

  document.querySelectorAll('[data-copy]').forEach((b) => b.addEventListener('click', async () => {
    const code = b.previousElementSibling;
    try {
      await navigator.clipboard.writeText(code.textContent);
      b.setAttribute('data-done', '');
      setTimeout(() => b.removeAttribute('data-done'), 2000);
    } catch { getSelection().selectAllChildren(code); } // no clipboard here: the text is selected, ready for the keyboard
  }));
  // The other language opens at the same place.
  document.querySelectorAll('[data-lang]').forEach((a) => a.addEventListener('click', () => {
    const at = [...document.querySelectorAll('main > [id]')].findLast((s) => s.getBoundingClientRect().top < innerHeight * 0.4);
    if (at) a.hash = at.id;
  }));

  if (calm.matches) { clear(); app.dataset.pane = narrow() ? '' : 'open'; finish(); }
  else start(RESULT_SOON);
  app.dataset.on = '';
})();
