// GIANT VALLEY characters: the red-cloaked hero and the stone giant
// (full body, giant face, giant hand) with one consistent silhouette.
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
function hero(ctx, x, y, s, t) {
  // Red-cloaked traveller, readable at thumbnail size: pointed hood, two
  // streaming scarf tails, belted asymmetric cloak with a jagged wind-blown
  // hem, tan satchel on a chest strap, striding legs and boots. y = feet.
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const sway = Math.sin(t / 420) * 4;
  // striding legs + boots below the hem (breaks the cone silhouette)
  ctx.strokeStyle = "#241a30"; ctx.lineWidth = 11; ctx.lineCap = "round";
  ctx.beginPath(); ctx.moveTo(-5, -36); ctx.lineTo(-15, -6); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(8, -36); ctx.lineTo(19, -5); ctx.stroke();
  ctx.fillStyle = "#171126";
  ctx.beginPath(); ctx.ellipse(-17, -3, 10, 5, 0, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.ellipse(22, -3, 10, 5, 0, 0, 7); ctx.fill();
  // two scarf tails streaming behind in an S-curve, striped ends
  ctx.lineCap = "round";
  ctx.strokeStyle = "#d96f32"; ctx.lineWidth = 7.5;
  ctx.beginPath(); ctx.moveTo(-4, -78);
  ctx.quadraticCurveTo(-36, -82 + sway, -66, -54 + sway * 1.5); ctx.stroke();
  ctx.strokeStyle = "#f2994a"; ctx.lineWidth = 9.5;
  ctx.beginPath(); ctx.moveTo(-4, -90);
  ctx.quadraticCurveTo(-44, -102 + sway, -82, -74 + sway * 1.7); ctx.stroke();
  ctx.strokeStyle = "rgba(255,233,176,.95)"; ctx.lineWidth = 9.5;
  ctx.beginPath(); ctx.moveTo(-67, -83 + sway * 1.45);
  ctx.quadraticCurveTo(-75, -78 + sway * 1.6, -82, -74 + sway * 1.7); ctx.stroke();
  // cloak: wide shoulders, belted waist, billowing jagged hem
  const cg = ctx.createLinearGradient(0, -98, 0, 0);
  cg.addColorStop(0, "#e63946"); cg.addColorStop(1, "#7f1d2d");
  ctx.fillStyle = cg; ctx.beginPath();
  ctx.moveTo(-17, -94);
  ctx.quadraticCurveTo(0, -102, 17, -94);
  ctx.quadraticCurveTo(23, -66, 25, -34);
  ctx.lineTo(28, -12); ctx.lineTo(14, -24); ctx.lineTo(7, -9);
  ctx.lineTo(-5, -22); ctx.lineTo(-14, -7); ctx.lineTo(-29, -18);
  ctx.quadraticCurveTo(-36, -48, -27, -76);
  ctx.quadraticCurveTo(-23, -88, -17, -94);
  ctx.closePath(); ctx.fill();
  // dark inner fold + warm rim on the sun edge
  ctx.fillStyle = "rgba(70,10,28,.55)"; ctx.beginPath();
  ctx.moveTo(-2, -92); ctx.quadraticCurveTo(6, -58, 4, -24);
  ctx.lineTo(-5, -22); ctx.quadraticCurveTo(-8, -58, -10, -90); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = "rgba(255,170,90,.85)"; ctx.lineWidth = 3.5; ctx.lineCap = "round";
  ctx.beginPath(); ctx.moveTo(17, -94); ctx.quadraticCurveTo(23, -66, 25, -34); ctx.stroke();
  // belt + gold buckle
  ctx.fillStyle = "#3a2430"; ctx.beginPath();
  ctx.moveTo(-19, -58); ctx.lineTo(20, -60); ctx.lineTo(21, -48); ctx.lineTo(-18, -46);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = "#ffb703"; ctx.fillRect(-4, -58, 9, 9);
  // satchel strap across the chest + tan satchel at the left hip
  ctx.strokeStyle = "#6b4429"; ctx.lineWidth = 7;
  ctx.beginPath(); ctx.moveTo(13, -92); ctx.lineTo(-17, -50); ctx.stroke();
  ctx.fillStyle = "#a9743f"; ctx.beginPath(); ctx.roundRect(-38, -54, 29, 26, 5); ctx.fill();
  ctx.fillStyle = "#7c5228"; ctx.beginPath();
  ctx.moveTo(-38, -54); ctx.lineTo(-9, -54); ctx.lineTo(-13, -40); ctx.lineTo(-34, -40);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = "#ffd23f"; ctx.beginPath(); ctx.arc(-23, -41, 3.4, 0, 7); ctx.fill();
  ctx.strokeStyle = "rgba(40,22,10,.65)"; ctx.lineWidth = 2.4;
  ctx.beginPath(); ctx.roundRect(-38, -54, 29, 26, 5); ctx.stroke();
  // sleeve arm reaching to the staff grip
  ctx.strokeStyle = "#a4133c"; ctx.lineWidth = 12;
  ctx.beginPath(); ctx.moveTo(13, -80); ctx.lineTo(29, -62); ctx.stroke();
  ctx.fillStyle = "#c98a63"; ctx.beginPath(); ctx.arc(30, -61, 6, 0, 7); ctx.fill();
  // pointed hood + face in shadow
  ctx.fillStyle = "#a4133c"; ctx.beginPath();
  ctx.moveTo(-25, -110);
  ctx.quadraticCurveTo(-12, -126, 5, -125);
  ctx.quadraticCurveTo(21, -123, 19, -98);
  ctx.quadraticCurveTo(8, -90, -8, -92);
  ctx.quadraticCurveTo(-18, -96, -25, -110);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = "rgba(255,170,90,.8)"; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(5, -125); ctx.quadraticCurveTo(21, -123, 19, -98); ctx.stroke();
  ctx.fillStyle = "#c98a63"; ctx.beginPath(); ctx.arc(8, -106, 10.5, 0, 7); ctx.fill();
  ctx.fillStyle = "rgba(43,24,48,.55)"; ctx.beginPath(); ctx.arc(4, -106, 10.5, Math.PI*.6, Math.PI*1.5); ctx.fill();
  // staff with ember tip
  ctx.strokeStyle = "#3a2430"; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(30, -100); ctx.lineTo(40, 0); ctx.stroke();
  glow(ctx, 29, -107, 34, "rgba(255,190,80,.75)");
  ctx.fillStyle = "#ffe9b0"; ctx.beginPath(); ctx.arc(29, -107, 6, 0, 7); ctx.fill();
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
