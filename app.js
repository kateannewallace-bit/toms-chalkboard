// All problem randomness goes through rng(), which makeProblem seeds so a missed problem can come back exactly.
let rng = Math.random;
function seeded(seed) { let t = seed >>> 0; return () => { t += 0x6D2B79F5; let r = Math.imul(t ^ (t >>> 15), 1 | t); r ^= r + Math.imul(r ^ (r >>> 7), 61 | r); return ((r ^ (r >>> 14)) >>> 0) / 4294967296; }; }
const newSeed = () => Math.floor(Math.random() * 2 ** 31);
const rand = (a, b) => a + Math.floor(rng() * (b - a + 1));
const pick = a => a[Math.floor(rng() * a.length)];
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const isSq = n => Number.isInteger(Math.sqrt(n));
const ONES_W = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'];
const TENS_W = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];
function numberWords(n) {  // up to 9,999: 1465 → "one thousand, four hundred sixty-five"
  const under100 = x => x < 20 ? ONES_W[x] : TENS_W[Math.floor(x / 10)] + (x % 10 ? '-' + ONES_W[x % 10] : '');
  const under1000 = x => (x >= 100 ? ONES_W[Math.floor(x / 100)] + ' hundred' + (x % 100 ? ' ' : '') : '') + (x % 100 || x < 100 ? under100(x % 100) : '');
  if (n >= 1000) return ONES_W[Math.floor(n / 1000)] + ' thousand' + (n % 1000 ? (n % 1000 >= 100 ? ', ' : ' ') + under1000(n % 1000) : '');
  return under1000(n);
}
const pl = (n, word) => `${n} ${word}${n === 1 ? '' : 's'}`;  // 1 ten, 2 tens
const BOX = '<span class="box" aria-label="mystery number"></span>';
// The child's name, set on the grown-ups page. Stories fall back to "Pip" until a name is set.
const childName = () => (state.childName || '').trim();
const N = () => childName() || 'Pip';
const greet = s => childName() ? `${s}, ${childName()}!` : `${s}!`;

const SKILLS = {
  add:      { name: 'Addition',          levels: ['Sums to 10', 'Make a ten (8 + 7)', 'Two-digit + one-digit, carrying', 'Two-digit + two-digit, carrying', 'Three-digit + two-digit', 'Three-digit + three-digit', 'Four-digit adding'] },
  sub:      { name: 'Subtraction',     levels: ['Within 10', 'Within 20', 'Two-digit − one-digit', 'Two-digit − two-digit, no borrowing', 'Two-digit with borrowing', 'Three-digit with borrowing'] },
  place:    { name: 'Place value',     levels: ['Tens and ones blocks', 'Hundreds, tens and ones blocks', 'Value of a digit', 'Expanded form (300 + 40 + 6)', 'Compare with > and <', 'Regrouping (13 tens)', 'Thousands blocks', 'Value of a digit to 9,999', 'Value of a digit to 999,999', 'Compare big numbers', 'Listen and find the number'] },
  patterns: { name: 'Counting patterns', levels: ['Skip-count by 5s and 10s', 'Even or odd?', 'Count by 10s and 100s from any number', 'Count back by 10s and 100s'] },
  arrays:   { name: 'Arrays',          levels: ['How many dots?', 'Match the number sentence', 'Bigger arrays', 'Equal rows (first sharing)'] },
  money:    { name: 'Money',           levels: ['How many cents is each coin?', 'Pennies, nickels and dimes', 'Add quarters', 'Coins and dollars', 'Money stories', 'Dollars and cents: 250¢ = $2.50', 'Add money ($2.50 + 75¢)', 'Take away money ($5.00 − $1.25)', 'Pay and get change', 'How many can you buy?', 'Shopping trip: change in bills and coins'] },
  time:     { name: 'Telling time',    levels: ["O'clock", 'Half past', 'Quarter past and quarter to', 'Five-minute times', 'Almost the next hour (5:50)', 'How much later? (whole hours)', 'How much later? (minutes)', 'How long did it take?', 'Days, weeks and months', 'Read a calendar page'] },
  measure:  { name: 'Measuring',       levels: ['Measure with a ruler', "Ruler that doesn't start at 0", 'How much longer?', 'Length stories'] },
  graphs:   { name: 'Graphs',          levels: ['Picture graphs', 'Bar graphs', 'How many more?', 'How many in all?', 'Line plots: how many?', 'Line plots: compare and total', 'Make a line plot from a list'] },
  shapes:   { name: 'Shapes',          levels: ['Count the sides', 'Name the shape', 'Halves, thirds and fourths', 'More sides and equal parts'] },
  words:    { name: 'Story problems',  levels: ['Adding and taking away to 20', 'Two-digit stories', 'Groups and rows', 'Two steps and sharing'] },
  times:    { name: 'Times tables',    levels: ['×1, ×2, ×5, ×10', '×3 and ×4', 'Up to 10 × 10', 'Up to 12 × 12', 'Bigger facts (×11 to ×25)', 'Two-digit × one-digit (23 × 4)'] },
  missing:  { name: 'Mystery number',  levels: ['☐ + 3 = 7', 'Mystery number to 20', '☐ × 4 = 20', 'Two steps: 2 × ☐ + 1 = 9', 'Letters for numbers (n + 7 = 15)'] },
  missimp:  { name: 'Mystery number: simplify', levels: ['Work it out first: ☐ = 3 + 4 × 2', 'Simplify, then find it: ☐ + 2 × 3 = 20', 'Squares too: ☐ + 3² = 15', 'Both sides: 2 × 3 + ☐ = 4² + 1', 'Parentheses: (8 − 3) × 2 + ☐ = 17', 'Undo two steps: 3 × ☐ + 2 = 4 × 5', 'Simplify, then undo: 2 × ☐ + 3² = 21', 'Undo through parentheses: 3 × (☐ + 2) = 15', 'With letters: 2 × n + 4² = 30', 'Negatives: ☐ = −2 × 3 + 10', 'Negative × negative: ☐ = (−3) × (−4) − 5', 'Find it with negatives: ☐ + (−2) × 3 = 4', 'Undo with negatives: (−2) × ☐ + 3 = −7'] },
  order:    { name: 'Order of operations', levels: ['Left to right (9 − 4 + 2)', 'Times before plus (3 + 4 × 2)', '× and ÷ before + and −', 'Parentheses first ((3 + 4) × 2)', 'Which part comes first?', '× and ÷ go left to right (12 ÷ 3 × 2)', 'Three steps (2 × 3 + 4 × 5)', 'Squares come early (2 + 3²)', 'Where do the parentheses go?', 'Letters and the order (2 × a + b)', 'Undo it: 2 × ☐ + 1 = 9', 'Undo it with letters (3 × (n + 2) = 15)', 'Times a negative (3 × (−2))', 'Negative times negative: the pattern', 'Which sign? (× with negatives)', 'Dividing with negatives (−12 ÷ 3)', 'Negatives in the order (−2 × 3 + 10)'] },
  thinking: { name: 'Thinking problems', levels: ['Part and whole (to 10)', 'Find the missing part (to 20)', 'Which picture matches the story?', 'Comparing bars (to 50)', 'The balance scale', 'Letters for numbers (if a = 5)', 'Why does it work?', 'Two-step bar models', 'Balance with two mystery boxes', 'Equal-parts bars (× and ÷)', 'Two letters (a and b)', 'Three-part bars (to 100)'] },
  logic:    { name: 'Logic & puzzles', levels: ['Odd one out', 'Odd one out: trickier rules', 'True or false?', 'True or false: both sides', 'Compare sums: >, < or =', 'What is the rule?', "I'm thinking of a number", 'Sorting circles', 'Find the two numbers', 'Number pyramids', 'Shape puzzles'] },
  bonds:    { name: 'Number bonds', levels: ['Number bonds to 10', 'Number bonds to 20', 'Make 10 to add (8 + 5)', 'Subtract from 10 (13 − 8)', 'Bonds with tens (to 100)', 'Break apart to add (34 + 25)', 'Bridge to the next ten (47 + 8)', 'Unit bars (3 times as many)'] },
  squares:  { name: 'Squares & roots', levels: ['Square numbers to 5²', 'Square numbers to 10²', 'Spot the square number', 'Square roots with blocks (to √100)', 'Square and root undo each other', 'Odd numbers build squares', 'Square roots to √144', 'Multiply roots (√4 × √9 = √36)', 'Split a root (√400 = √4 × √100)', 'Squares to 15² (split into parts)', 'Square roots to √225', 'Divide roots (√72 ÷ √2)', 'Adding roots is different', 'Squares to 19²', 'Square roots to √361', 'Like roots add up (2√3 + 5√3)', 'Simplify roots (√12 = 2√3)', 'Cube roots (∛8 = 2)', '★ Root detective: the clues', '★ Root detective: solve it (to √900)'] },
  powers:   { name: 'Exponents', levels: ['What does 2³ mean?', 'Small powers (2⁴ = 16)', 'Multiply: count the 2s (2² × 2³)', 'Powers of 10', 'Multiply: add the exponents', 'Divide: cross them out (2⁵ ÷ 2²)', 'Divide: subtract the exponents', 'The zero power (5⁰ = 1)', 'Power of a power ((2³)²)', 'Adding powers is different', 'Mixing the rules', 'Letters (a³ × a⁴)'] },
  negnums:  { name: 'Negative numbers', levels: ['Numbers below zero', 'Bigger or smaller? (−7 < −3)', 'Opposites make zero (4 + (−4))', 'Adding a negative (6 + (−2))', 'Two negatives (−3 + (−4))', 'Across zero (−8 + 3)', 'Take away a negative: the pattern', 'Take away a negative (5 − (−3))', 'Times a negative (3 × (−2))', 'Negative × negative: the pattern', 'Which sign? (× with negatives)', 'Dividing with negatives (−12 ÷ 3)', 'Count the minus signs', 'Powers of a negative ((−2)³)', 'Even or odd power? ((−1)¹⁰⁰)', 'Parentheses matter: (−3)² and −3²', 'Negative exponents: the pattern (2⁻¹)', 'Negative exponents (10⁻² = 1/100)', 'Two square roots (6 and −6)', 'Cube roots of negatives (∛−8)', 'Which roots can you find? (√−9)', 'Mixing it all'] },
  negatives: { name: 'Below zero',     levels: ['Frog jumps past zero', 'Take away past zero (3 − 5)', 'Start below zero (−4 + 6)', 'Cold-weather stories'] },
  multiply: { name: 'Multipli\u00ADcation',  levels: ['Equal groups (pictures)', 'Adding again and again (4 + 4 + 4 = 3 × 4)', 'The × sign means groups of', 'Turn it around (3 × 4 = 4 × 3)', 'Fact families', '×2, ×5 and ×10', '×3 and ×4', 'All the facts to 10 × 10', 'Mystery number (☐ × 4 = 20)', 'Times tens and hundreds (7 × 30)', 'Multiplication stories', 'Split to multiply (23 × 4)', 'Two-digit × two-digit (14 × 12)'] },
  divide:   { name: 'Division',        levels: ['Share equally (pictures)', 'How many groups? (pictures)', 'The ÷ sign means share', 'Times helps divide (3 × 4 = 12)', 'Fact families', '÷2, ÷5 and ÷10', '÷3 and ÷4', 'All the facts to 100 ÷ 10', 'Mystery number (☐ ÷ 4 = 5)', 'Leftovers (pictures)', 'Remainders (17 ÷ 5 = 3 r 2)', 'Division stories', 'Split to divide (72 ÷ 3)'] },
  fractions: { name: 'Fractions',      levels: ['One part shaded (1/4)', 'Several parts shaded (3/4)', 'Fraction of a group (1/3 of 12)', 'Some parts of a group (3/4 of 12)', 'Fractions on a number line', 'Compare: same bottom number', 'Compare: same top number', 'Equal fractions (1/2 = 2/4)', 'Fractions that make wholes (6/3 = 2)', 'Add fractions (same bottom)', 'Take away fractions (same bottom)', 'Fraction stories'] },
  factors:  { name: 'Factors & primes', levels: ['Multiples (count by 3s, 4s, 6s)', 'Factor pairs with arrays (12 = 3 × 4)', 'Is it a factor?', 'All the factors of a number', 'Prime or not?', 'When do they meet? (common multiples)', 'Biggest common factor', 'Prime factor trees (12 = 2 × 2 × 3)', 'Prime factors with powers (12 = 2² × 3)'] },
  round:    { name: 'Rounding & estimating', levels: ['Closer to which ten?', 'Round to the nearest ten', 'Round to the nearest hundred', 'Round three-digit numbers to the ten', 'Estimate a sum', 'Estimate a difference', 'Is that answer sensible?', 'About how many dollars?'] },
  area:     { name: 'Area & perimeter', levels: ['Count the squares (area)', 'Area: rows × columns', 'Perimeter: walk around the edge', 'Perimeter from side lengths', 'Area or perimeter?', 'L-shapes: split into rectangles', 'Find the missing side', 'Same area, different perimeter'] },
  chance:   { name: 'Counting & chance', levels: ['Knights and horses: count the pairs', 'Outfits and dinners (3 × 4 ways)', 'Three choices (2 × 3 × 2)', 'Lining up: how many orders?', 'Handshakes at the Round Table', 'Most likely color', 'Chance as "2 out of 7"', 'Certain, likely, unlikely, impossible', 'Two dice: how many ways?'] },
  roman:    { name: 'Roman numerals', levels: ['I, V and X (to 10)', 'Up to 39 (XXIV)', 'L and C (to 100)', 'Write it the Roman way', 'D and M: Roman years', 'Roman sums (XII + VIII)'] },
};
// Topics grouped by strand. The ones from Khan Academy's 2nd grade units carry a small "2nd" badge.
const GROUPS = [
  { title: 'Numbers', note: 'Place value, counting, rounding', keys: ['place', 'patterns', 'round', 'roman', 'negatives'] },
  { title: 'Addition & subtraction', note: '', keys: ['add', 'sub', 'bonds', 'words'] },
  { title: 'Times & sharing', note: 'Multiplying, dividing, fractions', keys: ['arrays', 'multiply', 'times', 'divide', 'fractions', 'factors'] },
  { title: 'Measuring, time & data', note: '', keys: ['money', 'time', 'measure', 'area', 'graphs', 'shapes'] },
  { title: 'The road to algebra', note: 'Order of operations leads into the mystery-number equations', keys: ['order', 'missing', 'missimp', 'squares', 'powers', 'negnums'] },
  { title: 'Puzzles & reasoning', note: '', keys: ['thinking', 'logic', 'chance'] },
];
const KHAN2 = new Set(['add', 'sub', 'place', 'patterns', 'arrays', 'money', 'time', 'measure', 'graphs', 'shapes', 'words']);
const ORDER = Object.keys(SKILLS);
const GOAL_SIZES = [25, 50, 100];
const ROUND_SIZES = [10, 15, 20, 30];
// The goal tally can follow any topic. Each topic keeps its own count, so switching goals loses nothing.
const goalSkill = () => SKILLS[state.goal.skill] ? state.goal.skill : 'arrays';
const goalDone = () => Math.max(0, (state.done[goalSkill()] || 0) - (state.goalBase[goalSkill()] || 0));
const goalMet = () => goalDone() >= state.goal.target;

function defaultState() {
  return {
    levels: { add: 4, sub: 2, place: 2, patterns: 1, arrays: 2, money: 1, time: 1, measure: 1, graphs: 1, shapes: 1, words: 2, times: 4, missing: 1, thinking: 1, logic: 1, bonds: 3, order: 1, squares: 1, powers: 1, negatives: 1, negnums: 1, missimp: 1, multiply: 1, divide: 1, fractions: 1, factors: 1, round: 1, area: 1, chance: 1, roman: 1 }, squaresV2: true, squaresV3: true, placeV2: true, moneyV2: true, quietDefault: true,
    on: { add: true, sub: true, place: true, patterns: false, arrays: true, money: true, time: true, measure: false, graphs: false, shapes: false, words: true, times: true, missing: false, thinking: true, logic: true, bonds: true, order: true, squares: false, powers: true, negatives: false, negnums: true, missimp: true, multiply: true, divide: true, fractions: true, factors: false, round: false, area: false, chance: false, roman: false },
    rec: {}, slips: {}, sessions: [], log: [],
    cards: [], stretch: {}, mastered: {}, cleared: 0,
    worlds: { hunter: true, knights: true, pixies: true, tailypo: true, greek: true, egypt: true, shakespeare: true, nature: true, pan: true }, seasonal: true,
    cast: {
      friends: 'Fu Dog, Cool Dracula, Kappa the friendly yokai, Anansi, Asclepius, the Tommyknocker, the Huspalim',
      villains: 'the Death Raccoon, Black Bigfoot, the Somalian Cave Witch, the gremlins, the Church Vampires',
      others: 'the Tailypo, the blue-eyed Tailypos',
    },
    done: {}, goal: { skill: 'arrays', target: 50 }, goalBase: {}, total: 0, perSession: 10, voice: 'off', storyTheme: 'all', storyHistory: [], weak: {}, answerMode: 'choose', narrator: 'tr', updatedAt: 0,
  };
}
function normalize(s) {
  const d = defaultState(), raw = s || {};
  const oldSquares = raw.levels && !raw.squaresV2;
  s = Object.assign(d, raw);
  s.levels = Object.assign(defaultState().levels, s.levels);
  s.on = Object.assign(defaultState().on, s.on);
  s.worlds = Object.assign(defaultState().worlds, s.worlds);
  // the first cast list was just Fu Dog, Cool Dracula and the Death Raccoon; bring untouched lists up to the full cast
  if (raw.cast && raw.cast.friends === 'Fu Dog, Cool Dracula' && raw.cast.villains === 'the Death Raccoon') delete s.cast;
  s.cast = Object.assign(defaultState().cast, s.cast);
  // squares used to have 5 levels; map them onto the new 12-level path
  if (oldSquares) {
    const map = { 1: 2, 2: 3, 3: 4, 4: 6, 5: 5 };
    if (s.levels.squares) s.levels.squares = map[s.levels.squares] || 1;
    (s.cards || []).forEach(c => { if (c.skill === 'squares') c.level = map[c.level] || 1; });
    s.squaresV2 = true;
  }
  // squares went from 12 to 20 levels (root rules woven in); move saved levels to the same content
  if (raw.levels && !raw.squaresV3) {
    const map = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 6, 6: 7, 7: 10, 8: 11, 9: 14, 10: 15, 11: 19, 12: 20 }, to = l => map[l] || l;
    if (s.levels.squares) s.levels.squares = to(s.levels.squares);
    (s.cards || []).forEach(c => { if (c.skill === 'squares') c.level = to(c.level); });
    const weak = {};
    for (const [k, w] of Object.entries(s.weak || {})) {
      if (w && w.skill === 'squares') { w.level = to(w.level); weak[`squares|${w.level}|${w.sub || ''}`] = w; } else weak[k] = w;
    }
    s.weak = weak;
    s.squaresV3 = true;
  }
  // Big numbers became Place value levels 7–11; carry over its level, progress, review cards and weak spots
  if (raw.levels && !raw.placeV2) {
    const b = (raw.levels && raw.levels.bignums) || 1, used = !!((raw.on && raw.on.bignums) || b > 1 || (s.mastered && s.mastered.bignums) || (s.rec && (s.rec.bignums || []).length));
    if (used) {
      s.levels.place = Math.max(s.levels.place, s.mastered.bignums ? 11 : 6 + b);
      if (raw.on && raw.on.bignums) s.on.place = true;
      if (s.levels.place === 6 + b) { s.rec.place = s.rec.bignums || []; s.stretch.place = s.stretch.bignums || []; }
      if (s.mastered.bignums) s.mastered.place = true; else delete s.mastered.place;
    }
    (s.cards || []).forEach(c => { if (c.skill === 'bignums') { c.skill = 'place'; c.level += 6; } });
    const weak = {};
    for (const [k, w] of Object.entries(s.weak || {})) {
      if (w && w.skill === 'bignums') { w.skill = 'place'; w.level += 6; weak[`place|${w.level}|${w.sub || ''}`] = w; } else weak[k] = w;
    }
    s.weak = weak;
    if (s.done.bignums) s.done.place = (s.done.place || 0) + s.done.bignums;
    if (s.goal && s.goal.skill === 'bignums') s.goal.skill = 'place';
    (s.log || []).forEach(l => { if (l.k === 'bignums') { l.k = 'place'; if (l.to) l.to += 6; } });
    (s.sessions || []).forEach(x => { if (x.skills) x.skills = [...new Set(x.skills.map(k => k === 'bignums' ? 'place' : k))]; });
    s.placeV2 = true;
  }
  // Money gained a coin-values level at the start and three dollars-and-cents levels before paying and change
  if (raw.levels && !raw.moneyV2) {
    const map = { 1: 2, 2: 3, 3: 4, 4: 5, 5: 9, 6: 10, 7: 11 }, to = l => map[l] || l;
    if (s.levels.money) s.levels.money = to(s.levels.money);
    (s.cards || []).forEach(c => { if (c.skill === 'money') c.level = to(c.level); });
    const weak = {};
    for (const [k, w] of Object.entries(s.weak || {})) {
      if (w && w.skill === 'money') { w.level = to(w.level); weak[`money|${w.level}|${w.sub || ''}`] = w; } else weak[k] = w;
    }
    s.weak = weak;
    s.moneyV2 = true;
  }
  // drop topics that no longer exist, and reopen any topic that was mastered before it grew new levels
  for (const k of Object.keys(s.levels)) if (!SKILLS[k]) { delete s.levels[k]; delete s.on[k]; delete s.rec[k]; delete s.stretch[k]; delete s.mastered[k]; delete s.done[k]; if (s.goalBase) delete s.goalBase[k]; }
  for (const k of Object.keys(SKILLS)) if (s.mastered[k] && s.levels[k] < SKILLS[k].levels.length) { s.levels[k]++; delete s.mastered[k]; }
  // older saves had an on/off read-aloud switch
  if (s.readAloud != null) { s.voice = s.readAloud ? 'all' : 'stories'; delete s.readAloud; }
  // rounds are now 10, 20 or 30 problems; read-aloud now starts off (applied once to older saves)
  if (!ROUND_SIZES.includes(s.perSession)) s.perSession = s.perSession > 10 ? 20 : 10;
  if (raw.levels && !raw.quietDefault) s.voice = 'off';
  s.quietDefault = true;
  // older saves only counted arrays
  if (s.arraysDone != null) { s.done.arrays = Math.max(s.done.arrays || 0, s.arraysDone); delete s.arraysDone; }
  return s;
}

/* ---------- storage: this device first, Supabase sync when a sync code is set ---------- */
const LS_KEY = 'toms-chalkboard-v1';
const CODE_KEY = 'toms-chalkboard-sync-code';
const CFG = window.CHALKBOARD_CONFIG || {};
const syncAvailable = !!(CFG.supabaseUrl && CFG.supabaseKey && window.crypto?.subtle);
function loadLocal() { try { const t = localStorage.getItem(LS_KEY); return t ? JSON.parse(t) : null; } catch (e) { return null; } }
function saveLocal() { try { localStorage.setItem(LS_KEY, JSON.stringify(state)); } catch (e) {} }
let state = normalize(loadLocal());
const sync = { code: '', key: '', status: 'off', lastAt: 0, saving: false, dirty: false, error: '' };
try { sync.code = localStorage.getItem(CODE_KEY) || ''; } catch (e) {}

