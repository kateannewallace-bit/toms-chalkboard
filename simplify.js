/* ---------- Mystery number: simplify ----------
   An equation with a mystery number, worked one step at a time:
   1. "What do you work out first?" Every sign is a button in its family color
      (( ) blue, squares yellow, × ÷ orange, + − green). Tapping the right one boxes its numbers.
   2. "What is 2 × 3?" Pick the value; the equation is rewritten underneath, like working on paper.
   3. When nothing is left to work out, undo the steps around the mystery number, outside first.
   The order rules come from the shape of the expression (the same tree order.js uses), so any
   step that is truly allowed counts as right. Uses helpers from app.js, order.js, thinking.js and divide.js. */

// a minus sign glued to digits (−3) is a negative number; a spaced one (5 − 3) is taking away
const SMP_TOK = /−\d+|\d+|[()+−×÷²☐]/g;
const smpNum = (v, top) => v < 0 ? (top ? `−${-v}` : `(−${-v})`) : String(v);
const SMP_FAM = { '+': 'f-add', '−': 'f-add', '×': 'f-mul', '÷': 'f-mul', '²': 'f-pow' };
const SMP_WORD = { '+': 'plus', '−': 'minus', '×': 'times', '÷': 'divided by', '²': 'squared' };
const SMP_UNDO = { '+': '−', '−': '+', '×': '÷', '÷': '×' };
function smpParse(s) {
  const t = s.match(SMP_TOK); let i = 0;
  const atom = () => {
    if (t[i] === '(') { i++; const e = expr(); i++; e.paren = true; return e; }
    if (t[i] === '☐') { i++; return { box: true }; }
    if (t[i][0] === '−') return { n: -Number(t[i++].slice(1)) };
    return { n: +t[i++] };
  };
  const power = () => { let a = atom(); while (t[i] === '²') { i++; a = { op: '²', l: a }; } return a; };
  const term = () => { let a = power(); while (t[i] === '×' || t[i] === '÷') { const op = t[i++]; a = { op, l: a, r: power() }; } return a; };
  const expr = () => { let a = term(); while (t[i] === '+' || t[i] === '−') { const op = t[i++]; a = { op, l: a, r: term() }; } return a; };
  return expr();
}
const smpHasBox = n => !!n && (!!n.box || smpHasBox(n.l) || smpHasBox(n.r));
const smpIsNum = n => !!n && n.n != null;
const smpCanDo = n => !!n.op && !smpHasBox(n) && smpIsNum(n.l) && (n.op === '²' || smpIsNum(n.r));
const smpCalc = n => n.op === '²' ? n.l.n * n.l.n : BIN[n.op](n.l.n, n.r.n);
function smpEval(n, x) {
  if (n.box) return x;
  if (smpIsNum(n)) return n.n;
  const a = smpEval(n.l, x);
  return n.op === '²' ? a * a : BIN[n.op](a, smpEval(n.r, x));
}
const smpText = (n, letter, top = true) => {
  if (n.box) return letter || '☐';
  if (smpIsNum(n)) return smpNum(n.n, top);
  const s = n.op === '²' ? `${smpText(n.l, letter, false)}²` : `${smpText(n.l, letter, top || !!n.paren)} ${n.op} ${smpText(n.r, letter, false)}`;
  return n.paren ? `(${s})` : s;
};
const smpLine = (sides, letter) => `${smpText(sides[0], letter)} = ${smpText(sides[1], letter)}`;
const smpClone = n => n && { ...n, l: smpClone(n.l), r: smpClone(n.r) };
const smpReplace = (n, target, repl) => n === target ? repl : n && n.op ? { ...n, l: smpReplace(n.l, target, repl), r: smpReplace(n.r, target, repl) } : n;
// every sign, in reading order, with which side it is on
function smpOps(sides) {
  const out = [];
  sides.forEach((t, side) => { const walk = n => { if (!n || !n.op) return; walk(n.l); out.push({ node: n, side }); walk(n.r); }; walk(t); });
  out.forEach((o, i) => { o.id = i; });
  return out;
}
const smpBoxSide = sides => smpHasBox(sides[0]) ? 0 : 1;
// the outermost step around the mystery number, and what undoing it gives
function smpUndo(sides) {
  const b = smpBoxSide(sides), root = sides[b], other = sides[1 - b].n;
  const boxLeft = smpHasBox(root.l), k = boxLeft ? root.r.n : root.l.n;
  let v;
  if (root.op === '+') v = other - k;
  else if (root.op === '×') v = other / k;
  else if (root.op === '−') v = boxLeft ? other + k : k - other;
  else v = boxLeft ? other * k : k / other;
  return { root, b, other, k, boxLeft, v, inner: boxLeft ? root.l : root.r };
}
// work the whole thing through, the way the child will; null if any step is not a whole number ≥ 0
function smpSolve(sides, letter, neg) {
  sides = sides.map(smpClone); const lines = [smpLine(sides, letter)];
  for (let guard = 0; guard < 12; guard++) {
    const b = smpBoxSide(sides);
    if (sides[b].box && smpIsNum(sides[1 - b])) return { lines, ans: sides[1 - b].n };
    const can = smpOps(sides).filter(o => smpCanDo(o.node));
    if (can.length) {
      const o = can[0], v = smpCalc(o.node);
      if (!Number.isInteger(v) || (v < 0 && !neg)) return null;
      sides[o.side] = smpReplace(sides[o.side], o.node, { n: v });
    } else {
      const u = smpUndo(sides);
      if (!Number.isInteger(u.v) || (u.v < 0 && !neg)) return null;
      sides[u.b] = { ...u.inner, paren: false }; sides[1 - u.b] = { n: u.v };
    }
    lines.push(smpLine(sides, letter));
  }
  return null;
}

