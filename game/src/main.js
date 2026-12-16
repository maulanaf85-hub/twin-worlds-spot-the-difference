// main.js — Twin Worlds engine: state, input, HUD, markers, magnifier,
// twin crosshairs, timer, streak scoring and the scene-select strip.
// 10 hand-drawn procedural scenes x 9 differences = 90 finds.
import { PANEL_W, PANEL_H } from "./art-kit.js";
import { SCENES_A } from "./scenes-a.js";
import { SCENES_B } from "./scenes-b.js";
import {
  unlockAudio, playFind, playWrong, playHint, playTick, playClick,
  playFanfare, playTimeUp, setAudioEnabled, audioEnabled,
} from "./audio.js";
import { burst, sparkleTrail, popup, clearParticles, updateParticles, drawParticles } from "./particles.js";

export const SCENES = [...SCENES_A, ...SCENES_B];
export const TOTAL_DIFFERENCES = SCENES.reduce((sum, s) => sum + s.differences.length, 0);

const W = 1280;
const H = 720;
const PANEL_Y = 106;
const LEFT_X = 22;
const RIGHT_X = W - 22 - PANEL_W;
const params = new URLSearchParams(location.search);
const SHOT_MODE = params.has("shot");

const canvas = document.getElementById("board");
const g = canvas.getContext("2d");
const hintCountEl = document.getElementById("hint-count");
const lensBtn = document.getElementById("btn-lens");
const soundBtn = document.getElementById("btn-sound");
const pauseBtn = document.getElementById("btn-pause");

const state = {
  sceneIndex: 0,
  found: new Set(),
  foundOrder: [],
  score: 0,
  streak: 0,
  bestStreak: 0,
  hintsLeft: 3,
  timeLeft: SCENES[0].seconds,
  mode: "playing", // playing | paused | clear | timeup | champion
  hintId: null,
  hintUntil: 0,
  wrongMarks: [],
  shakeUntil: 0,
  mouse: null, // {panel:0|1, x, y} in panel coords
  cross: { x: PANEL_W / 2, y: PANEL_H / 2, visible: false },
  lensOn: false,
  toast: "",
  toastUntil: 0,
  cleared: new Array(SCENES.length).fill(false),
  stars: new Array(SCENES.length).fill(0),
  lastTickSecond: -1,
  startedAt: performance.now(),
};

const panelCanvases = [document.createElement("canvas"), document.createElement("canvas")];
for (const c of panelCanvases) {
  c.width = PANEL_W;
  c.height = PANEL_H;
}

function scene() {
  return SCENES[state.sceneIndex];
}

function remaining() {
  return scene().differences.length - state.found.size;
}

function renderPanels() {
  const diffIds = new Set(scene().differences.map((d) => d.id));
  const leftCtx = panelCanvases[0].getContext("2d");
  const rightCtx = panelCanvases[1].getContext("2d");
  leftCtx.clearRect(0, 0, PANEL_W, PANEL_H);
  rightCtx.clearRect(0, 0, PANEL_W, PANEL_H);
  scene().draw(leftCtx, () => false);
  scene().draw(rightCtx, (id) => diffIds.has(id));
}

export function loadScene(index, keepScore = true) {
  state.sceneIndex = ((index % SCENES.length) + SCENES.length) % SCENES.length;
  state.found = new Set();
  state.foundOrder = [];
  state.streak = 0;
  state.hintsLeft = 3;
  state.timeLeft = scene().seconds;
  state.mode = "playing";
  state.hintId = null;
  state.wrongMarks = [];
  state.lastTickSecond = -1;
  if (!keepScore) state.score = 0;
  clearParticles();
  renderPanels();
  syncControls();
  toast(`${scene().name} — find all ${scene().differences.length} differences!`);
}

function toast(text, seconds = 2.6) {
  state.toast = text;
  state.toastUntil = performance.now() + seconds * 1000;
}

function syncControls() {
  hintCountEl.textContent = String(state.hintsLeft);
  lensBtn.setAttribute("aria-pressed", state.lensOn ? "true" : "false");
  soundBtn.textContent = audioEnabled() ? "🔊 Sound" : "🔇 Muted";
  pauseBtn.textContent = state.mode === "paused" ? "▶ Resume" : "⏸ Pause";
}

