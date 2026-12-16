// Lantern Lane — three hand-drawn procedural scenes.
// Each scene is drawn twice; `alt` flips exactly the listed differences.
export const W = 600, H = 360;

export const LEVELS = [
  { name: "Level 1 · Lantern Lane Night Market", draw: drawMarket, diffs: [
    { x: 532, y: 54, r: 30, label: "the moon" },
    { x: 300, y: 92, r: 26, label: "a hanging lantern" },
    { x: 104, y: 186, r: 34, label: "the tea sign" },
    { x: 422, y: 122, r: 30, label: "the stall flag" },
    { x: 196, y: 288, r: 30, label: "a spice jar" },
    { x: 472, y: 294, r: 32, label: "the market cat" },
    { x: 84, y: 308, r: 32, label: "the bicycle basket" },
  ]},
  { name: "Level 2 · Harbor at Dawn", draw: drawHarbor, diffs: [
    { x: 88, y: 62, r: 30, label: "the rising sun" },
    { x: 300, y: 120, r: 34, label: "the boat sail" },
    { x: 516, y: 96, r: 30, label: "the lighthouse lamp" },
    { x: 176, y: 210, r: 28, label: "a seagull" },
    { x: 424, y: 262, r: 28, label: "the buoy" },
    { x: 128, y: 306, r: 30, label: "a fish crate" },
    { x: 486, y: 316, r: 30, label: "the harbor cat" },
  ]},
  { name: "Level 3 · The Garden Tea Party", draw: drawGarden, diffs: [
    { x: 104, y: 96, r: 34, label: "apples on the tree" },
    { x: 300, y: 74, r: 28, label: "a butterfly" },
    { x: 500, y: 110, r: 30, label: "the birdhouse roof" },
    { x: 214, y: 238, r: 30, label: "the teapot" },
    { x: 392, y: 252, r: 30, label: "the cake cherries" },
    { x: 84, y: 312, r: 30, label: "the watering can" },
    { x: 512, y: 306, r: 30, label: "a sunflower" },
  ]},
];

function rr(c, x, y, w, h, r) { c.beginPath(); c.roundRect(x, y, w, h, r); }
function circ(c, x, y, r, col) { c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); }
function ell(c, x, y, rx, ry, col) { c.fillStyle = col; c.beginPath(); c.ellipse(x, y, rx, ry, 0, 0, 7); c.fill(); }
function line(c, x1, y1, x2, y2, col, w = 3) { c.strokeStyle = col; c.lineWidth = w; c.lineCap = "round"; c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke(); }
function tri(c, x1, y1, x2, y2, x3, y3, col) { c.fillStyle = col; c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.lineTo(x3, y3); c.closePath(); c.fill(); }
function rect(c, x, y, w, h, col) { c.fillStyle = col; c.fillRect(x, y, w, h); }
function text(c, s, x, y, size, col, align = "center", weight = 800) {
  c.fillStyle = col; c.font = `${weight} ${size}px Georgia, 'Times New Roman', serif`;
  c.textAlign = align; c.textBaseline = "middle"; c.fillText(s, x, y);
}
function grad(c, y0, y1, stops) {
  const g = c.createLinearGradient(0, y0, 0, y1);
  for (const [p, col] of stops) g.addColorStop(p, col);
  return g;
}
// deterministic pseudo-random from a seed, so both panels match exactly
function rng(seed) { let s = seed; return () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; }; }

