const TM = window.TIMING, LINES = TM.lines.map((L, i, all) => {
  const raw = L.text.split(/\s+/), ws = raw.map(r => ({ w: r.replace(/^[*+]/, ''), accent: /^[*+]/.test(r), bold: r[0] == '+' }));
  if (L.words) ws.forEach((w, j) => { w.s = L.words[j][0]; w.e = L.words[j][1]; });
  else { const span = (L.end - L.start) * .92, tot = ws.reduce((s, w) => s + w.w.length + 1, 0); let a = L.start; ws.forEach(w => { const d = span * (w.w.length + 1) / tot; w.s = a; w.e = a + d * .92; a += d; }); }
  return { ...L, words: ws, s: L.start, out: i + 1 < all.length ? Math.min(all[i + 1].start - .02, L.end + .9) : TM.duration - .15 }; });
const S = i => LINES[i].s, DUR = TM.duration;
const BEATS = TM.beats.length ? TM.beats : Array.from({ length: 200 }, (_, i) => TM.beatOffset + i * 60 / TM.bpm);
const beat = (t, d = 6) => { let b = 0; for (const x of BEATS) if (x <= t) b = x; else break; return b || BEATS[0] <= t ? Math.exp(-(t - b) * d) : 0; };
const beatPos = t => (t - TM.beatOffset) * TM.bpm / 60; // whole numbers land on the beat
const wordAt = (l, w) => LINES[l].words[w];
const blinkAt = (t, c, d = .13) => 1 - Math.exp(-(((t - c) / d) ** 2) * 2.2);

// stage light: keeps only a warm strip visible
function band(y, h, a = .985) { g.fillStyle = vgrad([[0, hexA(C.ink, a)], [clamp((y - h) / H), hexA(C.ink, a * .97)], [clamp((y - h * .55) / H), hexA(C.ink, 0)], [clamp((y + h * .5) / H), hexA(C.ink, 0)], [clamp((y + h) / H), hexA(C.ink, a * .97)], [1, hexA(C.ink, a)]]); g.fillRect(-50, -50, W + 100, H + 100); }
function motes(t, n, col, v = 40, seed = 0) { for (let i = 0; i < n; i++) { const x = hash(i + seed) * W + noise(t * .4 + i, 3) * 60, y = H - ((hash(i + seed + 40) * H + t * v * (.5 + hash(i + 9))) % (H + 60)); glow(x, y, 7 + 15 * hash(i + 71), col, .25 + .5 * hash(i + 5) * (.6 + .4 * Math.sin(t * 3 + i))); } }

