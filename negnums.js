/* ---------- Negative numbers (road to algebra) ----------
   Starts with what a negative number is on the number line, then adding and taking away
   (taking away a negative shown as a pattern first), multiplying and dividing (shared with
   Order of operations 13–16), counting minus signs, powers of negatives, (−3)² against −3²,
   negative exponents as a pattern that keeps dividing, and roots: two square roots, cube roots
   of negatives, and the square root of a negative, which no ordinary number answers.
   Every rule shows up first as a picture or a pattern, then on its own.
   Negatives after the first number are written in parentheses, like 3 + (−2).
   Uses helpers from app.js, orderneg.js, powers.js, fractions.js and divide.js at the time a problem is made. */

// superscript for plain text (asks, explanations): nnSup(-2) → ⁻²
const nnSup = e => String(e).replace('-', '−').split('').map(c => c === '−' ? '⁻' : '⁰¹²³⁴⁵⁶⁷⁸⁹'[+c]).join('');
// (−2)³ as html and as plain text
const nnPow = (b, e) => `${b < 0 ? `(−${-b})` : b}<sup>${String(e).replace('-', '−')}</sup>`;
const nnPowT = (b, e) => `${b < 0 ? `(−${-b})` : b}${nnSup(e)}`;
const nnSayPow = (b, e) => b < 0 ? `negative ${-b}, in parentheses, ${e === 2 ? 'squared' : e === 3 ? 'cubed' : `to the power ${e}`}` : sayPow(b, e);
const nnNz = (lo, hi) => { let v; do { v = rand(lo, hi); } while (v === 0); return v; };
const nnDeg = v => `${signed(v)}°`;
const NONE = 'No ordinary number works';

// a number line from lo to hi with labels every `every` (plus 0 and any in `label`), dots and jump arrows
function nnLine(lo, hi, { dots = [], jumps = [], label = [], every = 5 } = {}) {
  const n = hi - lo, U = Math.min(30, 620 / n), x0 = 18, W = Math.round(x0 * 2 + n * U), base = 74, X = v => +(x0 + (v - lo) * U).toFixed(1);
  let s = `<line x1="6" y1="${base}" x2="${W - 6}" y2="${base}" class="nl-line"/>`;
  for (let v = lo; v <= hi; v++) {
    s += `<line x1="${X(v)}" y1="${base - (v === 0 ? 12 : 7)}" x2="${X(v)}" y2="${base + (v === 0 ? 12 : 7)}" class="nl-tick ${v === 0 ? 'zero' : ''}"/>`;
    if (v === 0 || v % every === 0 || label.includes(v)) s += `<text x="${X(v)}" y="${base + 30}" text-anchor="middle" class="nl-num ${v < 0 ? 'neg' : ''}">${signed(v)}</text>`;
  }
  jumps.forEach(([a, b]) => {
    const xa = X(a), xb = X(b), mid = (xa + xb) / 2, h = Math.min(56, 16 + Math.abs(b - a) * U * 0.18), dir = b > a ? 1 : -1;
    s += `<path d="M${xa} ${base - 6}Q${mid} ${base - 6 - h * 1.6} ${xb} ${base - 6}" class="nl-jump"/><path d="M${xb} ${base - 6}l${-dir * 9} -6M${xb} ${base - 6}l${-dir * 3} -11" class="nl-jump"/>`;
  });
  dots.forEach(v => { s += `<circle cx="${X(v)}" cy="${base}" r="8" class="nl-start"/>`; });
  return `<svg class="numline" viewBox="0 0 ${W} ${base + 42}" width="${W}" role="img" aria-label="number line from ${signed(lo)} to ${signed(hi)}">${s}</svg>`;
}
// a pattern of lines, the last one with the box in it
const nnPattern = rows => `<div class="q-lines ng-pattern">${rows.map((r, i) => `<div${i === rows.length - 1 ? ' class="ng-ask"' : ''}>${r}</div>`).join('')}</div>`;
// fraction choices for negative exponents
const nnFr = (d, tag, neg = false) => ({ v: `${neg ? '−' : ''}1/${d}`, html: `${neg ? '−' : ''}${frHtml(1, d)}`, say: `${neg ? 'negative ' : ''}1 over ${d}`, ...(tag ? { tag } : {}) });