// a random expression with no mystery number that works out to exactly V
function smpRhs(V, kinds = ['mulAdd', 'mulSub', 'sqAdd']) {
  for (let tries = 0; tries < 40; tries++) {
    const k = pick(kinds);
    if (k === 'mulAdd') { const c = rand(2, 6), d = rand(2, 6); if (c * d <= V) return `${c} × ${d}${V - c * d ? ` + ${V - c * d}` : ''}`; }
    if (k === 'mulSub') { const c = rand(2, 9), d = rand(2, 9), e = c * d - V; if (e > 0 && e < 30) return `${c} × ${d} − ${e}`; }
    if (k === 'sqAdd') { const c = rand(2, 7); if (c * c <= V) return `${c}²${V - c * c ? ` + ${V - c * c}` : ''}`; }
  }
  return String(V);
}
const SMP_FORMS = {
  1: [x => [`☐`, `${rand(2, 9)} + ${rand(2, 6)} × ${rand(2, 6)}`], x => [`☐`, `${rand(2, 6)} × ${rand(2, 6)} + ${rand(2, 9)}`], x => [`☐`, `${rand(4, 9)} × ${rand(3, 6)} − ${rand(2, 9)}`], x => [`☐`, `${rand(20, 40)} − ${rand(2, 4)} × ${rand(2, 5)}`]],
  2: [x => [`☐ + ${rand(2, 5)} × ${rand(2, 6)}`], x => [`${rand(2, 5)} × ${rand(2, 6)} + ☐`], x => [`☐ − ${rand(2, 4)} × ${rand(2, 5)}`]],
  3: [x => [`☐`, `${rand(2, 9)} + ${rand(2, 6)}²`], x => [`☐ + ${rand(2, 6)}²`], x => [`☐ − ${rand(2, 5)}²`], x => [`${rand(2, 6)}² + ☐`]],
  4: [x => [`${rand(2, 5)} × ${rand(2, 5)} + ☐`, null], x => [`☐ + ${rand(2, 9)}`, null], x => [`☐ − ${rand(2, 9)}`, null]],
  5: [x => [`(${rand(6, 12)} − ${rand(1, 5)}) × ${rand(2, 4)} + ☐`], x => [`☐ + (${rand(2, 5)} + ${rand(2, 5)}) × ${rand(2, 3)}`], x => [`☐`, `(${rand(2, 6)} + ${rand(2, 6)}) × ${rand(2, 4)} − ${rand(1, 9)}`]],
  6: [x => [`${rand(2, 5)} × ☐ + ${rand(1, 9)}`, null], x => [`${rand(2, 5)} × ☐ − ${rand(1, 5)}`, null], x => [`☐ × ${rand(2, 5)} + ${rand(1, 9)}`, null]],
  7: [x => [`${rand(2, 5)} × ☐ + ${rand(2, 5)}²`], x => [`${rand(2, 5)} × ☐ − ${rand(2, 3)} × ${rand(2, 3)}`], x => [`${rand(2, 4)}² + ${rand(2, 5)} × ☐`]],
  8: [x => [`${rand(2, 5)} × (☐ + ${rand(1, 6)})`, null], x => [`(☐ − ${rand(1, 4)}) × ${rand(2, 5)}`, null], x => [`${rand(2, 4)} × (☐ + ${rand(1, 5)}) + ${rand(1, 9)}`, null]],
  // negative numbers: glued minus signs are negatives, written (−3) after the first number
  10: [x => [`☐`, `−${rand(2, 5)} × ${rand(2, 5)} + ${rand(2, 20)}`], x => [`☐`, `${rand(2, 9)} + ${rand(2, 4)} × (−${rand(2, 5)})`], x => [`☐`, `−${rand(2, 9)} + ${rand(2, 5)} × ${rand(2, 5)}`]],
  11: [x => [`☐`, `(−${rand(2, 6)}) × (−${rand(2, 5)}) − ${rand(2, 15)}`], x => [`☐`, `${rand(2, 9)} − (−${rand(2, 4)}) × ${rand(2, 4)}`], x => [`☐`, `(−${rand(2, 5)})² − ${rand(2, 20)}`], x => [`☐`, `−${rand(2, 5) * 6} ÷ (−${pick([2, 3, 6])}) + ${rand(1, 9)}`]],
  12: [x => [`☐ + (−${rand(2, 4)}) × ${rand(2, 5)}`], x => [`☐ − (−${rand(2, 4)}) × (−${rand(2, 4)})`], x => [`(−${rand(2, 4)}) × ${rand(2, 4)} + ☐`]],
  13: [x => [`(−${rand(2, 4)}) × ☐ + ${rand(2, 9)}`], x => [`${rand(2, 4)} × ☐ + (−${rand(2, 5)}) × ${rand(2, 3)}`], x => [`(−${rand(2, 3)}) × (☐ + ${rand(1, 4)})`]],
};
const SMP_LEVEL_FORMS = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 6, 7: 7, 8: 8, 9: 7, 10: 10, 11: 11, 12: 12, 13: 13 };

