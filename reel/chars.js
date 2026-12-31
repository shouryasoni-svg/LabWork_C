// The cast: her eyes, her face, him (portrait, profile and tiny full-body).
const bez = (a, b, c, d, n = 40) => Array.from({ length: n + 1 }, (_, i) => { const t = i / n, m = 1 - t;
  return [0, 1].map(k => m * m * m * a[k] + 3 * m * m * t * b[k] + 3 * m * t * t * c[k] + t * t * t * d[k]); });

const irisTex = (() => { const c = document.createElement('canvas'); c.width = c.height = 900; const x = c.getContext('2d'); x.translate(450, 450);
  let G = x.createRadialGradient(0, 0, 90, 0, 0, 440);
  [[0, '#2a0f08'], [.25, '#8a3d10'], [.5, '#d98a22'], [.72, '#a8520f'], [.9, '#4a1a0a'], [1, '#160706']].forEach(q => G.addColorStop(...q));
  x.fillStyle = G; x.beginPath(); x.arc(0, 0, 440, 0, TAU); x.fill();
  for (let i = 0; i < 620; i++) { const a = hash(i) * TAU, r0 = 130 + hash(i + 999) * 90, r1 = 250 + hash(i + 555) * 165, b = (hash(i + 77) - .5) * .09;
    x.strokeStyle = hash(i + 31) > .42 ? `rgba(255,${170 + hash(i) * 60 | 0},70,${.1 + hash(i + 4) * .38})` : `rgba(50,14,6,${.15 + hash(i + 4) * .4})`;
    x.lineWidth = 1 + hash(i + 12) * 4; x.beginPath(); x.moveTo(Math.cos(a) * r0, Math.sin(a) * r0);
    x.quadraticCurveTo(Math.cos(a + b) * (r0 + r1) / 2, Math.sin(a + b) * (r0 + r1) / 2, Math.cos(a + b * .4) * r1, Math.sin(a + b * .4) * r1); x.stroke(); }
  return c; })();

// Unit eye: inner corner x=-1, outer corner x=1
const LOW = [[1, -.17], [.72, .5], [-.4, .62], [-1, .2]], UP = [[-1, .2], [-.66, -.62], [.3, -1.02], [1, -.17]];
function lids(open) { const lowRev = [...LOW].reverse(); const lo = lowRev.map((p, i) => (i % 3 ? [p[0], p[1] - .06] : p));
  return { up: bez(...UP.map((p, i) => [lerp(lo[i][0], p[0], open), lerp(lo[i][1], p[1], open)])), low: bez(...LOW), full: bez(...UP) }; }
