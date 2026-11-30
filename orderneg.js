/* ---------- Order of operations 13–17: multiplying and dividing negative numbers ----------
   A negative times a positive as repeated jumps left on a number line; negative × negative as a
   pattern that keeps going past zero; the sign rule; dividing with the same fact families; then
   negatives inside the order of operations. Negative numbers after the first are written in
   parentheses, like 3 × (−2). Uses helpers from app.js. */

const ngFirst = v => v < 0 ? `−${-v}` : String(v);
const ngNext = v => v < 0 ? `(−${-v})` : String(v);
const ngSay = v => v < 0 ? `negative ${-v}` : String(v);
// jumps of size b (negative), a times, starting at 0
function negJumps(a, b) {
  const end = a * b, lo = Math.min(end, 0) - 1, hi = 2, n = hi - lo, W = 360, x0 = 14, step = (W - 28) / n, X = v => +(x0 + (v - lo) * step).toFixed(1);
  let s = `<line x1="${x0}" y1="60" x2="${W - 14}" y2="60" class="nl-axis"/>`;
  for (let v = lo; v <= hi; v++) {
    const big = v === 0 || v % 5 === 0;
    s += `<line x1="${X(v)}" y1="${big ? 52 : 55}" x2="${X(v)}" y2="${big ? 68 : 65}" class="nl-tick ${v === 0 ? 'zero' : ''}"/>`;
    if (big || v === end) s += `<text x="${X(v)}" y="86" text-anchor="middle" class="nl-num ${v < 0 ? 'neg' : ''}">${ngFirst(v)}</text>`;
  }
  for (let i = 0; i < a; i++) { const x1 = X(i * b), x2 = X((i + 1) * b), mx = (x1 + x2) / 2; s += `<path d="M${x1} 56 Q${mx} ${20} ${x2} 56" class="nl-jump"/>`; }
  s += `<circle cx="${X(0)}" cy="60" r="6" class="nl-start"/>`;
  return `<svg class="numline" viewBox="0 0 ${W} 96" width="${W}" role="img" aria-label="${a} jumps of ${b} from zero">${s}</svg>`;
}

