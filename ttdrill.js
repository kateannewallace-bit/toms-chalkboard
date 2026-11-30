/* ---------- Times tables drill: one table at a time, 1 to 12, each up to ×20 ----------
   Goal: every fact from 1 × 1 to 12 × 20 known by heart.
   Each table has five steps: in order to ×10, in order to ×20, mixed to ×10, mixed to ×20,
   then mixed either way round (7 × 8 and 8 × 7). A round is the whole table once; 90% right on
   the first try moves that table up a step, and 95% on the last step earns its star.
   Answers go in on the number pad. A miss shows the answer, then the same fact comes straight
   back, again two problems later, and again four after that. Facts missed in one round are
   slipped into the next round of that table. Uses helpers from app.js. */

const TT_LEVELS = ['In order, ×1 to ×10', 'In order, ×1 to ×20', 'Mixed up, ×1 to ×10', 'Mixed up, ×1 to ×20', 'Mixed up, either way round'];
const TT_GAPS = [1, 4, 9];   // where a missed fact comes back: next, then after 2 more, then after 4 more
const ttInfo = n => { state.tt = state.tt || {}; return state.tt[n] = state.tt[n] || { level: 1, missed: {}, star: false, rounds: 0 }; };

function ttProb(n, k, L, again) {
  const swap = L >= 5 && Math.random() < 0.5, a = swap ? k : n, b = swap ? n : k, ans = n * k;
  const distract = [[n * (k + 1), 'next fact over'], [n * (k - 1), 'next fact over'], [n + k, 'added instead of multiplied'], [ans + 10, 'off by ten'], [ans - 10, 'off by ten']];
  return { skill: 'times', kind: 'drill', drill: n, fact: k, level: L, pad: true, oneTry: true, again: !!again,
    q: `${a} × ${b}`, speak: `${a} times ${b}`, ans, distract, choices: buildChoices(ans, distract, false),
    explain: k > 10 ? `${n} × ${k} = ${n} × 10 + ${n} × ${k - 10} = ${n * 10} + ${n * (k - 10)} = ${ans}` : `${a} × ${b} = ${ans}`,
    drillLabel: `Times tables · the ${n}s · ${TT_LEVELS[L - 1]}${again ? ' · <b class="tag again">Again</b>' : ''}`,
    tries: 0, wrong: [], done: false, revealed: false, key: `tt${n}x${k}`, seed: 0 };
}
function startDrill(n) {
  const t = ttInfo(n), L = t.level, top = L === 1 || L === 3 ? 10 : 20;
  let ks = Array.from({ length: top }, (_, i) => i + 1);
  if (L >= 3) ks = shuffle(ks);
  const probs = ks.map(k => ttProb(n, k, L));
  // facts missed last time come back early as extra practice
  Object.keys(t.missed).map(Number).slice(0, 5).forEach((k, j) => probs.splice(Math.min(probs.length, 2 + j * 3), 0, ttProb(n, k, L, true)));
  sess = { probs, i: 0, results: [], cleared: 0, drill: n, drillLevel: L };
  screen = 'play'; render(); autoSay();
}
// a missed fact: ask it again right away, then twice more with growing gaps
function drillRepeat(p) {
  if (!sess || !sess.drill) return;
  for (let j = sess.probs.length - 1; j > sess.i; j--) if (sess.probs[j].again && sess.probs[j].fact === p.fact) sess.probs.splice(j, 1);
  TT_GAPS.forEach(d => sess.probs.splice(Math.min(sess.i + d, sess.probs.length), 0, ttProb(p.drill, p.fact, p.level, true)));
}
// end of a drill round: move the table up, remember what was missed
function drillFinish() {
  const n = sess.drill, t = ttInfo(n), L = sess.drillLevel;
  const orig = sess.probs.filter(p => !p.again && p.done);
  const firstRight = p => p.tries === 0 && !p.revealed && !p.helped;
  const right = orig.filter(firstRight).length, total = orig.length, missedNow = new Set(sess.probs.filter(p => p.done && !firstRight(p)).map(p => p.fact));
  orig.forEach(p => { if (missedNow.has(p.fact)) t.missed[p.fact] = (t.missed[p.fact] || 0) + 1; else delete t.missed[p.fact]; });
  t.rounds++;
  const pct = total ? right / total : 0;
  let msg;
  if (L < 5 && pct >= 0.9) { t.level = L + 1; msg = `${right} of ${total} right the first time. The ${n}s move up to step ${L + 1} of 5: ${TT_LEVELS[L].toLowerCase()}!`; }
  else if (L === 5 && pct >= 0.95) { const was = t.star; t.star = true; msg = `${right} of ${total} right the first time, mixed up both ways. ${was ? `The ${n}s are still a star table!` : `The ${n}s table is mastered! ★`}`; }
  else msg = `${right} of ${total} right the first time. ${L === 5 ? 'The star needs 19 of 20' : `The next step needs ${Math.ceil(total * 0.9)} of ${total}`}, so the ${n}s stay on step ${L} (${TT_LEVELS[L - 1].toLowerCase()}) for now.`;
  const tricky = [...missedNow].sort((a, b) => a - b).map(k => `${n} × ${k} = ${n * k}`);
  sess.drillMsg = { n, msg, tricky };
  save();
}
function ttPicker() {
  const btn = n => { const t = (state.tt || {})[n], L = t ? t.level : 1; return `<button class="tt-btn${t && t.star ? ' star' : ''}" data-act="tt" data-n="${n}" aria-label="Practice the ${n} times table, step ${L} of 5"><b>${n}</b><small>${t && t.star ? '★' : `${L}/5`}</small></button>`; };
  return `<div class="tt-pick"><span>One table, ×1 to ×20</span><div class="tt-grid">${Array.from({ length: 12 }, (_, i) => btn(i + 1)).join('')}</div></div>`;
}
function drillDoneHtml() {
  const d = sess.drillMsg;
  if (!d) return '';
  return `<section><h2>The ${d.n}s table</h2><p>${esc(d.msg)}</p>${d.tricky.length ? `<p class="note">Tricky ones to say out loud together: ${esc(d.tricky.join(' · '))}</p>` : ''}
    <div class="row-btns"><button class="ghost" data-act="tt" data-n="${d.n}">Do the ${d.n}s again</button></div></section>`;
}
