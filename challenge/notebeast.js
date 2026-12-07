/* Note Beast's Math Challenge: Note Beast's Challenge from Tom's music app, with sums on the sign instead of notes.
   For the proposal page only. Note Beast runs across holding a sign with a problem; type the answer before he runs
   off. A wrong answer or letting him run off costs a pair of horns (3 in all) and he comes round again with the same
   problem. 10 right wins a golden laurel wreath. Losing never shows him hurt: he sits on a broken column and sulks
   under a little rain cloud. A missed problem comes back 1, 3 and 6 signs later (spaced review).
   His drawing (beast.js) and bellows (sounds/) are copied from the Note Beast app. */
const RB_INK = BEAST_INK;
// Note Beast himself, drawn by beast.js (copied from the Note Beast app, so he looks the same).
// sign: HTML for his sign. beastFigure wants an <svg> for the placard, so the HTML goes inside one.
function rbFigure(mood, pose, sign = '', opts = {}) {
  const placard = sign ? `<svg viewBox="0 0 312 194"><foreignObject width="312" height="194"><div xmlns="http://www.w3.org/1999/xhtml" class="rb-sign">${sign}</div></foreignObject></svg>` : '';
  return beastFigure(mood, pose, placard, { laurel: opts.laurel });
}

// ---------- sounds (made on the spot; no recordings) ----------
let rbAudio = null;
function rbTone(freq, start, dur, type = 'triangle', vol = .25, slideTo = null) {
  try {
    rbAudio = rbAudio || new (window.AudioContext || window.webkitAudioContext)();
    const t = rbAudio.currentTime + start, o = rbAudio.createOscillator(), g = rbAudio.createGain();
    o.type = type; o.frequency.setValueAtTime(freq, t);
    if (slideTo) o.frequency.exponentialRampToValueAtTime(slideTo, t + dur);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + .02); g.gain.exponentialRampToValueAtTime(.001, t + dur);
    o.connect(g).connect(rbAudio.destination); o.start(t); o.stop(t + dur + .05);
  } catch (e) {}
}
// his real bellows (the same recordings as in the Note Beast app): five short happy ones in turn, one sad one
const rbBellow = name => { try { const a = new Audio(`sounds/${name}.m4a`); a.volume = .8; a.play().catch(() => {}); } catch (e) {} };
let rbHappyN = 0;
const RB_SOUND = {
  right: () => rbBellow(`bellow-happy-${(rbHappyN++ % 5) + 1}`),
  wrong: () => rbBellow('bellow-sad'),
  win: () => [392, 523, 659, 784, 659, 784].forEach((f, i) => rbTone(f, i * .16, i === 5 ? .7 : .17, 'square', .13)),              // a fanfare
  lose: () => [392, 370, 349, 330].forEach((f, i) => rbTone(f, i * .4, i === 3 ? 1.2 : .38, 'sawtooth', .1, i === 3 ? 300 : null)), // sad trombone
};