function genOrderNeg(L) {
  const base = { skill: 'order', neg: true, fmt: signed, noFlip: true };
  const nz = (lo, hi) => { let v; do { v = rand(lo, hi); } while (v === 0); return v; };
  switch (L) {
    case 13: { // times a negative: repeated jumps left
      const a = rand(2, 4), k = rand(2, 5), b = -k, ans = a * b, swap = rng() < 0.3;
      const q = swap ? `${ngFirst(b)} × ${a}` : `${a} × ${ngNext(b)}`;
      const story = pick([`A troll takes ${k} gold coins from you, ${a} times. How much has your treasure changed?`, `A frog jumps ${k} steps to the left, ${a} times, starting at 0. Where does it land?`, `The temperature drops ${k} degrees every hour for ${a} hours. How much has it changed?`]);
      return { ...base, q, visual: negJumps(a, b), story: rng() < 0.4 ? story : null, ask: rng() < 0.4 ? null : `What is ${q}?`, speak: `${swap ? `${ngSay(b)} times ${a}` : `${a} times ${ngSay(b)}`}. That is ${a} jumps of ${ngSay(b)}.`, ans,
        distract: [[-ans, 'forgot the minus sign'], [a + b, 'added instead of multiplying'], [ans + k, 'one jump too few'], [ans - k, 'one jump too many']],
        explain: `${a} groups of ${ngSay(b)}: ${Array(a).fill(ngFirst(b)).join(' + ')} = ${ngFirst(ans)}. A positive times a negative is negative.` };
    }
    case 14: { // negative × negative: follow the pattern past zero
      const k = rand(2, 5), m = rand(1, 3), rows = [];
      for (let j = 3; j >= -m; j--) rows.push(j === -m ? `<div class="ng-ask">−${k} × ${ngNext(j)} = ${BOX}</div>` : `<div>−${k} × ${ngNext(j)} = ${ngFirst(-k * j)}</div>`);
      const ans = k * m;
      return { ...base, q: `<div class="q-lines ng-pattern">${rows.join('')}</div>`, qClass: 'small', ask: `Each answer goes up by ${k}. Keep the pattern going.`,
        speak: `Look at the pattern. Negative ${k} times 3, times 2, times 1, times 0. Each answer goes up by ${k}. What is negative ${k} times negative ${m}?`, ans,
        distract: [[-ans, 'kept the minus sign'], [ans - k, 'stopped the pattern one step early'], [ans + k, 'went one step too far'], [k + m, 'added instead of multiplying']],
        explain: `Going down the list, each answer goes up by ${k}: ${[0, ...Array.from({ length: m }, (_, i) => k * (i + 1))].map(ngFirst).join(', ')}. So −${k} × ${ngNext(-m)} = ${ans}. A negative times a negative is positive!` };
    }
    case 15: { // which sign?
      let a, b; do { a = nz(-9, 9); b = nz(-9, 9); } while (a > 0 && b > 0 || Math.abs(a) < 2 || Math.abs(b) < 2);
      const ans = a * b, q = `${ngFirst(a)} × ${ngNext(b)}`, same = (a < 0) === (b < 0);
      return { ...base, sub: same ? 'neg-same' : 'neg-diff', q, ask: 'Multiply. Watch the signs!', speak: `${ngSay(a)} times ${ngSay(b)}`, ans,
        distract: [[-ans, 'got the sign wrong'], [a + b, 'added instead of multiplying'], [ans + (ans > 0 ? -1 : 1) * Math.abs(a), 'next fact over'], [-(Math.abs(a) + Math.abs(b)), 'added instead of multiplying']],
        explain: `${Math.abs(a)} × ${Math.abs(b)} = ${Math.abs(ans)}. ${same ? 'The signs are the same, so the answer is positive' : 'The signs are different, so the answer is negative'}: ${ngFirst(ans)}.` };
    }
    case 16: { // dividing with negatives, from the times fact
      let d, q; do { d = nz(-9, 9); q = nz(-9, 9); } while (d > 0 && q > 0 || Math.abs(d) < 2 || Math.abs(q) < 2);
      const t = d * q, qq = `${ngFirst(t)} ÷ ${ngNext(d)}`, same = (t < 0) === (d < 0);
      return { ...base, q: qq, ask: 'Divide. The signs work the same way as times.', speak: `${ngSay(t)} divided by ${ngSay(d)}`, ans: q,
        distract: [[-q, 'got the sign wrong'], [t - d, 'took away instead of dividing'], [q + 1, 'next fact over'], [q - 1, 'next fact over']],
        explain: `${ngFirst(d)} × ${ngNext(q)} = ${ngFirst(t)}, so ${qq} = ${ngFirst(q)}. ${same ? 'Same signs make a positive' : 'Different signs make a negative'}, just like times.` };
    }
    default: { // negatives inside the order of operations
      const kind = rand(0, 3);
      let a = nz(-6, 6), b = nz(-6, 6), c = rand(2, 15), d = nz(-5, 5);
      if (a > 0 && b > 0) a = -a;
      let q, ans, ltr, say, steps;
      if (kind === 0) { q = `${ngFirst(a)} × ${ngNext(b)} + ${c}`; ans = a * b + c; ltr = a * (b + c); steps = `${ngFirst(a)} × ${ngNext(b)} = ${ngFirst(a * b)}, then ${ngFirst(a * b)} + ${c} = ${ngFirst(ans)}`; say = `${ngSay(a)} times ${ngSay(b)} plus ${c}`; }
      else if (kind === 1) { q = `${c} + ${ngNext(a)} × ${ngNext(b)}`; ans = c + a * b; ltr = (c + a) * b; steps = `${ngFirst(a)} × ${ngNext(b)} = ${ngFirst(a * b)}, then ${c} + ${ngNext(a * b)} = ${ngFirst(ans)}`; say = `${c} plus ${ngSay(a)} times ${ngSay(b)}`; }
      else if (kind === 2) { q = `${ngFirst(a)} × ${ngNext(b)} − ${c}`; ans = a * b - c; ltr = a * (b - c); steps = `${ngFirst(a)} × ${ngNext(b)} = ${ngFirst(a * b)}, then ${ngFirst(a * b)} − ${c} = ${ngFirst(ans)}`; say = `${ngSay(a)} times ${ngSay(b)} minus ${c}`; }
      else { const t = a * d; q = `${ngFirst(t)} ÷ ${ngNext(a)} + ${c}`; ans = d + c; ltr = t / (a + c); steps = `${ngFirst(t)} ÷ ${ngNext(a)} = ${ngFirst(d)}, then ${ngFirst(d)} + ${c} = ${ngFirst(ans)}`; say = `${ngSay(t)} divided by ${ngSay(a)} plus ${c}`; }
      const signSlip = kind === 3 ? -d + c : -(a * b) + (kind === 2 ? -c : c);
      return { ...base, q, ask: '× and ÷ first, then + and −. Watch the signs!', speak: say, ans,
        distract: [[signSlip, 'got a sign wrong'], ...(Number.isInteger(ltr) ? [[ltr, 'went left to right']] : []), [ans + 1, 'counting slip'], [ans - 1, 'counting slip']],
        explain: `${steps}.` };
    }
  }
}
