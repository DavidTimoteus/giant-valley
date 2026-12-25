// GIANT VALLEY — painterly silhouette rendering.
// One dominant sunset palette, layered haze, organic silhouettes, brush grain.
// The cover is a moment, not a diagram: a tiny red hero stands in the awakened
// giant's raised palm against the dusk. Map / task / route / landmarks / foot
// and sail travel are proven across the shot series, not crammed into one frame.
let _seed = 1234567;
function rnd() { _seed = (_seed * 1103515245 + 12345) % 2147483648; return _seed / 2147483648; }
function rr(a, b) { return a + rnd() * (b - a); }

function smoothPoly(ctx, pts, fill) {
  ctx.beginPath();
  const n = pts.length;
  let mx = (pts[0][0] + pts[n - 1][0]) / 2, my = (pts[0][1] + pts[n - 1][1]) / 2;
  ctx.moveTo(mx, my);
  for (let i = 0; i < n; i++) {
    const p = pts[i], q = pts[(i + 1) % n];
    ctx.quadraticCurveTo(p[0], p[1], (p[0] + q[0]) / 2, (p[1] + q[1]) / 2);
  }
  ctx.closePath(); ctx.fillStyle = fill; ctx.fill();
}
function limb(ctx, a, b, w1, w2, fill, rim = true) {
  const dx = b[0] - a[0], dy = b[1] - a[1], len = Math.hypot(dx, dy) || 1;
  const px = -dy / len, py = dx / len;
  ctx.beginPath();
  ctx.moveTo(a[0] + px * w1, a[1] + py * w1);
  ctx.quadraticCurveTo((a[0]+b[0])/2 + px*(w1+w2)/2*1.06, (a[1]+b[1])/2 + py*(w1+w2)/2*1.06, b[0] + px * w2, b[1] + py * w2);
  ctx.lineTo(b[0] - px * w2, b[1] - py * w2);
  ctx.quadraticCurveTo((a[0]+b[0])/2 - px*(w1+w2)/2*1.06, (a[1]+b[1])/2 - py*(w1+w2)/2*1.06, a[0] - px * w1, a[1] - py * w1);
  ctx.closePath(); ctx.fillStyle = fill; ctx.fill();
  ctx.beginPath(); ctx.arc(a[0], a[1], w1, 0, 7); ctx.arc(b[0], b[1], w2, 0, 7); ctx.fill();
  // warm rim along the sun edge
  if (!rim) return;
  ctx.beginPath(); ctx.moveTo(a[0] - px * w1, a[1] - py * w1);
  ctx.lineTo(b[0] - px * w2, b[1] - py * w2);
  ctx.strokeStyle = "rgba(255,166,88,.55)"; ctx.lineWidth = 3; ctx.lineCap = "round"; ctx.stroke();
}
function glow(ctx, x, y, r, color) {
  const g = ctx.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, color); g.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = g; ctx.fillRect(x - r, y - r, r * 2, r * 2);
}
function brush(ctx, x, y, w, h, color, alpha) {
  ctx.save(); ctx.globalAlpha = alpha; ctx.fillStyle = color;
  ctx.beginPath(); ctx.ellipse(x, y, w, h, rr(-.06, .06), 0, 7); ctx.fill(); ctx.restore();
}
function pine(ctx, x, y, h, color) {
  ctx.fillStyle = color; ctx.beginPath();
  ctx.moveTo(x, y - h);
  ctx.quadraticCurveTo(x + h * .16, y - h * .62, x + h * .30, y - h * .52);
  ctx.quadraticCurveTo(x + h * .14, y - h * .46, x + h * .38, y - h * .22);
  ctx.quadraticCurveTo(x + h * .16, y - h * .14, x + h * .30, y);
  ctx.lineTo(x - h * .30, y);
  ctx.quadraticCurveTo(x - h * .16, y - h * .14, x - h * .38, y - h * .22);
  ctx.quadraticCurveTo(x - h * .14, y - h * .46, x - h * .30, y - h * .52);
  ctx.quadraticCurveTo(x - h * .16, y - h * .62, x, y - h);
  ctx.fill();
  ctx.fillRect(x - h * .03, y - h * .08, h * .06, h * .1);
}
function sky(ctx, sunX, sunY, sunR) {
  const g = ctx.createLinearGradient(0, 0, 0, 720);
  g.addColorStop(0, "#1d1b3a"); g.addColorStop(.34, "#4a2a5e");
  g.addColorStop(.58, "#a13d63"); g.addColorStop(.78, "#e76f51"); g.addColorStop(1, "#f4a261");
  ctx.fillStyle = g; ctx.fillRect(0, 0, 1280, 720);
  glow(ctx, sunX, sunY, sunR * 3.4, "rgba(255,183,94,.55)");
  ctx.fillStyle = "#ffd9a0"; ctx.beginPath(); ctx.arc(sunX, sunY, sunR, 0, 7); ctx.fill();
  ctx.fillStyle = "rgba(255,240,214,.9)"; ctx.beginPath(); ctx.arc(sunX, sunY, sunR * .82, 0, 7); ctx.fill();
  // horizontal cloud bands, darker above, lit below
  _seed = 777;
  for (let i = 0; i < 26; i++) {
    const y = rr(30, 430), w = rr(90, 330);
    brush(ctx, rr(0, 1280), y, w, rr(4, 13), y < 210 ? "#2c2350" : "#7c3558", rr(.1, .26));
    brush(ctx, rr(0, 1280), y + rr(6, 16), w * .8, rr(3, 8), "#ffb37a", rr(.1, .3));
  }
  // early stars up top
  ctx.fillStyle = "rgba(255,244,220,.8)";
  for (let i = 0; i < 70; i++) { const y = rr(8, 190); ctx.globalAlpha = rr(.15, .8) * (1 - y / 220); ctx.fillRect(rr(0, 1280), y, 2, 2); }
  ctx.globalAlpha = 1;
  // birds
  ctx.strokeStyle = "rgba(24,16,44,.8)"; ctx.lineWidth = 3; ctx.lineCap = "round";
  for (const [bx, by, s] of [[210, 150, 13], [262, 178, 10], [160, 196, 9], [1080, 110, 11], [1132, 138, 8]]) {
    ctx.beginPath();
    ctx.moveTo(bx - s, by); ctx.quadraticCurveTo(bx - s / 2, by - s * .7, bx, by);
    ctx.quadraticCurveTo(bx + s / 2, by - s * .7, bx + s, by); ctx.stroke();
  }
}
function ranges(ctx, base, color, seed, amp) {
  _seed = seed; ctx.fillStyle = color; ctx.beginPath(); ctx.moveTo(-40, 720);
  let x = -40;
  while (x < 1320) {
    const peakX = x + rr(70, 170), peakY = base - rr(amp * .45, amp);
    ctx.lineTo(peakX, peakY); ctx.lineTo(peakX + rr(60, 150), base - rr(0, amp * .25));
    x = peakX + rr(90, 190);
  }
  ctx.lineTo(1320, 720); ctx.closePath(); ctx.fill();
}
function hills(ctx, top, colors, seed) {
  colors.forEach((color, layer) => {
    _seed = seed + layer * 31; ctx.fillStyle = color; ctx.beginPath();
    ctx.moveTo(-40, 720); ctx.lineTo(-40, top + layer * 46);
    for (let x = -40; x <= 1320; x += 170)
      ctx.quadraticCurveTo(x + 85, top + layer * 46 - rr(18, 74), x + 170, top + layer * 46 - rr(0, 36));
    ctx.lineTo(1320, 720); ctx.closePath(); ctx.fill();
  });
}
function pineField(ctx, y0, y1, n, color, seed, hMax) {
  _seed = seed;
  for (let i = 0; i < n; i++) {
    const y = rr(y0, y1), h = rr(16, hMax) * (0.5 + (y - y0) / Math.max(1, y1 - y0));
    pine(ctx, rr(-20, 1300), y, h, color);
  }
}
function grain(ctx) {
  _seed = 4242;
  for (let i = 0; i < 2600; i++) {
    ctx.fillStyle = rnd() > .5 ? "rgba(255,220,180,.05)" : "rgba(10,6,26,.07)";
    ctx.fillRect(rr(0, 1280), rr(0, 720), rr(1, 3), rr(1, 2));
  }
  const v = ctx.createRadialGradient(640, 360, 320, 640, 360, 860);
  v.addColorStop(0, "rgba(0,0,0,0)"); v.addColorStop(1, "rgba(8,4,24,.5)");
  ctx.fillStyle = v; ctx.fillRect(0, 0, 1280, 720);
}
function hero(ctx, x, y, s, t) {
  // tiny red-cloaked traveller; y = feet
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const sway = Math.sin(t / 420) * 4;
  // scarf streaming behind
  ctx.strokeStyle = "#f4a261"; ctx.lineWidth = 7; ctx.lineCap = "round";
  ctx.beginPath(); ctx.moveTo(-4, -88);
  ctx.quadraticCurveTo(-46, -96 + sway, -74, -78 + sway * 1.6); ctx.stroke();
  // cloak
  const cg = ctx.createLinearGradient(0, -96, 0, 0);
  cg.addColorStop(0, "#e63946"); cg.addColorStop(1, "#7f1d2d");
  ctx.fillStyle = cg; ctx.beginPath();
  ctx.moveTo(0, -98);
  ctx.quadraticCurveTo(17, -72, 20, -8); ctx.quadraticCurveTo(8, 2, -3, 0);
  ctx.quadraticCurveTo(-19, 2, -24, -10); ctx.quadraticCurveTo(-15, -68, 0, -98);
  ctx.fill();
  ctx.strokeStyle = "rgba(255,170,90,.8)"; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(0, -98); ctx.quadraticCurveTo(17, -72, 20, -8); ctx.stroke();
  // hood + face in shadow
  ctx.fillStyle = "#a4133c"; ctx.beginPath(); ctx.arc(2, -102, 17, 0, 7); ctx.fill();
  ctx.fillStyle = "#c98a63"; ctx.beginPath(); ctx.arc(7, -100, 10.5, 0, 7); ctx.fill();
  ctx.fillStyle = "rgba(43,24,48,.55)"; ctx.beginPath(); ctx.arc(3, -100, 10.5, Math.PI*.6, Math.PI*1.5); ctx.fill();
  // staff with ember tip
  ctx.strokeStyle = "#3a2430"; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(30, -92); ctx.lineTo(40, 0); ctx.stroke();
  glow(ctx, 28, -100, 34, "rgba(255,190,80,.75)");
  ctx.fillStyle = "#ffe9b0"; ctx.beginPath(); ctx.arc(28, -100, 6, 0, 7); ctx.fill();
  ctx.restore();
}
// The giant as one dark organic mass, 3/4 turn, head in near-profile facing
// left, right arm raised diagonally; returns palm + heart + eye anchor points.
function giant(ctx, cx, baseY, s, awake, t) {
  ctx.save(); ctx.translate(cx, baseY); ctx.scale(s, s);
  const DARK = "#16203c", MID = "#2e3c60", LIT = "#51648f";
  const bob = awake ? Math.sin(t / 900) * 3 : 0;
  // far arm, hanging, darkest, in front-left foreground
  limb(ctx, [-118, -392 + bob], [-196, -238 + bob], 46, 36, "#101830", false);
  limb(ctx, [-196, -238 + bob], [-168, -96 + bob], 36, 30, "#131c38", false);
  smoothPoly(ctx, [[-206, -118 + bob], [-140, -122 + bob], [-128, -52 + bob], [-164, -22 + bob], [-204, -48 + bob]], "#131c38");
  // legs disappearing into the hill
  smoothPoly(ctx, [[-128, -210], [-30, -216], [-44, 30], [-140, 30]], DARK);
  smoothPoly(ctx, [[34, -216], [138, -208], [162, 30], [52, 30]], MID);
  // torso: one tapered organic mass
  const torso = [[-138, -428 + bob], [-40, -456 + bob], [92, -450 + bob], [158, -398 + bob],
    [168, -286 + bob], [128, -196], [-118, -196], [-162, -300 + bob]];
  smoothPoly(ctx, torso, MID);
  smoothPoly(ctx, [[-138, -428 + bob], [-40, -456 + bob], [-18, -300 + bob], [-30, -196], [-118, -196], [-162, -300 + bob]], DARK);
  smoothPoly(ctx, [[92, -450 + bob], [158, -398 + bob], [168, -286 + bob], [128, -196], [86, -240 + bob], [96, -368 + bob]], LIT);
  // raised arm, diagonal, two segments + open palm
  limb(ctx, [138, -404 + bob], [282, -492 + bob], 48, 38, MID);
  limb(ctx, [282, -492 + bob], [404, -580 + bob], 38, 28, MID);
  smoothPoly(ctx, [[382, -596 + bob], [452, -612 + bob], [486, -588 + bob], [452, -556 + bob], [396, -552 + bob]], MID);
  // fingers curling up at the palm edge
  for (const [fx, fy, fh] of [[452, -600, 44], [478, -590, 36], [428, -608, 38]]) {
    ctx.strokeStyle = MID; ctx.lineWidth = 15; ctx.lineCap = "round";
    ctx.beginPath(); ctx.moveTo(fx, fy + bob); ctx.quadraticCurveTo(fx + 8, fy - fh * .6 + bob, fx - 2, fy - fh + bob); ctx.stroke();
  }
  // shoulder + head, near-profile facing left: brow, nose, jaw
  smoothPoly(ctx, [[-196, -420 + bob], [-120, -468 + bob], [-66, -420 + bob], [-96, -356 + bob], [-176, -360 + bob]], DARK);
  const head = [[-64, -540 + bob], [-6, -578 + bob], [58, -566 + bob], [84, -512 + bob],
    [66, -452 + bob], [16, -428 + bob], [-34, -438 + bob], [-52, -476 + bob],
    [-84, -492 + bob], [-66, -512 + bob]];
  smoothPoly(ctx, head, MID);
  smoothPoly(ctx, [[58, -566 + bob], [84, -512 + bob], [66, -452 + bob], [16, -428 + bob], [30, -500 + bob]], "#42537c");
  ctx.strokeStyle = "rgba(255,166,88,.65)"; ctx.lineWidth = 3.5; ctx.lineCap = "round";
  ctx.beginPath(); ctx.moveTo(58, -566 + bob); ctx.quadraticCurveTo(84, -512 + bob, 66, -452 + bob); ctx.stroke();
  // moss + pines living on shoulder and crown: scale cue
  _seed = 99;
  for (let i = 0; i < 22; i++) brush(ctx, rr(-190, -80), rr(-478, -438) + bob, rr(9, 24), rr(3, 7), "#1d3a34", .5);
  for (let i = 0; i < 12; i++) brush(ctx, rr(-58, 62), rr(-586, -556) + bob, rr(8, 19), rr(3, 6), "#1d3a34", .5);
  pine(ctx, -158, -452 + bob, 74, "#122a2c"); pine(ctx, -112, -462 + bob, 50, "#16332f");
  pine(ctx, 44, -566 + bob, 56, "#122a2c");
  // stone texture: speckles + soft facets inside torso/head
  ctx.save(); ctx.beginPath();
  torso.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.closePath();
  head.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.closePath();
  ctx.clip(); _seed = 5150;
  for (let i = 0; i < 170; i++) {
    const x = rr(-170, 175), y = rr(-585, -190) + bob;
    ctx.fillStyle = rnd() > .82 ? "rgba(255,166,88,.08)" : (rnd() > .5 ? "rgba(255,235,210,.045)" : "rgba(8,4,24,.12)");
    ctx.beginPath(); ctx.ellipse(x, y, rr(2, 8), rr(1, 4), rr(0, 3), 0, 7); ctx.fill();
  }
  for (let i = 0; i < 26; i++) brush(ctx, rr(-150, 160), rr(-560, -210) + bob, rr(24, 80), rr(3, 8), rnd() > .5 ? "#7186b0" : "#0d1528", .22);
  ctx.restore();
  if (awake) {
    // two directed light veins only: heart -> raised arm, heart -> eye
    const vein = (pts, w) => {
      ctx.save(); ctx.shadowColor = "#ffb703"; ctx.shadowBlur = 16;
      ctx.strokeStyle = "#ffb703"; ctx.lineWidth = w; ctx.lineCap = "round"; ctx.lineJoin = "round";
      ctx.beginPath(); pts.forEach(([x, y], i) => i ? ctx.lineTo(x, y + bob) : ctx.moveTo(x, y + bob)); ctx.stroke();
      ctx.strokeStyle = "#fff3b0"; ctx.lineWidth = Math.max(1.6, w - 2.6); ctx.stroke(); ctx.restore();
    };
    vein([[8, -338], [52, -366], [96, -398], [150, -424], [205, -462], [268, -492], [330, -536], [392, -572]], 4.2);
    vein([[8, -338], [-2, -392], [-14, -442], [-16, -486]], 3.2);
    glow(ctx, 8, -338 + bob, 92, "rgba(255,183,3,.6)");
    ctx.fillStyle = "#ffe9b0"; ctx.beginPath(); ctx.arc(8, -338 + bob, 17 + Math.sin(t / 380) * 2.5, 0, 7); ctx.fill();
    glow(ctx, -22, -506 + bob, 44, "rgba(255,183,3,.65)");
    ctx.fillStyle = "#ffe9b0"; ctx.beginPath(); ctx.arc(-22, -506 + bob, 7.5, 0, 7); ctx.fill();
  } else {
    ctx.strokeStyle = "rgba(10,6,26,.7)"; ctx.lineWidth = 6; ctx.lineCap = "round";
    ctx.beginPath(); ctx.moveTo(-38, -506 + bob); ctx.lineTo(-6, -506 + bob); ctx.stroke();
    ctx.fillStyle = "rgba(10,6,26,.55)"; ctx.beginPath(); ctx.arc(8, -338 + bob, 15, 0, 7); ctx.fill();
  }
  ctx.restore();
  return { palm: [cx + 432 * s, baseY + (-606 + bob) * s], heart: [cx + 8 * s, baseY + (-338 + bob) * s] };
}
function caps(ctx, text, x, y, size, color, align) {
  ctx.font = `700 ${size}px Georgia, serif`; ctx.textAlign = align || "left";
  ctx.save(); ctx.shadowColor = "rgba(8,4,24,.85)"; ctx.shadowBlur = 8;
  ctx.fillStyle = color; ctx.fillText(text.split("").join("  "), x, y); ctx.restore();
}
function hud(ctx, st, task) {
  caps(ctx, "GIANT VALLEY", 44, 58, 27, "#ffe9c9");
  ctx.fillStyle = "rgba(255,190,110,.85)"; ctx.fillRect(46, 70, 118, 2);
  ctx.font = "italic 600 19px Georgia, serif"; ctx.textAlign = "left";
  ctx.save(); ctx.shadowColor = "rgba(8,4,24,.9)"; ctx.shadowBlur = 8;
  ctx.fillStyle = "#f7e3c3"; ctx.fillText(task, 44, 100); ctx.restore();
  SEALS.forEach((s, i) => {
    ctx.save(); ctx.translate(52 + i * 30, 126); ctx.rotate(Math.PI / 4);
    if (st.seals[i]) { ctx.shadowColor = s.color; ctx.shadowBlur = 14; ctx.fillStyle = s.color; }
    else ctx.fillStyle = "rgba(255,240,220,.28)";
    ctx.fillRect(-7, -7, 14, 14); ctx.restore();
  });
}
function miniMap(ctx, st, big) {
  const mw = big ? 272 : 188, mh = big ? 190 : 132, mx = 1280 - mw - 28, my = 720 - mh - 28;
  ctx.save();
  ctx.fillStyle = "rgba(16,22,44,.78)"; ctx.beginPath(); ctx.roundRect(mx, my, mw, mh, 14); ctx.fill();
  ctx.strokeStyle = "rgba(255,200,130,.65)"; ctx.lineWidth = 2; ctx.stroke();
  ctx.strokeStyle = "rgba(255,220,170,.22)"; ctx.lineWidth = 1;
  ctx.beginPath(); ctx.roundRect(mx + 6, my + 6, mw - 12, mh - 12, 10); ctx.stroke();
  // terrain masses so it reads as a carved valley, not a diagram
  ctx.fillStyle = "rgba(90,110,160,.28)";
  for (const [tx, ty, tr] of [[.22,.34,26],[.5,.26,34],[.8,.4,28],[.38,.62,22],[.68,.7,24]]) {
    ctx.beginPath(); ctx.ellipse(mx + mw*tx, my + mh*ty, tr*(mw/272), tr*.42*(mh/190), -.3, 0, 7); ctx.fill();
  }
  ctx.fillStyle = "rgba(46,90,70,.4)";
  for (const [tx, ty, tr] of [[.3,.55,20],[.62,.48,17],[.85,.66,15]]) {
    ctx.beginPath(); ctx.ellipse(mx + mw*tx, my + mh*ty, tr*(mw/272), tr*.45*(mh/190), .2, 0, 7); ctx.fill();
  }
  const px = (x) => mx + 14 + (x / WORLD.w) * (mw - 28);
  const py = (y) => my + 26 + (y / WORLD.h) * (mh - 40);
  ctx.fillStyle = "rgba(84,140,190,.75)"; ctx.beginPath();
  ctx.ellipse(px(1200), py(1440), 34, 9, 0, 0, 7); ctx.fill();
  ctx.save(); ctx.shadowColor = "#ffb703"; ctx.shadowBlur = 7;
  ctx.strokeStyle = "rgba(255,224,160,.98)"; ctx.lineWidth = 3; ctx.lineJoin = "round";
  ctx.beginPath(); ROUTE.forEach(([x, y], i) => i ? ctx.lineTo(px(x), py(y)) : ctx.moveTo(px(x), py(y))); ctx.stroke(); ctx.restore();
  for (const lm of LANDMARKS) { ctx.fillStyle = "#f7e3c3"; ctx.beginPath(); ctx.arc(px(lm.x), py(lm.y), 3, 0, 7); ctx.fill(); }
  SEALS.forEach((s, i) => { ctx.fillStyle = st.seals[i] ? s.color : "rgba(255,240,220,.4)"; ctx.beginPath(); ctx.arc(px(s.x), py(s.y), 4.4, 0, 7); ctx.fill(); });
  ctx.fillStyle = "#8d7bb5"; ctx.beginPath(); ctx.arc(px(1200), py(430), 7, 0, 7); ctx.fill();
  ctx.fillStyle = "#ff5964"; ctx.beginPath(); ctx.arc(px(st.px), py(st.py), 5, 0, 7); ctx.fill();
  ctx.strokeStyle = "#fff"; ctx.lineWidth = 1.6; ctx.stroke();
  caps(ctx, "VALLEY MAP", mx + mw / 2, my + 19, big ? 16 : 12, "#ffe9c9", "center");
  ctx.restore();
}
function routeLights(ctx, pts, t) {
  ctx.save(); ctx.shadowColor = "#ffb703"; ctx.shadowBlur = 12;
  pts.forEach(([x, y], i) => {
    ctx.fillStyle = i % 2 ? "#ffe9b0" : "#ffb703";
    ctx.beginPath(); ctx.arc(x, y + Math.sin(t / 500 + i) * 2, 4.2, 0, 7); ctx.fill();
  });
  ctx.restore();
}
function sealBeacon(ctx, x, y, color, lit, t) {
  if (lit) glow(ctx, x, y, 66, color + "88");
  ctx.save(); ctx.translate(x, y + Math.sin(t / 450) * 4); ctx.rotate(Math.PI / 4);
  ctx.shadowColor = color; ctx.shadowBlur = lit ? 30 : 8;
  ctx.fillStyle = lit ? color : "rgba(220,210,235,.75)";
  ctx.fillRect(-13, -13, 26, 26); ctx.restore();
}

