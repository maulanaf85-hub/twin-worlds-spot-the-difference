// scenes-a.js — the first five Twin Worlds scenes (Warm-up and Tricky tiers).
// Each draw(g, has) paints one panel; has(id) is true only on the right-hand
// panel for that difference, so the pair differs exactly at the listed spots.
import {
  PANEL_W, PANEL_H, rng, skyGradient, circle, ring, ellipse, rect, roundRect,
  line, poly, cloud, sun, moon, stars, bird, pineTree, roundTree, house,
  fence, grassTufts, flowers, lantern, fish, boat, crate, signBoard,
  flagOnPole, sparkle, shadow,
} from "./art-kit.js";

const D = (id, x, y, r, label) => ({ id, x, y, r, label });

// ---------------------------------------------------------------- Lantern Reef
function drawLanternReef(g, has) {
  skyGradient(g, [[0, "#7fd4e8"], [0.45, "#2e8fb8"], [1, "#14507e"]]);
  g.globalAlpha = 0.16;
  for (let i = 0; i < 5; i++) poly(g, [[60 + i * 120, 0], [110 + i * 120, 0], [40 + i * 120, 330], [-10 + i * 120, 330]], "#ffffff");
  g.globalAlpha = 1;
  // distant rock silhouettes and a sunken arch
  poly(g, [[0, 470], [0, 300], [70, 250], [150, 320], [210, 470]], "rgba(18,64,102,.55)");
  poly(g, [[580, 470], [580, 280], [500, 235], [430, 330], [400, 470]], "rgba(18,64,102,.5)");
  ring(g, 300, 330, 74, "rgba(20,70,110,.5)", 22);
  // sandy floor with ripples and pebbles
  ellipse(g, 290, 505, 380, 95, "#ecd9a0");
  ellipse(g, 120, 478, 190, 52, "#e2c98c");
  const peb = rng(41);
  for (let i = 0; i < 46; i++) ellipse(g, peb() * 580, 415 + peb() * 50, 3 + peb() * 6, 2 + peb() * 3, peb() > 0.5 ? "#d9bd7e" : "#c9e2e8");
  for (let i = 0; i < 7; i++) {
    g.beginPath();
    g.arc(40 + i * 82, 452, 26, Math.PI * 1.08, Math.PI * 1.72);
    g.strokeStyle = "rgba(160,128,70,.5)";
    g.lineWidth = 3;
    g.stroke();
  }
  // seaweed beds
  const weed = (x, h, color, sway) => {
    g.beginPath();
    g.moveTo(x, 452);
    g.bezierCurveTo(x - sway, 452 - h * 0.4, x + sway, 452 - h * 0.7, x - sway * 0.5, 452 - h);
    g.strokeStyle = color;
    g.lineWidth = 8;
    g.lineCap = "round";
    g.stroke();
  };
  weed(28, 120, "#1f8a70", 16); weed(48, 88, "#27a37f", -12); weed(205, 70, "#1f8a70", 10);
  weed(388, 96, "#27a37f", -14); weed(408, 64, "#1f8a70", 10);
  // difference: an extra tall frond on the right bed
  if (has("weed")) weed(552, 150, "#2fbf8f", 18);
  weed(532, 104, "#1f8a70", -14); weed(562, 76, "#27a37f", 10);
  // coral gardens (difference: left coral turns violet)
  const coral = (x, y, s, color) => {
    g.strokeStyle = color;
    g.lineCap = "round";
    for (const [dx, dy, w] of [[0, -52, 11], [-24, -38, 9], [24, -40, 9], [-38, -20, 7], [38, -22, 7]]) {
      g.lineWidth = w * s;
      g.beginPath();
      g.moveTo(x, y);
      g.quadraticCurveTo(x + dx * s * 0.4, y + dy * s * 0.6, x + dx * s, y + dy * s);
      g.stroke();
      circle(g, x + dx * s, y + dy * s, 6 * s, color);
    }
  };
  coral(86, 448, 1, has("coral") ? "#9b5de5" : "#ff7b9c");
  coral(238, 452, 0.72, "#ff9e5e");
  coral(492, 450, 0.85, "#ff7b9c");
  for (const [x, y, c] of [[150, 442, "#ffd166"], [330, 448, "#7be0c3"], [440, 440, "#ff9e5e"]]) {
    for (let i = 0; i < 6; i++) circle(g, x + (i % 3) * 13 - 13, y - Math.floor(i / 3) * 11, 8, c);
  }
  // jellyfish drifting top-left and top-right
  const jelly = (x, y, s, color) => {
    g.globalAlpha = 0.85;
    g.beginPath();
    g.arc(x, y, 24 * s, Math.PI, 0);
    g.closePath();
    g.fillStyle = color;
    g.fill();
    g.globalAlpha = 1;
    for (let i = -2; i <= 2; i++) {
      g.beginPath();
      g.moveTo(x + i * 9 * s, y + 2);
      g.bezierCurveTo(x + i * 9 * s - 7, y + 22 * s, x + i * 9 * s + 7, y + 34 * s, x + i * 9 * s, y + 52 * s);
      g.strokeStyle = color;
      g.lineWidth = 3.4 * s;
      g.stroke();
    }
    circle(g, x - 8 * s, y - 10 * s, 3 * s, "rgba(255,255,255,.7)");
  };
  jelly(has("jelly") ? 132 : 96, has("jelly") ? 122 : 84, 1, "#f2a7d8"); // difference: it drifts
  jelly(512, 66, 0.72, "#a7c8f2");
  // school of tiny fish
  const school = rng(9);
  for (let i = 0; i < 14; i++) fish(g, 180 + school() * 200, 60 + school() * 70, 0.34, "#cfeef7", "#8fd0e8", 1);
  // hero fish (difference: stripes vanish / body turns amber)
  fish(g, 292, 168, 1.25, has("herofish") ? "#ffb703" : "#3aa6c9", has("herofish") ? "#fb8500" : "#1d6f8f", 1);
  fish(g, 150, 205, 0.85, "#ff8fab", "#e75480", 1);
  fish(g, 468, 215, 0.8, "#7be0c3", "#2a9d8f", -1);
  fish(g, 392, 120, 0.62, "#ffd166", "#e0a100", -1);
  // angler fish with a lantern lure (difference: lure colour)
  ellipse(g, 438, 322, 34, 24, "#33506e");
  poly(g, [[406, 322], [382, 304], [384, 342]], "#223c57");
  circle(g, 456, 314, 5, "#ffffff");
  circle(g, 457, 314, 2.6, "#10203a");
  for (let i = 0; i < 4; i++) poly(g, [[448 + i * 7, 334], [451 + i * 7, 344], [454 + i * 7, 334]], "#ffffff");
  g.beginPath();
  g.moveTo(448, 302);
  g.quadraticCurveTo(452, 272, 478, 268);
  g.strokeStyle = "#223c57";
  g.lineWidth = 4;
  g.stroke();
  const lure = has("lure") ? "#7CFC9B" : "#ffe66d";
  circle(g, 482, 268, 17, has("lure") ? "rgba(124,252,155,.35)" : "rgba(255,230,109,.38)");
  circle(g, 482, 268, 8.5, lure);
  sparkle(g, 482, 268, 15, lure);
  // sea turtle (difference: a shell spot disappears)
  ellipse(g, 128, 330, 30, 12, "#5da271", -0.5);
  ellipse(g, 196, 334, 28, 11, "#5da271", 0.5);
  ellipse(g, 162, 306, 56, 40, "#3e7d52");
  ellipse(g, 162, 300, 46, 31, "#57a773");
  for (const [sx, sy, sr] of [[140, 288, 11], [172, 284, 9], [188, 306, 10], [146, 314, 9]]) circle(g, sx, sy, sr, "#2f6240");
  if (!has("shell")) circle(g, 164, 302, 12, "#2f6240");
  circle(g, 224, 296, 16, "#6db584");
  circle(g, 230, 292, 3.4, "#10203a");
  g.beginPath();
  g.arc(228, 302, 7, 0.15, 1.5);
  g.strokeStyle = "#2f6240";
  g.lineWidth = 2.4;
  g.stroke();
  circle(g, 216, 304, 5, "rgba(255,150,150,.55)");
  // bubble columns (difference: one giant bubble joins the left column)
  const bubbles = (x, seed, n) => {
    const r = rng(seed);
    for (let i = 0; i < n; i++) {
      const bx = x + (r() - 0.5) * 26;
      const by = 400 - i * 30 - r() * 12;
      ring(g, bx, by, 4 + r() * 6, "rgba(255,255,255,.75)", 2);
      circle(g, bx - 2, by - 2, 1.6, "rgba(255,255,255,.9)");
    }
  };
  bubbles(66, 3, 9);
  bubbles(352, 5, 7);
  if (has("bubble")) {
    ring(g, 66, 178, 17, "rgba(255,255,255,.9)", 3);
    circle(g, 60, 171, 4, "rgba(255,255,255,.95)");
  }
  // treasure chest (difference: the big gem changes colour)
  shadow(g, 322, 446, 52, 9);
  roundRect(g, 282, 402, 80, 42, 7, "#8a5a33");
  g.beginPath();
  g.arc(322, 404, 40, Math.PI, 0);
  g.fillStyle = "#a06a3b";
  g.fill();
  rect(g, 282, 400, 80, 8, "#6e4525");
  rect(g, 314, 368, 16, 76, "#5e6b7a");
  roundRect(g, 311, 396, 22, 26, 5, "#ffd166");
  circle(g, 322, 406, 5, "#8a5a00");
  for (const [gx, gy, gc] of [[296, 388, "#ff5964"], [348, 390, "#4cc9f0"], [322, 380, has("gem") ? "#b388ff" : "#06d6a0"]]) {
    poly(g, [[gx, gy - 11], [gx + 9, gy], [gx, gy + 12], [gx - 9, gy]], gc);
    poly(g, [[gx, gy - 11], [gx + 9, gy], [gx, gy]], "rgba(255,255,255,.45)");
  }
  for (let i = 0; i < 8; i++) circle(g, 288 + i * 10, 448, 6, "#ffd166");
  // starfish (difference: one arm short)
  const star = (x, y, points, color) => {
    const pts = [];
    for (let i = 0; i < points * 2; i++) {
      const a = (i / (points * 2)) * Math.PI * 2 - Math.PI / 2;
      const rad = i % 2 === 0 ? 24 : 10;
      pts.push([x + Math.cos(a) * rad, y + Math.sin(a) * rad]);
    }
    poly(g, pts, color);
    circle(g, x, y, 5, "rgba(255,255,255,.5)");
  };
  star(452, 432, has("starfish") ? 4 : 5, "#ff9e5e");
  star(196, 438, 5, "#f2a7d8");
  // shells
  for (const [x, y, c] of [[118, 428, "#ffd6e0"], [262, 430, "#cdb4f6"], [520, 426, "#ffe5b4"]]) {
    g.beginPath();
    g.arc(x, y, 13, Math.PI, 0);
    g.closePath();
    g.fillStyle = c;
    g.fill();
    for (let i = -2; i <= 2; i++) line(g, x, y, x + i * 6, y - 12, "rgba(120,80,90,.45)", 2);
  }
}