function eye(o) {
  const { open = 1, lx = 0, ly = 0, pupil = .19, lash = 1, male = false, shadow = C.wine, skin = C.skin, glowA = 0, brow = 0, noBrow = false, star = 0 } = o;
  const L = lids(clamp(open, 0, 1.12)), iris = male ? .44 : .5;
  // soft socket shade
  g.save(); g.scale(1, .72); let G = g.createRadialGradient(.05, -.15, .2, .05, -.15, 1.45);
  G.addColorStop(0, hexA(C.wine, male ? .35 : .75)); G.addColorStop(.6, hexA(C.wine, male ? .14 : .3)); G.addColorStop(1, hexA(C.wine, 0)); g.fillStyle = G; g.fillRect(-1.7, -1.8, 3.4, 3.4); g.restore();
  if (open > .03) {
    g.save(); poly(L.up.concat(L.low)); g.clip();
    G = g.createLinearGradient(0, -.7, 0, .55); G.addColorStop(0, '#9c7468'); G.addColorStop(.45, '#f3e2d0'); G.addColorStop(1, '#e8c8b4'); g.fillStyle = G; g.fillRect(-1.1, -1.1, 2.2, 1.9);
    g.fillStyle = 'rgba(190,60,50,.4)'; g.beginPath(); g.arc(-1.0, .2, .17, 0, TAU); g.fill();
    const ix = .0 + lx * .27, iy = -.13 + ly * .16;
    g.drawImage(irisTex, ix - iris * 1.02, iy - iris * 1.02, iris * 2.04, iris * 2.04);
    if (male) { g.fillStyle = 'rgba(30,12,8,.45)'; g.beginPath(); g.arc(ix, iy, iris, 0, TAU); g.fill(); }
    if (glowA) glow(ix, iy + .1, iris * 1.25, '#ffb040', glowA);
    g.fillStyle = '#080406'; g.beginPath(); g.arc(ix, iy, pupil, 0, TAU); g.fill();
    if (o.inPupil) { g.save(); g.beginPath(); g.arc(ix, iy, pupil, 0, TAU); g.clip(); g.translate(ix, iy); g.scale(pupil, pupil); o.inPupil(); g.restore(); }
    // lid shadow, then catchlights
    G = g.createLinearGradient(0, -.72, 0, -.1); G.addColorStop(0, 'rgba(20,5,10,.75)'); G.addColorStop(1, 'rgba(20,5,10,0)'); g.fillStyle = G; g.fillRect(-1.1, -1.1, 2.2, 1.2);
    g.fillStyle = 'rgba(255,250,238,.96)'; g.beginPath(); g.ellipse(ix - .17, iy - .19, .1, .125, -.4, 0, TAU); g.fill();
    g.fillStyle = 'rgba(255,240,214,.6)'; g.beginPath(); g.arc(ix + .2, iy + .2, .05, 0, TAU); g.fill();
    if (star) { g.fillStyle = 'rgba(255,245,220,.9)'; for (let i = 0; i < 5; i++) { const a = i * 1.3 + star * .4, r = iris * (.55 + .3 * hash(i)); g.beginPath(); g.arc(ix + Math.cos(a) * r, iy + Math.sin(a) * r, .012 + .012 * hash(i + 3), 0, TAU); g.fill(); } }
    g.restore();
  }
  // lid skin when lowering
  if (open < .97) { poly(L.full.concat([...L.up].reverse())); G = g.createLinearGradient(0, -.7, 0, .45);
    G.addColorStop(0, male ? C.skinLo : C.wine); G.addColorStop(.55, male ? skin : '#a5372c'); G.addColorStop(1, male ? skin : '#d86a3e'); g.fillStyle = G; g.fill(); }
  // crease
  brush(L.full.filter((_, i) => i % 8 == 0).map(([x, y]) => [x * .97, y - .13 - .05 * (1 - x * x)]), u => .017 * Math.sin(Math.PI * clamp(u)) ** .6, hexA('#3a0f14', .8), 6);
  // lashes
  const drop = 1 - clamp(open);
  if (lash) for (let i = 0; i < 19; i++) { const u = .12 + .88 * i / 18, p = L.up[Math.round(u * 40)], len = (.15 + .36 * u ** 1.5) * lash * (i % 3 ? .78 : 1.12);
      const a0 = -Math.PI / 2 - .55 + u * 1.35, a1 = Math.PI / 2 + .25 - u * .95, ax = lerp(Math.cos(a0), Math.cos(a1), drop), ay = lerp(Math.sin(a0), Math.sin(a1) * .8, drop), m = Math.hypot(ax, ay) || 1;
      const bx = p[0] + ax / m * len, by = p[1] + ay / m * len, cx = p[0] + ax / m * len * .45 + .02 + .11 * u * lash, cy = p[1] + ay / m * len * .36 + .05 * (1 - drop);
      brush([p, [cx, cy], [bx, by]], q => .027 * (1 - q) ** .9 + .001, '#0b0609', 6); }
  // kajal
  const wing = male ? [] : [[1.2, -.36]], us = L.up.filter((_, i) => i % 5 == 0);
  brush(us.concat(wing), u => (male ? .03 : .034) + (male ? .01 : .042) * Math.sin(Math.PI * clamp(u * .85)) * (u < .9 ? 1 : (1 - u) * 10), '#0b0609', 7);
  brush([...L.low].filter((_, i) => i % 5 == 0), u => male ? .009 : .02 * (1 - u * .4), '#0b0609', 6);
  if (!male) for (let i = 0; i < 9; i++) { const p = L.low[4 + i * 2]; brush([p, [p[0] + .03, p[1] + .05], [p[0] + .07 - i * .004, p[1] + .1]], q => .008 * (1 - q), '#0b0609', 4); }
  if (!noBrow) brush(male ? [[-.98, -1.12 + brow], [-.3, -1.13 + brow], [.55, -.98 + brow], [1.25, -.6 + brow]] : [[-.98, -.98 + brow], [-.2, -1.24 + brow], [.55, -1.3 + brow], [1.32, -.93 + brow]],
    u => (male ? .115 : .078) * (1 - u ** 1.6 * .85) * (u < .08 ? .5 + u * 6 : 1), '#1a0c0c', 12);
}

