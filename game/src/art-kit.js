// art-kit.js — shared procedural drawing primitives for every Twin Worlds scene.
// All coordinates live in one panel's space: PANEL_W x PANEL_H logical pixels.
export const PANEL_W = 580;
export const PANEL_H = 470;

// Deterministic pseudo-random stream so both panels share identical scatter.
export function rng(seed) {
  let s = (seed * 2654435761) >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

export function skyGradient(g, stops) {
  const grad = g.createLinearGradient(0, 0, 0, PANEL_H);
  for (const [at, color] of stops) grad.addColorStop(at, color);
  g.fillStyle = grad;
  g.fillRect(0, 0, PANEL_W, PANEL_H);
}

export function circle(g, x, y, r, fill) {
  g.beginPath();
  g.arc(x, y, r, 0, Math.PI * 2);
  g.fillStyle = fill;
  g.fill();
}

export function ring(g, x, y, r, stroke, width = 3) {
  g.beginPath();
  g.arc(x, y, r, 0, Math.PI * 2);
  g.strokeStyle = stroke;
  g.lineWidth = width;
  g.stroke();
}

export function ellipse(g, x, y, rx, ry, fill, rot = 0) {
  g.beginPath();
  g.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2);
  g.fillStyle = fill;
  g.fill();
}

export function rect(g, x, y, w, h, fill) {
  g.fillStyle = fill;
  g.fillRect(x, y, w, h);
}

export function roundRect(g, x, y, w, h, r, fill) {
  g.beginPath();
  g.roundRect(x, y, w, h, r);
  g.fillStyle = fill;
  g.fill();
}

export function line(g, x1, y1, x2, y2, stroke, width = 3, dash = null) {
  g.beginPath();
  g.moveTo(x1, y1);
  g.lineTo(x2, y2);
  g.strokeStyle = stroke;
  g.lineWidth = width;
  g.lineCap = "round";
  if (dash) g.setLineDash(dash);
  g.stroke();
  g.setLineDash([]);
}

export function poly(g, points, fill) {
  g.beginPath();
  g.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i++) g.lineTo(points[i][0], points[i][1]);
  g.closePath();
  g.fillStyle = fill;
  g.fill();
}

export function cloud(g, x, y, s, fill = "rgba(255,255,255,.92)") {
  ellipse(g, x, y, 34 * s, 15 * s, fill);
  ellipse(g, x - 24 * s, y + 5 * s, 24 * s, 12 * s, fill);
  ellipse(g, x + 26 * s, y + 5 * s, 26 * s, 13 * s, fill);
  ellipse(g, x + 2 * s, y - 9 * s, 24 * s, 14 * s, fill);
}

export function sun(g, x, y, r, core = "#ffd166", glow = "rgba(255,209,102,.35)") {
  circle(g, x, y, r * 1.9, glow);
  circle(g, x, y, r * 1.35, "rgba(255,225,150,.55)");
  circle(g, x, y, r, core);
  circle(g, x - r * 0.3, y - r * 0.3, r * 0.42, "rgba(255,255,255,.5)");
}

export function moon(g, x, y, r, fill = "#f6ecd2", bite = "#1b2a52") {
  circle(g, x, y, r * 1.7, "rgba(246,236,210,.16)");
  circle(g, x, y, r, fill);
  circle(g, x + r * 0.45, y - r * 0.25, r * 0.82, bite);
}

export function stars(g, seed, count, maxY = 240, color = "#ffffff") {
  const r = rng(seed);
  for (let i = 0; i < count; i++) {
    const x = r() * PANEL_W;
    const y = r() * maxY;
    const s = 0.8 + r() * 1.9;
    g.globalAlpha = 0.35 + r() * 0.65;
    circle(g, x, y, s, color);
    if (r() > 0.82) {
      line(g, x - s * 3, y, x + s * 3, y, color, 1);
      line(g, x, y - s * 3, x, y + s * 3, color, 1);
    }
  }
  g.globalAlpha = 1;
}

export function bird(g, x, y, s, color = "#2b3550") {
  g.beginPath();
  g.arc(x - 9 * s, y, 9 * s, Math.PI * 1.15, Math.PI * 1.95);
  g.arc(x + 9 * s, y, 9 * s, Math.PI * 1.05, Math.PI * 1.85);
  g.strokeStyle = color;
  g.lineWidth = 2.4 * s;
  g.lineCap = "round";
  g.stroke();
}