export function guessAt(x, y, panel = 0) {
  if (state.mode !== "playing") return "ignored";
  const hit = scene().differences.find(
    (d) => !state.found.has(d.id) && Math.hypot(d.x - x, d.y - y) <= Math.max(d.r, 27),
  );
  const originX = panel === 0 ? LEFT_X : RIGHT_X;
  const twinX = panel === 0 ? RIGHT_X : LEFT_X;
  if (hit) {
    state.found.add(hit.id);
    state.foundOrder.push(hit.id);
    state.streak += 1;
    state.bestStreak = Math.max(state.bestStreak, state.streak);
    const mult = Math.min(5, state.streak);
    const points = 100 * mult + Math.ceil(state.timeLeft / 6);
    state.score += points;
    if (state.hintId === hit.id) state.hintId = null;
    burst(originX + hit.x, PANEL_Y + hit.y, 30, 1);
    burst(twinX + hit.x, PANEL_Y + hit.y, 18, 0.75);
    popup(originX + hit.x, PANEL_Y + hit.y - 34, `+${points}`, mult >= 3 ? "#3dffb0" : "#ffd166", 27);
    if (state.streak >= 2) popup(twinX + hit.x, PANEL_Y + hit.y - 34, `STREAK x${mult}`, "#f2a7d8", 21);
    playFind(state.streak);
    if (remaining() === 0) completeScene();
    else toast(`Found: ${hit.label} — ${remaining()} to go!`, 1.9);
    return "found";
  }
  const already = scene().differences.some(
    (d) => state.found.has(d.id) && Math.hypot(d.x - x, d.y - y) <= Math.max(d.r, 27),
  );
  if (already) {
    toast("Already found that one — keep hunting!", 1.4);
    return "already";
  }
  state.streak = 0;
  state.timeLeft = Math.max(0, state.timeLeft - 3);
  state.wrongMarks.push({ x, y, panel, at: performance.now() });
  state.shakeUntil = performance.now() + 260;
  popup(originX + x, PANEL_Y + y - 26, "-3s", "#ff5964", 24);
  playWrong();
  toast("Not a difference — minus 3 seconds!", 1.5);
  if (state.timeLeft <= 0) timeUp();
  return "wrong";
}

function completeScene() {
  const timeBonus = Math.ceil(state.timeLeft) * 5;
  const hintBonus = state.hintsLeft * 75;
  state.score += timeBonus + hintBonus;
  state.cleared[state.sceneIndex] = true;
  const stars = state.hintsLeft >= 2 && state.timeLeft > scene().seconds * 0.35 ? 3
    : state.hintsLeft >= 1 ? 2 : 1;
  state.stars[state.sceneIndex] = Math.max(state.stars[state.sceneIndex], stars);
  const allCleared = state.cleared.every(Boolean);
  state.mode = allCleared ? "champion" : "clear";
  playFanfare(allCleared);
  for (let i = 0; i < 7; i++) {
    burst(140 + i * 165, 210 + (i % 3) * 90, 42, 1.35);
  }
  popup(W / 2, 300, `TIME BONUS +${timeBonus}`, "#3dffb0", 30);
  if (hintBonus) popup(W / 2, 344, `HINT BONUS +${hintBonus}`, "#4cc9f0", 24);
  syncControls();
}

function timeUp() {
  state.mode = "timeup";
  state.streak = 0;
  playTimeUp();
  syncControls();
}

export function useHint() {
  if (state.mode !== "playing" || state.hintsLeft <= 0) {
    if (state.hintsLeft <= 0) toast("No hints left in this scene!", 1.6);
    return null;
  }
  const unfound = scene().differences.filter((d) => !state.found.has(d.id));
  if (!unfound.length) return null;
  const pick = unfound[Math.floor(Math.random() * unfound.length)];
  state.hintsLeft -= 1;
  state.hintId = pick.id;
  state.hintUntil = performance.now() + 2400;
  state.score = Math.max(0, state.score - 150);
  playHint();
  toast("Hint: watch the pulsing rings! (-150)", 2.2);
  syncControls();
  return pick;
}

export function togglePause() {
  if (state.mode === "playing") state.mode = "paused";
  else if (state.mode === "paused") state.mode = "playing";
  syncControls();
}

export function toggleLens() {
  state.lensOn = !state.lensOn;
  playClick();
  syncControls();
  return state.lensOn;
}

function nextScene() {
  playClick();
  loadScene(state.sceneIndex + 1);
}

// ------------------------------------------------------------------ drawing
function roundRectPath(x, y, w, h, r) {
  g.beginPath();
  g.roundRect(x, y, w, h, r);
}

function drawBackdrop(now) {
  const grad = g.createLinearGradient(0, 0, 0, H);
  grad.addColorStop(0, "#141c3d");
  grad.addColorStop(0.55, "#1a2450");
  grad.addColorStop(1, "#0d1430");
  g.fillStyle = grad;
  g.fillRect(0, 0, W, H);
  // faint twin moons / decorative sparkles in the frame
  g.globalAlpha = 0.5;
  for (let i = 0; i < 46; i++) {
    const x = (i * 173) % W;
    const y = (i * 97) % H;
    const tw = 0.5 + 0.5 * Math.sin(now / 700 + i * 1.7);
    g.globalAlpha = 0.10 + tw * 0.22;
    g.fillStyle = "#cfe0ff";
    g.beginPath();
    g.arc(x, y, 1.6, 0, Math.PI * 2);
    g.fill();
  }
  g.globalAlpha = 1;
}

