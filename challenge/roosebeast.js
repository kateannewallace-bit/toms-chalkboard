/* Roosebeast's Challenge: a math version of Note Beast's Challenge, for the proposal page only.
   Roosebeast is a friendly bull moose (Roosevelt's was the Bull Moose Party) with Teddy Roosevelt's pince-nez,
   walrus mustache, big toothy grin, Rough Rider hat and blue bandana. He runs across the top holding a sign with a
   problem; type the answer before he runs off. A wrong answer or letting him run off costs a pair of antlers (3 in all)
   and he comes round again with the same problem. 10 right wins. Losing never shows him hurt: he sits on a log and
   sulks under a little rain cloud. A missed problem comes back 1, 3 and 6 signs later (spaced review).
   Drawn in the same style as the Note Beast (thick dark outlines, flat fills). Uses the page's problem makers. */

const RB_INK = '#2a1a10', RB_FUR = '#7a4b2a', RB_DARK = '#4e2e17', RB_MUZZLE = '#a8764e', RB_ANTLER = '#e8dcbc',
  RB_KHAKI = '#c9b27c', RB_KHAKI_DK = '#9c8552', RB_HAT = '#a0763f', RB_HAT_DK = '#6e4f26', RB_BANDANA = '#2b4c8c';

// His head, in a 200 × 210 box. Moods: happy, scowl, aghast, sad.
function rbHead(mood) {
  const ink = RB_INK, fur = RB_FUR, dark = RB_DARK;
  const antler = flip => {
    const d = 'M70 62 C56 56 40 58 26 48 L12 30 L26 36 L22 14 L36 30 L40 8 L50 28 L58 10 L62 34 C66 42 72 48 78 54 Z';
    return `<path d="${d}" fill="${RB_ANTLER}"${flip ? ' transform="translate(200 0) scale(-1 1)"' : ''}/>`;
  };
  const brows = {
    happy: '<path d="M64 84 Q78 72 94 82" /><path d="M136 84 Q122 72 106 82" />',
    scowl: '<path d="M62 78 L94 90" /><path d="M138 78 L106 90" />',
    sad: '<path d="M64 90 L94 80" /><path d="M136 90 L106 80" />',
    aghast: '<path d="M60 80 L94 91" /><path d="M140 80 L106 91" />',
  }[mood];
  const eyes = mood === 'happy'
    ? `<path d="M72 102 Q82 92 92 102" fill="none" stroke-width="4"/><path d="M108 102 Q118 92 128 102" fill="none" stroke-width="4"/>`
    : mood === 'aghast'
    ? `<circle cx="82" cy="102" r="10" fill="#fff"/><circle cx="118" cy="102" r="10" fill="#fff"/><circle cx="82" cy="103" r="3.5" fill="${ink}"/><circle cx="118" cy="103" r="3.5" fill="${ink}"/>`
    : mood === 'sad'
    ? `<circle cx="82" cy="104" r="9" fill="#fff"/><circle cx="118" cy="104" r="9" fill="#fff"/><circle cx="82" cy="107" r="4.5" fill="${ink}"/><circle cx="118" cy="107" r="4.5" fill="${ink}"/>`
    : `<circle cx="82" cy="103" r="9" fill="#fff"/><circle cx="118" cy="103" r="9" fill="#fff"/><circle cx="83" cy="105" r="4.5" fill="${ink}"/><circle cx="117" cy="105" r="4.5" fill="${ink}"/>`;
  // the famous Roosevelt grin: a wide mouth full of big square teeth
  const mouth = {
    happy: `<path d="M74 186 Q100 210 126 186 Z" fill="#7a2c2c"/><path d="M78 187 L122 187 L119 195 L81 195 Z" fill="#fff" stroke-width="2"/><path d="M89 187 V195 M100 187 V196 M111 187 V195" stroke-width="2"/>`,
    scowl: '<path d="M84 196 Q100 184 116 196" fill="none" stroke-width="4.5"/>',
    sad: '<path d="M86 196 Q100 187 114 196" fill="none"/>',
    aghast: `<path d="M84 200 Q86 184 100 185 Q114 184 116 200 Q100 195 84 200 Z" fill="#7a2c2c"/><path d="M88 188 L112 188 L111 192 L89 192 Z" fill="#fff" stroke-width="2"/>`,
  }[mood];
  const extra = {
    happy: '<circle cx="62" cy="128" r="8" fill="#f0a49a" opacity=".7" stroke="none"/><circle cx="138" cy="128" r="8" fill="#f0a49a" opacity=".7" stroke="none"/>',
    scowl: '<circle cx="62" cy="128" r="9" fill="#d9534f" opacity=".45" stroke="none"/><circle cx="138" cy="128" r="9" fill="#d9534f" opacity=".45" stroke="none"/>',
    sad: '<path d="M134 116 Q139 126 134 131 Q129 126 134 116 Z" fill="#9fcbe9" stroke-width="2"/>',
    aghast: '',
  }[mood];
  return `<g stroke="${ink}" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round">
    ${antler(false)}${antler(true)}
    <path d="M58 84 C38 70 24 76 20 88 C34 96 48 96 62 94 Z" fill="${fur}"/>
    <path d="M142 84 C162 70 176 76 180 88 C166 96 152 96 138 94 Z" fill="${fur}"/>
    <path d="M94 196 C88 216 112 216 106 196 Z" fill="${dark}"/>
    <path d="M64 60 C64 42 136 42 136 60 L140 120 C146 150 150 180 128 196 C112 206 88 206 72 196 C50 180 54 150 60 120 Z" fill="${fur}"/>
    <ellipse cx="100" cy="172" rx="40" ry="30" fill="${RB_MUZZLE}"/>
    <ellipse cx="86" cy="158" rx="6" ry="4.5" fill="${ink}" stroke="none"/><ellipse cx="114" cy="158" rx="6" ry="4.5" fill="${ink}" stroke="none"/>
    ${extra}
    ${eyes}
    <g fill="rgba(215,235,255,.35)" stroke-width="3"><circle cx="82" cy="103" r="15"/><circle cx="118" cy="103" r="15"/></g>
    <path d="M97 101 Q100 95 103 101" fill="none" stroke-width="3"/>
    <path d="M133 108 C152 132 144 160 158 178" fill="none" stroke-width="2"/>
    <g fill="none" stroke-width="5">${brows}</g>
    <path d="M66 182 C74 168 90 168 100 176 C110 168 126 168 134 182 C128 190 116 186 108 182 L100 186 L92 182 C84 186 72 190 66 182 Z" fill="${dark}"/>
    ${mouth}
    <ellipse cx="100" cy="54" rx="54" ry="10" fill="${RB_HAT}"/>
    <path d="M68 52 C66 20 134 20 132 52 Z" fill="${RB_HAT}"/>
    <path d="M70 44 L130 44 L131 52 L69 52 Z" fill="${RB_HAT_DK}"/>
    <path d="M100 24 L100 38 M86 28 Q92 34 92 42 M114 28 Q108 34 108 42" fill="none" stroke="${RB_HAT_DK}" stroke-width="3"/>
  </g>`;
}