const lanternReef = {
  id: "lantern-reef", name: "Lantern Reef", tier: "Warm-up", seconds: 150,
  blurb: "A turtle, a treasure chest and one very proud angler fish.",
  draw: drawLanternReef,
  differences: [
    D("weed", 552, 330, 34, "an extra seaweed frond"),
    D("coral", 86, 420, 40, "the left coral turned violet"),
    D("herofish", 292, 168, 38, "the hero fish turned amber"),
    D("lure", 482, 268, 30, "the lantern lure turned green"),
    D("shell", 164, 302, 34, "a turtle shell spot vanished"),
    D("bubble", 66, 178, 32, "one giant bubble appeared"),
    D("gem", 322, 380, 30, "the big gem turned violet"),
    D("starfish", 452, 432, 34, "the starfish lost an arm"),
    D("jelly", 96, 84, 36, "the pink jellyfish drifted"),
  ],
};
// ------------------------------------------------------------ Clockwork Orchard
function drawClockworkOrchard(g, has) {
  skyGradient(g, [[0, "#bfe8ff"], [0.55, "#e8f7d8"], [1, "#cdeeb0"]]);
  // gear sun (difference: one tooth missing -> drawn as a notch of sky colour)
  const gx = 492, gy = 84;
  circle(g, gx, gy, 66, "rgba(255,209,102,.30)");
  g.save();
  g.translate(gx, gy);
  g.fillStyle = "#f4b942";
  for (let i = 0; i < 12; i++) {
    if (has("gear") && i === 3) continue;
    g.save();
    g.rotate((i / 12) * Math.PI * 2);
    g.fillRect(-7, -58, 14, 22);
    g.restore();
  }
  g.restore();
  circle(g, gx, gy, 42, "#ffd166");
  circle(g, gx, gy, 30, "#ffe29a");
  circle(g, gx - 10, gy - 4, 4, "#8a5a00");
  circle(g, gx + 10, gy - 4, 4, "#8a5a00");
  g.beginPath();
  g.arc(gx, gy + 4, 14, 0.25, Math.PI - 0.25);
  g.strokeStyle = "#8a5a00";
  g.lineWidth = 3.4;
  g.stroke();
  cloud(g, 110, 66, 1);
  cloud(g, 300, 48, 0.75, "rgba(255,255,255,.85)");
  cloud(g, 392, 110, 0.6, "rgba(255,255,255,.8)");
  bird(g, 196, 96, 1);
  bird(g, 238, 76, 0.75);
  if (!has("bird")) bird(g, 152, 122, 0.85); // difference: a bird flies away
  // rolling hills
  ellipse(g, 90, 470, 330, 150, "#8fd07a");
  ellipse(g, 500, 485, 330, 165, "#77bd63");
  ellipse(g, 290, 520, 420, 130, "#69b455");
  // winding path
  poly(g, [[258, 470], [300, 380], [286, 330], [322, 330], [330, 386], [352, 470]], "#ecd9a0");
  for (let i = 0; i < 6; i++) ellipse(g, 300 + (i % 2) * 16 - 8, 448 - i * 20, 13, 5, "#dcc084");
  // orchard trees (differences: apple count, one tree's fruit colour)
  roundTree(g, 96, 356, 1.05, "#3f9e4d", "#57b368", "#ff5964", has("apples") ? 7 : 13, 21);
  roundTree(g, 478, 348, 1.0, "#35924a", "#4cab5e", has("pears") ? "#ffd166" : "#ff5964", 11, 33);
  roundTree(g, 196, 300, 0.72, "#47a857", "#63bd74", "#ff5964", 8, 5);
  roundTree(g, 388, 296, 0.68, "#3f9e4d", "#57b368", "#ffb703", 7, 12);
  // ladder against the left tree (difference: a rung is missing)
  line(g, 128, 356, 146, 262, "#a9744f", 5);
  line(g, 156, 356, 172, 262, "#a9744f", 5);
  for (let i = 0; i < 5; i++) {
    if (has("rung") && i === 2) continue;
    line(g, 132 + i * 4, 340 - i * 18, 160 + i * 3, 340 - i * 18, "#c08a5c", 4.5);
  }
  // beehive on a post with orbiting bees (difference: one bee gone)
  rect(g, 330, 392, 8, 44, "#7a5230");
  for (let i = 0; i < 4; i++) roundRect(g, 306 + i * 3, 396 - i * 15, 56 - i * 6, 17, 8, i % 2 ? "#f2c14e" : "#e8ae35");
  ellipse(g, 334, 402, 9, 7, "#6e4a12");
  const bee = (x, y) => {
    ellipse(g, x, y, 9, 6.5, "#ffd93b");
    line(g, x - 2, y - 6, x - 2, y + 6, "#33302a", 3);
    line(g, x + 3, y - 6, x + 3, y + 6, "#33302a", 3);
    ellipse(g, x - 1, y - 9, 7, 4, "rgba(255,255,255,.75)", -0.5);
  };
  bee(282, 356); bee(386, 342); bee(352, 322);
  if (!has("bee")) bee(300, 318);
  // fence and gate (difference: gate swings open)
  fence(g, 18, 446, 7, 30, "#b98a5e", 36);
  fence(g, 392, 446, 6, 30, "#b98a5e", 36);
  if (has("gate")) {
    poly(g, [[238, 446], [238, 404], [292, 418], [292, 452]], "#c79a6b");
    line(g, 238, 404, 292, 452, "#8a653f", 4);
  } else {
    rect(g, 238, 404, 54, 42, "#c79a6b");
    line(g, 238, 404, 292, 446, "#8a653f", 4);
    line(g, 292, 404, 238, 446, "#8a653f", 4);
  }
  circle(g, 286, 426, 4, "#5b4632");
  // wheelbarrow of apples (difference: one apple on top changes colour)
  poly(g, [[428, 420], [492, 420], [478, 446], [440, 446]], "#2a9d8f");
  circle(g, 446, 454, 11, "#37424f");
  circle(g, 446, 454, 4.5, "#aebfd0");
  line(g, 486, 438, 508, 456, "#6b4a2f", 5);
  line(g, 436, 442, 428, 458, "#6b4a2f", 5);
  for (const [ax, ay] of [[442, 414], [460, 410], [478, 414]]) circle(g, ax, ay, 9, "#ff5964");
  circle(g, 460, 398, 9, "#ff5964");
  // scarecrow (difference: hat colour)
  line(g, 60, 452, 60, 372, "#7a5230", 6);
  line(g, 26, 396, 94, 388, "#7a5230", 5);
  poly(g, [[42, 452], [46, 392], [74, 392], [78, 452]], "#4a6fa5");
  circle(g, 60, 374, 15, "#f2d49b");
  circle(g, 55, 372, 2.4, "#33302a");
  circle(g, 65, 372, 2.4, "#33302a");
  g.beginPath();
  g.arc(60, 378, 7, 0.2, Math.PI - 0.2);
  g.strokeStyle = "#33302a";
  g.lineWidth = 2.2;
  g.stroke();
  ellipse(g, 60, 362, 26, 7, has("hat") ? "#9b5de5" : "#e8c547");
  roundRect(g, 46, 340, 28, 24, 6, has("hat") ? "#7b3fd4" : "#d9ae2e");
  // signpost (difference: the number on the sign)
  rect(g, 522, 396, 7, 58, "#7a5230");
  signBoard(g, 525, 388, 86, 34, "#8a5a33", has("sign") ? "ORCHARD 8" : "ORCHARD 9", "#fff7e0", 15);
  grassTufts(g, 77, 60, 360, 466, "#3e8f4f");
  flowers(g, 88, 26, 396, 464, ["#ff8fab", "#ffd166", "#ffffff", "#cdb4f6"]);
}