function genSimplify(L) {
  const letter = L === 9 ? 'n' : '', neg = L >= 10;
  for (let tries = 0; tries < 300; tries++) {
    const x = L === 13 && rng() < 0.4 ? -rand(1, 6) : rand(2, 12), [lhs, rhs0] = pick(SMP_FORMS[L === 9 ? pick([7, 8]) : SMP_LEVEL_FORMS[L]])(x);
    let left = smpParse(lhs), rhs = rhs0;
    if (rhs === undefined || rhs === null) {
      // no right side given: it is the value of the left side, written plain (undefined) or as a sum to simplify (null)
      const V = smpEval(left, x);
      if (!Number.isInteger(V) || (V < 2 && !neg) || V === 0) continue;
      rhs = rhs0 === null && V > 0 ? smpRhs(V) : smpNum(V, true);
    }
    let sides = [left, smpParse(rhs)];
    if (lhs === '☐') { sides = [{ box: true }, smpParse(rhs)]; }
    const sol = smpSolve(sides, letter, neg);
    if (!sol || sol.ans > 60 || sol.ans < -60) continue;
    if (lhs === '☐') { /* ☐ = expression: the value is whatever it works out to */ }
    else if (sol.ans !== x) continue;
    const start = smpLine(sides, letter), steps = sol.lines.length - 1;
    if (steps < 2) continue;
    const p = { skill: 'missimp', interactive: 'simplify', letter, neg, fmt: neg ? signed : undefined, sides, lines: [start], ans: sol.ans, choices: [{ v: sol.ans, ok: true }],
      q: `<span class="smp-static">${esc(start).replace(/☐/g, BOX)}</span>`, ask: `Work it out one step at a time, then find the ${letter ? `value of ${letter}` : 'mystery number'}.`,
      speak: `${orderSay(start.replace(/☐/g, ' box '))}. What do you work out first? Tap the sign.`, explain: sol.lines.join('\n= ').replace(/\n= /g, '\n'),
      stage: 'op', wrongTaps: 0, hint: null, nudge: '', rows: [], curNote: '', fresh: null };
    smpPrompt(p);
    return p;
  }
  return genMissing(4);
}
function smpPrompt(p) {
  const can = smpOps(p.sides).some(o => smpCanDo(o.node)), who = p.letter ? p.letter : 'the mystery number';
  p.phase = can ? 'simplify' : 'undo';
  p.prompt = can ? 'What do you work out first? Tap the sign.' : `Nothing left to work out. Now undo the steps around ${who}. Which one do you undo first? Tap the sign.`;
}
const smpSlip = (p, tag, nudge) => { p.tries++; const key = `${p.skill}|${tag}`; state.slips[key] = (state.slips[key] || 0) + 1; p.nudge = nudge; save(); };

