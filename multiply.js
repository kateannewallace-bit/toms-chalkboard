/* ---------- Multiplication: the partner of Division ----------
   Equal groups with pictures, repeated adding, the × sign, turning it around, fact families,
   the facts (×2 ×5 ×10, ×3 ×4, all to 10 × 10), mystery numbers, multiplying by tens,
   stories, and splitting a bigger number to multiply it (23 × 4, then 14 × 12).
   Times tables keeps its one-table drills; this is the general path. Uses helpers from
   app.js and divide.js at the time a problem is made. */

const mulFacts = (a, b) => { const p = a * b; return [[a + b, 'added instead of multiplying'], [a * (b + 1), 'next fact over'], [a * (b - 1), 'next fact over'], [(a + 1) * b, 'next fact over'], [p + 10, 'off by ten']]; };
const MUL_STORIES = [
  (a, b) => `${a} dragons each guard ${b} golden eggs. How many golden eggs are there?`,
  (a, b) => `The knights ride out on ${a} horses, and each horse carries ${b} bags of oats. How many bags of oats?`,
  (a, b) => `Odysseus has ${a} ships, with ${b} sailors rowing on each ship. How many sailors are rowing?`,
  (a, b) => `The Cornish pixies baked ${a} trays of saffron buns, with ${b} buns on each tray. How many buns?`,
  (a, b) => `Captain Hook sends ${a} rowboats across the lagoon, with ${b} pirates in each. How many pirates?`,
  (a, b) => `${a} owls sit in the old oak, and each owl has caught ${b} mice. How many mice?`,
];