const clockworkOrchard = {
  id: "clockwork-orchard", name: "Clockwork Orchard", tier: "Warm-up", seconds: 145,
  blurb: "A gear-toothed sun keeps time over the apple rows.",
  draw: drawClockworkOrchard,
  differences: [
    D("gear", 540, 118, 34, "the gear-sun lost a tooth"),
    D("bird", 152, 122, 32, "a bird flew away"),
    D("apples", 96, 268, 44, "apples vanished from the left tree"),
    D("pears", 478, 264, 42, "the right tree grew golden fruit"),
    D("rung", 146, 304, 30, "a ladder rung is missing"),
    D("bee", 300, 318, 30, "one bee left the hive"),
    D("gate", 265, 426, 38, "the gate swung open"),
    D("hat", 60, 352, 34, "the scarecrow's hat turned violet"),
    D("sign", 525, 388, 42, "the sign number changed"),
  ],
};

// ------------------------------------------------------------- Night Market
function drawNightMarket(g, has) {
  skyGradient(g, [[0, "#1d2447"], [0.6, "#33306b"], [1, "#4a3572"]]);
  stars(g, 123, 70, 210);
  moon(g, 84, 74, 30, "#f6ecd2", "#232a52");
  // rooftops silhouette
  poly(g, [[0, 210], [0, 130], [70, 96], [140, 130], [210, 104], [290, 140], [370, 100], [450, 134], [520, 106], [580, 140], [580, 210]], "#171d38");
  const winR = rng(55);
  for (let i = 0; i < 26; i++) rect(g, 14 + winR() * 545, 128 + winR() * 62, 9, 12, winR() > 0.35 ? "#ffd98a" : "#2c3560");
  // strings of lanterns across the alley (difference: one lantern dark)
  const stringLights = (y0, sag, count, seed, darkIndex = -1) => {
    g.beginPath();
    g.moveTo(-6, y0);
    g.quadraticCurveTo(290, y0 + sag * 2, 586, y0 - 8);
    g.strokeStyle = "rgba(10,12,28,.8)";
    g.lineWidth = 2.6;
    g.stroke();
    const cols = ["#ff8c42", "#ffd166", "#ff5964", "#7be0c3", "#f2a7d8"];
    for (let i = 0; i < count; i++) {
      const t = (i + 0.5) / count;
      const x = -6 + t * 592;
      const y = (1 - t) * (1 - t) * y0 + 2 * (1 - t) * t * (y0 + sag * 2) + t * t * (y0 - 8);
      const dark = i === darkIndex;
      lantern(g, x, y + 22, 0.72, dark ? "#5a5f7a" : cols[(i + seed) % cols.length],
        dark ? "rgba(0,0,0,0)" : "rgba(255,170,90,.28)");
    }
  };
  stringLights(96, 44, 9, 0, has("darklantern") ? 5 : -1);
  stringLights(168, 38, 8, 2);
  // street
  rect(g, 0, 392, 580, 78, "#3b3358");
  for (let i = 0; i < 12; i++) ellipse(g, 26 + i * 50, 424 + (i % 2) * 22, 22, 6, "rgba(255,255,255,.07)");
  ellipse(g, 290, 452, 240, 16, "rgba(255,180,90,.12)");
  // left stall: fruit pyramids under a striped awning
  const stall = (x, awningA, awningB) => {
    rect(g, x, 300, 8, 104, "#6e4a2f");
    rect(g, x + 142, 300, 8, 104, "#6e4a2f");
    for (let i = 0; i < 6; i++) poly(g, [[x - 8 + i * 28, 262], [x + 20 + i * 28, 262], [x + 12 + i * 28, 300], [x - 16 + i * 28, 300]], i % 2 ? awningA : awningB);
    rect(g, x - 6, 356, 162, 14, "#8a5a33");
    rect(g, x, 370, 150, 34, "#6e4525");
  };
  stall(28, "#ff5964", "#fff3e0");
  const fruitPile = (x, y, color, rows) => {
    for (let r2 = 0; r2 < rows; r2++) for (let i = 0; i < rows - r2; i++) circle(g, x + i * 17 + r2 * 8.5, y - r2 * 14, 8.5, color);
  };
  fruitPile(46, 348, "#ff9e5e", 4);
  fruitPile(112, 348, "#ff5964", has("fruitpile") ? 3 : 4); // difference: pile shrinks
  circle(g, 160, 344, 11, "#57cc5e");
  circle(g, 160, 330, 11, "#57cc5e");
  // hanging sign over left stall (difference: glyph changes)
  line(g, 96, 262, 96, 238, "#2c2440", 3);
  signBoard(g, 96, 222, 74, 34, "#b03a48", has("sign") ? "RAMEN" : "TEA", "#ffe9c9", 15);
  // right stall: jars and bottles
  stall(402, "#2a9d8f", "#eafff5");
  const jar = (x, y, s, color, lid = "#ffd166") => {
    roundRect(g, x - 11 * s, y - 30 * s, 22 * s, 30 * s, 6 * s, color);
    rect(g, x - 8 * s, y - 36 * s, 16 * s, 7 * s, lid);
    rect(g, x - 7 * s, y - 24 * s, 5 * s, 18 * s, "rgba(255,255,255,.4)");
  };
  jar(432, 356, 1, "#f2a7d8"); jar(466, 356, 1.15, "#7be0c3"); jar(502, 356, 1, "#ffd166");
  jar(536, 356, 0.9, has("jar") ? "#b388ff" : "#4cc9f0"); // difference: jar colour
  // centre noodle cart with steam (difference: steam curls count)
  rect(g, 216, 348, 148, 56, "#7a4a63");
  rect(g, 216, 338, 148, 14, "#a35d7f");
  poly(g, [[208, 338], [290, 292], [372, 338]], "#5e3a56");
  circle(g, 246, 414, 15, "#37424f");
  circle(g, 246, 414, 6, "#aebfd0");
  circle(g, 334, 414, 15, "#37424f");
  circle(g, 334, 414, 6, "#aebfd0");
  ellipse(g, 290, 332, 34, 12, "#37424f");
  ellipse(g, 290, 328, 30, 9, "#f7d774");
  const steam = (x, tall) => {
    g.beginPath();
    g.moveTo(x, 318);
    g.bezierCurveTo(x - 9, 300, x + 9, 288, x, 318 - tall);
    g.strokeStyle = "rgba(255,255,255,.75)";
    g.lineWidth = 4;
    g.lineCap = "round";
    g.stroke();
  };
  steam(272, 44); steam(306, 52);
  if (!has("steam")) steam(289, 60); // difference: middle steam curl gone
  signBoard(g, 290, 376, 96, 30, "#ffd166", has("cartprice") ? "NOODLES 12" : "NOODLES 10", "#5e3a00", 14);
  // cat on a crate (difference: tail curls the other way / collar bell)
  crate(g, 176, 448, 44);
  crate(g, 372, 448, 40, "#9c6b42");
  ellipse(g, 198, 398, 24, 15, "#3a3f5c");
  circle(g, 220, 386, 13, "#3a3f5c");
  poly(g, [[210, 378], [212, 364], [220, 374]], "#3a3f5c");
  poly(g, [[222, 374], [230, 364], [232, 378]], "#3a3f5c");
  circle(g, 224, 386, 2.6, "#ffd166");
  g.beginPath();
  if (has("cat")) g.arc(176, 388, 14, Math.PI * 0.9, Math.PI * 1.9);
  else g.arc(176, 402, 14, Math.PI * 1.1, Math.PI * 0.15, true);
  g.strokeStyle = "#3a3f5c";
  g.lineWidth = 6;
  g.lineCap = "round";
  g.stroke();
  if (!has("bell")) circle(g, 216, 398, 4.5, "#ffd166"); // difference: bell missing
  // paper umbrella leaning on the right stall (difference: pattern dots)
  line(g, 392, 448, 420, 372, "#6e4a2f", 4);
  g.beginPath();
  g.arc(424, 368, 44, Math.PI, 0);
  g.closePath();
  g.fillStyle = "#e75480";
  g.fill();
  for (let i = 0; i < 5; i++) line(g, 424, 368, 384 + i * 20, 368 - Math.sin((i / 4) * Math.PI) * 40, "rgba(255,255,255,.5)", 2);
  if (!has("umbrella")) for (const [dx, dy] of [[-26, -16], [0, -28], [26, -16], [-12, -8], [14, -8]]) circle(g, 424 + dx, 368 + dy, 4.5, "#fff3e0");
  // lantern pole centre-left (difference: lantern colour)
  line(g, 196, 448, 196, 300, "#2c2440", 5);
  lantern(g, 196, 284, 0.95, "#ff8c42");
  line(g, 386, 448, 386, 312, "#2c2440", 5);
  lantern(g, 386, 296, 0.85, "#ffd166");
}