// tapped a sign
function smpOp(id) {
  const p = sess.probs[sess.i];
  if (p.done || p.stage !== 'op') return;
  const ops = smpOps(p.sides), o = ops[id];
  if (!o) return;
  if (p.phase === 'simplify') {
    if (smpCanDo(o.node)) {
      const n = o.node, v = smpCalc(n), a = n.l.n, b = n.r && n.r.n;
      const said = n.op === '²' ? `${smpNum(a, false)}²` : `${smpNum(a, true)} ${n.op} ${smpNum(b, false)}`;
      const traps = n.op === '²' ? [[2 * a, 'doubled instead of squaring'], [a + 2, 'added 2 instead of squaring']]
        : n.op === '×' ? [[a + b, 'added instead of multiplying']] : n.op === '+' ? [[a * b, 'multiplied instead of adding']]
        : n.op === '−' ? [[a + b, 'added instead of taking away']] : [[a * b, 'multiplied instead of dividing']];
      if (p.neg && v !== 0) traps.unshift([-v, 'got the sign wrong']);
      p.pick = { node: n, side: o.side, kind: 'do', v, note: `${said} = ${smpNum(v, true)}` };
      p.ask2 = `What is ${said}?`;
      p.vals = shuffle(pickChoices(v, [...traps, [v + 1, 'counting slip'], [v - 1, 'counting slip'], [v + 10, 'off by ten']].filter(([w]) => (w >= 0 || p.neg) && Number.isInteger(w))));
      p.stage = 'val'; p.nudge = ''; p.wrongTaps = 0; p.hint = null;
    } else {
      const inner = smpOps([o.node]).find(q => smpCanDo(q.node));
      let msg, tag;
      if (smpHasBox(o.node)) { msg = `That part has ${p.letter || 'the mystery number'} in it, so we can't work it out yet. Find a part with only numbers.`; tag = 'tried to work out the mystery part'; }
      else if (inner && inner.node.paren) { msg = 'Not yet. Parentheses come first.'; tag = 'skipped the parentheses'; }
      else if (inner && inner.node.op === '²') { msg = 'Not yet. Squares come before × ÷ + −.'; tag = 'skipped the square'; }
      else if (inner && (inner.node.op === '×' || inner.node.op === '÷') && (o.node.op === '+' || o.node.op === '−')) { msg = 'Not yet. × and ÷ come before + and −.'; tag = 'did + or − before × or ÷'; }
      else { msg = 'Not yet. When the signs are the same kind, go left to right.'; tag = 'did not go left to right'; }
      smpSlip(p, tag, msg); smpMaybeHint(p, ops.filter(q => smpCanDo(q.node)));
    }
  } else {
    const u = smpUndo(p.sides);
    if (o.node === u.root) {
      const { k, other, v, boxLeft } = u, op = u.root.op, inv = SMP_UNDO[op];
      p.pick = { node: u.root, kind: 'undo', v, u, note: op === '−' && !boxLeft || op === '÷' && !boxLeft ? `undid ${op}` : `undid ${op} ${smpNum(k, false)} on both sides` };
      const N1 = v => smpNum(v, true), N2 = v => smpNum(v, false);
      p.ask2 = op === '−' && !boxLeft ? `${N1(k)} − ${p.letter || '☐'} = ${N2(other)}. What is ${N1(k)} − ${N2(other)}?` : op === '÷' && !boxLeft ? `What is ${N1(k)} ÷ ${N2(other)}?`
        : `Undo ${op} ${N2(k)} on both sides. What is ${N1(other)} ${inv} ${N2(k)}?`;
      const same = op === '+' ? other + k : op === '−' ? Math.abs(other - k) : op === '×' ? other * k : Math.round(other / k);
      p.vals = shuffle(pickChoices(v, [[same, 'did the same step instead of undoing it'], [v + 1, 'counting slip'], [v - 1, 'counting slip'], [v + 2, 'counting slip'], ...(p.neg ? [[-v, 'got the sign wrong']] : [])].filter(([w]) => (w >= 0 || p.neg) && Number.isInteger(w))));
      p.stage = 'val'; p.nudge = ''; p.wrongTaps = 0; p.hint = null;
    } else {
      smpSlip(p, 'undid the wrong step first', `Undo the outside step first. The last thing done to ${p.letter || 'the mystery number'} is the first thing to undo.`);
      smpMaybeHint(p, ops.filter(q => q.node === u.root));
    }
  }
  render(!p.pick);
}
// after two wrong taps in a row, the right sign starts to glow
function smpMaybeHint(p, good) { p.wrongTaps++; p.pick = null; if (p.wrongTaps >= 2 && good.length) p.hint = good[0].id; }