function stars(c, seed, n, ymax) {
  const r = rng(seed);
  for (let i = 0; i < n; i++) {
    const x = r() * W, y = r() * ymax, s = 0.8 + r() * 1.8;
    c.globalAlpha = 0.35 + r() * 0.65; circ(c, x, y, s, "#fff7d6");
  }
  c.globalAlpha = 1;
}
function lantern(c, x, y, r, col, glow = true) {
  if (glow) { const g = c.createRadialGradient(x, y, 2, x, y, r * 2.6);
    g.addColorStop(0, "rgba(255,214,120,.55)"); g.addColorStop(1, "rgba(255,214,120,0)");
    c.fillStyle = g; c.beginPath(); c.arc(x, y, r * 2.6, 0, 7); c.fill(); }
  ell(c, x, y, r * 0.82, r, col);
  c.strokeStyle = "rgba(90,30,20,.45)"; c.lineWidth = 1.4;
  for (const k of [-0.5, 0, 0.5]) { c.beginPath(); c.ellipse(x, y, Math.abs(k) * r * 1.2 + 2, r, 0, 0, 7); c.stroke(); }
  rect(c, x - r * 0.34, y - r - 3, r * 0.68, 5, "#7a4a21");
  rect(c, x - r * 0.34, y + r - 2, r * 0.68, 5, "#7a4a21");
  line(c, x, y + r + 3, x, y + r + 13, "#e8b34b", 2.5);
  circ(c, x, y + r + 16, 3, "#e8b34b");
}
function stringLights(c, y, sag, cols, seed = 7) {
  c.strokeStyle = "rgba(30,20,40,.8)"; c.lineWidth = 2;
  c.beginPath(); c.moveTo(-6, y);
  c.quadraticCurveTo(W / 2, y + sag * 2, W + 6, y); c.stroke();
  const r = rng(seed);
  for (let i = 0; i < 15; i++) {
    const t = (i + 0.5) / 15, x = t * W;
    const yy = (1 - t) * (1 - t) * y + 2 * (1 - t) * t * (y + sag * 2) + t * t * y;
    const col = cols[i % cols.length];
    line(c, x, yy, x, yy + 7, "#2b2135", 2);
    const g = c.createRadialGradient(x, yy + 14, 1, x, yy + 14, 17);
    g.addColorStop(0, col); g.addColorStop(1, "rgba(255,220,140,0)");
    c.globalAlpha = 0.5 + r() * 0.2; c.fillStyle = g;
    c.beginPath(); c.arc(x, yy + 14, 17, 0, 7); c.fill(); c.globalAlpha = 1;
    circ(c, x, yy + 13, 5.2, col); circ(c, x - 1.6, yy + 11, 1.7, "#fffbe8");
  }
}
function crate(c, x, y, w, h, col = "#a9743f") {
  rect(c, x, y, w, h, col);
  c.strokeStyle = "rgba(70,40,15,.55)"; c.lineWidth = 2; c.strokeRect(x + 1, y + 1, w - 2, h - 2);
  line(c, x, y + h / 2, x + w, y + h / 2, "rgba(70,40,15,.45)", 2);
  line(c, x + w / 2, y, x + w / 2, y + h, "rgba(70,40,15,.35)", 2);
}
function jar(c, x, y, w, h, col, lid = "#7a4a21") {
  rr(c, x - w / 2, y - h, w, h, 7); c.fillStyle = col; c.fill();
  c.strokeStyle = "rgba(60,30,10,.4)"; c.lineWidth = 2; c.stroke();
  rr(c, x - w / 2 - 2, y - h - 8, w + 4, 10, 4); c.fillStyle = lid; c.fill();
  c.globalAlpha = 0.35; rr(c, x - w / 2 + 5, y - h + 8, 6, h - 18, 3); c.fillStyle = "#ffffff"; c.fill(); c.globalAlpha = 1;
  ell(c, x + 2, y - h / 2, w * 0.3, h * 0.22, "#fff3d6");
  circ(c, x + 2, y - h / 2, Math.min(w, h) * 0.11, "#e63950");
}
function plant(c, x, y, s, pot = "#c65b3a", leaf = "#3e9e5f") {
  tri(c, x - 15 * s, y - 22 * s, x + 15 * s, y - 22 * s, x + 10 * s, y, pot);
  tri(c, x - 15 * s, y - 22 * s, x - 10 * s, y, x + 10 * s, y, pot);
  rect(c, x - 17 * s, y - 28 * s, 34 * s, 8 * s, pot);
  for (let i = -2; i <= 2; i++) {
    const a = -Math.PI / 2 + i * 0.42;
    ell(c, x + Math.cos(a) * 20 * s, y - 28 * s + Math.sin(a) * 20 * s, 7 * s, 14 * s, i % 2 ? leaf : "#57b877");
  }
}
function cat(c, x, y, s, col, alt) {
  ell(c, x, y, 26 * s, 17 * s, col);                       // body
  circ(c, x - 22 * s, y - 14 * s, 14 * s, col);            // head
  tri(c, x - 34 * s, y - 22 * s, x - 28 * s, y - 36 * s, x - 20 * s, y - 25 * s, col);
  tri(c, x - 18 * s, y - 26 * s, x - 10 * s, y - 37 * s, x - 7 * s, y - 22 * s, col);
  tri(c, x - 30 * s, y - 25 * s, x - 27 * s, y - 32 * s, x - 23 * s, y - 26 * s, "#f6b8c1");
  circ(c, x - 27 * s, y - 15 * s, 2.2 * s, "#26202e"); circ(c, x - 17 * s, y - 15 * s, 2.2 * s, "#26202e");
  tri(c, x - 24 * s, y - 10 * s, x - 20 * s, y - 10 * s, x - 22 * s, y - 7 * s, "#e56b8a");
  c.strokeStyle = col; c.lineWidth = 7 * s; c.lineCap = "round";
  c.beginPath(); c.moveTo(x + 24 * s, y + 4 * s);
  if (alt) c.quadraticCurveTo(x + 44 * s, y - 2 * s, x + 40 * s, y - 26 * s);   // tail up
  else c.quadraticCurveTo(x + 46 * s, y + 12 * s, x + 52 * s, y + 2 * s);      // tail down
  c.stroke();
  if (!alt) { c.strokeStyle = "rgba(0,0,0,.18)"; c.lineWidth = 3.4 * s;
    for (const dx of [-6, 4, 14]) { c.beginPath(); c.moveTo(x + dx * s, y - 15 * s); c.lineTo(x + dx * s, y - 4 * s); c.stroke(); } }
  ell(c, x - 14 * s, y + 16 * s, 9 * s, 4.5 * s, col); ell(c, x + 12 * s, y + 16 * s, 9 * s, 4.5 * s, col);
}
function person(c, x, y, s, shirt, skin, hair) {
  circ(c, x, y - 52 * s, 11 * s, skin);
  c.fillStyle = hair; c.beginPath(); c.arc(x, y - 55 * s, 11.5 * s, Math.PI, 0); c.fill();
  rr(c, x - 13 * s, y - 42 * s, 26 * s, 34 * s, 9 * s); c.fillStyle = shirt; c.fill();
  line(c, x - 12 * s, y - 36 * s, x - 24 * s, y - 14 * s, shirt, 8 * s);
  line(c, x + 12 * s, y - 36 * s, x + 23 * s, y - 18 * s, shirt, 8 * s);
  line(c, x - 7 * s, y - 8 * s, x - 8 * s, y + 14 * s, "#3a3550", 9 * s);
  line(c, x + 7 * s, y - 8 * s, x + 9 * s, y + 14 * s, "#3a3550", 9 * s);
  circ(c, x - 4 * s, y - 52 * s, 1.6 * s, "#26202e"); circ(c, x + 4 * s, y - 52 * s, 1.6 * s, "#26202e");
  c.strokeStyle = "#26202e"; c.lineWidth = 1.6 * s;
  c.beginPath(); c.arc(x, y - 48 * s, 4.5 * s, 0.15 * Math.PI, 0.85 * Math.PI); c.stroke();
}
function awning(c, x, y, w, cols) {
  const n = 8, sw = w / n;
  for (let i = 0; i < n; i++) {
    c.fillStyle = cols[i % cols.length];
    c.beginPath(); c.moveTo(x + i * sw, y); c.lineTo(x + (i + 1) * sw, y);
    c.lineTo(x + (i + 1) * sw + 5, y + 24); c.arc(x + i * sw + sw / 2 + 2, y + 24, sw / 2, 0, Math.PI);
    c.lineTo(x + i * sw - 5, y + 24); c.closePath(); c.fill();
  }
}