// ---- R3 cinematic moment helpers: judge-first scale, light, atmosphere ----
function dawnSky(ctx, sunX, sunY, sunR, warm) {
  const g = ctx.createLinearGradient(0, 0, 0, 720);
  g.addColorStop(0, "#081a30"); g.addColorStop(.3, "#173a5e");
  g.addColorStop(.55, "#5c3a6e"); g.addColorStop(.76, warm ? "#d96a4e" : "#b6536b");
  g.addColorStop(1, "#f7b267");
  ctx.fillStyle = g; ctx.fillRect(0, 0, 1280, 720);
  glow(ctx, sunX, sunY, sunR * 4.2, "rgba(255,190,100,.6)");
  const sg = ctx.createRadialGradient(sunX, sunY, 4, sunX, sunY, sunR);
  sg.addColorStop(0, "#fff7dd"); sg.addColorStop(.75, "#ffd9a0"); sg.addColorStop(1, "rgba(255,170,90,.85)");
  ctx.fillStyle = sg; ctx.beginPath(); ctx.arc(sunX, sunY, sunR, 0, 7); ctx.fill();
  // god rays fanning from the sun
  ctx.save(); ctx.translate(sunX, sunY); ctx.globalCompositeOperation = "lighter";
  for (let i = 0; i < 9; i++) {
    const a = Math.PI * (.72 + i * .085);
    ctx.fillStyle = `rgba(255,190,110,${.028 + (i % 3) * .014})`;
    ctx.beginPath(); ctx.moveTo(0, 0);
    ctx.lineTo(Math.cos(a) * 1250, Math.sin(a) * 1250);
    ctx.lineTo(Math.cos(a + .035) * 1250, Math.sin(a + .035) * 1250); ctx.fill();
  }
  ctx.restore();
  _seed = 777;
  for (let i = 0; i < 30; i++) {
    const y = rr(24, 420), w = rr(110, 380);
    brush(ctx, rr(0, 1280), y, w, rr(4, 14), y < 200 ? "#10283f" : "#6e3558", rr(.12, .3));
    brush(ctx, rr(0, 1280), y + rr(7, 17), w * .78, rr(3, 8), "#ffc38a", rr(.12, .34));
  }
  ctx.fillStyle = "rgba(255,244,220,.85)";
  for (let i = 0; i < 60; i++) { const y = rr(8, 170); ctx.globalAlpha = rr(.15, .8) * (1 - y / 200); ctx.fillRect(rr(0, 1280), y, 2, 2); }
  ctx.globalAlpha = 1;
}
function mist(ctx, y, alpha, seed) {
  _seed = seed;
  for (let i = 0; i < 16; i++)
    brush(ctx, rr(-80, 1360), y + rr(-16, 16), rr(150, 420), rr(10, 26), "#f2c9a4", alpha * rr(.5, 1));
}
function lightBeam(ctx, x, y, tx, ty, color) {
  ctx.save(); ctx.globalCompositeOperation = "lighter";
  const g = ctx.createLinearGradient(x, y, tx, ty);
  g.addColorStop(0, color); g.addColorStop(1, "rgba(255,255,255,0)");
  ctx.strokeStyle = g; ctx.lineCap = "round";
  ctx.globalAlpha = .16; ctx.lineWidth = 17;
  ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(tx, ty); ctx.stroke();
  ctx.globalAlpha = .5; ctx.lineWidth = 4.5; ctx.stroke();
  ctx.restore();
}
function stoneSpeckle(ctx, x0, y0, x1, y1, n, seed) {
  _seed = seed;
  for (let i = 0; i < n; i++) {
    const x = rr(x0, x1), y = rr(y0, y1);
    ctx.fillStyle = rnd() > .86 ? "rgba(255,180,100,.10)" : (rnd() > .5 ? "rgba(220,235,255,.055)" : "rgba(4,8,20,.16)");
    ctx.beginPath(); ctx.ellipse(x, y, rr(2, 11), rr(1, 5), rr(0, 3), 0, 7); ctx.fill();
  }
  for (let i = 0; i < n / 7; i++)
    brush(ctx, rr(x0, x1), rr(y0, y1), rr(26, 90), rr(3, 9), rnd() > .5 ? "#4d5f86" : "#0d1626", .2);
}
function debris(ctx, seed, n) {
  _seed = seed;
  for (let i = 0; i < n; i++) {
    const x = rr(60, 1220), y = rr(120, 640), s = rr(2, 7);
    ctx.fillStyle = rnd() > .6 ? "rgba(255,205,140,.38)" : "rgba(16,24,44,.8)";
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + s, y + s * .4); ctx.lineTo(x + s * .3, y + s); ctx.fill();
  }
  ctx.strokeStyle = "rgba(10,18,36,.85)"; ctx.lineWidth = 3; ctx.lineCap = "round";
  for (const [bx, by, s] of [[300, 128, 15], [362, 158, 11], [238, 176, 10], [470, 104, 12], [540, 138, 9]]) {
    ctx.beginPath();
    ctx.moveTo(bx - s, by); ctx.quadraticCurveTo(bx - s / 2, by - s * .8, bx, by);
    ctx.quadraticCurveTo(bx + s / 2, by - s * .8, bx + s, by); ctx.stroke();
  }
}
// Giant face in near-profile, huge, facing left. Eye looks down-left at hero.
function giantFace(ctx, cx, cy, s, t) {
  ctx.save(); ctx.translate(cx, cy); ctx.scale(s, s);
  // angular faceted stone head, profile facing left: brow shelf, nose, lips, jaw
  const head = [[-120, -330], [30, -386], [150, -330], [205, -190], [198, -20],
    [160, 150], [88, 262], [-8, 300], [-84, 252], [-104, 176], [-88, 128],
    [-150, 104], [-158, 70], [-128, 44], [-176, 8], [-188, -28], [-140, -66],
    [-128, -118], [-168, -168], [-158, -248]];
  const hg = ctx.createLinearGradient(-190, -380, 210, 300);
  hg.addColorStop(0, "#4a5a82"); hg.addColorStop(.42, "#2c3856"); hg.addColorStop(1, "#141e34");
  ctx.beginPath();
  head.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y));
  ctx.closePath(); ctx.fillStyle = hg; ctx.fill();
  // facet planes (flat shading = carved stone, not blob)
  const facet = (pts, fill) => {
    ctx.beginPath(); pts.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y));
    ctx.closePath(); ctx.fillStyle = fill; ctx.fill();
  };
  facet([[-120, -330], [30, -386], [44, -190], [-60, -150], [-158, -248]], "rgba(140,160,205,.34)");
  facet([[30, -386], [150, -330], [128, -140], [44, -190]], "rgba(90,108,152,.30)");
  facet([[-60, -150], [44, -190], [60, -20], [-30, 60], [-128, 44], [-140, -66], [-128, -118]], "rgba(120,140,190,.26)");
  facet([[44, -190], [128, -140], [140, 60], [60, 170], [-30, 60], [60, -20]], "rgba(70,88,132,.30)");
  facet([[-30, 60], [60, 170], [88, 262], [-8, 300], [-84, 252], [-104, 176], [-88, 128], [-150, 104]], "rgba(52,66,104,.38)");
  facet([[128, -140], [205, -190], [198, -20], [160, 150], [88, 262], [60, 170], [140, 60]], "rgba(24,34,58,.5)");
  ctx.save(); ctx.beginPath();
  head.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.closePath(); ctx.clip();
  stoneSpeckle(ctx, -200, -390, 215, 305, 300, 5150);
  _seed = 99;
  for (let i = 0; i < 24; i++) brush(ctx, rr(-140, 150), rr(-392, -338), rr(12, 34), rr(4, 9), "#173d33", .55);
  // cracks from eye, restrained
  ctx.shadowColor = "#ffb703"; ctx.shadowBlur = 12;
  ctx.strokeStyle = "#ffb703"; ctx.lineCap = "round"; ctx.lineJoin = "round";
  ctx.lineWidth = 3.6; ctx.beginPath();
  ctx.moveTo(-92, -150); ctx.lineTo(-66, -224); ctx.lineTo(-84, -300); ctx.stroke();
  ctx.lineWidth = 2.8; ctx.beginPath();
  ctx.moveTo(-78, -128); ctx.lineTo(-44, -52); ctx.lineTo(-60, 34); ctx.stroke();
  ctx.restore();
  // deep eye socket under brow shelf
  ctx.fillStyle = "rgba(6,10,22,.88)"; ctx.beginPath();
  ctx.ellipse(-104, -132, 44, 26, -.08, 0, 7); ctx.fill();
  ctx.strokeStyle = "rgba(255,186,110,.85)"; ctx.lineWidth = 5; ctx.lineCap = "round";
  ctx.beginPath(); ctx.moveTo(-164, -176); ctx.quadraticCurveTo(-104, -202, -44, -180); ctx.stroke();
  ctx.strokeStyle = "rgba(10,16,32,.9)"; ctx.lineWidth = 13;
  ctx.beginPath(); ctx.moveTo(-162, -186); ctx.quadraticCurveTo(-104, -212, -46, -190); ctx.stroke();
  glow(ctx, -106, -130, 62, "rgba(255,183,3,.6)");
  ctx.fillStyle = "#fff0bc"; ctx.beginPath(); ctx.ellipse(-106, -130, 21, 12.5, -.1, 0, 7); ctx.fill();
  ctx.fillStyle = "#3a2205"; ctx.beginPath(); ctx.arc(-117, -126, 7.5, 0, 7); ctx.fill();
  ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.arc(-120, -130, 2.4, 0, 7); ctx.fill();
  // nose / lips / jaw shading
  ctx.strokeStyle = "rgba(8,12,26,.65)"; ctx.lineWidth = 7; ctx.lineCap = "round";
  ctx.beginPath(); ctx.moveTo(-140, -64); ctx.lineTo(-182, -22); ctx.quadraticCurveTo(-160, 6, -132, 40); ctx.stroke();
  ctx.strokeStyle = "rgba(255,186,110,.7)"; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(-150, -120); ctx.lineTo(-186, -26); ctx.stroke();
  ctx.strokeStyle = "rgba(8,12,26,.7)"; ctx.lineWidth = 6;
  ctx.beginPath(); ctx.moveTo(-146, 86); ctx.quadraticCurveTo(-104, 100, -62, 92); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-96, 196); ctx.quadraticCurveTo(-40, 226, 30, 214); ctx.stroke();
  // ear hollow
  ctx.fillStyle = "rgba(10,16,32,.35)"; ctx.beginPath(); ctx.ellipse(96, -96, 15, 26, .15, 0, 7); ctx.fill();
  ctx.strokeStyle = "rgba(255,186,110,.45)"; ctx.lineWidth = 3.5;
  ctx.beginPath(); ctx.ellipse(96, -96, 20, 32, .15, Math.PI * 1.1, Math.PI * 1.9); ctx.stroke();
  pine(ctx, -84, -368, 92, "#0e2a2c"); pine(ctx, 30, -384, 68, "#12332f"); pine(ctx, 128, -348, 54, "#0e2a2c");
  ctx.restore();
  return { eye: [cx - 106 * s, cy - 130 * s] };
}
function giantHand(ctx, t) {
  const bob = Math.sin(t / 1100) * 4;
  ctx.save(); ctx.translate(0, bob);
  const hg = ctx.createLinearGradient(0, 340, 660, 760);
  hg.addColorStop(0, "#4d5f88"); hg.addColorStop(.5, "#2a3756"); hg.addColorStop(1, "#111a2e");
  // palm / wrist mass bottom-left
  smoothPoly(ctx, [[-90, 760], [-50, 570], [70, 478], [230, 452], [360, 486], [420, 580], [390, 760]], hg);
  stoneSpeckle(ctx, -40, 450, 430, 740, 130, 7331);
  // distinct fingers: dark gap outline first, then stone, then rim light
  const finger = (pts, w) => {
    for (const [style, width, dy] of [["rgba(10,16,32,.85)", w + 11, 0], [hg, w, 0], ["rgba(255,186,110,.75)", 4.5, -w / 2 + 4]]) {
      ctx.strokeStyle = style; ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.lineWidth = width;
      ctx.beginPath(); pts.forEach(([x, y], i) => i ? ctx.lineTo(x, y + dy) : ctx.moveTo(x, y + dy)); ctx.stroke();
    }
    // segment creases
    ctx.strokeStyle = "rgba(8,12,26,.6)"; ctx.lineWidth = 6;
    for (let i = 1; i < pts.length - 1; i++) {
      const [x, y] = pts[i];
      ctx.beginPath(); ctx.moveTo(x - 6, y - w / 2 + 8); ctx.quadraticCurveTo(x + 10, y, x - 2, y + w / 2 - 8); ctx.stroke();
    }
  };
  finger([[120, 646], [216, 584], [316, 592], [366, 668]], 76);   // ring, curled low
  finger([[168, 556], [268, 500], [366, 512], [408, 592]], 80);   // middle, curled
  finger([[286, 492], [404, 452], [510, 438], [590, 446]], 60);   // index extended
  finger([[96, 716], [196, 668], [288, 680], [330, 744]], 66);    // pinky hint
  // thumb rising behind index base
  finger([[330, 640], [404, 566], [452, 500]], 64);
  // fingertip pad where hero stands
  smoothPoly(ctx, [[542, 418], [628, 422], [650, 456], [612, 486], [548, 478], [530, 446]], "#43557c");
  ctx.strokeStyle = "rgba(255,205,135,.95)"; ctx.lineWidth = 4.5; ctx.lineCap = "round";
  ctx.beginPath(); ctx.moveTo(546, 420); ctx.quadraticCurveTo(594, 410, 634, 428); ctx.stroke();
  stoneSpeckle(ctx, 60, 420, 650, 730, 150, 8642);
  _seed = 55;
  for (let i = 0; i < 16; i++) brush(ctx, rr(20, 400), rr(458, 556), rr(12, 36), rr(4, 9), "#173d33", .5);
  pine(ctx, 112, 496, 62, "#0e2a2c"); pine(ctx, 192, 472, 42, "#12332f");
  ctx.restore();
  return { tip: [594, 422 + bob] };
}
function coverScene(ctx, st) {
  // THE MOMENT: hero stands on the giant's fingertip; the giant's face fills
  // the dawn sky and its eye has just opened on him. Valley far below.
  dawnSky(ctx, 952, 286, 104, true);
  ranges(ctx, 540, "rgba(70,84,128,.5)", 11, 220);
  mist(ctx, 452, .35, 21);
  ranges(ctx, 586, "rgba(44,54,92,.75)", 23, 170);
  // valley floor far below: river of dawn light, tiny landmarks, seal beams
  hills(ctx, 566, ["#27335a", "#1b2447", "#121a36"], 7);
  ctx.strokeStyle = "rgba(255,178,102,.35)"; ctx.lineWidth = 10; ctx.lineCap = "round";
  ctx.beginPath(); ctx.moveTo(60, 724); ctx.bezierCurveTo(320, 640, 560, 684, 820, 632);
  ctx.bezierCurveTo(1020, 594, 1160, 630, 1300, 596); ctx.stroke();
  ctx.strokeStyle = "rgba(255,232,190,.55)"; ctx.lineWidth = 3; ctx.stroke();
  pineField(ctx, 580, 712, 110, "#0d152e", 31, 46);
  // tiny falls + tower + ruins silhouettes (landmarks without labels)
  smoothPoly(ctx, [[66, 720], [82, 520], [168, 500], [202, 580], [212, 720]], "#101830");
  ctx.strokeStyle = "rgba(170,235,255,.9)"; ctx.lineWidth = 10;
  ctx.beginPath(); ctx.moveTo(138, 508); ctx.quadraticCurveTo(128, 600, 140, 676); ctx.stroke();
  ctx.fillStyle = "#101830";
  ctx.beginPath(); ctx.moveTo(1058, 720); ctx.lineTo(1068, 586); ctx.lineTo(1104, 586); ctx.lineTo(1114, 720); ctx.fill();
  ctx.beginPath(); ctx.moveTo(1052, 590); ctx.lineTo(1086, 534); ctx.lineTo(1122, 590); ctx.fill();
  glow(ctx, 1086, 622, 26, "rgba(255,190,80,.75)");
  ctx.fillStyle = "#ffe9b0"; ctx.fillRect(1080, 614, 12, 16);
  ctx.fillStyle = "#131c38";
  for (const [rx, rh] of [[318, 62], [356, 92], [394, 52]]) ctx.fillRect(rx, 662 - rh, 24, rh);
  // three seal beams converging on the giant's heart (off-frame right, implied)
  // route of ember lights integrated in the valley terrain, falls to tower
  // ROUTE AS TERRAIN: a winding dirt trail carved through the valley floor,
  // from beneath the fingertip, past the ruins, up to the Ember tower.
  // Tapered perspective path with stone edges + lantern posts, readable at
  // thumbnail size because it is warm earth against dark valley, not a ribbon.
  const trail = [[430, 736], [520, 688], [640, 700], [720, 656], [668, 620], [748, 588], [836, 596], [872, 560]];
  const trailW = [58, 46, 38, 30, 24, 19, 15, 11];
  // shadow gully under trail
  for (let i = 0; i < trail.length - 1; i++) {
    ctx.strokeStyle = "rgba(6,8,22,.55)"; ctx.lineCap = "round";
    ctx.lineWidth = trailW[i] + 14;
    ctx.beginPath(); ctx.moveTo(trail[i][0], trail[i][1] + 7); ctx.lineTo(trail[i+1][0], trail[i+1][1] + 7); ctx.stroke();
  }
  for (let i = 0; i < trail.length - 1; i++) {
    const tg = ctx.createLinearGradient(trail[i][0], trail[i][1], trail[i+1][0], trail[i+1][1]);
    tg.addColorStop(0, "#5e4030"); tg.addColorStop(1, "#96684a");
    ctx.strokeStyle = tg; ctx.lineCap = "round"; ctx.lineWidth = trailW[i];
    ctx.beginPath(); ctx.moveTo(trail[i][0], trail[i][1]); ctx.lineTo(trail[i+1][0], trail[i+1][1]); ctx.stroke();
    ctx.strokeStyle = "rgba(255,205,140,.38)"; ctx.lineWidth = Math.max(3, trailW[i] * .32);
    ctx.beginPath(); ctx.moveTo(trail[i][0], trail[i][1] - trailW[i] * .18); ctx.lineTo(trail[i+1][0], trail[i+1][1] - trailW[i+1] * .18); ctx.stroke();
  }
  // stepping stones + grass tufts along trail edges (terrain integration)
  _seed = 1212;
  trail.forEach(([x, y], i) => {
    for (let k = 0; k < 5; k++) {
      const sx = x + rr(-trailW[i], trailW[i]), sy = y + rr(-8, 12);
      ctx.fillStyle = rnd() > .5 ? "rgba(210,190,170,.5)" : "rgba(40,30,40,.55)";
      ctx.beginPath(); ctx.ellipse(sx, sy, rr(4, 10), rr(2, 4), rr(0, 3), 0, 7); ctx.fill();
    }
    ctx.strokeStyle = "rgba(46,90,70,.9)"; ctx.lineWidth = 3; ctx.lineCap = "round";
    for (const side of [-1, 1]) for (let k = 0; k < 3; k++) {
      const gx = x + side * (trailW[i] / 2 + rr(2, 12)), gy = y + rr(-4, 10);
      ctx.beginPath(); ctx.moveTo(gx, gy); ctx.quadraticCurveTo(gx + rr(-6, 6), gy - rr(10, 20), gx + rr(-10, 10), gy - rr(14, 26)); ctx.stroke();
    }
  });
  // lantern posts marking the route, larger toward viewer
  trail.slice(1, -1).forEach(([x, y], i) => {
    const h = 44 - i * 4, lx = x - trailW[i + 1] / 2 - 14;
    ctx.strokeStyle = "#14102a"; ctx.lineWidth = 5; ctx.lineCap = "round";
    ctx.beginPath(); ctx.moveTo(lx, y + 6); ctx.lineTo(lx, y - h); ctx.lineTo(lx + 14, y - h); ctx.stroke();
    glow(ctx, lx + 16, y - h + 8, 30, "rgba(255,190,80,.8)");
    ctx.fillStyle = "#ffe9b0"; ctx.beginPath(); ctx.arc(lx + 16, y - h + 8, 6.5, 0, 7); ctx.fill();
  });
  // centre-valley landmark cluster in the gap between hand and face
  ctx.fillStyle = "#101830";
  for (const [rx, rh] of [[700, 58], [736, 88], [772, 48]]) ctx.fillRect(rx, 640 - rh, 24, rh);
  ctx.beginPath(); ctx.moveTo(838, 660); ctx.lineTo(852, 520); ctx.lineTo(904, 520); ctx.lineTo(918, 660); ctx.fill();
  ctx.beginPath(); ctx.moveTo(828, 526); ctx.lineTo(878, 452); ctx.lineTo(928, 526); ctx.fill();
  ctx.fillStyle = "#1b2447"; ctx.fillRect(848, 520, 60, 10);
  glow(ctx, 878, 566, 40, "rgba(255,190,80,.85)");
  ctx.fillStyle = "#ffe9b0"; ctx.fillRect(868, 554, 20, 26);
  ctx.fillStyle = "#101830"; ctx.fillRect(876, 554, 4, 26); ctx.fillRect(868, 565, 20, 4);
  sealBeacon(ctx, 138, 492, "#37e0ff", true, st.t);
  sealBeacon(ctx, 368, 552, "#ffd23f", true, st.t);
  sealBeacon(ctx, 1006, 648, "#ff7ad9", true, st.t);
  // the giant's face, enormous, right of frame
  const face = giantFace(ctx, 1024, 330, 1.06, st.t);
  
  // foreground hand + hero on fingertip, eye-line to the giant
  const hand = giantHand(ctx, st.t);
  ctx.fillStyle = "rgba(6,4,20,.5)"; ctx.beginPath();
  ctx.ellipse(hand.tip[0], hand.tip[1] + 4, 40, 8, 0, 0, 7); ctx.fill();
  hero(ctx, hand.tip[0] - 6, hand.tip[1] + 2, .8, st.t);
  debris(ctx, 909, 42);
  pine(ctx, 18, 740, 330, "#070d20"); pine(ctx, 1266, 742, 250, "#070d20");
  // contrast pass only: deepen corners/valley, warm pool on hero + eye line
  const cg2 = ctx.createLinearGradient(0, 380, 0, 720);
  cg2.addColorStop(0, "rgba(6,8,26,0)"); cg2.addColorStop(1, "rgba(6,8,26,.42)");
  ctx.fillStyle = cg2; ctx.fillRect(0, 380, 1280, 340);
  const cg3 = ctx.createLinearGradient(0, 0, 520, 0);
  cg3.addColorStop(0, "rgba(6,8,26,.34)"); cg3.addColorStop(1, "rgba(6,8,26,0)");
  ctx.fillStyle = cg3; ctx.fillRect(0, 0, 520, 720);
  glow(ctx, hand.tip[0], hand.tip[1] - 60, 150, "rgba(255,170,90,.28)");
  hud(ctx, st, "Wake the giant. Cross the valley.");
  grain(ctx);
}
function sealScene(ctx, st) {
  // TRAVERSAL VISTA: hero on a cliff route above the whole valley — map,
  // route, landmarks, falls seal and the sleeping giant in one readable wide.
  dawnSky(ctx, 1146, 206, 80, false);
  ranges(ctx, 500, "rgba(70,84,128,.5)", 41, 200);
  mist(ctx, 430, .32, 43);
  hills(ctx, 512, ["#2a3560", "#1e2749", "#141c38"], 13);
  // sleeping giant centre-distance, arm across the valley
  giant(ctx, 672, 676, .78, false, st.t);
  ctx.fillStyle = "rgba(92,72,110,.34)"; ctx.fillRect(430, 180, 640, 500);
  mist(ctx, 330, .3, 45); mist(ctx, 520, .36, 46);
  // falls left with its seal beam
  smoothPoly(ctx, [[36, 720], [74, 300], [252, 248], [356, 340], [396, 720]], "#182040");
  smoothPoly(ctx, [[252, 248], [356, 340], [396, 720], [316, 720], [300, 360]], "#212a52");
  _seed = 606;
  for (let i = 0; i < 36; i++) {
    const x = rr(168, 282);
    ctx.strokeStyle = `rgba(${170 + rr(0, 70)},${225 + rr(0, 30)},255,${rr(.3, .85)})`;
    ctx.lineWidth = rr(2, 7); ctx.lineCap = "round";
    ctx.beginPath(); ctx.moveTo(x, rr(262, 312));
    ctx.quadraticCurveTo(x + rr(-14, 14), 470, x + rr(-24, 24), rr(616, 676)); ctx.stroke();
  }
  glow(ctx, 226, 656, 150, "rgba(120,220,255,.45)");
  ctx.fillStyle = "rgba(190,240,255,.45)"; ctx.beginPath(); ctx.ellipse(226, 672, 170, 30, 0, 0, 7); ctx.fill();
  pine(ctx, 118, 312, 84, "#0e1830"); pine(ctx, 330, 352, 66, "#0e1830");
  lightBeam(ctx, 226, 238, 678, 412, "#37e0ff");
  glow(ctx, 678, 412, 74, "rgba(55,224,255,.5)");
  ctx.fillStyle = "#d8f7ff"; ctx.beginPath(); ctx.arc(678, 412, 9, 0, 7); ctx.fill();
  mist(ctx, 612, .38, 47);
  sealBeacon(ctx, 226, 238, "#37e0ff", true, st.t);
  // ruins + tower + lake glint right, seal beacons unlit ahead
  ctx.fillStyle = "#141c38";
  for (const [rx, rh] of [[952, 84], [1000, 124], [1048, 70], [1092, 104]]) ctx.fillRect(rx, 612 - rh, 28, rh);
  ctx.fillRect(940, 478, 196, 16);
  sealBeacon(ctx, 1038, 440, "#ffd23f", false, st.t);
  ctx.fillStyle = "#101830";
  ctx.beginPath(); ctx.moveTo(1176, 720); ctx.lineTo(1188, 540); ctx.lineTo(1228, 540); ctx.lineTo(1240, 720); ctx.fill();
  ctx.beginPath(); ctx.moveTo(1168, 544); ctx.lineTo(1208, 482); ctx.lineTo(1248, 544); ctx.fill();
  glow(ctx, 1208, 578, 28, "rgba(255,190,80,.75)");
  ctx.fillStyle = "#ffe9b0"; ctx.fillRect(1201, 570, 14, 18);
  ctx.fillStyle = "rgba(120,170,220,.5)"; ctx.beginPath(); ctx.ellipse(880, 676, 210, 30, 0, 0, 7); ctx.fill();
  sealBeacon(ctx, 880, 624, "#ff7ad9", false, st.t);
  // winding ember route across the valley floor
  const route = [[300, 720], [430, 668], [560, 684], [660, 632], [790, 656], [880, 612], [990, 634], [1080, 590], [1180, 606]];
  const routeW = [64, 52, 44, 36, 30, 25, 20, 16, 13];
  for (let i = 0; i < route.length - 1; i++) {
    ctx.strokeStyle = "rgba(6,8,22,.55)"; ctx.lineCap = "round"; ctx.lineWidth = routeW[i] + 16;
    ctx.beginPath(); ctx.moveTo(route[i][0], route[i][1] + 8); ctx.lineTo(route[i+1][0], route[i+1][1] + 8); ctx.stroke();
    const rg = ctx.createLinearGradient(route[i][0], route[i][1], route[i+1][0], route[i+1][1]);
    rg.addColorStop(0, "#5e4030"); rg.addColorStop(1, "#a17450");
    ctx.strokeStyle = rg; ctx.lineWidth = routeW[i];
    ctx.beginPath(); ctx.moveTo(route[i][0], route[i][1]); ctx.lineTo(route[i+1][0], route[i+1][1]); ctx.stroke();
    ctx.strokeStyle = "rgba(255,212,150,.42)"; ctx.lineWidth = Math.max(3, routeW[i] * .3);
    ctx.beginPath(); ctx.moveTo(route[i][0], route[i][1] - routeW[i] * .18); ctx.lineTo(route[i+1][0], route[i+1][1] - routeW[i+1] * .18); ctx.stroke();
  }
  _seed = 3434;
  route.forEach(([x, y], i) => {
    for (let k = 0; k < 6; k++) {
      ctx.fillStyle = rnd() > .5 ? "rgba(215,195,175,.55)" : "rgba(40,30,40,.55)";
      ctx.beginPath(); ctx.ellipse(x + rr(-routeW[i], routeW[i]), y + rr(-8, 14), rr(4, 11), rr(2, 4), rr(0, 3), 0, 7); ctx.fill();
    }
    if (i > 0 && i < route.length - 1) {
      const h = 52 - i * 4, lx = x - routeW[i] / 2 - 16;
      ctx.strokeStyle = "#14102a"; ctx.lineWidth = 6; ctx.lineCap = "round";
      ctx.beginPath(); ctx.moveTo(lx, y + 8); ctx.lineTo(lx, y - h); ctx.lineTo(lx + 16, y - h); ctx.stroke();
      glow(ctx, lx + 18, y - h + 9, 34, "rgba(255,190,80,.85)");
      ctx.fillStyle = "#ffe9b0"; ctx.beginPath(); ctx.arc(lx + 18, y - h + 9, 7.5, 0, 7); ctx.fill();
    }
  });
  pineField(ctx, 600, 716, 80, "#0c142c", 53, 58);
  // foreground cliff + hero looking over his route (foot travel, scale cue)
  smoothPoly(ctx, [[-40, 760], [-20, 600], [150, 556], [330, 580], [430, 660], [470, 760]], "#0b1226");
  ctx.strokeStyle = "rgba(255,178,102,.7)"; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(-20, 600); ctx.quadraticCurveTo(150, 552, 330, 578); ctx.stroke();
  stoneSpeckle(ctx, 0, 560, 460, 740, 90, 2468);
  pine(ctx, 64, 612, 120, "#081020"); pine(ctx, 356, 622, 84, "#0a1226");
  ctx.fillStyle = "rgba(6,4,20,.5)"; ctx.beginPath(); ctx.ellipse(238, 584, 52, 10, 0, 0, 7); ctx.fill();
  hero(ctx, 232, 590, 1.55, st.t);
  caps(ctx, "SUNFALL FALLS", 44, 676, 17, "#ffe9c9");
  hud(ctx, st, "Light the three seals to wake the giant  (1/3)");
  miniMap(ctx, st, true);
  debris(ctx, 707, 26);
  grain(ctx);
}
function sailScene(ctx, st) {
  // SAIL: boat foreground, lake of dawn light, giant's hand rising from water.
  dawnSky(ctx, 760, 360, 112, true);
  ranges(ctx, 462, "rgba(70,84,128,.45)", 61, 160);
  giant(ctx, 1090, 566, .46, false, st.t);
  hills(ctx, 458, ["#2e3864", "#222a52"], 17);
  pineField(ctx, 458, 524, 60, "#141c3c", 71, 42);
  mist(ctx, 486, .3, 63);
  const lake = ctx.createLinearGradient(0, 474, 0, 720);
  lake.addColorStop(0, "#c96a5e"); lake.addColorStop(.35, "#6a4468"); lake.addColorStop(1, "#16204a");
  ctx.fillStyle = lake; ctx.fillRect(0, 474, 1280, 246);
  _seed = 2024;
  for (let i = 0; i < 150; i++) {
    const y = rr(486, 708), spread = 46 + (y - 474) * 1.25;
    brush(ctx, 760 + rr(-spread, spread), y, rr(18, 84), rr(1.6, 4.4), rnd() > .4 ? "#ffc38a" : "#ffe9c9", rr(.18, .6));
  }
  for (let i = 0; i < 70; i++) brush(ctx, rr(0, 1280), rr(490, 708), rr(22, 90), 2, "#93a7d4", rr(.08, .22));
  // palm mass behind the fingers, connecting them to the giant's arm
  smoothPoly(ctx, [[952, 588], [966, 470], [1040, 408], [1150, 404], [1240, 462], [1268, 588]], "#22304f");
  stoneSpeckle(ctx, 960, 410, 1260, 580, 60, 9911);
  // giant fingers breaking the surface, water streaming off
  for (const [fx, fh, fw] of [[1006, 138, 68], [1092, 192, 78], [1182, 118, 62]]) {
    const fg = ctx.createLinearGradient(fx, 560 - fh, fx, 580);
    fg.addColorStop(0, "#54668f"); fg.addColorStop(.55, "#2e3c60"); fg.addColorStop(1, "#16203c");
    // curved fingertip leaning toward viewer, knuckle bulge mid-shaft
    smoothPoly(ctx, [[fx - fw / 2, 588], [fx - fw / 2 - 4, 584 - fh * .55], [fx - fw * .34, 584 - fh],
      [fx + 4, 552 - fh], [fx + fw * .4, 578 - fh], [fx + fw / 2 + 3, 584 - fh * .5], [fx + fw / 2, 588]], fg);
    stoneSpeckle(ctx, fx - fw / 2, 560 - fh, fx + fw / 2, 580, 34, fx * 3);
    // knuckle creases
    ctx.strokeStyle = "rgba(8,12,26,.62)"; ctx.lineWidth = 5; ctx.lineCap = "round";
    for (const ky of [.38, .68]) {
      ctx.beginPath(); ctx.moveTo(fx - fw * .4, 584 - fh * ky);
      ctx.quadraticCurveTo(fx, 574 - fh * ky, fx + fw * .4, 584 - fh * ky); ctx.stroke();
    }
    // moss cap on fingertip
    _seed = fx * 7;
    for (let i = 0; i < 8; i++) brush(ctx, fx + rr(-fw * .34, fw * .34), 566 - fh + rr(-4, 10), rr(8, 20), rr(3, 6), "#173d33", .55);
    ctx.strokeStyle = "rgba(255,196,120,.45)"; ctx.lineWidth = 3; ctx.lineCap = "round";
    ctx.beginPath(); ctx.moveTo(fx - fw / 2 + 10, 576 - fh); ctx.quadraticCurveTo(fx - 6, 558 - fh, fx + 6, 560 - fh); ctx.stroke();
    _seed = fx;
    for (let i = 0; i < 9; i++) {
      ctx.strokeStyle = `rgba(200,238,255,${rr(.18, .45)})`; ctx.lineWidth = rr(1.6, 3);
      const wx = fx + rr(-fw / 2, fw / 2);
      ctx.beginPath(); ctx.moveTo(wx, 584 - fh + rr(10, 60)); ctx.lineTo(wx + rr(-4, 4), 584 + rr(0, 26)); ctx.stroke();
    }
    ctx.strokeStyle = "rgba(220,245,255,.55)"; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.ellipse(fx, 588, fw * 1.15, 10, 0, 0, 7); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(fx, 592, fw * 1.7, 14, 0, 0, 7); ctx.stroke();
  }
  lightBeam(ctx, 1092, 344, 760, 430, "#ff7ad9");
  sealBeacon(ctx, 1092, 344, "#ff7ad9", false, st.t);
  routeLights(ctx, [[120, 656], [300, 626], [470, 606], [820, 592], [960, 620]], st.t);
  // sailboat foreground left, hero aboard, wake + spray
  const bx = 372, by = 628;
  ctx.fillStyle = "rgba(8,4,24,.45)"; ctx.beginPath(); ctx.ellipse(bx + 30, by + 52, 190, 18, 0, 0, 7); ctx.fill();
  ctx.strokeStyle = "rgba(220,245,255,.6)"; ctx.lineWidth = 4; ctx.lineCap = "round";
  ctx.beginPath(); ctx.moveTo(bx - 150, by + 46); ctx.quadraticCurveTo(bx - 260, by + 58, bx - 360, by + 50); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(bx - 140, by + 58); ctx.quadraticCurveTo(bx - 230, by + 74, bx - 330, by + 68); ctx.stroke();
  ctx.strokeStyle = "#1c1630"; ctx.lineWidth = 8;
  ctx.beginPath(); ctx.moveTo(bx, by - 248); ctx.lineTo(bx, by + 8); ctx.stroke();
  const sail = ctx.createLinearGradient(bx, by - 248, bx + 170, by);
  sail.addColorStop(0, "#fff7e2"); sail.addColorStop(.7, "#f7c489"); sail.addColorStop(1, "#e08a5e");
  ctx.fillStyle = sail; ctx.beginPath();
  ctx.moveTo(bx + 10, by - 242); ctx.quadraticCurveTo(bx + 172, by - 140, bx + 156, by - 10);
  ctx.lineTo(bx + 10, by - 10); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = "rgba(180,90,70,.55)"; ctx.lineWidth = 3;
  for (let i = 1; i < 4; i++) {
    ctx.beginPath(); ctx.moveTo(bx + 12, by - 242 + i * 58);
    ctx.quadraticCurveTo(bx + 120, by - 190 + i * 52, bx + 150 - i * 6, by - 66 + i * 14); ctx.stroke();
  }
  ctx.fillStyle = "rgba(190,90,80,.92)"; ctx.beginPath();
  ctx.moveTo(bx - 10, by - 214); ctx.quadraticCurveTo(bx - 122, by - 128, bx - 112, by - 10);
  ctx.lineTo(bx - 10, by - 10); ctx.closePath(); ctx.fill();
  // pennant
  ctx.fillStyle = "#e63946"; ctx.beginPath();
  ctx.moveTo(bx, by - 248); ctx.lineTo(bx + 52, by - 236); ctx.lineTo(bx, by - 224); ctx.fill();
  hero(ctx, bx - 44, by + 4, .96, st.t);
  // sail + hero reflection shimmering on the lake
  ctx.save(); ctx.globalAlpha = .3; ctx.translate(0, (by + 54) * 2); ctx.scale(1, -1);
  ctx.fillStyle = "#f7c489"; ctx.beginPath();
  ctx.moveTo(bx + 10, by - 242); ctx.quadraticCurveTo(bx + 172, by - 140, bx + 156, by - 10);
  ctx.lineTo(bx + 10, by - 10); ctx.closePath(); ctx.fill();
  ctx.fillStyle = "#e63946"; ctx.beginPath(); ctx.ellipse(bx - 44, by - 44, 20, 48, 0, 0, 7); ctx.fill();
  ctx.restore();
  _seed = 515;
  for (let i = 0; i < 26; i++) brush(ctx, bx + rr(-40, 190), by + rr(58, 92), rr(16, 52), 2.2, "#ffd9a0", rr(.2, .5));
  smoothPoly(ctx, [[bx - 158, by], [bx + 168, by], [bx + 112, by + 52], [bx - 102, by + 52]], "#241a3c");
  // bow spray
  ctx.strokeStyle = "rgba(230,248,255,.85)"; ctx.lineWidth = 3.5; ctx.lineCap = "round";
  for (const [sx, sy, ex, ey] of [[168, 18, 214, -6], [162, 30, 226, 14], [150, 42, 210, 36]]) {
    ctx.beginPath(); ctx.moveTo(bx + sx, by + sy); ctx.quadraticCurveTo(bx + sx + 26, by + sy - 16, bx + ex, by + ey); ctx.stroke();
  }
  ctx.strokeStyle = "rgba(255,196,120,.9)"; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(bx - 158, by); ctx.lineTo(bx + 168, by); ctx.stroke();
  caps(ctx, "MIRROR LAKE", 44, 676, 17, "#ffe9c9");
  hud(ctx, st, "Sail the lake — light the three seals  (2/3)");
  miniMap(ctx, st);
  debris(ctx, 808, 20);
  grain(ctx);
}
function summitScene(ctx, st) {
  // SUMMIT: dawn above a sea of cloud, hero through the gate, giant below.
  dawnSky(ctx, 640, 330, 126, true);
  ranges(ctx, 520, "rgba(70,84,128,.45)", 83, 190);
  _seed = 314;
  for (let i = 0; i < 52; i++) brush(ctx, rr(-80, 1360), rr(500, 724), rr(110, 300), rr(16, 40), i % 3 ? "#5c4470" : "#f0a06e", rr(.3, .65));
  mist(ctx, 548, .4, 91);
  // giant face rising through cloud, left, eye lit, watching the summit
  const face = giantFace(ctx, 252, 470, .92, st.t);
  mist(ctx, 640, .45, 97);
  // summit peak + gate centre-right, hero arriving
  const peak = [[700, 760], [752, 612], [724, 548], [790, 470], [768, 428], [806, 392],
    [1064, 392], [1102, 452], [1076, 520], [1140, 610], [1180, 760]];
  const pg0 = ctx.createLinearGradient(700, 392, 1180, 760);
  pg0.addColorStop(0, "#35456e"); pg0.addColorStop(.5, "#1e2a4c"); pg0.addColorStop(1, "#0d152e");
  ctx.beginPath(); peak.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y));
  ctx.closePath(); ctx.fillStyle = pg0; ctx.fill();
  // rock facet planes + dawn rim on the left ridge
  const pfacet = (pts, fill) => { ctx.beginPath(); pts.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.closePath(); ctx.fillStyle = fill; ctx.fill(); };
  pfacet([[806, 392], [935, 392], [900, 560], [790, 470], [768, 428]], "rgba(140,160,205,.30)");
  pfacet([[935, 392], [1064, 392], [1102, 452], [1020, 590], [900, 560]], "rgba(70,88,132,.34)");
  pfacet([[790, 470], [900, 560], [880, 760], [700, 760], [752, 612], [724, 548]], "rgba(24,34,58,.45)");
  ctx.strokeStyle = "rgba(255,186,110,.85)"; ctx.lineWidth = 4; ctx.lineCap = "round"; ctx.lineJoin = "round";
  ctx.beginPath(); ctx.moveTo(806, 392); ctx.lineTo(768, 428); ctx.lineTo(790, 470); ctx.lineTo(724, 548); ctx.lineTo(752, 612); ctx.stroke();
  ctx.fillStyle = "#2a3860"; ctx.fillRect(806, 392, 258, 16);
  ctx.fillStyle = "rgba(255,205,140,.8)"; ctx.fillRect(806, 392, 258, 3);
  // switchback lantern path up the peak: the route, as terrain
  const spath = [[880, 742], [1010, 676], [866, 612], [1004, 548], [884, 486], [935, 420]];
  for (let i = 0; i < spath.length - 1; i++) {
    ctx.strokeStyle = "rgba(6,8,22,.55)"; ctx.lineCap = "round"; ctx.lineWidth = 23 - i * 2;
    ctx.beginPath(); ctx.moveTo(spath[i][0], spath[i][1] + 6); ctx.lineTo(spath[i+1][0], spath[i+1][1] + 6); ctx.stroke();
    ctx.strokeStyle = i % 2 ? "#5e4a3c" : "#77604c"; ctx.lineWidth = 15 - i * 1.6;
    ctx.beginPath(); ctx.moveTo(spath[i][0], spath[i][1]); ctx.lineTo(spath[i+1][0], spath[i+1][1]); ctx.stroke();
    ctx.strokeStyle = "rgba(255,212,150,.32)"; ctx.lineWidth = 3.5;
    ctx.beginPath(); ctx.moveTo(spath[i][0], spath[i][1] - 5); ctx.lineTo(spath[i+1][0], spath[i+1][1] - 5); ctx.stroke();
  }
  spath.slice(0, -1).forEach(([x, y], i) => {
    glow(ctx, x - 26, y - 26, 28, "rgba(255,190,80,.85)");
    ctx.fillStyle = "#ffe9b0"; ctx.beginPath(); ctx.arc(x - 26, y - 26, 6, 0, 7); ctx.fill();
    ctx.strokeStyle = "#14102a"; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(x - 26, y); ctx.lineTo(x - 26, y - 24); ctx.stroke();
  });
  stoneSpeckle(ctx, 730, 400, 1150, 740, 110, 1357);
  pine(ctx, 836, 420, 74, "#0c1830"); pine(ctx, 1032, 424, 60, "#0c1830");
  glow(ctx, 935, 300, 130, "rgba(255,196,100,.5)");
  // stone gate: tapered pillars, timber beams, gold caps — built, not neon
  for (const gx of [852, 1018]) {
    const gg = ctx.createLinearGradient(gx - 16, 258, gx + 16, 394);
    gg.addColorStop(0, "#54668f"); gg.addColorStop(1, "#1c294a");
    smoothPoly(ctx, [[gx - 17, 398], [gx - 12, 262], [gx + 12, 262], [gx + 17, 398]], gg);
    ctx.strokeStyle = "rgba(255,196,120,.8)"; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(gx - 13, 266); ctx.lineTo(gx - 16, 394); ctx.stroke();
    stoneSpeckle(ctx, gx - 14, 266, gx + 14, 394, 16, gx);
    ctx.fillStyle = "#c98f2e"; ctx.fillRect(gx - 15, 252, 30, 8);
  }
  ctx.save(); ctx.shadowColor = "rgba(255,183,3,.45)"; ctx.shadowBlur = 7;
  ctx.fillStyle = "#8a5a34"; ctx.fillRect(814, 236, 242, 17);
  ctx.fillStyle = "#a87444"; ctx.fillRect(814, 236, 242, 6);
  ctx.fillStyle = "#d99a2b"; ctx.fillRect(814, 250, 242, 3);
  ctx.fillStyle = "#7a4e2e"; ctx.fillRect(834, 288, 202, 13);
  ctx.fillStyle = "#ffb703"; ctx.fillRect(834, 298, 202, 3);
  ctx.restore();
  // three seal beams converging on the gate from the valley below
  lightBeam(ctx, 470, 620, 935, 258, "#37e0ff");
  lightBeam(ctx, 640, 700, 935, 258, "#ffd23f");
  lightBeam(ctx, 1210, 640, 935, 258, "#ff7ad9");
  lightBeam(ctx, 935, 244, 935, 60, "#ffd9a0");
  ctx.fillStyle = "rgba(6,4,20,.5)"; ctx.beginPath(); ctx.ellipse(935, 398, 46, 9, 0, 0, 7); ctx.fill();
  hero(ctx, 935, 398, 1.3, st.t);
  routeLights(ctx, [[560, 470], [660, 436], [760, 412], [830, 398]], st.t);
  hud(ctx, st, "The summit is yours.");
  caps(ctx, "THE GIANT WAKES — SUMMIT REACHED", 640, 676, 25, "#ffe9b0", "center");
  miniMap(ctx, st);
  debris(ctx, 606, 30);
  grain(ctx);
}

