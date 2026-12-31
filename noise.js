/* Every light is one business: 2,926 right, 698 another number, 193 none.
   The counts are measured. Which light stands for which business is not shown, the order is shuffled. */
(() => {
  'use strict';
  const RIGHT = 2926, WRONG = 698, NONE = 193, ALL = RIGHT + WRONG + NONE;
  const field = document.querySelector('.field'), cv = field.querySelector('canvas'), ring = field.querySelector('.ring');
  const cx = cv.getContext('2d', { alpha: false });
  const words = JSON.parse(field.dataset.words), num = new Intl.NumberFormat('en-US');
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const out = [...field.querySelectorAll('[data-n]')];
  let seed = 962; const rnd = () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const kind = new Uint8Array(ALL); kind.fill(1, RIGHT, RIGHT + WRONG); kind.fill(2, RIGHT + WRONG);
  for (let i = ALL - 1; i > 0; i--) { const j = rnd() * (i + 1) | 0, t = kind[i]; kind[i] = kind[j]; kind[j] = t; }
  const twinkle = Float32Array.from({ length: ALL }, rnd);
  let W = 0, H = 0, D = 1, S = 12, dots = [], order = [], done = 0, t0 = 0, raf = 0, hot = -1;

  /* the lights fill what the words leave free, and there are exactly 3,817 of them */
  function lay() {
    const r = field.getBoundingClientRect(); W = r.width; H = r.height; D = Math.min(devicePixelRatio || 1, 2);
    cv.width = W * D; cv.height = H * D;
    /* every line of words keeps its own clearing, so the lights follow the ragged edge of the text */
    const keep = [], rtlPage = document.documentElement.dir === 'rtl';
    document.querySelectorAll('[data-clear]').forEach(e => { const g = document.createRange(); g.selectNodeContents(e); const rs = e.querySelector('svg') ? [e.getBoundingClientRect()] : [...g.getClientRects()], side = e.closest('.say');
      rs.forEach(b => { if (b.width < 2) return; const l = b.left - r.left, q = b.right - r.left; keep.push([side && !rtlPage ? -1 : l - 24, b.top - r.top - 15, side && rtlPage ? W + 1 : q + 24, b.bottom - r.top + 15]); }); });
    const cells = s => { const a = [], nx = Math.floor(W / s), ny = Math.floor((H - 12) / s), ox = (W - (nx - 1) * s) / 2, oy = (H - (ny - 1) * s) / 2;
      for (let y = 0; y < ny; y++) for (let x = 0; x < nx; x++) { const px = ox + x * s, py = oy + y * s; if (!keep.some(k => px > k[0] && px < k[2] && py > k[1] && py < k[3])) a.push([px, py]); } return a; };
    let lo = 3, hi = 40; for (let i = 0; i < 26; i++) { const m = (lo + hi) / 2; cells(m).length >= ALL ? lo = m : hi = m; }
    S = lo; let c = cells(S); const cxm = W * .5, cym = H * .5;
    if (c.length > ALL) { const cut = c.map((p, i) => [Math.max(Math.abs(p[0] - cxm) / W, Math.abs(p[1] - cym) / H) + rnd() * 1e-4, i]).sort((a, b) => b[0] - a[0]).slice(0, c.length - ALL).map(v => v[1]); const no = new Set(cut); c = c.filter((_, i) => !no.has(i)); }
    dots = c; const rtl = document.documentElement.dir === 'rtl', sx = rtl ? W : 0;
    order = c.map((p, i) => [Math.hypot((p[0] - sx) / Math.max(W, H), (p[1] - H) / Math.max(W, H)) + twinkle[i] * .16, i]).sort((a, b) => a[0] - b[0]).map(v => v[1]);
  }
  const TAU = Math.PI * 2, base = document.createElement('canvas'), bx = base.getContext('2d', { alpha: false }), glow = document.createElement('canvas');
  glow.width = glow.height = 96; { const g = glow.getContext('2d'), a = g.createRadialGradient(48, 48, 0, 48, 48, 48); a.addColorStop(0, 'rgba(255,170,70,.62)'); a.addColorStop(.35, 'rgba(255,138,30,.2)'); a.addColorStop(1, 'rgba(255,138,30,0)'); g.fillStyle = a; g.fillRect(0, 0, 96, 96); }
  function dot(c, i, heat) {
    const [x, y] = dots[i], k = kind[i], r = S * .155;
    if (k === 0) { c.globalAlpha = Math.min(1, .42 + twinkle[i] * .36 + heat * .5); c.fillStyle = '#eae4d6'; c.beginPath(); c.arc(x, y, r * (1 + heat * .8), 0, TAU); c.fill(); }
    else if (k === 1) { const g = S * (.95 + heat * 1.3); c.globalCompositeOperation = 'lighter'; c.drawImage(glow, x - g, y - g, g * 2, g * 2); c.globalCompositeOperation = 'source-over'; c.fillStyle = heat > .4 ? '#fff3dc' : '#ffc56b'; c.beginPath(); c.arc(x, y, r * (1.34 + heat), 0, TAU); c.fill(); }
    else { c.fillStyle = '#050403'; c.fillRect(x - r, y - r, r * 2, r * 2); c.globalAlpha = .75; c.strokeStyle = '#6b6354'; c.lineWidth = Math.max(.8, S * .07); c.beginPath(); c.arc(x, y, r * 1.15, 0, TAU); c.stroke(); }
    c.globalAlpha = 1;
  }
  let settled = 0;
  function sleepAll() { base.width = W * D; base.height = H * D; bx.setTransform(D, 0, 0, D, 0, 0); bx.fillStyle = '#050403'; bx.fillRect(0, 0, W, H); bx.fillStyle = '#231e16'; for (const [x, y] of dots) { bx.beginPath(); bx.arc(x, y, S * .12, 0, TAU); bx.fill(); } settled = 0; }
  function paint(n, recent) {
    const cool = Math.max(0, n - recent | 0); while (settled < cool) dot(bx, order[settled++], 0);
    cx.setTransform(1, 0, 0, 1, 0, 0); cx.drawImage(base, 0, 0); cx.setTransform(D, 0, 0, D, 0, 0);
    for (let j = settled; j < n; j++) dot(cx, order[j], Math.max(0, 1 - (n - j) / recent));
    if (hot >= 0) { const [x, y] = dots[hot]; cx.strokeStyle = '#eae4d6'; cx.lineWidth = 1.5; cx.beginPath(); cx.arc(x, y, S * .52, 0, TAU); cx.stroke(); }
  }
  let c = [0, 0, 0], upto = 0;
  function count(n) { if (n < upto) { c = [0, 0, 0]; upto = 0; } while (upto < n) c[kind[order[upto++]]]++; out.forEach(e => { e.textContent = num.format(c[+e.dataset.n]); }); }
  const LEN = 2900;
  function step(t) { const p = Math.min(1, (t - t0) / LEN), e = p < .5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2; done = Math.round(e * ALL); paint(done, 260 * (1 - p) + 1); count(done); if (p < 1) raf = requestAnimationFrame(step); else { done = ALL; paint(ALL, 0); count(ALL); } }
  function start() { lay(); sleepAll(); if (calm) { done = ALL; paint(ALL, 0); count(ALL); return; } count(0); paint(0, 0); setTimeout(() => { t0 = performance.now(); raf = requestAnimationFrame(step); }, 260); }

  function near(ev) {
    const r = field.getBoundingClientRect(), x = ev.clientX - r.left, y = ev.clientY - r.top; let b = -1, m = (S * 1.15) ** 2;
    if (done === ALL) for (let i = 0; i < ALL; i++) { const dx = dots[i][0] - x, dy = dots[i][1] - y, d = dx * dx + dy * dy; if (d < m) { m = d; b = i; } }
    if (b === hot) return; hot = b; paint(done, 0);
    if (b < 0) { ring.classList.remove('on'); return; }
    ring.textContent = words[kind[b]]; ring.className = 'ring on ' + ['', 'w', 'n'][kind[b]];
    const w = ring.offsetWidth, px = Math.min(Math.max(8, dots[b][0] - w / 2), W - w - 8), py = dots[b][1] - S - ring.offsetHeight - 4;
    ring.style.transform = `translate(${px}px,${py < 6 ? dots[b][1] + S + 4 : py}px)`;
  }
  field.addEventListener('pointermove', near, { passive: true }); field.addEventListener('pointerdown', near, { passive: true });
  field.addEventListener('pointerleave', () => { if (hot < 0) return; hot = -1; ring.classList.remove('on'); paint(done, 0); });
  let rt, lastW = innerWidth; addEventListener('resize', () => { if (innerWidth === lastW && innerWidth < 821) return; lastW = innerWidth; clearTimeout(rt); rt = setTimeout(() => { cancelAnimationFrame(raf); lay(); sleepAll(); upto = ALL + 1; done = ALL; hot = -1; paint(ALL, 0); count(ALL); }, 120); });
  (document.fonts && document.fonts.ready ? Promise.race([document.fonts.ready, new Promise(r => setTimeout(r, 900))]) : Promise.resolve()).then(start);
})();