// ---- 1-3: the eyes. Both eyes -> whip to one -> pan across to the other -> fall through the pupil ----
function sEyes(t) {
  const EY = 740, F = 820, off = .355 * F, bk = beat(t), z0 = ss(S(1) - .3, S(1) + .22, t), z1 = ss(S(2) - .5, S(2) + .3, t), dive = inCubic((t - (S(3) - .55)) / .6);
  const mix = (a, b, c) => lerp(lerp(a, b, z0), c, z1), a1 = wordAt(0, 2), a2 = wordAt(0, 3), punch = Math.exp(-Math.max(0, t - a1.s) * 5) * (t >= a1.s) + Math.exp(-Math.max(0, t - a2.s) * 5) * (t >= a2.s);
  const open = Math.min(outBack((t - (S(0) - .15)) / .3), blinkAt(t, a1.s - .05), blinkAt(t, a2.s - .05), blinkAt(t, S(1) - .06, .11), blinkAt(t, lerp(S(1), S(2), .55)), blinkAt(t, wordAt(2, 5).s));
  const talk = ss(S(1), S(1) + .25, t) * (1 - z1), lx = talk * Math.sin((t - S(1)) * 2.6) * .6, ly = z1 * .35 - talk * .25;
  const z = (1 + .05 * ss(0, S(1), t) + punch * .06 + bk * .008) * mix(1, 1.62, 2.02) * (1 + .03 * z1 * (t - S(2))) * (1 + dive * 16), cx = mix(W / 2, W / 2 - off, W / 2 + off), cy = mix(EY, EY - .02 * F, EY - .02 * F);
  const refl = ss(a2.s + .05, a2.s + .35, t) * (1 - z1);
  fillBg(C.ink);
  g.save(); g.translate(W / 2, mix(EY, 765, 780)); g.scale(z, z); g.translate(-cx, -cy);
  at(W / 2, EY, F, 0, () => herFace({ t, open, lx, ly, body: false, eyeOpts: { pupil: .19 + bk * .02 + z1 * .02 + refl * .035, glowA: .16 + .16 * bk + punch * .3, star: t, lash: 1,
    inPupil: refl ? () => { g.globalAlpha = refl; glow(0, .5, 1.3, '#f2a040', .8); at(0, .98, 1.5, 0, () => him({ hip: [0, -.42], neck: [.02, -.76], head: [.03, -.945], tilt: Math.sin(t * 5) * .08, kF: [.05, -.2], fF: [.07, 0], kB: [-.05, -.2], fB: [-.07, 0], eF: [.17, -.8], hF: [.22 + Math.sin(t * 9) * .05, -1.0], eB: [-.13, -.6], hB: [-.12, -.42] })); g.globalAlpha = 1; } : null } }));
  g.restore();
  const by = mix(EY - 15, 775, 790), bh = mix(450, 585, 640); if (!dive) band(by, bh); else { g.globalAlpha = 1 - dive; band(by, bh); g.globalAlpha = 1; }
  // her eye "says something": little doodles pour out of the pupil
  if (talk > .01) for (let i = 0; i < 24; i++) { const a = t - S(1) - .1 - i * .13; if (a < 0 || a > 2.1) continue; const an = -Math.PI / 2 + (hash(i + 3) - .5) * 2.5, d = 60 + a * (210 + 200 * hash(i + 8)), x = W / 2 + Math.cos(an) * d + Math.sin(a * 4 + i) * 18, y = 745 + Math.sin(an) * d * 1.2;
    g.globalAlpha = Math.min(1, a * 4) * (1 - ss(1.3, 2.1, a)) * talk; at(x, y, (30 + 32 * hash(i + 2)) * outBack(a / .35), Math.sin(a * 3 + i) * .35, () => doodle(i % 5, i % 3 ? C.cream : C.gold)); g.globalAlpha = 1; }
  // tiny him, reading on the lash line
  if (z1 > 0 && dive < .6) { const k = ss(S(2) - .15, S(2) + .3, t), jump = ss(S(3) - .75, S(3) - .3, t), bob = Math.sin(t * 2.2) * .01;
    at(lerp(625, 545, jump), 1108 + (1 - outBack(k)) * 460 - Math.sin(jump * Math.PI) * 190 - jump * 210, 370 * k * (1 - dive) * (1 - jump * .55), jump * .8, () => {
      him({ hip: [0, 0], neck: [.03, -.34], head: [.09, -.51 + bob], tilt: .28 + bob * 3, kF: [.26, -.13], fF: [.31 + Math.sin(t * 3) * .02, .2], kB: [.22, -.08], fB: [.22 - Math.sin(t * 3) * .02, .23], eF: [.12, -.17], hF: [.3, -.24], eB: [.16, -.16], hB: [.34, -.24], toe: [.08, .02] });
      if (jump < .2) { glow(.36, -.32, .36, C.gold, .5 + .15 * bk); blob([[.2, -.33], [.33, -.25], [.46, -.34], [.45, -.2], [.33, -.13], [.21, -.2]], C.cream, 4);
        for (const w of [3, 5, 7]) { const u = clamp((t - wordAt(2, w).s) / .42); if (u > 0 && u < 1) { const px = .33 + .13 * Math.cos(Math.PI * u), py = -.09 * Math.sin(Math.PI * u); blob([[.33, -.25], [px, -.34 + py], [px, -.2 + py], [.33, -.13]], '#e2c79c', 3); } } // page turns
        brush([[.33, -.255], [.33, -.14]], .008, '#a8651a', 4); brush([[.2, -.2], [.33, -.125], [.46, -.2]], .014, C.red, 6); } });
    for (let i = 0; i < 9; i++) { const a = ((t - S(2)) * .55 + i / 9) % 1; if (t < S(2) + .2 || jump) continue; at(765 + Math.sin(a * 6 + i) * 70 + a * 60, 1010 - a * 420, 22 + 16 * hash(i), Math.sin(a * 5 + i) * .5, () => { g.globalAlpha = Math.sin(a * Math.PI) * .9; doodle(i % 5, C.gold); g.globalAlpha = 1; }); } }
  if (dive > .5) { g.globalAlpha = ss(.5, .95, dive); fillBg('#080406'); g.globalAlpha = 1; }
}
function doodle(k, col) { g.lineWidth = .11; g.lineCap = g.lineJoin = 'round'; g.strokeStyle = g.fillStyle = col;
  if (k == 0) { heartPath(.6); g.stroke(); } else if (k == 1) { g.beginPath(); g.ellipse(-.25, .45, .24, .17, -.4, 0, TAU); g.fill(); g.beginPath(); g.moveTo(-.03, .4); g.lineTo(-.03, -.65); g.quadraticCurveTo(.4, -.5, .38, -.1); g.stroke(); }
  else if (k == 2) { g.beginPath(); for (let i = 0; i < 60; i++) { const a = i / 6, r = i / 90; g.lineTo(Math.cos(a) * r, Math.sin(a) * r); } g.stroke(); }
  else if (k == 3) { g.beginPath(); for (let i = 0; i < 4; i++) { const a = i * Math.PI / 4; g.moveTo(Math.cos(a) * .6, Math.sin(a) * .6); g.lineTo(-Math.cos(a) * .6, -Math.sin(a) * .6); } g.stroke(); }
  else { g.beginPath(); g.moveTo(-.7, .1); g.quadraticCurveTo(-.45, -.5, -.2, .05); g.quadraticCurveTo(.05, .5, .25, 0); g.quadraticCurveTo(.45, -.4, .7, .1); g.stroke(); } }