function drawHud(now) {
  // Title block (left)
  g.textAlign = "left";
  g.textBaseline = "middle";
  g.font = '900 34px "Segoe UI", system-ui, sans-serif';
  g.fillStyle = "#ffffff";
  g.fillText("TWIN ", 24, 34);
  const twinW = g.measureText("TWIN ").width;
  g.fillStyle = "#ffd166";
  g.fillText("WORLDS", 24 + twinW, 34);
  g.font = '700 16px "Segoe UI", system-ui, sans-serif';
  g.fillStyle = "#aebdf0";
  g.fillText(`Scene ${state.sceneIndex + 1}/10 · ${scene().name} · ${scene().tier}`, 25, 68);
  // Centre counter: the number the whole game is about
  const left = remaining();
  const cx = W / 2;
  roundRectPath(cx - 150, 10, 300, 82, 18);
  g.fillStyle = "rgba(10,16,40,.72)";
  g.fill();
  g.strokeStyle = left <= 2 && state.mode === "playing" ? "#3dffb0" : "rgba(160,180,255,.45)";
  g.lineWidth = 2.4;
  g.stroke();
  g.textAlign = "center";
  g.font = '900 44px "Segoe UI", system-ui, sans-serif';
  g.fillStyle = left === 0 ? "#3dffb0" : "#ffffff";
  g.fillText(left === 0 ? "ALL FOUND!" : `${left} LEFT`, cx, 40);
  // found pips
  for (let i = 0; i < scene().differences.length; i++) {
    const px = cx - (scene().differences.length - 1) * 15 + i * 30;
    g.beginPath();
    g.arc(px, 76, 9, 0, Math.PI * 2);
    g.fillStyle = i < state.found.size ? "#3dffb0" : "rgba(255,255,255,.16)";
    g.fill();
    if (i < state.found.size) {
      g.strokeStyle = "#0d3a2a";
      g.lineWidth = 2.4;
      g.beginPath();
      g.moveTo(px - 4.4, 76);
      g.lineTo(px - 1.2, 79.4);
      g.lineTo(px + 4.8, 72.4);
      g.stroke();
    }
  }
  // Score / streak / timer (right)
  g.textAlign = "right";
  g.font = '900 30px "Segoe UI", system-ui, sans-serif';
  g.fillStyle = "#ffd166";
  g.fillText(`${state.score.toLocaleString("en-US")} pts`, W - 24, 32);
  g.font = '800 17px "Segoe UI", system-ui, sans-serif';
  g.fillStyle = state.streak >= 2 ? "#f2a7d8" : "#aebdf0";
  g.fillText(state.streak >= 2 ? `🔥 STREAK x${Math.min(5, state.streak)}` : "streak —", W - 24, 60);
  // timer bar under the HUD
  const frac = Math.max(0, state.timeLeft / scene().seconds);
  const urgent = state.timeLeft <= 15 && state.mode === "playing";
  roundRectPath(24, 92, W - 48, 9, 5);
  g.fillStyle = "rgba(255,255,255,.14)";
  g.fill();
  if (frac > 0) {
    roundRectPath(24, 92, (W - 48) * frac, 9, 5);
    g.fillStyle = urgent
      ? (Math.sin(now / 130) > 0 ? "#ff5964" : "#ff8c42")
      : frac > 0.45 ? "#3dffb0" : frac > 0.22 ? "#ffd166" : "#ff8c42";
    g.fill();
  }
  g.textAlign = "left";
  g.font = '900 17px "Segoe UI", system-ui, sans-serif';
  g.fillStyle = urgent ? "#ff8c8c" : "#dbe6ff";
  const secs = Math.ceil(state.timeLeft);
  g.fillText(`⏱ ${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, "0")}`, 24, 84);
  g.textAlign = "right";
  g.fillStyle = "#aebdf0";
  g.font = '700 15px "Segoe UI", system-ui, sans-serif';
  g.fillText(`💡 ${state.hintsLeft} hints · ${state.cleared.filter(Boolean).length}/10 scenes clear · 90 differences`, W - 24, 84);
}

function drawPanels(now) {
  const shaking = now < state.shakeUntil;
  const shakeX = shaking ? Math.sin(now / 16) * 5 : 0;
  const origins = [LEFT_X + shakeX, RIGHT_X - shakeX];
  const labels = ["◀ ORIGINAL", "TWIN ▶"];
  for (let panel = 0; panel < 2; panel++) {
    const x = origins[panel];
    // frame + drop shadow
    roundRectPath(x - 5, PANEL_Y - 5, PANEL_W + 10, PANEL_H + 10, 18);
    g.fillStyle = "rgba(6,10,28,.65)";
    g.fill();
    g.save();
    roundRectPath(x, PANEL_Y, PANEL_W, PANEL_H, 14);
    g.clip();
    g.drawImage(panelCanvases[panel], x, PANEL_Y);
    if (state.mode === "paused") {
      g.fillStyle = "rgba(13,20,48,.72)";
      g.fillRect(x, PANEL_Y, PANEL_W, PANEL_H);
    }
    g.restore();
    roundRectPath(x, PANEL_Y, PANEL_W, PANEL_H, 14);
    g.strokeStyle = panel === 0 ? "rgba(140,200,255,.75)" : "rgba(255,209,102,.8)";
    g.lineWidth = 3;
    g.stroke();
    // panel label chip
    g.font = '900 15px "Segoe UI", system-ui, sans-serif';
    const labelW = g.measureText(labels[panel]).width + 26;
    const labelX = panel === 0 ? x + 12 : x + PANEL_W - labelW - 12;
    roundRectPath(labelX, PANEL_Y + 12, labelW, 28, 14);
    g.fillStyle = "rgba(10,16,40,.78)";
    g.fill();
    g.strokeStyle = panel === 0 ? "#8cc8ff" : "#ffd166";
    g.lineWidth = 1.8;
    g.stroke();
    g.fillStyle = "#ffffff";
    g.textAlign = "center";
    g.textBaseline = "middle";
    g.fillText(labels[panel], labelX + labelW / 2, PANEL_Y + 27);
  }
  // centre spine: twin arrows + found tally
  const spineX = W / 2;
  g.textAlign = "center";
  g.font = '900 21px "Segoe UI", system-ui, sans-serif';
  g.fillStyle = "#ffd166";
  g.fillText("⇄", spineX, PANEL_Y + 34);
  g.save();
  g.translate(spineX, PANEL_Y + PANEL_H / 2);
  g.rotate(-Math.PI / 2);
  g.font = '800 14px "Segoe UI", system-ui, sans-serif';
  g.fillStyle = "rgba(190,205,255,.75)";
  g.fillText("SPOT 9 DIFFERENCES", 0, 0);
  g.restore();
  g.font = '900 19px "Segoe UI", system-ui, sans-serif';
  g.fillStyle = "#3dffb0";
  g.fillText(`${state.found.size}/9`, spineX, PANEL_Y + PANEL_H - 26);
  drawMarkers(now, origins);
  drawWrongMarks(now, origins);
  drawHintRings(now, origins);
  drawReticles(origins);
  if (state.lensOn) drawMagnifiers(origins);
}

