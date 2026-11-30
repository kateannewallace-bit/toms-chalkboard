/* ---------- Money: what each coin is worth, and dollars-and-cents math ----------
   Level 1: coin values from pictures ("How many cents is a quarter?"), which coin is worth 10¢,
   and how many pennies (or quarters) make a bigger coin or a dollar.
   Levels 6–8: dollars and cents are the same number of cents with a dot two places from the right.
   $2.50 is 250¢. Adding and taking away are ordinary column sums with the dots lined up.
   Uses helpers from app.js and divide.js at the time a problem is made. */

// one coin, big, with no value printed on it
const coinPic = (k, size = 2.6) => { const c = COINS[k], d = Math.round(c.mm * size); return `<img src="${c.img}" width="${d}" height="${d}" class="coin-img" alt="${c.name}">`; };
const dollars = c => `$${Math.floor(c / 100)}.${String(c % 100).padStart(2, '0')}`;
// money in a column with the dots lined up: $2.50 over $0.75
const moneyColumn = (a, b, op) => column(dollars(a), dollars(b), op);

function genCoinValues() {
  const kind = rand(0, 3), keys = ['p', 'n', 'd', 'q'];
  if (kind === 0) { // how many cents is this coin?
    const k = pick(keys), c = COINS[k];
    return { skill: 'money', sub: 'coin-value', visual: `<div class="coins">${coinPic(k, 4)}</div>`, ask: `How many cents is a ${c.name} worth?`, speak: `This is a ${c.name}. How many cents is it worth?`, ans: c.v, fmt: cents,
      distract: keys.filter(x => x !== k).map(x => [COINS[x].v, k === 'd' && x === 'n' ? 'thought the bigger coin is worth more' : 'mixed up the coins']).concat([[100, 'mixed up the coins']]),
      explain: `A ${c.name} is worth ${c.v}¢.${k === 'd' ? ' The dime is the smallest coin, but it is worth more than a penny or a nickel!' : k === 'n' ? ' A nickel is bigger than a dime, but worth less.' : ''}` };
  }
  if (kind === 1) { // which coin is worth this much?
    const k = pick(keys), c = COINS[k];
    return { skill: 'money', sub: 'which-coin', ask: `Which coin is worth ${c.v}¢?`, speak: `Which coin is worth ${c.v} cent${c.v > 1 ? 's' : ''}?`, ans: c.name, pics: true,
      choices: shuffle(keys).map(x => ({ v: COINS[x].name, ok: x === k, html: coinPic(x, 2.4), say: COINS[x].name, tag: k === 'd' && x === 'n' ? 'thought the bigger coin is worth more' : 'mixed up the coins' })),
      ansLabel: `the ${c.name}`, explain: `The ${c.name} is worth ${c.v}¢.` };
  }
  // how many of a small coin make a bigger one (or a dollar)?
  const pairs = [['p', 'n', 5], ['p', 'd', 10], ['p', 'q', 25], ['n', 'd', 2], ['n', 'q', 5], ['q', 'b', 4], ['d', 'b', 10], ['p', 'b', 100]];
  const [small, bigK, ans] = pick(kind === 2 ? pairs.slice(0, 3).concat(pairs.slice(5, 6)) : pairs);
  const bigName = bigK === 'b' ? 'dollar' : COINS[bigK].name, sName = COINS[small].name, plural = small === 'p' ? 'pennies' : `${sName}s`;
  const visual = `<div class="coins">${coinPic(small)}<span class="coin-arrow">→</span>${bigK === 'b' ? '<img src="money/dollar.jpg" width="150" height="64" class="bill-img" alt="one dollar bill">' : coinPic(bigK)}</div>`;
  return { skill: 'money', sub: 'coins-make', visual, ask: `How many ${plural} make a ${bigName}?`, speak: `How many ${plural} make one ${bigName}?`, ans,
    distract: [[COINS[small].v, `gave the value of a ${sName}`], [ans + 1, 'counting slip'], [ans * 2, 'counting slip'], [bigK === 'b' ? 100 : COINS[bigK].v, `gave the cents in a ${bigName}`], [ans - 1, 'counting slip']],
    explain: `A ${bigName} is ${bigK === 'b' ? 100 : COINS[bigK].v}¢ and a ${sName} is ${COINS[small].v}¢. ${bigK === 'b' ? 100 : COINS[bigK].v} ÷ ${COINS[small].v} = ${ans}.` };
}

