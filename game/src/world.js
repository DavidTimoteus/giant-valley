// GIANT VALLEY world data: one dense valley, three light seals, one stone giant.
const WORLD = { w: 2400, h: 1600 };
const SEALS = [
  { x: 420, y: 1180, name: "Seal of the Falls", color: "#37e0ff" },
  { x: 1980, y: 1150, name: "Seal of the Ruins", color: "#ffd23f" },
  { x: 1200, y: 1320, name: "Seal of the Lake", color: "#ff7ad9" },
];
const LANDMARKS = [
  { x: 300, y: 1050, name: "Sunfall Falls", kind: "falls" },
  { x: 2050, y: 1000, name: "Broken Crown Ruins", kind: "ruins" },
  { x: 1200, y: 1420, name: "Mirror Lake", kind: "lake" },
  { x: 735, y: 700, name: "Pinewatch Forest", kind: "forest" },
  { x: 1715, y: 815, name: "Ember Watchtower", kind: "tower" },
];
const ROUTE = [
  [1200, 1480], [1200, 1320], [900, 1100], [420, 1180],
  [800, 850], [1200, 760], [1600, 850], [1980, 1150],
  [1600, 700], [1480, 460], [1480, 300],
];
const SUMMIT = { x: 1480, y: 300 };
const DOCK = { x: 1030, y: 1400 };
function makeTrees() {
  const trees = []; let s = 42;
  const rnd = () => (s = (s * 1103515245 + 12345) % 2147483648) / 2147483648;
  for (let i = 0; i < 260; i++) {
    const x = 80 + rnd() * 2240, y = 520 + rnd() * 1000;
    if (Math.abs(x - 1200) < 260 && y < 900) continue;
    trees.push({ x, y, r: 16 + rnd() * 22, tone: rnd() });
  }
  return trees;
}
const TREES = makeTrees();