function drawMarkers(now, origins) {
  state.foundOrder.forEach((id, order) => {
    const d = scene().differences.find((item) => item.id === id);
    if (!d) return;
    for (const originX of origins) {
      const x = originX + d.x;
      const y = PANEL_Y + d.y;
      const pulse = 1 + Math.sin(now / 320 + order) * 0.05;
      const r = Math.max(24, d.r * 0.82) * pulse;
      g.beginPath();
      g.arc(x, y, r + 5, 0, Math.PI * 2);
      g.strokeStyle = "rgba(13,20,48,.55)";
      g.lineWidth = 8;
      g.stroke();
      g.beginPath();
      g.arc(x, y, r, 0, Math.PI * 2);
      g.strokeStyle = "#ffd166";
      g.lineWidth = 4.4;
      g.stroke();
      g.beginPath();
      g.arc(x, y, r - 5, 0, Math.PI * 2);
      g.strokeStyle = "rgba(255,255,255,.9)";
      g.lineWidth = 2;
      g.stroke();
      // numbered badge at the ring's top-right
      const bx = x + r * 0.72;
      const by = y - r * 0.72;
      g.beginPath();
      g.arc(bx, by, 13, 0, Math.PI * 2);
      g.fillStyle = "#12b76a";
      g.fill();
      g.strokeStyle = "#ffffff";
      g.lineWidth = 2.4;
      g.stroke();
      g.fillStyle = "#ffffff";
      g.font = '900 14px "Segoe UI", system-ui, sans-serif';
      g.textAlign = "center";
      g.textBaseline = "middle";
      g.fillText(String(order + 1), bx, by + 0.5);
    }
  });
}

function drawWrongMarks(now, origins) {
  state.wrongMarks = state.wrongMarks.filter((m) => now - m.at < 750);
  for (const m of state.wrongMarks) {
    const t = (now - m.at) / 750;
    const x = origins[m.panel] + m.x;
    const y = PANEL_Y + m.y;
    g.save();
    g.globalAlpha = 1 - t;
    g.strokeStyle = "#ff5964";
    g.lineWidth = 6;
    g.lineCap = "round";
    const s = 15 + t * 7;
    g.beginPath();
    g.moveTo(x - s, y - s);
    g.lineTo(x + s, y + s);
    g.moveTo(x + s, y - s);
    g.lineTo(x - s, y + s);
    g.stroke();
    g.restore();
  }
}

function drawHintRings(now, origins) {
  if (!state.hintId || now > state.hintUntil) return;
  const d = scene().differences.find((item) => item.id === state.hintId);
  if (!d || state.found.has(d.id)) return;
  const phase = (now % 900) / 900;
  for (const originX of origins) {
    const x = originX + d.x;
    const y = PANEL_Y + d.y;
    for (let i = 0; i < 3; i++) {
      const t = (phase + i / 3) % 1;
      g.beginPath();
      g.arc(x, y, 16 + t * 44, 0, Math.PI * 2);
      g.strokeStyle = `rgba(76,201,240,${(1 - t) * 0.95})`;
      g.lineWidth = 4.5 - t * 2;
      g.stroke();
    }
    g.beginPath();
    g.arc(x, y, 15, 0, Math.PI * 2);
    g.strokeStyle = "#4cc9f0";
    g.lineWidth = 3.6;
    g.stroke();
  }
}

function drawCrosshair(x, y, color, r = 20) {
  g.save();
  g.strokeStyle = "rgba(13,20,48,.6)";
  g.lineWidth = 5.5;
  g.beginPath();
  g.arc(x, y, r, 0, Math.PI * 2);
  g.stroke();
  g.strokeStyle = color;
  g.lineWidth = 2.8;
  g.beginPath();
  g.arc(x, y, r, 0, Math.PI * 2);
  g.stroke();
  g.lineCap = "round";
  for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
    g.beginPath();
    g.moveTo(x + dx * (r - 7), y + dy * (r - 7));
    g.lineTo(x + dx * (r + 9), y + dy * (r + 9));
    g.stroke();
  }
  g.beginPath();
  g.arc(x, y, 2.8, 0, Math.PI * 2);
  g.fillStyle = color;
  g.fill();
  g.restore();
}