const nightMarket = {
  id: "night-market", name: "Night Market Alley", tier: "Warm-up", seconds: 140,
  blurb: "Lantern strings, noodle steam and a cat with opinions.",
  draw: drawNightMarket,
  differences: [
    D("darklantern", 372, 158, 34, "one string lantern went dark"),
    D("fruitpile", 130, 322, 34, "the red fruit pile shrank"),
    D("sign", 96, 222, 40, "the hanging sign changed"),
    D("jar", 536, 332, 30, "a jar turned violet"),
    D("steam", 289, 288, 34, "a steam curl vanished"),
    D("cartprice", 290, 376, 44, "the noodle price went up"),
    D("cat", 168, 392, 34, "the cat's tail curled the other way"),
    D("bell", 216, 398, 28, "the cat lost its bell"),
    D("umbrella", 424, 348, 42, "the umbrella lost its dots"),
  ],
};

// ----------------------------------------------------------- Alpine Cable Car
function drawAlpineCableCar(g, has) {
  skyGradient(g, [[0, "#a8dcff"], [0.55, "#dff3ff"], [1, "#f4fbff"]]);
  sun(g, 84, 76, 30);
  cloud(g, 250, 64, 0.9);
  cloud(g, 470, 52, 0.7, "rgba(255,255,255,.88)");
  bird(g, 356, 104, 0.9, "#3a4a6b");
  bird(g, 398, 84, 0.7, "#3a4a6b");
  // mountain ranges
  poly(g, [[-20, 340], [110, 150], [240, 340]], "#8fb6d9");
  poly(g, [[110, 150], [78, 196], [98, 188], [112, 206], [128, 186], [146, 198]], "#ffffff");
  poly(g, [[150, 350], [320, 120], [490, 350]], "#7aa7cf");
  poly(g, [[320, 120], [278, 176], [302, 166], [320, 188], [340, 164], [364, 180]], "#ffffff");
  poly(g, [[380, 350], [510, 180], [610, 350]], "#93bddd");
  poly(g, [[510, 180], [484, 216], [502, 208], [514, 224], [528, 206], [540, 218]], "#ffffff");
  // cable lines and towers
  line(g, -10, 128, 590, 208, "#3a4a6b", 3);
  line(g, -10, 146, 590, 226, "#3a4a6b", 2.4);
  const tower = (x, topY) => {
    line(g, x - 22, 392, x - 6, topY, "#5b6b82", 6);
    line(g, x + 22, 392, x + 6, topY, "#5b6b82", 6);
    line(g, x - 16, 340, x + 16, 340, "#5b6b82", 4);
    line(g, x - 30, topY + 4, x + 30, topY + 4, "#5b6b82", 6);
    circle(g, x - 24, topY + 12, 7, "#37424f");
    circle(g, x + 24, topY + 12, 7, "#37424f");
  };
  tower(120, 140);
  tower(462, 188);
  // cable cars (differences: car colour, passenger count)
  const car = (x, y, body, passengers) => {
    line(g, x, y - 52, x, y - 18, "#37424f", 5);
    roundRect(g, x - 38, y - 18, 76, 58, 12, body);
    roundRect(g, x - 30, y - 10, 60, 30, 8, "#dff3ff");
    line(g, x, y - 10, x, y + 20, "rgba(55,66,79,.5)", 3);
    for (let i = 0; i < passengers; i++) {
      const px = x - 16 + i * 16;
      circle(g, px, y + 6, 7, "#f2c49b");
      poly(g, [[px - 8, y + 20], [px, y + 10], [px + 8, y + 20]], ["#ff5964", "#2a9d8f", "#ffd166"][i % 3]);
    }
    rect(g, x - 38, y + 26, 76, 8, "rgba(0,0,0,.22)");
  };
  car(240, 196, has("carcolor") ? "#2a9d8f" : "#ff5964", 2);
  car(388, 232, "#ffb703", has("passengers") ? 2 : 3);
  // snowy foreground slope
  poly(g, [[0, 470], [0, 372], [180, 336], [380, 366], [580, 340], [580, 470]], "#ffffff");
  poly(g, [[0, 470], [0, 420], [220, 392], [440, 420], [580, 402], [580, 470]], "#e8f4fd");
  // ski tracks
  g.beginPath();
  g.moveTo(120, 356);
  g.bezierCurveTo(180, 396, 150, 424, 230, 458);
  g.strokeStyle = "rgba(140,180,220,.65)";
  g.lineWidth = 3;
  g.stroke();
  g.beginPath();
  g.moveTo(132, 356);
  g.bezierCurveTo(192, 396, 162, 424, 242, 458);
  g.stroke();
  // pines with snow (difference: one pine loses its snow cap / a tree missing)
  const snowyPine = (x, y, s, snow = true) => {
    pineTree(g, x, y, s, "#1c5c46", "#2a7a5c");
    if (snow) {
      poly(g, [[x, y - 92 * s], [x - 13 * s, y - 66 * s], [x + 13 * s, y - 66 * s]], "#ffffff");
      ellipse(g, x - 16 * s, y - 40 * s, 13 * s, 5 * s, "#ffffff");
      ellipse(g, x + 15 * s, y - 24 * s, 12 * s, 5 * s, "#ffffff");
    }
  };
  snowyPine(52, 420, 1.05);
  snowyPine(108, 398, 0.8);
  snowyPine(516, 414, 1.0, !has("snowcap"));
  if (!has("pine")) snowyPine(556, 442, 0.78);
  snowyPine(300, 386, 0.62);
  // cabin with chimney smoke (differences: smoke, window light, roof flag)
  house(g, 356, 448, 118, 84, "#a9744f", "#7a4a2b", "#5e3a1e", has("cabinwindow") ? "#8fb6d9" : "#ffe9a3");
  rect(g, 438, 336, 16, 34, "#8d99ae");
  if (!has("smoke")) {
    circle(g, 448, 322, 10, "rgba(255,255,255,.85)");
    circle(g, 458, 302, 13, "rgba(255,255,255,.7)");
    circle(g, 472, 278, 16, "rgba(255,255,255,.55)");
  }
  flagOnPole(g, 415, 352, 44, has("cabinflag") ? "#2a9d8f" : "#ff5964");
  // snowman (differences: scarf colour, carrot direction is folded into scarf)
  shadow(g, 196, 452, 40, 8);
  circle(g, 196, 428, 27, "#ffffff");
  circle(g, 196, 388, 20, "#ffffff");
  circle(g, 196, 358, 15, "#ffffff");
  circle(g, 191, 354, 2.4, "#22283a");
  circle(g, 201, 354, 2.4, "#22283a");
  poly(g, [[196, 360], [216, 364], [196, 367]], "#ff8c42");
  roundRect(g, 180, 370, 32, 9, 4, has("scarf") ? "#9b5de5" : "#ff5964");
  rect(g, 204, 378, 9, 22, has("scarf") ? "#7b3fd4" : "#e04a56");
  circle(g, 196, 392, 3, "#22283a");
  circle(g, 196, 404, 3, "#22283a");
  line(g, 178, 388, 148, 368, "#7a5230", 4);
  line(g, 214, 388, 242, 364, "#7a5230", 4);
  // skier (difference: jacket colour)
  const skier = (x, y, jacket) => {
    line(g, x - 20, y + 26, x + 26, y + 20, "#ff5964", 4);
    line(g, x - 16, y + 31, x + 30, y + 25, "#2a9d8f", 4);
    line(g, x, y + 24, x - 8, y + 4, "#2b3550", 6);
    line(g, x + 4, y + 24, x + 12, y + 6, "#2b3550", 6);
    line(g, x - 2, y + 6, x + 6, y - 18, jacket, 11);
    circle(g, x + 9, y - 26, 8, "#f2c49b");
    g.beginPath();
    g.arc(x + 9, y - 28, 8.5, Math.PI, 0);
    g.fillStyle = "#ffd166";
    g.fill();
    line(g, x + 4, y - 12, x - 16, y + 12, jacket, 5);
    line(g, x + 8, y - 10, x + 24, y + 8, jacket, 5);
  };
  skier(96, 438, has("skier") ? "#9b5de5" : "#ff8c42");
  // trail sign (difference: arrow direction)
  rect(g, 262, 420, 6, 40, "#7a5230");
  poly(g, [[232, 404], [262, 396], [262, 420], [232, 420], [218, 412]], "#2a9d8f");
  // falling snow specks (shared scatter)
  const snow = rng(31);
  for (let i = 0; i < 60; i++) circle(g, snow() * 580, snow() * 440, 1.4 + snow() * 2.2, "rgba(255,255,255,.85)");
}