// ---- 4: drowning inside her eye ----
function sDrown(t) {
  const k = (t - S(3)) / (S(4) - S(3)), bk = beat(t), inn = ss(-.06, .16, k);
  fillBg(vgrad([[0, '#2d6f6c'], [.3, '#16474f'], [.65, '#0b2530'], [1, '#050d14']]));
  // the surface above is her iris
  const R = lerp(620, 330, outCubic(k * 1.1)), cy = lerp(700, 250, outCubic(k * 1.1));
  g.save(); g.translate(W / 2, cy); g.scale(1.25, .62); g.rotate(t * .12); g.globalAlpha = .95; g.drawImage(irisTex, -R, -R, 2 * R, 2 * R); g.globalAlpha = 1; g.fillStyle = '#ffe9b8'; g.beginPath(); g.arc(0, 0, R * .37, 0, TAU); g.fill(); g.restore();
  glow(W / 2, cy, R * 1.9, '#ffc060', .55 + .15 * bk);
  g.save(); g.globalCompositeOperation = 'lighter'; for (let i = 0; i < 11; i++) { const a = -.62 + i * .124 + noise(t * .35 + i, 8) * .05, w = 28 + 60 * hash(i), l = 1700; const G = g.createLinearGradient(0, cy, 0, cy + l); G.addColorStop(0, hexA('#ffd890', .2 * (.5 + .5 * hash(i + 4)))); G.addColorStop(1, hexA('#3aa0a0', 0)); g.fillStyle = G; g.beginPath(); g.moveTo(W / 2 + a * 420 - 14, cy); g.lineTo(W / 2 + a * 420 + 14, cy); g.lineTo(W / 2 + a * l + w, cy + l); g.lineTo(W / 2 + a * l - w, cy + l); g.fill(); } g.restore();
  // lashes sway like seaweed
  for (let i = 0; i < 30; i++) { const s = i % 2 ? 1 : -1, u = Math.floor(i / 2) / 14, x = s > 0 ? W + 25 - u * 370 : -25 + u * 370, h = (980 - u * 760) * (.75 + .4 * hash(i)), sw = Math.sin(t * 1.5 + i * .7) * 60;
    brush([[x, H + 30], [x - s * 30 + sw * .2, H - h * .35], [x - s * (70 - u * 40) + sw * .6, H - h * .7], [x - s * (20 + 90 * hash(i + 2)) + sw, H - h]], q => 17 * (1 - q) + 1, i % 3 ? '#060d12' : '#0c1c24', 9); }
  const y = lerp(560, 1010, outCubic(k)) + Math.sin(t * 1.7) * 14, a = Math.sin(t * 2) * .05;
  glow(W / 2, y - 60, 420, '#5fc0b0', .22);
  at(W / 2 + 10 + Math.sin(t * 1.1) * 16, y, 560 * lerp(.7, 1, inn), -.25 + k * .2 + Math.sin(t * .9) * .05, () => him({ hip: [0, .06], neck: [-.13, -.22], bend: .05, head: [-.22, -.38], tilt: -.55, shut: 1, kF: [.25, .02 + a], fF: [.36, -.28 + a], kB: [.24, .14 - a], fB: [.48, .0 - a], eF: [.0, -.42 + a], hF: [.1, -.64 + a], eB: [-.32, -.42 - a], hB: [-.3, -.68 - a], toe: [.05, -.05] }));
  for (let i = 0; i < 46; i++) { const p = (hash(i) + t * (.16 + .22 * hash(i + 3))) % 1, c = i < 24, x = (c ? W / 2 - 110 + 220 * hash(i + 6) : W * hash(i + 6)) + Math.sin(t * 3 + i) * 16, Y = c ? y - 90 - p * 900 : H - p * H, r = 4 + 17 * hash(i + 11) ** 2;
    g.globalAlpha = Math.sin(p * Math.PI) * .85; g.strokeStyle = '#d6f5e6'; g.lineWidth = 2.4; g.beginPath(); g.arc(x, Y, r, 0, TAU); g.stroke(); g.fillStyle = 'rgba(230,255,245,.85)'; g.beginPath(); g.arc(x - r * .35, Y - r * .35, r * .2, 0, TAU); g.fill(); g.globalAlpha = 1; }
  if (inn < 1) { g.globalAlpha = 1 - inn; fillBg('#080406'); g.globalAlpha = 1; }
}