const CODE_ALPHABET = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
function newCode() {
  const bytes = crypto.getRandomValues(new Uint8Array(12));
  const raw = [...bytes].map(b => CODE_ALPHABET[b % CODE_ALPHABET.length]).join('');
  return `${raw.slice(0, 4)}-${raw.slice(4, 8)}-${raw.slice(8)}`;
}
function cleanCode(c) {
  const raw = String(c).toUpperCase().replace(/[^A-Z0-9]/g, '');
  return raw.length === 12 ? `${raw.slice(0, 4)}-${raw.slice(4, 8)}-${raw.slice(8)}` : '';
}
async function keyFor(code) {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode('toms-chalkboard:' + code));
  return [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, '0')).join('');
}
async function rpc(fn, body) {
  const res = await fetch(`${CFG.supabaseUrl}/rest/v1/rpc/${fn}`, {
    method: 'POST',
    // New-style publishable keys (sb_publishable_…) go only in the apikey header; legacy anon JWTs also go in Authorization.
    headers: Object.assign({ apikey: CFG.supabaseKey, 'Content-Type': 'application/json' }, CFG.supabaseKey.startsWith('sb_') ? {} : { Authorization: `Bearer ${CFG.supabaseKey}` }),
    body: JSON.stringify(body),
  });
  if (!res.ok) throw new Error(`${fn} failed (${res.status})`);
  const text = await res.text();
  return text ? JSON.parse(text) : null;
}
async function pushRemote() {
  if (!sync.key) return;
  if (sync.saving) { sync.dirty = true; return; }
  sync.saving = true;
  try { await rpc('chalkboard_save', { p_key: sync.key, p_data: state }); sync.status = 'ok'; sync.lastAt = Date.now(); sync.error = ''; }
  catch (e) { sync.status = 'error'; sync.error = navigator.onLine === false ? 'offline' : String(e.message || e); }
  sync.saving = false;
  if (screen === 'parent') render();
  if (sync.dirty) { sync.dirty = false; pushRemote(); }
}
async function pullRemote() {
  if (!sync.key || inPractice()) return;
  try {
    const remote = await rpc('chalkboard_get', { p_key: sync.key });
    sync.status = 'ok'; sync.lastAt = Date.now(); sync.error = '';
    if (remote && (remote.updatedAt || 0) > (state.updatedAt || 0)) {
      state = normalize(remote);
      saveLocal();
    } else if (!remote || (state.updatedAt || 0) > (remote.updatedAt || 0)) pushRemote();
  } catch (e) { sync.status = 'error'; sync.error = navigator.onLine === false ? 'offline' : String(e.message || e); }
  if (screen === 'home' || screen === 'parent') render();
}
async function startSync(code) {
  sync.code = code;
  try { localStorage.setItem(CODE_KEY, code); } catch (e) {}
  sync.key = await keyFor(code);
  sync.status = 'syncing';
  await pullRemote();
}
function stopSync() {
  sync.code = ''; sync.key = ''; sync.status = 'off';
  try { localStorage.removeItem(CODE_KEY); } catch (e) {}
}
// Practice mode plays on a copy of the main player's progress and never saves it.
let mainState = null;
const inPractice = () => !!mainState;
function setPlayer(who) {
  if (who === 'practice' && !mainState) { mainState = state; state = JSON.parse(JSON.stringify(state)); }
  else if (who !== 'practice' && mainState) { state = mainState; mainState = null; }
}
function save() { if (inPractice()) return; state.updatedAt = Date.now(); saveLocal(); pushRemote(); }
function initSync() {
  if (!syncAvailable) return;
  if (sync.code) startSync(sync.code);
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') pullRemote(); });
  window.addEventListener('online', () => pullRemote());
}

/* ---------- speech ---------- */
const canSpeak = 'speechSynthesis' in window;
const VOICE_KEY = 'toms-chalkboard-voice';
let voices = [];
function loadVoices() {
  try { voices = speechSynthesis.getVoices().filter(v => /^en/i.test(v.lang)); } catch (e) { voices = []; }
  if (screen === 'parent') render();
}
function savedVoiceName() { try { return localStorage.getItem(VOICE_KEY) || ''; } catch (e) { return ''; } }
const TR_VOICES = ['Daniel', 'Arthur', 'Fred', 'Ralph', 'Aaron', 'Alex', 'Tom', 'Evan', 'Nathan', 'Google UK English Male', 'Microsoft Guy', 'Microsoft David'];
const NICE_VOICES = ['Samantha', 'Ava', 'Karen', 'Moira', 'Serena', 'Google US English', 'Microsoft Aria', 'Microsoft Jenny'];
function chosenVoice() {
  const name = savedVoiceName();
  const exact = name && voices.find(v => v.name === name);
  if (exact) return exact;
  const prefs = state.narrator === 'tr' ? TR_VOICES : NICE_VOICES;
  const score = v => (/enhanced|premium|natural/i.test(v.name) ? 0 : 1);
  for (const p of prefs) {
    const hits = voices.filter(v => v.name.startsWith(p)).sort((a, b) => score(a) - score(b));
    if (hits.length) return hits[0];
  }
  return null;
}
function say(t, colonel) {
  if (!canSpeak || !t) return;
  try {
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(t), v = chosenVoice();
    if (v) { u.voice = v; u.lang = v.lang; }
    if (colonel && tr()) { u.rate = 0.95; u.pitch = 0.72; } else { u.rate = 0.88; u.pitch = 1.05; }
    speechSynthesis.speak(u);
  } catch (e) {}
}
const tr = () => state.narrator === 'tr';
/* Public-domain photos, Library of Congress via Wikimedia Commons (all 1910) */
const TR_PHOTOS = [
  { src: 'tr/laugh.jpg', alt: 'Theodore Roosevelt laughing, 1910' },
  { src: 'tr/laugh-closeup.jpg', alt: 'Theodore Roosevelt laughing, close up, 1910' },
  { src: 'tr/grin.jpg', alt: 'Theodore Roosevelt grinning, 1910' },
  { src: 'tr/laughing-together.jpg', alt: 'Theodore Roosevelt laughing with a man in uniform, 1910' },
  { src: 'tr/automobile.jpg', alt: 'Theodore Roosevelt smiling from an automobile, 1910' },
];
function nextPhoto() {
  let last = -1;
  try { last = +(localStorage.getItem('toms-chalkboard-photo') ?? -1); } catch (e) {}
  let i;
  do { i = Math.floor(rng() * TR_PHOTOS.length); } while (i === last && TR_PHOTOS.length > 1);
  try { localStorage.setItem('toms-chalkboard-photo', String(i)); } catch (e) {}
  return TR_PHOTOS[i];
}
const spoken = s => String(s).replace(/×/g, ' times ').replace(/−/g, ' minus ').replace(/\+/g, ' plus ').replace(/=/g, ' equals ').replace(/√/g, 'the square root of ');

/* ---------- visuals ---------- */
function column(a, b, op) {
  const A = String(a), B = String(b), w = Math.max(A.length, B.length);
  const line = (s, lead) => `<span class="cc op">${lead}</span>` + [...s.padStart(w, ' ')].map(ch => `<span class="cc">${ch.trim()}</span>`).join('');
  return `<div class="column" style="--w:${w + 1}" aria-label="${a} ${{ '+': 'plus', '−': 'minus', '×': 'times' }[op]} ${b}">${line(A, '')}${line(B, op)}<span class="rule"></span></div>`;
}
function dots(r, c) {
  const d = c > 7 || r > 7 ? 22 : 30, g = d > 24 ? 10 : 8;
  let h = '';
  for (let i = 0; i < r; i++) for (let j = 0; j < c; j++) h += `<i class="${i % 2 ? 'alt' : ''}"></i>`;
  return `<div class="dots" style="--c:${c};--d:${d}px;--g:${g}px" aria-label="${r} rows of ${c} dots">${h}</div>`;
}
function blocks(n) {
  const d = n > 6 ? 20 : 28;
  return `<div class="blocks" style="--c:${n};--d:${d}px" aria-label="a square of ${n} by ${n} blocks">${'<i></i>'.repeat(n * n)}</div>`;
}

/* ---------- problem generators ---------- */
function genAdd(L) {
  let a, b;
  if (L === 1) { a = rand(1, 9); b = rand(1, 10 - a); }
  else if (L === 2) { do { a = rand(2, 9); b = rand(2, 9); } while (a + b <= 10); }
  else if (L === 3) { do { a = rand(11, 89); b = rand(2, 9); } while ((a % 10) + b < 10); }
  else if (L === 4) { do { a = rand(11, 89); b = rand(11, 89); } while ((a % 10) + (b % 10) < 10); }
  else if (L === 5) { do { a = rand(101, 899); b = rand(11, 99); } while ((a % 10) + (b % 10) < 10); }
  else if (L === 6) { do { a = rand(101, 599); b = rand(101, 399); } while ((a % 10) + (b % 10) < 10); }
  else { do { a = rand(1001, 5999); b = rand(1001, 3999); } while ((a % 10) + (b % 10) < 10); }
  const ans = a + b, au = a % 10, bu = b % 10;
  const d = [];
  if (L >= 3) d.push([ans - 10, 'forgot to carry']);
  if (L >= 5) d.push([ans - 100, 'forgot to carry']);
  if (L >= 7) d.push([ans - 1000, 'forgot to carry']);
  d.push([ans + 10, 'off by ten'], [ans + 1, 'counting slip'], [ans - 1, 'counting slip']);
  let explain = `${a} + ${b} = ${ans}`;
  if (L === 2) explain = `${a} + ${10 - a} makes 10, then ${b - (10 - a)} more makes ${ans}.`;
  if (L >= 3) explain = `Ones first: ${au} + ${bu} = ${au + bu}. Write ${(au + bu) % 10}, carry 1 ten. ${a} + ${b} = ${ans}`;
  const useBlocks = (L === 3 || L === 4) && rng() < 0.5;
  const visual = L === 2 ? tenFrames(a, b, 'add') : useBlocks ? pvSvg([a, b], 2) : L >= 3 ? column(a, b, '+') : null;
  return { skill: 'add', q: L >= 3 && !useBlocks ? null : `${a} + ${b}`, visual, speak: `${a} plus ${b}`, ans, distract: d, explain: useBlocks ? `${au} + ${bu} = ${pl(au + bu, 'one')}. Trade 10 ones for a ten. ${a} + ${b} = ${ans}` : explain };
}
function genSub(L) {
  let a, b;
  if (L === 1) { a = rand(3, 10); b = rand(1, a - 1); }
  else if (L === 2) { a = rand(11, 20); b = rand(2, 9); }
  else if (L === 3) { do { a = rand(21, 99); b = rand(1, 9); } while (b > a % 10); }
  else if (L === 4) { do { a = rand(30, 99); b = rand(11, a - 10); } while (b % 10 > a % 10); }
  else if (L === 5) { do { a = rand(31, 98); b = rand(12, a - 10); } while (!(a % 10 < b % 10)); }
  else { do { a = rand(300, 999); b = rand(101, a - 60); } while (!(a % 10 < b % 10)); }
  const ans = a - b, au = a % 10, bu = b % 10;
  const d = [];
  if (L >= 5) d.push([[...String(a)].reverse().reduce((t, ch, i) => t + Math.abs(+ch - +(String(b).padStart(String(a).length, '0')[String(a).length - 1 - i])) * 10 ** i, 0), 'took the small digit from the big one']);
  d.push([a + b, 'added instead of taking away'], [ans + 1, 'counting slip'], [ans - 1, 'counting slip'], [ans + 10, 'off by ten']);
  const explain = L >= 5 ? `Not enough ones to take ${bu} from ${au}, so borrow a ten: ${au + 10} − ${bu} = ${au + 10 - bu}. ${a} − ${b} = ${ans}` : `${a} − ${b} = ${ans}`;
  const frames = L <= 2 && rng() < 0.5;
  return { skill: 'sub', q: L >= 4 ? null : `${a} − ${b}`, visual: L >= 4 ? column(a, b, '−') : frames ? tenFrames(a, b, 'sub') : null, speak: `${a} minus ${b}`, ans, distract: d, explain };
}
function genTimes(L) {
  let a, b;
  if (L === 1) { a = pick([1, 2, 5, 10]); b = rand(1, 10); }
  else if (L === 2) { a = pick([3, 4]); b = rand(1, 10); }
  else if (L === 3) { a = rand(2, 10); b = rand(2, 10); }
  else if (L === 4) { a = rand(2, 12); b = rand(2, 12); }
  else if (L === 5) { a = pick([11, 12, 15, 20, 25]); b = rand(2, 12); }
  else {
    a = rand(13, 49); b = rand(3, 9);
    if (a % 10 === 0) a++;
    const t = Math.floor(a / 10), o = a % 10, ans = a * b;
    return { skill: 'times', pad: true, visual: column(a, b, '×'), speak: `${a} times ${b}`, ans,
      distract: [[t * b * 10 + (o * b) % 10, 'forgot to carry'], [t * b * 10, 'only multiplied the tens'], [t * 10 + o * b, 'only multiplied the ones'], [ans + 10, 'off by ten'], [ans - 10, 'off by ten']],
      explain: `${t * 10} × ${b} = ${t * 10 * b} and ${o} × ${b} = ${o * b}. ${t * 10 * b} + ${o * b} = ${ans}` };
  }
  if (rng() < 0.5) [a, b] = [b, a];
  const ans = a * b;
  return {
    skill: 'times', pad: true, q: `${a} × ${b}`, speak: `${a} times ${b}`, ans,
    distract: [[a + b, 'added instead of multiplied'], [a * (b + 1), 'next fact over'], [a * (b - 1), 'next fact over'], [(a + 1) * b, 'next fact over'], [ans + 10, 'off by ten']],
    explain: `${a} groups of ${b}: ${a} × ${b} = ${ans}`,
  };
}
function genArrays(L) {
  if (L === 2) {
    const r = rand(2, 6), c = rand(2, 6);
    const ok = `${r} × ${c}`;
    return {
      skill: 'arrays', ask: 'Which number sentence matches the dots?', visual: dots(r, c),
      speak: 'Which number sentence matches the dots? Count the rows, then count how many are in each row.', ans: ok,
      choices: [{ v: ok, ok: true }, { v: `${r} + ${c}`, tag: 'added instead of multiplied' }, { v: `${r} × ${c + 1}`, tag: 'miscounted a row' }, { v: `${r + 1} × ${c}`, tag: 'miscounted the rows' }],
      explain: `${r} rows with ${c} in each row: ${r} × ${c} = ${r * c}`,
    };
  }
  if (L === 4) {
    const r = rand(2, 5), c = rand(2, 6), N = r * c;
    return {
      skill: 'arrays', story: `${N} dots are arranged in ${r} equal rows. How many dots are in each row?`, visual: dots(r, c), ans: c,
      distract: [[r, 'picked the number of rows'], [N - r, 'took away instead of sharing'], [c + 1, 'counting slip'], [c - 1, 'counting slip']],
      explain: `${r} × ${c} = ${N}, so ${N} dots in ${r} equal rows means ${c} in each row.`,
    };
  }
  const r = L === 1 ? rand(2, 5) : rand(3, 9), c = L === 1 ? rand(2, 5) : rand(4, 10), N = r * c;
  return {
    skill: 'arrays', ask: 'How many dots?', visual: dots(r, c), speak: 'How many dots are there? Try counting the rows.', ans: N,
    distract: [[N + c, 'miscounted a row'], [N - c, 'miscounted a row'], [r + c, 'added instead of multiplied'], [N + 1, 'counting slip']],
    explain: `${r} rows of ${c}: ${r} × ${c} = ${N}`,
  };
}
function genMissing(L) {
  if (L === 5) {
    const N = '<em class="var">n</em>', kind = rand(0, 2);
    if (kind === 0) { const a = rand(6, 29), x = rand(4, 30), s = a + x; return { skill: 'missing', q: `${N} + ${a} = ${s}`, ask: 'What number is n?', speak: `n plus ${a} equals ${s}. What number is n?`, ans: x, distract: [[s + a, 'added the numbers'], [x + 1, 'counting slip'], [x - 1, 'counting slip'], [x + 10, 'off by ten']], explain: `n is ${x}, because ${x} + ${a} = ${s}.` }; }
    if (kind === 1) { const a = rand(5, 25), r = rand(4, 30), x = a + r; return { skill: 'missing', q: `${N} − ${a} = ${r}`, ask: 'What number is n?', speak: `n minus ${a} equals ${r}. What number is n?`, ans: x, distract: [[r - a < 0 ? r + 1 : r - a, 'took away instead of adding back'], [x + 1, 'counting slip'], [x - 1, 'counting slip'], [x + 10, 'off by ten']], explain: `n is ${x}, because ${x} − ${a} = ${r}.` }; }
    const a = rand(3, 12), x = rand(3, 12), p = a * x;
    return { skill: 'missing', q: `${a} × ${N} = ${p}`, ask: 'What number is n?', speak: `${a} times n equals ${p}. What number is n?`, ans: x, distract: [[p - a, 'took away instead'], [x + 1, 'next fact over'], [x - 1, 'next fact over'], [p, 'copied the total']], explain: `n is ${x}, because ${a} × ${x} = ${p}.` };
  }
  if (L === 1 || (L === 2 && rng() < 0.5)) {
    const s = L === 1 ? rand(3, 10) : rand(11, 20), a = L === 1 ? rand(1, s - 1) : rand(2, 9), x = s - a;
    const first = rng() < 0.5;
    return {
      skill: 'missing', q: first ? `${BOX} + ${a} = ${s}` : `${a} + ${BOX} = ${s}`, speak: `What number plus ${a} makes ${s}?`, ans: x,
      distract: [[s + a, 'added the numbers'], [x + 1, 'counting slip'], [x - 1, 'counting slip'], [s, 'copied the total']],
      explain: first ? `${x} + ${a} = ${s}` : `${a} + ${x} = ${s}`,
    };
  }
  if (L === 2) {
    const s = rand(11, 20), x = rand(2, 9), r = s - x;
    return {
      skill: 'missing', q: `${s} − ${BOX} = ${r}`, speak: `${s} minus what number leaves ${r}?`, ans: x,
      distract: [[s + r, 'added the numbers'], [x + 1, 'counting slip'], [x - 1, 'counting slip'], [r, 'copied a number']],
      explain: `${s} − ${x} = ${r}`,
    };
  }
  if (L === 3) {
    const a = rand(2, 10), x = rand(2, 10), p = a * x;
    return {
      skill: 'missing', q: `${BOX} × ${a} = ${p}`, speak: `What number times ${a} makes ${p}?`, ans: x,
      distract: [[p - a, 'took away instead'], [x + 1, 'next fact over'], [x - 1, 'next fact over'], [p, 'copied the total']],
      explain: `${x} × ${a} = ${p}`,
    };
  }
  const m = rand(2, 5), x = rand(2, 9), k = rand(1, 9), t = m * x + k;
  return {
    skill: 'missing', q: `${m} × ${BOX} + ${k} = ${t}`, speak: `${m} times what number, plus ${k}, makes ${t}?`, ans: x,
    distract: [[t - k, 'stopped after one step'], [x + 1, 'counting slip'], [x - 1, 'counting slip'], [t - m, 'took away instead']],
    explain: `${t} − ${k} = ${t - k}, and ${m} × ${x} = ${t - k}. So the mystery number is ${x}.`,
  };
}
// Squares build up gradually to 19 × 19, with root rules (in powers.js) woven in early, then a stretch "root detective" method for finding square roots.
function genSquares(L) {
  const mostly = (lo, hi, oLo, oHi) => rng() < 0.7 ? rand(lo, hi) : rand(oLo, oHi);
  switch (L) {
    case 1: return sqNumber(rand(2, 5), true);
    case 2: return sqNumber(rand(2, 10), rng() < 0.5);
    case 3: return sqSpot();
    case 4: return sqRoot(rand(2, 10), 'blocks');
    case 5: return rootUndo();
    case 6: return genOddSquares();
    case 7: return sqRoot(mostly(9, 12, 2, 8), 'none');
    case 8: return rootMultiply();
    case 9: return rootSplit();
    case 10: return sqBig(rand(11, 15));
    case 11: return sqRoot(rand(11, 15), rng() < 0.5 ? 'area' : 'none');
    case 12: return rootDivide();
    case 13: return rootAddTrap();
    case 14: return sqBig(mostly(16, 19, 11, 15));
    case 15: return sqRoot(mostly(16, 19, 11, 15), rng() < 0.4 ? 'area' : 'none');
    case 16: return rootLike();
    case 17: return rootSimplify();
    case 18: return rootCube();
    case 19: return rootClue();
    default: return rootSolve();
  }
}
function sqNumber(n, hint) {
  return {
    skill: 'squares', q: `${n}²`, visual: blocks(n), ask: hint ? `${n}² means ${n} × ${n}.` : 'What is the square?', speak: `${n} squared`, ans: n * n,
    distract: [[n * 2, 'doubled instead'], [n * n + n, 'one row too many'], [n * n - n, 'one row too few'], [n * n + 1, 'counting slip']],
    explain: `${n}² = ${n} × ${n} = ${n * n}. ${n * n} makes a perfect square.`,
  };
}
function sqSpot() {
  const n = rand(2, 10), sq = n * n;
  const pool = shuffle([sq - 1, sq + 1, sq + 2, sq - 2, n * (n + 1), n * 2, sq + n, sq + 3].filter(v => v > 2 && !isSq(v)));
  const wrong = [...new Set(pool)].slice(0, 3);
  return {
    skill: 'squares', ask: 'Which one is a square number?', speak: 'Which one is a square number? It can make a perfect square of blocks.', ans: sq,
    choices: [{ v: sq, ok: true }, ...wrong.map(v => ({ v, tag: 'picked a non-square' }))],
    explain: `${sq} = ${n}² = ${n} × ${n}, so it makes a perfect square.`,
  };
}
function sqRoot(n, vis) {
  const sq = n * n, u = n % 10, twin = n > 10 && u && u !== 5 ? Math.floor(n / 10) * 10 + (10 - u) : null;
  const d = [[n * 2, 'doubled instead'], [sq, 'copied the number'], [n + 1, 'counting slip'], [n - 1, 'counting slip']];
  if (twin) d.unshift([twin, 'picked the wrong ending']);
  return {
    skill: 'squares', q: `√${sq}`, ask: vis === 'area' ? `This square has ${sq} blocks. How long is each side?` : `Which number times itself makes ${sq}?`,
    visual: vis === 'blocks' ? blocks(n) : vis === 'area' ? mysterySquare(sq) : null,
    speak: `What is the square root of ${sq}? Which number times itself makes ${sq}?`, ans: n, distract: d,
    explain: `${n}² = ${n} × ${n} = ${sq}, so √${sq} = ${n}`,
  };
}
// 13 × 13 as an area model: 10 × 10, 10 × 3, 3 × 10 and 3 × 3
function sqBig(n) {
  const k = n - 10, sq = n * n;
  return {
    skill: 'squares', q: `${n}²`, visual: areaSvg(n), ask: `${n}² = ${n} × ${n}. Split it into parts and add them up.`, speak: `${n} squared. Split ${n} into 10 and ${k}, then add up the four parts.`, ans: sq,
    distract: [[100 + k * k, 'forgot the middle parts'], [100 + 10 * k + k * k, 'counted a middle part once'], [n * 2, 'doubled instead'], [sq + 10, 'off by ten'], [sq - 10, 'off by ten']],
    explain: `${n}² = 10 × 10 + 10 × ${k} + ${k} × 10 + ${k} × ${k} = 100 + ${10 * k} + ${10 * k} + ${k * k} = ${sq}`,
  };
}
function areaSvg(n) {
  const k = n - 10, u = 13, A = 10 * u, B = k * u, pad = 26, W = pad + A + B + 6;
  const lab = (x, y, w, h, t, cls) => (w >= 46 && h >= 22 ? `<text x="${x + w / 2}" y="${y + h / 2 + 5}" text-anchor="middle" class="area-lab ${cls}">${t}</text>` : '');
  const grid = (x, y, w, h) => { let d = ''; for (let i = u; i < w; i += u) d += `M${x + i} ${y}v${h}`; for (let j = u; j < h; j += u) d += `M${x} ${y + j}h${w}`; return `<path d="${d}" class="area-grid"/>`; };
  const x0 = pad, y0 = pad;
  let s = '';
  s += `<rect x="${x0}" y="${y0}" width="${A}" height="${A}" class="area a1"/>${grid(x0, y0, A, A)}${lab(x0, y0, A, A, '10 × 10', 'dark')}`;
  s += `<rect x="${x0 + A}" y="${y0}" width="${B}" height="${A}" class="area a2"/>${grid(x0 + A, y0, B, A)}${lab(x0 + A, y0, B, A, `10 × ${k}`, 'dark')}`;
  s += `<rect x="${x0}" y="${y0 + A}" width="${A}" height="${B}" class="area a2"/>${grid(x0, y0 + A, A, B)}${lab(x0, y0 + A, A, B, `${k} × 10`, 'dark')}`;
  s += `<rect x="${x0 + A}" y="${y0 + A}" width="${B}" height="${B}" class="area a3"/>${grid(x0 + A, y0 + A, B, B)}${lab(x0 + A, y0 + A, B, B, `${k} × ${k}`, 'dark')}`;
  s += `<text x="${x0 + A / 2}" y="${y0 - 8}" text-anchor="middle" class="area-edge">10</text><text x="${x0 + A + B / 2}" y="${y0 - 8}" text-anchor="middle" class="area-edge">${k}</text>`;
  s += `<text x="${x0 - 8}" y="${y0 + A / 2 + 5}" text-anchor="end" class="area-edge">10</text><text x="${x0 - 8}" y="${y0 + A + B / 2 + 5}" text-anchor="end" class="area-edge">${k}</text>`;
  return `<svg class="areamodel" viewBox="0 0 ${W} ${W}" width="${Math.round(W * 1.15)}" role="img" aria-label="${n} by ${n} square split into 10 and ${k}">${s}</svg>`;
}
function mysterySquare(sq) {
  return `<svg class="areamodel" viewBox="0 0 200 200" width="200" role="img" aria-label="a square made of ${sq} blocks"><rect x="30" y="30" width="150" height="150" class="area a1"/><text x="105" y="114" text-anchor="middle" class="area-big">${sq}</text><text x="105" y="20" text-anchor="middle" class="area-edge">?</text><text x="16" y="111" text-anchor="middle" class="area-edge">?</text></svg>`;
}

