// Game loop: traverse the valley on foot or by sail, light seals, wake the giant, summit.
const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");
const params = new URLSearchParams(location.search);
const st = {
  px: 1200, py: 1240, seals: [false, false, false], awake: false, won: false,
  boatX: DOCK.x, boatY: DOCK.y, riding: false, t: 0, keys: {},
};
const shot = params.get("shot"); st.shot = shot;
if (shot === "cover") { st.seals = [true, true, true]; st.awake = true; st.px = 980; st.py = 900; st.camX = 560; st.camY = 300; st.hideControls = true; }
if (shot === "seal") { st.seals = [true, false, false]; st.px = 610; st.py = 1245; st.camX = 120; st.camY = 600; }
if (shot === "sail") { st.seals = [true, true, false]; st.px = 1060; st.py = 1380; st.boatX = 1060; st.boatY = 1395; st.riding = true; st.camX = 300; st.camY = 740; }
if (shot === "summit") { st.seals = [true, true, true]; st.awake = true; st.won = true; st.px = 940; st.py = 600; st.camX = 560; st.camY = 140; }
addEventListener("keydown", (e) => { st.keys[e.key.toLowerCase()] = true; act(e.key.toLowerCase()); });
addEventListener("keyup", (e) => { st.keys[e.key.toLowerCase()] = false; });
function act(key) {
  if (key === "e") SEALS.forEach((s, i) => {
    if (Math.hypot(st.px - s.x, st.py - s.y) < 130) st.seals[i] = true;
  });
  if (key === "f" && Math.hypot(st.px - st.boatX, st.py - st.boatY) < 150) st.riding = !st.riding;
  if (st.seals.every(Boolean)) st.awake = true;
}
function step(now) {
  st.t = now;
  const speed = (st.keys["shift"] ? 7 : 4.2) * (st.riding ? 1.9 : 1);
  let dx = 0, dy = 0;
  if (st.keys["a"] || st.keys["arrowleft"]) dx -= speed;
  if (st.keys["d"] || st.keys["arrowright"]) dx += speed;
  if (st.keys["w"] || st.keys["arrowup"]) dy -= speed;
  if (st.keys["s"] || st.keys["arrowdown"]) dy += speed;
  st.px = Math.max(60, Math.min(WORLD.w - 60, st.px + dx));
  st.py = Math.max(240, Math.min(WORLD.h - 60, st.py + dy));
  if (!st.awake && st.py < 520) st.py = 520; // giant's sleeping body blocks the summit route
  if (st.riding) { st.boatX = st.px; st.boatY = st.py + 16; }
  if (st.awake && Math.hypot(st.px - SUMMIT.x, st.py - SUMMIT.y) < 110) st.won = true;
  drawScene(ctx, st);
  requestAnimationFrame(step);
}
requestAnimationFrame(step);
// Headless self-test: ?selftest=1 walks the route, lights seals, sails, summits.
if (params.get("selftest")) {
  const log = [];
  for (const [i, s] of SEALS.entries()) { st.px = s.x; st.py = s.y + 40; act("e"); log.push("seal" + i + "=" + st.seals[i]); }
  log.push("awake=" + st.awake);
  st.px = st.boatX; st.py = st.boatY; act("f"); log.push("riding=" + st.riding);
  st.px = SUMMIT.x; st.py = SUMMIT.y + 40;
  if (st.awake && Math.hypot(st.px - SUMMIT.x, st.py - SUMMIT.y) < 110) st.won = true;
  log.push("won=" + st.won);
  document.title = "SELFTEST " + log.join(" ");
  console.log("SELFTEST", log.join(" "));
}