// ---- 5: mriga nayni, the doe-eyed ----
function marigold(x, y, r, k, sd = 0) { if (k <= 0) return; at(x, y, r * outBack(k), sd, () => { for (let q = 3; q > 0; q--) for (let i = 0; i < 9 + q * 2; i++) { const a = i / (9 + q * 2) * TAU + q; g.fillStyle = ['#ffd45c', '#f2a42e', '#d9701e'][q - 1]; g.beginPath(); g.ellipse(Math.cos(a) * q * .27, Math.sin(a) * q * .27, .24, .17, a, 0, TAU); g.fill(); } }); }
function sDeer(t) {
  const k = t - S(4), bk = beat(t), gr = ss(wordAt(4, 1).s - .15, wordAt(4, 1).s + 1.0, t);
  fillBg(vgrad([[0, '#12343a'], [.55, '#1d4f50'], [1, '#0a1c22']]));
  const cy = 780; g.save(); g.translate(W / 2, cy); g.rotate(t * .06); for (let i = 0; i < 36; i++) { g.rotate(TAU / 36); g.fillStyle = hexA(C.gold, i % 2 ? .1 : .2); g.beginPath(); g.moveTo(-16, -470); g.lineTo(16, -470); g.lineTo(i % 2 ? 40 : 58, -1500); g.lineTo(i % 2 ? -40 : -58, -1500); g.fill(); } g.restore();
  g.fillStyle = '#e59a2c'; g.beginPath(); g.arc(W / 2, cy, 455 + bk * 12, 0, TAU); g.fill(); g.fillStyle = '#f4c057'; g.beginPath(); g.arc(W / 2, cy, 415 + bk * 8, 0, TAU); g.fill();
  for (let i = 0; i < 18; i++) { const s = i % 2 ? 1 : -1, y = 720 + (i >> 1) * 155, x = W / 2 + s * (520 - 30 * hash(i)); at(x, y, 1, s * (-.5 + Math.sin(t * 1.3 + i) * .05), () => { for (let j = 0; j < 7; j++) { const X = -s * j * 36, Y = -j * 26; blob([[X, Y], [X - s * 20 + 26, Y - 62], [X - s * 14, Y - 128], [X - s * 20 - 26, Y - 62]], i % 3 ? '#0d2a2e' : '#143d3e', 5); } }); }
  const sc = 372 * (1 + k * .018), fy = 960 + Math.sin(t * 1.3) * 6;
  at(W / 2, fy, sc, Math.sin(t * .9) * .018, () => {
    // antlers draw themselves
    for (const s of [1, -1]) at(0, 0, [s, 1], 0, () => { const A = [[.3, -1.1], [.42, -1.42], [.72, -1.62], [.82, -1.95], [.68, -2.2]];
      brush(A, u => .06 * (1 - u * .72), '#5a2c1a', 12, gr); brush(A.map(([x, y]) => [x - .014, y]), u => .018 * (1 - u * .6), '#d08a4a', 12, gr);
      for (const [p, d] of [[[[.42, -1.42], [.34, -1.62], [.4, -1.8]], .3], [[[.72, -1.62], [.95, -1.66], [1.08, -1.82]], .5], [[[.82, -1.95], [1.0, -2.05], [1.05, -2.2]], .7]]) brush(p, u => .038 * (1 - u * .75), '#5a2c1a', 10, clamp((gr - d) / .3)); });
    herFace({ t, open: Math.min(blinkAt(t, wordAt(4, 2).s, .12), blinkAt(t, S(4) + .3, .1)), lx: Math.sin(t * 1.6) * .3, spots: gr, smile: 1, tikka: false, eyeOpts: { pupil: .24, star: t, glowA: .12 + bk * .1 } });
    for (const s of [1, -1]) at(s * .78, -.72, [s * .84, .92], s * (.1 + noise(t * 3 + s, 2) * .1), () => { blob([[-.06, .1], [.18, -.12], [.5, -.24], [.68, -.12], [.42, .1], [.12, .2]], '#8a4a2a'); blob([[.06, .06], [.24, -.06], [.5, -.15], [.58, -.09], [.38, .05], [.14, .11]], '#e8a884'); });
    [[0, -1.17, .17], [.25, -1.12, .14], [-.25, -1.12, .14], [.46, -1.0, .115], [-.46, -1.0, .115], [.68, -1.64, .08], [-.68, -1.64, .08], [.81, -1.94, .065], [-.81, -1.94, .065]].forEach(([x, y, r], i) => marigold(x, y, r, (gr - .1 - i * .08) / .3, i)); });
  g.fillStyle = vgrad([[0, 'rgba(10,18,24,0)'], [.45, 'rgba(10,18,24,.72)'], [1, 'rgba(10,18,24,.9)']], 1290, H); g.fillRect(-50, 1290, W + 100, 700);
  motes(t, 26, C.gold, 60, 4);
}

// ---- 6-7: take my heart / or keep your distance ----
function cityRow(y, seed, col, lit, off) { let x = -260 + off; for (let i = 0; x < W + 260; i++) { const w = 90 + 120 * hash(i + seed), h = 120 + 330 * hash(i + seed + 20); g.fillStyle = col; g.fillRect(x, y - h, w + 2, h + 900); if (hash(i + seed + 2) > .6) g.fillRect(x + w * .3, y - h - 44, 34, 46);
  for (let a = 0; a < 3; a++) for (let b = 0; b < 6; b++) if (hash(i * 31 + a * 7 + b + seed) > .66) { g.fillStyle = hexA(lit, .5 + .4 * hash(a + b + i)); g.fillRect(x + 16 + a * (w - 30) / 3, y - h + 24 + b * 44, 15, 22); } x += w; } }