export function pineTree(g, x, y, s, dark = "#1e5c46", light = "#2e7d5b", trunk = "#6b4a2f") {
  rect(g, x - 4 * s, y - 16 * s, 8 * s, 18 * s, trunk);
  poly(g, [[x, y - 92 * s], [x - 30 * s, y - 34 * s], [x + 30 * s, y - 34 * s]], dark);
  poly(g, [[x, y - 74 * s], [x - 24 * s, y - 20 * s], [x + 24 * s, y - 20 * s]], light);
  poly(g, [[x, y - 54 * s], [x - 17 * s, y - 8 * s], [x + 17 * s, y - 8 * s]], dark);
}

export function roundTree(g, x, y, s, leaf = "#3f9e4d", leaf2 = "#57b368", fruit = null, fruitCount = 0, seed = 7) {
  rect(g, x - 6 * s, y - 52 * s, 12 * s, 54 * s, "#7a5230");
  line(g, x, y - 44 * s, x - 26 * s, y - 72 * s, "#7a5230", 7 * s);
  line(g, x, y - 48 * s, x + 28 * s, y - 76 * s, "#7a5230", 7 * s);
  circle(g, x, y - 92 * s, 44 * s, leaf);
  circle(g, x - 36 * s, y - 70 * s, 30 * s, leaf2);
  circle(g, x + 37 * s, y - 72 * s, 31 * s, leaf);
  circle(g, x - 12 * s, y - 108 * s, 26 * s, leaf2);
  circle(g, x + 18 * s, y - 52 * s, 24 * s, leaf2);
  if (fruit && fruitCount > 0) {
    const r = rng(seed);
    for (let i = 0; i < fruitCount; i++) {
      const a = r() * Math.PI * 2;
      const d = (14 + r() * 34) * s;
      circle(g, x + Math.cos(a) * d, y - 84 * s + Math.sin(a) * d * 0.8, 6 * s, fruit);
      circle(g, x + Math.cos(a) * d - 2 * s, y - 86 * s + Math.sin(a) * d * 0.8, 2 * s, "rgba(255,255,255,.65)");
    }
  }
}

export function house(g, x, y, w, h, wall, roof, door = "#7a4a2b", lit = "#ffe9a3") {
  rect(g, x, y - h, w, h, wall);
  poly(g, [[x - 8, y - h], [x + w / 2, y - h - w * 0.42], [x + w + 8, y - h]], roof);
  roundRect(g, x + w / 2 - 13, y - 44, 26, 44, 10, door);
  circle(g, x + w / 2 + 7, y - 22, 3, "#ffd166");
  for (const wx of [x + 14, x + w - 34]) {
    roundRect(g, wx, y - h + 22, 20, 24, 4, lit);
    line(g, wx + 10, y - h + 22, wx + 10, y - h + 46, "rgba(90,60,20,.55)", 2);
    line(g, wx, y - h + 34, wx + 20, y - h + 34, "rgba(90,60,20,.55)", 2);
  }
}

export function fence(g, x, y, count, gap, color = "#a9744f", h = 34) {
  for (let i = 0; i < count; i++) {
    const px = x + i * gap;
    poly(g, [[px, y - h], [px + 5, y - h - 8], [px + 10, y - h], [px + 10, y], [px, y]], color);
  }
  rect(g, x - 2, y - h + 8, count * gap, 5, color);
  rect(g, x - 2, y - 14, count * gap, 5, color);
}

export function grassTufts(g, seed, count, yMin, yMax, color = "#2f8f57") {
  const r = rng(seed);
  g.strokeStyle = color;
  g.lineCap = "round";
  for (let i = 0; i < count; i++) {
    const x = r() * PANEL_W;
    const y = yMin + r() * (yMax - yMin);
    const s = 5 + r() * 7;
    g.lineWidth = 2;
    g.beginPath();
    g.moveTo(x, y);
    g.quadraticCurveTo(x - 3, y - s, x - 6, y - s - 3);
    g.moveTo(x + 3, y);
    g.quadraticCurveTo(x + 4, y - s - 2, x + 8, y - s - 4);
    g.stroke();
  }
}

export function flowers(g, seed, count, yMin, yMax, palette) {
  const r = rng(seed);
  for (let i = 0; i < count; i++) {
    const x = 8 + r() * (PANEL_W - 16);
    const y = yMin + r() * (yMax - yMin);
    const c = palette[Math.floor(r() * palette.length)];
    for (let p = 0; p < 5; p++) {
      const a = (p / 5) * Math.PI * 2;
      circle(g, x + Math.cos(a) * 4, y + Math.sin(a) * 4, 3.4, c);
    }
    circle(g, x, y, 2.6, "#fff3b0");
  }
}