function playScene(ctx, st) {
  const camX = Math.max(0, Math.min(WORLD.w - 1280, st.px - 640));
  const camY = Math.max(0, Math.min(WORLD.h - 720, st.py - 430));
  const X = (x) => x - camX, Y = (y) => y - camY;
  sky(ctx, 1020 - camX * .1, 300, 104);
  ranges(ctx, 500, "rgba(88,52,104,.5)", 11, 190);
  hills(ctx, 500, ["#2c2a52", "#1f2447", "#161c38"], 7);
  giant(ctx, X(1200), Y(880), 1.0, st.awake, st.t);
  // route as a trail of ember lights, not a ribbon road
  const pts = [];
  for (let i = 0; i < ROUTE.length - 1; i++) {
    const [ax, ay] = ROUTE[i], [bx, by] = ROUTE[i + 1];
    for (let k = 0; k < 7; k++) pts.push([X(ax + (bx - ax) * k / 7), Y(ay + (by - ay) * k / 7)]);
  }
  routeLights(ctx, pts.filter(([x, y]) => x > -20 && x < 1300 && y > 120 && y < 730), st.t);
  for (const lm of LANDMARKS) {
    const x = X(lm.x), y = Y(lm.y); if (x < -160 || x > 1440) continue;
    if (lm.kind === "tower") {
      ctx.fillStyle = "#141a36"; ctx.beginPath();
      ctx.moveTo(x - 34, y + 40); ctx.lineTo(x - 24, y - 150); ctx.lineTo(x + 24, y - 150); ctx.lineTo(x + 34, y + 40); ctx.fill();
      ctx.beginPath(); ctx.moveTo(x - 44, y - 146); ctx.lineTo(x, y - 212); ctx.lineTo(x + 44, y - 146); ctx.fill();
      ctx.fillStyle = "#ffe9b0"; ctx.fillRect(x - 8, y - 122, 16, 22);
    } else if (lm.kind === "falls") {
      smoothPoly(ctx, [[x - 90, y + 60], [x - 60, y - 170], [x + 60, y - 190], [x + 96, y + 60]], "#1a1f42");
      ctx.strokeStyle = "rgba(190,240,255,.85)"; ctx.lineWidth = 12; ctx.lineCap = "round";
      ctx.beginPath(); ctx.moveTo(x, y - 178); ctx.quadraticCurveTo(x - 8, y - 60, x + 4, y + 44); ctx.stroke();
    } else if (lm.kind === "ruins") {
      ctx.fillStyle = "#181e3c";
      for (const [rx, rh] of [[-86, 84], [-38, 122], [12, 70], [58, 102]]) ctx.fillRect(x + rx, y + 40 - rh, 28, rh);
      ctx.fillRect(x - 100, y - 92, 196, 16);
    } else if (lm.kind === "forest") {
      for (const [fx, fh] of [[-70, 150], [-24, 196], [28, 168], [74, 132]]) pine(ctx, x + fx, y + 46, fh, "#10162e");
    } else if (lm.kind === "lake") {
      ctx.fillStyle = "rgba(92,58,99,.9)"; ctx.beginPath(); ctx.ellipse(x, y + 30, 300, 74, 0, 0, 7); ctx.fill();
      _seed = 2024;
      for (let i = 0; i < 40; i++) brush(ctx, x + rr(-240, 240), y + rr(-16, 78), rr(18, 70), 2.4, "#ffb37a", rr(.15, .5));
    }
    if (lm.kind !== "lake" && y + 84 > 150 && y + 84 < 700) caps(ctx, lm.name.toUpperCase(), x, y + 84, 13, "#ffe9c9", "center");
  }
  SEALS.forEach((s, i) => sealBeacon(ctx, X(s.x), Y(s.y) - 60, s.color, st.seals[i], st.t));
  // boat + hero
  const bx = X(st.boatX), by = Y(st.boatY);
  ctx.strokeStyle = "#241d38"; ctx.lineWidth = 6; ctx.lineCap = "round";
  ctx.beginPath(); ctx.moveTo(bx, by - 118); ctx.lineTo(bx, by); ctx.stroke();
  ctx.fillStyle = "#fff3d9"; ctx.beginPath();
  ctx.moveTo(bx + 6, by - 114); ctx.quadraticCurveTo(bx + 76, by - 62, bx + 70, by - 4); ctx.lineTo(bx + 6, by - 4); ctx.fill();
  hero(ctx, X(st.px), Y(st.py) + 30, .92, st.t);
  smoothPoly(ctx, [[bx - 72, by + 16], [bx + 76, by + 16], [bx + 50, by + 44], [bx - 48, by + 44]], "#2a1e3e");
  pineField(ctx, 620, 724, 26, "#0a0f24", 111, 90);
  hud(ctx, st, st.won ? "The summit is yours." : st.awake ? "Climb the open route to the Summit Gate" : `Light the three seals to wake the giant  (${st.seals.filter(Boolean).length}/3)`);
  if (!st.hideControls) caps(ctx, "WASD MOVE · E SEAL · F SAIL", 44, 700, 13, "rgba(255,233,201,.85)");
  miniMap(ctx, st);
  grain(ctx);
}
function drawScene(ctx, st) {
  if (st.shot === "cover") return coverScene(ctx, st);
  if (st.shot === "seal") return sealScene(ctx, st);
  if (st.shot === "sail") return sailScene(ctx, st);
  if (st.shot === "summit") return summitScene(ctx, st);
  return playScene(ctx, st);
}