function sRoofs(t) {
  const bk = beat(t), far = ss(wordAt(6, 0).s, wordAt(6, 1).e + .35, t), off = lerp(-60, 118, outCubic(far)), z = lerp(1.1, .98, far) , give = outBack((t - wordAt(5, 0).s) / .5);
  fillBg(vgrad([[0, '#0a1a22'], [.45, '#1a434a'], [.72, '#a8442c'], [.86, '#5a1420'], [1, '#1a0a10']]));
  for (let i = 0; i < 70; i++) { g.fillStyle = hexA(C.cream, .3 + .6 * hash(i + 2) * (.6 + .4 * Math.sin(t * 3 + i))); g.beginPath(); g.arc(hash(i) * W, hash(i + 90) * 900, 1.2 + 2.2 * hash(i + 6), 0, TAU); g.fill(); }
  // the moon is her eye, and it watches him
  glow(W / 2, 760, 560, '#f0b060', .42 + bk * .1);
  at(W / 2, 760, 245, 0, () => { g.fillStyle = '#f7e3bc'; g.beginPath(); g.arc(0, 0, 1.05, 0, TAU); g.fill(); g.save(); g.beginPath(); g.arc(0, 0, 1.05, 0, TAU); g.clip(); at(0, .1, .84, 0, () => eye({ open: Math.min(1, blinkAt(t, S(6) - .05), blinkAt(t, S(5) + .9)), lx: lerp(-.8, .0, far) + Math.sin(t) * .1, ly: .55, noBrow: true, star: t })); g.restore(); });
  cityRow(1330, 3, '#123038', C.gold, noise(t * .1) * 10); cityRow(1470, 47, '#0b1f27', C.gold, noise(t * .1, 4) * 20);
  g.save(); g.translate(W / 2, 1400); g.scale(z, z); g.translate(-W / 2, -1400);
  const RY = 1490, Lx = 275 - off, Rx = W - 285 + off;
  for (const [x, s] of [[Lx, -1], [Rx, 1]]) { g.fillStyle = '#0d141b'; g.fillRect(s < 0 ? x - 900 : x - 150, RY, 1050, 1200); g.fillStyle = '#c8553a'; g.fillRect(s < 0 ? x - 900 : x - 158, RY - 10, 1058, 14);
    for (let i = 0; i < 9; i++) { g.fillStyle = hexA('#1e2c35', .9); g.fillRect((s < 0 ? x + 95 - i * 85 : x - 110 + i * 85), RY + 70, 46, 74); if (hash(i + s) > .4) { g.fillStyle = hexA(C.gold, .75); g.fillRect((s < 0 ? x + 95 - i * 85 : x - 110 + i * 85) + 5, RY + 75, 36, 64); } } }
  const br = Math.sin(t * 2.4) * .008, hx = Lx + 150 * give + 8, hy = RY - 262 + Math.sin(t * 3) * 7, herH = [Rx - 118, RY - 205];
  at(Lx, RY - 14, 400, 0, () => him({ hip: [0, -.42], neck: [.02, -.76 + br], head: [.05, -.945 + br], tilt: -.08, kF: [.06, -.2], fF: [.02, 0], kB: [-.08, -.2], fB: [-.13, 0], eF: [.13, -.63], hF: [.17 + .13 * give, -.64], eB: [.1, -.6], hB: [.15 + .13 * give, -.6] }));
  // red thread of fate from his heart to her hand
  const mid = [(hx + herH[0]) / 2, Math.max(hy, herH[1]) + lerp(170, 6, far) + Math.sin(t * 8) * 9 * far]; brush([[hx, hy + 30], [lerp(hx, mid[0], .55), lerp(hy, mid[1], .85)], mid, [lerp(mid[0], herH[0], .45), lerp(mid[1], herH[1], .3)], herH], u => 3.4, C.red, 14, ss(wordAt(5, 1).s, wordAt(5, 2).e, t));
  at(Rx, RY - 14 - 44, 440, 0, () => herSmall(t, { hand: [-.268, -.345] }));
  glow(hx, hy, 190 + bk * 80, C.red, .75); at(hx, hy, 42 * give * (1 + bk * .22), -.1, () => { heartPath(1); g.fillStyle = C.red; g.fill(); g.fillStyle = 'rgba(255,200,180,.75)'; g.beginPath(); g.ellipse(-.42, -.36, .17, .11, -.6, 0, TAU); g.fill(); });
  g.restore();
  g.fillStyle = vgrad([[0, 'rgba(10,22,28,0)'], [1, 'rgba(10,8,12,.9)']], 1500, H); g.fillRect(0, 1500, W, 420);
}

// ---- 8-9: be my cure / my aching pulse ----
const ecg = u => { const p = ((u % 1) + 1) % 1, b = (c, w, h) => h * Math.exp(-(((p - c) / w) ** 2)); return b(.3, .035, 14) + b(.43, .013, -30) + b(.47, .016, 205) + b(.51, .015, -88) + b(.68, .05, 26); };
function sPulse(t) {
  const bk = beat(t, 5), ac = ss(S(8) - .1, S(8) + .3, t), k = t - S(7);
  fillBg(vgrad([[0, '#14080e'], [.5, lerp(0, 1, ac) > .5 ? '#6e1620' : '#571420'], [1, '#12070c']]));
  const push = lerp(1, 1.24, outCubic((t - (S(8) - .06)) / .45)); g.save(); g.translate(W / 2, 1370); g.scale(push, push); g.translate(-W / 2, -1370);
  for (let i = 0; i < 3; i++) { const b = ((beatPos(t) + i) / 3) % 1; g.strokeStyle = hexA(C.red, (1 - b) * .5); g.lineWidth = 5; at(W / 2, 1440, 120 + b * 1080, 0, () => { g.lineWidth = .012; heartPath(1); g.stroke(); }); }
  const sc = 335 * (1 + .012 * bk + k * .01);
  at(W / 2, 905, sc, Math.sin(t * .8) * .015, () => hisFace({ t, open: ac ? Math.max(.0, .0) : Math.min(1, blinkAt(t, S(7) + .5, .14)) * .72 * (1 - ss(S(8) - .3, S(8) - .05, t)), ly: .5, lx: .1, brow: -.05 }));
  // x-ray heart
  const hx = W / 2 + 0, hy = 1500; glow(hx, hy, 420 + bk * 200, C.red, .85); glow(hx, hy, 190, '#ffb070', .5 * bk + .2);
  at(hx, hy, 118 * (1 + bk * .13), .04, () => { heartPath(1); g.fillStyle = '#e23b30'; g.fill(); g.save(); heartPath(1); g.clip(); g.fillStyle = 'rgba(90,10,24,.5)'; g.beginPath(); g.ellipse(.62, .3, .72, 1.1, .3, 0, TAU); g.fill(); g.fillStyle = 'rgba(255,205,180,.75)'; g.beginPath(); g.ellipse(-.5, -.36, .2, .12, -.6, 0, TAU); g.fill(); g.restore();
    const crack = [[.08, -.44], [-.1, -.2], [.14, .02], [-.06, .28], [.07, .55]], cu = ss(S(7), S(7) + .4, t); limbPart(crack, cu);
    // stitches: the cure
    for (let i = 0; i < 5; i++) { const st = clamp((t - wordAt(7, 4).s) / .7 * 5 - i); if (st > 0) { const y = -.33 + i * .2, x = (i % 2 ? -.02 : .03); limb([[x - .19, y - .03], [x - .19 + .38 * st, y - .03 + .06 * st]], .055, C.cream); } } });
  // ECG runs across the whole frame, then curls into an eye
  const Y = 1500, sp = beatPos(t) + .786; g.save(); g.globalCompositeOperation = 'lighter'; for (const [w, a] of [[26, .1], [12, .25], [5, 1]]) { g.lineWidth = w; g.lineJoin = 'round'; g.strokeStyle = hexA('#ffdcb0', a); g.beginPath(); for (let x = -10; x <= W + 10; x += 3) { const head = clamp(1 - Math.abs(x - W / 2) / 170); const y = Y - ecg(x / 430 - sp) * (1 - head * .0) * lerp(.75, 1.15, ac); x < 0 ? g.moveTo(x, y) : g.lineTo(x, y); } g.stroke(); } g.restore();
  g.restore(); motes(t, 22, '#ff6a4a', 70, 12);
}
function limbPart(p, u) { if (u > 0) { const c = curve(p, 6); poly(c.slice(0, Math.max(2, Math.ceil(c.length * u))), false); g.lineWidth = .07; g.lineJoin = 'miter'; g.strokeStyle = '#2a060e'; g.stroke(); } }