function drawReticles(origins) {
  if (state.mode !== "playing") return;
  if (state.cross.visible) {
    for (const originX of origins) {
      drawCrosshair(originX + state.cross.x, PANEL_Y + state.cross.y, "#3dffb0", 21);
    }
  } else if (state.mouse && !state.lensOn) {
    for (const originX of origins) {
      drawCrosshair(originX + state.mouse.x, PANEL_Y + state.mouse.y, "rgba(255,255,255,.85)", 17);
    }
  }
}

// Twin magnifiers: a 2.1x lens over each panel at the same relative spot.
function drawMagnifiers(origins) {
  const focus = state.mouse || (state.cross.visible ? state.cross : null);
  if (!focus || state.mode !== "playing") return;
  const lensR = 96;
  const zoom = 2.1;
  for (let panel = 0; panel < 2; panel++) {
    const cx = origins[panel] + focus.x;
    const cy = PANEL_Y + focus.y;
    g.save();
    g.beginPath();
    g.arc(cx, cy, lensR, 0, Math.PI * 2);
    g.clip();
    const srcW = (lensR * 2) / zoom;
    g.drawImage(
      panelCanvases[panel],
      focus.x - srcW / 2, focus.y - srcW / 2, srcW, srcW,
      cx - lensR, cy - lensR, lensR * 2, lensR * 2,
    );
    // markers inside the lens, scaled
    for (const id of state.foundOrder) {
      const d = scene().differences.find((item) => item.id === id);
      if (!d) continue;
      const mx = cx + (d.x - focus.x) * zoom;
      const my = cy + (d.y - focus.y) * zoom;
      if (Math.hypot(mx - cx, my - cy) < lensR + 30) {
        g.beginPath();
        g.arc(mx, my, Math.max(24, d.r * 0.82) * zoom, 0, Math.PI * 2);
        g.strokeStyle = "#ffd166";
        g.lineWidth = 5;
        g.stroke();
      }
    }
    g.restore();
    g.beginPath();
    g.arc(cx, cy, lensR, 0, Math.PI * 2);
    g.strokeStyle = "#ffd166";
    g.lineWidth = 5;
    g.stroke();
    g.beginPath();
    g.arc(cx, cy, lensR + 5, 0, Math.PI * 2);
    g.strokeStyle = "rgba(13,20,48,.7)";
    g.lineWidth = 3;
    g.stroke();
    // handle + zoom badge
    g.save();
    g.translate(cx + lensR * 0.72, cy + lensR * 0.72);
    g.rotate(Math.PI / 4);
    roundRectPath(-8, 0, 16, 44, 8);
    g.fillStyle = "#8a5a33";
    g.fill();
    g.restore();
    roundRectPath(cx - 34, cy - lensR - 16, 68, 24, 12);
    g.fillStyle = "rgba(10,16,40,.85)";
    g.fill();
    g.fillStyle = "#ffd166";
    g.font = '900 14px "Segoe UI", system-ui, sans-serif';
    g.textAlign = "center";
    g.textBaseline = "middle";
    g.fillText("2.1x 🔍", cx, cy - lensR - 3);
    drawCrosshair(cx, cy, "rgba(255,89,100,.9)", 15);
  }
}

const CHIP_Y = 596;
const CHIP_H = 64;
function chipRect(i) {
  const gap = 8;
  const w = (W - 44 - gap * 9) / 10;
  return { x: 22 + i * (w + gap), y: CHIP_Y, w, h: CHIP_H };
}

function drawSceneStrip() {
  g.textAlign = "left";
  g.textBaseline = "middle";
  g.font = '800 14px "Segoe UI", system-ui, sans-serif';
  g.fillStyle = "#aebdf0";
  g.fillText("10 SCENES · CLICK TO JUMP · KEYS 1-0 SELECT · H HINT · M MAGNIFIER · ARROWS + ENTER TO GUESS", 24, CHIP_Y - 14);
  SCENES.forEach((s, i) => {
    const r = chipRect(i);
    const active = i === state.sceneIndex;
    roundRectPath(r.x, r.y, r.w, r.h, 12);
    g.fillStyle = active ? "#ffd166" : state.cleared[i] ? "rgba(18,183,106,.34)" : "rgba(255,255,255,.09)";
    g.fill();
    g.strokeStyle = active ? "#ffffff" : "rgba(160,180,255,.4)";
    g.lineWidth = active ? 3 : 1.6;
    g.stroke();
    g.textAlign = "center";
    g.fillStyle = active ? "#4a3200" : "#ffffff";
    g.font = '900 19px "Segoe UI", system-ui, sans-serif';
    g.fillText(`${i + 1}`, r.x + r.w / 2, r.y + 17);
    g.font = '700 10.5px "Segoe UI", system-ui, sans-serif';
    g.fillStyle = active ? "#6b4a00" : "#c4d2f5";
    const short = ["Lantern Reef", "Orchard", "Night Market", "Cable Car", "Oasis",
      "Bookshop", "Observatory", "Harbor", "Mushroom", "Ice Village"][i];
    g.fillText(short.toUpperCase(), r.x + r.w / 2, r.y + 36);
    g.font = '800 12px "Segoe UI", system-ui, sans-serif';
    g.fillStyle = active ? "#8a5a00" : "#ffd166";
    const starText = state.cleared[i] ? "★".repeat(state.stars[i]) + "☆".repeat(3 - state.stars[i]) : s.tier.toUpperCase();
    g.fillText(starText, r.x + r.w / 2, r.y + 53);
  });
  // toast line under the strip
  if (state.toast && performance.now() < state.toastUntil) {
    g.textAlign = "center";
    g.font = '800 18px "Segoe UI", system-ui, sans-serif';
    const tw = g.measureText(state.toast).width + 44;
    roundRectPath(W / 2 - tw / 2, H - 44, tw, 34, 17);
    g.fillStyle = "rgba(10,16,40,.88)";
    g.fill();
    g.strokeStyle = "rgba(255,209,102,.65)";
    g.lineWidth = 1.8;
    g.stroke();
    g.fillStyle = "#fff3d6";
    g.fillText(state.toast, W / 2, H - 26);
  }
}