function jhumka(x, y, s, sw) { at(x, y, s, sw, () => {
  g.fillStyle = C.gold; g.beginPath(); g.arc(0, 0, .06, 0, TAU); g.fill(); limb([[0, .05], [0, .14]], .018, C.gold);
  g.beginPath(); g.moveTo(-.13, .34); g.bezierCurveTo(-.13, .1, .13, .1, .13, .34); g.closePath(); g.fill();
  g.fillStyle = '#9a5a14'; g.fillRect(-.13, .29, .26, .022); g.fillStyle = C.red; for (let i = -1; i < 2; i++) { g.beginPath(); g.arc(i * .065, .24, .014, 0, TAU); g.fill(); }
  g.fillStyle = '#ffe2a0'; for (let i = -2; i < 3; i++) { g.beginPath(); g.arc(i * .058, .375 + .012 * Math.sin(i), .02, 0, TAU); g.fill(); } }); }

// Her portrait. Units: face half-width ~0.76, chin at y=1.05
function herFace(o = {}) {
  const { open = 1, lx = 0, ly = 0, t = 0, sway = Math.sin(t * 1.4) * .02, body = true, smile = 0, eyeOpts = {}, hairBack = true } = o;
  if (hairBack) { blob([[0, -1.28], [.62, -1.12], [.98, -.55], [1.02, .2], [1.12 + sway, 1.0], [1.05 + sway * 2, 2.0], [.3, 2.2], [-.3, 2.2], [-1.05 + sway * 2, 2.0], [-1.12 + sway, 1.0], [-1.02, .2], [-.98, -.55], [-.62, -1.12]], C.hair); }
  if (body) {
    blob([[-.26, .7], [.26, .7], [.3, 1.25], [.75, 1.5], [1.3, 1.75], [1.4, 2.6], [-1.4, 2.6], [-1.3, 1.75], [-.75, 1.5], [-.3, 1.25]], '#a85c40');
    blob([[-.27, .8], [.27, .8], [.27, 1.1], [0, 1.28], [-.27, 1.1]], hexA('#5a1f22', .75));
    blob([[-.62, 1.5], [0, 2.0], [.62, 1.5], [1.32, 1.72], [1.5, 2.7], [-1.5, 2.7], [-1.32, 1.72]], C.red);
    brush([[-.64, 1.47], [-.3, 1.8], [0, 1.99], [.3, 1.8], [.64, 1.47]], .035, C.gold, 10);
    for (let i = 0; i < 26; i++) { const x = -1.2 + hash(i) * 2.4, y = 2.02 + hash(i + 50) * .55; g.fillStyle = hexA(C.gold, .8); g.beginPath(); g.arc(x, y, .02, 0, TAU); g.fill(); }
  }
  const face = [[0, -1.02], [.48, -.88], [.73, -.42], [.745, .1], [.63, .54], [.36, .9], [0, 1.06], [-.36, .9], [-.63, .54], [-.745, .1], [-.73, -.42], [-.48, -.88]];
  blob(face, C.skin);
  g.save(); poly(curve(face, 10, true)); g.clip();
  let G = g.createLinearGradient(-.75, 0, .75, 0); G.addColorStop(0, hexA(C.skinLo, .72)); G.addColorStop(.42, hexA(C.skinLo, .06)); G.addColorStop(.75, hexA(C.skinHi, .25)); G.addColorStop(1, hexA(C.skinHi, .6)); g.fillStyle = G; g.fillRect(-1, -1.2, 2, 2.4);
  for (const s of [-1, 1]) { G = g.createRadialGradient(s * .44, .37, 0, s * .44, .37, .3); G.addColorStop(0, 'rgba(214,60,45,.42)'); G.addColorStop(1, 'rgba(214,60,45,0)'); g.fillStyle = G; g.fillRect(-1, -.2, 2, 1.2); }
  if (o.spots) for (const s of [-1, 1]) for (let i = 0; i < 7; i++) { g.fillStyle = hexA(C.cream, .85 * o.spots); g.beginPath(); g.ellipse(s * (.33 + .075 * (i % 4)), .3 + .085 * Math.floor(i / 4) + .02 * (i % 2), .018, .014, 0, 0, TAU); g.fill(); }
  g.restore();
  // nose, nath, lips
  brush([[.055, .1], [.075, .27], [.1, .36], [.045, .42]], u => .012 * u + .002, hexA('#5a1f1c', .85), 8);
  for (const s of [-1, 1]) brush([[s * .035, .425], [s * .07, .4], [s * .1, .42]], .011, hexA('#4a1518', .9), 6);
  brush([[.02, .05], [.012, .2], [.015, .32]], .013, hexA('#ffd0a0', .5), 6);
  g.strokeStyle = C.gold; g.lineWidth = .013; g.beginPath(); g.arc(-.115, .425, .055, .3, 5.4); g.stroke(); glow(-.15, .46, .07, '#ffd070', .7);
  const sm = smile * .03;
  blob([[-.2, .635 - sm], [-.09, .585], [0, .605], [.09, .585], [.2, .635 - sm], [.08, .655], [0, .665], [-.08, .655]], '#7d1a20');
  blob([[-.19, .638 - sm], [0, .668], [.19, .638 - sm], [.1, .735], [0, .75], [-.1, .735]], '#b8302e'); brush([[-.07, .7], [0, .708], [.07, .7]], .009, hexA('#ffb0a0', .6), 6);
  g.fillStyle = C.red; g.beginPath(); g.arc(0, -.31, .042, 0, TAU); g.fill(); g.fillStyle = C.gold; g.beginPath(); g.arc(0, -.395, .013, 0, TAU); g.fill();
  for (const s of [1, -1]) at(s * .355, .0, [s * .268, .268], 0, () => eye({ open, lx: lx * s, ly, ...eyeOpts }));
  // front hair, centre parted
  for (const s of [1, -1]) { at(0, 0, [s, 1], 0, () => {
    blob([[-.02, -1.24], [.42, -1.16], [.86, -.78], [.98, -.1], [.96 + sway * s, .75], [.84 + sway * s, .86], [.79, .25], [.755, -.12], [.64, -.47], [.36, -.71], [0, -.87]], C.hair);
    for (let i = 0; i < 7; i++) { const k = i / 6; brush([[.02, -1.12 - k * .06], [.42 + k * .1, -.93 - k * .16], [.76 + k * .1, -.42 - k * .1], [.83 + k * .1 + sway * s, .5]], .008, hexA(i % 2 ? '#6b3130' : '#3a2226', .75), 9); } }); }
  brush([[.7, -.42], [.66, -.05], [.72, .35], [.66 + sway, .72]], .014, C.hair, 9);
  if (o.tikka !== false) { limb([[0, -1.18], [0, -.74]], .014, C.gold); at(0, -.66, 1, 0, () => { g.fillStyle = C.gold; g.beginPath(); g.arc(0, 0, .065, 0, TAU); g.fill(); g.fillStyle = C.red; g.beginPath(); g.arc(0, 0, .034, 0, TAU); g.fill(); g.fillStyle = C.gold; g.beginPath(); g.arc(0, .1, .02, 0, TAU); g.fill(); }); }
  jhumka(-.79, .32, .95, Math.sin(t * 2.3) * .12); jhumka(.79, .32, .95, Math.sin(t * 2.3 + .5) * .12);
}