// ---------- Level 1: night market ----------
function drawMarket(c, alt) {
  c.fillStyle = grad(c, 0, H, [[0, "#1b1e4b"], [0.55, "#3b2a63"], [1, "#6b3a5e"]]);
  c.fillRect(0, 0, W, H);
  stars(c, 42, 90, 170);
  // moon (difference 1: crescent vs full with a sleepy face)
  const mx = 532, my = 54;
  const mg = c.createRadialGradient(mx, my, 4, mx, my, 62);
  mg.addColorStop(0, "rgba(255,240,190,.8)"); mg.addColorStop(1, "rgba(255,240,190,0)");
  c.fillStyle = mg; c.beginPath(); c.arc(mx, my, 62, 0, 7); c.fill();
  circ(c, mx, my, 27, "#ffeeb8");
  if (alt) { circ(c, mx - 9, my - 4, 3, "#e5cf8f"); circ(c, mx + 10, my + 9, 4, "#e5cf8f"); circ(c, mx + 4, my - 13, 2.4, "#e5cf8f"); }
  else circ(c, mx + 17, my - 9, 23, "#232257");
  // rooftops
  const roofs = [[0, 128, 120, "#2c2450"], [105, 104, 130, "#352a5c"], [225, 122, 120, "#2c2450"], [335, 98, 140, "#3a2d63"], [465, 120, 135, "#2c2450"]];
  for (const [x, y, w, col] of roofs) {
    rect(c, x, y, w, 150, col);
    tri(c, x - 6, y, x + w / 2, y - 26, x + w + 6, y, "#241d42");
  }
  const r = rng(99);
  for (let i = 0; i < 26; i++) {
    const x = 14 + r() * 560, y = 118 + r() * 74;
    rect(c, x, y, 13, 17, r() > 0.3 ? "#ffd98a" : "#4a3f74");
    line(c, x + 6.5, y, x + 6.5, y + 17, "rgba(60,40,20,.6)", 1.6);
  }
  stringLights(c, 44, 26, ["#ffb84d", "#ff7e67", "#7ee0c3", "#ffd166"], 5);
  stringLights(c, 78, 20, ["#ff8fab", "#ffd166", "#8ecae6", "#ffb84d"], 11);
  // big hanging lanterns (difference 2: centre lantern colour)
  line(c, 96, 0, 96, 58, "#1d1836", 2.5); lantern(c, 96, 82, 21, "#ff7e67");
  line(c, 300, 0, 300, 64, "#1d1836", 2.5); lantern(c, 300, 92, 23, alt ? "#2ec4b6" : "#ff5964");
  line(c, 452, 0, 452, 50, "#1d1836", 2.5); lantern(c, 452, 72, 19, "#ffb84d");
  // ground
  c.fillStyle = grad(c, 268, H, [[0, "#7c4a3a"], [1, "#54301f"]]); c.fillRect(0, 268, W, H - 268);
  c.strokeStyle = "rgba(0,0,0,.22)"; c.lineWidth = 2;
  for (let i = 0; i < 9; i++) { c.beginPath(); c.moveTo(i * 76 - 30, H); c.lineTo(i * 76 + 26, 268); c.stroke(); }
  line(c, 0, 300, W, 300, "rgba(0,0,0,.18)", 2); line(c, 0, 330, W, 330, "rgba(0,0,0,.18)", 2);
  ell(c, 300, 322, 250, 26, "rgba(255,190,110,.16)");

  // left stall: tea & noodles
  rect(c, 34, 206, 168, 76, "#8a5a33"); rect(c, 34, 206, 168, 12, "#a9743f");
  line(c, 44, 150, 44, 282, "#5e3c1e", 7); line(c, 192, 150, 192, 282, "#5e3c1e", 7);
  awning(c, 26, 138, 184, ["#e63950", "#fff3e0"]);
  // sign (difference 3: TEA vs SEA)
  rr(c, 54, 170, 100, 32, 8); c.fillStyle = "#fff3d6"; c.fill();
  c.strokeStyle = "#b3542e"; c.lineWidth = 3; c.stroke();
  text(c, alt ? "SEA ✿" : "TEA ✿", 104, 187, 23, "#b3542e");
  // steaming bowls on the counter
  for (const bx of [58, 92, 126]) {
    c.fillStyle = "#fdfdfd"; c.beginPath(); c.arc(bx, 206, 14, 0, Math.PI); c.fill();
    ell(c, bx, 206, 14, 4.5, "#f4a259");
    c.strokeStyle = "rgba(255,255,255,.75)"; c.lineWidth = 2.4;
    c.beginPath(); c.moveTo(bx - 4, 196); c.quadraticCurveTo(bx - 9, 186, bx - 4, 177); c.stroke();
    c.beginPath(); c.moveTo(bx + 5, 196); c.quadraticCurveTo(bx, 186, bx + 5, 177); c.stroke();
  }
  person(c, 172, 262, 0.88, "#2ec4b6", "#f2c29b", "#33241c");
  // spice jars in front (difference 5: big jar colour)
  jar(c, 152, 324, 26, 36, "#e63950"); jar(c, 196, 328, 34, 46, alt ? "#38b26a" : "#8e44ad");
  jar(c, 236, 324, 24, 32, "#f4a259"); jar(c, 122, 328, 20, 27, "#ffd166");

  // middle stall: fruit
  rect(c, 252, 214, 150, 68, "#7c4f2a"); rect(c, 252, 214, 150, 11, "#96662f");
  line(c, 262, 168, 262, 282, "#5e3c1e", 7); line(c, 392, 168, 392, 282, "#5e3c1e", 7);
  awning(c, 244, 156, 166, ["#2a9d8f", "#fff3e0"]);
  const fruits = [["#ff5964", 272], ["#ffb84d", 306], ["#95d35c", 340], ["#ff8fab", 372]];
  for (const [col, fx] of fruits) {
    crate(c, fx - 17, 196, 34, 18);
    for (let i = 0; i < 5; i++) circ(c, fx - 11 + (i % 3) * 11, 192 - Math.floor(i / 3) * 10, 6.5, col);
  }
  person(c, 368, 264, 0.86, "#ffb84d", "#c98a5e", "#1d1836");
  crate(c, 258, 292, 52, 34); crate(c, 322, 300, 46, 28);
  for (let i = 0; i < 6; i++) circ(c, 268 + (i % 3) * 15, 288 - Math.floor(i / 3) * 12, 8, "#ffb84d");

  // right stall: lanterns & flags (difference 4: flag present / gone)
  rect(c, 430, 206, 146, 76, "#8a5a33"); rect(c, 430, 206, 146, 12, "#a9743f");
  line(c, 440, 158, 440, 282, "#5e3c1e", 7); line(c, 566, 158, 566, 282, "#5e3c1e", 7);
  awning(c, 422, 146, 162, ["#6c4ab0", "#fff3e0"]);
  line(c, 408, 96, 408, 170, "#5e3c1e", 4.5); circ(c, 408, 94, 5.5, "#ffd166");
  if (!alt) { c.fillStyle = "#ffd166"; c.beginPath(); c.moveTo(408, 100);
    c.quadraticCurveTo(436, 108, 444, 122); c.quadraticCurveTo(428, 132, 408, 140);
    c.closePath(); c.fill();
    c.strokeStyle = "#e63950"; c.lineWidth = 2.4; c.stroke();
    circ(c, 422, 120, 6, "#e63950"); circ(c, 422, 120, 2.6, "#fff3d6"); }
  lantern(c, 466, 190, 15, "#ff8fab", false); lantern(c, 506, 184, 17, "#7ee0c3", false);
  lantern(c, 544, 192, 14, "#ffd166", false);
  person(c, 452, 262, 0.86, "#ff7e67", "#f2c29b", "#5e3c1e");
  plant(c, 448, 330, 1.0); plant(c, 560, 334, 0.85, "#2a9d8f");

  // bicycle with basket (difference 7: apples vs flowers in basket)
  const wy = 326;
  c.strokeStyle = "#26324a"; c.lineWidth = 4;
  circ(c, 52, wy, 21, "rgba(0,0,0,0)"); c.beginPath(); c.arc(52, wy, 21, 0, 7); c.stroke();
  c.beginPath(); c.arc(122, wy, 21, 0, 7); c.stroke();
  c.strokeStyle = "#e63950"; c.lineWidth = 5;
  line(c, 52, wy, 84, wy - 26, "#e63950", 5); line(c, 84, wy - 26, 116, wy - 24, "#e63950", 5);
  line(c, 116, wy - 24, 122, wy, "#e63950", 5); line(c, 84, wy - 26, 88, wy, "#e63950", 5);
  line(c, 88, wy, 52, wy, "#e63950", 4);
  line(c, 76, wy - 32, 92, wy - 32, "#26324a", 6);
  crate(c, 66, 292, 38, 24, "#c98a4b");
  if (alt) { for (const [fx, fy, col] of [[74, 290, "#ff8fab"], [86, 284, "#ffd166"], [97, 290, "#c77dff"]]) {
      for (let p = 0; p < 5; p++) circ(c, fx + Math.cos(p * 1.26) * 5, fy + Math.sin(p * 1.26) * 5, 4.4, col);
      circ(c, fx, fy, 3, "#fff3d6"); } }
  else for (const [fx, fy] of [[74, 290], [86, 283], [97, 290]]) {
    circ(c, fx, fy, 7, "#e63950"); line(c, fx, fy - 6, fx + 3, fy - 11, "#5e3c1e", 2.4);
    ell(c, fx + 7, fy - 10, 5, 3, "#57b877"); }

  // cat on a crate (difference 6: tail + stripes)
  crate(c, 428, 306, 88, 40);
  cat(c, 472, 294, 1.05, alt ? "#8d99ae" : "#f4a259", alt);
  ell(c, 472, 348, 60, 7, "rgba(0,0,0,.25)");
}