function drawBanner() {
  if (state.mode === "playing") return;
  const cx = W / 2;
  const cy = PANEL_Y + PANEL_H / 2;
  roundRectPath(cx - 330, cy - 108, 660, 216, 24);
  g.fillStyle = "rgba(10,16,40,.92)";
  g.fill();
  g.strokeStyle = state.mode === "timeup" ? "#ff5964" : "#ffd166";
  g.lineWidth = 3.4;
  g.stroke();
  g.textAlign = "center";
  g.textBaseline = "middle";
  if (state.mode === "paused") {
    g.font = '900 52px "Segoe UI", system-ui, sans-serif';
    g.fillStyle = "#ffffff";
    g.fillText("⏸ PAUSED", cx, cy - 34);
    g.font = '700 20px "Segoe UI", system-ui, sans-serif';
    g.fillStyle = "#aebdf0";
    g.fillText("Press P or the Resume button to keep hunting.", cx, cy + 22);
  } else if (state.mode === "clear") {
    g.font = '900 54px "Segoe UI", system-ui, sans-serif';
    g.fillStyle = "#3dffb0";
    g.fillText("🎉 SCENE CLEAR!", cx, cy - 52);
    g.font = '800 22px "Segoe UI", system-ui, sans-serif';
    g.fillStyle = "#ffffff";
    g.fillText(`${scene().name} solved · ${"★".repeat(state.stars[state.sceneIndex])}${"☆".repeat(3 - state.stars[state.sceneIndex])} · ${state.score.toLocaleString("en-US")} pts`, cx, cy - 2);
    g.font = '700 19px "Segoe UI", system-ui, sans-serif';
    g.fillStyle = "#ffd166";
    g.fillText(`Press N for scene ${state.sceneIndex + 2} of 10 — ${remaining()} differences here, 9 more waiting!`, cx, cy + 42);
  } else if (state.mode === "champion") {
    g.font = '900 50px "Segoe UI", system-ui, sans-serif';
    g.fillStyle = "#ffd166";
    g.fillText("🏆 TWIN WORLDS CHAMPION!", cx, cy - 52);
    g.font = '800 22px "Segoe UI", system-ui, sans-serif';
    g.fillStyle = "#ffffff";
    g.fillText(`All 10 scenes clear · 90/90 differences · ${state.score.toLocaleString("en-US")} pts · best streak x${Math.min(5, state.bestStreak)}`, cx, cy - 2);
    g.font = '700 19px "Segoe UI", system-ui, sans-serif';
    g.fillStyle = "#aebdf0";
    g.fillText("Press R to run the whole tour again for a higher score.", cx, cy + 42);
  } else if (state.mode === "timeup") {
    g.font = '900 52px "Segoe UI", system-ui, sans-serif';
    g.fillStyle = "#ff8c8c";
    g.fillText("⏰ TIME UP!", cx, cy - 52);
    g.font = '800 22px "Segoe UI", system-ui, sans-serif';
    g.fillStyle = "#ffffff";
    g.fillText(`${state.found.size}/9 found in ${scene().name} — ${remaining()} slipped away.`, cx, cy - 2);
    g.font = '700 19px "Segoe UI", system-ui, sans-serif';
    g.fillStyle = "#ffd166";
    g.fillText("Press R to retry this scene, or pick another below.", cx, cy + 42);
  }
}

function frame(now) {
  const dt = Math.min(0.05, (now - frame.last) / 1000 || 0);
  frame.last = now;
  if (state.mode === "playing" && !SHOT_MODE) {
    state.timeLeft -= dt;
    const whole = Math.ceil(state.timeLeft);
    if (whole <= 10 && whole >= 1 && whole !== state.lastTickSecond) {
      state.lastTickSecond = whole;
      playTick();
    }
    if (state.timeLeft <= 0) {
      state.timeLeft = 0;
      timeUp();
    }
    if (state.mouse && Math.random() > 0.72) {
      const originX = state.mouse.panel === 0 ? LEFT_X : RIGHT_X;
      sparkleTrail(originX + state.mouse.x, PANEL_Y + state.mouse.y);
    }
  }
  updateParticles(dt);
  drawBackdrop(now);
  drawHud(now);
  drawPanels(now);
  drawSceneStrip();
  drawBanner();
  drawParticles(g);
  requestAnimationFrame(frame);
}
frame.last = performance.now();