// His portrait, same unit system
function hisFace(o = {}) {
  const { open = 1, lx = 0, ly = 0, t = 0, brow = 0 } = o, sk = '#b96a48';
  blob([[-.3, .7], [.3, .7], [.34, 1.3], [-.34, 1.3]], '#7d3a30');
  blob([[-.42, 1.18], [0, 1.42], [.42, 1.18], [1.0, 1.42], [1.5, 1.75], [1.7, 3.6], [-1.7, 3.6], [-1.5, 1.75], [-1.0, 1.42]], C.boyC);
  g.save(); g.beginPath(); g.rect(-1.8, 1, 1.45, 3); g.clip(); blob([[-.42, 1.18], [0, 1.42], [.42, 1.18], [1.0, 1.42], [1.5, 1.75], [1.7, 3.6], [-1.7, 3.6], [-1.5, 1.75], [-1.0, 1.42]], '#a8651a'); g.restore();
  blob([[-.55, 1.1], [-.3, 1.42], [0, 1.52], [.3, 1.42], [.55, 1.1], [.62, 1.35], [.3, 1.68], [0, 1.76], [-.3, 1.68], [-.62, 1.35]], '#c4811f');
  for (const s of [-1, 1]) { blob([[s * .7, -.12], [s * .86, -.16], [s * .86, .16], [s * .72, .3]], '#a4583c'); if (o.strings) limb([[s * .16, 1.66], [s * .17, 1.95], [s * .155, 2.2]], .035, C.cream); }
  const face = [[0, -.98], [.46, -.86], [.69, -.42], [.69, .1], [.59, .52], [.33, .86], [0, 1.0], [-.33, .86], [-.59, .52], [-.69, .1], [-.69, -.42], [-.46, -.86]];
  blob(face, sk); g.save(); poly(curve(face, 10, true)); g.clip();
  let G = g.createLinearGradient(-.75, 0, .75, 0); G.addColorStop(0, hexA(C.skinHi, .45)); G.addColorStop(.45, hexA(C.skinLo, .05)); G.addColorStop(1, hexA('#5a1f24', .7)); g.fillStyle = G; g.fillRect(-1, -1.2, 2, 2.4);
  G = g.createRadialGradient(0, .98, .05, 0, .98, .55); G.addColorStop(0, 'rgba(40,16,18,.3)'); G.addColorStop(1, 'rgba(40,16,18,0)'); g.fillStyle = G; g.fillRect(-1, .3, 2, 1); g.restore();
  brush([[-.05, .02], [-.085, .25], [-.12, .36], [-.03, .42], [.06, .39]], u => .014 * u + .004, hexA('#4a1a1a', .85), 8);
  brush([[-.15, .655], [-.05, .64], [.05, .64], [.15, .655]], .017, '#5e1f20', 8); brush([[-.1, .73], [0, .75], [.1, .73]], .014, hexA('#d98068', .7), 6);
  for (const s of [1, -1]) at(s * .33, .0, [s * .2, .2], 0, () => eye({ open, lx: lx * s, ly, male: true, lash: .45, brow, skin: sk }));
  // messy hair: smooth cap, loose tufts, overlapping fringe locks
  blob([[-.75, .02], [-.86, -.45], [-.8, -.95], [-.44, -1.29], [.05, -1.39], [.52, -1.27], [.84, -.93], [.88, -.45], [.75, .02], [.64, -.5], [0, -.8], [-.64, -.5]], C.hair);
  for (let i = 0; i < 17; i++) { const th = lerp(-3.35, .2, i / 16), bx = Math.cos(th) * .78, by = -.62 + Math.sin(th) * .68, dir = th + lerp(.75, .1, i / 16), l = .24 + .16 * hash(i + 2), sw = Math.sin(t * 2 + i) * .015;
    lock([bx * .9, by * .97], [bx + Math.cos(dir - .5) * l * .5, by + Math.sin(dir - .5) * l * .5], [bx + Math.cos(dir) * l + sw, by + Math.sin(dir) * l], .1); }
  [[-.5, -.72, -.2], [-.3, -.5, -.08], [-.1, -.24, -.2], [.04, -.02, -.06], [.2, .2, -.22], [.36, .4, -.12], [.5, .57, -.26], [.6, .71, -.08]].forEach(([x0, x1, y1], i, all) => {
    const sw = Math.sin(t * 2 + i) * .012; lock([x0 * .55 + .12, -1.12], [x0 + .06, -.66], [x1 + sw, y1], .135);
    if (i == all.length - 1) all.forEach(([x0, x1, y1], i) => brush([[x0 * .55 + .1, -1.16], [x0 + .05, -.72], [x1 + .02 + Math.sin(t * 2 + i) * .012, y1 - .12]], .01, hexA(i % 2 ? '#7a4630' : '#3a2832', .75), 9)); });
}
const lock = (a, b, c, w) => brush([a, b, c], u => w * (u < .45 ? .75 + .25 * Math.sin(u / .45 * Math.PI / 2) : Math.cos((u - .45) / .55 * Math.PI / 2) ** .85) + .001, C.hair, 14);

