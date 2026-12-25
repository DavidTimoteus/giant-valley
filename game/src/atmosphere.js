// GIANT VALLEY atmosphere system: sky, dawn light, mist, terrain masses,
// stone texture and painterly grain shared by every scene.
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