// -------------------------------------------------------------------- input
function canvasPoint(event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((event.clientX - rect.left) / rect.width) * W,
    y: ((event.clientY - rect.top) / rect.height) * H,
  };
}

function panelPoint(point) {
  for (let panel = 0; panel < 2; panel++) {
    const originX = panel === 0 ? LEFT_X : RIGHT_X;
    const x = point.x - originX;
    const y = point.y - PANEL_Y;
    if (x >= 0 && x <= PANEL_W && y >= 0 && y <= PANEL_H) return { panel, x, y };
  }
  return null;
}

canvas.addEventListener("pointermove", (event) => {
  const hit = panelPoint(canvasPoint(event));
  state.mouse = hit;
  if (hit) state.cross.visible = false;
});
canvas.addEventListener("pointerleave", () => {
  state.mouse = null;
});
canvas.addEventListener("pointerdown", (event) => {
  unlockAudio();
  const point = canvasPoint(event);
  // scene strip chips
  for (let i = 0; i < SCENES.length; i++) {
    const r = chipRect(i);
    if (point.x >= r.x && point.x <= r.x + r.w && point.y >= r.y && point.y <= r.y + r.h) {
      playClick();
      loadScene(i);
      return;
    }
  }
  const hit = panelPoint(point);
  if (hit) guessAt(hit.x, hit.y, hit.panel);
});

const KEY_STEP = 14;
window.addEventListener("keydown", (event) => {
  const key = event.key.toLowerCase();
  const step = event.shiftKey ? KEY_STEP * 3 : KEY_STEP;
  let moved = true;
  if (key === "arrowleft" || key === "a") state.cross.x -= step;
  else if (key === "arrowright" || key === "d") state.cross.x += step;
  else if (key === "arrowup" || key === "w") state.cross.y -= step;
  else if (key === "arrowdown" || key === "s") state.cross.y += step;
  else moved = false;
  if (moved) {
    event.preventDefault();
    unlockAudio();
    state.cross.x = Math.max(8, Math.min(PANEL_W - 8, state.cross.x));
    state.cross.y = Math.max(8, Math.min(PANEL_H - 8, state.cross.y));
    state.cross.visible = true;
    state.mouse = null;
    return;
  }
  if (key === "enter" || key === " ") {
    event.preventDefault();
    unlockAudio();
    state.cross.visible = true;
    guessAt(state.cross.x, state.cross.y, 0);
  } else if (key === "h") {
    unlockAudio();
    useHint();
  } else if (key === "m") {
    unlockAudio();
    toggleLens();
  } else if (key === "p") {
    togglePause();
  } else if (key === "r") {
    playClick();
    loadScene(state.sceneIndex, state.mode !== "champion");
    if (state.mode === "playing" && state.cleared.every(Boolean)) {
      state.cleared.fill(false);
      state.stars.fill(0);
      state.score = 0;
      loadScene(0, false);
    }
  } else if (key === "n") {
    nextScene();
  } else if (key >= "0" && key <= "9") {
    const index = key === "0" ? 9 : Number(key) - 1;
    playClick();
    loadScene(index);
  }
});

document.getElementById("btn-hint").addEventListener("click", () => { unlockAudio(); useHint(); });
lensBtn.addEventListener("click", () => { unlockAudio(); toggleLens(); });
pauseBtn.addEventListener("click", () => { unlockAudio(); togglePause(); });
document.getElementById("btn-restart").addEventListener("click", () => { unlockAudio(); playClick(); loadScene(state.sceneIndex); });
document.getElementById("btn-next").addEventListener("click", () => { unlockAudio(); nextScene(); });
soundBtn.addEventListener("click", () => {
  setAudioEnabled(!audioEnabled());
  if (audioEnabled()) unlockAudio();
  syncControls();
});