function genNegNums(L) {
  const base = { skill: 'negnums', neg: true, fmt: signed };
  const plusMinus = (ans, d) => [...d, [ans + 1, 'counting slip'], [ans - 1, 'counting slip']];
  switch (L) {
    case 1: { // numbers below zero
      const kind = rand(0, 2);
      if (kind === 0) {
        const v = rng() < 0.7 ? -rand(1, 9) : rand(1, 9);
        return { ...base, sub: 'read', visual: nnLine(-10, 10, { dots: [v] }), ask: 'What number is the dot on?', speak: 'What number is the dot on? Numbers to the left of zero are negative.', ans: v,
          distract: plusMinus(v, [[-v, 'forgot the minus sign']]),
          explain: v < 0 ? `The dot is ${pl(-v, 'step')} to the left of zero, so it is ${signed(v)}. Left of zero is negative.` : `The dot is ${pl(v, 'step')} to the right of zero, so it is ${v}.` };
      }
      if (kind === 1) {
        const s = rand(1, 4), len = s + rand(2, 4), seq = Array.from({ length: len }, (_, i) => s - i), ans = seq.pop();
        return { ...base, sub: 'countback', q: `${seq.map(signed).join(', ')}, ${BOX}`, qClass: 'small', ask: 'Keep counting back.', speak: `Count back: ${seq.map(v => v < 0 ? `negative ${-v}` : v).join(', ')}. What comes next?`, ans,
          distract: plusMinus(ans, [[-ans, 'forgot the minus sign'], [0, 'stopped at zero']]),
          explain: `After 0 the count keeps going down: ${[...seq, ans].map(signed).join(', ')}.` };
      }
      const d = rand(1, 6), story = pick([
        `The dragon's castle has floors under the ground. The ground floor is 0 and the floor just below it is −1. The treasure room is ${pl(d, 'floor')} below the ground. What floor number is it?`,
        `On a frosty Candlemas morning it is ${d} degrees below zero. Write the temperature as a number.`,
        `A diver swims ${d} meters below the top of the pond. The top of the water is 0. What number is the diver at?`,
      ]);
      return { ...base, sub: 'story', story, speak: story, ans: -d, distract: plusMinus(-d, [[d, 'forgot the minus sign'], [0, 'stopped at zero']]), explain: `Below zero is negative: ${d} below zero is −${d}.` };
    }
    case 2: { // bigger or smaller
      const kind = rand(0, 2);
      if (kind === 0) {
        let a, b; do { a = rand(-10, 10); b = rand(-10, 10); } while (a === b || (a >= 0 && b >= 0));
        const sym = a > b ? '>' : '<', bothNeg = a < 0 && b < 0, tag = bothNeg ? 'thought the bigger digit is bigger below zero' : 'flipped the sign';
        return { ...base, sub: 'compare', q: `${signed(a)} ${BOX} ${signed(b)}`, visual: rng() < 0.5 ? nnLine(-10, 10, { dots: [a, b], label: [a, b] }) : null, ask: 'Which sign goes in the box?',
          speak: `Which sign goes between ${ngSay(a)} and ${ngSay(b)}? Greater than, or less than?`, ans: sym,
          choices: [{ v: '>', ok: sym === '>', tag, say: 'greater than' }, { v: '<', ok: sym === '<', tag, say: 'less than' }],
          explain: `${signed(a)} is to the ${a < b ? 'left' : 'right'} of ${signed(b)} on the number line, so ${signed(a)} ${sym} ${signed(b)}.${bothNeg ? ' Below zero, the further from zero, the smaller.' : ''}` };
      }
      if (kind === 1) {
        let a, b; do { a = -rand(1, 12); b = rand(-12, 4); } while (a === b);
        const cold = Math.min(a, b), warm = Math.max(a, b);
        return { ...base, sub: 'colder', ask: 'Which is colder?', speak: `Which is colder: ${ngSay(a)} degrees, or ${ngSay(b)} degrees?`, ans: nnDeg(cold),
          choices: [{ v: nnDeg(cold), ok: true, say: `${ngSay(cold)} degrees` }, { v: nnDeg(warm), tag: 'thought the bigger digit is colder', say: `${ngSay(warm)} degrees` }],
          explain: `${nnDeg(cold)} is further below zero than ${nnDeg(warm)}, so it is colder.` };
      }
      const negs = new Set(); while (negs.size < rand(2, 3)) negs.add(-rand(1, 12));
      const all = new Set(negs); while (all.size < 4) all.add(rand(-12, 12));
      const arr = shuffle([...all]);
      const min = Math.min(...arr), closest = Math.max(...arr.filter(v => v < 0));
      return { ...base, sub: 'smallest', ask: 'Which number is the smallest?', speak: `Which number is the smallest? ${arr.map(ngSay).join(', ')}.`, ans: min,
        choices: arr.map(v => ({ v, ok: v === min, tag: v === closest && v !== min ? 'picked the negative closest to zero' : 'picked a bigger number' })),
        explain: `${signed(min)} is the furthest to the left on the number line, so it is the smallest.` };
    }
    case 3: { // opposites
      const kind = rand(0, 2);
      if (kind === 0) {
        const v = nnNz(-9, 9);
        return { ...base, sub: 'opposite', visual: nnLine(-10, 10, { dots: [v], label: [v] }), ask: `What is the opposite of ${signed(v)}?`, speak: `What is the opposite of ${ngSay(v)}? Same distance from zero, other side.`, ans: -v,
          distract: plusMinus(-v, [[v, 'gave the same number'], [0, 'thought it was zero']]),
          explain: `${signed(-v)} is ${Math.abs(v)} steps from zero too, on the other side. That makes it the opposite of ${signed(v)}.` };
      }
      if (kind === 1) {
        const b = rand(2, 12), f = rand(0, 2);
        if (f === 0) return { ...base, sub: 'zero', q: `${b} + (−${b})`, ask: 'A number plus its opposite…', speak: `${b} plus negative ${b}`, ans: 0,
          distract: [[2 * b, 'added the sizes'], [-b, 'other'], [b, 'other'], [1, 'counting slip'], [-1, 'counting slip']], explain: `Go up ${b}, then back down ${b}: you are back at 0. A number plus its opposite is 0.` };
        const ans = f === 1 ? b : -b, q = f === 1 ? `−${b} + ${BOX} = 0` : `${b} + ${BOX} = 0`;
        return { ...base, sub: 'zero-miss', q, ask: 'What gets you back to zero?', speak: f === 1 ? `negative ${b} plus what equals zero?` : `${b} plus what equals zero?`, ans,
          distract: plusMinus(ans, [[-ans, 'got the sign wrong'], [0, 'thought it was zero']]), explain: `${f === 1 ? `−${b} + ${b}` : `${b} + (−${b})`} = 0. A number and its opposite make zero.` };
      }
      const b = rand(2, 12);
      return { ...base, sub: 'double-neg', q: `−(−${b})`, ask: `The minus sign outside means "the opposite of".`, speak: `What is the opposite of negative ${b}?`, ans: b,
        distract: plusMinus(b, [[-b, 'kept the minus sign'], [0, 'thought it was zero']]), explain: `The opposite of −${b} is ${b}. Two minus signs undo each other: −(−${b}) = ${b}.` };
    }
    case 4: { // adding a negative
      const a = rand(3, 12), b = rand(1, a), ans = a - b, useStory = rng() < 0.4;
      const story = useStory ? pick([`The temperature is ${a} degrees. Then it changes by −${b} degrees. What is the temperature now?`, `The elevator in the wizard's tower is on floor ${a}. It moves −${b} floors. Which floor is it on now?`]) : null;
      return { ...base, sub: 'add-neg', q: `${a} + (−${b})`, story, visual: rng() < 0.6 ? nnLine(-2, Math.max(a + 2, 10), { dots: [a], jumps: [[a, ans]], label: [a] }) : null,
        ask: useStory ? null : 'Adding a negative moves you down.', speak: story || `${a} plus negative ${b}`, ans,
        distract: plusMinus(ans, [[a + b, 'added instead of taking away'], [-ans, 'got the sign wrong']]),
        explain: `Adding a negative is like taking away: ${a} + (−${b}) = ${a} − ${b} = ${ans}.` };
    }
    case 5: { // two negatives
      const a = rand(1, 9), b = rand(1, 9), ans = -(a + b), useStory = rng() < 0.4;
      const story = useStory ? pick([`A diver is ${a} meters below the water, at −${a}. The diver swims ${b} meters deeper. Where is the diver now?`, `At sunset it was ${a} degrees below zero (−${a}). By midnight it was ${b} degrees colder. What was the temperature at midnight?`]) : null;
      return { ...base, sub: 'neg-neg', q: `−${a} + (−${b})`, story, visual: rng() < 0.5 ? nnLine(ans - 1, 2, { dots: [-a], jumps: [[-a, ans]], label: [-a] }) : null,
        ask: useStory ? null : 'Start below zero and go further down.', speak: story || `negative ${a} plus negative ${b}`, ans,
        distract: plusMinus(ans, [[a + b, 'forgot the minus sign'], [b - a, 'took away instead'], [a - b, 'took away instead']]),
        explain: `Two negatives make a bigger negative: ${a} + ${b} = ${a + b}, so −${a} + (−${b}) = ${signed(ans)}.` };
    }
    case 6: { // across zero
      if (rng() < 0.5) {
        let a, b; do { a = rand(1, 12); b = rand(1, 15); } while (a === b);
        const ans = -a + b;
        return { ...base, sub: 'up-across', q: `−${a} + ${b}`, visual: rng() < 0.5 ? nnLine(-a - 2, Math.max(ans, 0) + 2, { dots: [-a], jumps: [[-a, ans]], label: [-a] }) : null, ask: 'Watch for zero as you go up.', speak: `negative ${a} plus ${b}`, ans,
          distract: plusMinus(ans, [[-ans, 'got the sign wrong'], [a + b, 'added the sizes'], [-(a + b), 'added the sizes']]), explain: `Start at −${a} and go up ${b}. You land on ${signed(ans)}.` };
      }
      const a = rand(1, 10), b = rand(a + 1, a + 10), ans = a - b;
      return { ...base, sub: 'down-across', q: `${a} + (−${b})`, visual: rng() < 0.5 ? nnLine(ans - 2, a + 2, { dots: [a], jumps: [[a, ans]], label: [a] }) : null, ask: 'Adding a negative moves you down, past zero.', speak: `${a} plus negative ${b}`, ans,
        distract: plusMinus(ans, [[-ans, 'got the sign wrong'], [a + b, 'added the sizes']]), explain: `${a} + (−${b}) = ${a} − ${b}. Go down ${b} from ${a}, past zero, to ${signed(ans)}.` };
    }
    case 7: { // taking away a negative: the pattern
      const a = rng() < 0.25 ? -rand(1, 6) : rand(1, 8), m = rand(1, 3), rows = [];
      for (let j = 2; j >= -m; j--) rows.push(`${ngFirst(a)} − ${ngNext(j)} = ${j === -m ? BOX : ngFirst(a - j)}`);
      const ans = a + m;
      return { ...base, sub: 'minus-pattern', q: nnPattern(rows), qClass: 'small', ask: 'Each answer goes up by 1. Keep the pattern going.',
        speak: `Look at the pattern. ${ngSay(a)} minus 2, minus 1, minus 0. Each answer goes up by 1. What is ${ngSay(a)} minus negative ${m}?`, ans,
        distract: [[a - m, 'took away instead of adding'], [-ans, 'got the sign wrong'], [ans - 1, 'stopped the pattern one step early'], [ans + 1, 'went one step too far']],
        explain: `Each time you take away 1 less, the answer goes up by 1: ${[a - 2, a - 1, a, ...Array.from({ length: m }, (_, i) => a + i + 1)].map(signed).join(', ')}. So ${ngFirst(a)} − (−${m}) = ${signed(ans)}. Taking away a negative is the same as adding!` };
    }
    case 8: { // take away a negative = add, mixed with ordinary taking away
      if (rng() < 0.7) {
        const a = rand(-9, 9), b = rand(1, 9), ans = a + b;
        return { ...base, sub: 'minus-neg', q: `${ngFirst(a)} − (−${b})`, ask: 'Watch the signs!', speak: `${ngSay(a)} minus negative ${b}`, ans,
          distract: plusMinus(ans, [[a - b, 'took away instead of adding'], [-ans, 'got the sign wrong']]),
          explain: `Taking away a negative is the same as adding: ${ngFirst(a)} − (−${b}) = ${ngFirst(a)} + ${b} = ${signed(ans)}.` };
      }
      const a = rand(-6, 9), b = rand(1, 9), ans = a - b;
      return { ...base, sub: 'minus-pos', q: `${ngFirst(a)} − ${b}`, ask: 'Watch the signs!', speak: `${ngSay(a)} minus ${b}`, ans,
        distract: plusMinus(ans, [[a + b, 'added instead of taking away'], [-ans, 'got the sign wrong']]),
        explain: `Taking away ${b} moves down ${b}: ${ngFirst(a)} − ${b} = ${signed(ans)}.` };
    }
    case 9: case 10: case 11: case 12: // multiplying and dividing: the same problems as Order of operations 13–16
      return { ...genOrderNeg(L + 4), skill: 'negnums' };
    case 13: { // count the minus signs
      if (rng() < 0.6) {
        let f, k; do { const n = rand(3, 4); f = Array.from({ length: n }, () => rand(1, 3) * (rng() < 0.5 ? -1 : 1)); k = f.filter(v => v < 0).length; } while (k < 2 || f.every(v => Math.abs(v) === 1));
        const ans = f.reduce((x, y) => x * y, 1), size = Math.abs(ans), sum = f.reduce((x, y) => x + y, 0);
        return { ...base, sub: 'count-signs', q: f.map((v, i) => i ? ngNext(v) : ngFirst(v)).join(' × '), qClass: 'small', ask: 'Count the minus signs first.', speak: f.map(ngSay).join(' times '), ans,
          distract: plusMinus(ans, [[-ans, 'got the sign wrong'], [sum, 'added instead of multiplying']]),
          explain: `There ${k === 1 ? 'is' : 'are'} ${pl(k, 'minus sign')}. ${k % 2 ? 'Pairs make positives, but one is left over, so the answer is negative' : 'Every two make a positive, so the answer is positive'}. ${f.map(Math.abs).join(' × ')} = ${size}, so the answer is ${signed(ans)}.` };
      }
      let f, k; do { f = Array.from({ length: rand(4, 7) }, () => rand(2, 9) * (rng() < 0.55 ? -1 : 1)); k = f.filter(v => v < 0).length; } while (k < 2);
      const pos = k % 2 === 0;
      return { ...base, sub: 'which-sign', q: f.map((v, i) => i ? ngNext(v) : ngFirst(v)).join(' × '), qClass: 'small', ask: "Don't multiply! Will the answer be positive or negative?", speak: `${f.map(ngSay).join(' times ')}. Will the answer be positive or negative?`, ans: pos ? 'positive' : 'negative',
        choices: [{ v: 'positive', ok: pos, tag: 'miscounted the minus signs' }, { v: 'negative', ok: !pos, tag: 'miscounted the minus signs' }],
        explain: `There are ${k} minus signs. ${pos ? `${k} is even, so they all pair up: positive.` : `${k} is odd, so one is left without a partner: negative.`}` };
    }
    case 14: { // powers of a negative, written out
      const [b, e] = pick([[2, 2], [2, 3], [2, 4], [2, 5], [3, 2], [3, 3], [3, 4], [4, 2], [4, 3], [5, 2], [5, 3], [10, 2], [10, 3], [1, rand(3, 7)]]);
      const list = Array(e).fill(`(−${b})`);
      if (rng() < 0.3) {
        const ok = list.join(' × '), third = e % 2 === 0 ? [`−(${factors(b, e)})`, 'left the minus sign out of the power'] : [factors(b, e), 'dropped the minus sign'];
        return { ...base, sub: 'neg-pow-means', q: nnPow(-b, e), ask: `What does ${nnPowT(-b, e)} mean?`, speak: `What does ${nnSayPow(-b, e)} mean?`, ans: ok, wordy: true, sayChoices: true,
          choices: [{ v: ok, ok: true, say: Array(e).fill(`negative ${b}`).join(' times ') }, { v: `(−${b}) × ${e}`, tag: 'multiplied by the exponent', say: `negative ${b} times ${e}` }, { v: list.join(' + '), tag: 'added instead of multiplied', say: Array(e).fill(`negative ${b}`).join(' plus ') }, { v: third[0], tag: third[1], say: third[0] }],
          explain: `The small ${e} says how many (−${b})s to multiply, minus signs and all: ${ok}.` };
      }
      const ans = (-b) ** e;
      return { ...base, sub: 'neg-pow', q: nnPow(-b, e), visual: `<div class="pw-expand">${list.map((f, i) => `<span class="g${Math.floor(i / 2) % 4}">${f}</span>`).join(' <span class="pw-op">×</span> ')}</div>`,
        ask: 'Multiply them all. Each pair of negatives makes a positive.', speak: `What is ${nnSayPow(-b, e)}? Multiply ${e} negative ${b}s.`, ans,
        distract: plusMinus(ans, [[-ans, 'got the sign wrong'], [-b * e, 'multiplied by the exponent'], [b * e, 'multiplied by the exponent']]),
        explain: `${nnPowT(-b, e)} = ${list.join(' × ')} = ${signed(ans)}. ${e % 2 ? `One (−${b}) has no partner, so the answer is negative.` : `Every (−${b}) has a partner, so the answer is positive.`}` };
    }
    case 15: { // even or odd power
      const kind = rand(0, 2);
      if (kind === 0) {
        const b = rand(2, 9), e = rand(5, 15), pos = e % 2 === 0;
        return { ...base, sub: 'pow-sign', q: nnPow(-b, e), ask: "Don't work it out! Positive or negative?", speak: `${nnSayPow(-b, e)}. Will the answer be positive or negative?`, ans: pos ? 'positive' : 'negative',
          choices: [{ v: 'positive', ok: pos, tag: 'mixed up even and odd powers' }, { v: 'negative', ok: !pos, tag: 'mixed up even and odd powers' }],
          explain: `That is ${e} (−${b})s multiplied. ${e} is ${pos ? 'even, so they all pair up: positive' : 'odd, so one is left over: negative'}.` };
      }
      if (kind === 1) {
        const n = rng() < 0.3 ? pick([100, 101, 1000, 999]) : rand(2, 30), ans = n % 2 ? -1 : 1;
        return { ...base, sub: 'minus-one', q: nnPow(-1, n), ask: 'Is the power even or odd?', speak: `What is ${nnSayPow(-1, n)}?`, ans,
          choices: [{ v: ans, ok: true }, { v: -ans, tag: 'mixed up even and odd powers' }, { v: n, tag: 'gave the exponent' }, { v: -n, tag: 'gave the exponent' }],
          explain: `(−1) × (−1) = 1, so every pair makes 1. ${n} is ${n % 2 ? 'odd, so one (−1) is left over: −1' : 'even, so they all pair up: 1'}.` };
      }
      const [b, e] = pick([[2, 5], [2, 6], [3, 3], [3, 4], [10, 3], [5, 3], [2, 7], [1, rand(5, 12)]]), ans = (-b) ** e;
      return { ...base, sub: 'neg-pow', q: nnPow(-b, e), ask: 'Even power: positive. Odd power: negative.', speak: `What is ${nnSayPow(-b, e)}?`, ans,
        distract: plusMinus(ans, [[-ans, 'got the sign wrong'], [-b * e, 'multiplied by the exponent']]), explain: `${nnPowT(-b, e)} = ${Array(e).fill(`(−${b})`).join(' × ')} = ${signed(ans)}.` };
    }
    case 16: { // (−3)² and −3²
      if (rng() < 0.6) {
        const [b, e] = rng() < 0.7 ? [rand(2, 9), 2] : pick([[2, 3], [2, 4], [3, 3], [3, 4], [2, 5]]), paren = rng() < 0.5;
        const ans = paren ? (-b) ** e : -(b ** e);
        return { ...base, sub: paren ? 'paren-in' : 'paren-out', q: paren ? nnPow(-b, e) : `−${pw(b, e)}`, ask: 'Look closely at the parentheses!', speak: paren ? `${nnSayPow(-b, e)}` : `the negative of ${sayPow(b, e)}`, ans,
          distract: plusMinus(ans, [[-ans, paren ? 'missed the parentheses' : 'put the minus sign inside the power'], [-b * e, 'multiplied by the exponent'], [b * e, 'multiplied by the exponent']]),
          explain: paren ? `The minus sign is inside the parentheses, so it gets multiplied too: ${Array(e).fill(`(−${b})`).join(' × ')} = ${signed(ans)}.`
            : `No parentheses, so the power happens first: ${sp(b, e)} = ${b ** e}. Then the minus sign in front: −${b ** e}.` };
      }
      const b = rand(2, 9), sq = b * b, wantNeg = rng() < 0.5;
      const C = {
        paren: { v: `(−${b})²`, html: nnPow(-b, 2), say: `negative ${b}, in parentheses, squared` },
        out: { v: `−${b}²`, html: `−${pw(b, 2)}`, say: `the negative of ${b} squared` },
        prod: { v: `(−${b}) × (−${b})`, say: `negative ${b} times negative ${b}` },
        plain: { v: `${b}²`, html: pw(b, 2), say: `${b} squared` },
        outProd: { v: `−(${b} × ${b})`, say: `the negative of ${b} times ${b}` },
        mixed: { v: `(−${b}) × ${b}`, say: `negative ${b} times ${b}` },
      };
      const ok = wantNeg ? C.out : C.paren, wrongs = wantNeg ? [C.paren, C.prod, C.plain] : [C.out, C.outProd, C.mixed];
      return { ...base, sub: 'paren-which', ask: `Which one equals ${signed(wantNeg ? -sq : sq)}?`, speak: `Which one equals ${ngSay(wantNeg ? -sq : sq)}?`, ans: ok.v, sayChoices: true,
        choices: [{ ...ok, ok: true }, ...wrongs.map(w => ({ ...w, tag: wantNeg ? 'missed the parentheses' : 'put the minus sign inside the power' }))],
        explain: `${wantNeg ? `${ok.v} means the negative of ${b}², so it is −${sq}. The others all make +${sq}.` : `${ok.v} = (−${b}) × (−${b}) = ${sq}. The others all make −${sq}.`}` };
    }
    case 17: { // negative exponents: the pattern
      const b = pick([2, 2, 3, 5, 10]), t = rng() < 0.65 ? -1 : -2, rows = [];
      const val = e => e >= 0 ? String(b ** e) : frHtml(1, b ** -e);
      for (let e = 3; e >= t; e--) rows.push(`${nnPow(b, e)} = ${e === t ? BOX : val(e)}`);
      const d = b ** -t, ok = nnFr(d);
      return { ...base, sub: 'negexp-pattern', q: nnPattern(rows), qClass: 'small', ask: `Each step down divides by ${b}. Keep the pattern going.`,
        speak: `Look at the pattern. ${b} cubed is ${b ** 3}, ${b} squared is ${b * b}, ${b} to the 1 is ${b}, ${b} to the 0 is 1. Each step down divides by ${b}. What is ${b} to the power negative ${-t}?`,
        ans: ok.v, ansLabel: ok.v, sayChoices: true,
        choices: [{ ...ok, ok: true }, { v: `−${d}`, say: `negative ${d}`, tag: 'thought a negative exponent makes a negative number' }, { v: '0', say: 'zero', tag: 'thought the pattern stops at zero' }, nnFr(d, 'made it negative', true)],
        explain: `${b}⁰ = 1. One more step down divides by ${b} again: 1 ÷ ${b} = 1/${b}, so ${nnPowT(b, -1)} = 1/${b}.${t === -2 ? ` Once more: 1/${b} ÷ ${b} = 1/${d}, so ${nnPowT(b, -2)} = 1/${d}.` : ''} A negative exponent makes a small fraction, not a negative number!` };
    }
    case 18: { // negative exponents: 1 over
      const [b, e] = pick([[2, 1], [2, 2], [2, 3], [2, 4], [3, 1], [3, 2], [3, 3], [4, 2], [4, 3], [5, 2], [5, 3], [10, 1], [10, 2], [10, 3]]), d = b ** e;
      if (rng() < 0.55) {
        const extra = {}, add = c => { extra[c.v] = c; return c.v; };
        const ok = add(nnFr(d));
        const wrongs = [[add({ v: `−${d}`, say: `negative ${d}` }), 'made it negative'], [add(nnFr(b * e)), 'multiplied instead of a power'], [add(nnFr(d, null, true)), 'made it negative'], [add({ v: String(d), say: String(d) }), 'dropped the minus sign']];
        return { ...base, sub: 'negexp', q: nnPow(b, -e), ask: 'A negative exponent means "1 over".', speak: `What is ${b} to the power negative ${e}?`, ans: ok, ansLabel: ok, sayChoices: true,
          choices: pickChoices(ok, wrongs, extra), explain: `${nnPowT(b, -e)} = 1/${b}${nnSup(e)} = 1/${d}.` };
      }
      return { ...base, sub: 'negexp-bottom', q: `${nnPow(b, -e)} = ${frHtml(1, BOX)}`, ask: 'A negative exponent means "1 over".', speak: `${b} to the power negative ${e} equals 1 over what?`, ans: d,
        distract: [[-d, 'made it negative'], [b * e, 'multiplied instead of a power'], [b ** (e + 1), 'one too many'], [d + 1, 'counting slip']], explain: `${nnPowT(b, -e)} = 1/${b}${nnSup(e)} = 1/${d}.` };
    }
    case 19: { // two square roots
      const k = rand(2, 12), sq = k * k, kind = rand(0, 2);
      if (kind === 0) return { ...base, sub: 'two-roots', ask: `Which numbers, times themselves, make ${sq}?`, speak: `Which numbers, times themselves, make ${sq}?`, ans: `${k} and −${k}`, wordy: true, sayChoices: true,
        choices: [{ v: `${k} and −${k}`, ok: true, say: `${k} and negative ${k}` }, { v: `only ${k}`, tag: 'forgot the negative one' }, { v: `only −${k}`, say: `only negative ${k}`, tag: 'forgot the positive one' }, { v: `${sq} and −${sq}`, say: `${sq} and negative ${sq}`, tag: 'copied the number' }],
        explain: `${k} × ${k} = ${sq}, and (−${k}) × (−${k}) = ${sq} too. Every positive number has two square roots! The √ sign means the positive one: √${sq} = ${k}.` };
      if (kind === 1) return { ...base, sub: 'neg-root', q: `${BOX} × ${BOX} = ${sq}`, ask: 'The mystery number is below zero.', speak: `A mystery number below zero, times itself, makes ${sq}. What is it?`, ans: -k,
        distract: plusMinus(-k, [[k, 'gave the positive one'], [-sq, 'copied the number']]), explain: `(−${k}) × (−${k}) = ${sq}, so the mystery number is −${k}.` };
      return { ...base, sub: 'how-many-roots', q: `n × n = ${sq}`, ask: 'How many different numbers could n be?', speak: `n times n equals ${sq}. How many different numbers could n be?`, ans: 2, fmt: null,
        choices: [{ v: 2, ok: true }, { v: 1, tag: 'forgot the negative one' }, { v: 0, tag: 'other' }, { v: 3, tag: 'counting slip' }],
        explain: `Two: n could be ${k} or −${k}, because ${k} × ${k} = ${sq} and (−${k}) × (−${k}) = ${sq}.` };
    }
    case 20: { // cube roots of negatives
      const c = pick([1, 2, 3, 4, 5, 10]);
      if (rng() < 0.65) {
        const neg = rng() < 0.7, v = (neg ? -1 : 1) * c ** 3, ans = neg ? -c : c;
        return { ...base, sub: neg ? 'cbrt-neg' : 'cbrt-pos', q: neg ? `∛(−${c ** 3})` : `∛${c ** 3}`, visual: `<div class="pw-expand">${BOX} × ${BOX} × ${BOX} = ${signed(v)}</div>`, ask: 'Find the mystery number.',
          speak: `What is the cube root of ${ngSay(v)}? Which number, times itself, times itself again, makes ${ngSay(v)}?`, ans,
          distract: plusMinus(ans, [[-ans, 'got the sign wrong'], ...(v % 3 === 0 ? [[v / 3, 'divided by 3']] : []), [v, 'copied the number']]),
          explain: `${[ans, ans, ans].map(ngNext).join(' × ')} = ${signed(v)}, so ∛${neg ? `(${signed(v)})` : v} = ${signed(ans)}.${neg ? ' Three negatives multiply to a negative, so a cube root can be negative.' : ''}` };
      }
      const b = pick([1, 2, 3, 4, 5]), ans = -(b ** 3);
      return { ...base, sub: 'neg-cube', q: nnPow(-b, 3), ask: 'Three negatives: pairs make positives, one is left over.', speak: `What is ${nnSayPow(-b, 3)}?`, ans,
        distract: plusMinus(ans, [[-ans, 'got the sign wrong'], [-3 * b, 'multiplied by the exponent']]), explain: `(−${b}) × (−${b}) × (−${b}) = ${b * b} × (−${b}) = ${signed(ans)}.` };
    }
    case 21: { // which roots can you find?
      if (rng() < 0.35) {
        const k = rand(2, 9), m = rand(2, 5);
        return { ...base, sub: 'no-root-which', ask: 'Which one has no answer in ordinary numbers?', speak: 'Which one has no answer in ordinary numbers?', ans: `√(−${k * k})`, sayChoices: true,
          choices: [{ v: `√(−${k * k})`, ok: true, say: `the square root of negative ${k * k}` }, { v: `√${k * k}`, say: `the square root of ${k * k}`, tag: 'mixed up √ of a positive and a negative' }, { v: `∛(−${m ** 3})`, say: `the cube root of negative ${m ** 3}`, tag: "thought cube roots of negatives don't work" }, { v: `(−${k})²`, html: nnPow(-k, 2), say: `negative ${k}, squared`, tag: 'thought squaring a negative is impossible' }],
          explain: `No number times itself makes −${k * k}: ${k} × ${k} = ${k * k}, and (−${k}) × (−${k}) = ${k * k} too. The others work: √${k * k} = ${k}, ∛(−${m ** 3}) = −${m}, (−${k})² = ${k * k}.` };
      }
      const r = rng(), S = n => signed(n), sayN = n => n < 0 ? `negative ${-n}` : String(n);
      const ch = (v, tag) => ({ v, tag, say: v === NONE ? 'no ordinary number works' : sayN(Number(v.replace('−', '-'))) });
      if (r < 0.45) {
        const k = rand(2, 9), sq = k * k;
        return { ...base, sub: 'sqrt-neg', q: `√(−${sq})`, ask: 'Find it if you can.', speak: `What is the square root of negative ${sq}?`, ans: NONE, wordy: true, sayChoices: true,
          choices: [{ ...ch(NONE), ok: true }, ch(S(-k), `thought (−${k}) × (−${k}) is negative`), ch(S(k), 'forgot the minus inside'), ch(S(-sq), 'copied the number')],
          explain: `${k} × ${k} = ${sq} and (−${k}) × (−${k}) = ${sq}. Nothing times itself makes a negative number, so no ordinary number works. (Later in math, people invent new "imaginary" numbers just for this!)` };
      }
      if (r < 0.75) {
        const m = rand(1, 5), cube = m ** 3;
        return { ...base, sub: 'cbrt-neg', q: `∛(−${cube})`, ask: 'Find it if you can.', speak: `What is the cube root of negative ${cube}?`, ans: S(-m), wordy: true, sayChoices: true,
          choices: [{ ...ch(S(-m)), ok: true }, ch(NONE, "thought cube roots of negatives don't work"), ch(S(m), 'lost the minus sign'), ...(cube !== m ? [ch(S(-cube), 'copied the number')] : [ch(S(-3 * m), 'multiplied by 3')])],
          explain: `(−${m}) × (−${m}) × (−${m}) = −${cube}, so ∛(−${cube}) = −${m}. Three negatives make a negative, so this one works.` };
      }
      const k = rand(2, 9), sq = k * k;
      return { ...base, sub: 'sqrt-pos', q: `√${sq}`, ask: 'Find it if you can.', speak: `What is the square root of ${sq}?`, ans: S(k), wordy: true, sayChoices: true,
        choices: [{ ...ch(S(k)), ok: true }, ch(NONE, 'other'), ch(S(sq), 'copied the number'), ch(S(2 * k === sq ? k + 1 : 2 * k), 'other')],
        explain: `${k} × ${k} = ${sq}, so √${sq} = ${k}.` };
    }
    default: { // mixing it all
      const t = rand(0, 4);
      let q, ans, say, steps, slip;
      if (t === 0) { const [b, e] = pick([[2, 2], [2, 3], [2, 4], [3, 2], [3, 3], [4, 2], [5, 2]]), c = rand(1, 12), p = (-b) ** e; q = `${nnPow(-b, e)} + ${c}`; ans = p + c; slip = -p + c; say = `${nnSayPow(-b, e)}, plus ${c}`; steps = `${nnPowT(-b, e)} = ${signed(p)}, then ${signed(p)} + ${c} = ${signed(ans)}`; }
      else if (t === 1) { const b = rand(2, 6), c = rand(1, 20), p = b * b; q = `−${pw(b, 2)} + ${c}`; ans = c - p; slip = p + c; say = `the negative of ${b} squared, plus ${c}`; steps = `${b}² = ${p}, so −${b}² = −${p}, then −${p} + ${c} = ${signed(ans)}`; }
      else if (t === 2) { const k = rand(2, 9), m = rand(2, 6); q = `√${k * k} × (−${m})`; ans = -k * m; slip = k * m; say = `the square root of ${k * k}, times negative ${m}`; steps = `√${k * k} = ${k}, then ${k} × (−${m}) = ${signed(ans)}`; }
      else if (t === 3) { const c = rand(1, 4), m = rand(2, 6); q = `∛(−${c ** 3}) × (−${m})`; ans = c * m; slip = -c * m; say = `the cube root of negative ${c ** 3}, times negative ${m}`; steps = `∛(−${c ** 3}) = −${c}, then (−${c}) × (−${m}) = ${ans}`; }
      else { const a = rand(1, 9), b = rand(2, 6), c = rand(2, 5); q = `${a} − (−${b}) × ${c}`; ans = a + b * c; slip = a - b * c; say = `${a} minus negative ${b}, times ${c}`; steps = `(−${b}) × ${c} = −${b * c} first, then ${a} − (−${b * c}) = ${a} + ${b * c} = ${ans}`; }
      return { ...base, sub: `mix${t}`, q, ask: 'Powers and roots first, then × and ÷, then + and −.', speak: say, ans,
        distract: plusMinus(ans, [[slip, 'got a sign wrong'], [-ans, 'got the sign wrong']]), explain: `${steps}.` };
    }
  }
}