function genDollarsCents(L) {
  const base = { skill: 'money' };
  if (L === 6) { // the same money written two ways
    const c = rand(1, 9) * 100 + (rng() < 0.3 ? rand(1, 9) : 5 * rand(1, 19)), toDollars = rng() < 0.5;
    const d = dollars(c), wrongs = [[`$${c}.00`, 'made every cent a dollar'], [dollars(Math.floor(c / 10)), 'put the dot in the wrong place'], [`$${Math.floor(c / 100)}.${c % 100}`, 'dropped a zero'], [dollars(c * 10), 'put the dot in the wrong place']];
    if (toDollars) return { ...base, sub: 'to-dollars', q: `${c}¢ = ?`, ask: 'Write it in dollars.', speak: `${c} cents. How do you write that in dollars?`, ans: d,
      choices: pickChoices(d, wrongs.filter(([v]) => v !== d)),
      explain: `100¢ make $1. Put the dot two places from the right: ${c} → ${d}. That is ${Math.floor(c / 100)} dollar${c >= 200 ? 's' : ''} and ${c % 100} cents.` };
    return { ...base, sub: 'to-cents', q: `${d} = ?`, ask: 'How many cents is that?', speak: `${d}. How many cents is that?`, ans: c, fmt: v => `${v}¢`,
      distract: [[c % 100, 'forgot the dollars'], [Math.floor(c / 100), 'counted only the dollars'], [Math.floor(c / 100) * 10 + c % 100, 'counted a dollar as 10¢'], [c + 100, 'off by a dollar'], [c * 10, 'added a zero']],
      explain: `Each dollar is 100¢. ${d} is ${Math.floor(c / 100)} × 100 + ${c % 100} = ${c}¢. Take away the dot and the $, and you have the cents.` };
  }
  // add (7) or take away (8): plain cents sums with the dot two places from the right
  const plus = L === 7, step = rng() < 0.6 ? 5 : 1;
  let a, b;
  if (plus) { a = rand(1, 6) * 100 + step * rand(0, 99 / step | 0); b = rng() < 0.5 ? step * rand(1, 99 / step | 0) : rand(1, 3) * 100 + step * rand(1, 99 / step | 0); }
  else { a = rand(2, 9) * 100 + (rng() < 0.4 ? 0 : step * rand(1, 99 / step | 0)); b = step * rand(1, (a - 1) / step | 0); if (b > a) b = a - step; }
  const ans = plus ? a + b : a - b, sign = plus ? '+' : '−', show = v => v < 100 && rng() < 0.6 ? `${v}¢` : dollars(v);
  const qa = dollars(a), qb = show(b);
  const carry = plus ? (a % 100) + (b % 100) >= 100 : (a % 100) < (b % 100);
  return { ...base, sub: plus ? 'money-add' : 'money-sub', q: `${qa} ${sign} ${qb}`, visual: moneyColumn(a, b, sign), ask: plus ? 'Add the money.' : 'Take away the money.',
    speak: `${saidMoney(a)} ${plus ? 'plus' : 'minus'} ${saidMoney(b)}`, ans, fmt: cents,
    distract: [
      carry ? (plus ? [ans - 100, 'forgot to carry the dollar'] : [ans + 100, 'forgot to borrow a dollar']) : [ans + 100, 'off by a dollar'],
      // mixing up cents and dollars only makes sense when one amount is written in cents
      ...(b < 100 && plus ? [[a + b * 100, 'treated the cents as dollars']] : []),
      ...(b < 100 && !plus && a - b * 10 > 0 ? [[a - b * 10, 'lined up the wrong places']] : []),
      [ans + 10, 'counting slip'], [ans - 10, 'counting slip'], [ans - 100, 'off by a dollar'], [ans + 5, 'counting slip']],
    explain: `In cents: ${a} ${sign} ${b} = ${ans}. Put the dot two places from the right: ${dollars(ans)}. It's ordinary ${plus ? 'adding' : 'taking away'} with the dots lined up.` };
}
