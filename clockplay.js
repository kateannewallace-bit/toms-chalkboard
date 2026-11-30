/* ---------- Clock free play ----------
   A big clock to wind and talk about, with no problem to solve and no score. Hold an arrow to
   wind it smoothly (both hands move together), tap for one minute, or drag the long hand.
   The time shows underneath in big digits, with a bar for "how much of this hour has gone by",
   so it's easy to see that 5:55 is still in the 5 o'clock hour. Uses the clock drawing from app.js. */

const free = { T: 5 * 60 + 40, hold: null, run: null, tween: null };
const FREE_RATE = { slow: 4, fast: 30 };  // minutes per second while an arrow is held
const freeNorm = T => ((Math.round(T) % 720) + 720) % 720;
// face options, remembered between visits: minute numbers around the outside, and how the hours are written
const freeFace = () => ({ ring: false, hours: 'arabic', ...(state.freeClock || {}) });

function freeParts(T) {
  const t = ((Math.floor(T + 1e-6) % 720) + 720) % 720, h = tH(t), m = t % 60, nx = h % 12 + 1;
  const note = m === 0 ? `Exactly ${h} o'clock. The long hand points straight up to 12, and the short hand is right on ${h}.`
    : m >= 40 ? `Still the ${h} o'clock hour! The short hand is close to ${nx}, but it only reaches ${nx} when the long hand gets all the way up to 12. ${pl(60 - m, 'minute')} to go.`
    : m >= 20 ? `The short hand is partway between ${h} and ${nx}. It is ${m} minutes past ${h}.`
    : `The short hand has just left ${h}. It is ${m} minute${m === 1 ? '' : 's'} past ${h}.`;
  return { h, m, nx, note };
}
function renderClockPlay() {
  const { h, m, nx, note } = freeParts(free.T), t = freeNorm(free.T);
  const arrow = (dir, rate, label, aria) => `<button class="key-btn free-hold" data-dir="${dir}" data-rate="${rate}" aria-label="${aria}">${label}</button>`;
  const face = freeFace(), hb = (v, label) => `<button data-act="free-hours" data-v="${v}" aria-pressed="${face.hours === v}">${label}</button>`;
  return `<header class="top"><h1>Clock free play</h1><div class="top-right"><button class="link" data-act="home">Home</button></div></header>
  <section class="free-clock">
    <div class="free-face-opts">
      <label class="free-tick"><input type="checkbox" data-act="free-ring" ${face.ring ? 'checked' : ''}><span>Minute numbers (5, 10, 15…)</span></label>
      <div class="row-btns"><span>Hour numbers</span><div class="seg">${hb('arabic', '1 2 3')}${hb('roman', 'I II III')}${hb('none', 'None')}</div></div>
    </div>
    ${clockSvg(Math.floor(t / 60), t % 60, face.ring, 'free', face.hours)}
    <div class="free-ctrls">${arrow(-1, 'fast', '◀◀', 'Wind back fast')}${arrow(-1, 'slow', '◀', 'Wind back slowly')}${arrow(1, 'slow', '▶', 'Wind forward slowly')}${arrow(1, 'fast', '▶▶', 'Wind forward fast')}</div>
    <p class="note free-tip">Hold an arrow to wind the clock. Tap it to move one minute. You can also drag the long hand.</p>
    <div class="free-digital" id="fd-big" aria-live="polite"><span class="fd-h" id="fd-h">${h}</span><span class="fd-c">:</span><span class="fd-m" id="fd-m">${pad2(m)}</span></div>
    <div class="hour-bar" aria-hidden="true"><span id="hb-a">${h}:00</span><div class="hb-track"><i id="hb-fill" style="width:${(m / 60 * 100).toFixed(1)}%"></i></div><span id="hb-b">${nx}:00</span></div>
    <p class="free-note" id="fd-note">${esc(note)}</p>
    <div class="row-btns free-more">
      <button class="ghost" data-act="free-run" id="free-run">${free.run ? 'Stop' : 'Let it run'}</button>
      <button class="ghost" data-act="free-tricky">Show me a tricky time</button>
      <button class="ghost" data-act="free-hour">Watch a whole hour</button>
    </div>
  </section>`;
}
// redraw the hands and the readout for the current (possibly fractional) time
function freeUpdate() {
  const svg = document.querySelector('svg.set-clock');
  if (!svg) return;
  drawClockT(svg, free.T, freeFace().ring);
  const { h, m, nx, note } = freeParts(free.T), set = (id, v) => { const el = document.getElementById(id); if (el && el.textContent !== v) el.textContent = v; };
  set('fd-h', String(h)); set('fd-m', pad2(m)); set('hb-a', `${h}:00`); set('hb-b', `${nx}:00`); set('fd-note', note);
  const fill = document.getElementById('hb-fill'); if (fill) fill.style.width = `${(((free.T % 60) + 60) % 60 / 60 * 100).toFixed(1)}%`;
}
function freeHalt() {
  for (const k of ['hold', 'run', 'tween']) if (free[k]) { cancelAnimationFrame(free[k].id); free[k] = null; }
  free.T = freeNorm(free.T);
  const b = document.getElementById('free-run'); if (b) b.textContent = 'Let it run';
}
// move steadily at `rate` minutes per second until stopped
function freeLoop(kind, rate) {
  let last = performance.now();
  const step = now => { free.T += rate * (now - last) / 1000; last = now; freeUpdate(); free[kind].id = requestAnimationFrame(step); };
  free[kind] = { id: requestAnimationFrame(step), start: free.T };
}
// glide from one time to another; `then` runs at the end
function freeTween(from, to, ms, then) {
  freeHalt();
  const t0 = performance.now();
  const step = now => {
    const k = Math.min(1, (now - t0) / ms), e = k < .5 ? 2 * k * k : 1 - 2 * (1 - k) * (1 - k);
    free.T = from + (to - from) * e; freeUpdate();
    if (k < 1) free.tween.id = requestAnimationFrame(step); else { free.tween = null; free.T = freeNorm(free.T); freeUpdate(); then && then(); }
  };
  free.tween = { id: requestAnimationFrame(step) };
}
function freeAct(act, b) {
  if (act === 'free-ring' || act === 'free-hours') {
    const face = freeFace();
    if (act === 'free-ring') face.ring = !!b.checked; else face.hours = b.dataset.v;
    state.freeClock = face; save(); freeHalt(); render(); return;
  }
  if (act === 'free-run') {
    if (free.run) { freeHalt(); return; }
    freeHalt(); freeLoop('run', 2);
    const b = document.getElementById('free-run'); if (b) b.textContent = 'Stop';
  } else if (act === 'free-tricky') {
    // wind from the o'clock up to a time just before the next hour
    const h = Math.floor(Math.random() * 12) + 1, m = 5 * (Math.floor(Math.random() * 4) + 8) + (Math.random() < 0.4 ? Math.floor(Math.random() * 4) + 1 : 0);
    const start = (h % 12) * 60;
    freeTween(free.T, start, 600, () => setTimeout(() => freeTween(start, start + Math.min(m, 59), 3500), 400));
  } else if (act === 'free-hour') {
    const start = Math.floor(freeNorm(free.T) / 60) * 60;
    freeTween(free.T, start, 500, () => setTimeout(() => freeTween(start, start + 60, 6000), 400));
  }
}
function bindFree() {
  const svg = document.querySelector('svg.set-clock');
  document.querySelectorAll('.free-hold').forEach(b => {
    const dir = +b.dataset.dir, rate = FREE_RATE[b.dataset.rate];
    b.addEventListener('pointerdown', e => { e.preventDefault(); freeHalt(); b.setPointerCapture(e.pointerId); freeLoop('hold', dir * rate); free.hold.dir = dir; });
    const end = () => {
      if (!free.hold) return;
      const { start, dir: d, id } = free.hold; cancelAnimationFrame(id); free.hold = null;
      // a quick tap moves exactly one minute
      free.T = Math.abs(free.T - start) < 1 ? start + d : free.T;
      free.T = freeNorm(free.T); freeUpdate();
    };
    b.addEventListener('pointerup', end); b.addEventListener('pointercancel', end); b.addEventListener('lostpointercapture', end);
    // keyboard: Enter or Space moves one minute
    b.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); freeHalt(); free.T = freeNorm(free.T + dir); freeUpdate(); } });
  });
  if (!svg) return;
  // drag the long hand: both hands follow, minute by minute
  let dragging = false;
  const angle = e => { const pt = svg.createSVGPoint(); pt.x = e.clientX; pt.y = e.clientY; const q = pt.matrixTransform(svg.getScreenCTM().inverse()); return (Math.atan2(q.x - CLOCK_C, -(q.y - CLOCK_C)) * 180 / Math.PI + 360) % 360; };
  const move = e => {
    if (!dragging) return;
    const mm = angle(e) / 6, cur = ((free.T % 60) + 60) % 60;
    let dm = mm - cur; if (dm > 30) dm -= 60; if (dm <= -30) dm += 60;
    free.T += dm; freeUpdate();
  };
  svg.addEventListener('pointerdown', e => { freeHalt(); dragging = true; svg.setPointerCapture(e.pointerId); move(e); e.preventDefault(); });
  svg.addEventListener('pointermove', move);
  const end = () => { if (!dragging) return; dragging = false; free.T = freeNorm(free.T); freeUpdate(); };
  svg.addEventListener('pointerup', end); svg.addEventListener('pointercancel', end);
}