// ---- 10: don't let me drink from your eyes ----
function sGlass(t) {
  const L = LINES[9], bk = beat(t), k = clamp((t - L.s) / (L.out - L.s)), fill = ss(L.s + .45, L.end + .3, t), pour = ss(L.s + .1, L.s + .5, t);
  fillBg(vgrad([[0, '#0b1c24'], [.5, '#173e45'], [.78, '#0f2a32'], [1, '#081318']]));
  glow(W / 2, 1250, 760, '#d9822a', .38);
  g.fillStyle = '#3a1a16'; g.fillRect(0, 1287, W, 680); g.fillStyle = '#5c2a1e'; g.fillRect(0, 1287, W, 12); for (let i = 0; i < 20; i++) brush([[0, 1340 + i * 30], [W * .4, 1334 + i * 30 + 8 * hash(i)], [W, 1342 + i * 30]], 2, 'rgba(20,6,6,.5)', 6);
  const top = 770, bot = 1295, wt = 262, wb = 185, wid = y => lerp(wt, wb, (y - top) / (bot - top)), lev = lerp(bot - 26, top + 78, fill), wave = x => Math.sin(x * .017 + t * 5) * 9 * (1 - k * .4) + Math.sin(x * .031 - t * 7) * 5;
  const eyeY = 418;
  // stream
  if (pour) { const e = lerp(eyeY + 60, lev, pour); g.save(); g.globalCompositeOperation = 'source-over'; brush([[W / 2, eyeY + 60], [W / 2 + noise(t * 3) * 7, (eyeY + e) / 2], [W / 2 + noise(t * 4, 2) * 6, e]], u => 25 - 9 * u + Math.sin(u * 22 - t * 26) * 3, '#e08a22', 16); brush([[W / 2 - 7, eyeY + 70], [W / 2 - 6, e - 10]], 5, '#ffdf98', 10); g.restore(); }
  // tea + him floating
  g.save(); poly([[W / 2 - wt + 14, top], [W / 2 + wt - 14, top], [W / 2 + wb - 12, bot - 22], [W / 2 - wb + 12, bot - 22]]); g.clip();
  g.beginPath(); g.moveTo(0, H); for (let x = 200; x <= 900; x += 10) g.lineTo(x, lev + wave(x) - 12); g.lineTo(W, H); g.closePath(); g.fillStyle = '#8a3f12'; g.fill();
  g.restore();
  const bx = W / 2 + 40 + Math.sin(t * 1.6) * 22; at(bx, lev + wave(bx) - 18, 315, Math.sin(t * 2.1) * .07, () => him({ hip: [.02, .03], neck: [-.27, -.07], head: [-.43, -.15], tilt: -1.0, shut: t > L.s + 1.4, kF: [.24, -.13], fF: [.34, .06], kB: [.2, -.03], fB: [.42, .05], eF: [-.15, -.24], hF: [-.3, -.35 + Math.sin(t * 3) * .03], eB: [-.36, .06], hB: [-.5, .1], toe: [.03, -.07] }));
  g.save(); poly([[W / 2 - wt + 14, top], [W / 2 + wt - 14, top], [W / 2 + wb - 12, bot - 22], [W / 2 - wb + 12, bot - 22]]); g.clip();
  g.beginPath(); g.moveTo(0, H); for (let x = 200; x <= 900; x += 10) g.lineTo(x, lev + wave(x + 60) + 14); g.lineTo(W, H); g.closePath(); g.fillStyle = vgrad([[0, 'rgba(240,160,50,.93)'], [.5, 'rgba(196,98,24,.96)'], [1, 'rgba(110,44,14,1)']], lev, bot); g.fill();
  for (let i = 0; i < 26; i++) { const p = (hash(i) + t * .5 * (.4 + hash(i + 5))) % 1, y = bot - p * (bot - lev); g.fillStyle = 'rgba(255,220,150,.5)'; g.beginPath(); g.arc(W / 2 - 220 + 440 * hash(i + 8), y, 2 + 7 * hash(i + 2), 0, TAU); g.fill(); } g.restore();
  // cutting-chai glass
  g.strokeStyle = 'rgba(235,250,245,.75)'; g.lineWidth = 6; poly([[W / 2 - wt, top], [W / 2 - wb, bot], [W / 2 + wb, bot], [W / 2 + wt, top]], false); g.stroke();
  g.beginPath(); g.ellipse(W / 2, top, wt, 26, 0, 0, TAU); g.lineWidth = 5; g.stroke(); g.fillStyle = 'rgba(235,250,245,.35)'; g.fillRect(W / 2 - wb + 4, bot - 22, 2 * wb - 8, 20);
  for (let i = 1; i < 8; i++) { const u = i / 8 * 2 - 1; g.strokeStyle = `rgba(255,255,255,${i % 2 ? .2 : .1})`; g.lineWidth = i % 2 ? 9 : 5; g.beginPath(); g.moveTo(W / 2 + u * wid(970), 970); g.lineTo(W / 2 + u * wid(bot - 30), bot - 30); g.stroke(); }
  brush([[W / 2 - wt + 36, top + 50], [W / 2 - wt + 52, 950], [W / 2 - wb + 14, 1225]], 11, 'rgba(255,255,255,.42)', 10);
  // the eye above
  at(W / 2, eyeY, 300 * (1 + bk * .015), 0, () => eye({ open: Math.min(outBack((t - L.s + .1) / .3), blinkAt(t, wordAt(9, 1).s + .5)), ly: .8, star: t, glowA: .3 + bk * .2, noBrow: true, pupil: .2 }));
  for (let i = 0; i < 12; i++) { const p = (t * 1.6 + hash(i)) % 1; if (fill > .02) { const a = -Math.PI * (.15 + .7 * hash(i + 4)); g.globalAlpha = 1 - p; g.fillStyle = '#ffc860'; g.beginPath(); g.arc(W / 2 + Math.cos(a) * p * 130, lev - 6 + Math.sin(a) * p * 120 + p * p * 90, 7 * (1 - p * .5), 0, TAU); g.fill(); g.globalAlpha = 1; } }
}