// Tiny him, posed by joints (units: about 1 tall)
function him(p, o = {}) {
  const { hoodie = C.boyC, line = 1 } = o, leg = '#22333c', sk = C.skin;
  const seg = (a, b, c, w, col) => limb([a, b, c], w, col);
  if (p.kB) { seg(p.hip, p.kB, p.fB, .125, '#182830'); foot(p.kB, p.fB); }
  if (p.eB) { seg(p.neck, p.eB, p.hB, .1, '#b0741c'); g.fillStyle = C.skinLo; g.beginPath(); g.arc(p.hB[0], p.hB[1], .045, 0, TAU); g.fill(); }
  g.fillStyle = leg; g.beginPath(); g.arc(p.hip[0], p.hip[1], .098, 0, TAU); g.fill(); limb([[lerp(p.hip[0], p.neck[0], .3), lerp(p.hip[1], p.neck[1], .3)], [(p.hip[0] + p.neck[0]) / 2 + (p.bend || 0), (p.hip[1] + p.neck[1]) / 2], p.neck], .225, hoodie);
  seg(p.hip, p.kF, p.fF, .135, leg); foot(p.kF, p.fF);
  function foot(k, f) { limb([f, [f[0] + (p.toe?.[0] ?? .07), f[1] + (p.toe?.[1] ?? .01)]], .085, C.cream); }
  const [hx, hy] = p.head; limb([p.neck, [lerp(p.neck[0], hx, .4), lerp(p.neck[1], hy, .4)]], .09, C.skinLo);
  at(hx, hy, 1, p.tilt || 0, () => { limb([[-.05, .13], [.06, .14]], .1, '#c4811f');
    g.fillStyle = sk; g.beginPath(); g.ellipse(.015, .01, .115, .13, 0, 0, TAU); g.fill();
    blob([[-.13, .06], [-.155, -.05], [-.1, -.16], [.03, -.185], [.13, -.13], [.14, -.045], [.09, -.07], [.05, -.035], [0, -.06], [-.05, .0], [-.07, .07]], C.hair, 6);
    g.fillStyle = sk; g.beginPath(); g.arc(-.055, .035, .026, 0, TAU); g.fill();
    if (p.shut) { brush([[.05, .025], [.07, .035], [.095, .025]], .006, C.hair, 5); } else { g.fillStyle = C.hair; g.beginPath(); g.ellipse(.075, .02, .012, .019, 0, 0, TAU); g.fill(); }
    g.fillStyle = 'rgba(210,60,45,.4)'; g.beginPath(); g.arc(.06, .06, .025, 0, TAU); g.fill(); });
  seg(p.neck, p.eF, p.hF, .105, hoodie); g.fillStyle = sk; g.beginPath(); g.arc(p.hF[0], p.hF[1], .048, 0, TAU); g.fill();
}
// Tiny her, standing, dupatta in the wind. Faces left.
function herSmall(t, o = {}) {
  const w = i => Math.sin(t * 2.4 - i) * .05;
  brush([[-.02, -.62], [.2, -.6 + w(0)], [.5, -.5 + w(1) * 1.4], [.82, -.55 + w(2) * 2], [1.05, -.42 + w(3) * 2.4]], u => .035 + .06 * u, hexA(C.gold, .92), 12);
  blob([[-.1, -.62], [.1, -.62], [.13, -.38], [.3, -.02], [.36 + w(1) * .4, .02], [-.27 + w(2) * .4, .02], [-.2, -.1], [-.12, -.38]], C.red);
  brush([[-.26, 0], [0, .02], [.35, .005]], .014, C.gold, 8); limb([[-.06, .01], [-.07, .1], [-.12, .115]], .035, C.skin); limb([[.1, .01], [.1, .1], [.05, .115]], .035, C.skin);
  blob([[.03, -.9], [.13, -.82], [.16 + w(0) * .3, -.6], [.2 + w(1) * .5, -.38], [.1, -.4], [.03, -.62]], C.hair);
  const hand = o.hand || [-.3, -.46]; limb([[-.06, -.57], [-.16, -.47], hand], .06, '#a82a26'); g.fillStyle = C.skin; g.beginPath(); g.arc(hand[0], hand[1], .033, 0, TAU); g.fill();
  limb([[0, -.64], [0, -.7]], .06, C.skinLo); g.fillStyle = C.skin; g.beginPath(); g.ellipse(-.01, -.79, .085, .1, 0, 0, TAU); g.fill();
  blob([[-.07, -.85], [-.03, -.91], [.06, -.91], [.12, -.82], [.1, -.7], [.055, -.74], [.03, -.83], [-.03, -.85]], C.hair, 6);
  g.fillStyle = C.hair; g.beginPath(); g.ellipse(-.055, -.785, .014, .018, 0, 0, TAU); g.fill(); brush([[-.075, -.8], [-.055, -.808], [-.03, -.798]], .005, C.hair, 5);
  g.fillStyle = C.gold; g.beginPath(); g.arc(.035, -.72, .018, 0, TAU); g.fill();
}
// His profile, facing right. Units: head ~2 tall.
function hisProfile(t, o = {}) {
  const sk = '#a85e42';
  blob([[-1.7, 3.2], [-1.5, 1.7], [-.75, 1.22], [-.1, 1.3], [.55, 1.75], [.95, 3.2]], '#b0741c'); blob([[-.75, .55], [-.05, .72], [.1, 1.35], [.35, 1.65], [-.9, 1.55]], '#8a4632');
  blob([[-1.05, 1.1], [-.75, 1.42], [-.1, 1.62], [.42, 1.6], [.38, 1.86], [-.2, 1.92], [-1.0, 1.72], [-1.25, 1.35]], '#d9942a');
  const pr = [[-.6, -.9], [.1, -1.0], [.44, -.82], [.545, -.5], [.55, -.3], [.52, -.17], [.6, -.02], [.735, .15], [.765, .215], [.7, .27], [.59, .29], [.585, .345], [.655, .4], [.645, .445], [.585, .47], [.645, .51], [.62, .575], [.555, .61], [.56, .69], [.56, .8], [.44, .91], [.2, .9], [-.15, .74], [-.5, .5], [-.8, -.2]];
  blob(pr, sk, 6); g.save(); poly(curve(pr, 6, true)); g.clip(); let G = g.createLinearGradient(-.4, 0, .75, 0); G.addColorStop(0, hexA('#4a1a22', .8)); G.addColorStop(.6, hexA('#4a1a22', 0)); G.addColorStop(1, hexA('#ffc08a', .75)); g.fillStyle = G; g.fillRect(-1, -1.2, 2, 2.4); g.restore();
  brush([[.2, -.12], [.33, -.075], [.47, -.13]], .022, '#0b0609', 8); for (let i = 0; i < 5; i++) brush([[.33 + i * .035, -.085 - i * .007], [.37 + i * .038, -.04], [.41 + i * .04, -.03]], q => .01 * (1 - q), '#0b0609', 4);
  brush([[.14, -.34], [.3, -.41], [.51, -.35]], .038, C.hair, 8); brush([[.46, .475], [.53, .455], [.6, .462]], .012, '#4a1518', 6);
  blob([[-.2, -.12], [-.06, -.2], [.02, -.06], [-.05, .14], [-.15, .16]], '#8a4632');
  blob([[.56, -.74], [.48, -1.08], [.1, -1.33], [-.45, -1.33], [-.92, -1.03], [-1.1, -.5], [-1.03, .05], [-.8, .42], [-.46, .5], [-.27, .26], [-.2, .02], [-.15, -.26], [0, -.52], [.3, -.74]], C.hair);
  for (let i = 0; i < 16; i++) { const th = lerp(-1.1, -4.15, i / 15), bx = -.3 + Math.cos(th) * .78, by = -.46 + Math.sin(th) * .86, dir = th - lerp(-.5, .85, i / 15), l = .22 + .17 * hash(i + 4), sw = Math.sin(t * 1.8 + i) * .014;
    lock([bx * .95, by * .95], [bx + Math.cos(dir + .4) * l * .5, by + Math.sin(dir + .4) * l * .5], [bx + Math.cos(dir) * l + sw, by + Math.sin(dir) * l], .1); }
  [[-.12, .02, -.2], [.02, .2, -.34], [.14, .38, -.3], [.26, .56, -.42], [.36, .72, -.5]].forEach(([x0, x1, y1], i, all) => { const sw = Math.sin(t * 1.8 + i) * .014;
    lock([x0 - .16, -1.12], [x0 + .16, -.84], [x1 + sw, y1], .13);
    if (i == all.length - 1) all.forEach(([x0, x1, y1], i) => brush([[x0 - .2, -1.18], [x0 + .13, -.88], [x1 - .02 + Math.sin(t * 1.8 + i) * .014, y1 - .14]], .01, hexA(i % 2 ? '#7a4630' : '#3a2832', .8), 9)); });
  for (let i = 0; i < 6; i++) brush([[-.42 - i * .02, -1.2], [-.7 - i * .035, -.72], [-.88 + i * .07, .0 + i * .05]], .01, hexA(i % 2 ? '#7a4630' : '#3a2832', .75), 9);
}