// picked a value
function smpVal(i) {
  const p = sess.probs[sess.i];
  if (p.done || p.stage !== 'val') return;
  const c = p.vals[i];
  if (!c || c.bad) return;
  if (!c.ok) { c.bad = true; smpSlip(p, c.tag || 'arithmetic slip', 'Not quite. Have another go.'); render(true); return; }
  const pk = p.pick;
  // keep this line on the board as a finished step, then write the next line under it
  p.pick = null;
  p.rows.push(smpRowHtml(p, true));
  const fresh = { n: pk.v };
  if (pk.kind === 'do') p.sides[pk.side] = smpReplace(p.sides[pk.side], pk.node, fresh);
  else { const u = pk.u; p.sides[u.b] = { ...u.inner, paren: false }; p.sides[1 - u.b] = fresh; }
  p.fresh = fresh; p.curNote = pk.note;
  p.lines.push(smpLine(p.sides, p.letter));
  p.pick = null; p.vals = null; p.stage = 'op'; p.nudge = ''; p.hint = null; p.wrongTaps = 0;
  const b = smpBoxSide(p.sides);
  if (p.sides[b].box && smpIsNum(p.sides[1 - b])) { p.stage = 'solved'; p.explain = `${p.letter ? `${p.letter} is` : 'The mystery number is'} ${smpNum(p.ans, true)}.`; gotIt(p); }
  else smpPrompt(p);
  render();
  if (!p.done && typeof autoSay === 'function' && state.voice === 'all') say(p.phase === 'simplify' ? 'What do you work out next?' : p.prompt);
}