// ---- 11-12: smoke, and only you ----
function sSmoke(t) {
  const bk = beat(t), k = t - S(10), form = ss(S(11) - .3, S(11) + 1.0, t), end = ss(DUR - .5, DUR - .06, t);
  fillBg(vgrad([[0, '#0a161c'], [.55, '#12303a'], [1, '#0a1218']]));
  glow(620, 700, 900, '#8a2a24', .55); glow(760, 1300, 500, '#e08a3a', .22);
  const z = 1 + k * .012; g.save(); g.translate(W / 2, H / 2); g.scale(z, z); g.translate(-W / 2, -H / 2);
  const lx = 478, ly = 1212, out = clamp((t - S(10) + .15) / 1.5);
  // smoke leaves his lips and climbs
  const spine = u => [lx + Math.sin(u * 3.1) * 290 - u * 260 + Math.sin(u * 5 + t * .5) * 45 * u, ly - 20 * u - u ** 1.25 * 1180];
  silk(spine, t, { n: 64, spread: 330, a: .13, grow: out, seed: 1 }); silk(spine, t * 1.15 + 4, { n: 40, spread: 210, col: '#ff9a5a', a: .13, grow: out, seed: 6 });
  for (let i = 0; i < 15; i++) { const p = (hash(i) + t * .11) % 1; if (p > out) continue; const [x, y] = spine(p); g.save(); g.globalCompositeOperation = 'lighter'; const r = 90 + 330 * p, G = g.createRadialGradient(x, y, 0, x, y, r); G.addColorStop(0, `rgba(210,170,150,${.13 * Math.sin(p * Math.PI)})`); G.addColorStop(1, 'rgba(210,170,150,0)'); g.fillStyle = G; g.fillRect(x - r, y - r, 2 * r, 2 * r); g.restore(); }
  // she condenses out of it
  if (form > 0) { const o = Math.min(outBack((t - wordAt(11, 1).s) / .4), blinkAt(t, wordAt(11, 3).s + .3)) * (1 - end);
    const c = sSmoke.c || (sSmoke.c = Object.assign(document.createElement('canvas'), { width: W, height: 1300 })), old = g; g = c.getContext('2d'); g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1; g.clearRect(0, 0, W, 1300);
    at(600, 590 + Math.sin(t) * 8, 368, Math.sin(t * .8) * .02, () => herFace({ t, open: clamp(o, 0, 1.05), body: false, hairBack: false, ly: .5, lx: -.25, smile: 1, eyeOpts: { glowA: .35 + bk * .25, star: t } }));
    g.globalCompositeOperation = 'destination-in'; let G = g.createRadialGradient(600, 590, 130, 600, 590, 530 * form + 20); G.addColorStop(0, `rgba(0,0,0,${form})`); G.addColorStop(.5, `rgba(0,0,0,${form * .92})`); G.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = G; g.fillRect(0, 0, W, 1300);
    g = old; g.save(); g.filter = `blur(${((1 - form) * 26).toFixed(1)}px)`; g.drawImage(c, 0, 0); g.restore();
    silk(u => [600 + Math.cos(u * 5.6 - 4.3) * (360 + 30 * Math.sin(t + u * 4)), 560 + Math.sin(u * 5.6 - 4.3) * 440], t, { n: 46, spread: 150, a: .12 * form, seed: 11, col: '#ffd9b8' }); silk(u => [180 + u * 760, 1060 - Math.sin(u * 3.1) * 90 + Math.sin(t + u * 5) * 30], t, { n: 40, spread: 170, a: .1 * form, seed: 15 }); }
  at(250, 1090, 300, .0 + Math.sin(t * 1.1) * .012 - .1, () => hisProfile(t));
  g.restore(); motes(t, 24, '#ffb070', 55, 30);
}