// ---------- Level 2: harbor at dawn ----------
function gull(c, x, y, s, col = "#ffffff") {
  c.strokeStyle = col; c.lineWidth = 3.2 * s; c.lineCap = "round";
  c.beginPath(); c.moveTo(x - 16 * s, y); c.quadraticCurveTo(x - 6 * s, y - 10 * s, x, y);
  c.quadraticCurveTo(x + 6 * s, y - 10 * s, x + 16 * s, y); c.stroke();
}
function drawHarbor(c, alt) {
  c.fillStyle = grad(c, 0, 230, [[0, "#7fb2e0"], [0.6, "#f7c8a0"], [1, "#ffd9a8"]]);
  c.fillRect(0, 0, W, 232);
  // sun (difference 1: plain vs wearing sunglasses)
  const sg = c.createRadialGradient(88, 62, 4, 88, 62, 74);
  sg.addColorStop(0, "rgba(255,236,170,.95)"); sg.addColorStop(1, "rgba(255,236,170,0)");
  c.fillStyle = sg; c.beginPath(); c.arc(88, 62, 74, 0, 7); c.fill();
  circ(c, 88, 62, 30, "#ffdf6b");
  if (alt) { rr(c, 62, 50, 22, 15, 6); c.fillStyle = "#26324a"; c.fill();
    rr(c, 92, 50, 22, 15, 6); c.fill(); line(c, 84, 55, 92, 55, "#26324a", 4);
    c.strokeStyle = "#b3542e"; c.lineWidth = 3;
    c.beginPath(); c.arc(88, 72, 10, 0.15 * Math.PI, 0.85 * Math.PI); c.stroke(); }
  else { circ(c, 78, 58, 3, "#b3542e"); circ(c, 98, 58, 3, "#b3542e");
    c.strokeStyle = "#b3542e"; c.lineWidth = 3;
    c.beginPath(); c.arc(88, 66, 10, 0.15 * Math.PI, 0.85 * Math.PI); c.stroke();
    circ(c, 68, 70, 5, "rgba(255,140,120,.7)"); circ(c, 108, 70, 5, "rgba(255,140,120,.7)"); }
  // clouds
  for (const [x, y, s] of [[210, 52, 1], [380, 38, 0.8], [500, 150, 0.7], [150, 120, 0.65]]) {
    ell(c, x, y, 42 * s, 15 * s, "rgba(255,255,255,.92)");
    ell(c, x - 24 * s, y + 5 * s, 28 * s, 12 * s, "rgba(255,255,255,.92)");
    ell(c, x + 26 * s, y + 5 * s, 30 * s, 12 * s, "rgba(255,244,230,.92)");
  }
  gull(c, 240, 96, 1); gull(c, 420, 70, 0.8); gull(c, 330, 140, 0.7);
  // sea
  c.fillStyle = grad(c, 224, H, [[0, "#3d9db8"], [1, "#1d6f8e"]]); c.fillRect(0, 224, W, H - 224);
  const r = rng(31);
  c.strokeStyle = "rgba(255,255,255,.55)"; c.lineWidth = 2.6; c.lineCap = "round";
  for (let i = 0; i < 34; i++) {
    const x = r() * 580, y = 234 + r() * 112, w = 14 + r() * 26;
    c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + w / 2, y - 5, x + w, y); c.stroke();
  }
  ell(c, 88, 252, 46, 5, "rgba(255,223,107,.35)"); ell(c, 88, 274, 32, 4, "rgba(255,223,107,.28)"); ell(c, 88, 296, 22, 3.4, "rgba(255,223,107,.22)");
  // distant hills + tiny boats
  tri(c, 0, 226, 90, 178, 190, 226, "#6a8caf"); tri(c, 430, 226, 520, 186, 600, 226, "#5d84a8");
  for (const [x, y, col] of [[176, 216, "#e63950"], [452, 210, "#2a9d8f"]]) {
    tri(c, x, y - 26, x, y, x + 20, y, "#ffffff"); tri(c, x - 3, y - 20, x - 3, y, x - 17, y, "#ffe8c9");
    c.fillStyle = col; c.beginPath(); c.moveTo(x - 22, y + 2); c.lineTo(x + 24, y + 2);
    c.lineTo(x + 16, y + 12); c.lineTo(x - 14, y + 12); c.closePath(); c.fill();
  }
  // lighthouse (difference 3: lamp lit vs dark)
  const lx = 516;
  tri(c, lx - 26, 224, lx + 26, 224, lx + 40, 252, "#8d99ae"); tri(c, lx - 26, 224, lx - 44, 252, lx + 40, 252, "#7c8aa0");
  for (let i = 0; i < 4; i++) {
    const y = 118 + i * 27, wTop = 17 + i * 2.4, wBot = 19.4 + i * 2.4;
    c.fillStyle = i % 2 ? "#fdfdfd" : "#e63950";
    c.beginPath(); c.moveTo(lx - wTop, y); c.lineTo(lx + wTop, y);
    c.lineTo(lx + wBot, y + 27); c.lineTo(lx - wBot, y + 27); c.closePath(); c.fill();
  }
  rect(c, lx - 7, 196, 14, 24, "#5e3c1e"); circ(c, lx, 206, 2.4, "#ffd166");
  rect(c, lx - 20, 106, 40, 12, "#26324a");
  if (!alt) { const lg = c.createRadialGradient(lx, 96, 2, lx, 96, 56);
    lg.addColorStop(0, "rgba(255,240,170,.95)"); lg.addColorStop(1, "rgba(255,240,170,0)");
    c.fillStyle = lg; c.beginPath(); c.arc(lx, 96, 56, 0, 7); c.fill(); }
  rr(c, lx - 13, 82, 26, 26, 4); c.fillStyle = alt ? "#54657c" : "#ffe27a"; c.fill();
  c.strokeStyle = "#26324a"; c.lineWidth = 3; c.stroke();
  tri(c, lx - 19, 82, lx, 62, lx + 19, 82, "#26324a");

  // main fishing boat (difference 2: sail stripe colour)
  const bx = 300;
  line(c, bx, 66, bx, 238, "#5e3c1e", 6);
  c.fillStyle = "#fff7e8"; c.beginPath(); c.moveTo(bx + 6, 74);
  c.quadraticCurveTo(bx + 74, 140, bx + 8, 226); c.closePath(); c.fill();
  c.strokeStyle = "rgba(120,90,60,.4)"; c.lineWidth = 2; c.stroke();
  c.save(); c.beginPath(); c.moveTo(bx + 6, 74);
  c.quadraticCurveTo(bx + 74, 140, bx + 8, 226); c.closePath(); c.clip();
  rect(c, bx, 112, 90, 17, alt ? "#2a9d8f" : "#e63950");
  rect(c, bx, 168, 90, 13, alt ? "#e63950" : "#2a9d8f"); c.restore();
  c.fillStyle = "#ffe8c9"; c.beginPath(); c.moveTo(bx - 6, 92);
  c.quadraticCurveTo(bx - 58, 150, bx - 8, 226); c.closePath(); c.fill(); c.stroke();
  c.fillStyle = "#ffd166"; c.beginPath(); c.moveTo(bx, 66); c.lineTo(bx + 30, 74); c.lineTo(bx, 84); c.closePath(); c.fill();
  // hull
  c.fillStyle = "#b3542e"; c.beginPath(); c.moveTo(bx - 96, 238); c.lineTo(bx + 104, 238);
  c.quadraticCurveTo(bx + 84, 278, bx + 40, 284); c.lineTo(bx - 52, 284);
  c.quadraticCurveTo(bx - 84, 272, bx - 96, 238); c.closePath(); c.fill();
  rect(c, bx - 96, 238, 200, 10, "#7c4f2a");
  text(c, "SS NIBBLE", bx + 16, 264, 16, "#fff3d6");
  for (const px of [-64, -34, 62]) { circ(c, bx + px, 262, 8, "#26324a"); circ(c, bx + px, 262, 5, "#bfe8f5"); }
  person(c, bx - 52, 222, 0.85, "#e63950", "#f2c29b", "#33241c");
  // gull on the bow (difference 4: present / gone)
  if (!alt) { ell(c, 176, 216, 17, 10, "#ffffff"); circ(c, 190, 206, 8, "#ffffff");
    tri(c, 197, 205, 210, 208, 197, 211, "#ffb84d"); circ(c, 192, 204, 1.8, "#26324a");
    c.strokeStyle = "#c9d6e3"; c.lineWidth = 3;
    c.beginPath(); c.moveTo(162, 212); c.quadraticCurveTo(176, 204, 188, 212); c.stroke();
    line(c, 172, 225, 172, 234, "#ffb84d", 3); line(c, 181, 225, 181, 234, "#ffb84d", 3); }
  // buoy (difference 5: colour)
  ell(c, 424, 278, 30, 7, "rgba(255,255,255,.4)");
  tri(c, 424, 238, 406, 274, 442, 274, alt ? "#2a9d8f" : "#e63950");
  rect(c, 415, 256, 18, 9, "#ffffff"); circ(c, 424, 236, 6, "#ffd166");
  // dock foreground
  c.fillStyle = "#8a5a33"; c.fillRect(0, 322, W, 38);
  c.strokeStyle = "rgba(60,35,15,.5)"; c.lineWidth = 2;
  for (let i = 0; i < 10; i++) line(c, i * 64, 322, i * 64, H, "rgba(60,35,15,.5)", 2);
  line(c, 0, 322, W, 322, "#5e3c1e", 4);
  for (const px of [40, 250, 560]) rect(c, px, 300, 12, 34, "#6b4423");
  // fish crates (difference 6: fish vs crab on top)
  crate(c, 88, 296, 80, 42); crate(c, 196, 306, 62, 34);
  if (alt) { ell(c, 128, 292, 20, 13, "#e63950");
    circ(c, 120, 278, 4, "#ffffff"); circ(c, 136, 278, 4, "#ffffff");
    circ(c, 120, 278, 2, "#26324a"); circ(c, 136, 278, 2, "#26324a");
    circ(c, 102, 284, 9, "#e63950"); circ(c, 154, 284, 9, "#e63950");
    for (const s of [-1, 1]) for (let i = 0; i < 3; i++)
      line(c, 128 + s * 18, 296 + i * 4, 128 + s * 32, 302 + i * 5, "#c92a3d", 3.4); }
  else { ell(c, 122, 292, 24, 12, "#8ecae6"); tri(c, 144, 292, 162, 280, 162, 304, "#5aa7c7");
    circ(c, 108, 288, 3, "#26324a");
    c.strokeStyle = "#5aa7c7"; c.lineWidth = 2.6;
    c.beginPath(); c.arc(122, 292, 12, -0.9, 0.9); c.stroke(); }
  jar(c, 300, 338, 26, 36, "#ffd166"); jar(c, 336, 338, 22, 30, "#ff8fab");
  plant(c, 392, 342, 0.9, "#2a9d8f");
  cat(c, 486, 316, 0.95, alt ? "#f4a259" : "#4a4e69", !alt);   // difference 7
}

