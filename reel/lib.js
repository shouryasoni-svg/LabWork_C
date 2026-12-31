// Small drawing toolkit: maths, ink brushes, smoke, and the "being written" lyrics.
const W = 1080, H = 1920, TAU = Math.PI * 2;
const cv = document.getElementById('c'); cv.width = W; cv.height = H;
let g = cv.getContext('2d', { willReadFrequently: false });

const C = { ink: '#0a161c', deep: '#0f2830', teal: '#1d4a50', red: '#c8312b', wine: '#5a1420', skin: '#c97a52',
  skinHi: '#efab7c', skinLo: '#7d352c', cream: '#f8ead2', gold: '#f2b23e', hair: '#120d12', boyC: '#e3a02f' };

const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const lerp = (a, b, k) => a + (b - a) * k;
const ss = (a, b, x) => { const k = clamp((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const outBack = k => { k = clamp(k); const c = 1.70158; return 1 + (c + 1) * (k - 1) ** 3 + c * (k - 1) ** 2; };
const outCubic = k => 1 - (1 - clamp(k)) ** 3;
const inCubic = k => clamp(k) ** 3;
const hash = n => { const s = Math.sin(n * 127.1 + 11.7) * 43758.5453; return s - Math.floor(s); };
const noise = (x, seed = 0) => { const i = Math.floor(x), f = x - i, u = f * f * (3 - 2 * f);
  return lerp(hash(i + seed * 57.3), hash(i + 1 + seed * 57.3), u) * 2 - 1; };
const hexA = (h, a) => `rgba(${parseInt(h.slice(1, 3), 16)},${parseInt(h.slice(3, 5), 16)},${parseInt(h.slice(5, 7), 16)},${a})`;

function at(x, y, s, r, fn) { g.save(); g.translate(x, y); if (r) g.rotate(r); if (Array.isArray(s)) g.scale(s[0], s[1]); else g.scale(s, s); fn(); g.restore(); }

// Catmull-Rom curve through points
function curve(pts, n = 10, closed = false) {
  const o = [], L = pts.length, seg = closed ? L : L - 1;
  const P = i => closed ? pts[(i + L) % L] : pts[clamp(i, 0, L - 1)];
  for (let i = 0; i < seg; i++) { const [a, b, c, d] = [P(i - 1), P(i), P(i + 1), P(i + 2)];
    for (let j = 0; j < n; j++) { const t = j / n, t2 = t * t, t3 = t2 * t;
      o.push([0, 1].map(k => .5 * (2 * b[k] + (c[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * t2 + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * t3))); } }
  if (!closed) o.push(pts[L - 1]);
  return o;
}
function poly(p, close = true) { g.beginPath(); p.forEach((q, i) => i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1])); if (close) g.closePath(); }
function blob(pts, fill, n = 10) { poly(curve(pts, n, true)); g.fillStyle = fill; g.fill(); }
// Tapered ink stroke. w(u) gives the half-width along the stroke.
function brush(pts, w, col, n = 12, upto = 1) {
  let p = curve(pts, n); if (upto <= 0) return; if (upto < 1) p = p.slice(0, Math.max(2, Math.ceil(p.length * upto)));
  const f = typeof w === 'function' ? w : u => w * Math.sin(Math.PI * clamp(u * .92 + .06)) ** .7, a = [], b = [];
  p.forEach((q, i) => { const r = p[Math.min(i + 1, p.length - 1)], l = p[Math.max(i - 1, 0)];
    let dx = r[0] - l[0], dy = r[1] - l[1]; const m = Math.hypot(dx, dy) || 1, h = f(i / (p.length - 1)); dx /= m; dy /= m;
    a.push([q[0] - dy * h, q[1] + dx * h]); b.push([q[0] + dy * h, q[1] - dx * h]); });
  poly(a.concat(b.reverse())); g.fillStyle = col; g.fill();
}
function limb(pts, w, col) { poly(curve(pts, 8), false); g.lineWidth = w; g.lineCap = g.lineJoin = 'round'; g.strokeStyle = col; g.stroke(); }
function glow(x, y, r, col, a = 1) { const G = g.createRadialGradient(x, y, 0, x, y, r);
  G.addColorStop(0, hexA(col, a)); G.addColorStop(.35, hexA(col, a * .38)); G.addColorStop(1, hexA(col, 0));
  g.save(); g.globalCompositeOperation = 'lighter'; g.fillStyle = G; g.fillRect(x - r, y - r, 2 * r, 2 * r); g.restore(); }
function vgrad(stops, y0 = 0, y1 = H) { const G = g.createLinearGradient(0, y0, 0, y1); stops.forEach(([o, c]) => G.addColorStop(o, c)); return G; }
function fillBg(f) { g.fillStyle = f; g.fillRect(-200, -200, W + 400, H + 400); }
function heartPath(s) { g.beginPath(); g.moveTo(0, .95 * s); g.bezierCurveTo(-1.5 * s, -.05 * s, -.95 * s, -1.15 * s, 0, -.42 * s);
  g.bezierCurveTo(.95 * s, -1.15 * s, 1.5 * s, -.05 * s, 0, .95 * s); g.closePath(); }

// Silk smoke: many hair-thin lines sharing one moving spine
function silk(spine, t, o = {}) {
  const { n = 46, spread = 120, col = C.cream, a = .1, lw = 1.5, seed = 0, grow = 1 } = o;
  g.save(); g.globalCompositeOperation = 'lighter'; g.lineWidth = lw; g.strokeStyle = hexA(col, a); g.lineJoin = 'round';
  const M = 60;
  for (let i = 0; i < n; i++) { const v = i / (n - 1) - .5; g.beginPath();
    for (let j = 0; j <= M * grow; j++) { const u = j / M, [x, y] = spine(u), w = spread * (.08 + u ** .8);
      const q = Math.sin(u * 5 - t * 1.5 + v * 2.6 + seed) * .6 + noise(u * 3 - t * .7 + v * .9, seed + 3) * .8 + v * 1.1 * Math.cos(u * 6 + t * .8 + seed);
      const X = x + q * w, Y = y + noise(u * 4 + v * 2 - t * .5, seed + 9) * w * .3; j ? g.lineTo(X, Y) : g.moveTo(X, Y); }
    g.stroke(); }
  g.restore();
}

// ---------- Lyrics that get physically written ----------
const PAD = 40;
function inkGlyph(ch, font, size) { // -> per-pixel "when does the pen reach here" map (0..1)
  const c = document.createElement('canvas'), x = c.getContext('2d', { willReadFrequently: true });
  x.font = `${size}px ${font}`; const adv = x.measureText(ch).width; const w = c.width = Math.ceil(adv + size), h = c.height = Math.ceil(size * 2.3);
  x.font = `${size}px ${font}`; x.fillStyle = '#fff'; x.fillText(ch, size / 2, size * 1.45);
  if (ch == 'J' && font == 'marker') { const m = x.measureText('J'), r = size / 2 + m.actualBoundingBoxRight, y = size * 1.45 - m.actualBoundingBoxAscent; // this font's J has no top bar: add one
    x.lineWidth = size * .068; x.lineCap = 'round'; x.strokeStyle = '#fff'; x.beginPath(); x.moveTo(r - size * .25, y + size * .055); x.quadraticCurveTo(r - size * .06, y + size * .02, r + size * .09, y + size * .012); x.stroke(); }
  const d = x.getImageData(0, 0, w, h).data, A = new Uint8Array(w * h), T = new Float32Array(w * h).fill(-1);
  for (let i = 0; i < w * h; i++) A[i] = d[i * 4 + 3];
  let base = 0; // walk each separate stroke (e.g. the dot on an i) one after another
  for (;;) { let st = -1, best = 1e9;
    for (let i = 0; i < w * h; i++) if (A[i] > 110 && T[i] < 0) { const s = (i % w) + Math.floor(i / w) * .45 + (base ? 0 : 0); if (s < best) { best = s; st = i; } }
    if (st < 0) break;
    let q = [st], dist = base; T[st] = base;
    while (q.length) { const n = []; dist++; for (const p of q) for (const k of (dist & 1 ? [1, -1, w, -w] : [1, -1, w, -w, w + 1, w - 1, -w + 1, -w - 1]))
      { const z = p + k; if (z >= 0 && z < w * h && A[z] > 25 && T[z] < 0) { T[z] = dist; n.push(z); } } q = n; }
    base = dist + 2; }
  for (let i = 0; i < w * h; i++) if (A[i] && T[i] < 0) T[i] = base;
  return { w, h, A, T, max: base || 1, adv, off: size / 2, baseY: size * 1.45 };
}
const wordCache = new Map();
function inkWord(txt, accent, size, bold) {
  const key = txt + accent + size + bold; if (wordCache.has(key)) return wordCache.get(key);
  const font = accent && !bold ? 'cursive1' : 'marker', gl = [...txt].map(c => inkGlyph(c, font, size)), tot = gl.reduce((s, q) => s + q.max, 0);
  const w = Math.ceil(gl.reduce((s, q) => s + q.adv, 0) + size), h = gl[0].h, A = new Uint8Array(w * h), T = new Float32Array(w * h).fill(9);
  let X = 0, acc = 0;
  for (const q of gl) { const ox = Math.round(X); for (let y = 0; y < h; y++) for (let x = 0; x < q.w; x++) { const s = y * q.w + x, dx = x + ox; if (!q.A[s] || dx >= w) continue;
      const e = y * w + dx; if (q.A[s] > A[e]) A[e] = q.A[s]; T[e] = Math.min(T[e], (acc + q.T[s]) / tot); } X += q.adv; acc += q.max; }
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const r = { w, h, A, T, c, x: c.getContext('2d', { willReadFrequently: true }), adv: X, off: size / 2, baseY: size * 1.45 };
  wordCache.set(key, r); return r;
}
function drawWord(wd, x, y, k, col) { // k = how much is written, 0..1
  if (k <= 0) return null; const im = wd.x.createImageData(wd.w, wd.h), d = im.data, n = wd.w * wd.h, r = parseInt(col.slice(1, 3), 16), gg = parseInt(col.slice(3, 5), 16), b = parseInt(col.slice(5, 7), 16);
  const K = k * 1.04; let px = 0, py = 0, pc = 0;
  for (let i = 0; i < n; i++) { const a = wd.A[i]; if (!a) continue; const m = clamp((K - wd.T[i]) / .035); if (!m) continue;
    d[i * 4] = r; d[i * 4 + 1] = gg; d[i * 4 + 2] = b; d[i * 4 + 3] = a * m; if (m < .7) { px += i % wd.w; py += (i / wd.w) | 0; pc++; } }
  wd.x.putImageData(im, 0, 0); g.drawImage(wd.c, x - wd.off, y - wd.baseY);
  return k < 1 && pc ? [x - wd.off + px / pc, y - wd.baseY + py / pc] : null;
}
function layoutLine(L, o) { // greedy wrap into centred rows
  const words = L.words.map(w => ({ ...w, size: Math.round(o.size * (w.bold ? 1.45 : w.accent ? .92 : 1.12)) }));
  words.forEach(w => w.ink = inkWord(w.w, w.accent, w.size, w.bold));
  const rows = [[]]; let cur = 0; const gap = o.size * .3;
  for (const w of words) { if (cur && (cur + w.ink.adv > o.max || (o.breaks || []).includes(words.indexOf(w)))) { rows.push([]); cur = 0; } rows.at(-1).push(w); cur += w.ink.adv + gap; }
  let y = o.y - (rows.length - 1) * o.size * 1.22 * .5;
  for (const r of rows) { const tw = r.reduce((s, w) => s + w.ink.adv, 0) + gap * (r.length - 1); let x = o.x - tw / 2;
    for (const w of r) { w.x = x; w.y = y + (w.accent ? o.size * .06 : 0); x += w.ink.adv + gap; } y += o.size * (o.lead || 1.3); }
  return words;
}
function drawLyric(L, t, o) {
  if (t < L.words[0].s - .02 || t > L.out) return;
  const words = L.lay || (L.lay = layoutLine(L, o)), k = ss(L.out - .28, L.out, t), boil = Math.floor(t * 8);
  g.save(); g.globalAlpha = 1 - k; if (k) g.filter = `blur(${(k * 14).toFixed(1)}px)`;
  g.translate(o.x, o.y - k * 50); g.rotate((o.rot ?? -.035) + noise(boil * 3.1, 5) * .0025); g.scale(1 + k * .05, 1 + k * .05); g.translate(-o.x, -o.y);
  g.shadowColor = 'rgba(4,8,12,.85)'; g.shadowBlur = 22; g.shadowOffsetY = 4;
  for (const w of words) { const p = clamp((t - w.s) / (w.e - w.s)), pop = 1; if (p <= 0) continue;
    const j = noise(boil + w.x, 2) * 1.6, col = w.accent ? (o.accent || C.gold) : C.cream, tip = drawWord(w.ink, w.x + j, w.y + noise(boil + w.y, 4) * 1.6, p, col);
    if (w.accent && o.under !== false) { const u = ss(w.e - .1, w.e + .3, t), X = w.x + 4, wd = w.ink.adv - 8, Y = w.y + o.size * .27;
      if (u > 0) brush([[X, Y + 5], [X + wd * .3, Y - 4], [X + wd * .7, Y + 5], [X + wd, Y - 6]], q => 4.5 * Math.sin(Math.PI * clamp(q * .9 + .05)) ** .5 + 1, col, 12, u); }
    if (tip) { glow(tip[0], tip[1], 60, w.accent ? C.gold : C.cream, .55); } }
  g.restore();
}
