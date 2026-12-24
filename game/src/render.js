// Rendering: sky, mountains, the awakened stone giant, valley, landmarks, HUD map.
// Giant focal line: hero staff -> heart -> eyes -> raised arm -> summit.
// Calm sky/valley, giant carries the strongest contrast, hero is the red accent.
function drawScene(ctx, st) {
  const camX = st.camX ?? Math.max(0, Math.min(WORLD.w - 1280, st.px - 640));
  const camY = st.camY ?? Math.max(0, Math.min(WORLD.h - 720, st.py - 430));
  const X = (x) => x - camX, Y = (y) => y - camY;
  const sky = ctx.createLinearGradient(0, 0, 0, 720);
  sky.addColorStop(0, "#2e6dab"); sky.addColorStop(0.5, "#7fb9dd"); sky.addColorStop(1, "#cfeaf6");
  ctx.fillStyle = sky; ctx.fillRect(0, 0, 1280, 720);
  const sun = ctx.createRadialGradient(1120, 92, 8, 1120, 92, 150);
  sun.addColorStop(0, "rgba(255,243,176,.95)"); sun.addColorStop(0.35, "rgba(255,243,176,.45)"); sun.addColorStop(1, "rgba(255,243,176,0)");
  ctx.fillStyle = sun; ctx.fillRect(940, 0, 340, 260);
  ctx.fillStyle = "#fff3b0"; ctx.beginPath(); ctx.arc(1120, 92, 42, 0, 7); ctx.fill();
  ctx.fillStyle = "rgba(255,255,255,.75)";
  for (const [cx, cy, r] of [[200, 88, 36], [880, 66, 30], [520, 112, 24]]) {
    ctx.beginPath(); ctx.arc(cx, cy, r, 0, 7); ctx.arc(cx + r, cy + 5, r * .65, 0, 7); ctx.fill();
  }
  // distant peaks, two hazy layers with a lit right face (kept quiet behind the giant)
  for (const [par, base, hgt, dark, light] of [[.14, 445, 235, "#a9c3d8", "#c2d6e6"], [.26, 455, 262, "#84a3bc", "#a3bccd"]]) {
    for (let i = 0; i < 7; i++) {
      const bx = i * 225 - (camX * par % 225), top = base - hgt + (i % 3) * 38;
      ctx.fillStyle = dark;
      ctx.beginPath(); ctx.moveTo(bx - 130, base); ctx.lineTo(bx + 30, top); ctx.lineTo(bx + 30, base); ctx.fill();
      ctx.fillStyle = light;
      ctx.beginPath(); ctx.moveTo(bx + 30, top); ctx.lineTo(bx + 190, base); ctx.lineTo(bx + 30, base); ctx.fill();
      ctx.fillStyle = "rgba(240,248,255,.9)"; ctx.beginPath();
      ctx.moveTo(bx + 2, top + 52); ctx.lineTo(bx + 30, top); ctx.lineTo(bx + 60, top + 52); ctx.lineTo(bx + 30, top + 38); ctx.fill();
    }
  }
  // valley floor + mid hills the giant stands behind
  const gnd = ctx.createLinearGradient(0, 400, 0, 720);
  gnd.addColorStop(0, "#67ad66"); gnd.addColorStop(1, "#276b3c");
  ctx.fillStyle = gnd; ctx.fillRect(0, 415, 1280, 305);
  ctx.fillStyle = "#4d8f5c";
  for (const [hx, hr] of [[120, 300], [560, 360], [1040, 340], [1400, 300]]) {
    ctx.beginPath(); ctx.ellipse(hx - (camX * .45 % 240), 452, hr, 62, 0, Math.PI, 7); ctx.fill();
  }
  drawGiant(ctx, X(1200), Y(780), st.awake, st.t);
  // river + lake
  ctx.strokeStyle = "#35b6e8"; ctx.lineWidth = 34; ctx.lineCap = "round";
  ctx.beginPath(); ctx.moveTo(X(300), Y(1000));
  ctx.bezierCurveTo(X(700), Y(1250), X(1000), Y(1300), X(1200), Y(1420)); ctx.stroke();
  ctx.fillStyle = "#2ea8dd"; ctx.beginPath(); ctx.ellipse(X(1200), Y(1460), 330, 95, 0, 0, 7); ctx.fill();
  ctx.fillStyle = "rgba(255,255,255,.35)"; ctx.beginPath(); ctx.ellipse(X(1120), Y(1440), 180, 34, 0, 0, 7); ctx.fill();
  // ground route only: it ends at the giant's scaffold; the arm platforms carry it up
  const ground = ROUTE.slice(0, 9);
  ctx.strokeStyle = "rgba(90,70,40,.35)"; ctx.lineWidth = 31;
  ctx.beginPath(); ground.forEach(([x, y], i) => i ? ctx.lineTo(X(x), Y(y) + 5) : ctx.moveTo(X(x), Y(y) + 5)); ctx.stroke();
  ctx.strokeStyle = "#e8d29a"; ctx.lineWidth = 26;
  ctx.beginPath(); ground.forEach(([x, y], i) => i ? ctx.lineTo(X(x), Y(y)) : ctx.moveTo(X(x), Y(y))); ctx.stroke();
  ctx.strokeStyle = "rgba(255,255,255,.85)"; ctx.lineWidth = 4; ctx.setLineDash([14, 16]);
  ctx.beginPath(); ground.forEach(([x, y], i) => i ? ctx.lineTo(X(x), Y(y)) : ctx.moveTo(X(x), Y(y))); ctx.stroke();
  ctx.setLineDash([]);
  for (const tr of TREES) {
    const x = X(tr.x), y = Y(tr.y); if (x < -60 || x > 1340 || y < 380 || y > 780) continue;
    ctx.fillStyle = "rgba(0,0,0,.18)"; ctx.beginPath(); ctx.ellipse(x + 4, y + 4, tr.r, tr.r * .35, 0, 0, 7); ctx.fill();
    ctx.fillStyle = "#5d4028"; ctx.fillRect(x - 3, y - tr.r * .5, 6, tr.r * .55);
    ctx.fillStyle = tr.tone > .5 ? "#27854a" : "#2f9455";
    ctx.beginPath(); ctx.moveTo(x, y - tr.r * 2.2); ctx.lineTo(x + tr.r, y - tr.r * .3); ctx.lineTo(x, y - tr.r * .3); ctx.fill();
    ctx.fillStyle = tr.tone > .5 ? "#175c31" : "#1e6b3a";
    ctx.beginPath(); ctx.moveTo(x, y - tr.r * 2.2); ctx.lineTo(x - tr.r, y - tr.r * .3); ctx.lineTo(x, y - tr.r * .3); ctx.fill();
  }
  drawLandmarks(ctx, X, Y, st.t);
  SEALS.forEach((s, i) => drawSeal(ctx, X(s.x), Y(s.y), s, st.seals[i], st.t));
  // summit gate (skipped when its label would crop off the top, e.g. cover)
  if (Y(SUMMIT.y) - 122 > 24) {
  ctx.fillStyle = "rgba(0,0,0,.2)"; ctx.beginPath(); ctx.ellipse(X(SUMMIT.x), Y(SUMMIT.y) + 24, 86, 16, 0, 0, 7); ctx.fill();
  ctx.fillStyle = st.awake ? "#ffd23f" : "#8a8f98";
  ctx.fillRect(X(SUMMIT.x) - 70, Y(SUMMIT.y) - 90, 18, 110); ctx.fillRect(X(SUMMIT.x) + 52, Y(SUMMIT.y) - 90, 18, 110);
  ctx.fillRect(X(SUMMIT.x) - 78, Y(SUMMIT.y) - 108, 156, 22);
  label(ctx, "SUMMIT GATE", X(SUMMIT.x), Y(SUMMIT.y) - 122, 20, "#ffffff");
  }
  drawBoat(ctx, X(st.boatX), Y(st.boatY), st.riding);
  drawHero(ctx, X(st.px), Y(st.py), st);
  if (st.riding) { // hull in front of the hero's feet: he stands in the boat
    const bx = X(st.boatX), by = Y(st.boatY);
    ctx.fillStyle = "#8a5a3b"; ctx.beginPath();
    ctx.moveTo(bx - 58, by); ctx.lineTo(bx + 58, by); ctx.lineTo(bx + 36, by + 26); ctx.lineTo(bx - 36, by + 26); ctx.fill();
    ctx.fillStyle = "#a9744a"; ctx.fillRect(bx - 58, by, 116, 7);
  }
  ctx.fillStyle = "rgba(16,70,38,.9)";
  for (const [fx, fy, fr] of [[30, 725, 90], [150, 735, 70], [1180, 730, 95], [1060, 740, 65]]) { ctx.beginPath(); ctx.arc(fx, fy, fr, 0, 7); ctx.fill(); }
  ctx.fillStyle = "#1e7a42";
  for (const [fx, fy, fr] of [[60, 710, 55], [1150, 712, 60]]) { ctx.beginPath(); ctx.arc(fx, fy, fr, 0, 7); ctx.fill(); }
  drawHUD(ctx, st);
}
// Faceted stone giant: shadow face / lit face / warm rim on every mass, parts
// overlapping front-to-back, foreground hill + pines swallowing the feet.
function drawGiant(ctx, cx, baseY, awake, t) {
  const onScreen = baseY > 190 && baseY < 800;
  ctx.save(); ctx.translate(cx, baseY); ctx.scale(0.66, 0.66); ctx.translate(-cx, -baseY);
  const bob = awake ? Math.sin(t / 600) * 5 : 0;
  const SH = "#303b49", MD = "#5d6b7c", LT = "#b4c0cd", HI = "#d6dee7", RIM = "rgba(255,230,175,1)", OUT = "rgba(13,21,32,.88)";
  const poly = (pts, fill, stroke) => {
    ctx.beginPath(); pts.forEach(([dx, dy], i) => i ? ctx.lineTo(cx + dx, baseY + dy) : ctx.moveTo(cx + dx, baseY + dy));
    ctx.closePath(); ctx.fillStyle = fill; ctx.fill();
    if (stroke) { ctx.strokeStyle = OUT; ctx.lineWidth = 5.5; ctx.stroke(); }
  };
  const line = (pts, style, w) => {
    ctx.beginPath(); pts.forEach(([dx, dy], i) => i ? ctx.lineTo(cx + dx, baseY + dy) : ctx.moveTo(cx + dx, baseY + dy));
    ctx.strokeStyle = style; ctx.lineWidth = w; ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.stroke();
  };
  // tapered limb segment: lit top face, shadow underside, rim on the sun edge
  const seg = (a, b, w1, w2, base, shadow) => {
    const dx = b[0] - a[0], dy = b[1] - a[1], len = Math.hypot(dx, dy), px = -dy / len, py = dx / len;
    const P = (p, s, w) => [p[0] + px * s * w, p[1] + py * s * w];
    poly([P(a, -1, w1), P(b, -1, w2), P(b, 1, w2), P(a, 1, w1)], base, true);
    poly([P(a, .25, w1), P(b, .25, w2), P(b, 1, w2), P(a, 1, w1)], shadow);
    line([P(a, -1, w1), P(b, -1, w2)], RIM, 5);
  };
  const boulder = (x, y, r, base, shadow) => {
    ctx.fillStyle = base; ctx.beginPath(); ctx.arc(cx + x, baseY + y, r, 0, 7); ctx.fill();
    ctx.strokeStyle = OUT; ctx.lineWidth = 5.5; ctx.stroke();
    ctx.fillStyle = shadow; ctx.beginPath(); ctx.arc(cx + x, baseY + y, r, Math.PI * .55, Math.PI * 1.25); ctx.lineTo(cx + x, baseY + y); ctx.fill();
    ctx.strokeStyle = RIM; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(cx + x, baseY + y, r - 3, -1.15, .25); ctx.stroke();
  };
  const pine = (x, y, h, col) => {
    ctx.fillStyle = col;
    ctx.beginPath(); ctx.moveTo(cx + x, baseY + y - h); ctx.lineTo(cx + x - h * .34, baseY + y); ctx.lineTo(cx + x + h * .34, baseY + y); ctx.fill();
    ctx.beginPath(); ctx.moveTo(cx + x, baseY + y - h * .72); ctx.lineTo(cx + x - h * .42, baseY + y - h * .28); ctx.lineTo(cx + x + h * .42, baseY + y - h * .28); ctx.fill();
  };
  // cast shadow, thrown right by the sun
  ctx.fillStyle = "rgba(20,40,30,.30)"; ctx.beginPath(); ctx.ellipse(cx + 90, baseY + 18, 330, 44, 0, 0, 7); ctx.fill();
  // far (left) arm hanging behind the torso, darkest mass
  seg([-150, -405 + bob], [-232, -288 + bob], 40, 34, SH, "#333c48");
  seg([-232, -288 + bob], [-212, -168 + bob], 34, 30, "#4c5766", "#39434f");
  boulder(-208, -140 + bob, 44, "#525e6d", "#39434f");
  line([[-232, -122 + bob], [-228, -96 + bob]], OUT, 5); line([[-206, -116 + bob], [-202, -90 + bob]], OUT, 5);
  // legs: far leg in shadow, near leg lit and overlapping it
  poly([[-152, -222], [-52, -222], [-66, -24], [-158, -24]], "#525e6d", true);
  poly([[-152, -222], [-104, -222], [-112, -24], [-158, -24]], SH);
  poly([[42, -222], [152, -222], [178, -24], [68, -24]], MD, true);
  poly([[42, -222], [92, -222], [104, -24], [68, -24]], "#5b6776");
  line([[152, -222], [178, -24]], RIM, 5);
  boulder(-106, -128, 40, "#5b6776", "#424c5a"); boulder(112, -128, 44, LT, "#5b6776");
  poly([[-178, -30], [-44, -30], [-36, 2], [-186, 2]], "#4c5766", true);
  poly([[52, -30], [192, -30], [202, 2], [44, 2]], "#7c8898", true);
  line([[86, -28], [88, 0]], OUT, 5); line([[128, -28], [132, 0]], OUT, 5); line([[-120, -28], [-118, 0]], OUT, 5);
  // torso: tapered mass, shadow left face, lit chest plate, dark belly band
  const torso = [[-152, -432 + bob], [152, -432 + bob], [188, -302 + bob], [166, -206], [-166, -206], [-188, -302 + bob]];
  poly(torso, MD, true);
  poly([[-152, -432 + bob], [-58, -432 + bob], [-84, -206], [-166, -206], [-188, -302 + bob]], "#596473");
  poly([[-58, -432 + bob], [88, -432 + bob], [118, -318 + bob], [60, -252 + bob], [-52, -252 + bob], [-84, -330 + bob]], LT);
  poly([[88, -432 + bob], [152, -432 + bob], [188, -302 + bob], [166, -206], [104, -206], [118, -318 + bob]], "#7c8898");
  poly([[-166, -252 + bob], [166, -252 + bob], [166, -206], [-166, -206]], "rgba(38,46,58,.35)");
  line([[152, -432 + bob], [188, -302 + bob], [166, -206]], RIM, 6);
  line([[-120, -392 + bob], [-40, -368 + bob]], "rgba(38,46,58,.5)", 5);
  line([[128, -392 + bob], [52, -368 + bob]], "rgba(38,46,58,.5)", 5);
  line([[-70, -300 + bob], [70, -300 + bob]], "rgba(38,46,58,.35)", 4);
  // raised right arm in two overlapping segments (the summit route rides it)
  seg([168, -408 + bob], [284, -498 + bob], 42, 36, LT, "#5b6776");
  boulder(284, -498 + bob, 42, "#8b97a7", "#596473");
  seg([284, -498 + bob], [372, -602 + bob], 36, 30, LT, "#5b6776");
  boulder(388, -622 + bob, 46, "#8b97a7", "#596473");
  line([[368, -648 + bob], [364, -612 + bob]], OUT, 5); line([[394, -656 + bob], [392, -618 + bob]], OUT, 5); line([[418, -642 + bob], [416, -610 + bob]], OUT, 5);
  // shoulder boulders overlapping the torso, moss caps, a pine for scale
  boulder(-162, -424 + bob, 66, "#7c8898", "#4c5766");
  boulder(162, -424 + bob, 68, "#98a4b3", "#5b6776");
  ctx.fillStyle = "#2f7d46";
  for (const [mx, my, mr] of [[-196, -478, 34], [-148, -492, 38], [-104, -476, 28], [118, -484, 32], [168, -494, 36], [212, -472, 26]]) {
    ctx.beginPath(); ctx.ellipse(cx + mx, baseY + my + bob, mr, mr * .42, 0, 0, 7); ctx.fill();
  }
  pine(-178, -486 + bob, 74, "#1e6b3a"); pine(-128, -492 + bob, 52, "#27854a");
  // neck + faceted head: brow shadow, nose ridge, jaw in shade, moss crown
  poly([[-52, -452 + bob], [52, -452 + bob], [64, -402 + bob], [-64, -402 + bob]], "#596473");
  const head = [[-76, -556 + bob], [-28, -592 + bob], [46, -590 + bob], [80, -546 + bob], [72, -468 + bob], [34, -436 + bob], [-38, -436 + bob], [-74, -470 + bob]];
  poly(head, "#8b97a7", true);
  poly([[-76, -556 + bob], [-28, -592 + bob], [-6, -592 + bob], [-14, -436 + bob], [-38, -436 + bob], [-74, -470 + bob]], "#66727f");
  poly([[46, -590 + bob], [80, -546 + bob], [72, -468 + bob], [34, -436 + bob], [22, -500 + bob]], LT);
  line([[46, -590 + bob], [80, -546 + bob], [72, -468 + bob]], RIM, 6);
  poly([[-74, -548 + bob], [76, -548 + bob], [70, -518 + bob], [-68, -518 + bob]], "rgba(30,38,50,.55)"); // brow shadow
  poly([[2, -518 + bob], [18, -518 + bob], [24, -478 + bob], [4, -478 + bob]], "#77838f"); // nose ridge
  poly([[-38, -462 + bob], [34, -462 + bob], [34, -436 + bob], [-38, -436 + bob]], "rgba(38,46,58,.4)"); // jaw shade
  line([[-24, -452 + bob], [22, -452 + bob]], OUT, 6);
  ctx.fillStyle = "#2f7d46";
  for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.ellipse(cx - 62 + i * 26, baseY - 588 + bob + (i % 2) * 7, 24, 13, 0, 0, 7); ctx.fill(); }
  pine(52, -592 + bob, 62, "#1e6b3a");
  line([[-70, -540 + bob], [-78, -486 + bob]], "#2f7d46", 5); line([[74, -536 + bob], [82, -492 + bob]], "#2f7d46", 5);
  // stone grain clipped inside torso + head only, kept faint
  ctx.save(); ctx.beginPath();
  torso.forEach(([dx, dy], i) => i ? ctx.lineTo(cx + dx, baseY + dy) : ctx.moveTo(cx + dx, baseY + dy)); ctx.closePath();
  head.forEach(([dx, dy], i) => i ? ctx.lineTo(cx + dx, baseY + dy) : ctx.moveTo(cx + dx, baseY + dy)); ctx.closePath();
  ctx.clip();
  let seed = 7; const rnd = () => (seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648;
  for (let i = 0; i < 150; i++) {
    const x = cx - 185 + rnd() * 370, y = baseY - 595 + rnd() * 395;
    ctx.fillStyle = rnd() > .8 ? "rgba(63,143,87,.4)" : (rnd() > .5 ? "rgba(255,255,255,.10)" : "rgba(30,38,50,.16)");
    ctx.beginPath(); ctx.ellipse(x, y, 3 + rnd() * 12, 2 + rnd() * 7, rnd() * 3, 0, 7); ctx.fill();
  }
  ctx.restore();
  line([[-138, -416 + bob], [-96, -348 + bob], [-124, -282 + bob]], "rgba(35,43,56,.55)", 4);
  line([[132, -420 + bob], [96, -352 + bob]], "rgba(35,43,56,.45)", 4);
  if (awake) {
    // Exactly three directed light veins: heart->raised arm->fist (main),
    // heart->neck->eyes, one short fading branch to the left ribs.
    const vein = (pts, w0, alpha) => {
      ctx.save(); ctx.globalAlpha = alpha; ctx.shadowColor = "#ffd23f"; ctx.shadowBlur = 14; ctx.lineCap = "round";
      for (let i = 0; i < pts.length - 1; i++) {
        const w = w0 * (1 - i / (pts.length - 1) * .55);
        line([pts[i], pts[i + 1]], "#ffb703", w + 3);
        line([pts[i], pts[i + 1]], "#fff3b0", Math.max(2, w - 2));
      }
      ctx.restore();
    };
    vein([[0, -332 + bob], [70, -372 + bob], [140, -402 + bob], [190, -420 + bob], [252, -472 + bob], [312, -532 + bob], [386, -614 + bob]], 6, 1);
    vein([[0, -332 + bob], [-16, -404 + bob], [-14, -468 + bob], [10, -508 + bob]], 4, .9);
    // heart core in a dark socket so it reads at thumbnail size
    ctx.fillStyle = "#2c3542"; ctx.beginPath(); ctx.arc(cx, baseY - 332 + bob, 42, 0, 7); ctx.fill();
    ctx.save(); ctx.shadowColor = "#ffd23f"; ctx.shadowBlur = 36; ctx.fillStyle = "#ffe45e";
    ctx.beginPath(); ctx.arc(cx, baseY - 332 + bob, 27 + Math.sin(t / 300) * 4, 0, 7); ctx.fill(); ctx.restore();
    ctx.fillStyle = "#fff8d6"; ctx.beginPath(); ctx.arc(cx - 7, baseY - 341 + bob, 10, 0, 7); ctx.fill();
    ctx.save(); ctx.shadowColor = "#ffd23f"; ctx.shadowBlur = 26; ctx.fillStyle = "#ffe45e";
    ctx.beginPath(); ctx.arc(cx - 34, baseY - 512 + bob, 11, 0, 7); ctx.arc(cx + 34, baseY - 512 + bob, 11, 0, 7); ctx.fill(); ctx.restore();
    drawArmRoute(ctx, cx, baseY, bob, line);
  } else {
    ctx.strokeStyle = "#39414d"; ctx.lineWidth = 8; ctx.lineCap = "round";
    ctx.beginPath(); ctx.moveTo(cx - 50, baseY - 512); ctx.lineTo(cx - 18, baseY - 512);
    ctx.moveTo(cx + 18, baseY - 512); ctx.lineTo(cx + 50, baseY - 512); ctx.stroke();
    ctx.fillStyle = "#39414d"; ctx.beginPath(); ctx.arc(cx, baseY - 332, 26, 0, 7); ctx.fill();
  }
  // foreground overlap: hill + dark pines swallow the feet (living scale)
  if (onScreen) {
    ctx.fillStyle = "#256b3c"; ctx.beginPath(); ctx.ellipse(cx - 30, baseY + 42, 400, 58, 0, Math.PI, 7); ctx.fill();
    ctx.fillStyle = "#1d5c33"; ctx.beginPath(); ctx.ellipse(cx + 190, baseY + 52, 300, 48, 0, Math.PI, 7); ctx.fill();
    pine(-318, 34, 210, "#14532d"); pine(-252, 40, 150, "#175c31");
    pine(338, 36, 190, "#14532d"); pine(278, 44, 132, "#175c31");
    // birds near the head: the cheapest honest scale cue
    ctx.strokeStyle = "rgba(23,50,74,.75)"; ctx.lineWidth = 4; ctx.lineCap = "round";
    for (const [bx, by, s] of [[-300, -560, 15], [-252, -596, 12], [-208, -552, 10], [268, -690, 12], [312, -656, 10]]) {
      const f = Math.sin(t / 240 + bx) * 4;
      ctx.beginPath();
      ctx.moveTo(cx + bx - s, baseY + by + f); ctx.quadraticCurveTo(cx + bx - s / 2, baseY + by - s * .7, cx + bx, baseY + by);
      ctx.quadraticCurveTo(cx + bx + s / 2, baseY + by - s * .7, cx + bx + s, baseY + by + f); ctx.stroke();
    }
  }
  ctx.restore();
}
// Route hardware that touches the giant: a slim pale scaffold against the leg,
// then light stone steps seated directly on the raised arm, their glowing gold
// edge continuing the heart vein to the fist and the Summit Gate. Nothing floats.
function drawArmRoute(ctx, cx, baseY, bob, line) {
  const WOOD = "#b9834f", WOOD_L = "#d3a468", ROPE = "rgba(240,225,190,.85)";
  const STONE = "#c9d3de", STONE_D = "#7e8b9b", GOLD = "#ffe45e";
  const rect = (x, y, w, h, fill) => { ctx.fillStyle = fill; ctx.fillRect(cx + x, baseY + y, w, h); };
  // thick stone stair climbing the right leg to the shoulder: solid pale
  // treads with a gold nosing, seated into the stone, no thin scaffold lines
  line([[168, -6], [140, -330]], STONE_D, 34); // solid stringer into the leg
  line([[232, -6], [204, -330]], STONE_D, 22);
  for (let i = 0; i < 8; i++) {
    const sx = 196 - i * 4, sy = -18 - i * 40;
    rect(sx - 34, sy, 76, 15, STONE_D);
    rect(sx - 34, sy - 8, 76, 10, STONE);
    rect(sx - 34, sy - 11, 76, 4, GOLD);
    rect(sx - 58, sy - 2, 26, 10, STONE_D); // corbel into the leg
  }
  line([[238, -30], [206, -330]], ROPE, 4); // one hand rope, outer edge
  for (let i = 0; i < 4; i++) rect(226 - i * 8, -96 - i * 80, 6, 34, WOOD);
  // broad stone steps shoulder -> first arm step
  for (let i = 0; i < 3; i++) {
    const sx = 188 + i * 10, sy = -348 - i * 36 + bob;
    rect(sx - 32, sy, 72, 14, STONE_D);
    rect(sx - 32, sy - 8, 72, 10, STONE);
    rect(sx - 32, sy - 11, 72, 4, GOLD);
    rect(sx - 54, sy - 2, 24, 9, STONE_D);
  }
  // stone steps seated on the arm itself, following the light vein
  const steps = [[214, -452], [254, -488], [294, -524], [330, -564], [360, -602]];
  ctx.save(); ctx.shadowColor = GOLD; ctx.shadowBlur = 12;
  line(steps.map(([x, y]) => [x, y - 6 + bob]), GOLD, 5); ctx.restore();
  steps.forEach(([dx, dy]) => {
    line([[dx - 16, dy + 8 + bob], [dx - 8, dy + 30 + bob]], STONE_D, 8); // short strut into arm
    line([[dx + 16, dy + 8 + bob], [dx + 8, dy + 30 + bob]], STONE_D, 8);
    ctx.save(); ctx.translate(cx + dx, baseY + dy + bob); ctx.rotate(-.62);
    ctx.fillStyle = STONE_D; ctx.fillRect(-30, 2, 60, 9);
    ctx.fillStyle = STONE; ctx.fillRect(-30, -6, 60, 9);
    ctx.fillStyle = GOLD; ctx.fillRect(-30, -9, 60, 4);
    ctx.restore();
    rect(dx + 27, dy - 34 + bob, 5, 30, WOOD); // small rail post, outer edge
  });
  // sagging rope rail step to step
  ctx.strokeStyle = ROPE; ctx.lineWidth = 3.5; ctx.lineCap = "round";
  for (let i = 0; i < steps.length - 1; i++) {
    const [x1, y1] = steps[i], [x2, y2] = steps[i + 1];
    ctx.beginPath(); ctx.moveTo(cx + x1 + 29, baseY + y1 - 32 + bob);
    ctx.quadraticCurveTo(cx + (x1 + x2) / 2 + 24, baseY + (y1 + y2) / 2 - 20 + bob, cx + x2 + 29, baseY + y2 - 32 + bob); ctx.stroke();
  }
  // pale stone bridge fist -> Summit Gate, strut down to the fist
  line([[372, -638 + bob], [392, -606 + bob]], STONE_D, 8);
  for (let i = 0; i < 4; i++) {
    const x = 358 + i * 23, y = -634 - i * 15;
    ctx.save(); ctx.translate(cx + x, baseY + y + bob); ctx.rotate(-.55);
    ctx.fillStyle = STONE; ctx.fillRect(-12, -5, 24, 9);
    ctx.fillStyle = GOLD; ctx.fillRect(-12, -8, 24, 3); ctx.restore();
  }
  ctx.strokeStyle = ROPE; ctx.lineWidth = 3.5;
  ctx.beginPath(); ctx.moveTo(cx + 392, baseY - 652 + bob);
  ctx.quadraticCurveTo(cx + 422, baseY - 664 + bob, cx + 450, baseY - 696 + bob); ctx.stroke();
  rect(445, -702 + bob, 6, 30, WOOD);
}
function drawLandmarks(ctx, X, Y, t) {
  for (const lm of LANDMARKS) {
    const x = X(lm.x), y = Y(lm.y); if (x < -170 || x > 1450) continue;
    ctx.fillStyle = "rgba(0,0,0,.18)"; ctx.beginPath(); ctx.ellipse(x + 8, y + 26, 104, 20, 0, 0, 7); ctx.fill();
    if (lm.kind === "falls") {
      ctx.fillStyle = "#66727f"; ctx.fillRect(x - 70, y - 190, 140, 200);
      ctx.fillStyle = "#8b97a7"; ctx.beginPath();
      ctx.moveTo(x + 6, y - 190); ctx.lineTo(x + 70, y - 190); ctx.lineTo(x + 70, y + 10); ctx.lineTo(x + 20, y + 10); ctx.fill();
      ctx.fillStyle = "#2f7d46"; ctx.beginPath(); ctx.ellipse(x, y - 192, 76, 16, 0, 0, 7); ctx.fill();
      ctx.fillStyle = "#54c8f2"; ctx.fillRect(x - 34, y - 185, 68, 205);
      ctx.fillStyle = "rgba(255,255,255,.75)";
      for (let i = 0; i < 5; i++) ctx.fillRect(x - 28 + i * 13, y - 180 + ((t / 8 + i * 47) % 190), 5, 34);
      ctx.fillStyle = "#2ea8dd"; ctx.beginPath(); ctx.ellipse(x, y + 28, 105, 30, 0, 0, 7); ctx.fill();
    } else if (lm.kind === "ruins") {
      ctx.fillStyle = "#c9b189";
      [0, 1, 2, 3].forEach(i => ctx.fillRect(x - 110 + i * 62, y - 120 + (i % 2) * 34, 34, 130 - (i % 2) * 34));
      ctx.fillStyle = "rgba(120,92,58,.55)";
      [0, 1, 2, 3].forEach(i => ctx.fillRect(x - 110 + i * 62, y - 120 + (i % 2) * 34, 11, 130 - (i % 2) * 34));
      ctx.fillStyle = "#c9b189"; ctx.fillRect(x - 125, y - 150, 250, 26);
      ctx.fillStyle = "rgba(120,92,58,.5)"; ctx.fillRect(x - 125, y - 150, 250, 8);
    } else if (lm.kind === "tower") {
      ctx.fillStyle = "#8a5a3b"; ctx.fillRect(x - 30, y - 210, 60, 215);
      ctx.fillStyle = "rgba(70,42,22,.55)"; ctx.fillRect(x - 30, y - 210, 20, 215);
      ctx.fillStyle = "#c0392b"; ctx.beginPath(); ctx.moveTo(x - 52, y - 210); ctx.lineTo(x, y - 285); ctx.lineTo(x + 52, y - 210); ctx.fill();
      ctx.fillStyle = "rgba(120,30,22,.6)"; ctx.beginPath(); ctx.moveTo(x - 52, y - 210); ctx.lineTo(x, y - 285); ctx.lineTo(x, y - 210); ctx.fill();
      ctx.fillStyle = "#ffe45e"; ctx.fillRect(x - 13, y - 185, 26, 30);
    } else if (lm.kind === "forest") {
      ctx.fillStyle = "#14532d"; ctx.beginPath(); ctx.arc(x, y - 60, 78, 0, 7); ctx.fill();
      ctx.fillStyle = "#1e7a42"; ctx.beginPath(); ctx.arc(x - 45, y - 30, 55, 0, 7); ctx.arc(x + 50, y - 35, 58, 0, 7); ctx.fill();
      ctx.fillStyle = "#2f9455"; ctx.beginPath(); ctx.arc(x + 26, y - 78, 40, 0, 7); ctx.fill();
    }
    if (lm.kind === "forest" || lm.kind === "tower") {
      // small whole label even when the landmark is cropped by the frame edge
      if (y + 48 > 132 && y + 48 < 700) smallLabel(ctx, lm.name.toUpperCase(), x, Math.min(y + 48, 558));
    } else if (lm.kind !== "lake" && x > 100 && x < 1180 && y + 48 > 132 && y + 48 < 700) label(ctx, lm.name.toUpperCase(), x, y + 48, 17, "#ffffff");
  }
}
function drawSeal(ctx, x, y, seal, lit, t) {
  ctx.fillStyle = "rgba(0,0,0,.2)"; ctx.beginPath(); ctx.ellipse(x + 4, y + 10, 42, 12, 0, 0, 7); ctx.fill();
  ctx.fillStyle = "#5d6673"; ctx.fillRect(x - 16, y - 70, 32, 78);
  ctx.fillStyle = "#8b97a7"; ctx.fillRect(x + 2, y - 70, 14, 78);
  ctx.save(); ctx.translate(x, y - 105 + Math.sin(t / 400) * 5); ctx.rotate(Math.PI / 4);
  ctx.shadowColor = seal.color; ctx.shadowBlur = lit ? 42 : 14;
  ctx.fillStyle = lit ? seal.color : "#9fb3c8"; ctx.fillRect(-26, -26, 52, 52); ctx.restore();
  if (lit) { ctx.strokeStyle = seal.color; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(x, y - 105, 52 + Math.sin(t / 250) * 7, 0, 7); ctx.stroke(); }
  if (x > 90 && x < 1190 && y + 34 > 132 && y + 34 < 705) label(ctx, seal.name.toUpperCase(), x, y + 34, 17, lit ? seal.color : "#e8f2fa");
}
function drawBoat(ctx, x, y, riding) {
  ctx.fillStyle = "rgba(0,0,0,.18)"; ctx.beginPath(); ctx.ellipse(x, y + 30, 62, 12, 0, 0, 7); ctx.fill();
  ctx.fillStyle = "#8a5a3b"; ctx.beginPath();
  ctx.moveTo(x - 58, y); ctx.lineTo(x + 58, y); ctx.lineTo(x + 36, y + 26); ctx.lineTo(x - 36, y + 26); ctx.fill();
  ctx.fillStyle = "#6e4527"; ctx.beginPath();
  ctx.moveTo(x - 58, y); ctx.lineTo(x - 36, y + 26); ctx.lineTo(x, y + 26); ctx.lineTo(x, y); ctx.fill();
  ctx.strokeStyle = "#5d4028"; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(x, y - 80); ctx.lineTo(x, y); ctx.stroke();
  ctx.fillStyle = "#ffffff"; ctx.beginPath(); ctx.moveTo(x + 4, y - 78); ctx.lineTo(x + 4, y - 6); ctx.lineTo(x + 46, y - 6); ctx.fill();
  ctx.fillStyle = "#dbe9f2"; ctx.beginPath(); ctx.moveTo(x + 4, y - 78); ctx.lineTo(x + 4, y - 6); ctx.lineTo(x + 24, y - 6); ctx.fill();
  if (!riding && x > 90 && x < 1190 && y + 52 < 705) label(ctx, "F: SAIL THE LAKE", x, y + 52, 16, "#ffffff");
}
function drawHero(ctx, x, y, st) {
  if (st.awake) { // one faint thread, hero staff -> giant heart: start of the focal line
    ctx.save(); ctx.strokeStyle = "rgba(255,228,94,.55)"; ctx.lineWidth = 3; ctx.setLineDash([8, 9]);
    ctx.shadowColor = "#ffe45e"; ctx.shadowBlur = 10;
    ctx.beginPath(); ctx.moveTo(x + 27, y - 94);
    ctx.quadraticCurveTo(x + 150, y - 190, x + (1200 - st.px), y + (561 - st.py)); ctx.stroke(); ctx.restore();
  }
  ctx.save(); ctx.translate(x, y); ctx.scale(0.8, 0.8); ctx.translate(-x, -y);
  ctx.fillStyle = "rgba(0,0,0,.35)"; ctx.beginPath(); ctx.ellipse(x, y + 8, 46, 14, 0, 0, 7); ctx.fill();
  // flowing cape + scarf: the red accent against the grey giant
  ctx.fillStyle = "#a4133c"; ctx.beginPath(); ctx.moveTo(x - 8, y - 112); ctx.quadraticCurveTo(x - 78, y - 55, x - 58, y + 2); ctx.lineTo(x + 42, y + 2); ctx.quadraticCurveTo(x + 30, y - 70, x + 14, y - 112); ctx.fill();
  ctx.fillStyle = "#f7253f"; ctx.beginPath(); ctx.moveTo(x, y - 118); ctx.lineTo(x - 46, y + 2); ctx.lineTo(x + 46, y + 2); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = "#6d071a"; ctx.lineWidth = 5; ctx.stroke();
  ctx.strokeStyle = "#ffd23f"; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(x - 42, y - 2); ctx.lineTo(x + 42, y - 2); ctx.stroke();
  ctx.strokeStyle = "#ffb703"; ctx.lineWidth = 13; ctx.lineCap = "round";
  ctx.beginPath(); ctx.moveTo(x - 6, y - 112); ctx.quadraticCurveTo(x - 62, y - 96, x - 84, y - 70 + Math.sin(st.t / 280) * 7); ctx.stroke();
  ctx.fillStyle = "#ffd9a0"; ctx.beginPath(); ctx.arc(x, y - 128, 27, 0, 7); ctx.fill();
  ctx.fillStyle = "#ffb703"; ctx.beginPath(); ctx.arc(x, y - 140, 28, Math.PI, 0); ctx.fill();
  ctx.fillStyle = "#17324a"; ctx.beginPath(); ctx.arc(x - 9, y - 126, 3.5, 0, 7); ctx.arc(x + 10, y - 126, 3.5, 0, 7); ctx.fill();
  ctx.strokeStyle = "#6b4423"; ctx.lineWidth = 9; ctx.beginPath(); ctx.moveTo(x + 36, y - 102); ctx.lineTo(x + 54, y + 4); ctx.stroke();
  ctx.shadowColor = "#ffe45e"; ctx.shadowBlur = 30; ctx.fillStyle = "#ffe45e";
  ctx.beginPath(); ctx.arc(x + 34, y - 118, 15, 0, 7); ctx.fill(); ctx.shadowBlur = 0;
  ctx.restore();
  label(ctx, "YOU", x, y + 30, 18, "#ffffff");
}
function smallLabel(ctx, text, x, y) {
  ctx.font = "900 13px Arial"; ctx.textAlign = "center";
  const w = ctx.measureText(text).width + 18;
  x = Math.max(w / 2 + 6, Math.min(1280 - w / 2 - 6, x));
  ctx.fillStyle = "rgba(7,32,52,.82)"; ctx.beginPath(); ctx.roundRect(x - w / 2, y - 16, w, 22, 8); ctx.fill();
  ctx.fillStyle = "#ffffff"; ctx.fillText(text, x, y);
}
function label(ctx, text, x, y, size, color) {
  ctx.font = `900 ${size}px Arial`; ctx.textAlign = "center";
  x = Math.max(ctx.measureText(text).width / 2 + 8, Math.min(1280 - ctx.measureText(text).width / 2 - 8, x));
  ctx.lineWidth = 5; ctx.strokeStyle = "rgba(8,30,45,.85)"; ctx.strokeText(text, x, y);
  ctx.fillStyle = color; ctx.fillText(text, x, y);
}
function drawHUD(ctx, st) {
  const task = st.won ? "TASK COMPLETE: THE SUMMIT IS YOURS!"
    : st.awake ? "TASK: CLIMB THE OPEN ROUTE TO THE SUMMIT GATE"
    : `TASK: LIGHT 3 SEALS TO WAKE THE GIANT  (${st.seals.filter(Boolean).length}/3)`;
  let taskSize = 21; ctx.font = `700 ${taskSize}px Arial`;
  while (ctx.measureText(task).width > 516 && taskSize > 13) { taskSize--; ctx.font = `700 ${taskSize}px Arial`; }
  ctx.fillStyle = "rgba(7,32,52,.82)"; ctx.beginPath(); ctx.roundRect(18, 16, 560, 104, 16); ctx.fill();
  ctx.fillStyle = "#ffe45e"; ctx.font = "900 34px Arial"; ctx.textAlign = "left";
  ctx.fillText("GIANT VALLEY", 38, 56);
  ctx.fillStyle = "#ffffff"; ctx.font = `700 ${taskSize}px Arial`;
  ctx.fillText(task, 38, 92);
  SEALS.forEach((s, i) => {
    ctx.fillStyle = st.seals[i] ? s.color : "rgba(255,255,255,.25)";
    ctx.save(); ctx.translate(612 + i * 44, 48); ctx.rotate(Math.PI / 4); ctx.fillRect(-13, -13, 26, 26); ctx.restore();
  });
  // minimap: the map that matches the world
  const mx = 1032, my = 16, mw = 230, mh = 154;
  ctx.fillStyle = "rgba(7,32,52,.85)"; ctx.beginPath(); ctx.roundRect(mx, my, mw, mh + 30, 14); ctx.fill();
  ctx.fillStyle = "#8fd07a"; ctx.fillRect(mx + 10, my + 28, mw - 20, mh - 8);
  ctx.fillStyle = "#2ea8dd"; ctx.beginPath();
  ctx.ellipse(mx + mw / 2, my + 28 + mh - 22, 52, 14, 0, 0, 7); ctx.fill();
  const px = (x) => mx + 10 + (x / WORLD.w) * (mw - 20);
  const py = (y) => my + 28 + (y / WORLD.h) * (mh - 8);
  ctx.strokeStyle = "#fff3b0"; ctx.lineWidth = 3; ctx.beginPath();
  ROUTE.forEach(([x, y], i) => i ? ctx.lineTo(px(x), py(y)) : ctx.moveTo(px(x), py(y))); ctx.stroke();
  for (const lm of LANDMARKS) { ctx.fillStyle = "#ffffff"; ctx.beginPath(); ctx.arc(px(lm.x), py(lm.y), 4, 0, 7); ctx.fill(); }
  SEALS.forEach((s, i) => { ctx.fillStyle = st.seals[i] ? s.color : "#5d6673"; ctx.beginPath(); ctx.arc(px(s.x), py(s.y), 6, 0, 7); ctx.fill(); });
  ctx.fillStyle = "#9aa3b2"; ctx.beginPath(); ctx.arc(px(1200), py(430), 11, 0, 7); ctx.fill();
  ctx.fillStyle = "#e63946"; ctx.beginPath(); ctx.arc(px(st.px), py(st.py), 7, 0, 7); ctx.fill();
  ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 2; ctx.stroke();
  ctx.fillStyle = "#ffffff"; ctx.font = "900 17px Arial"; ctx.textAlign = "center";
  ctx.fillText("VALLEY MAP", mx + mw / 2, my + 20);
  if (!st.hideControls) {
    ctx.fillStyle = "rgba(7,32,52,.78)"; ctx.beginPath(); ctx.roundRect(18, 688, 430, 26, 10); ctx.fill();
    ctx.fillStyle = "#ffffff"; ctx.font = "700 14px Arial"; ctx.textAlign = "left";
    ctx.fillText("WASD MOVE  •  E SEAL  •  F SAIL", 30, 706);
  }
  if (st.won) {
    ctx.fillStyle = "rgba(7,32,52,.78)"; ctx.fillRect(0, 574, 1280, 146);
    label(ctx, "THE GIANT WAKES — SUMMIT REACHED!", 640, 636, 50, "#ffe45e");
    label(ctx, "You crossed the whole valley on foot and by sail.", 640, 680, 25, "#ffffff");
  }
}