// The whole Roosebeast. pose: 'hold' (sign in both hands), 'thumbs', 'cheer' (both arms up), 'sit' (on a log, sulking).
// sign: HTML for the sign (a problem), or '' for none. opts.medal: a gold medal on a ribbon for winning.
function rbFigure(mood, pose, sign = '', opts = {}) {
  const ink = RB_INK, fur = RB_FUR, kh = RB_KHAKI, khd = RB_KHAKI_DK;
  const arm = (...pts) => { const d = 'M' + pts.join(' L'); return `<path d="${d}" fill="none" stroke="${ink}" stroke-width="27" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${kh}" stroke-width="20" stroke-linecap="round" stroke-linejoin="round"/>`; };
  const fist = (x, y) => `<circle cx="${x}" cy="${y}" r="13" fill="${fur}" stroke="${ink}" stroke-width="3.5"/>`;
  // riding breeches and tall boots ending in hooves
  const leg = (x, angle) => `<g transform="translate(0 42) rotate(${angle} ${x + 13} 338)"><rect x="${x}" y="300" width="26" height="40" rx="10" fill="${kh}" stroke="${ink}" stroke-width="3.5"/><rect x="${x + 1}" y="334" width="24" height="40" rx="6" fill="${RB_DARK}" stroke="${ink}" stroke-width="3.5"/><path d="M${x - 3} 372 L${x + 29} 372 L${x + 27} 386 L${x + 15} 386 L${x + 13} 378 L${x + 11} 386 L${x - 1} 386 Z" fill="#2c1a0c" stroke="${ink}" stroke-width="3"/></g>`;
  const sitLeg = x => `<rect x="${x}" y="326" width="30" height="40" rx="12" fill="${kh}" stroke="${ink}" stroke-width="3.5"/><rect x="${x + 3}" y="360" width="24" height="52" rx="6" fill="${RB_DARK}" stroke="${ink}" stroke-width="3.5"/><path d="M${x} 410 L${x + 30} 410 L${x + 28} 422 L${x + 2} 422 Z" fill="#2c1a0c" stroke="${ink}" stroke-width="3"/>`;
  const log = `<g stroke="${ink}" stroke-width="3.5" stroke-linejoin="round"><rect x="-30" y="352" width="300" height="54" rx="26" fill="#efe9dc"/><path d="M10 366 h28 M70 392 h20 M130 362 h34 M200 390 h26 M240 368 h14" stroke="${ink}" stroke-width="4"/><ellipse cx="270" cy="379" rx="16" ry="27" fill="#d8b98a"/><ellipse cx="270" cy="379" rx="8" ry="14" fill="none" stroke="#a07a4a" stroke-width="3"/></g>`;
  const signG = sign ? `<rect x="-44" y="190" width="328" height="206" rx="10" fill="#fff" stroke="${ink}" stroke-width="5"/><foreignObject x="-36" y="196" width="312" height="194"><div xmlns="http://www.w3.org/1999/xhtml" class="rb-sign">${sign}</div></foreignObject>` : '';
  let arms, front = '';
  if (pose === 'cheer') arms = arm('52 228', '8 160', '-6 70') + arm('188 228', '232 160', '246 70') + fist(-6, 64) + fist(246, 64);
  else if (pose === 'sit') arms = arm('52 228', '34 288', '74 322') + arm('188 228', '206 288', '166 322') + fist(78, 324) + fist(162, 324);
  else if (pose === 'thumbs') {
    arms = arm('52 228', '-14 250', '-42 290');
    front = signG + fist(-44, 292) + arm('188 228', '250 196', '264 168')
      + `<g transform="translate(42 0) rotate(-10 222 150)"><rect x="211" y="118" width="12" height="26" rx="6" fill="${fur}" stroke="${ink}" stroke-width="3.5"/><rect x="208" y="136" width="32" height="30" rx="10" fill="${fur}" stroke="${ink}" stroke-width="3.5"/></g>`;
  } else {
    arms = arm('52 228', '-14 250', '-42 290') + arm('188 228', '254 250', '282 290');
    front = signG + fist(-44, 292) + fist(284, 292);
  }
  const medal = opts.medal ? `<g class="rb-medal" stroke="${ink}" stroke-width="3"><path d="M100 200 L114 252 L126 252 L140 200" fill="#c0262d"/><circle cx="120" cy="262" r="16" fill="#f3c94a"/><path d="M120 252 l3 6 7 1 -5 5 1 7 -6 -3 -6 3 1 -7 -5 -5 7 -1 Z" fill="#fff6c8" stroke-width="1.5"/></g>` : '';
  return `<svg class="rb-figure" viewBox="-60 -10 360 446" role="img" aria-label="Roosebeast${sign ? ', holding up a sign' : ''}">
  ${pose === 'sit'
    ? `${log}${sitLeg(82)}${sitLeg(130)}`
    : pose === 'cheer'
    ? `<g transform="translate(0 -24)">${leg(80, -8)}${leg(134, 8)}</g>`
    : `<g class="legs legs-a">${leg(80, -16)}${leg(134, 16)}</g><g class="legs legs-b">${leg(80, 16)}${leg(134, -16)}</g>`}
  ${pose === 'sit' || sign ? '' : `<path d="M196 282 C210 284 216 290 212 300 C204 298 198 292 196 282 Z" fill="${fur}" stroke="${ink}" stroke-width="3"/>`}
  <g stroke="${ink}" stroke-width="3.5" stroke-linejoin="round">
    <path d="M40 232 C40 206 80 194 120 194 C160 194 200 206 200 232 L186 300 C182 322 160 336 120 336 C80 336 58 322 54 300 Z" fill="${kh}"/>
    <path d="M120 206 V300" stroke="${khd}" stroke-width="3"/>
    <circle cx="120" cy="244" r="4" fill="${khd}"/><circle cx="120" cy="268" r="4" fill="${khd}"/><circle cx="120" cy="292" r="4" fill="${khd}"/>
    <rect x="72" y="238" width="30" height="26" rx="4" fill="${kh}"/><rect x="138" y="238" width="30" height="26" rx="4" fill="${kh}"/>
    <rect x="56" y="300" width="128" height="16" rx="3" fill="${RB_DARK}"/><rect x="112" y="300" width="16" height="16" rx="2" fill="#d4a640"/>
    <path d="M84 200 L156 200 L120 238 Z" fill="${RB_BANDANA}"/>
    <g fill="#fff" stroke="none"><circle cx="100" cy="208" r="3"/><circle cx="120" cy="206" r="3"/><circle cx="140" cy="208" r="3"/><circle cx="110" cy="220" r="3"/><circle cx="130" cy="220" r="3"/><circle cx="120" cy="230" r="2.5"/></g>
  </g>
  ${medal}
  ${arms}
  <g transform="translate(20 -6)">${rbHead(mood)}</g>
  ${front}
</svg>`;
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
const RB_SOUND = {
  right: () => { rbTone(392, 0, .14, 'square', .12); rbTone(523, .13, .14, 'square', .12); rbTone(659, .26, .3, 'square', .12); },   // a little bugle "ta-da"
  wrong: () => { rbTone(150, 0, .7, 'sawtooth', .16, 90); rbTone(155, 0, .7, 'sawtooth', .1, 95); },                                // a low moose honk
  win: () => [392, 523, 659, 784, 659, 784].forEach((f, i) => rbTone(f, i * .16, i === 5 ? .7 : .17, 'square', .13)),              // the cavalry charge
  lose: () => [392, 370, 349, 330].forEach((f, i) => rbTone(f, i * .4, i === 3 ? 1.2 : .38, 'sawtooth', .1, i === 3 ? 300 : null)), // sad trombone
};

// ---------- the game ----------
const RB_GOAL = 10, RB_LIVES = 3, RB_REDO = [1, 3, 6];
const RB_SPEEDS = { relaxed: 1.45, normal: 1, brisk: .75 };
const RB_SAY = {
  right: ['Bully!', 'Bully for you!', 'Dee-lighted!', 'Splendid!', 'Capital!', 'Charge on!', 'A fine shot!'],
  wrong: ['Not quite! Try again.', 'Steady now. Try again!', 'Hmm! Look again.'],
  off: ['Too slow! Round again!', 'I shall come round again!'],
};
const rbStore = { get: (k, d) => { try { const v = localStorage.getItem('roosebeast-' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
  set: (k, v) => { try { localStorage.setItem('roosebeast-' + k, JSON.stringify(v)); } catch (e) {} } };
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
const RB_MS = { in: 2500, wait: 14000, out: 2500, scowl: 1100, fly: 900, aghast: 1300, slump: 5200, celebrate: 4200 };
const rbLap = () => Math.max(.55, 1 - (rbLevel() - 1) * .07) * (RB_SPEEDS[rbStore.get('speed', 'normal')] || 1);

let rb = null;
function rbStart() {
  cancelAnimationFrame(rb?.raf);
  rb = { L: rbLevel(), lives: RB_LIVES, caught: 0, n: 0, redo: [], prob: null, phase: 'in', t0: 0, x: -.4, from: 0, entry: '', wrongs: 0, missed: false, mood: 'happy', pose: 'hold' };
  view = 'roose'; render(); rbHud();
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
// a miss: lose a pair of antlers, and remember the problem so it comes back
function rbMiss() {
  rb.lives--;
  if (!rb.redo.some(r => r.prob.key === rb.prob.key)) rb.redo.push({ prob: rb.prob, step: 0, at: rb.n + RB_REDO[0] });
  rbHud();
  if (rb.lives <= 0) { rb.mood = 'aghast'; rb.pose = 'hold'; rbSetPhase('aghast'); rbDraw(); rbRunner('aghast'); RB_SOUND.lose(); return true; }
  return false;
}
function rbSetPhase(ph) { rb.phase = ph; rb.t0 = performance.now(); }
function rbFrame(now) {
  if (!rb || view !== 'roose') return;
  const lapPh = ['in', 'wait', 'out'].includes(rb.phase), ms = RB_MS[rb.phase] * (lapPh ? rbLap() : 1), t = Math.min(1, (now - rb.t0) / ms);
  if (rb.phase === 'in') rb.x = -.4 + .9 * t * (2 - t);
  else if (rb.phase === 'out' || rb.phase === 'fly') rb.x = rb.from + (1.4 - rb.from) * t * t;
  rbPlace(t);
  if (t >= 1) {
    if (rb.phase === 'in') rbSetPhase('wait');
    else if (rb.phase === 'wait') { rb.from = rb.x; rbSetPhase('out'); }
    else if (rb.phase === 'scowl') { rb.mood = 'happy'; rbDraw(); rbSetPhase('wait'); }
    else if (rb.phase === 'out') {
      // he ran off without the right answer: lose antlers (unless a wrong answer already cost them), and round again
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
  el.innerHTML = rbFigure(rb.mood, rb.pose, rb.pose === 'sit' || rb.pose === 'cheer' ? '' : rbSign(), { medal: rb.pose === 'cheer' });
}
function rbSay(text) {
  const el = document.getElementById('rb-says'); if (!el) return;
  el.textContent = text; el.classList.remove('show'); void el.offsetWidth; el.classList.add('show');
}
function rbEntry() { const el = document.getElementById('rb-entry'); if (el) el.innerHTML = rb.entry ? esc(rb.entry) : '<span class="ph">?</span>'; }
function rbHud() {
  const el = document.getElementById('rb-hud'); if (!el) return;
  const ant = on => `<svg viewBox="0 0 64 30" class="rb-ant ${on ? '' : 'lost'}" aria-hidden="true"><path d="M30 28 C22 26 12 26 6 18 L2 6 L9 10 L8 1 L15 9 L18 0 L22 9 L26 2 L28 14 C29 18 31 22 32 26 Z M34 28 C42 26 52 26 58 18 L62 6 L55 10 L56 1 L49 9 L46 0 L42 9 L38 2 L36 14 C35 18 33 22 32 26 Z" fill="${RB_ANTLER}" stroke="${RB_INK}" stroke-width="2" stroke-linejoin="round"/></svg>`;
  el.innerHTML = `<div class="rb-lives" aria-label="${rb.lives} pairs of antlers left">${Array.from({ length: RB_LIVES }, (_, i) => ant(i < rb.lives)).join('')}</div>
    <div class="rb-count"><b>${rb.caught}</b> of ${RB_GOAL}</div><div class="rb-level">Level ${rb.L}</div>`;
}
function rbCheck() {
  if (!rb || !['in', 'wait', 'out'].includes(rb.phase) || rb.entry === '') return;
  if (+rb.entry === rb.prob.ans) {
    rb.caught++; rb.entry = ''; rbEntry(); rbHud(); RB_SOUND.right(); rbSay(pick(RB_SAY.right));
    rb.mood = 'happy'; rb.pose = 'thumbs'; rbDraw();
    if (rb.caught >= RB_GOAL) {
      rbStore.set('wins', rbStore.get('wins', 0) + 1);
      rb.pose = 'cheer'; rb.x = .5; rbDraw(); rbRunner('cheering'); RB_SOUND.win(); rbSay('Bully! A splendid charge!');
      document.getElementById('rb-confetti')?.classList.add('show');
      rbSetPhase('celebrate'); return;
    }
    rb.from = rb.x; rbSetPhase('fly');
  } else {
    RB_SOUND.wrong(); rb.wrongs++; rb.entry = ''; rbEntry();
    // a wrong answer costs antlers once per pass; after two wrong tries the answer shows on the sign
    if (!rb.missed) { rb.missed = true; if (rbMiss()) return; }
    if (rb.wrongs >= 2) rb.reveal = true;
    rbSay(pick(RB_SAY.wrong)); rb.mood = 'scowl'; rbDraw(); rbRunner('stomping'); rbSetPhase('scowl');
  }
}
function rbFinish(won) {
  cancelAnimationFrame(rb.raf);
  rb.done = won ? 'won' : 'lost';
  view = 'roose-end'; render();
}
function rbKey(k) {
  if (!rb || view !== 'roose') return;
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
  <h1>Roosebeast's Challenge</h1>
  <div class="rb-intro">
    <div class="rb-intro-art">${rbFigure('happy', 'hold', '<div class="q">Ready?</div>')}</div>
    <div class="rb-intro-text">
      <p>Roosebeast runs across with a sum on his sign. Type the answer before he gets away!</p>
      <p>Get <b>10 right</b> to win. A wrong answer, or letting him run off, costs a pair of antlers, and he has <b>3</b>. A missed sum comes back a little later.</p>
      <p class="meta">Level ${rbLevel()}. Each win makes the next level a little quicker and adds new kinds of problems.</p>
      <div class="rb-speed" role="group" aria-label="Time for each sum"><span>Time for each sum</span>
        ${Object.keys(RB_SPEEDS).map(k => `<button class="rb-sp" data-act="rb-speed" data-v="${k}" aria-pressed="${sp === k}">${k[0].toUpperCase() + k.slice(1)}</button>`).join('')}</div>
      <div style="display:flex;gap:14px;align-items:center;flex-wrap:wrap"><button class="start" data-act="rb-go">Start!</button><button class="link" data-act="home">Back</button></div>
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
  <h1>${won ? 'Bully! You won!' : 'Harrumph! Try again!'}</h1>
  <div class="rb-intro">
    <div class="rb-intro-art">${won ? rbFigure('happy', 'cheer', '', { medal: true }) : rbFigure('sad', 'sit')}</div>
    <div class="rb-intro-text">
      <p class="result"><b>${rb.caught}</b> of ${RB_GOAL} caught.${won ? ` On to level ${rbLevel()}!` : ''}</p>
      <div style="display:flex;gap:14px;align-items:center;flex-wrap:wrap"><button class="start" data-act="rb-go">${won ? 'Next level' : 'Try again'}</button><button class="link" data-act="home">Back</button></div>
    </div>
  </div>`;
}
