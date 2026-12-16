// Lantern Lane — spot-the-difference game logic.
// Click a difference in either picture; markers ring it in both.
import { LEVELS, W, H } from "./scenes.js";
import { sfx } from "./audio.js";

const $ = (id) => document.getElementById(id);
const cvA = $("cvA"), cvB = $("cvB");
const state = {
  level: 0, found: new Set(), score: 0, mistakes: 0, hints: 0,
  seconds: 0, playing: true, hintIdx: -1, hintUntil: 0, pop: new Map(),
};

// Screenshot staging: ?shot=1|2|3 pins a mid-game state (some found, some left).
const shot = new URLSearchParams(location.search).get("shot");

function fmt(s) { return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`; }

function drawPanel(cv, alt) {
  const c = cv.getContext("2d");
  c.clearRect(0, 0, W, H);
  LEVELS[state.level].draw(c, alt);
  const now = performance.now();
  // hint pulse
  if (state.hintIdx >= 0 && now < state.hintUntil) {
    const d = LEVELS[state.level].diffs[state.hintIdx];
    const p = 1 + 0.16 * Math.sin(now / 130);
    c.strokeStyle = "#00e5ff"; c.lineWidth = 4; c.setLineDash([9, 7]);
    c.beginPath(); c.arc(d.x, d.y, (d.r + 8) * p, 0, 7); c.stroke(); c.setLineDash([]);
  }
  // found markers: gold ring + white halo + check badge, on BOTH pictures
  for (const i of state.found) {
    const d = LEVELS[state.level].diffs[i];
    const t = Math.min(1, (now - (state.pop.get(i) || 0)) / 260);
    const scale = shot ? 1 : 1 + 0.55 * (1 - t) * (1 - t);
    const rad = (d.r + 4) * scale;
    c.strokeStyle = "rgba(255,255,255,.95)"; c.lineWidth = 7;
    c.beginPath(); c.arc(d.x, d.y, rad, 0, 7); c.stroke();
    c.strokeStyle = "#ffb703"; c.lineWidth = 4;
    c.beginPath(); c.arc(d.x, d.y, rad, 0, 7); c.stroke();
    const bx = d.x + rad * 0.72, by = d.y - rad * 0.72;
    c.fillStyle = "#2ec4b6"; c.beginPath(); c.arc(bx, by, 11, 0, 7); c.fill();
    c.strokeStyle = "#ffffff"; c.lineWidth = 2.6; c.stroke();
    c.strokeStyle = "#ffffff"; c.lineWidth = 3; c.lineCap = "round"; c.lineJoin = "round";
    c.beginPath(); c.moveTo(bx - 5, by); c.lineTo(bx - 1.5, by + 4); c.lineTo(bx + 5.5, by - 4.5); c.stroke();
  }
}
function render() { drawPanel(cvA, false); drawPanel(cvB, true); }

function refreshHud() {
  const total = LEVELS[state.level].diffs.length;
  $("left").textContent = total - state.found.size;
  $("score").textContent = state.score;
  $("time").textContent = fmt(state.seconds);
  $("levelTitle").textContent = LEVELS[state.level].name;
  $("dots").innerHTML = LEVELS[state.level].diffs
    .map((_, i) => `<div class="dot${state.found.has(i) ? " on" : ""}">${state.found.has(i) ? "✓" : i + 1}</div>`)
    .join("");
}
function say(msg, bad = false) {
  const el = $("message"); el.textContent = msg; el.className = bad ? "bad" : "";
}

function startLevel(idx, keepScore = true) {
  state.level = ((idx % LEVELS.length) + LEVELS.length) % LEVELS.length;
  state.found = new Set(); state.pop = new Map();
  state.mistakes = 0; state.hints = 0; state.seconds = 0;
  state.playing = true; state.hintIdx = -1;
  if (!keepScore) state.score = 0;
  $("overlay").classList.remove("show");
  say(`Find all ${LEVELS[state.level].diffs.length} differences between the two pictures.`);
  refreshHud(); render();
}

function levelComplete() {
  state.playing = false;
  const bonus = Math.max(0, 300 - state.seconds * 2 - state.mistakes * 25 - state.hints * 40);
  state.score += bonus;
  const stars = state.mistakes + state.hints === 0 ? 3 : state.mistakes + state.hints <= 3 ? 2 : 1;
  sfx.win();
  const last = state.level === LEVELS.length - 1;
  $("ovStars").textContent = "★".repeat(stars) + "☆".repeat(3 - stars);
  $("ovTitle").textContent = last ? "🏮 You lit every lantern!" : "Level complete!";
  $("ovText").innerHTML =
    `All ${LEVELS[state.level].diffs.length} differences found in <b>${fmt(state.seconds)}</b> ` +
    `with ${state.mistakes} wrong click${state.mistakes === 1 ? "" : "s"} and ${state.hints} hint${state.hints === 1 ? "" : "s"}.<br>` +
    `Time bonus <b>+${bonus}</b> · Score <b>${state.score}</b>` +
    (last ? "<br>You finished all three scenes — play again to beat your score!" : "");
  $("ovBtn").textContent = last ? "Play again ↻" : "Next level →";
  refreshHud(); render();
  setTimeout(() => $("overlay").classList.add("show"), shot ? 0 : 650);
}

function clickAt(cv, ev) {
  if (!state.playing) return;
  const rect = cv.getBoundingClientRect();
  const x = (ev.clientX - rect.left) / rect.width * W;
  const y = (ev.clientY - rect.top) / rect.height * H;
  const diffs = LEVELS[state.level].diffs;
  let best = -1, bestDist = 1e9;
  diffs.forEach((d, i) => {
    if (state.found.has(i)) return;
    const dist = Math.hypot(x - d.x, y - d.y);
    if (dist < d.r + 12 && dist < bestDist) { best = i; bestDist = dist; }
  });
  if (best >= 0) {
    state.found.add(best); state.pop.set(best, performance.now());
    state.score += 100; state.hintIdx = -1;
    sfx.found();
    const left = diffs.length - state.found.size;
    say(left ? `✓ Found ${diffs[best].label}! ${left} to go.` : `✓ Found ${diffs[best].label}! That was the last one!`);
    refreshHud(); render();
    if (left === 0) levelComplete();
  } else {
    state.mistakes++; state.score = Math.max(0, state.score - 15);
    sfx.wrong();
    say("✗ Not a difference — −15 points. Look closer!", true);
    cv.classList.remove("shake"); void cv.offsetWidth; cv.classList.add("shake");
    // red X where the player clicked
    const c = cv.getContext("2d");
    c.strokeStyle = "#ff5964"; c.lineWidth = 5; c.lineCap = "round";
    c.beginPath();
    c.moveTo(x - 11, y - 11); c.lineTo(x + 11, y + 11);
    c.moveTo(x + 11, y - 11); c.lineTo(x - 11, y + 11); c.stroke();
    refreshHud();
    setTimeout(render, 420);
  }
}
cvA.addEventListener("click", (e) => clickAt(cvA, e));
cvB.addEventListener("click", (e) => clickAt(cvB, e));

function hint() {
  if (!state.playing) return;
  const open = LEVELS[state.level].diffs.map((_, i) => i).filter((i) => !state.found.has(i));
  if (!open.length) return;
  state.hintIdx = open[0]; state.hintUntil = performance.now() + 2600;
  state.hints++; state.score = Math.max(0, state.score - 30);
  sfx.hint();
  say(`💡 Hint: look at ${LEVELS[state.level].diffs[state.hintIdx].label} (−30).`);
  refreshHud();
}
$("hintBtn").addEventListener("click", hint);
$("restartBtn").addEventListener("click", () => { sfx.click(); startLevel(state.level); });
$("ovBtn").addEventListener("click", () => {
  sfx.click();
  if (state.level === LEVELS.length - 1) startLevel(0, false);
  else startLevel(state.level + 1);
});
addEventListener("keydown", (e) => {
  const k = e.key.toLowerCase();
  if (k === "h") hint();
  else if (k === "r") startLevel(state.level);
  else if (k === "n") startLevel(state.level + 1);
  else if (k >= "1" && k <= "3") startLevel(Number(k) - 1);
});

// clock + marker/hint animation
setInterval(() => { if (state.playing && !shot) { state.seconds++; $("time").textContent = fmt(state.seconds); } }, 1000);
(function loop() {
  if (state.hintIdx >= 0 && performance.now() < state.hintUntil) render();
  requestAnimationFrame(loop);
})();

// ---- boot (with deterministic screenshot states) ----
if (shot) {
  const stage = { "1": [0, [1, 2, 5], 300, 47], "2": [1, [0, 2, 4], 300, 63],
                  "3": [2, [1, 3, 4, 6], 400, 82], "4": [0, [0, 3, 4, 6], 400, 95] }[shot]
             || [0, [1, 2, 5], 300, 47];
  startLevel(stage[0]);
  stage[1].forEach((i) => state.found.add(i));
  state.score = stage[2]; state.seconds = stage[3];
  const left = LEVELS[state.level].diffs.length - state.found.size;
  say(`✓ Nice spotting! ${left} differences still hiding…`);
  refreshHud(); render();
} else {
  startLevel(0, false);
}