// ---------- Level 3: garden tea party ----------
function flower(c, x, y, s, petal, centre = "#ffd166") {
  line(c, x, y, x, y + 26 * s, "#3e9e5f", 3.4 * s);
  ell(c, x - 8 * s, y + 16 * s, 8 * s, 4 * s, "#57b877");
  for (let p = 0; p < 6; p++) {
    const a = p * Math.PI / 3;
    ell(c, x + Math.cos(a) * 9 * s, y + Math.sin(a) * 9 * s, 7 * s, 5 * s, petal);
  }
  circ(c, x, y, 5.5 * s, centre);
}
function butterfly(c, x, y, s, col) {
  ell(c, x - 13 * s, y - 6 * s, 14 * s, 9 * s, col); ell(c, x + 13 * s, y - 6 * s, 14 * s, 9 * s, col);
  ell(c, x - 10 * s, y + 8 * s, 10 * s, 7 * s, col); ell(c, x + 10 * s, y + 8 * s, 10 * s, 7 * s, col);
  circ(c, x - 14 * s, y - 7 * s, 3.4 * s, "#ffffff"); circ(c, x + 14 * s, y - 7 * s, 3.4 * s, "#ffffff");
  ell(c, x, y, 4 * s, 13 * s, "#33241c"); circ(c, x, y - 14 * s, 4.6 * s, "#33241c");
  c.strokeStyle = "#33241c"; c.lineWidth = 2 * s;
  c.beginPath(); c.moveTo(x, y - 17 * s); c.quadraticCurveTo(x - 10 * s, y - 28 * s, x - 15 * s, y - 26 * s); c.stroke();
  c.beginPath(); c.moveTo(x, y - 17 * s); c.quadraticCurveTo(x + 10 * s, y - 28 * s, x + 15 * s, y - 26 * s); c.stroke();
}
function drawGarden(c, alt) {
  c.fillStyle = grad(c, 0, 250, [[0, "#8ed0f2"], [0.7, "#cdeffd"], [1, "#eafbe7"]]);
  c.fillRect(0, 0, W, 252);
  circ(c, 548, 46, 26, "#ffdf6b");
  for (const [x, y, s] of [[190, 44, 0.9], [420, 60, 0.75], [70, 150, 0.6]]) {
    ell(c, x, y, 40 * s, 14 * s, "rgba(255,255,255,.95)");
    ell(c, x + 26 * s, y + 5 * s, 28 * s, 11 * s, "rgba(255,255,255,.95)");
  }
  gull(c, 250, 96, 0.7, "#5d84a8"); gull(c, 470, 120, 0.6, "#5d84a8");
  // rolling hedge + lawn
  ell(c, 90, 252, 170, 42, "#57b877"); ell(c, 330, 258, 200, 46, "#4cab6b"); ell(c, 540, 252, 150, 42, "#57b877");
  c.fillStyle = grad(c, 252, H, [[0, "#6fce7e"], [1, "#3e9e5f"]]); c.fillRect(0, 252, W, H - 252);
  const r = rng(17);
  for (let i = 0; i < 70; i++) {
    const x = r() * W, y = 262 + r() * 92;
    line(c, x, y, x - 2, y - 7, "rgba(30,110,60,.6)", 2);
    line(c, x + 3, y, x + 5, y - 6, "rgba(30,110,60,.5)", 2);
  }
  // picket fence
  for (let x = 6; x < W; x += 34) {
    if (x > 150 && x < 450) continue;
    c.fillStyle = "#fff7e8"; c.beginPath();
    c.moveTo(x, 236); c.lineTo(x + 7, 224); c.lineTo(x + 14, 236);
    c.lineTo(x + 14, 272); c.lineTo(x, 272); c.closePath(); c.fill();
  }
  rect(c, 0, 246, 160, 7, "#f2e3c9"); rect(c, 448, 246, 152, 7, "#f2e3c9");

  // apple tree (difference 1: red apples vs golden pears)
  line(c, 104, 268, 100, 168, "#7c4f2a", 20); line(c, 102, 200, 66, 150, "#7c4f2a", 11);
  line(c, 102, 190, 146, 142, "#7c4f2a", 11);
  for (const [x, y, rad, col] of [[104, 96, 62, "#3e9e5f"], [58, 128, 42, "#4cab6b"], [152, 126, 44, "#57b877"], [104, 140, 46, "#45a866"]])
    circ(c, x, y, rad, col);
  const fruitPts = [[72, 82], [118, 66], [146, 108], [88, 126], [128, 142], [52, 138], [104, 102]];
  for (const [x, y] of fruitPts) {
    if (alt) { ell(c, x, y + 3, 8, 11, "#ffd166"); ell(c, x, y - 6, 5.5, 6, "#ffd166"); }
    else circ(c, x, y, 8.5, "#e63950");
    line(c, x, y - 8, x + 3, y - 14, "#5e3c1e", 2.4); ell(c, x + 8, y - 13, 6, 3.4, "#2f7d4f");
  }
  // swing from a branch
  line(c, 146, 142, 150, 196, "#8a5a33", 3); line(c, 186, 152, 182, 196, "#8a5a33", 3);
  rect(c, 142, 196, 48, 8, "#a9743f");

  // butterfly (difference 2: colour)
  butterfly(c, 300, 74, 1.05, alt ? "#ff8fab" : "#7b5ea7");
  butterfly(c, 392, 128, 0.7, "#ffb84d");

  // birdhouse (difference 3: roof colour)
  line(c, 500, 268, 500, 150, "#7c4f2a", 9);
  rr(c, 472, 108, 56, 52, 6); c.fillStyle = "#ffd9a8"; c.fill();
  c.strokeStyle = "rgba(120,80,40,.5)"; c.lineWidth = 2; c.stroke();
  tri(c, 464, 112, 500, 80, 536, 112, alt ? "#2a9d8f" : "#e63950");
  circ(c, 500, 130, 11, "#5e3c1e"); line(c, 488, 150, 512, 150, "#7c4f2a", 5);
  ell(c, 500, 146, 10, 8, "#8ecae6"); circ(c, 508, 138, 6.5, "#8ecae6");
  tri(c, 514, 137, 524, 140, 514, 143, "#ffb84d"); circ(c, 510, 136, 1.8, "#26324a");

  // bunting between tree and birdhouse
  c.strokeStyle = "rgba(90,60,30,.7)"; c.lineWidth = 2.4;
  c.beginPath(); c.moveTo(150, 118); c.quadraticCurveTo(325, 176, 472, 116); c.stroke();
  const bunt = ["#e63950", "#ffb84d", "#2a9d8f", "#ff8fab", "#7b5ea7", "#ffd166"];
  for (let i = 0; i < 11; i++) {
    const t = (i + 0.5) / 11;
    const x = (1 - t) * (1 - t) * 150 + 2 * (1 - t) * t * 325 + t * t * 472;
    const y = (1 - t) * (1 - t) * 118 + 2 * (1 - t) * t * 176 + t * t * 116;
    tri(c, x - 11, y, x + 11, y, x, y + 24, bunt[i % bunt.length]);
  }

  // picnic blanket + table things
  c.fillStyle = "#fdfdfd"; c.beginPath();
  c.moveTo(168, 322); c.lineTo(452, 322); c.lineTo(486, 356); c.lineTo(140, 356); c.closePath(); c.fill();
  c.save(); c.clip();
  for (let i = 0; i < 9; i++) rect(c, 140 + i * 40, 318, 20, 42, "rgba(230,57,80,.75)");
  for (let i = 0; i < 2; i++) rect(c, 136, 330 + i * 16, 356, 8, "rgba(230,57,80,.55)");
  c.restore();
  // teapot (difference 4: colour)
  ell(c, 214, 246, 30, 22, alt ? "#2a9d8f" : "#e63950");
  ell(c, 214, 228, 16, 7, alt ? "#21867a" : "#c92a3d"); circ(c, 214, 220, 5.5, "#ffd166");
  tri(c, 188, 240, 166, 226, 190, 254, alt ? "#2a9d8f" : "#e63950");
  c.strokeStyle = alt ? "#21867a" : "#c92a3d"; c.lineWidth = 6;
  c.beginPath(); c.arc(246, 244, 13, -1.2, 1.2); c.stroke();
  ell(c, 204, 238, 9, 5, "rgba(255,255,255,.45)");
  c.strokeStyle = "rgba(120,140,160,.7)"; c.lineWidth = 2.6;
  c.beginPath(); c.moveTo(172, 220); c.quadraticCurveTo(164, 208, 172, 198); c.stroke();
  // cups + sandwiches
  for (const cx of [268, 308]) {
    rr(c, cx - 13, 252, 26, 17, 5); c.fillStyle = "#ffffff"; c.fill();
    c.strokeStyle = "#c9d6e3"; c.lineWidth = 2; c.stroke();
    ell(c, cx, 254, 11, 3.6, "#c98a5e");
  }
  ell(c, 300, 292, 34, 9, "#ffffff");
  tri(c, 278, 290, 300, 272, 302, 292, "#ffe8c9"); tri(c, 302, 292, 322, 274, 324, 292, "#ffe8c9");
  line(c, 280, 288, 300, 288, "#57b877", 4); line(c, 304, 288, 322, 288, "#ff8fab", 4);
  // cake (difference 5: cherries vs strawberries on top)
  ell(c, 392, 296, 44, 10, "#ffffff");
  rr(c, 358, 258, 68, 34, 7); c.fillStyle = "#ff8fab"; c.fill();
  rr(c, 358, 258, 68, 13, 7); c.fillStyle = "#fff3f6"; c.fill();
  for (let i = 0; i < 5; i++) circ(c, 366 + i * 13, 272, 6, "#fff3f6");
  for (const cx of [372, 392, 412]) {
    if (alt) { tri(c, cx - 8, 244, cx + 8, 244, cx, 262, "#e63950");
      ell(c, cx, 242, 8, 4.5, "#3e9e5f"); circ(c, cx - 3, 252, 1.6, "#ffe8c9"); circ(c, cx + 3, 255, 1.6, "#ffe8c9"); }
    else { circ(c, cx, 250, 8, "#c9184a"); circ(c, cx - 2.6, 247, 2.4, "#ffb3c6");
      c.strokeStyle = "#3e7d4f"; c.lineWidth = 2.2;
      c.beginPath(); c.moveTo(cx, 243); c.quadraticCurveTo(cx + 5, 236, cx + 10, 237); c.stroke(); }
  }
  person(c, 452, 286, 0.95, "#7b5ea7", "#c98a5e", "#1d1836");
  cat(c, 176, 318, 0.8, "#fdfdfd", false);

  // watering can (difference 6: colour)
  rr(c, 62, 296, 46, 34, 8); c.fillStyle = alt ? "#e63950" : "#2a9d8f"; c.fill();
  tri(c, 64, 306, 38, 288, 66, 322, alt ? "#c92a3d" : "#21867a");
  circ(c, 38, 287, 7, alt ? "#c92a3d" : "#21867a");
  c.strokeStyle = alt ? "#c92a3d" : "#21867a"; c.lineWidth = 6;
  c.beginPath(); c.arc(112, 312, 13, -1.3, 1.3); c.stroke();
  rect(c, 76, 288, 18, 9, alt ? "#c92a3d" : "#21867a");
  for (let i = 0; i < 5; i++) circ(c, 26 + i * 7, 300 + (i % 2) * 9, 2.4, "#8ecae6");

  // flowers + sunflower (difference 7: sunflower vs rose bush)
  flower(c, 128, 316, 0.9, "#ff8fab"); flower(c, 500, 262, 0.8, "#c77dff");
  flower(c, 548, 300, 0.85, "#ffb84d"); flower(c, 36, 262, 0.8, "#ffffff");
  if (alt) {
    circ(c, 512, 312, 30, "#3e9e5f"); circ(c, 488, 326, 22, "#4cab6b"); circ(c, 536, 326, 22, "#45a866");
    for (const [x, y] of [[496, 300], [524, 308], [508, 326], [534, 330], [486, 322]]) {
      circ(c, x, y, 8, "#e63950"); circ(c, x, y, 4, "#ff8fab"); }
  } else {
    line(c, 512, 344, 512, 306, "#3e9e5f", 6);
    ell(c, 496, 330, 13, 6, "#57b877"); ell(c, 528, 322, 13, 6, "#4cab6b");
    for (let p = 0; p < 12; p++) {
      const a = p * Math.PI / 6;
      ell(c, 512 + Math.cos(a) * 21, 292 + Math.sin(a) * 21, 11, 6, "#ffb703");
    }
    circ(c, 512, 292, 16, "#7c4f2a");
    for (const [dx, dy] of [[-6, -4], [5, -7], [0, 4], [-8, 6], [8, 5]]) circ(c, 512 + dx, 292 + dy, 2.2, "#5e3c1e");
  }
  plant(c, 566, 348, 0.85, "#e63950");
}