const alpineCableCar = {
  id: "alpine-cable-car", name: "Alpine Cable Car", tier: "Tricky", seconds: 135,
  blurb: "Two gondolas, one snowman, and a cabin that may or may not be home.",
  draw: drawAlpineCableCar,
  differences: [
    D("carcolor", 240, 212, 44, "the red gondola turned teal"),
    D("passengers", 388, 248, 44, "a passenger got off"),
    D("snowcap", 516, 336, 38, "a pine lost its snow"),
    D("pine", 556, 392, 38, "a small pine vanished"),
    D("cabinwindow", 384, 398, 38, "the cabin windows went dark"),
    D("smoke", 458, 300, 38, "the chimney smoke stopped"),
    D("cabinflag", 432, 322, 34, "the cabin flag turned teal"),
    D("scarf", 196, 380, 36, "the snowman's scarf turned violet"),
    D("skier", 100, 416, 38, "the skier changed jackets"),
  ],
};

// ------------------------------------------------------------ Desert Oasis
function drawDesertOasis(g, has) {
  skyGradient(g, [[0, "#ffe3ae"], [0.5, "#ffc98a"], [1, "#ffab73"]]);
  sun(g, 486, 82, 34, "#ffdf6b", "rgba(255,190,90,.4)");
  cloud(g, 130, 70, 0.8, "rgba(255,244,220,.9)");
  cloud(g, 320, 48, 0.6, "rgba(255,244,220,.8)");
  bird(g, 210, 110, 0.9, "#7a4a2b");
  if (!has("bird")) bird(g, 258, 92, 0.7, "#7a4a2b"); // difference
  // dunes
  ellipse(g, 60, 420, 340, 150, "#f2c078");
  ellipse(g, 540, 430, 340, 160, "#eda95e");
  ellipse(g, 290, 510, 430, 140, "#f7cd8d");
  g.beginPath();
  g.moveTo(0, 360);
  g.bezierCurveTo(150, 316, 260, 372, 420, 340);
  g.bezierCurveTo(500, 326, 550, 344, 580, 336);
  g.strokeStyle = "rgba(190,120,50,.45)";
  g.lineWidth = 4;
  g.stroke();
  // oasis pool with reflections
  ellipse(g, 292, 420, 128, 34, "#3ec6c6");
  ellipse(g, 292, 414, 112, 26, "#6fe0dc");
  ellipse(g, 252, 410, 44, 9, "rgba(255,255,255,.55)");
  ellipse(g, 340, 424, 52, 8, "rgba(255,255,255,.4)");
  ring(g, 226, 420, 16, "rgba(255,255,255,.6)", 2.4);
  ring(g, 356, 414, 11, "rgba(255,255,255,.6)", 2.2);
  // palms (differences: coconut count, frond missing)
  const palm = (x, y, s, coconuts, fronds = 7) => {
    g.beginPath();
    g.moveTo(x, y);
    g.quadraticCurveTo(x + 14 * s, y - 70 * s, x + 30 * s, y - 128 * s);
    g.strokeStyle = "#8a653f";
    g.lineWidth = 13 * s;
    g.lineCap = "round";
    g.stroke();
    for (let i = 1; i < 6; i++) line(g, x + i * 5 * s, y - i * 22 * s, x + i * 5 * s + 11 * s, y - i * 22 * s - 4, "rgba(90,60,30,.5)", 2.4);
    const tx = x + 30 * s, ty = y - 130 * s;
    for (let i = 0; i < fronds; i++) {
      const a = Math.PI * (0.05 + (i / (fronds - 1)) * 0.9);
      g.beginPath();
      g.moveTo(tx, ty);
      g.quadraticCurveTo(tx + Math.cos(a) * 52 * s, ty - Math.sin(a) * 44 * s - 12,
        tx + Math.cos(a) * 86 * s, ty - Math.sin(a) * 30 * s + 26 * s);
      g.strokeStyle = i % 2 ? "#2e9e63" : "#37b873";
      g.lineWidth = 7 * s;
      g.stroke();
    }
    for (let i = 0; i < coconuts; i++) circle(g, tx - 10 + i * 11, ty + 10 + (i % 2) * 6, 7 * s, "#6e4a2f");
  };
  palm(128, 438, 1.05, has("coconuts") ? 2 : 4);
  palm(452, 432, 0.92, 3, has("frond") ? 5 : 7);
  palm(196, 402, 0.62, 3);
  // tents (differences: tent stripe, flag)
  const tent = (x, y, s, body, stripe) => {
    poly(g, [[x - 62 * s, y], [x, y - 78 * s], [x + 62 * s, y]], body);
    poly(g, [[x - 62 * s, y], [x, y - 78 * s], [x - 20 * s, y]], "rgba(0,0,0,.12)");
    poly(g, [[x - 18 * s, y], [x, y - 46 * s], [x + 18 * s, y]], "#4a3220");
    line(g, x - 44 * s, y - 24 * s, x + 44 * s, y - 24 * s, stripe, 7 * s);
    line(g, x, y - 78 * s, x, y - 104 * s, "#6e4a2f", 4);
  };
  tent(84, 356, 0.95, "#e76f51", has("tentstripe") ? "#2a9d8f" : "#ffd166");
  poly(g, [[84, 256], [112, 263], [84, 271]], has("tentflag") ? "#9b5de5" : "#ff5964");
  tent(512, 348, 0.8, "#f4a261", "#b03a48");
  poly(g, [[512, 264], [536, 270], [512, 277]], "#2a9d8f");
  // camel resting by the pool (differences: saddle blanket, bell)
  const camel = (x, y, blanket) => {
    shadow(g, x, y + 34, 62, 9);
    ellipse(g, x, y, 56, 30, "#d9a05b");
    ellipse(g, x - 18, y - 28, 24, 20, "#d9a05b");
    ellipse(g, x + 20, y - 26, 22, 18, "#cf9450");
    roundRect(g, x - 26, y - 44, 52, 26, 8, blanket);
    for (let i = 0; i < 4; i++) line(g, x - 26 + i * 14, y - 44, x - 26 + i * 14, y - 18, "rgba(255,255,255,.55)", 3);
    g.beginPath();
    g.moveTo(x + 48, y - 12);
    g.quadraticCurveTo(x + 74, y - 44, x + 70, y - 72);
    g.strokeStyle = "#d9a05b";
    g.lineWidth = 17;
    g.lineCap = "round";
    g.stroke();
    ellipse(g, x + 78, y - 76, 17, 11, "#d9a05b", 0.25);
    circle(g, x + 82, y - 80, 2.8, "#3a2a18");
    poly(g, [[x + 64, y - 86], [x + 60, y - 98], [x + 70, y - 90]], "#c98f45");
    line(g, x - 34, y + 22, x - 44, y + 36, "#c98f45", 11);
    line(g, x + 30, y + 22, x + 42, y + 36, "#c98f45", 11);
    g.beginPath();
    g.moveTo(x - 54, y - 8);
    g.quadraticCurveTo(x - 72, y + 14, x - 64, y + 34);
    g.strokeStyle = "#c98f45";
    g.lineWidth = 6;
    g.stroke();
    circle(g, x - 64, y + 38, 6, "#8a653f");
  };
  camel(150, 398, has("blanket") ? "#2a9d8f" : "#b03a48");
  if (!has("camelbell")) circle(g, 214, 348, 6, "#ffd166"); // difference: neck bell
  // clay jars and a water skin (difference: jar count)
  const amphora = (x, y, s, color) => {
    ellipse(g, x, y - 20 * s, 15 * s, 21 * s, color);
    rect(g, x - 6 * s, y - 48 * s, 12 * s, 12 * s, color);
    ellipse(g, x, y - 49 * s, 9 * s, 4 * s, "rgba(0,0,0,.25)");
    g.beginPath();
    g.arc(x - 16 * s, y - 34 * s, 8 * s, Math.PI * 0.5, Math.PI * 1.6);
    g.strokeStyle = color;
    g.lineWidth = 4.5 * s;
    g.stroke();
    line(g, x - 13 * s, y - 26 * s, x + 13 * s, y - 26 * s, "rgba(255,255,255,.5)", 3.4 * s);
  };
  amphora(404, 452, 1, "#c1663e");
  amphora(440, 454, 0.82, "#a8542f");
  if (!has("jar")) amphora(372, 450, 0.72, "#d97f4e"); // difference
  // cactus with a flower (difference: flower colour)
  const cactus = (x, y, s, flower) => {
    roundRect(g, x - 13 * s, y - 86 * s, 26 * s, 86 * s, 13 * s, "#2e9e63");
    roundRect(g, x - 38 * s, y - 62 * s, 16 * s, 34 * s, 8 * s, "#2e9e63");
    roundRect(g, x - 38 * s, y - 40 * s, 28 * s, 14 * s, 7 * s, "#2e9e63");
    roundRect(g, x + 22 * s, y - 74 * s, 16 * s, 38 * s, 8 * s, "#37b873");
    roundRect(g, x + 10 * s, y - 48 * s, 28 * s, 14 * s, 7 * s, "#37b873");
    for (let i = 0; i < 5; i++) circle(g, x + (i % 2 ? 6 : -6) * s, y - (18 + i * 15) * s, 2.2 * s, "#dff5e3");
    for (let p = 0; p < 6; p++) {
      const a = (p / 6) * Math.PI * 2;
      circle(g, x + Math.cos(a) * 8 * s, y - 92 * s + Math.sin(a) * 8 * s, 6 * s, flower);
    }
    circle(g, x, y - 92 * s, 5 * s, "#fff3b0");
  };
  cactus(540, 452, 0.92, has("cactusflower") ? "#ffd166" : "#ff7b9c");
  cactus(36, 458, 0.62, "#ff7b9c");
  // footprints and scattered stones
  const fp = rng(64);
  for (let i = 0; i < 9; i++) ellipse(g, 210 + i * 22, 458 - Math.sin(i) * 7, 6, 3.4, "rgba(170,110,50,.55)", 0.4);
  for (let i = 0; i < 16; i++) ellipse(g, fp() * 580, 380 + fp() * 84, 3 + fp() * 6, 2 + fp() * 3, "rgba(190,130,70,.6)");
  grassTufts(g, 19, 26, 396, 462, "#7fae4c");
}

const desertOasis = {
  id: "desert-oasis", name: "Desert Oasis Caravan", tier: "Tricky", seconds: 130,
  blurb: "A resting camel, two tents and water that mirrors the sky.",
  draw: drawDesertOasis,
  differences: [
    D("bird", 258, 92, 30, "a bird left the sky"),
    D("coconuts", 158, 318, 34, "coconuts fell from the palm"),
    D("frond", 486, 292, 44, "the right palm lost fronds"),
    D("tentstripe", 84, 332, 40, "the tent stripe turned teal"),
    D("tentflag", 96, 264, 30, "the tent flag turned violet"),
    D("blanket", 150, 362, 40, "the camel blanket turned teal"),
    D("camelbell", 214, 348, 28, "the camel lost its bell"),
    D("jar", 372, 424, 32, "a clay jar vanished"),
    D("cactusflower", 540, 368, 32, "the cactus flower turned gold"),
  ],
};

export const SCENES_A = [lanternReef, clockworkOrchard, nightMarket, alpineCableCar, desertOasis];