/* Root detective: the classic way to find a square root in your head.
   1. Find the tens (10 × 10 = 100, 20 × 20 = 400 ...)  2. The last digit gives two choices  3. Try one and check. */
const ENDINGS = { 1: '1 or 9', 4: '2 or 8', 9: '3 or 7', 6: '4 or 6', 5: '5', 0: '0' };
function recipeCard(step) {
  const steps = ['Find the tens', 'Check the last digit', 'Try it and check'];
  return `<ol class="recipe">${steps.map((t, i) => `<li class="${step === i + 1 || step === 0 ? 'on' : ''}">${t}</li>`).join('')}</ol>`;
}
const tensRef = () => `<div class="sqref">${[10, 20, 30].map(t => `<span>${t} × ${t} = ${t * t}</span>`).join('')}</div>`;
const endingRef = () => `<div class="sqref">${[1, 2, 3, 4, 5, 6, 7, 8, 9].map(d => `<span>${d} × ${d} = ${d * d}</span>`).join('')}</div>`;
function detectiveRoot() { let n; do { n = rand(11, 29); } while (n % 10 === 0); return n; }
function rootClue() {
  const n = detectiveRoot(), sq = n * n, t = Math.floor(n / 10) * 10;
  if (rng() < 0.5) {
    const opts = [[0, 10], [10, 20], [20, 30], [30, 40]];
    return {
      skill: 'squares', q: `√${sq}`, visual: recipeCard(1) + tensRef(), ask: 'Step 1: which tens is it between?',
      speak: `Root detective, step 1. The square root of ${sq} is between which two tens?`, ans: `${t} and ${t + 10}`,
      choices: opts.map(([a, b]) => ({ v: `${a} and ${b}`, ok: a === t, tag: 'picked the wrong tens' })),
      explain: `${t} × ${t} = ${t * t} and ${t + 10} × ${t + 10} = ${(t + 10) ** 2}. ${sq} is in between, so √${sq} is between ${t} and ${t + 10}.`,
    };
  }
  const last = sq % 10, ok = ENDINGS[last];
  const others = shuffle(Object.values(ENDINGS).filter(v => v !== ok)).slice(0, 3);
  return {
    skill: 'squares', q: `√${sq}`, visual: recipeCard(2) + endingRef(), ask: `Step 2: ${sq} ends in ${last}. The root must end in…`,
    speak: `Root detective, step 2. ${sq} ends in ${last}. Look at the table: which numbers times themselves end in ${last}?`, ans: ok,
    choices: [{ v: ok, ok: true }, ...others.map(v => ({ v, tag: 'picked the wrong ending' }))],
    explain: `In the table, ${ok.split(' or ').map(x => `${x} × ${x} = ${x * x}`).join(' and ')} end${ok.includes('or') ? '' : 's'} in ${last}. So the root ends in ${ok}.`,
  };
}
function rootSolve() {
  const n = detectiveRoot(), sq = n * n, t = Math.floor(n / 10) * 10, u = n % 10, last = sq % 10;
  const twin = u === 5 ? null : t + (10 - u), mid = t + 5;
  const d = [[n + 10, 'picked the wrong tens'], [n - 10, 'picked the wrong tens'], [n + 1, 'counting slip'], [n - 1, 'counting slip']];
  if (twin) d.unshift([twin, 'picked the wrong ending']);
  const lo = Math.min(n, twin || n), hi = Math.max(n, twin || n);
  return {
    skill: 'squares', q: `√${sq}`, visual: recipeCard(0) + tensRef() + endingRef(), ask: 'Be a root detective!',
    speak: `Root detective! What is the square root of ${sq}? Find the tens, check the last digit, then try it.`, ans: n, distract: d,
    explain: `1) Between ${t} and ${t + 10}. 2) It ends in ${last}, so the root ends in ${ENDINGS[last]}${twin ? `: ${lo} or ${hi}` : ''}. 3) ${twin ? `${mid} × ${mid} = ${mid * mid}, and ${sq} is ${sq < mid * mid ? 'less' : 'more'}, so it's ${n}. ` : ''}${n} × ${n} = ${sq} ✓`,
  };
}
/* ---------- 2nd grade visuals (topics follow Khan Academy's 2nd grade units) ---------- */
const f1 = x => x.toFixed(1);
const pad2 = n => String(n).padStart(2, '0');
const listOr = a => a.length < 2 ? (a[0] || '') : a.slice(0, -1).join(', ') + ', or ' + a[a.length - 1];

// Place-value mat: labeled columns, true 10:1 proportions, rods and cubes grouped in fives.
function pvSvg(nums, places, partsOverride) {
  // u = one block's length; cw = cube and rod width, a little chunkier than u so single cubes stay easy to see
  const u = 10, cw = 14, F = 10 * u, gap = 8, rodGap = 7, cubeGap = 5, colGap = 30, headH = 28, rowGap = 24, pad = 6;
  const P = partsOverride || nums.map(n => ({ h: Math.floor(n / 100), t: Math.floor(n / 10) % 10, o: n % 10 }));
  const dep = Math.round(F * 0.42), maxK = Math.max(0, ...P.map(p => p.th || 0));
  const kCols = Math.max(1, Math.min(maxK, 3)), kRows = Math.max(1, Math.ceil(maxK / 3));
  const wK = places === 4 ? Math.max(kCols * (F + dep) + (kCols - 1) * gap, 96) : 0;
  const maxH = Math.max(0, ...P.map(p => p.h)), maxT = Math.max(0, ...P.map(p => p.t)), maxO = Math.max(0, ...P.map(p => p.o));
  const hCols = Math.max(1, Math.min(maxH, 3)), hRows = Math.max(1, Math.ceil(maxH / 3));
  const rodX = i => i * (cw + rodGap) + Math.floor(i / 5) * 12;
  const cubeX = c => c * (cw + cubeGap) + Math.floor(c / 2) * 12;
  const wH = places >= 3 ? Math.max(hCols * F + (hCols - 1) * gap, 84) : 0;
  const wT = Math.max(maxT ? rodX(maxT - 1) + cw : 0, 48);
  const wO = Math.max(maxO ? cubeX(Math.ceil(maxO / 5) - 1) + cw : 0, 48);
  const label = P.length > 1 ? 28 : 0;
  const xK = pad + label, xH = xK + (places === 4 ? wK + colGap : 0), xT = xH + (places >= 3 ? wH + colGap : 0), xO = xT + wT + colGap;
  const W = xO + wO + pad;
  const rowH = Math.max(places >= 3 && maxH ? hRows * F + (hRows - 1) * gap : F, places === 4 && maxK ? kRows * (F + dep) + (kRows - 1) * gap : F);
  const H = headH + P.length * rowH + (P.length - 1) * rowGap + pad;
  const grid = (x, y, w, h, nx, ny) => { let d = ''; for (let i = 1; i < nx; i++) d += `M${f1(x + i * w / nx)} ${y}v${h}`; for (let j = 1; j < ny; j++) d += `M${x} ${f1(y + j * h / ny)}h${w}`; return `<path d="${d}" class="pv-grid"/>`; };
  const head = (x, w, txt, cls) => `<text x="${x + w / 2}" y="17" text-anchor="middle" class="pv-head ${cls}">${txt}</text>`;
  const sep = x => `<line x1="${x}" y1="2" x2="${x}" y2="${H - 2}" class="pv-sep"/>`;
  let s = '';
  if (places === 4) s += head(xK, wK, 'Thousands', 'k') + sep(xH - colGap / 2);
  if (places >= 3) s += head(xH, wH, 'Hundreds', 'h') + sep(xT - colGap / 2);
  s += head(xT, wT, 'Tens', 't') + head(xO, wO, 'Ones', 'o') + sep(xO - colGap / 2);
  P.forEach((p, r) => {
    const top = headH + r * (rowH + rowGap), bottom = top + rowH;
    if (r) s += `<text x="${pad + 10}" y="${top + rowH / 2 + 9}" text-anchor="middle" class="pv-op">+</text>`;
    for (let i = 0; i < (p.th || 0); i++) {
      const x = xK + (i % 3) * (F + dep + gap), y = top + Math.floor(i / 3) * (F + dep + gap);
      s += `<polygon points="${x},${y + dep} ${x + dep},${y} ${x + dep + F},${y} ${x + F},${y + dep}" class="pv-k top"/>`
        + `<polygon points="${x + F},${y + dep} ${x + F + dep},${y} ${x + F + dep},${y + F} ${x + F},${y + F + dep}" class="pv-k side"/>`
        + `<rect x="${x}" y="${y + dep}" width="${F}" height="${F}" class="pv-k"/>` + grid(x, y + dep, F, F, 10, 10);
    }
    for (let i = 0; i < p.h; i++) { const x = xH + (i % 3) * (F + gap), y = top + Math.floor(i / 3) * (F + gap); s += `<rect x="${x}" y="${y}" width="${F}" height="${F}" rx="2" class="pv-h"/>` + grid(x, y, F, F, 10, 10); }
    for (let i = 0; i < p.t; i++) { const x = xT + rodX(i), y = bottom - F; s += `<rect x="${x}" y="${y}" width="${cw}" height="${F}" rx="2" class="pv-t"/>` + grid(x, y, cw, F, 1, 10); }
    for (let k = 0; k < p.o; k++) { const c = Math.floor(k / 5), rr = k % 5; s += `<rect x="${xO + cubeX(c)}" y="${bottom - (rr + 1) * (cw + cubeGap) + cubeGap}" width="${cw}" height="${cw}" rx="2.5" class="pv-o"/>`; }
  });
  return `<svg class="pv" viewBox="0 0 ${W} ${H}" width="${Math.round(W * (P.length > 1 ? 1.15 : 1.5))}" role="img" aria-label="place value blocks">${s}</svg>`;
}

// Ten frames: add shows a then b in a second color; sub crosses out the last b.
function tenFrames(a, b, mode) {
  const total = mode === 'sub' ? a : a + b, frames = total > 10 ? 2 : 1, c = 30;
  let s = '';
  for (let fr = 0; fr < frames; fr++) {
    const ox = fr * (5 * c + 20) + 1;
    s += `<rect x="${ox}" y="1" width="${5 * c}" height="${2 * c}" class="tf-frame"/>`;
    for (let i = 1; i < 5; i++) s += `<line x1="${ox + i * c}" y1="1" x2="${ox + i * c}" y2="${2 * c + 1}" class="tf-line"/>`;
    s += `<line x1="${ox}" y1="${c + 1}" x2="${ox + 5 * c}" y2="${c + 1}" class="tf-line"/>`;
    for (let k = 0; k < 10; k++) {
      const idx = fr * 10 + k;
      if (idx >= total) break;
      const cx = ox + (k % 5) * c + c / 2, cy = 1 + Math.floor(k / 5) * c + c / 2;
      s += `<circle cx="${cx}" cy="${cy}" r="${c / 2 - 5}" class="tf-dot ${mode !== 'sub' && idx >= a ? 'b' : ''}"/>`;
      if (mode === 'sub' && idx >= a - b) s += `<path d="M${cx - 9} ${cy - 9}l18 18M${cx + 9} ${cy - 9}l-18 18" class="tf-x"/>`;
    }
  }
  const W = frames * 5 * c + (frames - 1) * 20 + 2;
  return `<svg class="tf" viewBox="0 0 ${W} ${2 * c + 2}" width="${W}" role="img" aria-label="ten frames">${s}</svg>`;
}

// Coin photos (US Mint, public domain) at true relative sizes: real diameters in mm × 2.6
const COINS = {
  q: { v: 25, mm: 24.26, name: 'quarter', img: 'money/quarter.png' },
  n: { v: 5, mm: 21.21, name: 'nickel', img: 'money/nickel.jpg' },
  p: { v: 1, mm: 19.05, name: 'penny', img: 'money/penny.png' },
  d: { v: 10, mm: 17.91, name: 'dime', img: 'money/dime.png' },
};
// The dollar bill shows at about a quarter of real size, well under the 75% US law allows for pictures of money.
function coinRow(list) {
  const order = ['b', 'q', 'd', 'n', 'p'];
  const items = list.slice().sort((a, b) => order.indexOf(a) - order.indexOf(b)).map(k => {
    if (k === 'b') return `<span class="coin-wrap"><img src="money/dollar.jpg" width="150" height="64" class="bill-img" alt="one dollar bill"><b class="denom">$1</b><small>dollar</small></span>`;
    const c = COINS[k], d = Math.round(c.mm * 2.6);
    return `<span class="coin-wrap"><img src="${c.img}" width="${d}" height="${d}" class="coin-img" alt="${c.name}"><b class="denom">${c.v}¢</b><small>${c.name}</small></span>`;
  });
  return `<div class="coins" role="img" aria-label="coins">${items.join('')}</div>`;
}
const cents = c => c >= 100 ? `$${(c / 100).toFixed(2)}` : `${c}¢`;