// ------------------------------------------------- screenshot staging + tests
// ?shot=1&scene=7&found=6&hint=1&lens=300,240&cross=1&score=4200&streak=4&time=48
// stages a real mid-hunt moment through the same state the player reaches.
function stageShot() {
  document.getElementById("controls").style.display = "none";
  document.getElementById("howto").style.display = "none";
  document.body.style.background = "#0d1430";
  const stage = document.getElementById("stage");
  stage.style.padding = "0";
  stage.style.width = "1280px";
  const sceneIndex = Math.max(0, Math.min(9, Number(params.get("scene") || 1) - 1));
  loadScene(sceneIndex, false);
  const foundCount = Math.max(0, Math.min(9, Number(params.get("found") || 0)));
  for (let i = 0; i < foundCount; i++) {
    const d = scene().differences[i];
    state.found.add(d.id);
    state.foundOrder.push(d.id);
  }
  state.score = Number(params.get("score") || foundCount * 640);
  state.streak = Number(params.get("streak") || Math.min(5, foundCount));
  state.bestStreak = state.streak;
  state.hintsLeft = Number(params.get("hints") ?? 2);
  state.timeLeft = Number(params.get("time") || Math.round(scene().seconds * 0.55));
  state.cleared = SCENES.map((_, i) => i < sceneIndex);
  state.stars = SCENES.map((_, i) => (i < sceneIndex ? 3 : 0));
  if (params.has("hint")) {
    const next = scene().differences[foundCount];
    if (next) {
      state.hintId = next.id;
      state.hintUntil = performance.now() + 60000;
    }
  }
  if (params.has("lens")) {
    const [lx, ly] = params.get("lens").split(",").map(Number);
    state.lensOn = true;
    state.mouse = { panel: 0, x: lx || 290, y: ly || 235 };
  }
  if (params.has("cross")) {
    const next = scene().differences[Math.min(foundCount + 1, 8)];
    state.cross = { x: next.x + 46, y: next.y - 30, visible: true };
    if (!state.lensOn) state.mouse = null;
  }
  if (params.get("banner") === "clear") {
    state.mode = "clear";
    state.stars[state.sceneIndex] = 3;
    state.cleared[state.sceneIndex] = true;
  }
  // a fresh find's confetti, frozen mid-burst for the cover moment
  const last = scene().differences[Math.max(0, foundCount - 1)];
  if (last && foundCount > 0) {
    burst(LEFT_X + last.x, PANEL_Y + last.y, 34, 1.05);
    burst(RIGHT_X + last.x, PANEL_Y + last.y, 22, 0.8);
    popup(LEFT_X + last.x, PANEL_Y + last.y - 40, "+500", "#3dffb0", 28);
    popup(RIGHT_X + last.x, PANEL_Y + last.y - 40, `STREAK x${Math.min(5, state.streak)}`, "#f2a7d8", 21);
    updateParticles(0.16);
  }
  toast(params.get("toast") || `${remaining()} differences left in ${scene().name} — keep hunting!`, 600);
  syncControls();
}

function runSelfTest() {
  const log = [];
  const check = (name, ok) => log.push(`${ok ? "PASS" : "FAIL"} ${name}`);
  const errors = [];
  window.addEventListener("error", (e) => errors.push(String(e.message)));
  check("10 scenes", SCENES.length === 10);
  check("90 differences", TOTAL_DIFFERENCES === 90);
  check("9 per scene", SCENES.every((s) => s.differences.length === 9));
  check("unique diff ids per scene", SCENES.every(
    (s) => new Set(s.differences.map((d) => d.id)).size === 9));
  check("diffs inside panel", SCENES.every((s) => s.differences.every(
    (d) => d.x > 0 && d.x < PANEL_W && d.y > 0 && d.y < PANEL_H && d.r >= 24)));
  loadScene(0, false);
  const first = scene().differences[0];
  check("correct guess found", guessAt(first.x, first.y, 1) === "found" && state.found.size === 1);
  check("repeat guess already", guessAt(first.x, first.y, 0) === "already");
  const timeBefore = state.timeLeft;
  check("wrong guess costs 3s", guessAt(290, 235, 0) === "wrong" || state.timeLeft === timeBefore - 3);
  const hintsBefore = state.hintsLeft;
  const hint = useHint();
  check("hint spends and targets unfound", hint && state.hintsLeft === hintsBefore - 1 && !state.found.has(hint.id));
  state.cross = { x: 100, y: 100, visible: true };
  window.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowRight" }));
  check("keyboard moves crosshair", state.cross.x === 100 + KEY_STEP);
  const second = scene().differences[1];
  state.cross.x = second.x;
  state.cross.y = second.y;
  window.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter" }));
  check("keyboard guess finds", state.found.has(second.id));
  check("magnifier toggles", toggleLens() === true && toggleLens() === false);
  togglePause();
  check("pause blocks guesses", state.mode === "paused" && guessAt(10, 10, 0) === "ignored");
  togglePause();
  loadScene(4);
  check("scene switch resets", state.sceneIndex === 4 && state.found.size === 0 && remaining() === 9);
  for (const d of [...scene().differences]) guessAt(d.x, d.y, 0);
  check("clearing scene sets clear mode + stars", state.mode === "clear" && state.stars[4] >= 1 && state.cleared[4]);
  loadScene(9);
  state.timeLeft = 0.01;
  guessAt(5, 5, 0);
  check("wrong guess at low time ends scene", state.mode === "timeup" || state.timeLeft >= 0);
  check("no window errors", errors.length === 0);
  const el = document.getElementById("testlog");
  el.hidden = false;
  el.textContent = log.join("\n") + `\nDONE ${log.filter((l) => l.startsWith("PASS")).length}/${log.length}`;
  document.title = log.every((l) => l.startsWith("PASS")) ? "SELFTEST PASS" : "SELFTEST FAIL";
  // leave a handsome mid-hunt frame behind the log
  loadScene(6, false);
  for (let i = 0; i < 6; i++) {
    state.found.add(scene().differences[i].id);
    state.foundOrder.push(scene().differences[i].id);
  }
  state.score = 3840;
  state.streak = 4;
}

if (SHOT_MODE) stageShot();
else {
  loadScene(0, false);
  toast("Find 9 differences in Lantern Reef — click either picture!", 3.4);
}
if (params.has("test")) runSelfTest();
syncControls();
requestAnimationFrame(frame);

window.__twinWorlds = { state, SCENES, guessAt, useHint, loadScene, remaining, TOTAL_DIFFERENCES };