// ---------- the game ----------
const RB_GOAL = 10, RB_LIVES = 3, RB_REDO = [1, 3, 6];
const RB_SPEEDS = { relaxed: 1.45, normal: 1, brisk: .75 };
// in the Note Beast app's own voice
const RB_SAY = {
  right: ['Note Beast is pleased!', 'Note Beast gives a happy snort!', 'Note Beast stamps his hooves with joy!', 'Note Beast is very impressed.', 'Note Beast approves. Mighty sums!', 'Note Beast does a little dance!', 'Note Beast nods his great shaggy head.'],
  wrong: ['Note Beast frowns. Look again!', 'Hmm. Note Beast is not convinced.', 'Note Beast snorts. Try that again!', 'Note Beast’s tummy is rumbling. Practice, or else!', 'Note Beast scratches his horns. That wasn’t it.'],
  off: ['Too slow! Note Beast comes round again!', 'Note Beast will be back with that one!'],
};
const rbStore = { get: (k, d) => { try { const v = localStorage.getItem('mathbeast-' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
  set: (k, v) => { try { localStorage.setItem('mathbeast-' + k, JSON.stringify(v)); } catch (e) {} } };
const rbLevel = () => rbStore.get('wins', 0) + 1;
// what can come up: each level adds more kinds, easiest first
function rbPool(L) {
  const pool = [() => carryAdd(false), make100];
  if (L >= 2) pool.push(() => carryAdd(true), borrowSub);
  if (L >= 3) pool.push(() => weakMystery(false));
  if (L >= 4) pool.push(threeDigit, () => weakParens(false));
  return pool;
}
// a typed problem from one of the page's makers: its picture on the sign, the question under it, the answer
function rbProblem(L) {
  for (;;) {
    const raw = pick(rbPool(L))(), last = raw.steps ? raw.steps[raw.steps.length - 1] : raw;
    if (last.choices || typeof last.ans !== 'number') continue;
    const ask = last.ask && !/^(What is ☐\?|Work it out\.)$/.test(last.ask) ? last.ask : '';
    return { q: raw.q, ask, ans: last.ans, explain: raw.explain, key: raw.q + '|' + last.ans };
  }
}
// one pass: in, wait in the middle, out. Each level is a bit quicker, never quicker than about 55%.
const RB_MS = { in: 2500, wait: 14000, out: 2500, fly: 900, aghast: 1300, slump: 5200, celebrate: 4200 };
const rbLap = () => Math.max(.55, 1 - (rbLevel() - 1) * .07) * (RB_SPEEDS[rbStore.get('speed', 'normal')] || 1);

let rb = null;
function rbStart() {
  cancelAnimationFrame(rb?.raf);
  rb = { L: rbLevel(), lives: RB_LIVES, caught: 0, n: 0, redo: [], prob: null, phase: 'in', t0: 0, x: -.4, from: 0, entry: '', wrongs: 0, missed: false, mood: 'happy', pose: 'hold' };
  view = 'beast'; render(); rbHud();
  rbNext(); rb.t0 = performance.now(); rb.raf = requestAnimationFrame(rbFrame);
}
function rbNext() {
  rb.n++;
  const due = rb.redo.filter(r => r.at <= rb.n).sort((a, b) => a.at - b.at)[0];
  if (due) { rb.prob = due.prob; due.step++; if (due.step >= RB_REDO.length) rb.redo = rb.redo.filter(r => r !== due); else due.at = rb.n + RB_REDO[due.step]; }
  else { let p; do p = rbProblem(rb.L); while (rb.prob && p.key === rb.prob.key); rb.prob = p; }
  Object.assign(rb, { phase: 'in', x: -.4, entry: '', wrongs: 0, missed: false, mood: 'happy', pose: 'hold', reveal: false });
  rbDraw(); rbEntry();
}
// a miss: lose a pair of horns, and remember the problem so it comes back
function rbMiss() {
  rb.lives--;
  if (!rb.redo.some(r => r.prob.key === rb.prob.key)) rb.redo.push({ prob: rb.prob, step: 0, at: rb.n + RB_REDO[0] });
  rbHud();
  if (rb.lives <= 0) { rb.mood = 'aghast'; rb.pose = 'hold'; rbSetPhase('aghast'); rbDraw(); rbRunner('aghast'); RB_SOUND.lose(); return true; }
  return false;
}
function rbSetPhase(ph) { rb.phase = ph; rb.t0 = performance.now(); }
function rbFrame(now) {
  if (!rb || view !== 'beast') return;
  const lapPh = ['in', 'wait', 'out'].includes(rb.phase), ms = RB_MS[rb.phase] * (lapPh ? rbLap() : 1), t = Math.min(1, (now - rb.t0) / ms);
  if (rb.phase === 'in') rb.x = -.4 + .9 * t * (2 - t);
  else if (rb.phase === 'out' || rb.phase === 'fly') rb.x = rb.from + (1.4 - rb.from) * t * t;
  rbPlace(t);
  if (t >= 1) {
    if (rb.phase === 'in') rbSetPhase('wait');
    else if (rb.phase === 'wait') { rb.from = rb.x; rbSetPhase('out'); }
    else if (rb.phase === 'out') {
      // he ran off without the right answer: lose horns (unless a wrong answer already cost them), and round again
      if (!rb.missed) { rbSay(pick(RB_SAY.off)); if (rbMiss()) { rb.raf = requestAnimationFrame(rbFrame); return; } }
      Object.assign(rb, { x: -.4, missed: false, mood: 'happy', pose: 'hold' }); rbDraw(); rbSetPhase('in');
    } else if (rb.phase === 'fly') { rbNext(); rbSetPhase('in'); }
    else if (rb.phase === 'aghast') {
      rb.mood = 'sad'; rb.pose = 'sit'; rb.x = .5; rbDraw(); rbRunner('sitting');
      document.getElementById('rb-cloud')?.classList.add('show');
      rbSay('Harrumph!'); setTimeout(() => { if (rb?.phase === 'slump') rbSay('Try again!'); }, 2800);
      rbSetPhase('slump');
    } else if (rb.phase === 'slump') return rbFinish(false);
    else if (rb.phase === 'celebrate') return rbFinish(true);
  }
  rb.raf = requestAnimationFrame(rbFrame);
}
function rbPlace() {
  const el = document.getElementById('rb-runner'); if (!el) return;
  el.style.left = (rb.x * 100) + '%';
  el.classList.toggle('running', ['in', 'out', 'fly'].includes(rb.phase));
}
function rbRunner(cls) { const el = document.getElementById('rb-runner'); if (!el) return; el.classList.remove('stomping', 'aghast', 'sitting', 'cheering'); if (cls) { void el.offsetWidth; el.classList.add(cls); } }
function rbSign() {
  const p = rb.prob;
  // shrink long sums so they stay on one line of the sign (a box counts as two characters)
  const len = p.q.replace(/<span[^>]*><\/span>/g, '##').replace(/<[^>]+>/g, '').replace(/ /g, '').length;
  return `<div class="q" style="font-size:${len <= 5 ? 64 : len <= 8 ? 52 : 40}px">${p.q}</div>${p.ask ? `<div class="rb-ask">${esc(p.ask)}</div>` : ''}${rb.reveal ? `<div class="rb-reveal">${p.ans}</div>` : ''}`;
}
function rbDraw() {
  const el = document.getElementById('rb-runner'); if (!el) return;
  el.innerHTML = rbFigure(rb.mood, rb.pose, rb.pose === 'sit' || rb.pose === 'cheer' ? '' : rbSign(), { laurel: rb.pose === 'cheer' });
}
function rbSay(text) {
  const el = document.getElementById('rb-says'); if (!el) return;
  el.textContent = text; el.classList.remove('show'); void el.offsetWidth; el.classList.add('show');
}
function rbEntry() { const el = document.getElementById('rb-entry'); if (el) el.innerHTML = rb.entry ? esc(rb.entry) : '<span class="ph">?</span>'; }
function rbHud() {
  const el = document.getElementById('rb-hud'); if (!el) return;
  const ant = on => `<svg viewBox="12 8 176 64" class="rb-ant ${on ? '' : 'lost'}" aria-hidden="true"><g fill="${BEAST_HORN}" stroke="${RB_INK}" stroke-width="5" stroke-linejoin="round"><path d="M64 66 C40 62 16 46 20 14 C30 32 48 42 72 46 Z"/><path d="M136 66 C160 62 184 46 180 14 C170 32 152 42 128 46 Z"/></g></svg>`;
  el.innerHTML = `<div class="rb-lives" aria-label="${rb.lives} pairs of horns left">${Array.from({ length: RB_LIVES }, (_, i) => ant(i < rb.lives)).join('')}</div>
    <div class="rb-count"><b>${rb.caught}</b> of ${RB_GOAL}</div><div class="rb-level">Level ${rb.L}</div>`;
}
function rbCheck() {
  if (!rb || !['in', 'wait', 'out'].includes(rb.phase) || rb.entry === '') return;
  if (+rb.entry === rb.prob.ans) {
    rb.caught++; rb.entry = ''; rbEntry(); rbHud(); RB_SOUND.right(); rbSay(pick(RB_SAY.right));
    rb.mood = 'happy'; rb.pose = 'thumbs'; rbDraw();
    if (rb.caught >= RB_GOAL) {
      rbStore.set('wins', rbStore.get('wins', 0) + 1);
      rb.pose = 'cheer'; rb.x = .5; rbDraw(); rbRunner('cheering'); RB_SOUND.win(); rbSay('Note Beast roars with delight!');
      document.getElementById('rb-confetti')?.classList.add('show');
      rbSetPhase('celebrate'); return;
    }
    rb.from = rb.x; rbSetPhase('fly');
  } else {
    RB_SOUND.wrong(); rb.wrongs++; rb.entry = ''; rbEntry();
    // a wrong answer costs horns once per pass; after two wrong tries the answer shows on the sign
    if (!rb.missed) { rb.missed = true; if (rbMiss()) return; }
    if (rb.wrongs >= 2) rb.reveal = true;
    // pause for a sign shake; remember where he was in his run (a second wrong answer mid-shake keeps the first spot)
    // he scowls and shakes the sign but keeps moving, and his clock keeps running: wrong answers, however many and
    // however quick, never stop him (an earlier version paused him, and repeated wrong answers froze him in place)
    rbSay(pick(RB_SAY.wrong));
    rb.mood = 'scowl'; rbDraw(); rbRunner('stomping');
    clearTimeout(rb.scowlT);
    rb.scowlT = setTimeout(() => { if (rb && rb.mood === 'scowl' && ['in', 'wait', 'out'].includes(rb.phase)) { rb.mood = 'happy'; rbDraw(); } }, 1100);
  }
}
function rbFinish(won) {
  cancelAnimationFrame(rb.raf);
  rb.done = won ? 'won' : 'lost';
  view = 'beast-end'; render();
}
function rbKey(k) {
  if (!rb || view !== 'beast') return;
  if (k === 'ok') return rbCheck();
  if (k === 'del') rb.entry = rb.entry.slice(0, -1);
  else if (rb.entry.length < 4) rb.entry += k;
  rbEntry();
}

// ---------- screens ----------
function rbIntroView() {
  const sp = rbStore.get('speed', 'normal');
  return `
  <span class="proposal-tag">Proposal · not Tom's app</span>
  <h1>Note Beast's Math Challenge</h1>
  <div class="rb-intro">
    <div class="rb-intro-art">${rbFigure('happy', 'hold', '<div class="q">Ready?</div>')}</div>
    <div class="rb-intro-text">
      <p>Note Beast runs across with a sum on his sign. Type the answer before he gets away!</p>
      <p>Get <b>10 right</b> to win the golden laurel wreath. A wrong answer, or letting him run off, costs a pair of horns, and there are <b>3</b>. A missed sum comes back a little later.</p>
      <p class="meta">Level ${rbLevel()}. Each win makes the next level a little quicker and adds new kinds of problems.</p>
      <div class="rb-speed" role="group" aria-label="Time for each sum"><span>Time for each sum</span>
        ${Object.keys(RB_SPEEDS).map(k => `<button class="rb-sp" data-act="rb-speed" data-v="${k}" aria-pressed="${sp === k}">${k[0].toUpperCase() + k.slice(1)}</button>`).join('')}</div>
      <div style="display:flex;gap:14px;align-items:center;flex-wrap:wrap"><button class="start" data-act="rb-go">Start!</button><button class="link" data-act="home">Back</button></div>
      <p class="meta" style="font-size:.8rem">Note Beast and his bellows come from Tom's Note Beast app. The bellows are real cattle from Freesound (CC0): <a href="https://freesound.org/people/TheKingOfGeeks360/sounds/827111/" target="_blank" rel="noopener">a Hereford bull by TheKingOfGeeks360</a>, <a href="https://freesound.org/people/Nivatius/sounds/519594/" target="_blank" rel="noopener">a Yellowstone bison by Nivatius</a> and <a href="https://freesound.org/people/NickTayloe/sounds/813363/" target="_blank" rel="noopener">Angus cattle by NickTayloe</a>.</p>
    </div>
  </div>`;
}
function rbPlayView() {
  const keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9', 'del', '0', 'ok'];
  return `
  <div class="rb-hud" id="rb-hud"></div>
  <div class="rb-stage">
    <div class="rb-cloud" id="rb-cloud" aria-hidden="true"><svg viewBox="0 0 120 60"><path d="M20 50 C4 50 4 28 22 28 C24 12 48 8 56 22 C66 6 96 10 96 30 C114 30 114 50 98 50 Z" fill="#9aa6b8" stroke="${RB_INK}" stroke-width="3"/></svg><span></span><span></span><span></span><span></span></div>
    <div class="rb-confetti" id="rb-confetti" aria-hidden="true">${Array.from({ length: 36 }, (_, i) => `<i style="left:${(i * 2.8) % 100}%;--drift:${(i % 7 - 3) * 22}px;--spin:${(i % 5) * 160}deg;animation-delay:${(i % 9) * .08}s;background:${['#c2410c', '#1d5fa8', '#2c7a3c', '#f3c94a', '#be2347'][i % 5]}"></i>`).join('')}</div>
    <div class="rb-runner" id="rb-runner"></div>
    <div class="rb-says" id="rb-says"></div>
  </div>
  <div class="rb-entry" id="rb-entry"><span class="ph">?</span></div>
  <div class="rb-keys">${keys.map(k => `<button class="key-btn ${k === 'ok' ? 'rb-ok' : ''}" data-act="rb-key" data-k="${k}" aria-label="${k === 'del' ? 'Delete' : k === 'ok' ? 'Check' : k}">${k === 'del' ? '⌫' : k === 'ok' ? '✓' : k}</button>`).join('')}</div>
  <button class="link" data-act="rb-quit" style="align-self:flex-start">Stop and go back</button>`;
}
function rbEndView() {
  const won = rb.done === 'won';
  return `
  <h1>${won ? 'You won! Note Beast is very pleased!' : 'Harrumph! Try again!'}</h1>
  <div class="rb-intro">
    <div class="rb-intro-art">${won ? rbFigure('happy', 'cheer', '', { laurel: true }) : rbFigure('sad', 'sit')}</div>
    <div class="rb-intro-text">
      <p class="result"><b>${rb.caught}</b> of ${RB_GOAL} caught.${won ? ` On to level ${rbLevel()}!` : ''}</p>
      <div style="display:flex;gap:14px;align-items:center;flex-wrap:wrap"><button class="start" data-act="rb-go">${won ? 'Next level' : 'Try again'}</button><button class="link" data-act="home">Back</button></div>
    </div>
  </div>`;
}