// ---- timeline, lyrics, finishing ----
// kept inside y 230..1590: Instagram's own buttons and caption cover the rest
const LY = [ { y: 1338, size: 148, max: 900 }, { y: 1338, size: 140, max: 900 }, { y: 1388, size: 128, max: 880 }, { y: 1430, size: 150, max: 860 }, { y: 1500, size: 116, max: 1040 }, { y: 345, size: 150, max: 700 }, { y: 345, size: 150, max: 700 },
  { y: 330, size: 116, max: 1000 }, { y: 330, size: 114, max: 1000 }, { y: 1462, size: 122, max: 900 }, { x: 695, y: 1470, size: 122, max: 540 }, { x: 695, y: 1470, size: 114, max: 560 } ];
const grain = (() => Array.from({ length: 6 }, (_, q) => { const c = document.createElement('canvas'); c.width = c.height = 360; const x = c.getContext('2d'), im = x.createImageData(360, 360); for (let i = 0; i < 360 * 360; i++) { const v = 128 + (hash(i * 1.37 + q * 9871) - .5) * 190; im.data.set([v, v, v, 255], i * 4); } x.putImageData(im, 0, 0); return c; }))();
const small = Object.assign(document.createElement('canvas'), { width: W / 6, height: H / 6 });
function lidWipe(k) { // the cut between scenes is a blink; k=1 is fully shut
  if (k <= 0) return; const m = H / 2 - 60, y = lerp(-420, m, k), y2 = lerp(H + 420, m, k); g.fillStyle = '#080407';
  g.beginPath(); g.moveTo(-10, -500); g.lineTo(-10, y + 160 * k); g.quadraticCurveTo(W / 2, y + 160 * k + 330 * k * (1 - k) - 420 * (1 - k), W + 10, y + 160 * k); g.lineTo(W + 10, -500); g.fill();
  g.beginPath(); g.moveTo(-10, H + 500); g.lineTo(-10, y2 - 10); g.quadraticCurveTo(W / 2, y2 + 420 * (1 - k), W + 10, y2 - 10); g.lineTo(W + 10, H + 500); g.fill(); }
const CUTS = [[4, sDeer], [5, sRoofs], [7, sPulse], [9, sGlass], [10, sSmoke]];
function frame(t) {
  g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; g.filter = 'none';
  const lead = .1; let fn = t < S(3) + .04 ? sEyes : sDrown; for (const [l, f] of CUTS) if (t >= S(l) - lead) fn = f;
  g.save(); const b = beat(t, 9) * .006; g.translate(W / 2, H / 2); g.scale(1.004 + b, 1.004 + b); g.translate(-W / 2 + noise(t * .8, 1) * 3, -H / 2 + noise(t * .8, 2) * 3); fn(t); g.restore();
  for (const [l] of CUTS) { const d = t - (S(l) - lead); if (d > -.14 && d < .2) lidWipe(d < 0 ? ss(-.14, -.01, d) : 1 - ss(.02, .2, d)); }
  // bloom
  const sx = small.getContext('2d'); sx.globalCompositeOperation = 'copy'; sx.filter = 'blur(7px) brightness(.85) contrast(1.5)'; sx.drawImage(cv, 0, 0, W / 6, H / 6);
  g.save(); g.globalCompositeOperation = 'screen'; g.globalAlpha = .3; g.imageSmoothingQuality = 'high'; g.drawImage(small, 0, 0, W, H); g.restore();
  const V = g.createRadialGradient(W / 2, H * .5, 620, W / 2, H * .5, 1240); V.addColorStop(0, 'rgba(4,6,10,0)'); V.addColorStop(1, 'rgba(4,6,10,.72)'); g.fillStyle = V; g.fillRect(0, 0, W, H);
  LINES.forEach((L, i) => drawLyric(L, t, { x: W / 2, ...LY[i] }));
  g.save(); g.globalCompositeOperation = 'overlay'; g.globalAlpha = .17; const q = Math.floor(t * 15); g.fillStyle = g.createPattern(grain[q % 6], 'repeat'); g.translate(-(hash(q) * 360 | 0), -(hash(q + 5) * 360 | 0)); g.fillRect(0, 0, W + 360, H + 360); g.restore();
  // last frame is a shut eye, so the reel loops back into the first
  const e = ss(DUR - .22, DUR - .03, t); lidWipe(e); const s0 = 1 - ss(0, .2, t); if (s0) lidWipe(s0 * .5);
}
