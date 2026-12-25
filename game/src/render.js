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
  ctx.quadraticCurveTo(24, -70, 30, -6); ctx.quadraticCurveTo(12, 2, -4, 0);
  ctx.quadraticCurveTo(-26, 2, -34, -8); ctx.quadraticCurveTo(-22, -66, 0, -98);
  ctx.fill();
  ctx.strokeStyle = "rgba(255,170,90,.8)"; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(0, -98); ctx.quadraticCurveTo(24, -70, 30, -6); ctx.stroke();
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
  const DARK = "#241d38", MID = "#372b4e", LIT = "#55406e";
  const bob = awake ? Math.sin(t / 900) * 3 : 0;
  // far arm, hanging, darkest, in front-left foreground
  limb(ctx, [-118, -392 + bob], [-196, -238 + bob], 46, 36, "#1b1530", false);
  limb(ctx, [-196, -238 + bob], [-168, -96 + bob], 36, 30, "#1e1834", false);
  smoothPoly(ctx, [[-206, -118 + bob], [-140, -122 + bob], [-128, -52 + bob], [-164, -22 + bob], [-204, -48 + bob]], "#1e1834");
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
  smoothPoly(ctx, [[58, -566 + bob], [84, -512 + bob], [66, -452 + bob], [16, -428 + bob], [30, -500 + bob]], "#46365e");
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
  for (let i = 0; i < 26; i++) brush(ctx, rr(-150, 160), rr(-560, -210) + bob, rr(24, 80), rr(3, 8), rnd() > .5 ? "#6b4f86" : "#1a1430", .22);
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
function miniMap(ctx, st) {
  // small parchment map, bottom-right: route, landmarks, seals, you
  const mx = 1052, my = 528, mw = 188, mh = 132;
  ctx.save();
  ctx.fillStyle = "rgba(38,26,48,.72)"; ctx.beginPath(); ctx.roundRect(mx, my, mw, mh, 12); ctx.fill();
  ctx.strokeStyle = "rgba(255,200,130,.5)"; ctx.lineWidth = 1.5; ctx.stroke();
  const px = (x) => mx + 14 + (x / WORLD.w) * (mw - 28);
  const py = (y) => my + 26 + (y / WORLD.h) * (mh - 40);
  ctx.fillStyle = "rgba(84,140,190,.75)"; ctx.beginPath();
  ctx.ellipse(px(1200), py(1440), 34, 9, 0, 0, 7); ctx.fill();
  ctx.strokeStyle = "rgba(255,220,150,.9)"; ctx.lineWidth = 2.4; ctx.lineJoin = "round";
  ctx.beginPath(); ROUTE.forEach(([x, y], i) => i ? ctx.lineTo(px(x), py(y)) : ctx.moveTo(px(x), py(y))); ctx.stroke();
  for (const lm of LANDMARKS) { ctx.fillStyle = "#f7e3c3"; ctx.beginPath(); ctx.arc(px(lm.x), py(lm.y), 3, 0, 7); ctx.fill(); }
  SEALS.forEach((s, i) => { ctx.fillStyle = st.seals[i] ? s.color : "rgba(255,240,220,.4)"; ctx.beginPath(); ctx.arc(px(s.x), py(s.y), 4.4, 0, 7); ctx.fill(); });
  ctx.fillStyle = "#8d7bb5"; ctx.beginPath(); ctx.arc(px(1200), py(430), 7, 0, 7); ctx.fill();
  ctx.fillStyle = "#ff5964"; ctx.beginPath(); ctx.arc(px(st.px), py(st.py), 5, 0, 7); ctx.fill();
  ctx.strokeStyle = "#fff"; ctx.lineWidth = 1.6; ctx.stroke();
  caps(ctx, "VALLEY MAP", mx + mw / 2, my + 19, 12, "#ffe9c9", "center");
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

function coverScene(ctx, st) {
  sky(ctx, 880, 330, 128);
  ranges(ctx, 520, "rgba(88,52,104,.55)", 11, 210);
  ranges(ctx, 566, "rgba(58,38,84,.8)", 23, 170);
  hills(ctx, 540, ["#2c2a52", "#1f2447", "#161c38"], 7);
  // river catching the sunset, winding through the valley floor
  ctx.strokeStyle = "rgba(255,166,88,.16)"; ctx.lineWidth = 9; ctx.lineCap = "round";
  ctx.beginPath(); ctx.moveTo(120, 720); ctx.bezierCurveTo(330, 640, 520, 676, 760, 626);
  ctx.bezierCurveTo(960, 584, 1120, 622, 1290, 590); ctx.stroke();
  ctx.strokeStyle = "rgba(255,220,170,.26)"; ctx.lineWidth = 2.5; ctx.stroke();
  pineField(ctx, 560, 700, 90, "#10162e", 31, 54);
  // distant landmarks as silhouettes, no labels explaining them
  ctx.fillStyle = "#141a36"; // falls cliff, left
  smoothPoly(ctx, [[38, 720], [52, 470], [150, 440], [196, 520], [210, 720]], "#141a36");
  ctx.strokeStyle = "rgba(160,230,255,.8)"; ctx.lineWidth = 13; ctx.lineCap = "round";
  ctx.beginPath(); ctx.moveTo(128, 452); ctx.quadraticCurveTo(118, 560, 132, 664); ctx.stroke();
  ctx.strokeStyle = "rgba(240,252,255,.9)"; ctx.lineWidth = 5; ctx.stroke();
  glow(ctx, 132, 664, 60, "rgba(120,220,255,.4)");
  ctx.fillStyle = "#141a36"; // watchtower, right, one lit window
  ctx.beginPath(); ctx.moveTo(972, 720); ctx.lineTo(982, 548); ctx.lineTo(1022, 548); ctx.lineTo(1034, 720); ctx.fill();
  ctx.beginPath(); ctx.moveTo(964, 552); ctx.lineTo(1002, 492); ctx.lineTo(1042, 552); ctx.fill();
  glow(ctx, 1002, 592, 30, "rgba(255,190,80,.7)");
  ctx.fillStyle = "#ffe9b0"; ctx.fillRect(995, 583, 14, 18);
  // broken crown ruins, centre-left
  ctx.fillStyle = "#181e3c";
  for (const [rx, rh] of [[300, 74], [344, 108], [388, 62], [428, 92]]) ctx.fillRect(rx, 646 - rh, 26, rh);
  ctx.fillRect(288, 530, 176, 16);
  // three seal beacons lit across the valley
  sealBeacon(ctx, 132, 430, "#37e0ff", true, st.t);
  sealBeacon(ctx, 376, 506, "#ffd23f", true, st.t);
  sealBeacon(ctx, 918, 626, "#ff7ad9", true, st.t);
  // the giant, hero in its raised palm
  const g = giant(ctx, 556, 792, 1.04, true, st.t);
  hero(ctx, g.palm[0] - 10, g.palm[1] + 6, .8, st.t);
  // summit gate on the peak beyond the hand, route lights palm -> gate
  ctx.fillStyle = "#141a36";
  // flat summit plateau so both gate pillars stand on the peak, not in air
  ctx.beginPath(); ctx.moveTo(1062, 720); ctx.lineTo(1138, 196); ctx.lineTo(1234, 196);
  ctx.lineTo(1280, 300); ctx.lineTo(1280, 720); ctx.fill();
  ctx.fillStyle = "#1d2447"; ctx.fillRect(1138, 196, 96, 12);
  glow(ctx, 1186, 150, 66, "rgba(255,190,80,.55)");
  ctx.strokeStyle = "#ffb703"; ctx.lineWidth = 7; ctx.lineCap = "round";
  ctx.beginPath(); ctx.moveTo(1152, 196); ctx.lineTo(1152, 128); ctx.moveTo(1220, 196); ctx.lineTo(1220, 128);
  ctx.moveTo(1136, 122); ctx.lineTo(1236, 122); ctx.moveTo(1144, 152); ctx.lineTo(1228, 152); ctx.stroke();
  routeLights(ctx, [[1052, 158], [1096, 142], [1136, 130]], st.t);
  // foreground pine silhouettes framing the moment
  pine(ctx, 26, 736, 300, "#0a0f24"); pine(ctx, 96, 742, 210, "#0d1229");
  pine(ctx, 1258, 738, 260, "#0a0f24");
  hud(ctx, st, "Wake the giant. Cross the valley.");
  grain(ctx);
}
function sealScene(ctx, st) {
  sky(ctx, 1020, 250, 104);
  ranges(ctx, 500, "rgba(88,52,104,.5)", 41, 190);
  hills(ctx, 520, ["#2c2a52", "#1c2144", "#131936"], 13);
  // the falls: one great cliff, water as light
  smoothPoly(ctx, [[70, 720], [110, 210], [330, 150], [470, 250], [520, 720]], "#1a1f42");
  smoothPoly(ctx, [[330, 150], [470, 250], [520, 720], [420, 720], [400, 300]], "#232a52");
  _seed = 606;
  for (let i = 0; i < 34; i++) {
    const x = rr(215, 360);
    ctx.strokeStyle = `rgba(${170 + rr(0, 70)},${225 + rr(0, 30)},255,${rr(.25, .8)})`;
    ctx.lineWidth = rr(2, 7); ctx.lineCap = "round";
    ctx.beginPath(); ctx.moveTo(x, rr(168, 220));
    ctx.quadraticCurveTo(x + rr(-16, 16), 430, x + rr(-26, 26), rr(600, 668)); ctx.stroke();
  }
  glow(ctx, 292, 648, 170, "rgba(120,220,255,.45)");
  ctx.fillStyle = "rgba(190,240,255,.5)"; ctx.beginPath(); ctx.ellipse(292, 664, 190, 34, 0, 0, 7); ctx.fill();
  for (let i = 0; i < 16; i++) brush(ctx, rr(140, 460), rr(560, 680), rr(40, 110), rr(6, 16), "#dff6ff", rr(.08, .22));
  pine(ctx, 150, 226, 92, "#10162e"); pine(ctx, 430, 262, 76, "#10162e"); pine(ctx, 96, 300, 64, "#131a36");
  // stepping-stone route across the pool to the seal
  _seed = 88;
  for (let i = 0; i < 7; i++) {
    const x = 470 + i * 92, y = 676 - i * 13;
    ctx.fillStyle = "#2c2a52"; ctx.beginPath(); ctx.ellipse(x, y, rr(34, 48), 13, 0, 0, 7); ctx.fill();
    ctx.strokeStyle = "rgba(255,190,110,.55)"; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.ellipse(x, y - 3, rr(30, 42), 10, 0, Math.PI * 1.05, Math.PI * 1.95); ctx.stroke();
  }
  pineField(ctx, 580, 712, 46, "#0e1430", 53, 66);
  // hero large in the foreground, seal crystal before him
  ctx.fillStyle = "rgba(6,4,20,.45)"; ctx.beginPath(); ctx.ellipse(880, 668, 86, 17, 0, 0, 7); ctx.fill();
  hero(ctx, 836, 664, 1.55, st.t);
  smoothPoly(ctx, [[962, 668], [986, 560], [1022, 560], [1046, 668]], "#232a52");
  sealBeacon(ctx, 1004, 512, "#37e0ff", true, st.t);
  routeLights(ctx, [[908, 560], [954, 536]], st.t);
  caps(ctx, "SUNFALL FALLS", 44, 676, 17, "#ffe9c9");
  hud(ctx, st, "Light the three seals to wake the giant  (1/3)");
  miniMap(ctx, st);
  grain(ctx);
}
function sailScene(ctx, st) {
  sky(ctx, 640, 392, 118);
  ranges(ctx, 452, "rgba(88,52,104,.45)", 61, 150);
  // giant asleep on the far shore, small against the sky
  giant(ctx, 972, 560, .5, false, st.t);
  hills(ctx, 452, ["#33305e", "#262a52"], 17);
  pineField(ctx, 452, 520, 60, "#171d3e", 71, 44);
  // mirror lake: sunset reflection
  const lake = ctx.createLinearGradient(0, 470, 0, 720);
  lake.addColorStop(0, "#b6536b"); lake.addColorStop(.4, "#5c3a63"); lake.addColorStop(1, "#1c2144");
  ctx.fillStyle = lake; ctx.fillRect(0, 470, 1280, 250);
  _seed = 2024;
  for (let i = 0; i < 130; i++) {
    const y = rr(482, 706), spread = 40 + (y - 470) * 1.15;
    brush(ctx, 640 + rr(-spread, spread), y, rr(16, 74), rr(1.6, 4), rnd() > .4 ? "#ffb37a" : "#ffd9a0", rr(.16, .55));
  }
  for (let i = 0; i < 60; i++) brush(ctx, rr(0, 1280), rr(486, 706), rr(20, 80), 2, "#8d7bb5", rr(.08, .2));
  // buoy route lights across the water
  routeLights(ctx, [[150, 640], [330, 612], [500, 592], [800, 578], [980, 596], [1140, 628]], st.t);
  sealBeacon(ctx, 1168, 512, "#ff7ad9", false, st.t);
  // sailboat centre, hero aboard
  const bx = 640, by = 612;
  ctx.fillStyle = "rgba(8,4,24,.4)"; ctx.beginPath(); ctx.ellipse(bx, by + 44, 130, 15, 0, 0, 7); ctx.fill();
  ctx.strokeStyle = "#241d38"; ctx.lineWidth = 7; ctx.lineCap = "round";
  ctx.beginPath(); ctx.moveTo(bx, by - 196); ctx.lineTo(bx, by + 6); ctx.stroke();
  const sail = ctx.createLinearGradient(bx, by - 196, bx + 130, by);
  sail.addColorStop(0, "#fff3d9"); sail.addColorStop(1, "#f0b27a");
  ctx.fillStyle = sail; ctx.beginPath();
  ctx.moveTo(bx + 8, by - 192); ctx.quadraticCurveTo(bx + 128, by - 110, bx + 118, by - 8);
  ctx.lineTo(bx + 8, by - 8); ctx.closePath(); ctx.fill();
  ctx.fillStyle = "rgba(190,120,110,.85)"; ctx.beginPath();
  ctx.moveTo(bx - 8, by - 168); ctx.quadraticCurveTo(bx - 92, by - 100, bx - 84, by - 8);
  ctx.lineTo(bx - 8, by - 8); ctx.closePath(); ctx.fill();
  hero(ctx, bx - 34, by + 2, .78, st.t);
  smoothPoly(ctx, [[bx - 118, by], [bx + 124, by], [bx + 82, by + 40], [bx - 76, by + 40]], "#2a1e3e");
  ctx.strokeStyle = "rgba(255,190,110,.8)"; ctx.lineWidth = 3.5;
  ctx.beginPath(); ctx.moveTo(bx - 118, by); ctx.lineTo(bx + 124, by); ctx.stroke();
  caps(ctx, "MIRROR LAKE", 44, 676, 17, "#ffe9c9");
  hud(ctx, st, "Sail the lake — light the three seals  (2/3)");
  miniMap(ctx, st);
  grain(ctx);
}
function summitScene(ctx, st) {
  sky(ctx, 300, 300, 112);
  ranges(ctx, 540, "rgba(88,52,104,.5)", 83, 200);
  // sea of cloud below the summit
  _seed = 314;
  for (let i = 0; i < 42; i++) brush(ctx, rr(-60, 1340), rr(520, 716), rr(90, 260), rr(14, 34), i % 3 ? "#4a2a5e" : "#e88a6a", rr(.25, .6));
  // giant's head and raised arm fill the left of frame, eye lit
  const g = giant(ctx, 330, 880, 1.28, true, st.t);
  // summit gate on its peak, right, hero arriving through it
  ctx.fillStyle = "#141a36";
  // flat summit plateau under both gate pillars and the hero's feet
  ctx.beginPath(); ctx.moveTo(806, 720); ctx.lineTo(862, 372); ctx.lineTo(1074, 372); ctx.lineTo(1130, 720); ctx.fill();
  ctx.fillStyle = "#1d2447"; ctx.fillRect(862, 372, 212, 14);
  pineField(ctx, 600, 716, 30, "#0e1430", 97, 60);
  glow(ctx, 968, 292, 110, "rgba(255,190,80,.6)");
  ctx.strokeStyle = "#ffb703"; ctx.lineWidth = 11; ctx.lineCap = "round";
  ctx.beginPath(); ctx.moveTo(896, 372); ctx.lineTo(896, 252); ctx.moveTo(1040, 372); ctx.lineTo(1040, 252);
  ctx.moveTo(868, 240); ctx.lineTo(1068, 240); ctx.moveTo(884, 282); ctx.lineTo(1052, 282); ctx.stroke();
  hero(ctx, 968, 374, .92, st.t);
  routeLights(ctx, [[g.palm[0] + 30, g.palm[1] + 26], [820, 330], [880, 316]], st.t);
  hud(ctx, st, "The summit is yours.");
  caps(ctx, "THE GIANT WAKES — SUMMIT REACHED", 640, 676, 25, "#ffe9b0", "center");
  miniMap(ctx, st);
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
