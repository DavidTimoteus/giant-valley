// Rendering: sky, mountains, the awakened stone giant, valley, landmarks, HUD map.
function drawScene(ctx, st) {
  const camX = st.camX ?? Math.max(0, Math.min(WORLD.w - 1280, st.px - 640));
  const camY = st.camY ?? Math.max(0, Math.min(WORLD.h - 720, st.py - 430));
  const X = (x) => x - camX, Y = (y) => y - camY;
  const sky = ctx.createLinearGradient(0, 0, 0, 720);
  sky.addColorStop(0, "#2b6cb8"); sky.addColorStop(0.45, "#7ec8e8"); sky.addColorStop(1, "#cdeffd");
  ctx.fillStyle = sky; ctx.fillRect(0, 0, 1280, 720);
  ctx.fillStyle = "#fff3b0"; ctx.beginPath(); ctx.arc(1120, 92, 46, 0, 7); ctx.fill();
  ctx.fillStyle = "rgba(255,255,255,.9)";
  for (const [cx, cy, r] of [[180,90,42],[260,80,30],[900,70,36],[520,120,28]]) {
    ctx.beginPath(); ctx.arc(cx, cy, r, 0, 7); ctx.arc(cx + r, cy + 6, r * .7, 0, 7); ctx.fill();
  }
  // distant peaks
  ctx.fillStyle = "#5b7fa6";
  for (let i = 0; i < 9; i++) {
    const bx = i * 170 - (camX * .25 % 170);
    ctx.beginPath(); ctx.moveTo(bx - 120, 430); ctx.lineTo(bx + 40, 150 + (i % 3) * 40); ctx.lineTo(bx + 200, 430); ctx.fill();
    ctx.fillStyle = "#eaf6ff"; ctx.beginPath();
    ctx.moveTo(bx + 8, 205 + (i % 3) * 40); ctx.lineTo(bx + 40, 150 + (i % 3) * 40); ctx.lineTo(bx + 72, 205 + (i % 3) * 40); ctx.fill();
    ctx.fillStyle = "#5b7fa6";
  }
  // valley floor
  const gnd = ctx.createLinearGradient(0, 380, 0, 720);
  gnd.addColorStop(0, "#69b96a"); gnd.addColorStop(1, "#2e7d46");
  ctx.fillStyle = gnd; ctx.fillRect(0, 400, 1280, 320);
  drawGiant(ctx, X(1200), Y(780), st.awake, st.t);
  // river + lake
  ctx.strokeStyle = "#35b6e8"; ctx.lineWidth = 34; ctx.lineCap = "round";
  ctx.beginPath(); ctx.moveTo(X(300), Y(1000));
  ctx.bezierCurveTo(X(700), Y(1250), X(1000), Y(1300), X(1200), Y(1420)); ctx.stroke();
  ctx.fillStyle = "#2ea8dd"; ctx.beginPath(); ctx.ellipse(X(1200), Y(1460), 330, 95, 0, 0, 7); ctx.fill();
  ctx.fillStyle = "rgba(255,255,255,.35)"; ctx.beginPath(); ctx.ellipse(X(1120), Y(1440), 180, 34, 0, 0, 7); ctx.fill();
  // route path
  ctx.strokeStyle = "#e8d29a"; ctx.lineWidth = 26;
  ctx.beginPath(); ROUTE.forEach(([x, y], i) => i ? ctx.lineTo(X(x), Y(y)) : ctx.moveTo(X(x), Y(y))); ctx.stroke();
  ctx.strokeStyle = "rgba(255,255,255,.85)"; ctx.lineWidth = 4; ctx.setLineDash([14, 16]);
  ctx.beginPath(); ROUTE.forEach(([x, y], i) => i ? ctx.lineTo(X(x), Y(y)) : ctx.moveTo(X(x), Y(y))); ctx.stroke();
  ctx.setLineDash([]);
  for (const tr of TREES) {
    const x = X(tr.x), y = Y(tr.y); if (x < -60 || x > 1340 || y < 380 || y > 780) continue;
    ctx.fillStyle = "rgba(0,0,0,.18)"; ctx.beginPath(); ctx.ellipse(x, y + 4, tr.r, tr.r * .35, 0, 0, 7); ctx.fill();
    ctx.fillStyle = tr.tone > .5 ? "#1e6b3a" : "#27854a";
    ctx.beginPath(); ctx.moveTo(x, y - tr.r * 2.2); ctx.lineTo(x - tr.r, y); ctx.lineTo(x + tr.r, y); ctx.fill();
  }
  drawLandmarks(ctx, X, Y, st.t);
  SEALS.forEach((s, i) => drawSeal(ctx, X(s.x), Y(s.y), s, st.seals[i], st.t));
  // summit gate
  ctx.fillStyle = st.awake ? "#ffd23f" : "#8a8f98";
  ctx.fillRect(X(SUMMIT.x) - 70, Y(SUMMIT.y) - 90, 18, 110); ctx.fillRect(X(SUMMIT.x) + 52, Y(SUMMIT.y) - 90, 18, 110);
  ctx.fillRect(X(SUMMIT.x) - 78, Y(SUMMIT.y) - 108, 156, 22);
  label(ctx, "SUMMIT GATE", X(SUMMIT.x), Y(SUMMIT.y) - 122, 20, "#ffffff");
  drawBoat(ctx, X(st.boatX), Y(st.boatY), st.riding);
  drawHero(ctx, X(st.px), Y(st.py), st);
  ctx.fillStyle="rgba(16,70,38,.9)";
  for(const [fx,fy,fr] of [[30,725,90],[150,735,70],[1180,730,95],[1060,740,65]]){ctx.beginPath();ctx.arc(fx,fy,fr,0,7);ctx.fill();}
  ctx.fillStyle="#1e7a42";
  for(const [fx,fy,fr] of [[60,710,55],[1150,712,60]]){ctx.beginPath();ctx.arc(fx,fy,fr,0,7);ctx.fill();}
  drawHUD(ctx, st);
}
function drawGiant(ctx, cx, baseY, awake, t) {
  ctx.save(); ctx.translate(cx, baseY); ctx.scale(0.66, 0.66); ctx.translate(-cx, -baseY);
  const bob = awake ? Math.sin(t / 600) * 6 : 0;
  ctx.fillStyle = "rgba(0,0,0,.22)"; ctx.beginPath(); ctx.ellipse(cx, baseY + 16, 300, 42, 0, 0, 7); ctx.fill();
  const rock = ctx.createLinearGradient(cx - 220, 0, cx + 220, 0);
  rock.addColorStop(0, "#6d7684"); rock.addColorStop(.5, "#9aa3b2"); rock.addColorStop(1, "#59626f");
  ctx.fillStyle = rock;
  // legs, torso, arms (right arm raised opening the summit route when awake)
  ctx.beginPath(); ctx.moveTo(cx - 170, baseY); ctx.lineTo(cx - 120, baseY - 230); ctx.lineTo(cx - 30, baseY - 230); ctx.lineTo(cx - 40, baseY); ctx.fill();
  ctx.beginPath(); ctx.moveTo(cx + 40, baseY); ctx.lineTo(cx + 35, baseY - 230); ctx.lineTo(cx + 130, baseY - 230); ctx.lineTo(cx + 180, baseY); ctx.fill();
  ctx.beginPath(); ctx.moveTo(cx - 190, baseY - 210); ctx.lineTo(cx - 150, baseY - 430 + bob); ctx.lineTo(cx + 150, baseY - 430 + bob); ctx.lineTo(cx + 195, baseY - 210); ctx.fill();
  ctx.save(); ctx.translate(cx - 165, baseY - 400 + bob); ctx.rotate(awake ? .5 : .18);
  ctx.fillRect(-34, 0, 68, 300); ctx.beginPath(); ctx.arc(0, 310, 46, 0, 7); ctx.fill(); ctx.restore();
  ctx.save(); ctx.translate(cx + 165, baseY - 400 + bob); ctx.rotate(awake ? -2.35 : -.18);
  ctx.fillRect(-34, 0, 68, 310); ctx.beginPath(); ctx.arc(0, 320, 48, 0, 7); ctx.fill(); ctx.restore();
  // head
  ctx.beginPath(); ctx.arc(cx, baseY - 505 + bob, 92, 0, 7); ctx.fill();
  ctx.fillStyle = "#7d8796"; ctx.fillRect(cx - 92, baseY - 560 + bob, 184, 34);
  ctx.fillStyle = "#3f8f57";
  for (let i = 0; i < 7; i++) { ctx.beginPath(); ctx.arc(cx - 80 + i * 27, baseY - 575 + bob, 20, 0, 7); ctx.fill(); }
  // stone texture: speckles, moss patches, dark crevices (deterministic)
  let seed=7; const rnd=()=>(seed=(seed*1103515245+12345)%2147483648)/2147483648;
  for(let i=0;i<260;i++){const x=cx-185+rnd()*370,y=baseY-580+rnd()*560;
    ctx.fillStyle=rnd()>.72?"rgba(63,143,87,.55)":(rnd()>.5?"rgba(255,255,255,.13)":"rgba(30,38,50,.20)");
    ctx.beginPath();ctx.ellipse(x,y,4+rnd()*16,3+rnd()*9,rnd()*3,0,7);ctx.fill();}
  ctx.strokeStyle="rgba(35,43,56,.65)";ctx.lineWidth=4;
  for(const pts of [[[-150,-420],[-90,-350],[-130,-270]],[ [120,-430],[70,-340],[115,-250]],[[-60,-560],[-20,-500],[-55,-455]],[[70,-545],[35,-490],[70,-450]]]){
    ctx.beginPath();pts.forEach(([dx,dy],i)=>i?ctx.lineTo(cx+dx,baseY+dy+bob):ctx.moveTo(cx+dx,baseY+dy+bob));ctx.stroke();}
  // moss on shoulders
  ctx.fillStyle="#2f7d46";
  for(let i=0;i<16;i++){ctx.beginPath();ctx.ellipse(cx-165+i*22,baseY-432+bob+((i*37)%18),22,11,0,0,7);ctx.fill();}
  ctx.fillStyle="rgba(0,0,0,.28)";ctx.beginPath();ctx.ellipse(cx,baseY+22,330,48,0,0,7);ctx.fill();
  if (awake) {
    // glowing cracks heart -> raised arm + torso
    ctx.shadowColor="#ffd23f";ctx.shadowBlur=18;ctx.strokeStyle="#ffe45e";ctx.lineWidth=6;ctx.lineCap="round";
    for(const pts of [[[0,-330],[70,-380],[145,-405],[230,-520],[315,-625]],[[0,-330],[-65,-285],[-110,-215]],[[0,-330],[25,-255],[5,-180]],[[0,-330],[-40,-390],[-120,-420]]]){
      ctx.beginPath();pts.forEach(([dx,dy],i)=>i?ctx.lineTo(cx+dx,baseY+dy+bob):ctx.moveTo(cx+dx,baseY+dy+bob));ctx.stroke();}
    // light steps up raised arm (route footholds)
    ctx.fillStyle="#fff3b0";
    for(let i=0;i<7;i++){const x=cx+205+i*24,y=baseY-500-i*27;ctx.beginPath();ctx.ellipse(x,y,30,9,-.7,0,7);ctx.fill();}
    ctx.shadowColor = "#ffd23f"; ctx.shadowBlur = 34; ctx.fillStyle = "#ffe45e";
    ctx.beginPath(); ctx.arc(cx - 36, baseY - 515 + bob, 13, 0, 7); ctx.arc(cx + 36, baseY - 515 + bob, 13, 0, 7); ctx.fill();
    ctx.beginPath(); ctx.arc(cx, baseY - 330 + bob, 34 + Math.sin(t / 300) * 5, 0, 7); ctx.fill();
    ctx.shadowBlur = 0; ctx.strokeStyle = "rgba(255,210,63,.8)"; ctx.lineWidth = 7;
    ctx.beginPath(); ctx.moveTo(cx, baseY - 330 + bob); ctx.lineTo(cx + 330, baseY - 640); ctx.stroke();
  } else {
    ctx.strokeStyle = "#39414d"; ctx.lineWidth = 8;
    ctx.beginPath(); ctx.moveTo(cx - 52, baseY - 512); ctx.lineTo(cx - 20, baseY - 512);
    ctx.moveTo(cx + 20, baseY - 512); ctx.lineTo(cx + 52, baseY - 512); ctx.stroke();
  }
  ctx.strokeStyle = "rgba(40,48,60,.55)"; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(cx - 120, baseY - 380 + bob); ctx.lineTo(cx - 60, baseY - 300 + bob); ctx.lineTo(cx - 95, baseY - 240); ctx.stroke();
  ctx.restore();
}
function drawLandmarks(ctx, X, Y, t) {
  for (const lm of LANDMARKS) {
    const x = X(lm.x), y = Y(lm.y); if (x < -220 || x > 1500) continue;
    if (lm.kind === "falls") {
      ctx.fillStyle = "#7a8794"; ctx.fillRect(x - 70, y - 190, 140, 200);
      ctx.fillStyle = "#54c8f2"; ctx.fillRect(x - 34, y - 185, 68, 205);
      ctx.fillStyle = "rgba(255,255,255,.75)";
      for (let i = 0; i < 5; i++) ctx.fillRect(x - 28 + i * 13, y - 180 + ((t / 8 + i * 47) % 190), 5, 34);
      ctx.fillStyle = "#2ea8dd"; ctx.beginPath(); ctx.ellipse(x, y + 28, 105, 30, 0, 0, 7); ctx.fill();
    } else if (lm.kind === "ruins") {
      ctx.fillStyle = "#c9b189";
      [0, 1, 2, 3].forEach(i => ctx.fillRect(x - 110 + i * 62, y - 120 + (i % 2) * 34, 34, 130 - (i % 2) * 34));
      ctx.fillRect(x - 125, y - 150, 250, 26);
    } else if (lm.kind === "tower") {
      ctx.fillStyle = "#8a5a3b"; ctx.fillRect(x - 30, y - 210, 60, 215);
      ctx.fillStyle = "#c0392b"; ctx.beginPath(); ctx.moveTo(x - 52, y - 210); ctx.lineTo(x, y - 285); ctx.lineTo(x + 52, y - 210); ctx.fill();
      ctx.fillStyle = "#ffe45e"; ctx.fillRect(x - 13, y - 185, 26, 30);
    } else if (lm.kind === "forest") {
      ctx.fillStyle = "#14532d"; ctx.beginPath(); ctx.arc(x, y - 60, 78, 0, 7); ctx.fill();
      ctx.fillStyle = "#1e7a42"; ctx.beginPath(); ctx.arc(x - 45, y - 30, 55, 0, 7); ctx.arc(x + 50, y - 35, 58, 0, 7); ctx.fill();
    }
    if (lm.kind !== "lake") label(ctx, lm.name.toUpperCase(), x, y + 48, 17, "#ffffff");
  }
}
function drawSeal(ctx, x, y, seal, lit, t) {
  ctx.fillStyle = "#5d6673"; ctx.fillRect(x - 16, y - 70, 32, 78);
  ctx.save(); ctx.translate(x, y - 105 + Math.sin(t / 400) * 5); ctx.rotate(Math.PI / 4);
  ctx.shadowColor = seal.color; ctx.shadowBlur = lit ? 42 : 14;
  ctx.fillStyle = lit ? seal.color : "#9fb3c8"; ctx.fillRect(-26, -26, 52, 52); ctx.restore();
  if (lit) { ctx.strokeStyle = seal.color; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(x, y - 105, 52 + Math.sin(t / 250) * 7, 0, 7); ctx.stroke(); }
  label(ctx, seal.name.toUpperCase(), x, y + 34, 17, lit ? seal.color : "#e8f2fa");
}
function drawBoat(ctx, x, y, riding) {
  ctx.fillStyle = "#8a5a3b"; ctx.beginPath();
  ctx.moveTo(x - 58, y); ctx.lineTo(x + 58, y); ctx.lineTo(x + 36, y + 26); ctx.lineTo(x - 36, y + 26); ctx.fill();
  ctx.fillStyle = "#ffffff"; ctx.beginPath(); ctx.moveTo(x, y - 78); ctx.lineTo(x, y - 4); ctx.lineTo(x + 44, y - 4); ctx.fill();
  if (!riding) label(ctx, "F: SAIL THE LAKE", x, y + 52, 16, "#ffffff");
}
function drawHero(ctx, x, y, st) {
  if (st.awake) { // light tether hero staff -> giant heart (world 1200, ~562 in cover cam handled via offset below)
    ctx.save(); ctx.strokeStyle="rgba(255,228,94,.9)"; ctx.lineWidth=5; ctx.setLineDash([10,8]);
    ctx.shadowColor="#ffe45e"; ctx.shadowBlur=16;
    ctx.beginPath(); ctx.moveTo(x+34,y-118);
    ctx.quadraticCurveTo(x+190,y-230, x+ (1200-st.px) , y+(560-st.py)); ctx.stroke(); ctx.restore();
  }
  ctx.fillStyle="rgba(0,0,0,.35)";ctx.beginPath();ctx.ellipse(x,y+8,46,14,0,0,7);ctx.fill();
  // flowing cape + scarf
  ctx.fillStyle="#b91c2e";ctx.beginPath();ctx.moveTo(x-8,y-112);ctx.quadraticCurveTo(x-78,y-55,x-58,y+2);ctx.lineTo(x+42,y+2);ctx.quadraticCurveTo(x+30,y-70,x+14,y-112);ctx.fill();
  ctx.fillStyle="#e63946";ctx.beginPath();ctx.moveTo(x,y-118);ctx.lineTo(x-42,y+2);ctx.lineTo(x+42,y+2);ctx.fill();
  ctx.strokeStyle="#ffb703";ctx.lineWidth=13;ctx.lineCap="round";
  ctx.beginPath();ctx.moveTo(x-6,y-112);ctx.quadraticCurveTo(x-62,y-96,x-84,y-70+Math.sin(st.t/280)*7);ctx.stroke();
  ctx.fillStyle="#ffd9a0";ctx.beginPath();ctx.arc(x,y-128,27,0,7);ctx.fill();
  ctx.fillStyle="#ffb703";ctx.beginPath();ctx.arc(x,y-140,28,Math.PI,0);ctx.fill();
  ctx.fillStyle="#17324a";ctx.beginPath();ctx.arc(x-9,y-126,3.5,0,7);ctx.arc(x+10,y-126,3.5,0,7);ctx.fill();
  ctx.strokeStyle="#6b4423";ctx.lineWidth=9;ctx.beginPath();ctx.moveTo(x+36,y-102);ctx.lineTo(x+54,y+4);ctx.stroke();
  ctx.shadowColor="#ffe45e";ctx.shadowBlur=30;ctx.fillStyle="#ffe45e";
  ctx.beginPath();ctx.arc(x+34,y-118,15,0,7);ctx.fill();ctx.shadowBlur=0;
  label(ctx,"YOU",x,y+30,18,"#ffffff");
}
function label(ctx, text, x, y, size, color) {
  ctx.font = `900 ${size}px Arial`; ctx.textAlign = "center";
  x = Math.max(ctx.measureText(text).width/2 + 8, Math.min(1280 - ctx.measureText(text).width/2 - 8, x));
  ctx.lineWidth = 5; ctx.strokeStyle = "rgba(8,30,45,.85)"; ctx.strokeText(text, x, y);
  ctx.fillStyle = color; ctx.fillText(text, x, y);
}
function drawHUD(ctx, st) {
  ctx.fillStyle = "rgba(7,32,52,.82)"; ctx.beginPath(); ctx.roundRect(18, 16, 560, 104, 16); ctx.fill();
  ctx.fillStyle = "#ffe45e"; ctx.font = "900 34px Arial"; ctx.textAlign = "left";
  ctx.fillText("GIANT VALLEY", 38, 56);
  ctx.fillStyle = "#ffffff"; ctx.font = "700 21px Arial";
  const task = st.won ? "TASK COMPLETE: THE SUMMIT IS YOURS!"
    : st.awake ? "TASK: CLIMB THE OPEN ROUTE TO THE SUMMIT GATE"
    : `TASK: LIGHT 3 SEALS TO WAKE THE GIANT  (${st.seals.filter(Boolean).length}/3)`;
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
  ctx.fillStyle = "rgba(7,32,52,.78)"; ctx.beginPath(); ctx.roundRect(18, 688, 430, 26, 10); ctx.fill();
  ctx.fillStyle = "#ffffff"; ctx.font = "700 14px Arial"; ctx.textAlign = "left";
  ctx.fillText("WASD MOVE  •  E SEAL  •  F SAIL", 30, 706);
  if (st.won) {
    ctx.fillStyle = "rgba(7,32,52,.72)"; ctx.fillRect(0, 250, 1280, 190);
    label(ctx, "THE GIANT WAKES — SUMMIT REACHED!", 640, 340, 52, "#ffe45e");
    label(ctx, "You crossed the whole valley on foot and by sail.", 640, 392, 26, "#ffffff");
  }
}