function genMultiply(L) {
  const base = { skill: 'multiply' }, [, many] = pick(DIV_THINGS);
  switch (L) {
    case 1: { // equal groups with pictures
      const g = rand(2, 4), e = rand(2, 5), t = g * e;
      return { ...base, story: `There are ${g} plates with ${e} ${many} on each plate. How many ${many} are there in all?`, visual: groupsSvg(g, e, 0, 'plate'), ans: t,
        distract: [[g + e, 'added the plates and the number on each'], [e, 'counted one plate'], [t + e, 'counted a plate twice'], [t - 1, 'counting slip'], [t + 1, 'counting slip']],
        explain: `${g} plates of ${e}: ${Array(g).fill(e).join(' + ')} = ${t}. That is ${g} × ${e} = ${t}.` };
    }
    case 2: { // repeated adding is multiplying
      const g = rand(2, 5), e = rand(2, 9), t = g * e, sum = Array(g).fill(e).join(' + ');
      if (rng() < 0.5) return { ...base, q: sum, ask: 'Which multiplication is the same?', speak: `${sum.replace(/\+/g, 'plus')}. Which multiplication is the same?`, ans: `${g} × ${e}`,
        choices: pickChoices(`${g} × ${e}`, [[`${g} + ${e}`, 'added instead of multiplying'], [`${e} × ${e}`, 'used the same number twice'], [`${g + 1} × ${e}`, 'miscounted the groups'], [`${g} × ${e + 1}`, 'miscounted the groups']].filter(([v]) => v !== `${g} × ${e}`)),
        explain: `${pl(g, 'group')} of ${e}: ${sum} = ${g} × ${e} = ${t}.` };
      return { ...base, q: `${sum} = ${g} × ${e} = ${BOX}`, ask: 'How many in all?', speak: `${sum.replace(/\+/g, 'plus')}. That's ${g} times ${e}. How many in all?`, ans: t,
        distract: mulFacts(g, e), explain: `${sum} = ${t}, so ${g} × ${e} = ${t}.` };
    }
    case 3: { // the × sign means "groups of"
      const g = rand(2, 6), e = rand(2, 8), t = g * e;
      return { ...base, q: `${g} × ${e}`, visual: groupsSvg(g, e, 0, 'bag'), ask: '× means "groups of." How many in all?', speak: `${g} times ${e}. That means ${g} groups of ${e}. How many in all?`, ans: t,
        distract: mulFacts(g, e), explain: `${g} × ${e} means ${g} groups of ${e}: ${t} in all.` };
    }
    case 4: { // turn it around
      let a, b; do { a = rand(2, 9); b = rand(2, 9); } while (a === b);
      const left = rng() < 0.5;
      return { ...base, q: left ? `${a} × ${b} = ${b} × ${BOX}` : `${a} × ${b} = ${BOX} × ${a}`, visual: dots(Math.min(a, b), Math.max(a, b)), ask: 'Turn it around. What goes in the box?',
        speak: `${a} times ${b} is the same as ${left ? `${b} times what` : `what times ${a}`}?`, ans: left ? a : b,
        distract: [[left ? b : a, 'copied the wrong number'], [a * b, 'gave the answer to the multiplication'], [a + b, 'added the numbers'], [(left ? a : b) + 1, 'counting slip']],
        explain: `The dots are ${Math.min(a, b)} rows of ${Math.max(a, b)}, or ${Math.max(a, b)} columns of ${Math.min(a, b)}. Either way it's ${a * b}, so ${a} × ${b} = ${b} × ${a}.` };
    }
    case 5: { // fact families
      let a, b; do { a = rand(2, 9); b = rand(2, 9); } while (a === b);
      const p = a * b, ok = rng() < 0.5 ? `${a} × ${b} = ${p}` : `${b} × ${a} = ${p}`;
      return { ...base, q: `${p} ÷ ${a} = ${b}`, ask: 'Which multiplication fact is in the same family?', speak: `${p} divided by ${a} is ${b}. Which multiplication fact belongs to the same family?`, ans: ok, wordy: true,
        choices: pickChoices(ok, [[`${a} × ${p} = ${b}`, 'mixed up the order'], [`${a} × ${b} = ${p + a}`, 'next fact over'], [`${a} + ${b} = ${p}`, 'added instead of multiplying'], [`${p} × ${a} = ${b}`, 'mixed up the order']]),
        explain: `${a} × ${b} = ${p}, ${b} × ${a} = ${p}, ${p} ÷ ${a} = ${b} and ${p} ÷ ${b} = ${a} are one family: the same three numbers.` };
    }
    case 6: case 7: case 8: { // the facts
      let a = L === 6 ? pick([2, 5, 10]) : L === 7 ? pick([3, 4]) : rand(2, 10), b = rand(L === 8 ? 2 : 1, 10);
      if (rng() < 0.5) [a, b] = [b, a];
      return { ...base, q: `${a} × ${b}`, speak: `${a} times ${b}`, ans: a * b, distract: mulFacts(a, b), explain: `${a} groups of ${b}: ${a} × ${b} = ${a * b}.` };
    }
    case 9: { // mystery number
      const a = rand(2, 9), b = rand(2, 9), p = a * b, first = rng() < 0.5;
      return { ...base, q: first ? `${BOX} × ${b} = ${p}` : `${a} × ${BOX} = ${p}`, ask: 'What number goes in the box?', speak: first ? `What number times ${b} makes ${p}?` : `${a} times what number makes ${p}?`, ans: first ? a : b,
        distract: [[p - (first ? b : a), 'took away instead'], [p, 'copied the total'], [(first ? a : b) + 1, 'next fact over'], [(first ? a : b) - 1, 'next fact over'], [first ? b : a, 'copied a number']],
        explain: `${p} ÷ ${first ? b : a} = ${first ? a : b}, so ${a} × ${b} = ${p}.` };
    }
    case 10: { // multiplying by tens
      const a = rand(2, 9), b = rand(2, 9), big = rng() < 0.3, k = big ? 100 : 10, swap = rng() < 0.5;
      const q = swap ? `${b * k} × ${a}` : `${a} × ${b * k}`, ans = a * b * k;
      return { ...base, q, ask: `Use ${a} × ${b}, then think about the ${big ? 'hundreds' : 'tens'}.`, speak: `${q.replace('×', 'times')}`, ans, fmt: commas,
        distract: [[a * b, `forgot the ${big ? 'hundreds' : 'tens'}`], [ans * 10, 'added an extra zero'], [a * b + k, 'added instead of multiplying'], [ans + k, 'next fact over']],
        explain: `${a} × ${b} = ${a * b}, so ${a} × ${b} ${big ? 'hundreds' : 'tens'} = ${a * b} ${big ? 'hundreds' : 'tens'} = ${commas(ans)}.` };
    }
    case 11: { // stories
      const a = rand(2, 9), b = rand(2, 9), t = a * b;
      return { ...base, sub: 'mul-story', story: pick(MUL_STORIES)(a, b), ans: t, distract: [[a + b, 'added instead of multiplying'], ...mulFacts(a, b).slice(1)],
        explain: `${a} groups of ${b}: ${a} × ${b} = ${t}.` };
    }
    case 12: { // split to multiply: 23 × 4
      let a; do { a = rand(12, 49); } while (a % 10 === 0);
      const b = rand(3, 9), t = Math.floor(a / 10) * 10, o = a % 10, ans = a * b;
      return { ...base, q: `${a} × ${b}`, ask: `Split ${a} into ${t} and ${o}, multiply each, then add.`, speak: `${a} times ${b}. Split ${a} into ${t} and ${o}.`, ans,
        distract: [[t * b + o, 'only multiplied the tens'], [t * b * 10 + ((o * b) % 10), 'forgot to carry'], [t + o * b, 'only multiplied the ones'], [ans + 10, 'off by ten'], [ans - 10, 'off by ten']],
        explain: `${t} × ${b} = ${t * b} and ${o} × ${b} = ${o * b}. ${t * b} + ${o * b} = ${ans}.` };
    }
    default: { // two-digit × two-digit: split one of them
      let a, b; do { a = rand(11, 25); b = rand(11, 19); } while (a % 10 === 0 || b % 10 === 0);
      const bt = 10, bo = b - 10, ans = a * b;
      return { ...base, q: `${a} × ${b}`, ask: `Split ${b} into ${bt} and ${bo}: ${a} × ${bt}, plus ${a} × ${bo}.`, speak: `${a} times ${b}. Split ${b} into 10 and ${bo}.`, ans, fmt: commas,
        distract: [[a * bt + bo, `forgot to multiply the ${bo}`], [a * bt, `forgot the ${bo}`], [a * bo + bt, 'forgot to multiply the 10'], [ans + 10, 'off by ten'], [ans - a, 'one group too few']],
        explain: `${a} × 10 = ${a * 10} and ${a} × ${bo} = ${a * bo}. ${a * 10} + ${a * bo} = ${ans}.` };
    }
  }
}