// stat: a finished line (no buttons, no highlights except the number that step produced)
function smpNodeHtml(p, n, ids, top = true, stat = false) {
  if (n.box) return p.letter ? VAR(p.letter) : BOX;
  const pk = stat ? null : p.pick, undoHi = pk && pk.kind === 'undo';
  if (smpIsNum(n)) return `<span class="smp-n${undoHi && (n === pk.u.root.l || n === pk.u.root.r) ? ' smp-hl1' : ''}${n === p.fresh ? ' smp-new' : ''}">${smpNum(n.n, top)}</span>`;
  const id = ids.get(n), fam = SMP_FAM[n.op], picked = pk && pk.node === n;
  const sign = n.op === '²' ? '2' : n.op;
  const btn = !stat && p.stage === 'op' && !p.done
    ? `<button class="smp-op ${fam}${p.hint === id ? ' hint' : ''}" data-act="smp-op" data-id="${id}" aria-label="${SMP_WORD[n.op]}">${sign}</button>`
    : `<span class="smp-op ${fam}${picked ? ' picked' : ''}">${sign}</span>`;
  let s = n.op === '²' ? `<span class="smp-pow">${smpNodeHtml(p, n.l, ids, false, stat)}<span class="smp-sup">${btn}</span></span>` : `${smpNodeHtml(p, n.l, ids, top || !!n.paren, stat)}${btn}${smpNodeHtml(p, n.r, ids, false, stat)}`;
  if (picked && pk.kind === 'do') s = `<span class="smp-hl">${s}</span>`;
  return n.paren ? `<span class="smp-par">(</span>${s}<span class="smp-par">)</span>` : s;
}
// one line of the working: label, left side, =, right side, and what this step did
function smpRowHtml(p, stat) {
  const ids = new Map(smpOps(p.sides).map(o => [o.node, o.id])), undoHi = !stat && p.pick && p.pick.kind === 'undo';
  const side = k => { const t = p.sides[k]; return undoHi && k !== p.pick.u.b ? `<span class="smp-n smp-hl1">${smpNum(t.n, true)}</span>` : smpNodeHtml(p, t, ids, true, stat); };
  const n = p.rows.length, label = n === 0 ? 'Start' : p.done ? 'Answer' : `Step ${n}`;
  return `<div class="smp-row ${stat ? 'old' : p.done ? 'cur solved' : 'cur'}"><span class="smp-lab">${label}</span><span class="smp-L">${side(0)}</span><span class="smp-eq">=</span><span class="smp-R">${side(1)}</span><span class="smp-note">${esc(p.curNote || (n === 0 ? 'the problem' : ''))}</span></div>`;
}
function simplifyHtml(p) {
  const cur = smpRowHtml(p, false);
  let ask = '';
  if (!p.done && p.stage === 'op') ask = `<p class="smp-ask">${esc(p.prompt)}</p>`;
  if (!p.done && p.stage === 'val') ask = `<p class="smp-ask">${esc(p.ask2)}</p><div class="choices">${p.vals.map((c, i) => `<button class="choice ${c.bad ? 'no' : ''}" data-act="smp-val" data-i="${i}" ${c.bad ? 'disabled' : ''}><span class="key">${i + 1}</span>${smpNum(c.v, true)}</button>`).join('')}</div>`;
  const key = '<p class="smp-key"><span class="smp-par">( )</span> first · <span class="f-pow">x²</span> next · <span class="f-mul">× ÷</span> next · <span class="f-add">+ −</span> last</p>';
  return `<div class="smp-box"><div class="smp-work">${p.rows.join('')}${cur}</div>${ask}${p.done ? '' : key}</div>`;
}