// Big clock: thick short orange hour hand, thin long blue minute hand with an arrow tip,
// a key underneath, and (for the early levels) a blue ring of minute numbers 0–55 outside the face.
// Big clock: thick short orange hour hand, thin long blue minute hand with an arrow tip,
// a key underneath, and (for the early levels) a blue ring of minute numbers 0–55 outside the face.
// setId: draw hands that can be dragged (set-the-clock problems). h === null: no hands (paper rounds).
const CLOCK_C = 160, clockR = ring => ring ? 112 : 140;
function handGeom(h, m, R) {
  const c = CLOCK_C, P = (a, r) => [f1(c + Math.sin(a) * r), f1(c - Math.cos(a) * r)];
  const ha = ((h % 12) + m / 60) * Math.PI / 6, ma = m * Math.PI / 30;
  const [hx, hy] = P(ha, R * 0.48), [mx, my] = P(ma, R - 22), [tx, ty] = P(ma, R - 4), [l1x, l1y] = P(ma - 0.09, R - 24), [l2x, l2y] = P(ma + 0.09, R - 24);
  return { hx, hy, mx, my, tip: `M${tx} ${ty}L${l1x} ${l1y}L${l2x} ${l2y}Z` };
}
// hours: 'arabic' (1–12, the default), 'roman' (I–XII) or 'none' (a bare face with only tick marks)
function clockSvg(h, m, minuteRing, setId, hours = 'arabic') {
  const c = CLOCK_C, R = clockR(minuteRing), P = (a, r) => [f1(c + Math.sin(a) * r), f1(c - Math.cos(a) * r)];
  let s = '';
  if (minuteRing) {
    s += `<circle cx="${c}" cy="${c}" r="${R + 34}" class="ck-ring"/>`;
    for (let k = 0; k < 12; k++) { const [x, y] = P(k * Math.PI / 6, R + 22); s += `<text x="${x}" y="${+y + 6}" text-anchor="middle" class="ck-minnum">${k * 5}</text>`; }
  }
  s += `<circle cx="${c}" cy="${c}" r="${R}" class="ck-face"/>`;
  for (let i = 0; i < 60; i++) {
    const a = i * Math.PI / 30, big = i % 5 === 0, [x1, y1] = P(a, R - (big ? 13 : 6)), [x2, y2] = P(a, R - 2);
    s += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="ck-tick ${big ? 'big' : ''}"/>`;
  }
  let nums = '';
  if (hours !== 'none') for (let n = 1; n <= 12; n++) { const [x, y] = P(n * Math.PI / 6, R - (hours === 'roman' ? 34 : 32)); nums += `<text x="${x}" y="${+y + (hours === 'roman' ? 7 : 9)}" text-anchor="middle" class="ck-num${hours === 'roman' ? ' roman' : ''}">${hours === 'roman' ? toRoman(n) : n}</text>`; }
  if (h !== null) {
    const g = handGeom(h, m, R), id = k => setId ? ` id="ck-${k}"` : '';
    s += `<line${id('h')} x1="${c}" y1="${c}" x2="${g.hx}" y2="${g.hy}" class="ck-hour"/>`;
    s += `<line${id('m')} x1="${c}" y1="${c}" x2="${g.mx}" y2="${g.my}" class="ck-min"/><path${id('tip')} d="${g.tip}" class="ck-min-tip"/>`;
  }
  s += `<circle cx="${c}" cy="${c}" r="9" class="ck-pin"/>` + nums;
  return `<div class="clock-wrap"><svg class="clock ${setId === 'demo' ? 'demo-clock' : setId ? 'set-clock' : ''}" viewBox="0 0 320 320" width="440" role="img" aria-label="clock">${s}</svg>
    <div class="clock-key"><span><i class="k-hour"></i>Short hand: hour</span><span><i class="k-min"></i>Long hand: minutes</span></div></div>`;
}
// Set-the-clock problems: drag the hands (or use the arrows), then Check.
function setClockHtml(p) {
  const ctrls = p.done ? '' : `<div class="set-clock-ctrls">
      <div class="row-btns"><span>Short hand</span><button class="key-btn small" data-act="ck" data-hand="h" data-d="-1" aria-label="Short hand back">◀</button><button class="key-btn small" data-act="ck" data-hand="h" data-d="1" aria-label="Short hand forward">▶</button></div>
      <div class="row-btns"><span>Long hand</span><button class="key-btn small" data-act="ck" data-hand="m" data-d="-1" aria-label="Long hand back">◀</button><button class="key-btn small" data-act="ck" data-hand="m" data-d="1" aria-label="Long hand forward">▶</button></div>
      <button class="start check" data-act="ck-check">Check</button></div>`;
  return `<div class="set-clock-box">${clockSvg(p.setH, p.setM, p.ring, true)}${p.done ? '' : '<p class="note">Drag the long hand near the edge, the short hand near the middle.</p>'}${ctrls}</div>`;
}
function moveHand(hand, d) {
  const p = sess.probs[sess.i];
  if (p.done) return;
  if (hand === 'm') p.setM = (p.setM + 5 * d + 60) % 60;
  else p.setH = ((p.setH - 1 + d + 12) % 12) + 1;
  render();
}
function updateHands(svg, p) {
  const g = handGeom(p.setH, p.setM, clockR(p.ring));
  const h = svg.querySelector('#ck-h'), m = svg.querySelector('#ck-m'), tip = svg.querySelector('#ck-tip');
  h.setAttribute('x2', g.hx); h.setAttribute('y2', g.hy); m.setAttribute('x2', g.mx); m.setAttribute('y2', g.my); tip.setAttribute('d', g.tip);
}
function bindSetClock() {
  const svg = document.querySelector('svg.set-clock');
  if (!svg || screen !== 'play') return;
  const p = sess.probs[sess.i];
  if (p.done) return;
  if (p.interactive === 'gear') return bindGear(svg, p);
  let hand = null;
  const pos = e => { const pt = svg.createSVGPoint(); pt.x = e.clientX; pt.y = e.clientY; const q = pt.matrixTransform(svg.getScreenCTM().inverse()); return { x: q.x - CLOCK_C, y: q.y - CLOCK_C }; };
  const angle = q => (Math.atan2(q.x, -q.y) * 180 / Math.PI + 360) % 360;
  const move = e => {
    if (!hand) return;
    const a = angle(pos(e));
    if (hand === 'm') p.setM = (Math.round(a / 30) * 5) % 60;
    else { const hh = ((Math.round(a / 30 - p.setM / 60) % 12) + 12) % 12; p.setH = hh === 0 ? 12 : hh; }
    updateHands(svg, p);
  };
  svg.addEventListener('pointerdown', e => { const q = pos(e); hand = Math.hypot(q.x, q.y) < clockR(p.ring) * 0.55 ? 'h' : 'm'; svg.setPointerCapture(e.pointerId); move(e); e.preventDefault(); });
  svg.addEventListener('pointermove', move);
  const end = () => { hand = null; };
  svg.addEventListener('pointerup', end);
  svg.addEventListener('pointercancel', end);
}
function checkClock() {
  const p = sess.probs[sess.i];
  if (p.done) return;
  if (p.interactive === 'gear') { p.setH = Math.floor(p.setT / 60) % 12 || 12; p.setM = Math.round(p.setT % 60); }
  const okH = p.setH % 12 === p.target.h % 12, okM = p.setM === p.target.m;
  if (okH && okM) { gotIt(p); render(); return; }
  const swapped = p.setH % 12 === (p.target.m / 5) % 12 && p.setM === (p.target.h % 12) * 5;
  const tag = swapped ? 'mixed up the hands' : okM ? 'set the wrong hour' : okH ? 'set the wrong minutes' : 'set both hands wrong';
  if (p.interactive === 'gear') missed(p, tag, okM ? 'The long hand is right, but the hour is wrong. Wind a whole hour with ◀◀ or ▶▶.' : 'Not quite. Keep winding, and watch where the long hand points.');
  else missed(p, tag, okM ? 'The long hand is right. Check the short hand.' : okH ? 'The short hand is right. Check the long hand.' : 'Not quite. Have another look.');
  if (p.revealed) { p.setH = p.target.h; p.setM = p.target.m; p.setT = (p.target.h % 12) * 60 + p.target.m; }
  render();
}

/* ---------- the winding clock: one set of arrows turns both hands together, like the gears inside a real clock.
   Time is kept as minutes after 12:00 (0–719), so the short hand creeps toward the next number as the long hand goes round. ---------- */
const tH = T => Math.floor((((T % 720) + 720) % 720) / 60) % 12 || 12;
function drawClockT(svg, T, ring) {
  const t = ((T % 720) + 720) % 720, h = Math.floor(t / 60), g = handGeom(h, t - 60 * h, clockR(ring));
  const hh = svg.querySelector('#ck-h'), mm = svg.querySelector('#ck-m'), tip = svg.querySelector('#ck-tip');
  hh.setAttribute('x2', g.hx); hh.setAttribute('y2', g.hy); mm.setAttribute('x2', g.mx); mm.setAttribute('y2', g.my); tip.setAttribute('d', g.tip);
}
function gearCaption(T) {
  const t = ((Math.round(T) % 720) + 720) % 720, h = tH(t), m = t % 60, nx = h % 12 + 1;
  if (m === 0) return `The short hand is right on ${h}. The hour is ${h}.`;
  return `The short hand is past ${h} but not yet at ${nx}${m >= 40 ? ' (close!)' : ''}, so the hour is still ${h}.`;
}
function gearClockHtml(p) {
  const T = p.setT, h = tH(T), m = T % 60;
  const btn = (d, label, aria) => `<button class="key-btn small" data-act="gear" data-d="${d}" aria-label="${aria}">${label}</button>`;
  const ctrls = p.done ? '' : `<div class="set-clock-ctrls">
      <div class="row-btns gear-btns">${btn(-60, '◀◀', 'Back one hour')}${btn(-5, '◀', 'Back 5 minutes')}${btn(5, '▶', 'Forward 5 minutes')}${btn(60, '▶▶', 'Forward one hour')}</div>
      <button class="link" data-act="gear-watch">Watch an hour go by, super fast</button>
      <button class="start check" data-act="ck-check">Check</button></div>`;
  return `<div class="set-clock-box">${clockSvg(h, m, p.ring, true)}<p class="note gear-cap" id="gear-cap">${gearCaption(T)}</p>${p.done ? '' : '<p class="note">Wind the clock with the arrows, or drag the long hand around. Both hands move together.</p>'}${ctrls}</div>`;
}
let gearAnim = null;
// sweep the hands from one time to another; `then` runs at the end
function sweepClock(svg, p, from, to, ms, then) {
  if (gearAnim) cancelAnimationFrame(gearAnim.id);
  const t0 = performance.now(), cap = document.getElementById('gear-cap');
  const step = now => {
    const k = Math.min(1, (now - t0) / ms), e = ms > 1500 ? k : 1 - (1 - k) * (1 - k), T = from + (to - from) * e;
    drawClockT(svg, T, p.ring); p.shownT = T;
    if (cap) cap.textContent = gearCaption(Math.floor(T));
    if (k < 1) gearAnim.id = requestAnimationFrame(step); else { gearAnim = null; then && then(); }
  };
  gearAnim = { id: requestAnimationFrame(step) };
}
function gearMove(d) {
  const p = sess.probs[sess.i], svg = document.querySelector('svg.set-clock');
  if (p.done || !svg) return;
  const from = p.shownT ?? p.setT;
  p.setT = (((p.setT + d) % 720) + 720) % 720;
  // shortest way from where the hands are now to the new time (an hour is a full turn of the long hand)
  let dl = (((p.setT - from) % 720) + 720) % 720; if (dl > 360) dl -= 720;
  sweepClock(svg, p, from, from + dl, Math.abs(d) >= 60 ? 900 : 380);
}
function gearWatch() {
  const p = sess.probs[sess.i], svg = document.querySelector('svg.set-clock');
  if (p.done || !svg || gearAnim) return;
  const start = Math.floor(p.setT / 60) * 60;
  sweepClock(svg, p, start, start + 60, 4200, () => setTimeout(() => sweepClock(svg, p, start + 60, p.setT < start ? p.setT + 720 : p.setT, 700), 600));
}
function bindGear(svg, p) {
  let dragging = false;
  const pos = e => { const pt = svg.createSVGPoint(); pt.x = e.clientX; pt.y = e.clientY; const q = pt.matrixTransform(svg.getScreenCTM().inverse()); return (Math.atan2(q.x - CLOCK_C, -(q.y - CLOCK_C)) * 180 / Math.PI + 360) % 360; };
  const move = e => {
    if (!dragging) return;
    const mm = pos(e) / 6, cur = ((p.setT % 60) + 60) % 60;
    let dm = mm - cur; if (dm > 30) dm -= 60; if (dm <= -30) dm += 60;
    p.setT = (((p.setT + dm) % 720) + 720) % 720; p.shownT = p.setT;
    drawClockT(svg, p.setT, p.ring);
    const cap = document.getElementById('gear-cap'); if (cap) cap.textContent = gearCaption(Math.floor(p.setT));
  };
  svg.addEventListener('pointerdown', e => { if (gearAnim) return; dragging = true; svg.setPointerCapture(e.pointerId); move(e); e.preventDefault(); });
  svg.addEventListener('pointermove', move);
  const end = () => { if (!dragging) return; dragging = false; const from = p.setT, snapped = Math.round(p.setT / 5) * 5 % 720; let dl = snapped - from; if (dl > 360) dl -= 720; if (dl < -360) dl += 720; p.setT = snapped; sweepClock(svg, p, from, from + dl, 200); };
  svg.addEventListener('pointerup', end);
  svg.addEventListener('pointercancel', end);
}
// "watch it" on a reading problem: after a miss, wind from the hour up to the time shown
function demoRead() {
  const p = sess.probs[sess.i], svg = document.querySelector('svg.demo-clock');
  if (!svg || p.demoFrom == null || gearAnim) return;
  sweepClock(svg, { ring: p.demoRing }, p.demoFrom, p.demoFrom, 1, () => setTimeout(() => sweepClock(svg, { ring: p.demoRing }, p.demoFrom, p.demoTo, 3000), 300));
}


const GRAPH_SETS = [
  { title: 'Fruit in the basket', cats: ['apples', 'pears', 'plums', 'cherries'], noun: 'pieces of fruit' },
  { title: 'Animals in the garden', cats: ['snails', 'bees', 'robins', 'worms'], noun: 'animals' },
  { title: 'Favorite colors', cats: ['red', 'blue', 'green', 'yellow'], noun: 'children' },
];
function pictureGraph(set, vals) {
  return `<div class="pg" role="img" aria-label="picture graph"><div class="pg-title">${set.title}</div>${set.cats.map((c, i) => `<div class="pg-row"><span class="pg-label">${c}</span><span class="pg-icons">${`<i class="pg-dot c${i}"></i>`.repeat(vals[i])}</span></div>`).join('')}<div class="pg-key">Each <i class="pg-dot c0"></i> = 1</div></div>`;
}
function barGraph(set, vals) {
  const top = 10, plotH = 200, step = plotH / 10, left = 34, bw = 46, bg = 26, W = left + set.cats.length * (bw + bg) + 6, H = top + plotH + 30;
  let s = '';
  for (let v = 0; v <= 10; v++) { const y = top + plotH - v * step; s += `<line x1="${left}" y1="${y}" x2="${W - 4}" y2="${y}" class="bg-grid ${v === 0 ? 'axis' : ''}"/><text x="${left - 8}" y="${y + 5}" text-anchor="end" class="bg-num">${v}</text>`; }
  set.cats.forEach((c, i) => { const x = left + bg / 2 + i * (bw + bg), h = vals[i] * step; s += `<rect x="${x}" y="${top + plotH - h}" width="${bw}" height="${h}" class="bar c${i}"/><text x="${x + bw / 2}" y="${H - 8}" text-anchor="middle" class="bg-label">${c}</text>`; });
  return `<div class="pg-title">${set.title}</div><svg class="bargraph" viewBox="0 0 ${W} ${H}" width="${W}" role="img" aria-label="bar graph">${s}</svg>`;
}

const SHAPE_NAMES = { 3: 'triangle', 4: 'square', 5: 'pentagon', 6: 'hexagon', 8: 'octagon' };
function polygonSvg(n) {
  const c = 80, r = 64, rot = n === 4 ? Math.PI / 4 : -Math.PI / 2 + (rng() < 0.5 ? 0 : Math.PI / n);
  const pts = Array.from({ length: n }, (_, i) => `${f1(c + r * Math.cos(rot + i * 2 * Math.PI / n))},${f1(c + r * Math.sin(rot + i * 2 * Math.PI / n))}`).join(' ');
  return `<svg class="shape" viewBox="0 0 160 160" width="170" role="img" aria-label="a shape"><polygon points="${pts}" class="poly"/></svg>`;
}
function partsSvg(kind, k) {
  if (kind === 'circle') {
    const c = 80, r = 66, pt = i => [c + r * Math.sin(i * 2 * Math.PI / k), c - r * Math.cos(i * 2 * Math.PI / k)];
    const [x1, y1] = pt(0), [x2, y2] = pt(1);
    let s = `<path d="M${c} ${c}L${f1(x1)} ${f1(y1)}A${r} ${r} 0 ${k < 2 ? 1 : 0} 1 ${f1(x2)} ${f1(y2)}Z" class="part-on"/><circle cx="${c}" cy="${c}" r="${r}" class="part-edge"/>`;
    for (let i = 0; i < k; i++) { const [x, y] = pt(i); s += `<line x1="${c}" y1="${c}" x2="${f1(x)}" y2="${f1(y)}" class="part-line"/>`; }
    return `<svg class="shape" viewBox="0 0 160 160" width="170" role="img" aria-label="a circle cut into ${k} equal parts">${s}</svg>`;
  }
  const w = 200, h = 110, x0 = 10, y0 = 10, grid4 = k === 4 && rng() < 0.5;
  let s = '';
  if (grid4) s += `<rect x="${x0}" y="${y0}" width="${w / 2}" height="${h / 2}" class="part-on"/><line x1="${x0 + w / 2}" y1="${y0}" x2="${x0 + w / 2}" y2="${y0 + h}" class="part-line"/><line x1="${x0}" y1="${y0 + h / 2}" x2="${x0 + w}" y2="${y0 + h / 2}" class="part-line"/>`;
  else { s += `<rect x="${x0}" y="${y0}" width="${f1(w / k)}" height="${h}" class="part-on"/>`; for (let i = 1; i < k; i++) s += `<line x1="${f1(x0 + i * w / k)}" y1="${y0}" x2="${f1(x0 + i * w / k)}" y2="${y0 + h}" class="part-line"/>`; }
  s += `<rect x="${x0}" y="${y0}" width="${w}" height="${h}" class="part-edge"/>`;
  return `<svg class="shape" viewBox="0 0 220 130" width="230" role="img" aria-label="a rectangle cut into ${k} equal parts">${s}</svg>`;
}
function pairsDots(n) {
  const cols = Math.ceil(n / 2);
  let h = '';
  for (let i = 0; i < n; i++) h += `<i style="grid-column:${Math.floor(i / 2) + 1};grid-row:${(i % 2) + 1}"></i>`;
  return `<div class="dots pairs" style="--c:${cols};--d:24px;--g:8px" aria-label="${n} dots in pairs">${h}</div>`;
}

/* ---------- 2nd grade generators ---------- */
function genPlace(L) {
  if (L >= 7) return genBignums(L - 6);
  if (L === 1 || L === 2) {
    const n = L === 1 ? rand(11, 99) : rand(101, 999), h = Math.floor(n / 100), t = Math.floor(n / 10) % 10, o = n % 10;
    const d = L === 1
      ? [[o * 10 + t, 'mixed up tens and ones'], [t + o, 'counted blocks, not their values'], [n + 10, 'miscounted the tens'], [n - 10, 'miscounted the tens']]
      : [[t * 100 + h * 10 + o, 'mixed up hundreds and tens'], [h + t + o, 'counted blocks, not their values'], [n + 100, 'miscounted the hundreds'], [n + 10, 'miscounted the tens']];
    return { skill: 'place', visual: pvSvg([n], L === 1 ? 2 : 3), ask: 'What number do the blocks show?', speak: 'What number do the blocks show? Count the hundreds, then the tens, then the ones.', ans: n, distract: d, explain: L === 1 ? `${pl(t, 'ten')} and ${pl(o, 'one')} make ${n}.` : `${pl(h, 'hundred')}, ${pl(t, 'ten')} and ${pl(o, 'one')} make ${n}.` };
  }
  if (L === 3) {
    let n; do { n = rand(102, 987); } while (new Set(String(n)).size < 3 || String(n).includes('0'));
    const digits = String(n), pos = rand(0, 2), dgt = +digits[pos], place = [100, 10, 1][pos];
    const q = [...digits].map((ch, i) => i === pos ? `<span class="hl">${ch}</span>` : ch).join('');
    return { skill: 'place', q, ask: 'What is the value of the circled digit?', speak: `In the number ${n}, what is the value of the ${dgt}?`, ans: dgt * place, distract: [[dgt * (place === 1 ? 10 : place === 10 ? 100 : 10), 'picked the wrong place'], [dgt, 'gave the digit, not its value'], [dgt * (place === 100 ? 1 : place === 10 ? 1 : 100), 'picked the wrong place'], [n, 'gave the whole number']], explain: `The ${dgt} is in the ${['hundreds', 'tens', 'ones'][pos]} place, so it is worth ${dgt * place}.` };
  }
  if (L === 4) {
    let h, t, o; do { h = rand(1, 9); t = rand(1, 9); o = rand(1, 9); } while (t === o || h === t);
    const n = h * 100 + t * 10 + o;
    if (rng() < 0.5) return { skill: 'place', q: `${h * 100} + ${t * 10} + ${o}`, ask: 'What number is this?', speak: `${h * 100} plus ${t * 10} plus ${o}. What number is this?`, ans: n, distract: [[h + t + o, 'added the digits'], [h * 100 + o * 10 + t, 'mixed up tens and ones'], [h * 1000 + t * 10 + o, 'wrote each part in a row'], [n + 10, 'off by ten']], explain: `${pl(h, 'hundred')}, ${pl(t, 'ten')} and ${pl(o, 'one')} make ${n}.` };
    const ok = `${h * 100} + ${t * 10} + ${o}`;
    return { skill: 'place', q: String(n), ask: 'Which is the same number?', speak: `Which one is the same as ${n}?`, ans: ok, choices: [{ v: ok, ok: true }, { v: `${h} + ${t} + ${o}`, tag: 'added the digits' }, { v: `${h * 100} + ${o * 10} + ${t}`, tag: 'mixed up tens and ones' }, { v: `${h * 10} + ${t * 100} + ${o}`, tag: 'mixed up hundreds and tens' }], explain: `${n} = ${ok}` };
  }
  if (L === 5) {
    const a = rand(100, 999);
    let b = rng() < 0.15 ? a : rng() < 0.5 ? Math.floor(a / 100) * 100 + rand(0, 99) : rand(100, 999);
    const sym = a > b ? '>' : a < b ? '<' : '=';
    const name = { '>': 'is greater than', '<': 'is less than', '=': 'equals' };
    return { skill: 'place', q: `${a} ${BOX} ${b}`, ask: 'Which sign goes in the box?', speak: `Which sign goes between ${a} and ${b}? Greater than, less than, or equal?`, ans: sym, choices: [{ v: '>', ok: sym === '>', tag: 'flipped the sign', say: 'greater than' }, { v: '<', ok: sym === '<', tag: 'flipped the sign', say: 'less than' }, { v: '=', ok: sym === '=', tag: 'thought they were equal', say: 'equal' }], explain: `${a} ${name[sym]} ${b}. Compare the hundreds first, then the tens, then the ones.` };
  }
  const h = rand(1, 6), bigTens = rng() < 0.5, t = bigTens ? rand(10, 15) : rand(1, 8), o = bigTens ? rand(0, 9) : rand(10, 16);
  const n = h * 100 + t * 10 + o;
  return { skill: 'place', visual: pvSvg(null, 3, [{ h, t, o }]), ask: 'What number do the blocks show?', speak: `${pl(h, 'hundred')}, ${pl(t, 'ten')} and ${pl(o, 'one')}. What number is that?`, ans: n, distract: [[n - (bigTens ? 100 : 10), bigTens ? 'forgot to trade 10 tens for a hundred' : 'forgot to trade 10 ones for a ten'], [n + 100, 'miscounted the hundreds'], [n + 10, 'miscounted the tens'], [n - 1, 'counting slip']], explain: bigTens ? `${pl(t, 'ten')} is 1 hundred and ${pl(t - 10, 'ten')}. So ${pl(h + 1, 'hundred')}, ${pl(t - 10, 'ten')} and ${pl(o, 'one')} make ${n}.` : `${pl(o, 'one')} is 1 ten and ${pl(o - 10, 'one')}. So ${pl(h, 'hundred')}, ${pl(t + 1, 'ten')} and ${pl(o - 10, 'one')} make ${n}.` };
}
function genPatterns(L) {
  if (L === 2) {
    const n = rand(3, 20), even = n % 2 === 0;
    return { skill: 'patterns', visual: pairsDots(n), q: String(n), ask: 'Even or odd?', speak: `Is ${n} even or odd? Can every dot have a partner?`, ans: even ? 'even' : 'odd', choices: [{ v: 'even', ok: even, tag: 'mixed up even and odd' }, { v: 'odd', ok: !even, tag: 'mixed up even and odd' }], explain: even ? `${n} dots make ${n / 2} pairs with none left over, so ${n} is even.` : `${n} dots make ${(n - 1) / 2} pairs with 1 left over, so ${n} is odd.` };
  }
  let step, start;
  if (L === 1) { step = pick([5, 10]); start = step * rand(0, 12); }
  else { step = pick([10, 100]); start = step === 10 ? rand(101, 850) : rand(105, 590); if (start % step === 0) start += 3; }
  if (L === 4) { step = -step; start = Math.abs(step) === 10 ? rand(150, 990) : rand(450, 990); }
  const seq = [0, 1, 2, 3].map(i => start + i * step), miss = L === 1 ? rand(1, 3) : 3, ans = seq[miss];
  const q = seq.map((v, i) => i === miss ? BOX : v).join(', ');
  const by = Math.abs(step), dir = step > 0 ? 'Count by' : 'Count back by';
  return { skill: 'patterns', q, ask: 'What number goes in the box?', speak: `${seq.map((v, i) => i === miss ? 'blank' : v).join(', ')}. What number goes in the blank?`, ans, distract: [[ans + (step > 0 ? 1 : -1) * (by === 100 ? 10 : 1), 'counted by the wrong amount'], [ans + step, 'skipped a step'], [ans - step, 'repeated a step'], [ans + (step > 0 ? 1 : -1), 'counted by ones']], explain: `${dir} ${by}s: ${seq.join(', ')}` };
}
// Money levels: 1 coin values and 6–8 dollars-and-cents math (coins.js), 9–11 paying and change (shop.js).
// Levels 2–5 are the original first four, which genMoneyCount still numbers 1–4.
function genMoney(L) {
  if (L === 1) return genCoinValues();
  if (L >= 9) return genShop(L - 4);
  if (L >= 6) return genDollarsCents(L);
  return genMoneyCount(L - 1);
}
function genMoneyCount(L) {
  const pool = L === 1 ? ['d', 'n', 'p'] : ['q', 'd', 'n', 'p'];
  if (L <= 3) {
    const list = Array.from({ length: rand(L === 1 ? 2 : 3, L === 1 ? 6 : 6) }, () => pick(pool));
    if (L === 3) for (let i = rand(1, 3); i > 0; i--) list.push('b');
    const total = list.reduce((t, k) => t + (k === 'b' ? 100 : COINS[k].v), 0);
    return { skill: 'money', visual: coinRow(list), ask: 'How much money is this?', speak: 'How much money is this? Start with the biggest coins.', ans: total, fmt: cents, distract: [[list.length, 'counted coins, not cents'], [total + 5, 'counting slip'], [total - 5, 'counting slip'], [total + 10, 'counting slip'], [total - 10, 'counting slip']], explain: `${list.slice().sort((a, b) => ['b', 'q', 'd', 'n', 'p'].indexOf(a) - ['b', 'q', 'd', 'n', 'p'].indexOf(b)).map(k => cents(k === 'b' ? 100 : COINS[k].v)).join(' + ')} = ${cents(total)}` };
  }
  const stories = [
    () => { const a = rand(2, 7) * 5, b = rand(2, 9) * 5; return { story: `A pencil costs ${a}¢ and an eraser costs ${b}¢. How much do they cost together?`, ans: a + b, distract: [[Math.abs(a - b), 'took away instead of adding']], explain: `${a}¢ + ${b}¢ = ${cents(a + b)}` }; },
    () => { const d = rand(3, 7), cost = rand(2, d * 2 - 1) * 5; return { story: `${N()} has ${d} dimes and buys an apple for ${cost}¢. How much money is left?`, ans: d * 10 - cost, distract: [[d * 10 + cost, 'added instead of taking away'], [d - cost / 5, 'counted coins, not cents']], explain: `${d} dimes is ${d * 10}¢. ${d * 10}¢ − ${cost}¢ = ${d * 10 - cost}¢` }; },
    () => { const q = rand(1, 3), n = rand(1, 4); return { story: `Grandma gives ${N()} ${q} quarter${q > 1 ? 's' : ''} and ${n} nickel${n > 1 ? 's' : ''}. How much money is that?`, ans: q * 25 + n * 5, distract: [[q + n, 'counted coins, not cents'], [q * 25 + n, 'counted nickels as pennies']], explain: `${q} × 25¢ = ${q * 25}¢, ${n} × 5¢ = ${n * 5}¢. Together ${cents(q * 25 + n * 5)}` }; },
  ];
  const p = pick(stories)();
  p.distract.push([p.ans + 5, 'counting slip'], [p.ans - 5, 'counting slip'], [p.ans + 10, 'counting slip']);
  return Object.assign({ skill: 'money', speak: p.story, fmt: cents }, p);
}
function genTime(L) {
  if (L >= 6) return genTimePlus(L);
  const h = rand(1, 12), m = L === 1 ? 0 : L === 2 ? 30 : L === 3 ? pick([15, 45]) : L === 5 ? pick([40, 45, 50, 55]) : 5 * rand(1, 11);
  const fmt = (hh, mm) => `${((hh - 1 + 12) % 12) + 1}:${pad2(mm)}`;
  const ok = fmt(h, m), cand = [];
  if (L === 1) cand.push([fmt(12, h * 5 % 60), 'mixed up the hands'], [fmt(h + 1, 0), 'read the wrong hour'], [fmt(h - 1, 0), 'read the wrong hour'], [fmt(h, 30), 'misread the minute hand']);
  else if (L === 2) cand.push([fmt(h + 1, 30), 'read the next hour'], [fmt(h, 0), 'misread the minute hand'], [fmt(6, h * 5 % 60), 'mixed up the hands'], [fmt(h - 1, 30), 'read the wrong hour']);
  else if (L === 3) cand.push([fmt(h + 1, m), 'read the next hour'], [fmt(h, 60 - m), 'mixed up quarter past and quarter to'], [fmt(m / 5, h * 5 % 60), 'mixed up the hands'], [fmt(h, m / 5), 'read the number the minute hand points to']);
  else if (L === 5) cand.push([fmt(h + 1, m), 'read the next hour'], [fmt(h, m / 5), 'read the number the minute hand points to'], [fmt(h + 1, m / 5), 'mixed up the hands'], [fmt(h, (m + 5) % 60), 'counted by fives wrong']);
  else cand.push([fmt(h, m / 5), 'read the number the minute hand points to'], [fmt(h + 1, m), 'read the next hour'], [fmt(h, (m + 5) % 60), 'counted by fives wrong'], [fmt(h, (m + 55) % 60), 'counted by fives wrong']);
  const seen = new Set([ok]), choices = [{ v: ok, ok: true }];
  for (const [v, tag] of cand) if (!seen.has(v) && choices.length < 4) { seen.add(v); choices.push({ v, tag }); }
  const said = m === 0 ? `${((h - 1) % 12) + 1} o'clock` : m === 30 ? `half past ${h}` : m === 15 ? `quarter past ${h}` : m === 45 ? `quarter to ${(h % 12) + 1}` : ok;
  // the winding clock: both hands move together (half the set problems at level 4, most of them at level 5)
  if ((L === 4 && rng() < 0.25) || (L === 5 && rng() < 0.45)) {
    const hr = ((h - 1) % 12) + 1, from = (((hr - 1 - rand(0, 1) * 2) % 12 + 12) % 12) * 60 + (L === 5 ? 0 : 5 * rand(0, 3));
    return { skill: 'time', sub: 'wind', interactive: 'gear', target: { h: hr, m }, setT: from, ring: L <= 3,
      printVisual: clockSvg(null, 0, false), ask: `Wind the clock to ${ok}.`, speak: `Wind the clock forward or back to show ${said}. Watch the short hand as the long hand goes round.`, ans: ok, choices: [{ v: ok, ok: true }],
      explain: `At ${ok} the long hand points to ${m === 0 ? 12 : m / 5}. The short hand is ${m === 0 ? `right on ${hr}` : `${m < 20 ? 'a little past' : m < 40 ? 'about halfway past' : 'most of the way past'} ${hr}, on its way to ${hr % 12 + 1}`}${m >= 40 ? `. It is close to ${hr % 12 + 1}, but it is still ${hr} o'clock-something` : ''}.` };
  }
  if (L !== 5 && rng() < 0.4) {
    const hr = ((h - 1) % 12) + 1, startH = hr === 12 && m === 0 ? 6 : 12;
    return { skill: 'time', sub: 'set', interactive: 'clock', target: { h: hr, m }, setH: startH, setM: 0, ring: L <= 3,
      printVisual: clockSvg(null, 0, L <= 3), ask: `Show ${ok} on the clock.`, speak: `Move the clock hands to show ${said}.`, ans: ok, choices: [{ v: ok, ok: true }],
      explain: `For ${ok}, the long hand points to ${m === 0 ? 12 : m / 5} and the short hand points ${m ? 'just past' : 'to'} ${hr}.` };
  }
  if (L === 5) {
    const hr = ((h - 1) % 12) + 1, nx = hr % 12 + 1;
    return { skill: 'time', sub: 'near', visual: clockSvg(h, m, false, 'demo'), demoFrom: (hr % 12) * 60, demoTo: (hr % 12) * 60 + m, demoRing: false,
      ask: 'What time is it? Careful with the short hand!', speak: 'What time does the clock show? Look carefully: has the short hand reached the next number yet?', ans: ok, choices,
      explain: `The short hand is close to ${nx}, but it hasn't reached it yet, so the hour is still ${hr}. The long hand points to ${m / 5}, which is ${m} minutes. It is ${ok}${said !== ok ? ` (${said})` : ''}.` };
  }
  return { skill: 'time', sub: 'read', visual: clockSvg(h, m, L <= 3), ask: 'What time is it?', speak: 'What time does the clock show? The short hand shows the hour.', ans: ok, choices, explain: `The short hand points ${m ? 'past' : 'to'} ${h}, and the long hand points to ${m === 0 ? '12' : m / 5}. It is ${ok}${said !== ok ? ` (${said})` : ''}.` };
}
// genMeasure lives in measure.js
function genGraphs(L) {
  if (L >= 5) return genLinePlot(L);
  const set = pick(GRAPH_SETS);
  let vals; do { vals = set.cats.map(() => rand(1, L === 1 ? 8 : 10)); } while (new Set(vals).size < 3);
  const visual = L === 1 ? pictureGraph(set, vals) : barGraph(set, vals);
  const i = rand(0, 3);
  if (L <= 2) return { skill: 'graphs', visual, ask: `How many ${set.cats[i]}?`, speak: `Look at the ${L === 1 ? 'picture graph' : 'bar graph'}. How many ${set.cats[i]}?`, ans: vals[i], distract: [[vals[i] + 1, 'misread the graph'], [vals[i] - 1, 'misread the graph'], [vals[(i + 1) % 4], 'read the wrong row']], explain: `The ${set.cats[i]} ${L === 1 ? 'row has' : 'bar goes up to'} ${vals[i]}.` };
  if (L === 3) {
    let a, b; do { a = rand(0, 3); b = rand(0, 3); } while (vals[a] <= vals[b]);
    return { skill: 'graphs', visual, ask: `How many more ${set.cats[a]} than ${set.cats[b]}?`, speak: `How many more ${set.cats[a]} than ${set.cats[b]}?`, ans: vals[a] - vals[b], distract: [[vals[a] + vals[b], 'added instead of comparing'], [vals[a], 'gave just one bar'], [vals[a] - vals[b] + 1, 'counting slip']], explain: `${vals[a]} − ${vals[b]} = ${vals[a] - vals[b]}` };
  }
  const total = vals.reduce((x, y) => x + y, 0);
  return { skill: 'graphs', visual, ask: `How many ${set.noun} in all?`, speak: `How many ${set.noun} are there in all? Add up all the bars.`, ans: total, distract: [[total - vals[3], 'left out one bar'], [total + 1, 'counting slip'], [total - 1, 'counting slip'], [total + 10, 'off by ten']], explain: `${vals.join(' + ')} = ${total}` };
}
function genShapes(L) {
  if (L === 1 || L === 4) {
    const n = L === 1 ? rand(3, 6) : rand(5, 9);
    if (L === 4 && rng() < 0.5) {
      const k = rand(2, 6), kind = k <= 4 && rng() < 0.5 ? 'circle' : 'rect';
      return { skill: 'shapes', visual: partsSvg(kind, k), ask: 'How many equal parts?', speak: 'How many equal parts is the shape cut into?', ans: k, distract: [[k - 1, 'counted the lines'], [k + 1, 'counting slip'], [k + 2, 'counting slip']], explain: `There are ${k} equal parts.` };
    }
    return { skill: 'shapes', visual: polygonSvg(n), ask: 'How many sides?', speak: 'How many sides does this shape have? Count the straight edges.', ans: n, distract: [[n + 1, 'counted one side twice'], [n - 1, 'missed a side'], [n + 2, 'counting slip']], explain: `It has ${n} sides and ${n} corners.` };
  }
  if (L === 2) {
    const n = pick([3, 4, 5, 6, 8]), ok = SHAPE_NAMES[n];
    const others = shuffle(Object.values(SHAPE_NAMES).filter(v => v !== ok)).slice(0, 3);
    return { skill: 'shapes', visual: polygonSvg(n), ask: 'What is this shape called?', speak: 'What is this shape called?', ans: ok, choices: [{ v: ok, ok: true }, ...others.map(v => ({ v, tag: 'mixed up shape names' }))], explain: `It has ${n} sides, so it is ${/^[aeiou]/.test(ok) ? 'an' : 'a'} ${ok}.` };
  }
  const k = pick([2, 3, 4]), kind = rng() < 0.5 ? 'circle' : 'rect', names = { 2: 'one half', 3: 'one third', 4: 'one fourth' };
  return { skill: 'shapes', visual: partsSvg(kind, k), ask: 'What part is shaded?', speak: 'What part of the shape is shaded?', ans: names[k], choices: [2, 3, 4].map(x => ({ v: names[x], ok: x === k, tag: 'mixed up halves, thirds and fourths' })), explain: `The shape is cut into ${k} equal parts and 1 is shaded: ${names[k]}.` };
}

/* ---------- beyond 2nd grade: negatives, big numbers, odd-number squares ---------- */
const signed = v => v < 0 ? `−${-v}` : String(v);
const commas = v => Number(v).toLocaleString('en-US');

function numberLineSvg(lo, hi, start, jump) {
  const U = 30, x0 = 20, W = x0 * 2 + (hi - lo) * U, base = 78, X = v => x0 + (v - lo) * U;
  let s = `<line x1="6" y1="${base}" x2="${W - 6}" y2="${base}" class="nl-line"/>`;
  for (let v = lo; v <= hi; v++) s += `<line x1="${X(v)}" y1="${base - (v === 0 ? 12 : 7)}" x2="${X(v)}" y2="${base + (v === 0 ? 12 : 7)}" class="nl-tick ${v === 0 ? 'zero' : ''}"/><text x="${X(v)}" y="${base + 30}" text-anchor="middle" class="nl-num ${v < 0 ? 'neg' : ''}">${signed(v)}</text>`;
  if (jump) {
    const a = X(start), b = X(start + jump), mid = (a + b) / 2, hgt = Math.min(60, 18 + Math.abs(jump) * 4);
    s += `<path d="M${a} ${base - 6}Q${mid} ${base - 6 - hgt * 1.6} ${b} ${base - 6}" class="nl-jump"/><path d="M${b} ${base - 6}l${jump > 0 ? -9 : 9} -6M${b} ${base - 6}l${jump > 0 ? -3 : 3} -11" class="nl-jump"/>`;
  }
  s += `<circle cx="${X(start)}" cy="${base}" r="8" class="nl-start"/>`;
  return `<svg class="numline" viewBox="0 0 ${W} ${base + 42}" width="${W}" role="img" aria-label="number line">${s}</svg>`;
}
function genNegatives(L) {
  let a, b, ans, visual = null, story = null, q = null, ask = null, speak;
  if (L === 1) {
    a = rand(1, 6); b = rand(a + 1, a + 6); ans = a - b;
    visual = numberLineSvg(-10, 10, a, -b); ask = 'Where does the frog land?';
    speak = `The frog starts at ${a} and jumps back ${b}. Where does it land?`;
  } else if (L === 2) {
    a = rand(0, 8); b = rand(a + 1, a + 9); ans = a - b; q = `${a} − ${b}`;
    visual = rng() < 0.5 ? numberLineSvg(-10, 10, a, 0) : null; speak = `${a} minus ${b}`;
  } else if (L === 3) {
    a = -rand(1, 9); b = rand(1, 15); ans = a + b; q = `${signed(a)} + ${b}`; speak = `negative ${-a} plus ${b}`;
  } else {
    a = rand(1, 9); b = rand(a + 2, a + 12); ans = a - b;
    story = `In the morning it was ${a} degrees outside. By night it got ${b} degrees colder. What is the temperature at night?`; speak = story;
  }
  return { skill: 'negatives', q, ask, story, visual, speak, ans, neg: true, fmt: signed,
    distract: [[-ans, 'forgot the minus sign'], [ans + 1, 'counting slip'], [ans - 1, 'counting slip'], [0, 'stopped at zero'], [a + b, 'added instead']],
    explain: L === 3 ? `Start at ${signed(a)} and count up ${b}. You land on ${signed(ans)}.` : `Count back past zero: ${a} − ${b} = ${signed(ans)}. Below zero is negative.` };
}

function genBignums(L) {
  if (L === 1) {
    const n = rand(1001, 9999), th = Math.floor(n / 1000), h = Math.floor(n / 100) % 10, t = Math.floor(n / 10) % 10, o = n % 10;
    return { skill: 'place', visual: pvSvg(null, 4, [{ th, h, t, o }]), ask: 'What number do the blocks show?', speak: 'What number do the blocks show? A big cube is one thousand.', ans: n, fmt: commas,
      distract: [[th + h + t + o, 'counted blocks, not their values'], [h * 1000 + th * 100 + t * 10 + o, 'mixed up thousands and hundreds'], [n + 1000, 'miscounted the thousands'], [n + 100, 'miscounted the hundreds']],
      explain: `${pl(th, 'thousand')}, ${pl(h, 'hundred')}, ${pl(t, 'ten')} and ${pl(o, 'one')} make ${commas(n)}.` };
  }
  if (L === 2 || L === 3) {
    const digits = L === 2 ? 4 : 6;
    let n; do { n = rand(10 ** (digits - 1), 10 ** digits - 1); } while (new Set(String(n)).size < digits - 1 || String(n).includes('0'));
    const str = String(n), pos = rand(0, digits - 1), dgt = +str[pos], place = 10 ** (digits - 1 - pos);
    const names = { 1: 'ones', 10: 'tens', 100: 'hundreds', 1000: 'thousands', 10000: 'ten thousands', 100000: 'hundred thousands' };
    const shown = commas(n);
    let k = 0; const q = [...shown].map(ch => { if (ch === ',') return ch; const out = k === pos ? `<span class="hl">${ch}</span>` : ch; k++; return out; }).join('');
    return { skill: 'place', q, ask: 'What is the value of the circled digit?', speak: `In the number ${n}, what is the value of the circled ${dgt}?`, ans: dgt * place, fmt: commas,
      distract: [[dgt * place * 10, 'picked the wrong place'], [dgt * Math.max(1, place / 10), 'picked the wrong place'], [dgt, 'gave the digit, not its value'], [dgt * place * 100, 'picked the wrong place']],
      explain: `The ${dgt} is in the ${names[place]} place, so it is worth ${commas(dgt * place)}.` };
  }
  if (L === 4) {
    const a = rand(1000, 999999); let b = rng() < 0.5 ? a + pick([-1, 1]) * pick([10, 100, 1000, 10000]) : rand(1000, 999999); if (b < 1000) b = a + 100;
    const sym = a > b ? '>' : a < b ? '<' : '=';
    return { skill: 'place', q: `${commas(a)} ${BOX} ${commas(b)}`, ask: 'Which sign goes in the box?', speak: `Which sign goes between ${a} and ${b}? Greater than, less than, or equal?`, ans: sym,
      choices: [{ v: '>', ok: sym === '>', tag: 'flipped the sign', say: 'greater than' }, { v: '<', ok: sym === '<', tag: 'flipped the sign', say: 'less than' }, { v: '=', ok: sym === '=', tag: 'thought they were equal', say: 'equal' }],
      explain: `Count the digits first. Then compare from the left, place by place.` };
  }
  const th = rand(1, 9), h = rand(0, 9), t = rand(0, 9), o = rand(1, 9), n = th * 1000 + h * 100 + t * 10 + o;
  return { skill: 'place', ask: 'Listen! Tap the speaker to hear it again.', speak: `Listen. ${n}. Which number did you hear?`, mustSpeak: true, printStory: `Find the number: ${numberWords(n)}.`, ans: n, fmt: commas,
    distract: [[th * 1000 + t * 100 + h * 10 + o, 'mixed up the places'], [th * 10000 + h * 100 + t * 10 + o, 'wrote too many zeros'], [th * 100 + h * 10 + t, 'left off a digit'], [n + 1000, 'misheard the thousands']],
    explain: `${commas(n)}: ${th} thousand, ${h} hundred${t || o ? ` and ${t * 10 + o}` : ''}.` };
}

function layersSvg(n) {
  const d = n > 6 ? 20 : 28, g = 3, W = n * (d + g) + 6;
  let s = '';
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) s += `<rect x="${3 + j * (d + g)}" y="${3 + i * (d + g)}" width="${d}" height="${d}" rx="3" class="layer l${Math.max(i, j) % 4}"/>`;
  return `<svg class="layers" viewBox="0 0 ${W} ${W}" width="${W}" role="img" aria-label="a square built from layers of ${n} odd numbers">${s}</svg>`;
}
function genOddSquares() {
  const n = rand(2, 7), odds = Array.from({ length: n }, (_, i) => 2 * i + 1), sq = n * n;
  return { skill: 'squares', q: `${odds.join(' + ')}`, visual: layersSvg(n), ask: 'Add them up. What do you notice?', speak: `${odds.join(' plus ')}. What do they add up to?`, ans: sq,
    distract: [[sq + 1, 'counting slip'], [sq - 1, 'counting slip'], [sq + n, 'one row too many'], [2 * n + 1, 'added only the last two']],
    explain: `${odds.join(' + ')} = ${sq}, which is ${n}². Adding odd numbers in order always builds a square!` };
}

/* ---------- off the screen: hands-on ideas matched to what was practiced ---------- */
const HANDS = {
  add: 'Make two piles of acorns or chestnuts. Push them together, and every time you make ten, wrap them in a little cloth bundle.',
  sub: 'Line up 15 beeswax blocks and take some away for a gnome to "borrow." How many are left on the table?',
  place: 'Bundle sticks or straws into tens with yarn. Ten bundles tied together make a hundred. Build your child’s age, then the year. Later, find big numbers in the world (a page count, a mileage sign) and read them together.',
  patterns: 'Hop along stepping stones counting by 5s, then by 10s. Pair up socks from the laundry: even or odd?',
  arrays: 'Lay out acorns or stones in rows on a wool cloth: 3 rows of 4, then 4 rows of 3. Same number?',
  money: 'Sort a jar of coins into pennies, nickels, dimes and quarters. Which is biggest? Which is worth the most? Then play shop with real coins. Price a few things at the nature table and let your child pay and make change.',
  time: 'Wind a real clock (or a toy one) slowly from 5:00 to 6:00 and watch the short hand creep. At 5:50 it is almost at 6, but it is still 5 o’clock-something. Then make a clock from a paper plate with a short and a long hand. Set it to bedtime, lunch and the walk to school.',
  measure: 'Measure a foot, a leaf and a stick with a ruler or a string. Which is longest? By how much?',
  graphs: 'Count the birds or the colors of leaves on a walk. Make a picture graph together with crayons back home.',
  shapes: 'Fold paper or cut an apple into halves and fourths. Are the parts really equal?',
  words: 'Tell a story problem out loud about the day, then trade: your child makes one up for you to solve.',
  times: 'Count out loud while marching or jumping rope: the 3s on every third step, the 4s on every fourth.',
  missing: 'Hide some stones under a bowl: "There are 9 in all and I can see 5. How many are hiding?"',
  logic: 'Play "I\'m thinking of a number" at dinner with three clues, then let your child give you the clues. Or sort the toy basket into two hoops and see what belongs in both.',
  bonds: 'Put 10 acorns in a bowl, hide some under a cup, and ask how many are hiding. Then try 20. Saying the pairs out loud (7 and 3, 6 and 4…) is the whole trick.',
  missimp: 'Write an equation on paper, like ☐ + 2 × 3 = 20. Take turns circling the part to work out first, rewrite the line underneath, and keep going until the box is alone.',
  order: 'Play "do it, undo it": think of a number, times 2, add 3, and say the answer. Your child undoes it backwards (take away 3, then halve) to find your number. Then swap.',
  thinking: 'Make a balance from a coat hanger and two paper cups. Put in stones or beans and find what makes it level. Or cut ribbon into parts and wholes.',
  squares: 'Build squares from beeswax blocks: 1, then 4, then 9. Add one L-shaped layer of a new color each time.',
  powers: 'Fold a sheet of paper in half, again and again. Count the layers each time: 2, 4, 8… that is 2¹, 2², 2³. How many folds before it won’t fold any more?',
  negnums: 'Draw a chalk number line with 0 in the middle and stand on 0 facing the positive side. Every minus sign means turn around. For 3 × (−2): turn around once and take 3 jumps of 2. You land on −6. For (−3) × (−2): turn around twice, so you face forward again, and take 3 jumps of 2. You land on 6!',
  negatives: 'Draw a chalk number line on the sidewalk with 0 in the middle. Hop forward and back, past zero.',
  multiply: 'Set out equal groups of acorns on plates: 3 plates of 4. Count them all, then say it as 3 × 4. Swap to 4 plates of 3: same number?',
  divide: 'Deal out a bowl of chestnuts to everyone at the table like cards: one for you, one for me. Does it come out even? What is left over?',
  fractions: 'Cut an apple, a pie or a folded paper into halves, fourths and eighths. Which is bigger, one fourth or one eighth? Share 12 acorns: what is one third of them?',
  factors: 'Take 12 beeswax blocks and find every rectangle you can make: 1 by 12, 2 by 6, 3 by 4. Try 13. Why only one way? That makes 13 prime.',
  round: 'At the shop, guess the total before the cashier says it: round each price to the nearest dollar and add them in your head.',
  area: 'Cover a placemat with playing cards or coasters: how many cover it? Then lay string around the edge and measure the string. One is area, one is perimeter.',
  chance: 'Put 5 red and 2 blue beads in a sock. Guess which color you will pull, then try 10 times and tally. Count outfits: 3 shirts and 2 pairs of pants make how many?',
  roman: 'Look for Roman numerals on clock faces, old buildings, book chapters and film credits. Build them with sticks: I, V, X.',
};

const GEN = { add: genAdd, sub: genSub, place: genPlace, patterns: genPatterns, arrays: genArrays, money: genMoney, time: genTime, measure: genMeasure, graphs: genGraphs, shapes: genShapes, words: genWords, times: genTimes, missing: genMissing, missimp: genSimplify, squares: genSquares, negatives: genNegatives, negnums: genNegNums, multiply: genMultiply, divide: genDivide, fractions: genFractions, factors: genFactors, round: genRounding, area: genArea, chance: genChance, roman: genRoman, thinking: genThinking, logic: genLogic, bonds: genBonds, order: genOrder, powers: genPowers };

function buildChoices(ans, distract, neg) {
  const seen = new Set([String(ans)]), out = [{ v: ans, ok: true }];
  const [first, ...rest] = distract;
  for (const [v, tag] of [first, ...shuffle(rest)]) {
    if (out.length >= 4) break;
    if ((v < 0 && !neg) || !Number.isInteger(v) || seen.has(String(v))) continue;
    seen.add(String(v)); out.push({ v, tag });
  }
  for (let k = 2; out.length < 4; k++) for (const v of [ans + k, ans - k]) {
    if (out.length < 4 && (v >= 0 || neg) && !seen.has(String(v))) { seen.add(String(v)); out.push({ v, tag: 'counting slip' }); }
  }
  return shuffle(out);
}
// the level from which each topic answers on the number pad (missing = never; money keeps choices because of the decimal point)
const PAD_FROM = { add: 1, sub: 1, times: 1, multiply: 1, divide: 1, bonds: 1, missing: 1, negatives: 1, negnums: 4, words: 2, place: 3, patterns: 3, graphs: 3, measure: 3, area: 1, roman: 1, round: 2, chance: 2, fractions: 3, factors: 2, squares: 5, powers: 4, order: 6, time: 8 };
// kind: 'current' (his level), 'easier' (review a level below), 'stretch' (next level up), 'again' (spaced review of a miss)
function makeProblem(skill, level = state.levels[skill], seed = newSeed(), kind = 'current') {
  level = Math.max(1, Math.min(level, SKILLS[skill].levels.length));
  rng = seeded(seed);
  try {
    const p = GEN[skill](level);
    p.level = level; p.seed = seed; p.kind = kind;
    // a number pad instead of four choices: always for plain arithmetic, from a higher level for the rest.
    // Only problems whose answer is one number get it; "which of these…" questions keep their choices.
    if (p.pad == null && !p.choices && !p.interactive && level >= (PAD_FROM[skill] || 99)) p.pad = true;
    p.choices = p.choices ? shuffle(p.choices) : buildChoices(p.ans, p.distract, p.neg);
    if (p.sayChoices) p.speak = `${p.speak || ''} ${p.choices.map((c, i) => `Choice ${i + 1}: ${spoken(c.say || c.v)}.`).join(' ')}`.trim();
    else if (p.choices.every(c => c.say || (typeof c.v === 'string' && !/\d/.test(c.v)))) p.speak = `${p.speak || ''} ${listOr(p.choices.map(c => c.say || c.v))}?`.trim();
    p.tries = 0; p.wrong = []; p.done = false; p.revealed = false;
    p.key = (p.q || '') + (p.story || '') + (p.visual || '') + p.ans;
    return p;
  } finally { rng = Math.random; }
}

/* ---------- session ---------- */
let screen = 'home', sess = null, lastChanges = [], confirmReset = false, confirmWipe = false, wiped = false, confirmTopic = null, castSaved = false;
/* Each round mixes four kinds of problems:
   - spaced review of missed concepts, due today (up to 30% of the round)
   - the current level (most problems)
   - an easier level now and then (about 1 in 7), to keep old skills fresh
   - a stretch problem from the next level (about 1 in 9) once the child is doing well */
const REVIEW_DAYS = [1, 3, 7, 14, 30];
const DAY = 864e5;
const startOfDay = () => new Date().setHours(0, 0, 0, 0);
const UNLOCK_ORDER = ['add', 'sub', 'place', 'arrays', 'multiply', 'times', 'divide', 'words', 'money', 'time', 'patterns', 'measure', 'graphs', 'shapes', 'fractions', 'round', 'area', 'order', 'missing', 'missimp', 'thinking', 'logic', 'bonds', 'factors', 'squares', 'powers', 'negnums', 'chance', 'roman', 'negatives'];
function readyToStretch(k) {
  const r = (state.rec[k] || []).slice(-6);
  return r.length >= 4 && r.filter(Boolean).length / r.length >= 0.75;
}
function dueCards() {
  const now = Date.now();
  return state.cards.filter(c => c.due <= now && SKILLS[c.skill]).sort((a, b) => a.due - b.due);
}
// only: a list of topics for a catch-up round (from "Suggested next"); the usual topic picks are left alone
// solo: one topic only (the ▶ on a topic card): no weak spots, no other topics' reviews
function buildSession(only, solo) {
  let on = only || ORDER.filter(k => state.on[k]);
  const weakOn = solo ? false : only ? weakList().some(w => only.includes(w.skill)) : state.on.weak && weakList().length > 0;
  if (!on.length && !weakOn) on = ['times'];
  const n = state.perSession, plan = [];
  for (const c of dueCards().filter(c => !only || only.includes(c.skill)).slice(0, Math.ceil(n * 0.3))) plan.push({ skill: c.skill, level: c.level, seed: c.box === 0 ? c.seed : newSeed(), kind: 'again', card: c.id });
  let rotation = shuffle(only ? on : on.filter(k => !state.mastered[k] || Math.random() < 0.5));
  if (!rotation.length) rotation = shuffle(on);
  if (!only && on.includes(goalSkill()) && on.length > 1 && !goalMet()) rotation.push(goalSkill());
  // Weak spots on: about half of a mixed round, or the whole round if it's the only thing on
  if (weakOn && only) rotation = shuffle([...rotation, ...Array(Math.min(weakList().filter(w => only.includes(w.skill)).length, rotation.length)).fill('__weak')]);
  else if (weakOn) rotation = on.length ? shuffle([...rotation, ...rotation.map(() => '__weak')]) : ['__weak'];
  let lastWeak = null;
  for (let i = 0; plan.length < n; i++) {
    const k = rotation[i % rotation.length];
    if (k === '__weak') { const w = pickWeak(lastWeak, only) || pickWeak(null, only); if (w) { plan.push({ skill: w.skill, level: w.level, kind: 'weak', weakKey: w.key, sub: w.sub }); lastWeak = w.key; } else if (!on.length) break; continue; }
    const L = state.levels[k], max = SKILLS[k].levels.length, roll = Math.random();
    if (roll < 0.15 && L > 1) plan.push({ skill: k, level: L - 1 - (L > 2 && Math.random() < 0.3 ? 1 : 0), kind: 'easier' });
    else if (roll > 0.89 && L < max && readyToStretch(k)) plan.push({ skill: k, level: L + 1, kind: 'stretch' });
    else plan.push({ skill: k, level: L, kind: 'current' });
  }
  const seen = new Set(), probs = [];
  for (const it of shuffle(plan)) {
    let p = makeProblem(it.skill, it.level, it.seed ?? newSeed(), it.kind);
    // a weak spot is a type of problem: keep trying until the new version is that same type
    for (let tries = 0; (seen.has(p.key) || (it.sub && p.sub !== it.sub)) && tries < 30; tries++) p = makeProblem(it.skill, it.level, newSeed(), it.kind);
    p.card = it.card; p.weakKey = it.weakKey;
    seen.add(p.key); probs.push(p);
  }
  return { probs, i: 0, results: [], cleared: 0 };
}
function startSession(only, solo) { sess = buildSession(only, solo); screen = 'play'; render(); autoSay(); }
function autoSay() {
  const p = sess.probs[sess.i];
  // listening problems speak even when read-aloud is off: hearing the number is the question
  if (p.mustSpeak) { say(p.speak); return; }
  if (state.voice === 'off') return;
  const line = p.story || p.ask || state.voice === 'all' ? (p.speak || spoken(p.q || '')) : '';
  if (line) say(line);
}
function gotIt(p) {
  p.done = true;
  p.praise = p.tries === 0 ? pick(['Yes!', 'Right!', 'You got it!', 'Exactly!']) : 'Yes, that one!';
  record(p, p.tries === 0);
}
function missed(p, tag, nudge) {
  p.tries++;
  const key = `${p.skill}|${tag || 'other'}`;
  state.slips[key] = (state.slips[key] || 0) + 1;
  if (p.tries >= (p.oneTry ? 1 : 2)) { p.done = true; p.revealed = true; record(p, false); }
  else { p.nudge = nudge; save(); }
}
function answer(idx) {
  const p = sess.probs[sess.i];
  if (p.done || p.wrong.includes(idx)) return;
  const c = p.choices[idx];
  if (c.ok) gotIt(p);
  else { p.wrong.push(idx); missed(p, c.tag, p.sub === 'near' && c.tag === 'read the next hour' ? 'Look again: has the short hand reached that number yet? Watch the hands wind up from the hour.' : 'Not quite. Have another look.'); }
  render(!c.ok && !p.done);
}
/* typing mode: numeric answers get a number pad instead of four choices */
// times tables always use the number pad (p.pad); other topics follow the grown-ups setting
const typeable = p => (state.answerMode === 'type' || p.pad) && typeof p.ans === 'number' && !(p.fmt === cents && p.ans >= 100);
const unitOf = p => p.fmt ? p.fmt(p.ans).replace(/^[−$\d,.]+/, '') : '';
function keyIn(k) {
  const p = sess.probs[sess.i];
  if (p.done || !typeable(p)) return;
  const e = p.entry || '';
  if (k === 'del') p.entry = e.slice(0, -1);
  else if (k === 'neg') p.entry = e.startsWith('−') ? e.slice(1) : '−' + e;
  else if (k === 'ok') return submitTyped();
  else if (e.replace('−', '').length < 7) p.entry = e + k;
  render();
}
function submitTyped() {
  const p = sess.probs[sess.i];
  const raw = (p.entry || '').replace('−', '-');
  if (!/\d/.test(raw)) return;
  const val = Number(raw);
  if (val === p.ans) { gotIt(p); render(); return; }
  p.lastWrong = p.entry; p.entry = '';
  const tag = (p.distract || []).find(d => d[0] === val)?.[1] || (p.choices.find(c => c.v === val)?.tag) || 'other';
  missed(p, tag, `Not ${p.lastWrong}. Have another look.`);
  render(!p.done);
}
function keypadHtml(p) {
  const shown = p.done ? (p.revealed ? (p.fmt ? p.fmt(p.ans) : p.ans) : (p.entry || '')) : (p.entry || '');
  const unit = unitOf(p);
  const keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9', p.neg ? 'neg' : '', '0', 'del'];
  const label = { neg: '−', del: '⌫' };
  return `<div class="typing">
    <div class="entry ${p.done ? (p.revealed ? 'shown' : 'ok') : ''}">${shown !== '' ? esc(shown) : '<span class="ph">?</span>'}${unit && !(p.done && p.revealed) ? `<small>${esc(unit)}</small>` : ''}</div>
    ${p.done ? '' : `<div class="keypad">${keys.map(k => k ? `<button class="key-btn" data-act="key" data-k="${k}" aria-label="${k === 'del' ? 'Delete' : k === 'neg' ? 'Minus sign' : k}">${label[k] || k}</button>` : '<span></span>').join('')}
    <button class="start check" data-act="key" data-k="ok">Check</button></div>`}
  </div>`;
}
/* Weak spots: every kind of problem missed (topic + level + type) becomes a weak spot. The Weak spots
   topic serves fresh versions of them (same type, new numbers and story). A weak spot clears after
   3 first-try rights in a row, and new misses add new ones, so the list keeps tracking what needs work. */
const WEAK_CLEAR = 3;
const weakKey = p => `${p.skill}|${p.level}|${p.sub || ''}`;
const weakList = () => Object.entries(state.weak || {}).map(([key, w]) => ({ key, ...w })).filter(w => SKILLS[w.skill]);
function noteWeak(p, first) {
  if (p.kind === 'stretch' || p.kind === 'drill') return;
  state.weak = state.weak || {};
  const key = p.weakKey || weakKey(p), w = state.weak[key];
  if (!first) { state.weak[key] = { skill: p.skill, level: p.level, sub: p.sub || '', misses: (w ? w.misses : 0) + 1, streak: 0, last: Date.now() }; return; }
  if (w) { w.streak++; w.last = Date.now(); if (w.streak >= WEAK_CLEAR) { delete state.weak[key]; if (sess) sess.weakCleared = (sess.weakCleared || 0) + 1; } }
}
function pickWeak(skip, only) {
  const list = weakList().filter(w => SKILLS[w.skill] && w.key !== skip && (!only || only.includes(w.skill)));
  if (!list.length) return null;
  // more misses and longer since practiced come first
  list.sort((a, b) => (b.misses - b.streak) - (a.misses - a.streak) || a.last - b.last);
  return pick(list.slice(0, 3));
}
function record(p, first) {
  sess.results.push(first);
  noteWeak(p, first);
  state.total++;
  state.done[p.skill] = (state.done[p.skill] || 0) + 1;
  if (p.kind === 'current') state.rec[p.skill] = [...(state.rec[p.skill] || []), first].slice(-10);
  if (p.kind === 'stretch') state.stretch[p.skill] = [...(state.stretch[p.skill] || []), first].slice(-5);
  if (p.kind === 'again') reviewCard(p.card, first);
  else if (!first && p.kind !== 'stretch' && p.kind !== 'drill') addCard(p);
  if (p.kind === 'drill' && !first) drillRepeat(p);
  save();
}
// A missed concept comes back tomorrow, then after 3, 7, 14 and 30 days while he keeps getting it right.
function addCard(p) {
  const due = startOfDay() + DAY * REVIEW_DAYS[0];
  const same = state.cards.find(c => c.skill === p.skill && c.level === p.level);
  if (same) { Object.assign(same, { box: 0, seed: p.seed, due, misses: same.misses + 1 }); return; }
  state.cards.push({ id: newSeed().toString(36), skill: p.skill, level: p.level, seed: p.seed, box: 0, due, misses: 1, added: Date.now() });
  if (state.cards.length > 60) state.cards.sort((a, b) => a.added - b.added).shift();
}
function reviewCard(id, first) {
  const c = state.cards.find(x => x.id === id);
  if (!c) return;
  if (!first) { Object.assign(c, { box: 0, due: startOfDay() + DAY, misses: c.misses + 1 }); return; }
  c.box++;
  if (c.box >= REVIEW_DAYS.length) { state.cards = state.cards.filter(x => x !== c); state.cleared = (state.cleared || 0) + 1; sess.cleared++; return; }
  c.due = startOfDay() + DAY * REVIEW_DAYS[c.box];
}
/* "I helped with this one": a grown-up's tick turns the problem into one to practice again, even if it was
   right on the first try. Applied when leaving the problem, so the box can be ticked or unticked until Next.
   It counts as a miss for review and weak spots, but is left out of leveling (neither up nor down). */
function settleHelp(p) {
  if (!p || !p.helped || !p.done || p.helpSettled) return;
  p.helpSettled = true;
  const first = p.tries === 0 && !p.revealed;
  state.helped = (state.helped || 0) + 1;
  if (!first) { save(); return; } // already counted as a miss
  if (p.kind === 'drill') { drillRepeat(p); save(); return; } // a helped fact gets the same quick repeats as a miss
  if (p.kind !== 'stretch') {
    const key = p.weakKey || weakKey(p), w = state.weak[key];
    state.weak[key] = { skill: p.skill, level: p.level, sub: p.sub || '', misses: (w ? w.misses : 0) + 1, streak: 0, last: Date.now() };
  }
  if (p.kind === 'again') {
    const c = state.cards.find(x => x.id === p.card);
    if (c) Object.assign(c, { box: 0, due: startOfDay() + DAY, misses: c.misses + 1 }); else addCard(p);
  } else if (p.kind !== 'stretch') addCard(p);
  // a helped right answer isn't his own, so it doesn't count toward leveling up
  const list = p.kind === 'current' ? state.rec[p.skill] : p.kind === 'stretch' ? state.stretch[p.skill] : null;
  if (list && list[list.length - 1] === true) list.pop();
  save();
}
function next() {
  settleHelp(sess.probs[sess.i]);
  if (sess.i < sess.probs.length - 1) { sess.i++; render(); autoSay(); return; }
  if (sess.drill) drillFinish();
  const used = [...new Set(sess.probs.map(p => p.skill))];
  lastChanges = adjustLevels(used);
  state.sessions.unshift({ d: new Date().toISOString(), score: sess.results.filter(Boolean).length, n: sess.results.length, skills: used });
  state.sessions = state.sessions.slice(0, 40);
  save();
  if (tr()) sess.photo = nextPhoto();
  screen = 'done'; render();
  if (tr() && state.voice !== 'off') { const s = sess.results.filter(Boolean).length; say(`${document.querySelector('h1')?.textContent || ''} ${document.querySelector('.cheer')?.textContent || ''} ${s} out of ${sess.results.length} on the first try.`, true); }
}
// Up: 5 in a row, 7 of the last 8, or 3 stretch problems in a row, all right on the first try.
// Down: 4 misses in the last 6. Finishing the top level masters the topic and turns on the next one.
function adjustLevels(used) {
  const changes = [];
  for (const k of used) {
    const r = state.rec[k] || [], st = state.stretch[k] || [], max = SKILLS[k].levels.length;
    const last8 = r.slice(-8), last6 = r.slice(-6), last5 = r.slice(-5);
    const up = (last8.length >= 8 && last8.filter(Boolean).length >= 7) || (last5.length === 5 && last5.every(Boolean)) || (st.length >= 3 && st.slice(-3).every(Boolean));
    if (up && state.levels[k] < max) { state.levels[k]++; state.rec[k] = []; state.stretch[k] = []; changes.push([k, 'up']); }
    else if (up && !state.mastered[k]) {
      state.mastered[k] = Date.now(); changes.push([k, 'mastered']);
      const nk = UNLOCK_ORDER.find(x => !state.on[x] && !state.mastered[x]);
      if (nk) { state.on[nk] = true; changes.push([nk, 'unlocked']); }
    }
    else if (last6.length >= 6 && last6.filter(Boolean).length <= 2 && state.levels[k] > 1) { state.levels[k]--; state.rec[k] = []; state.stretch[k] = []; changes.push([k, 'down']); }
  }
  for (const [k, dir] of changes) state.log.unshift({ d: new Date().toISOString(), k, dir, to: state.levels[k] });
  state.log = state.log.slice(0, 30);
  return changes;
}

/* ---------- rendering ---------- */
const KIND_LABEL = { weak: ' · <b class="tag again">Weak spot</b>', again: ' · <b class="tag again">Practice again</b>', easier: ' · <b class="tag easier">Review</b>', stretch: ' · <b class="tag stretch">★ Stretch</b>' };
const app = document.getElementById('app');
const speakerIcon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4z"/><path d="M16.5 8.5a5 5 0 0 1 0 7"/><path d="M19.5 5.5a9 9 0 0 1 0 13"/></svg>';
function tallySvg(filled) {
  const xs = [8, 16, 24, 32];
  const lines = xs.map((x, i) => `<line x1="${x}" y1="5" x2="${x}" y2="35" class="${i < filled ? '' : 'empty'}"/>`).join('');
  return `<svg viewBox="0 0 46 40" aria-hidden="true">${lines}<line x1="2" y1="31" x2="40" y2="9" class="slash ${filled >= 5 ? '' : 'empty'}"/></svg>`;
}
function starSvg(on) {
  return `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.8l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 16.8l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z" fill="${on ? 'var(--yellow)' : 'none'}" stroke="${on ? 'var(--yellow)' : 'var(--chalk-dim)'}" stroke-width="1.6" stroke-linejoin="round"/></svg>`;
}
function fmtDate(iso) { try { return new Date(iso).toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' }); } catch (e) { return ''; } }

function nameForm(label, button) {
  return `<form class="name-form" id="name-form">
    <label for="child-name">${label}</label>
    <div class="row-btns"><input id="child-name" class="pick name-input" maxlength="24" placeholder="First name" autocomplete="off" value="${esc(childName())}"><button class="ghost" type="submit">${button}</button></div>
  </form>`;
}

// One segment per level: finished levels are full, the current one fills toward the next level-up.
function levelPct(k) {
  if (state.mastered[k]) return 1;
  const r = state.rec[k] || [];
  let streak = 0;
  for (let i = r.length - 1; i >= 0 && r[i]; i--) streak++;
  const st = state.stretch[k] || [];
  let sStreak = 0;
  for (let i = st.length - 1; i >= 0 && st[i]; i--) sStreak++;
  return Math.min(0.95, Math.max(streak / 5, r.slice(-8).filter(Boolean).length / 7, sStreak / 3));
}
function levelBar(k) {
  const max = SKILLS[k].levels.length, L = state.levels[k], pct = levelPct(k);
  const segs = Array.from({ length: max }, (_, i) => {
    const fill = state.mastered[k] || i < L - 1 ? 1 : i === L - 1 ? pct : 0;
    return `<span class="seg-bar"><i style="width:${Math.round(fill * 100)}%"></i></span>`;
  }).join('');
  return `<span class="lvlbar ${state.mastered[k] ? 'done' : ''}" role="img" aria-label="Level ${L} of ${max}${state.mastered[k] ? ', mastered' : ''}">${segs}</span>`;
}

const SUB_NAMES = {
  add: 'adding stories', sub: 'taking-away stories', more: '"how many more" stories', need: '"how many are needed" stories', groups: 'groups stories',
  share: 'sharing stories', groupsPlus: 'two-step stories (groups)', addSub: 'two-step stories', read: 'reading the clock', set: 'setting the clock',
  long: 'measuring length', 'long-offset': 'rulers that don’t start at 0', tall: 'measuring height', around: 'measuring around', 'compare-long': 'comparing lengths', 'compare-tall': 'comparing heights', story: 'measuring stories',
  left: 'counting the leftovers', full: 'counting full groups', roundUp: 'stories that need one more', leftover: 'leftover stories',
  'frac-of': 'fraction-of stories', 'frac-left': 'what fraction is left', 'frac-compare': 'comparing fractions in stories',
  later: 'what time it will be', 'later-wind': 'winding the clock later', 'how-long': 'how long it took', days: 'days of the week', months: 'months of the year', festivals: 'months between festivals', weeks: 'weeks and days', calendar: 'reading a calendar',
  'plot-read': 'reading a line plot', 'plot-most': 'the most common length', 'plot-more': 'longer than', 'plot-total': 'how many in all', 'plot-range': 'longest minus shortest', 'plot-make': 'making a line plot',
  lcm: 'when they meet again', sensible: 'is it sensible?', 'money-est': 'money estimates', perim: 'perimeter stories', 'missing-area': 'missing side from area', 'missing-perim': 'missing side from perimeter',
};
function weakChip() {
  const n = weakList().length;
  return `<div class="group"><h3>Weak spots <small>Fresh versions of problems ${esc(childName() || 'your child')} has missed</small></h3>
    <div class="chips"><button class="chip weak-chip" data-act="chip" data-k="weak" aria-pressed="${!!state.on.weak && n > 0}" ${n ? '' : 'disabled'}><strong>Weak spots</strong><small>${n ? `${n} to work on` : 'None right now'}</small></button></div></div>`;
}
function renderWeak() {
  const list = weakList().sort((a, b) => (b.misses - b.streak) - (a.misses - a.streak));
  return `<section>
    <h2>Weak spots</h2>
    <p class="note">Every kind of problem missed becomes a weak spot. Turning on Weak spots on the home screen mixes in fresh versions: the same kind of problem with new numbers and a new story. A weak spot clears after ${WEAK_CLEAR} right in a row.</p>
    ${list.length ? `<ul class="list">${list.slice(0, 15).map(w => `<li><span>${SKILLS[w.skill].name} · ${esc(SKILLS[w.skill].levels[w.level - 1] || '')}${w.sub && SUB_NAMES[w.sub] ? ` · ${SUB_NAMES[w.sub]}` : ''}</span><span>missed ${w.misses}× · ${WEAK_CLEAR - w.streak} more right to clear</span></li>`).join('')}</ul>` : '<p class="note">No weak spots right now.</p>'}
  </section>`;
}

function playerMenu() {
  return `<label class="player-pick"><span class="sr">Player</span><select id="player" class="pick">
    <option value="main" ${inPractice() ? '' : 'selected'}>${esc(childName() || 'Main player')}</option>
    <option value="practice" ${inPractice() ? 'selected' : ''}>Practice (nothing saved)</option></select></label>`;
}
// The Story problems button gets a theme menu above it
function storyThemeMenu() {
  return `<label class="theme-pick"><span>Story theme</span><select id="story-theme" class="pick">${STORY_THEMES().map(([k, n]) => `<option value="${k}" ${k === (state.storyTheme || 'all') ? 'selected' : ''}>${esc(n)}</option>`).join('')}</select></label>`;
}

/* ---------- suggested next: practiced topics that are starting to slip ----------
   A topic counts once it has been practiced at all. It is suggested when reviews are due, it has
   weak spots, it has been tricky lately, or it hasn't come up for 5 days or more. */
function suggestions() {
  const now = Date.now(), last = {}, due = {}, weak = {};
  for (const x of state.sessions) for (const k of x.skills || []) if (SKILLS[k] && !last[k]) last[k] = new Date(x.d).getTime();
  dueCards().forEach(c => { due[c.skill] = (due[c.skill] || 0) + 1; });
  weakList().forEach(w => { weak[w.skill] = (weak[w.skill] || 0) + 1; });
  const out = [];
  for (const k of ORDER) {
    if (!(state.done[k] > 0)) continue;
    const days = last[k] ? Math.floor((now - last[k]) / DAY) : 30, r = (state.rec[k] || []).slice(-6), right = r.filter(Boolean).length;
    const tricky = r.length >= 4 && right / r.length < 0.6, why = [];
    if (due[k]) why.push(`${pl(due[k], 'review')} due`);
    if (weak[k]) why.push(pl(weak[k], 'weak spot'));
    if (tricky) why.push(`tricky lately (${right} of ${r.length} right)`);
    if (days >= 5) why.push(last[k] ? `last practiced ${days} days ago` : 'not practiced in a long while');
    if (why.length) out.push({ k, why: why.join(' · '), score: Math.min(days, 30) + 4 * (weak[k] || 0) + 3 * (due[k] || 0) + (tricky ? 10 : 0) });
  }
  return out.sort((a, b) => b.score - a.score).slice(0, 3);
}
/* ---------- what to do next: topics that need practice, and topics that need another one first ----------
   PREREQS: a topic builds on another topic reaching a level. While a topic is still near its start
   and that groundwork isn't there yet, its card says which topic to do first.
   practiceNext(): up to five topics that are ready and short on practice: the ones slipping
   (Suggested next) first, then the least-practiced, so they stand out on the home cards and goals. */
const PREREQS = {
  sub: [['add', 2]], multiply: [['add', 3]], times: [['multiply', 3]], divide: [['multiply', 6]],
  fractions: [['divide', 3]], factors: [['times', 3]], area: [['multiply', 4]], chance: [['multiply', 6]],
  order: [['multiply', 6]], missing: [['add', 2]], missimp: [['order', 5]], squares: [['multiply', 8]], powers: [['multiply', 8]],
  negatives: [['sub', 3]], negnums: [['sub', 3]], round: [['place', 3]], roman: [['place', 2]], words: [['add', 2]], bonds: [], place: [],
};
function prereqGap(k) {
  if (state.mastered[k] || state.levels[k] > 2) return null;  // already well under way: no nagging
  for (const [pre, lvl] of PREREQS[k] || []) if (SKILLS[pre] && !state.mastered[pre] && state.levels[pre] < lvl) return { pre, lvl };
  return null;
}
const prereqText = g => `Get ready first: ${SKILLS[g.pre].name.replace(/\u00AD/g, '')} to level ${g.lvl}`;
function practiceNext() {
  const out = new Map(), waiting = {}, plain = k => SKILLS[k].name.replace(/\u00AD/g, '');
  // groundwork first: a ready topic that other topics are waiting on
  for (const k of ORDER) { const g = prereqGap(k); if (g) (waiting[g.pre] = waiting[g.pre] || []).push(plain(k)); }
  for (const [pre, names] of Object.entries(waiting).sort((x, y) => y[1].length - x[1].length)) {
    if (!prereqGap(pre) && out.size < 3) out.set(pre, `gets ${names.length > 2 ? `${names.slice(0, 2).join(', ')} and more` : names.join(' and ')} ready`);
  }
  for (const x of suggestions()) if (out.size < 5 && !out.has(x.k) && !prereqGap(x.k)) out.set(x.k, x.why);
  const counts = ORDER.map(k => state.done[k] || 0).filter(n => n > 0).sort((a, b) => a - b), median = counts[Math.floor(counts.length / 2)] || 0;
  const low = ORDER.filter(k => !out.has(k) && !prereqGap(k) && !state.mastered[k] && (state.done[k] || 0) < median / 2)
    .sort((a, b) => (state.done[a] || 0) - (state.done[b] || 0));
  for (const k of low) { if (out.size >= 5) break; const n = state.done[k] || 0; out.set(k, n ? `only ${n} problem${n === 1 ? '' : 's'} so far` : 'not tried yet'); }
  return out;
}
function suggestBox() {
  const list = suggestions();
  if (!list.length) return state.sessions.length ? `<section class="suggest"><h2>Suggested next</h2><p class="note">Everything is fresh. Nothing is slipping right now.</p></section>` : '';
  return `<section class="suggest"><h2>Suggested next</h2>
    <ul class="suggest-list">${list.map(x => `<li><strong>${SKILLS[x.k].name}</strong><span>${esc(x.why)}</span></li>`).join('')}</ul>
    <button class="suggest-go" data-act="catchup" data-k="${list.map(x => x.k).join(',')}">Practice ${list.length > 1 ? 'these' : 'this'}: ${state.perSession} problems</button></section>`;
}
function renderHome() {
  const gk = goalSkill(), target = state.goal.target, done = Math.min(goalDone(), target);
  let tally = '';
  for (let g = 0; g < target / 5; g++) tally += tallySvg(Math.max(0, Math.min(5, done - g * 5)));
  const today = new Date().toDateString();
  const todayCount = state.sessions.filter(s => new Date(s.d).toDateString() === today).reduce((t, s) => t + s.n, 0);
  return `
  <header class="top"><h1>${esc(greet('Hello'))}</h1>
    <div class="top-right">${playerMenu()}<button class="link" data-act="parent">For grown-ups</button></div></header>
  ${inPractice() ? `<p class="practice-note">Practice mode: these rounds use ${esc(childName() || 'the main player')}'s levels, but nothing is saved.</p>` : ''}
  ${childName() ? '' : nameForm("Who's practicing?", 'Start')}
  ${suggestBox()}
  ${(() => { renderHome.next = practiceNext(); return ''; })()}
  <section>
    ${weakChip()}
    ${GROUPS.map(g => `<div class="group"><h3>${g.title}${g.note ? ` <small>${g.note}</small>` : ''}</h3>
    <div class="chips">${g.keys.map(k => { const chip = `<div class="chip-wrap${chipClass(k)}"><button class="solo-btn" data-act="solo" data-k="${k}" aria-label="Practice only ${SKILLS[k].name}" title="Practice only ${SKILLS[k].name}">▶</button><button class="chip" data-act="chip" data-k="${k}" aria-pressed="${!!state.on[k]}"><strong>${SKILLS[k].name}${KHAN2.has(k) ? ' <b class="k2" title="Khan Academy 2nd grade">2nd</b>' : ''}</strong><small>Level ${state.levels[k]} · ${esc(SKILLS[k].levels[state.levels[k] - 1])}</small>${levelBar(k)}${cardHint(k)}</button></div>`; return k === 'words' ? `<div class="chip-stack">${storyThemeMenu()}${chip}</div>` : k === 'times' ? `<div class="chip-stack tt-stack">${chip}${ttPicker()}</div>` : chip; }).join('')}${g.keys.includes('time') ? `<button class="chip free-chip" data-act="free-clock"><strong>Clock free play</strong><small>Wind a big clock and talk it over. No problems, no score.</small></button>` : ''}</div></div>`).join('')}
  </section>
  <button class="start" data-act="start">Start ${state.perSession} problems</button>
  <div class="row-btns round-size"><span>Problems in a batch</span><div class="seg">${ROUND_SIZES.map(n => `<button data-act="per" data-n="${n}" aria-pressed="${state.perSession === n}">${n}</button>`).join('')}</div></div>
  <button class="goals-btn" data-act="goals"><span class="gb-label">Goals &amp; progress</span><span class="gb-cur">${SKILLS[gk].name}: ${goalDone()} of ${target}${goalMet() ? ' ★' : ''}</span><span class="gl-bar"><i style="width:${Math.round(done / target * 100)}%"></i></span><span class="gb-more">See every topic side by side →</span></button>
  <p class="meta">${todayCount ? `${todayCount} problems so far today. ` : ''}${state.total} problems solved since the start.</p>`;
}

// the practice-next and get-ready notes on a topic card (and goals row)
function cardHint(k) {
  const g = prereqGap(k), why = (renderHome.next || new Map()).get(k);
  if (g) return `<span class="hint-pre">${esc(prereqText(g))}</span>`;
  if (why) return `<span class="hint-next">Practice next · ${esc(why)}</span>`;
  return '';
}
const chipClass = k => prereqGap(k) ? ' wait' : (renderHome.next || new Map()).has(k) ? ' next' : '';
/* ---------- goals & progress: every topic's goal tally and level side by side ---------- */
const goalCount = k => Math.max(0, (state.done[k] || 0) - (state.goalBase[k] || 0));
function renderGoals() {
  const target = state.goal.target, gk = goalSkill();
  renderHome.next = practiceNext();
  const row = k => {
    const n = goalCount(k), met = n >= target, L = state.levels[k], max = SKILLS[k].levels.length, lp = state.mastered[k] ? 1 : (L - 1 + levelPct(k)) / max;
    return `<button class="gl-row${chipClass(k)}${k === gk ? ' cur' : ''}${met ? ' met' : ''}${n === 0 ? ' none' : ''}" data-act="goal-set" data-k="${k}" aria-label="${SKILLS[k].name}: ${Math.min(n, target)} of ${target} done, level ${L} of ${max}">
      <span class="gl-name">${SKILLS[k].name}${k === gk ? ' <b class="gl-tag">Goal</b>' : ''}${cardHint(k)}</span>
      <span class="gl-bars"><span class="gl-bar"><i style="width:${Math.round(Math.min(1, n / target) * 100)}%"></i></span><span class="gl-lvl"><i style="width:${Math.round(lp * 100)}%"></i></span></span>
      <span class="gl-num">${met ? '★ ' : ''}${Math.min(n, target)}/${target}<small>${state.mastered[k] ? 'Mastered' : `Level ${L} of ${max}`}</small></span></button>`;
  };
  return `<header class="top"><h1>Goals &amp; progress</h1><div class="top-right"><button class="link" data-act="home">Home</button></div></header>
  <section class="goals">
    <p class="note">The thick bar is the goal: problems done toward ${target}. The thin bar is how far through the topic's levels ${esc(childName() || 'your child')} has climbed. Tap a topic to make it the goal on the home screen.</p>
    <div class="row-btns"><span>Goal size</span><div class="seg">${GOAL_SIZES.map(n => `<button data-act="goal-size" data-n="${n}" aria-pressed="${target === n}">${n}</button>`).join('')}</div></div>
    ${GROUPS.map(g => `<div class="gl-group"><h3>${g.title}</h3><div class="gl-list">${g.keys.map(row).join('')}</div></div>`).join('')}
  </section>
  <button class="link" data-act="home" style="align-self:flex-start">Back home</button>`;
}

function renderPlay() {
  const p = sess.probs[sess.i];
  const ticks = sess.probs.map((_, j) => `<span class="${j < sess.results.length ? (sess.results[j] ? 'done' : 'miss') : j === sess.i ? 'now' : ''}"></span>`).join('');
  let fb = '';
  if (p.done && !p.revealed) fb = `<span class="big good">${esc(p.praise)}</span><span class="how">${esc(p.explain)}</span>`;
  else if (p.revealed) fb = `<span class="big try">The answer is ${esc(p.ansLabel || (p.fmt ? p.fmt(p.ans) : p.ans))}.</span><span class="how">${esc(p.explain)}</span>`;
  else if (p.tries) fb = `<span class="big try">${esc(p.nudge)}</span>`;
  const correctIdx = p.choices.findIndex(c => c.ok);
  const choices = p.choices.map((c, j) => {
    const cls = p.wrong.includes(j) ? 'no' : (p.done && j === correctIdx ? 'ok' : '');
    return `<button class="choice ${cls}" data-act="pick" data-i="${j}" ${p.done || p.wrong.includes(j) ? 'disabled' : ''}><span class="key">${j + 1}</span>${c.html || esc(p.fmt ? p.fmt(c.v) : c.v)}</button>`;
  }).join('');
  const last = sess.i === sess.probs.length - 1;
  return `
  <div class="play-top">
    <div class="ticks" aria-label="Problem ${sess.i + 1} of ${sess.probs.length}">${ticks}</div>
    <span class="skill-label">${p.drillLabel || `${SKILLS[p.skill].name} · level ${p.level}${KIND_LABEL[p.kind] || ''}`}${p.world ? ` · ${esc(p.world)}` : ''}</span>
    ${canSpeak ? `<button class="say" data-act="say" aria-label="Read it out loud">${speakerIcon}</button>` : ''}
  </div>
  <label class="helped-box" title="For grown-ups: tick this if you helped. The problem will come back later as a weak spot.">
    <input type="checkbox" data-act="helped" ${p.helped ? 'checked' : ''}><span>I helped with this one</span></label>
  <div class="problem" id="problem">
    ${p.story ? `<p class="story">${esc(p.story)}</p>` : ''}
    ${p.q && p.interactive !== 'simplify' ? `<div class="q ${p.qClass || ''}">${p.skill === 'order' && !p.noFlip && p.q.includes('−') ? flipHtml(p) : p.q}</div>` : ''}
    ${p.visual || ''}
    ${p.ask ? `<div class="ask">${esc(p.ask)}</div>` : ''}
    ${p.demoFrom != null && (p.tries > 0 || p.done) ? '<button class="link" data-act="demo">Watch the hands wind up from the hour</button>' : ''}
  </div>
  ${p.interactive === 'simplify' ? simplifyHtml(p) : p.interactive === 'clock' ? setClockHtml(p) : p.interactive === 'gear' ? gearClockHtml(p) : typeable(p) ? keypadHtml(p) : `<div class="choices ${p.wordy ? 'wordy' : ''} ${p.pics ? 'pics' : ''}">${choices}</div>`}
  <div class="feedback">${fb}</div>
  ${p.done ? `<div class="next-row"><button class="start" data-act="next" id="next">${last ? 'See my stars' : 'Next'}</button></div>` : ''}
  <button class="link" data-act="home" style="align-self:flex-start">Stop and go home</button>`;
}

function handsOn() {
  const counts = {};
  sess.probs.forEach(p => { counts[p.skill] = (counts[p.skill] || 0) + 1; });
  const top = Object.keys(counts).sort((a, b) => counts[b] - counts[a]).filter(k => HANDS[k]).slice(0, 2);
  if (!top.length) return '';
  return `<section class="hands"><h2>Off the screen</h2><p class="note">Something to try with your hands today:</p><ul>${top.map(k => `<li><strong>${SKILLS[k].name}:</strong> ${esc(HANDS[k])}</li>`).join('')}</ul></section>`;
}

/* paper practice: a printable round with write-in boxes and an answer key */
function printRound() {
  const { probs } = buildSession();
  const writeIn = p => typeof p.ans === 'number' && !(p.fmt === cents && p.ans >= 100);
  const item = p => `<li class="pp">
      <div class="pp-body">${p.printStory ? `<p class="story">${esc(p.printStory)}</p>` : p.story ? `<p class="story">${esc(p.story)}</p>` : ''}${p.q ? `<div class="q">${p.q}</div>` : ''}${p.printVisual || p.visual || ''}${p.ask ? `<div class="ask">${esc(p.interactive ? p.ask.replace('Show', 'Draw the hands to show') : p.ask)}</div>` : ''}</div>
      ${p.interactive ? '' : writeIn(p) ? `<div class="pp-write"><span class="pp-box"></span>${esc(unitOf(p))}</div>` : `<div class="pp-circle">Circle one: ${p.choices.map(c => `<span>${c.html || esc(p.fmt ? p.fmt(c.v) : c.v)}</span>`).join('')}</div>`}
    </li>`;
  document.getElementById('print').innerHTML = `
    <header class="pp-head"><h1>${childName() ? esc(childName()) + "'s paper round" : 'Paper round'}</h1><span>${new Date().toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' })}</span></header>
    <ol class="pp-list">${probs.map(item).join('')}</ol>
    <section class="pp-key"><h2>Answer key</h2><ol>${probs.map(p => `<li><strong>${esc(p.fmt ? p.fmt(p.ans) : p.ans)}</strong> <span>${esc(p.explain || '')}</span></li>`).join('')}</ol></section>`;
  window.print();
}

function roundNews() {
  const mastered = lastChanges.filter(c => c[1] === 'mastered'), unlocked = lastChanges.filter(c => c[1] === 'unlocked');
  const again = sess.probs.filter(p => p.kind === 'again'), againRight = again.filter((p, i) => sess.results[sess.probs.indexOf(p)]).length;
  const stretch = sess.probs.filter(p => p.kind === 'stretch'), stretchRight = stretch.filter(p => sess.results[sess.probs.indexOf(p)]).length;
  const lines = [];
  if (unlocked.length) lines.push(...unlocked.map(([k]) => `<li class="big-news">New topic unlocked: <strong>${SKILLS[k].name}</strong>!</li>`));
  if (mastered.length) lines.push(...mastered.map(([k]) => `<li>${SKILLS[k].name}: top level mastered. It will still come back now and then.</li>`));
  if (sess.weakCleared) lines.push(`<li>Weak spots cleared: ${sess.weakCleared}. Great work!</li>`);
  if (stretch.length) lines.push(`<li>★ Stretch problems: ${stretchRight} of ${stretch.length} right.</li>`);
  if (again.length) lines.push(`<li>Practiced again from earlier days: ${againRight} of ${again.length} right${sess.cleared ? `, and ${sess.cleared} ${sess.cleared === 1 ? 'is' : 'are'} learned for good` : ''}.</li>`);
  return lines.length ? `<section><h2>This round</h2><ul class="ups">${lines.join('')}</ul></section>` : '';
}

/* End-of-round cheers by how the round went (90% / 70% / 40% / under).
   The Colonel's come from Theodore Roosevelt's life and his White House menagerie. */
const TR_CHEERS = [
  [['Bully', 'A splendid charge, like the Rough Riders up San Juan Hill!'],
   ['Dee-lighted', 'My badger Josiah would dig a hole of joy!'],
   ['Bully', "That's prize-winning work. I won the Nobel Peace Prize in 1906, you know!"],
   ['Capital', 'I read a book a day, and you just read these problems like a champion!'],
   ['Bully', 'My son Quentin once took Algonquin the pony up the White House elevator. This round deserves a parade like that!'],
   ['Splendid', 'Sharp as a cowboy on my Dakota ranch!'],
   ['Bully', "Grand as the Grand Canyon, which I protected! Leave it as it is: you can't improve on it!"],
   ['Splendid', 'I saved 51 bird reserves for pelicans, egrets and herons. You just earned a whole flock of gold stars!'],
   ['Bully', 'The teddy bear is named after me! A toy maker called it "Teddy\'s bear" in 1902. That round deserves a big bear hug!'],
   ['Splendid', 'I was the first president to dive under the sea in a submarine. You dove deep into these problems!'],
   ['Bully', 'In 1910 I was the first president to fly in an airplane. Your math is flying high too!'],
   ['Capital', 'I was the first president to ride in an automobile in public. You zoomed through this round!'],
   ['Bully', 'I was the youngest president ever, just 42 years old. Young minds can do great things, like you just did!'],
   ['Splendid', 'I once rode nearly 100 miles on horseback in a single day to show it could be done. What a ride this round was!'],
   ['Dee-lighted', 'My face is carved into Mount Rushmore, sixty feet tall. That was a mountain-sized round!'],
   ['Bully', 'I sent sixteen white battleships, the Great White Fleet, all the way around the world. You sailed right through!'],
   ['Superb', 'I climbed the Matterhorn, a giant mountain in Switzerland, when I was 22. You just climbed to the top!'],
   ['Bully', 'The Rough Riders had a mountain lion named Josephine and an eagle named Teddy as mascots. They would roar and screech for you!'],
   ['Splendid', 'When I visited Panama, I climbed into the seat of a giant steam shovel. You dug right into these problems!'],
   ['Capital', 'When I was nine, I started my own natural history museum in my bedroom. You are a true scientist of numbers!'],
   ['Dee-lighted', 'I protected Mesa Verde, where people long ago built whole villages into the cliffs. You built this round just as cleverly!'],
   ['Bully', 'The big Roosevelt elk of the Pacific forests is named after me. You stood as proud as an elk this round!'],
   ['Splendid', 'In 1912 I said I felt "as strong as a bull moose." That round was bull-moose strong!'],
   ['Bully', 'I was the first president to visit another country while in office. I went to see the Panama Canal being dug. You have traveled far in math!']],
  [['Dee-lighted', 'Fine work! My macaw, Eli Yale, would squawk hooray!'],
   ['Bully', 'My guinea pigs, Admiral Dewey and Fighting Bob Evans, are cheering!'],
   ['Fine work', "Steady and strong, like digging the Panama Canal one shovel at a time."],
   ['Hooray', 'Slippers, my cat with six toes on each paw, gives you a six-toed salute!'],
   ['Well done', 'Like camping under the giant trees at Yosemite with John Muir: a grand adventure!'],
   ['Fine work', 'I made Devils Tower the very first national monument. Your math is standing just as tall!'],
   ['Hooray', 'I protected 150 national forests. Your math is growing like a mighty forest!'],
   ['Hooray', 'My kitten Tom Quartz once chased the Speaker of the House down the White House stairs. You chased down these answers!'],
   ['Fine work', 'My family kept a one-legged rooster, a hyena named Bill and a pig named Maude. A grand menagerie, and a grand round!'],
   ['Well done', 'My son Quentin and his White House Gang shot spitballs at a painting of President Andrew Jackson. You hit the mark much better!'],
   ['Bully', 'I gave the White House its name. Before me, people called it the Executive Mansion! Good work deserves a good name.'],
   ['Fine work', 'I read books in English, French and German. You are reading numbers more and more easily!'],
   ['Hooray', 'In the Dakota Badlands I was a cowboy and a deputy sheriff. You rounded up these problems like a real cowpoke!'],
   ['Well done', 'I played tennis with friends so often that people called them the "Tennis Cabinet." That was a strong volley of answers!'],
   ['Fine work', 'I loved point-to-point hikes: over, under or through, but never around. You went straight through!'],
   ['Hooray', 'I protected the Petrified Forest, where ancient trees turned to stone. Your skills are getting rock-solid!'],
   ['Well done', 'I helped bring back the American bison with a new herd in Oklahoma. Your math is charging ahead like a buffalo!'],
   ['Fine work', 'My son said my coffee cup was so big it was more like a bathtub! You have earned a big cup of cocoa.'],
   ['Hooray', 'I could tell many birds apart just by their songs. Your answers sang this round!'],
   ['Bully', 'I saved Muir Woods, a forest of giant redwoods near San Francisco. Your math is growing tall like a redwood!']],
  [['A good, strenuous effort', 'My children once sneaked Algonquin the pony into the White House elevator. With practice, surprising things are possible!'],
   ['Keep at it', 'Mapping the River of Doubt in Brazil was hard, and we did it step by step.'],
   ['Onward', 'Saving forests and parks took years of work. Good things take practice!'],
   ['Good effort', 'Jonathan Edwards, my black bear, would growl: keep trying!'],
   ['Keep growing', 'A forest grows one tree at a time. I protected 230 million acres of wild land, one piece at a time!'],
   ['Keep going', 'When I got my first glasses at 13, I was amazed how much I had been missing. Look closely, and you will see more each time!'],
   ['Good effort', 'I wrote more than 35 books, one page at a time. You are writing your math story one problem at a time!'],
   ['Onward', 'I boxed and wrestled to grow strong. Your brain grows stronger with every round!'],
   ['Keep at it', 'When I first went out West, the cowboys teased me for my glasses. I kept working until I was one of them!'],
   ['Good effort', 'I practiced jiu-jitsu in the White House and got thrown onto the mat plenty of times. Getting back up is the whole trick!'],
   ['Onward', 'Building the Panama Canal took ten years. Great things take time, and so does great math!'],
   ['Keep growing', 'Crater Lake, which I made a national park, filled up with rain and snow over hundreds of years. Practice adds up the same way!'],
   ['Good effort', 'Even I had to study hard at Harvard. Practice makes progress!'],
   ['Keep at it', 'I learned to ride the half-wild horses on my ranch by falling off and climbing back on. Climb back on!'],
   ['Onward', 'When thieves took my boat on the Little Missouri River, I built a new one and chased them for days until I caught them. Never give up!'],
   ['Keep growing', 'I watched birds all my life and kept lists of every kind I saw. Keep collecting what you learn, and your list will grow fast!']],
  [['Steady on', "Every Rough Rider has hard days. Let's charge again!"],
   ['Chin up', 'When I was a boy, asthma made it hard to breathe. I practiced every day and grew strong. So can you!'],
   ['Courage', 'On the River of Doubt we lost our canoes in the rapids, but we kept going. Try again!'],
   ['Steady on', 'Even Pete, my bull terrier, had bad days. He once chased an ambassador! Tomorrow is a fresh start.'],
   ['Never mind', "My daughter Alice's snake, Emily Spinach, didn't learn to slither in a day. Keep practicing!"],
   ['Steady on', 'Pelican Island was a tiny bird reserve, but it was the first, and it grew into 51! Small starts lead to big things.'],
   ['Chin up', 'People said a boy with weak lungs and poor eyes could never be a cowboy. I proved them wrong. You can do it too!'],
   ['Steady on', 'I lost the election of 1912, but I kept working for the things I believed in. One round is never the end!'],
   ['Courage', 'In the Amazon jungle I got very sick, and my son Kermit helped me keep going. Ask for help, and keep going!'],
   ['Steady on', 'Mapping the River of Doubt was so hard that Brazil named the river after me: the Rio Roosevelt. Hard things are worth it!'],
   ['Never mind', 'Our rooster had only one leg, and he still got around just fine. Keep hopping along!'],
   ['Chin up', 'Even the Great White Fleet sailed through stormy seas. Ships sail on, and so will you!'],
   ['Steady on', 'I lost my first race to be mayor of New York. Years later I became president! Keep going.'],
   ['Courage', 'I always said the person who counts is the one in the arena, trying hard, even if they stumble. You are in the arena!'],
   ['Chin up', 'A boxing match left me with one weak eye, and I still read a book a day. Keep going!'],
   ['Never mind', 'My badger Josiah sometimes nipped people on the ankles. Nobody gets everything right the first time!']],
];
const PLAIN_CHEERS = [
  [['Wonderful work', ''], ['Brilliant', ''], ['Superb', '']],
  [['Strong work', ''], ['Nice going', '']],
  [['Good practice', ''], ['Good effort', 'Every round makes you stronger.']],
  [['Keep going', 'Tricky ones help you grow.'], ['Good try', 'Hard problems are how we learn.']],
];
// Each tier deals its cheers out of a shuffled deck saved with progress, so every one is seen
// before any repeats. A new deck never starts with the cheer that ended the last one.
function pickCheer(tier) {
  const pool = (tr() ? TR_CHEERS : PLAIN_CHEERS)[tier], key = `${tr() ? 'tr' : 'plain'}${tier}`;
  state.cheerDeck = state.cheerDeck || {};
  const deck = state.cheerDeck[key] || { left: [], last: -1 };
  deck.left = deck.left.filter(i => i < pool.length);
  if (!deck.left.length) {
    deck.left = shuffle(pool.map((_, i) => i));
    if (deck.left.length > 1 && deck.left[0] === deck.last) deck.left.push(deck.left.shift());
  }
  const i = deck.left.shift();
  deck.last = i; state.cheerDeck[key] = deck; save();
  return { tier, head: pool[i][0], line: pool[i][1] };
}

function renderDone() {
  const score = sess.results.filter(Boolean).length, n = sess.results.length;
  // Cheer by share right on the first try, so short rounds are judged fairly
  const pct = n ? score / n : 0, tier = pct >= 0.9 ? 0 : pct >= 0.7 ? 1 : pct >= 0.4 ? 2 : 3;
  if (!sess.cheer || sess.cheer.tier !== tier) sess.cheer = pickCheer(tier);
  const head = greet(sess.cheer.head), line = sess.cheer.line;
  const ups = lastChanges.filter(c => c[1] === 'up');
  const ph = sess.photo;
  return `
  <div class="done-head">
    ${ph ? `<figure class="tr-photo"><img src="${ph.src}" alt="${esc(ph.alt)}"><figcaption>${['Col. Roosevelt is dee-lighted!', 'Col. Roosevelt is dee-lighted!', 'Col. Roosevelt says: keep charging!', 'Col. Roosevelt believes in you!'][tier]}</figcaption></figure>` : ''}
    <div class="done-text">
      <h1>${esc(head)}</h1>
      ${line ? `<p class="cheer">${esc(line)}</p>` : ''}
      <p class="meta">${score} of ${n} right on the first try.${inPractice() ? ' <b class="tag easier">Practice round: not saved</b>' : ''}</p>
      <div class="stars">${sess.results.map(starSvg).join('')}</div>
    </div>
  </div>
  ${roundNews()}
  ${sess.drill ? drillDoneHtml() : ''}
  ${ups.length ? `<section><h2>Moving up</h2><ul class="ups">${ups.map(([k]) => `<li>${SKILLS[k].name}: now level ${state.levels[k]}, ${esc(SKILLS[k].levels[state.levels[k] - 1])}</li>`).join('')}</ul></section>` : ''}
  ${handsOn()}
  <div class="row-btns"><button class="start" data-act="start">Another ${state.perSession}</button><button class="ghost" data-act="home">Home</button></div>`;
}

function renderParent() {
  const slips = Object.entries(state.slips).filter(([k]) => !k.endsWith('|counting slip')).sort((a, b) => b[1] - a[1]).slice(0, 6);
  const lv = ORDER.map(k => {
    const L = state.levels[k], max = SKILLS[k].levels.length, r = state.rec[k] || [];
    return `<div class="lvl"><div><strong>${SKILLS[k].name}</strong><small>${state.mastered[k] ? '<b class="tag stretch">Mastered</b> ' : ''}${esc(SKILLS[k].levels[L - 1])}${r.length ? ` · ${r.filter(Boolean).length} of last ${r.length} right first try` : ''}</small>
      ${confirmTopic === k ? `<span class="row-btns topic-reset"><button class="link danger-text" data-act="topic-reset-yes" data-k="${k}">Yes, reset ${SKILLS[k].name}</button><button class="link" data-act="topic-reset-no">Cancel</button></span>` : `<button class="link small-link" data-act="topic-reset" data-k="${k}">Reset</button>`}</div>
      <div class="stepper"><button data-act="lvl" data-k="${k}" data-d="-1" aria-label="Lower ${SKILLS[k].name} level" ${L <= 1 ? 'disabled' : ''}>−</button><span>${L}/${max}</span><button data-act="lvl" data-k="${k}" data-d="1" aria-label="Raise ${SKILLS[k].name} level" ${L >= max ? 'disabled' : ''}>+</button></div></div>`;
  }).join('');
  return `
  <header class="top"><h1>For grown-ups</h1><button class="ghost" data-act="home">${childName() ? `Back to ${esc(childName())}` : 'Back'}</button></header>
  <section>
    <h2>Levels</h2>
    <p class="note">A topic moves up after 5 in a row, 7 of the last 8, or 3 ★ stretch problems in a row, all right on the first try. It moves back down after 4 misses in 6. Finishing the top level masters a topic and turns on the next one. You can nudge levels yourself here.</p>
    <div class="levels">${lv}</div>
  </section>
  <section>
    <h2>Settings</h2>
    ${nameForm("Child's name", 'Save')}
    <div class="row-btns"><span>Answers</span><div class="seg"><button data-act="mode" data-v="choose" aria-pressed="${state.answerMode !== 'type'}">Pick from four</button><button data-act="mode" data-v="type" aria-pressed="${state.answerMode === 'type'}">Type the number</button></div></div>
    <p class="note">Typing tests real recall and gives practice writing numerals. Problems whose answer is a word, a time or a sign still show choices.</p>
    <div class="row-btns"><span>Problems per round</span><div class="seg">${ROUND_SIZES.map(n => `<button data-act="per" data-n="${n}" aria-pressed="${state.perSession === n}">${n}</button>`).join('')}</div></div>
    <div class="row-btns"><span>End-of-round cheer</span><div class="seg"><button data-act="narr" data-v="tr" aria-pressed="${tr()}">Colonel Roosevelt</button><button data-act="narr" data-v="plain" aria-pressed="${!tr()}">Plain</button></div></div>
    ${canSpeak ? `<div class="row-btns"><label for="voice">Voice</label>
      <select id="voice" class="pick">${['', ...voices.map(v => v.name)].map(nm => `<option value="${esc(nm)}" ${nm === savedVoiceName() ? 'selected' : ''}>${nm ? esc(nm) : `Automatic${chosenVoice() ? ` (${esc(chosenVoice().name)})` : ''}`}</option>`).join('')}</select>
      <button class="ghost" data-act="try-voice">Try it</button></div>
    <p class="note">Voices come from this device. On an iPad or Mac, much better ones are free under Settings → Accessibility → Spoken Content → System Voice → Manage Voices. Look for “Enhanced” or “Premium” English voices (Daniel or Arthur suit the Colonel), then pick one here. The choice is remembered on each device.</p>` : ''}
    <div class="row-btns"><span>Read aloud</span><div class="seg">${[['all', 'Every problem'], ['stories', 'Stories only'], ['off', 'Off']].map(([v, t]) => `<button data-act="read" data-v="${v}" aria-pressed="${state.voice === v}">${t}</button>`).join('')}</div></div>
    <p class="note">${state.voice === 'off' ? 'Nothing is read out on its own. The speaker button still reads a problem when tapped.' : state.voice === 'stories' ? 'Story problems and instructions are read out. Plain number problems stay quiet.' : 'Every problem is read out when it appears.'}</p>
  </section>
  ${renderWeak()}
  ${renderStories()}
  ${renderReview()}
  <section>
    <h2>Paper practice</h2>
    <p class="note">Print ${state.perSession} problems from the topics turned on at home, with boxes for writing the answers and an answer key on the last page.</p>
    <div class="row-btns"><button class="ghost" data-act="print">Print a paper round</button></div>
  </section>
  <section>
    <h2>Common slips</h2>
    ${slips.length ? `<ul class="list">${slips.map(([k, n]) => { const [s, t] = k.split('|'); return `<li><span>${SKILLS[s] ? SKILLS[s].name : s}: ${esc(t)}</span><span>${n}×</span></li>`; }).join('')}</ul>` : '<p class="note">Wrong answers are sorted by the kind of mistake (forgot to carry, added instead of multiplied). They will show up here.</p>'}
  </section>
  <section>
    <h2>Recent rounds</h2>
    ${state.sessions.length ? `<ul class="list">${state.sessions.slice(0, 8).map(s => `<li><span>${fmtDate(s.d)} · ${s.skills.map(k => SKILLS[k] ? SKILLS[k].name : k).join(', ')}</span><span>${s.score}/${s.n}</span></li>`).join('')}</ul>` : '<p class="note">No rounds yet.</p>'}
    ${state.log.length ? `<p class="note">Level changes: ${state.log.slice(0, 5).map(l => `${SKILLS[l.k].name} ${{ up: '↑', down: '↓', mastered: '✓', unlocked: 'unlocked' }[l.dir] || ''}${l.dir === 'up' || l.dir === 'down' ? ' ' + l.to : ''} (${fmtDate(l.d)})`).join(' · ')}</p>` : ''}
  </section>
  <section>
    <h2>Goal</h2>
    <p class="note">Pick the goal topic on the home screen. It comes up more often in rounds until the goal is met.</p>
    <div class="row-btns"><span>Goal size</span><div class="seg">${GOAL_SIZES.map(n => `<button data-act="goal-size" data-n="${n}" aria-pressed="${state.goal.target === n}">${n}</button>`).join('')}</div></div>
    <div class="row-btns">
      <span>${SKILLS[goalSkill()].name}: ${goalDone()} of ${state.goal.target} done</span>
      ${confirmReset ? `<button class="ghost danger" data-act="reset-yes">Yes, start a new ${state.goal.target}</button><button class="link" data-act="reset-no">Cancel</button>` : `<button class="ghost" data-act="reset">Start a new ${state.goal.target}</button>`}
    </div>
  </section>
  <section>
    <h2>Start over</h2>
    <p class="note">Clears levels, scores, the review list, goals and recent rounds, and resets which topics are on. Keeps the name, settings and sync. ${syncAvailable && sync.code ? 'Synced devices will start over too.' : ''}</p>
    <div class="row-btns">
      ${confirmWipe ? `<button class="ghost danger" data-act="wipe-yes">Yes, erase all progress</button><button class="link" data-act="wipe-no">Cancel</button>` : `<button class="ghost danger" data-act="wipe">Reset all progress</button>`}
    </div>
    ${wiped ? '<p class="note">Progress cleared. Everything starts fresh.</p>' : ''}
  </section>
  ${renderSync()}`;
}

// Clears one topic's progress; other topics and the round history stay as they are.
function resetTopic(k) {
  state.levels[k] = defaultState().levels[k];
  delete state.rec[k]; delete state.stretch[k]; delete state.mastered[k];
  state.done[k] = 0; state.goalBase[k] = 0;
  state.cards = state.cards.filter(c => c.skill !== k);
  for (const key of Object.keys(state.slips)) if (key.startsWith(k + '|')) delete state.slips[key];
  for (const key of Object.keys(state.weak || {})) if (key.startsWith(k + '|')) delete state.weak[key];
}

function renderStories() {
  const season = currentSeason();
  return `<section>
    <h2>Story worlds</h2>
    <p class="note">Story problems come from the worlds turned on here, plus the season's festival when seasonal stories are on.</p>
    <div class="chips">${Object.keys(WORLDS).map(k => `<button class="chip" data-act="world" data-k="${k}" aria-pressed="${!!state.worlds[k]}"><strong>${esc(WORLDS[k].name())}</strong></button>`).join('')}</div>
    <div class="row-btns"><span>Seasonal stories</span><div class="seg"><button data-act="seasonal" data-v="1" aria-pressed="${state.seasonal}">On</button><button data-act="seasonal" data-v="0" aria-pressed="${!state.seasonal}">Off</button></div><span class="note">This month: ${esc(season.name)}</span></div>
    <form class="name-form" id="cast-form">
      <label for="cast-friends">${esc(WORLDS.hunter.name())}: friends</label>
      <input id="cast-friends" class="pick cast-input" maxlength="300" value="${esc(state.cast.friends)}" placeholder="Fu Dog, Cool Dracula" autocomplete="off">
      <label for="cast-villains">Villains</label>
      <input id="cast-villains" class="pick cast-input" maxlength="300" value="${esc(state.cast.villains)}" placeholder="the Death Raccoon" autocomplete="off">
      <label for="cast-others">Good, bad or both</label>
      <input id="cast-others" class="pick cast-input" maxlength="300" value="${esc(state.cast.others)}" placeholder="the Tailypo" autocomplete="off">
      <div class="row-btns"><button class="ghost" type="submit">Save characters</button>${castSaved ? '<span class="note">Saved.</span>' : ''}</div>
      <p class="note">Separate names with commas. Write "the" in front of a name if the story should say "the Death Raccoon." Some characters have their own stories (the gremlins, Anansi, Kappa, Asclepius, the Tommyknocker, the Huspalim, the Cave Witch, Black Bigfoot, the Church Vampires and the Tailypos); those appear while the name is in a list.</p>
    </form>
  </section>`;
}

function renderReview() {
  const cards = state.cards.slice().sort((a, b) => a.due - b.due);
  const when = d => { const days = Math.round((d - startOfDay()) / DAY); return days <= 0 ? 'today' : days === 1 ? 'tomorrow' : `in ${days} days`; };
  return `<section>
    <h2>Coming back for review</h2>
    <p class="note">Anything missed comes back tomorrow, then after 3, 7, 14 and 30 days while it keeps getting answered right. The first time it's the same problem, after that new numbers. ${state.cleared ? `${state.cleared} learned for good so far.` : ''}</p>
    ${cards.length ? `<ul class="list">${cards.slice(0, 12).map(c => `<li><span>${SKILLS[c.skill] ? SKILLS[c.skill].name : c.skill} · ${esc(SKILLS[c.skill]?.levels[c.level - 1] || '')}</span><span>${when(c.due)} · step ${c.box + 1} of ${REVIEW_DAYS.length}</span></li>`).join('')}</ul>${cards.length > 12 ? `<p class="note">and ${cards.length - 12} more</p>` : ''}` : '<p class="note">Nothing to review yet.</p>'}
  </section>`;
}

function renderSync() {
  if (!syncAvailable) return '<p class="note">Progress is saved on this device.</p>';
  if (!sync.code) return `
  <section>
    <h2>Sync between devices</h2>
    <p class="note">Progress is saved on this device. Turn on sync to share it with another iPad, phone or laptop. You get a private code to type in on the other device.</p>
    <div class="row-btns"><button class="ghost" data-act="sync-new">Turn on sync</button></div>
    <div class="row-btns">
      <label for="join-code">Already have a code?</label>
      <input id="join-code" class="pick code-input" placeholder="ABCD-EFGH-JKMN" autocomplete="off" autocapitalize="characters" spellcheck="false">
      <button class="ghost" data-act="sync-join">Join</button>
    </div>
    ${sync.error === 'bad-code' ? '<p class="note danger-text">That code should be 12 letters and numbers, like ABCD-EFGH-JKMN.</p>' : ''}
  </section>`;
  const when = sync.lastAt ? new Date(sync.lastAt).toLocaleTimeString(undefined, { hour: 'numeric', minute: '2-digit' }) : '';
  const status = sync.status === 'ok' ? `Synced${when ? ' at ' + when : ''}.`
    : sync.status === 'syncing' ? 'Syncing…'
    : sync.error === 'offline' ? 'Offline. Progress is safe on this device and will sync when you are back online.'
    : `Could not sync (${esc(sync.error)}). Progress is safe on this device.`;
  return `
  <section>
    <h2>Sync between devices</h2>
    <p class="note">Type this code into the grown-ups page on another device to share progress. Keep it private.</p>
    <div class="row-btns"><strong class="sync-code" id="sync-code">${esc(sync.code)}</strong><button class="ghost" data-act="sync-copy">Copy</button></div>
    <p class="note">${status}</p>
    <div class="row-btns"><button class="ghost" data-act="sync-now">Sync now</button><button class="link" data-act="sync-off">Stop syncing on this device</button></div>
  </section>`;
}

function render(shake) {
  app.innerHTML = screen === 'goals' ? renderGoals() : screen === 'clock' ? renderClockPlay() : screen === 'play' ? renderPlay() : screen === 'done' ? renderDone() : screen === 'parent' ? renderParent() : renderHome();
  if (shake) { const el = document.querySelector('.choices'); el && el.classList.add('shake'); }
  if (screen === 'play' && sess.probs[sess.i].done) document.getElementById('next')?.focus();
  if (screen === 'play') bindSetClock();
  if (screen === 'clock') bindFree();
}

app.addEventListener('click', e => {
  const b = e.target.closest('[data-act]');
  if (!b) return;
  const act = b.dataset.act;
  if (act === 'start') startSession();
  else if (act === 'solo') { if (SKILLS[b.dataset.k]) startSession([b.dataset.k], true); }
  else if (act === 'catchup') { const only = b.dataset.k.split(',').filter(k => SKILLS[k]); if (only.length) startSession(only); }
  else if (act === 'pick') answer(+b.dataset.i);
  else if (act === 'tt') startDrill(+b.dataset.n);
  else if (act === 'goals') { screen = 'goals'; render(); window.scrollTo(0, 0); }
  else if (act === 'goal-set') { state.goal.skill = b.dataset.k; save(); render(); }
  else if (act === 'smp-op') smpOp(+b.dataset.id);
  else if (act === 'smp-val') smpVal(+b.dataset.i);
  else if (act === 'helped') { sess.probs[sess.i].helped = b.checked; }
  else if (act === 'flip') { toggleFlip(sess.probs[sess.i], +b.dataset.i); render(); }
  else if (act === 'key') keyIn(b.dataset.k);
  else if (act === 'ck') moveHand(b.dataset.hand, +b.dataset.d);
  else if (act === 'ck-check') checkClock();
  else if (act === 'gear') gearMove(+b.dataset.d);
  else if (act === 'gear-watch') gearWatch();
  else if (act === 'demo') demoRead();
  else if (act === 'mode') { state.answerMode = b.dataset.v; save(); render(); }
  else if (act === 'print') printRound();
  else if (act === 'next') next();
  else if (act === 'say') { const p = sess.probs[sess.i]; say(p.speak || spoken(p.q || '')); }
  else if (act === 'free-clock') { screen = 'clock'; render(); window.scrollTo(0, 0); }
  else if (act.startsWith('free-')) freeAct(act, b);
  else if (act === 'home') { if (screen === 'clock') freeHalt(); if (screen === 'play' && sess) settleHelp(sess.probs[sess.i]); screen = 'home'; confirmReset = false; confirmWipe = false; wiped = false; confirmTopic = null; render(); }
  else if (act === 'parent') { screen = 'parent'; render(); }
  else if (act === 'chip') { state.on[b.dataset.k] = !state.on[b.dataset.k]; save(); render(); }
  else if (act === 'lvl') { const k = b.dataset.k; state.levels[k] = Math.max(1, Math.min(SKILLS[k].levels.length, state.levels[k] + +b.dataset.d)); state.rec[k] = []; save(); render(); }
  else if (act === 'per') { state.perSession = +b.dataset.n; save(); render(); }
  else if (act === 'narr') { state.narrator = b.dataset.v; save(); render(); say(tr() ? 'Bully! Colonel Roosevelt, reporting for arithmetic duty!' : `${greet('Hello')} Ready for some math?`, true); }
  else if (act === 'try-voice') say('Seven times eight is fifty-six.');
  else if (act === 'read') { state.voice = b.dataset.v; save(); render(); }
  else if (act === 'sync-new') { startSync(newCode()); render(); }
  else if (act === 'sync-join') {
    const code = cleanCode(document.getElementById('join-code')?.value || '');
    if (!code) { sync.error = 'bad-code'; render(); return; }
    sync.error = ''; startSync(code); render();
  }
  else if (act === 'sync-now') { sync.status = 'syncing'; render(); pullRemote(); }
  else if (act === 'sync-off') { stopSync(); render(); }
  else if (act === 'sync-copy') {
    navigator.clipboard?.writeText(sync.code).then(() => { b.textContent = 'Copied'; }, () => {
      const r = document.createRange(); r.selectNodeContents(document.getElementById('sync-code'));
      const sel = getSelection(); sel.removeAllRanges(); sel.addRange(r);
    });
  }
  else if (act === 'world') { state.worlds[b.dataset.k] = !state.worlds[b.dataset.k]; save(); render(); }
  else if (act === 'seasonal') { state.seasonal = b.dataset.v === '1'; save(); render(); }
  else if (act === 'topic-reset') { confirmTopic = b.dataset.k; render(); }
  else if (act === 'topic-reset-no') { confirmTopic = null; render(); }
  else if (act === 'topic-reset-yes') { resetTopic(b.dataset.k); confirmTopic = null; save(); render(); }
  else if (act === 'wipe') { confirmWipe = true; wiped = false; render(); }
  else if (act === 'wipe-no') { confirmWipe = false; render(); }
  else if (act === 'wipe-yes') {
    const keep = { childName: state.childName, voice: state.voice, answerMode: state.answerMode, narrator: state.narrator, perSession: state.perSession };
    state = Object.assign(defaultState(), keep);
    confirmWipe = false; wiped = true; sess = null; lastChanges = [];
    save(); render();
  }
  else if (act === 'reset') { confirmReset = true; render(); }
  else if (act === 'reset-no') { confirmReset = false; render(); }
  else if (act === 'reset-yes') { state.goalBase[goalSkill()] = state.done[goalSkill()] || 0; confirmReset = false; save(); render(); }
  else if (act === 'goal-size') { state.goal.target = +b.dataset.n; save(); render(); }
});
app.addEventListener('submit', e => {
  if (e.target.id === 'cast-form') {
    e.preventDefault();
    state.cast = { friends: document.getElementById('cast-friends').value.trim(), villains: document.getElementById('cast-villains').value.trim(), others: document.getElementById('cast-others').value.trim() };
    castSaved = true; save(); render();
    return;
  }
  if (e.target.id !== 'name-form') return;
  e.preventDefault();
  state.childName = (document.getElementById('child-name')?.value || '').trim().slice(0, 24);
  save(); render();
});
app.addEventListener('change', e => {
  if (e.target.id === 'player') { setPlayer(e.target.value); render(); return; }
  if (e.target.id === 'story-theme') { state.storyTheme = e.target.value; state.on.words = true; save(); render(); return; }
  if (e.target.id === 'goal-skill') { state.goal.skill = e.target.value; state.on[e.target.value] = true; save(); render(); return; }
  if (e.target.id !== 'voice') return;
  try { if (e.target.value) localStorage.setItem(VOICE_KEY, e.target.value); else localStorage.removeItem(VOICE_KEY); } catch (err) {}
  render();
  say('How does this voice sound?');
});
document.addEventListener('keydown', e => {
  if (screen !== 'play') return;
  const p = sess.probs[sess.i];
  if (p.done || p.interactive) return;
  if (typeable(p)) {
    if (/^[0-9]$/.test(e.key)) keyIn(e.key);
    else if (e.key === 'Backspace') keyIn('del');
    else if (e.key === '-' && p.neg) keyIn('neg');
    else if (e.key === 'Enter') { e.preventDefault(); keyIn('ok'); }
  } else if (['1', '2', '3', '4'].includes(e.key) && +e.key <= p.choices.length) answer(+e.key - 1);
});
render();
initSync();
if (canSpeak) { loadVoices(); try { speechSynthesis.addEventListener('voiceschanged', loadVoices); } catch (e) {} }