export function lantern(g, x, y, s, body = "#ff8c42", glow = "rgba(255,160,80,.30)") {
  circle(g, x, y, 26 * s, glow);
  ellipse(g, x, y, 15 * s, 19 * s, body);
  ellipse(g, x, y, 8 * s, 19 * s, "rgba(255,255,255,.22)");
  rect(g, x - 8 * s, y - 23 * s, 16 * s, 5 * s, "#5b3a29");
  rect(g, x - 8 * s, y + 18 * s, 16 * s, 5 * s, "#5b3a29");
  line(g, x, y + 23 * s, x, y + 34 * s, "#ffd166", 2.4 * s);
  circle(g, x, y + 37 * s, 3.4 * s, "#ffd166");
}

export function fish(g, x, y, s, body, fin, flip = 1) {
  g.save();
  g.translate(x, y);
  g.scale(flip, 1);
  poly(g, [[-18 * s, 0], [-34 * s, -14 * s], [-34 * s, 14 * s]], fin);
  ellipse(g, 0, 0, 24 * s, 13 * s, body);
  poly(g, [[-2 * s, -11 * s], [8 * s, -22 * s], [14 * s, -9 * s]], fin);
  circle(g, 14 * s, -3 * s, 3.4 * s, "#10203a");
  circle(g, 15.4 * s, -4.4 * s, 1.3 * s, "#ffffff");
  g.beginPath();
  g.arc(2 * s, 0, 12 * s, -1.1, 1.1);
  g.strokeStyle = "rgba(16,32,58,.35)";
  g.lineWidth = 2.2 * s;
  g.stroke();
  g.restore();
}

export function boat(g, x, y, s, hull, sail, flag = "#ff5964") {
  poly(g, [[x - 46 * s, y], [x + 46 * s, y], [x + 32 * s, y + 20 * s], [x - 32 * s, y + 20 * s]], hull);
  rect(g, x - 46 * s, y - 5 * s, 92 * s, 7 * s, "rgba(255,255,255,.35)");
  line(g, x, y, x, y - 74 * s, "#6b4a2f", 4 * s);
  poly(g, [[x + 3 * s, y - 70 * s], [x + 3 * s, y - 8 * s], [x + 38 * s, y - 8 * s]], sail);
  poly(g, [[x - 3 * s, y - 62 * s], [x - 3 * s, y - 8 * s], [x - 30 * s, y - 8 * s]], "rgba(255,255,255,.88)");
  poly(g, [[x, y - 74 * s], [x + 20 * s, y - 68 * s], [x, y - 61 * s]], flag);
}

export function crate(g, x, y, s, fill = "#b07d4f") {
  rect(g, x, y - s, s, s, fill);
  g.strokeStyle = "rgba(70,45,20,.6)";
  g.lineWidth = 2.5;
  g.strokeRect(x + 2, y - s + 2, s - 4, s - 4);
  line(g, x + 2, y - s + 2, x + s - 2, y - 2, "rgba(70,45,20,.45)", 2.5);
  line(g, x + s - 2, y - s + 2, x + 2, y - 2, "rgba(70,45,20,.45)", 2.5);
}

export function signBoard(g, x, y, w, h, fill, text, ink = "#fff7e0", fontPx = 17) {
  roundRect(g, x - w / 2, y - h / 2, w, h, 7, fill);
  g.strokeStyle = "rgba(0,0,0,.28)";
  g.lineWidth = 2;
  g.stroke();
  g.fillStyle = ink;
  g.font = `800 ${fontPx}px "Segoe UI", system-ui, sans-serif`;
  g.textAlign = "center";
  g.textBaseline = "middle";
  g.fillText(text, x, y + 1);
}

export function flagOnPole(g, x, y, h, color, flip = 1) {
  line(g, x, y, x, y - h, "#5b4632", 3.5);
  circle(g, x, y - h - 3, 4, "#ffd166");
  poly(g, [[x, y - h], [x + 34 * flip, y - h + 9], [x, y - h + 18]], color);
}

export function sparkle(g, x, y, s, color = "#fff3b0") {
  poly(g, [[x, y - s], [x + s * 0.28, y - s * 0.28], [x + s, y], [x + s * 0.28, y + s * 0.28],
           [x, y + s], [x - s * 0.28, y + s * 0.28], [x - s, y], [x - s * 0.28, y - s * 0.28]], color);
}

export function shadow(g, x, y, rx, ry = 8) {
  ellipse(g, x, y, rx, ry, "rgba(10,16,34,.20)");
}
