// scenes-b.js — the last five Twin Worlds scenes (Tricky and Expert tiers).
// Same contract as scenes-a.js: has(id) is true only on the right-hand panel.
import {
  PANEL_W, PANEL_H, rng, skyGradient, circle, ring, ellipse, rect, roundRect,
  line, poly, cloud, sun, moon, stars, bird, pineTree, roundTree, house,
  fence, grassTufts, flowers, lantern, fish, boat, crate, signBoard,
  flagOnPole, sparkle, shadow,
} from "./art-kit.js";

const D = (id, x, y, r, label) => ({ id, x, y, r, label });

// --------------------------------------------------------- Rainy Bookshop
function drawRainyBookshop(g, has) {
  skyGradient(g, [[0, "#5b6b8c"], [0.6, "#7d8cab"], [1, "#9aa8c4"]]);
  cloud(g, 110, 58, 1.25, "rgba(70,82,110,.95)");
  cloud(g, 330, 44, 1.05, "rgba(84,96,126,.95)");
  cloud(g, 510, 66, 0.95, "rgba(70,82,110,.9)");
  // row of tall houses behind the shop
  const townhouse = (x, w, h, wall, roof) => {
    rect(g, x, 392 - h, w, h, wall);
    poly(g, [[x - 5, 392 - h], [x + w / 2, 392 - h - 34], [x + w + 5, 392 - h]], roof);
    for (let r2 = 0; r2 < 3; r2++) for (let c = 0; c < 2; c++) {
      roundRect(g, x + 12 + c * (w - 36), 392 - h + 18 + r2 * 44, 20, 28, 9, (r2 + c) % 2 ? "#ffe9a3" : "#cfe0f2");
    }
  };
  townhouse(8, 92, 238, "#8d6e63", "#5d4037");
  townhouse(478, 94, 252, "#6d7f9e", "#42506e");
  townhouse(392, 82, 206, "#9e7b8c", "#5e4456");
  // the bookshop itself
  rect(g, 118, 196, 262, 196, "#7a4a3a");
  poly(g, [[106, 196], [249, 128], [392, 196]], "#4e2e26");
  rect(g, 322, 138, 20, 44, "#6e4a3a");
  // attic round window (difference: lit or dark)
  circle(g, 249, 172, 19, "#4e2e26");
  circle(g, 249, 172, 15, has("attic") ? "#5b6b8c" : "#ffe9a3");
  line(g, 249, 157, 249, 187, "#4e2e26", 3);
  line(g, 234, 172, 264, 172, "#4e2e26", 3);
  // shop sign (difference: wording)
  signBoard(g, 249, 222, 190, 38, "#2e4a3e", has("shopsign") ? "BOOKS & MAPS" : "BOOKS & TEA", "#ffe9c9", 21);
  // striped awning (difference: stripe colour)
  for (let i = 0; i < 8; i++) {
    poly(g, [[126 + i * 31, 248], [157 + i * 31, 248], [163 + i * 31, 282], [120 + i * 31, 282]],
      i % 2 ? "#fff3e0" : (has("awning") ? "#2a9d8f" : "#b03a48"));
  }
  // big display window with book spines (difference: one spine colour)
  roundRect(g, 138, 292, 150, 86, 8, "#ffe9b8");
  const spineCols = ["#b03a48", "#2a6fa5", "#2e9e63", "#e8ae35", "#7b3fd4", "#e76f51", "#2a9d8f", "#c1663e"];
  for (let shelf = 0; shelf < 2; shelf++) {
    rect(g, 142, 326 + shelf * 40, 142, 5, "#8a5a33");
    for (let i = 0; i < 11; i++) {
      const col = shelf === 0 && i === 6 && has("spine") ? "#ffd166" : spineCols[(i + shelf * 3) % spineCols.length];
      rect(g, 146 + i * 12.5, 300 + shelf * 40 + (i % 3) * 2, 9.5, 26 - (i % 3) * 2, col);
    }
  }
  // door with a bell and a cat silhouette (difference: OPEN sign flips)
  roundRect(g, 306, 292, 58, 100, 10, "#2e4a3e");
  roundRect(g, 316, 304, 38, 44, 7, "#ffe9b8");
  signBoard(g, 335, 326, 44, 20, has("open") ? "#b03a48" : "#fff7e0",
    has("open") ? "CLOSED" : "OPEN", has("open") ? "#ffe9c9" : "#2e4a3e", 11);
  circle(g, 356, 364, 4, "#ffd166");
  // street, puddles with reflections (difference: a paper boat)
  rect(g, 0, 392, 580, 78, "#4c5872");
  for (let i = 0; i < 10; i++) ellipse(g, 30 + i * 60, 410 + (i % 2) * 30, 26, 6, "rgba(255,255,255,.10)");
  ellipse(g, 170, 432, 86, 15, "rgba(160,200,240,.5)");
  ellipse(g, 430, 444, 70, 13, "rgba(160,200,240,.45)");
  ellipse(g, 170, 430, 60, 9, "rgba(255,220,150,.35)");
  if (!has("paperboat")) {
    poly(g, [[196, 432], [214, 432], [208, 440], [202, 440]], "#ffffff");
    poly(g, [[205, 432], [205, 418], [214, 432]], "#f2f6ff");
  }
  ring(g, 120, 434, 12, "rgba(255,255,255,.55)", 2);
  ring(g, 452, 446, 10, "rgba(255,255,255,.5)", 2);
  // bicycle leaning by the shop (difference: basket flowers)
  const bike = (x, y) => {
    ring(g, x, y, 24, "#22283a", 4);
    ring(g, x + 74, y, 24, "#22283a", 4);
    line(g, x, y, x + 34, y - 30, "#b03a48", 4.5);
    line(g, x + 34, y - 30, x + 66, y - 32, "#b03a48", 4.5);
    line(g, x + 66, y - 32, x + 74, y, "#b03a48", 4.5);
    line(g, x + 34, y - 30, x + 40, y, "#b03a48", 4.5);
    line(g, x + 40, y, x, y, "#b03a48", 4.5);
    line(g, x + 30, y - 36, x + 40, y - 36, "#37424f", 5);
    line(g, x + 66, y - 32, x + 62, y - 44, "#37424f", 4);
    line(g, x + 52, y - 46, x + 72, y - 46, "#37424f", 4.5);
  };
  bike(404, 420);
  poly(g, [[462, 384], [494, 384], [488, 406], [468, 406]], "#a9744f");
  if (!has("basket")) {
    for (const [fx, fy, fc] of [[468, 380, "#ff8fab"], [480, 374, "#ffd166"], [490, 381, "#f2a7d8"]]) circle(g, fx, fy, 6.5, fc);
  }
  // umbrella pedestrian silhouette (difference: umbrella colour)
  const walker = (x, y, umbrella) => {
    ellipse(g, x, y + 52, 26, 6, "rgba(20,26,44,.35)");
    line(g, x, y + 50, x - 8, y + 22, "#2b3550", 7);
    line(g, x + 2, y + 50, x + 12, y + 24, "#2b3550", 7);
    poly(g, [[x - 13, y + 26], [x - 9, y - 14], [x + 13, y - 14], [x + 15, y + 26]], "#37507a");
    circle(g, x + 2, y - 24, 10, "#f2c49b");
    g.beginPath();
    g.arc(x + 2, y - 30, 40, Math.PI, 0);
    g.closePath();
    g.fillStyle = umbrella;
    g.fill();
    for (let i = 0; i < 5; i++) line(g, x + 2, y - 30, x - 38 + i * 20, y - 30 - Math.sin((i / 4) * Math.PI) * 36, "rgba(255,255,255,.45)", 2);
    line(g, x + 2, y - 70, x + 2, y - 78, "#37424f", 3.4);
    line(g, x + 12, y - 6, x + 20, y + 16, "#37507a", 6);
    roundRect(g, x + 14, y + 12, 18, 22, 4, "#e8ae35");
  };
  walker(66, 392, has("umbrella") ? "#2a9d8f" : "#ffd166");
  // lamp posts with warm halos (difference: one lamp out)
  const lamp = (x, lit) => {
    line(g, x, 448, x, 330, "#2b3550", 5);
    if (lit) circle(g, x, 318, 30, "rgba(255,214,120,.35)");
    circle(g, x, 318, 11, lit ? "#ffd98a" : "#6b7690");
    poly(g, [[x - 15, 310], [x, 296], [x + 15, 310]], "#2b3550");
  };
  lamp(104, true);
  lamp(524, !has("lamp"));
  // rain streaks (shared)
  const rain = rng(2024);
  g.strokeStyle = "rgba(220,235,255,.5)";
  g.lineWidth = 2;
  g.beginPath();
  for (let i = 0; i < 90; i++) {
    const x = rain() * 600 - 10;
    const y = rain() * 470;
    g.moveTo(x, y);
    g.lineTo(x - 5, y + 15);
  }
  g.stroke();
}

const rainyBookshop = {
  id: "rainy-bookshop", name: "Rainy Bookshop Street", tier: "Tricky", seconds: 125,
  blurb: "Puddles, paper boats and a window full of spines.",
  draw: drawRainyBookshop,
  differences: [
    D("attic", 249, 172, 32, "the attic window went dark"),
    D("shopsign", 249, 222, 52, "the shop sign changed"),
    D("awning", 200, 266, 46, "the awning stripes turned teal"),
    D("spine", 227, 312, 30, "one book spine turned gold"),
    D("open", 335, 326, 34, "the door sign flipped to CLOSED"),
    D("paperboat", 205, 430, 30, "the paper boat sailed away"),
    D("basket", 480, 388, 32, "the bicycle basket lost its flowers"),
    D("umbrella", 68, 348, 44, "the umbrella turned teal"),
    D("lamp", 524, 318, 34, "a street lamp went out"),
  ],
};

// ---------------------------------------------------- Greenhouse Observatory
function drawGreenhouseObservatory(g, has) {
  skyGradient(g, [[0, "#141c3d"], [0.55, "#24305e"], [1, "#33477e"]]);
  stars(g, 777, 110, 300);
  moon(g, 508, 70, 27, "#f6ecd2", "#1a2450");
  // ringed planet (difference: ring tilt / colour)
  circle(g, 96, 92, 26, "#e8b4d8");
  ellipse(g, 88, 84, 16, 9, "rgba(255,255,255,.35)", -0.4);
  g.beginPath();
  g.ellipse(96, 92, 48, has("planet") ? 9 : 15, has("planet") ? 0.5 : -0.32, 0, Math.PI * 2);
  g.strokeStyle = has("planet") ? "#7be0c3" : "#ffd166";
  g.lineWidth = 6;
  g.stroke();
  // comet (difference: tail length)
  circle(g, 330, 66, 7, "#eaf6ff");
  const tail = has("comet") ? 44 : 96;
  poly(g, [[330, 60], [330 - tail, 34], [330 - tail + 16, 52], [330, 72]], "rgba(170,220,255,.55)");
  sparkle(g, 196, 140, 11, "#fff3b0");
  sparkle(g, 452, 150, 9, "#cfe8ff");
  // hill and path
  ellipse(g, 290, 520, 430, 150, "#1e3a34");
  ellipse(g, 90, 500, 260, 110, "#265047");
  poly(g, [[262, 470], [282, 398], [306, 398], [330, 470]], "#cbb98f");
  // glass dome greenhouse
  const domeX = 292, domeY = 398, domeR = 148;
  g.beginPath();
  g.arc(domeX, domeY, domeR, Math.PI, 0);
  g.closePath();
  g.fillStyle = "rgba(150,220,210,.20)";
  g.fill();
  // plants inside the dome
  const plant = (x, y, s, color) => {
    rect(g, x - 13 * s, y - 16 * s, 26 * s, 16 * s, "#b06a42");
    for (let i = -2; i <= 2; i++) {
      g.beginPath();
      g.moveTo(x, y - 14 * s);
      g.quadraticCurveTo(x + i * 13 * s, y - 44 * s, x + i * 19 * s, y - (52 - Math.abs(i) * 8) * s);
      g.strokeStyle = color;
      g.lineWidth = 6 * s;
      g.lineCap = "round";
      g.stroke();
    }
  };
  plant(196, 396, 1.05, "#3fae6a");
  plant(392, 396, 0.95, "#2e9e63");
  plant(248, 398, 0.75, "#57c785");
  plant(344, 398, 0.7, "#3fae6a");
  // giant flower inside (difference: petal colour)
  line(g, 292, 398, 292, 336, "#2e9e63", 6);
  for (let p = 0; p < 8; p++) {
    const a = (p / 8) * Math.PI * 2;
    ellipse(g, 292 + Math.cos(a) * 21, 322 + Math.sin(a) * 21, 14, 9, has("bigflower") ? "#4cc9f0" : "#ff7b9c", a);
  }
  circle(g, 292, 322, 12, "#ffd166");
  circle(g, 292, 322, 6, "#e8ae35");
  // telescope poking through the dome slot (difference: tube colour)
  g.save();
  g.translate(368, 300);
  g.rotate(-0.62);
  roundRect(g, -14, -96, 28, 104, 10, has("telescope") ? "#b03a48" : "#c8a24a");
  rect(g, -17, -104, 34, 14, "#8d99ae");
  rect(g, -14, -40, 28, 10, "rgba(0,0,0,.25)");
  g.restore();
  line(g, 368, 308, 340, 398, "#5b6b82", 6);
  line(g, 368, 308, 398, 398, "#5b6b82", 6);
  line(g, 368, 308, 368, 398, "#46536a", 6);
  // dome ribs and rim (difference: a rib missing)
  g.beginPath();
  g.arc(domeX, domeY, domeR, Math.PI, 0);
  g.strokeStyle = "rgba(210,240,235,.85)";
  g.lineWidth = 5;
  g.stroke();
  for (let i = 1; i < 6; i++) {
    if (has("rib") && i === 4) continue;
    const a = Math.PI + (i / 6) * Math.PI;
    g.beginPath();
    g.ellipse(domeX, domeY, Math.abs(Math.cos(a)) * domeR, domeR, 0, Math.PI, 0);
    g.strokeStyle = "rgba(210,240,235,.45)";
    g.lineWidth = 3;
    g.stroke();
  }
  for (const rr of [52, 96, 128]) {
    g.beginPath();
    g.arc(domeX, domeY, rr, Math.PI, 0);
    g.strokeStyle = "rgba(210,240,235,.35)";
    g.lineWidth = 2.6;
    g.stroke();
  }
  rect(g, domeX - domeR - 8, domeY - 4, domeR * 2 + 16, 14, "#7a8aa5");
  rect(g, domeX - domeR - 8, domeY + 10, domeR * 2 + 16, 40, "#4a5a78");
  // door in the base (difference: door ajar with light)
  if (has("door")) {
    poly(g, [[276, 448], [276, 406], [312, 414], [312, 448]], "#ffe9a3");
    poly(g, [[276, 448], [276, 406], [296, 400], [296, 448]], "#2e4a3e");
  } else {
    roundRect(g, 276, 406, 36, 44, 8, "#2e4a3e");
    circle(g, 304, 430, 3.6, "#ffd166");
  }
  // string lights around the base (difference: one bulb dark)
  for (let i = 0; i < 11; i++) {
    const x = 152 + i * 28;
    const y = 414 + Math.sin((i / 10) * Math.PI) * 8;
    const dark = has("bulb") && i === 7;
    circle(g, x, y, dark ? 4 : 12, dark ? "rgba(0,0,0,0)" : "rgba(255,214,120,.30)");
    circle(g, x, y, 4.6, dark ? "#5a6478" : "#ffd98a");
  }
  // owl on a post (difference: eyes open/closed)
  rect(g, 84, 404, 8, 52, "#5e4632");
  ellipse(g, 88, 378, 21, 27, "#8a6a4a");
  ellipse(g, 88, 386, 14, 18, "#e8d5b5");
  poly(g, [[70, 360], [74, 344], [84, 356]], "#8a6a4a");
  poly(g, [[106, 360], [102, 344], [92, 356]], "#8a6a4a");
  if (has("owl")) {
    line(g, 74, 370, 84, 370, "#3a2a18", 3);
    line(g, 92, 370, 102, 370, "#3a2a18", 3);
  } else {
    circle(g, 79, 370, 6.5, "#ffffff");
    circle(g, 97, 370, 6.5, "#ffffff");
    circle(g, 79, 370, 3.2, "#22283a");
    circle(g, 97, 370, 3.2, "#22283a");
  }
  poly(g, [[84, 378], [92, 378], [88, 385]], "#e8ae35");
  // fireflies (difference: count in the left cluster)
  const firefly = (x, y) => {
    circle(g, x, y, 9, "rgba(255,240,150,.30)");
    circle(g, x, y, 3, "#fff3a0");
  };
  firefly(140, 330); firefly(118, 368); firefly(470, 340); firefly(500, 386); firefly(438, 300);
  if (!has("fireflies")) { firefly(158, 300); firefly(96, 316); }
  // telescope-side crates and a watering can
  crate(g, 452, 452, 40, "#7a6a52");
  crate(g, 486, 452, 34, "#8a7a5e");
  ellipse(g, 150, 446, 17, 13, "#2a9d8f");
  line(g, 164, 440, 184, 428, "#2a9d8f", 6);
  circle(g, 188, 426, 6, "#238276");
  grassTufts(g, 424, 40, 420, 466, "#2e7a5c");
  flowers(g, 515, 14, 430, 464, ["#f2a7d8", "#cdb4f6", "#ffffff"]);
}

const greenhouseObservatory = {
  id: "greenhouse-observatory", name: "Greenhouse Observatory", tier: "Expert", seconds: 120,
  blurb: "A glass dome, a brass telescope and one sleepy owl.",
  draw: drawGreenhouseObservatory,
  differences: [
    D("planet", 96, 92, 48, "the planet's ring changed"),
    D("comet", 282, 50, 42, "the comet's tail shrank"),
    D("bigflower", 292, 322, 40, "the giant flower turned blue"),
    D("telescope", 404, 244, 42, "the telescope turned red"),
    D("rib", 396, 300, 44, "a dome rib vanished"),
    D("door", 294, 428, 34, "the dome door opened"),
    D("bulb", 348, 420, 30, "a string bulb went dark"),
    D("owl", 88, 370, 34, "the owl closed its eyes"),
    D("fireflies", 128, 310, 38, "fireflies drifted away"),
  ],
};

// -------------------------------------------------------------- Harbor Dawn
function drawHarborDawn(g, has) {
  skyGradient(g, [[0, "#ffd9a0"], [0.45, "#ffb4a2"], [0.72, "#cdb4db"], [1, "#8ecae6"]]);
  sun(g, 292, 252, 40, "#fff3b0", "rgba(255,214,140,.5)");
  cloud(g, 110, 84, 0.95, "rgba(255,240,225,.92)");
  cloud(g, 470, 66, 0.8, "rgba(255,240,225,.88)");
  cloud(g, 330, 128, 0.6, "rgba(255,225,215,.85)");
  bird(g, 150, 150, 0.9, "#5a4a6b");
  bird(g, 196, 128, 0.7, "#5a4a6b");
  if (!has("gull")) bird(g, 428, 140, 0.85, "#5a4a6b"); // difference
  // distant headland
  poly(g, [[0, 300], [0, 252], [90, 226], [180, 258], [230, 300]], "rgba(90,74,107,.55)");
  poly(g, [[580, 300], [580, 240], [492, 218], [420, 256], [380, 300]], "rgba(90,74,107,.5)");
  // sea
  rect(g, 0, 296, 580, 174, "#2a7fa5");
  const seaGrad = g.createLinearGradient(0, 296, 0, 470);
  seaGrad.addColorStop(0, "rgba(255,200,150,.45)");
  seaGrad.addColorStop(0.4, "rgba(255,200,150,0)");
  g.fillStyle = seaGrad;
  g.fillRect(0, 296, 580, 174);
  // sun glitter path
  const glit = rng(88);
  for (let i = 0; i < 42; i++) {
    const y = 302 + glit() * 150;
    const spread = 14 + (y - 296) * 0.55;
    ellipse(g, 292 + (glit() - 0.5) * spread * 2, y, 7 + glit() * 15, 2.4, "rgba(255,230,170,.75)");
  }
  for (let i = 0; i < 26; i++) {
    const x = glit() * 580;
    const y = 306 + glit() * 150;
    g.beginPath();
    g.arc(x, y, 12 + glit() * 14, Math.PI * 1.1, Math.PI * 1.6);
    g.strokeStyle = "rgba(255,255,255,.4)";
    g.lineWidth = 2.4;
    g.stroke();
  }
  // lighthouse on rocks (differences: stripe colour, lamp)
  poly(g, [[36, 380], [66, 330], [128, 330], [156, 380], [140, 402], [52, 402]], "#5b6b82");
  poly(g, [[66, 352], [96, 322], [126, 352]], "#6d7f9a");
  const lh = (x, y) => {
    poly(g, [[x - 22, y], [x - 15, y - 108], [x + 15, y - 108], [x + 22, y]], "#ffffff");
    poly(g, [[x - 20, y - 30], [x - 18, y - 58], [x + 18, y - 58], [x + 20, y - 30]], has("lighthousestripe") ? "#2a9d8f" : "#e63946");
    poly(g, [[x - 16, y - 84], [x - 15, y - 108], [x + 15, y - 108], [x + 16, y - 84]], has("lighthousestripe") ? "#2a9d8f" : "#e63946");
    rect(g, x - 19, y - 116, 38, 9, "#37424f");
    roundRect(g, x - 13, y - 140, 26, 25, 5, has("lighthouselamp") ? "#8d99ae" : "#ffe66d");
    if (!has("lighthouselamp")) {
      poly(g, [[x + 13, y - 140], [x + 150, y - 168], [x + 150, y - 104], [x + 13, y - 116]], "rgba(255,230,140,.30)");
    }
    poly(g, [[x - 17, y - 140], [x, y - 160], [x + 17, y - 140]], "#37424f");
    roundRect(g, x - 8, y - 26, 16, 26, 7, "#37424f");
    circle(g, x, y - 70, 6, "#37424f");
  };
  lh(96, 348);
  // boats (differences: sail patch, flag, boat missing)
  boat(g, 250, 352, 1.05, "#8a5a33", "#ffffff", "#ff5964");
  // sail patch
  poly(g, [[262, 316], [282, 330], [262, 336]], has("sailpatch") ? "#ffd166" : "#4cc9f0");
  boat(g, 420, 378, 0.9, "#2e6f8e", "#fff3e0", has("boatflag") ? "#9b5de5" : "#2a9d8f");
  if (!has("smallboat")) boat(g, 520, 330, 0.58, "#b03a48", "#ffffff", "#ffd166");
  // reflections under boats
  ellipse(g, 250, 386, 52, 7, "rgba(255,255,255,.28)");
  ellipse(g, 420, 408, 46, 6, "rgba(255,255,255,.25)");
  // buoys (difference: buoy colour)
  const buoy = (x, y, color) => {
    poly(g, [[x - 13, y], [x, y - 26], [x + 13, y]], color);
    rect(g, x - 13, y - 4, 26, 6, "#ffffff");
    circle(g, x, y - 30, 5, "#ffd166");
    ellipse(g, x, y + 6, 18, 4, "rgba(255,255,255,.4)");
  };
  buoy(180, 424, has("buoy") ? "#9b5de5" : "#e63946");
  buoy(492, 438, "#ff8c42");
  // dock foreground with crates, barrels, rope
  rect(g, 0, 428, 250, 14, "#7a5a3e");
  for (let i = 0; i < 6; i++) rect(g, 8 + i * 42, 428, 5, 14, "rgba(60,40,20,.5)");
  rect(g, 24, 442, 12, 28, "#5e4632");
  rect(g, 204, 442, 12, 28, "#5e4632");
  crate(g, 36, 428, 42);
  crate(g, 82, 428, 34, "#9c6b42");
  crate(g, 52, 386, 32, "#b98a5e");
  const barrel = (x, y, s) => {
    ellipse(g, x, y - 34 * s, 17 * s, 6 * s, "#a9744f");
    poly(g, [[x - 17 * s, y - 34 * s], [x - 20 * s, y - 17 * s], [x - 17 * s, y], [x + 17 * s, y], [x + 20 * s, y - 17 * s], [x + 17 * s, y - 34 * s]], "#8a5a33");
    line(g, x - 19 * s, y - 24 * s, x + 19 * s, y - 24 * s, "#5b6b82", 3.4 * s);
    line(g, x - 19 * s, y - 10 * s, x + 19 * s, y - 10 * s, "#5b6b82", 3.4 * s);
  };
  barrel(148, 428, 1);
  barrel(188, 428, 0.85);
  // coiled rope (difference: coil rings)
  ring(g, 228, 420, 15, "#cbb98f", 5);
  ring(g, 228, 420, 8, "#b8a276", 4);
  if (!has("rope")) ring(g, 228, 420, 21, "#d8c9a3", 4);
  // pelican on a post (difference: beak pouch colour)
  rect(g, 540, 402, 10, 52, "#5e4632");
  ellipse(g, 545, 384, 24, 16, "#ffffff");
  poly(g, [[524, 388], [500, 376], [526, 374]], "#e8eef4");
  g.beginPath();
  g.moveTo(560, 376);
  g.quadraticCurveTo(574, 356, 566, 340);
  g.strokeStyle = "#ffffff";
  g.lineWidth = 11;
  g.lineCap = "round";
  g.stroke();
  circle(g, 566, 336, 10, "#ffffff");
  poly(g, [[572, 332], [606, 344], [574, 348]], "#ff9e5e");
  poly(g, [[574, 342], [600, 346], [576, 356]], has("pelican") ? "#4cc9f0" : "#ffb4a2");
  circle(g, 569, 333, 2.6, "#22283a");
  line(g, 540, 398, 540, 406, "#ff9e5e", 4);
  line(g, 552, 398, 552, 406, "#ff9e5e", 4);
}

const harborDawn = {
  id: "harbor-dawn", name: "Harbor at Dawn", tier: "Expert", seconds: 115,
  blurb: "First light, a lighthouse beam and a very patient pelican.",
  draw: drawHarborDawn,
  differences: [
    D("gull", 428, 140, 32, "a gull flew off"),
    D("lighthousestripe", 96, 304, 40, "the lighthouse stripes turned teal"),
    D("lighthouselamp", 150, 222, 52, "the lighthouse lamp went out"),
    D("sailpatch", 270, 326, 32, "the sail patch turned gold"),
    D("boatflag", 438, 318, 32, "a boat flag turned violet"),
    D("smallboat", 520, 330, 40, "the small boat sailed away"),
    D("buoy", 180, 410, 32, "a buoy turned violet"),
    D("rope", 228, 420, 32, "the rope coil shrank"),
    D("pelican", 562, 348, 34, "the pelican's pouch turned blue"),
  ],
};

// ------------------------------------------------------------ Mushroom Hollow
function drawMushroomHollow(g, has) {
  skyGradient(g, [[0, "#2b4a5e"], [0.55, "#3d6b6b"], [1, "#5e8f6e"]]);
  stars(g, 314, 40, 170, "#dff5e3");
  moon(g, 84, 70, 24, "#eaf6e0", "#2f5064");
  // giant background mushrooms silhouettes
  const shroom = (x, y, s, cap, spots = true, spotColor = "#ffffff") => {
    poly(g, [[x - 16 * s, y], [x - 10 * s, y - 74 * s], [x + 10 * s, y - 74 * s], [x + 16 * s, y]], "#f2e4c8");
    g.beginPath();
    g.arc(x, y - 72 * s, 52 * s, Math.PI, 0);
    g.closePath();
    g.fillStyle = cap;
    g.fill();
    ellipse(g, x, y - 72 * s, 52 * s, 10 * s, "rgba(0,0,0,.14)");
    if (spots) {
      for (const [dx, dy, r2] of [[-30, -96, 9], [4, -112, 11], [32, -92, 8], [-8, -84, 6], [20, -104, 6]]) {
        ellipse(g, x + dx * s, y + dy * s, r2 * s, r2 * 0.72 * s, spotColor);
      }
    }
  };
  shroom(70, 330, 1.15, "rgba(70,110,110,.65)", false);
  shroom(520, 320, 1.0, "rgba(70,110,110,.6)", false);
  shroom(300, 300, 0.8, "rgba(80,120,115,.5)", false);
  // forest floor
  ellipse(g, 290, 520, 430, 150, "#3d7a4a");
  ellipse(g, 80, 500, 250, 105, "#478a54");
  ellipse(g, 510, 505, 250, 110, "#357045");
  // pond with lily pads (difference: lily flower)
  ellipse(g, 400, 432, 118, 32, "#3e8fa8");
  ellipse(g, 400, 426, 104, 25, "#57aec4");
  ellipse(g, 362, 420, 40, 8, "rgba(255,255,255,.4)");
  const lily = (x, y, s) => {
    g.beginPath();
    g.arc(x, y, 17 * s, 0.5, Math.PI * 2 - 0.5);
    g.lineTo(x, y);
    g.closePath();
    g.fillStyle = "#2e9e63";
    g.fill();
  };
  lily(340, 430, 1);
  lily(452, 438, 0.85);
  lily(402, 448, 0.7);
  if (!has("lilyflower")) {
    for (let p = 0; p < 6; p++) {
      const a = (p / 6) * Math.PI * 2;
      ellipse(g, 340 + Math.cos(a) * 8, 424 + Math.sin(a) * 6, 7, 5, "#f2a7d8", a);
    }
    circle(g, 340, 424, 4.5, "#ffd166");
  }
  // hero mushroom house (differences: cap colour spots, door, window)
  shroom(168, 428, 1.5, has("capcolor") ? "#7b3fd4" : "#e63946");
  roundRect(g, 150, 372, 38, 56, 16, has("shroomdoor") ? "#2a9d8f" : "#7a4a2b");
  circle(g, 180, 402, 4, "#ffd166");
  circle(g, 132, 356, 13, "#5e4632");
  circle(g, 132, 356, 10, has("shroomwindow") ? "#8fb6d9" : "#ffe9a3");
  line(g, 132, 346, 132, 366, "#5e4632", 2.6);
  line(g, 122, 356, 142, 356, "#5e4632", 2.6);
  // chimney on the cap with smoke rings (difference: smoke)
  rect(g, 206, 292, 15, 30, "#8d99ae");
  if (!has("smoke")) {
    ring(g, 216, 278, 9, "rgba(255,255,255,.8)", 3.4);
    ring(g, 228, 256, 12, "rgba(255,255,255,.6)", 3.4);
    ring(g, 244, 230, 15, "rgba(255,255,255,.45)", 3.4);
  }
  // smaller mushroom houses
  shroom(452, 402, 0.92, "#ff8c42");
  roundRect(g, 440, 362, 26, 40, 12, "#7a4a2b");
  circle(g, 478, 350, 9, "#ffe9a3");
  shroom(66, 448, 0.66, "#4cc9f0");
  roundRect(g, 57, 420, 19, 28, 9, "#5e3a1e");
  // toadstool cluster (difference: one toadstool missing)
  shroom(262, 452, 0.42, "#e63946");
  shroom(296, 458, 0.34, "#ff8c42");
  if (!has("toadstool")) shroom(330, 450, 0.38, "#9b5de5");
  // frog on a stone (difference: crown)
  ellipse(g, 500, 458, 34, 12, "#7a8aa5");
  ellipse(g, 500, 436, 24, 18, "#57cc5e");
  ellipse(g, 500, 444, 15, 11, "#d8f5c8");
  circle(g, 488, 420, 8, "#57cc5e");
  circle(g, 512, 420, 8, "#57cc5e");
  circle(g, 488, 420, 4.6, "#ffffff");
  circle(g, 512, 420, 4.6, "#ffffff");
  circle(g, 488, 421, 2.4, "#22283a");
  circle(g, 512, 421, 2.4, "#22283a");
  g.beginPath();
  g.arc(500, 434, 12, 0.3, Math.PI - 0.3);
  g.strokeStyle = "#2e7a3a";
  g.lineWidth = 2.6;
  g.stroke();
  circle(g, 482, 436, 5, "rgba(255,150,150,.6)");
  circle(g, 518, 436, 5, "rgba(255,150,150,.6)");
  if (!has("crown")) {
    poly(g, [[486, 414], [490, 400], [497, 410], [502, 398], [508, 410], [514, 400], [516, 414]], "#ffd166");
    circle(g, 501, 408, 3, "#ff5964");
  }
  // snail with a spiral shell (difference: shell colour)
  ellipse(g, 96, 462, 34, 11, "#a8d8a8");
  circle(g, 126, 450, 10, "#a8d8a8");
  line(g, 130, 442, 138, 428, "#a8d8a8", 4);
  line(g, 122, 442, 124, 426, "#a8d8a8", 4);
  circle(g, 139, 427, 4, "#22283a");
  circle(g, 124, 425, 4, "#22283a");
  circle(g, 88, 438, 24, has("snail") ? "#4cc9f0" : "#ff9e5e");
  ring(g, 88, 438, 16, "rgba(120,60,20,.55)", 4);
  ring(g, 88, 438, 8.5, "rgba(120,60,20,.55)", 3.6);
  circle(g, 88, 438, 3.4, "rgba(120,60,20,.7)");
  // hanging lanterns from a branch (difference: one lantern colour)
  g.beginPath();
  g.moveTo(580, 96);
  g.quadraticCurveTo(470, 130, 380, 108);
  g.strokeStyle = "#3a2c20";
  g.lineWidth = 10;
  g.lineCap = "round";
  g.stroke();
  for (const [lx, ly] of [[540, 118], [486, 132], [432, 128]]) {
    line(g, lx, ly - 14, lx, ly + 4, "#3a2c20", 3);
    lantern(g, lx, ly + 24, 0.78, lx === 486 && has("lantern") ? "#7be0c3" : "#ffb703");
  }
  // fireflies everywhere (difference: a bright one near the pond)
  const ff = rng(606);
  for (let i = 0; i < 26; i++) {
    const x = ff() * 580;
    const y = 180 + ff() * 250;
    circle(g, x, y, 7, "rgba(255,240,150,.22)");
    circle(g, x, y, 2.4, "#fff3a0");
  }
  if (!has("firefly")) {
    circle(g, 372, 392, 15, "rgba(255,240,150,.4)");
    circle(g, 372, 392, 4.6, "#fff8c0");
    sparkle(g, 372, 392, 13, "#fff3a0");
  }
  grassTufts(g, 909, 56, 380, 466, "#2e7a4a");
  flowers(g, 111, 20, 420, 464, ["#f2a7d8", "#ffd166", "#cdb4f6", "#ffffff"]);
}

const mushroomHollow = {
  id: "mushroom-hollow", name: "Mushroom Hollow", tier: "Expert", seconds: 110,
  blurb: "Toadstool cottages, a crowned frog and firefly weather.",
  draw: drawMushroomHollow,
  differences: [
    D("lilyflower", 340, 424, 30, "the lily flower closed"),
    D("capcolor", 168, 280, 54, "the big cap turned violet"),
    D("shroomdoor", 169, 400, 36, "the cottage door turned teal"),
    D("shroomwindow", 132, 356, 30, "a cottage window went dark"),
    D("smoke", 228, 254, 40, "the chimney rings vanished"),
    D("toadstool", 330, 424, 34, "a toadstool vanished"),
    D("crown", 501, 406, 30, "the frog lost its crown"),
    D("snail", 88, 438, 36, "the snail shell turned blue"),
    D("lantern", 486, 156, 36, "a hanging lantern turned mint"),
  ],
};

// --------------------------------------------------------- Aurora Ice Village
function drawAuroraIceVillage(g, has) {
  skyGradient(g, [[0, "#0d1b3e"], [0.55, "#1b2f5e"], [1, "#2c4a7c"]]);
  stars(g, 2026, 130, 300);
  moon(g, 84, 72, 26, "#f6ecd2", "#12224c");
  // aurora ribbons (difference: a ribbon colour)
  const ribbon = (y0, amp, color, alpha) => {
    g.beginPath();
    g.moveTo(-10, y0);
    for (let x = 0; x <= 590; x += 30) g.lineTo(x, y0 + Math.sin(x / 90) * amp);
    for (let x = 590; x >= -10; x -= 30) g.lineTo(x, y0 + 54 + Math.sin(x / 90 + 0.7) * amp);
    g.closePath();
    g.globalAlpha = alpha;
    g.fillStyle = color;
    g.fill();
    g.globalAlpha = 1;
  };
  ribbon(38, 20, "#3dffb0", 0.30);
  ribbon(84, 26, has("aurora") ? "#ff7bd5" : "#3dc6ff", 0.24);
  ribbon(128, 18, "#7b6bff", 0.20);
  // snowy hills and frozen lake
  ellipse(g, 80, 470, 330, 160, "#dcecfa");
  ellipse(g, 520, 480, 330, 170, "#cfe4f7");
  ellipse(g, 292, 446, 196, 42, "#a8d8f0");
  ellipse(g, 292, 440, 178, 34, "#c2e8fa");
  // skate marks on the ice
  g.beginPath();
  g.arc(250, 442, 52, Math.PI * 1.05, Math.PI * 1.75);
  g.strokeStyle = "rgba(255,255,255,.8)";
  g.lineWidth = 2.6;
  g.stroke();
  g.beginPath();
  g.arc(340, 448, 40, Math.PI * 1.15, Math.PI * 1.9);
  g.stroke();
  // igloo (differences: block lines / door glow)
  const igloo = (x, y, s, doorLit = true) => {
    g.beginPath();
    g.arc(x, y, 62 * s, Math.PI, 0);
    g.closePath();
    g.fillStyle = "#f4faff";
    g.fill();
    g.strokeStyle = "rgba(140,180,220,.7)";
    g.lineWidth = 2.6;
    for (const rr of [24, 42]) {
      g.beginPath();
      g.arc(x, y, rr * s, Math.PI, 0);
      g.stroke();
    }
    for (let i = 1; i < 6; i++) {
      const a = Math.PI + (i / 6) * Math.PI;
      line(g, x + Math.cos(a) * 24 * s, y + Math.sin(a) * 24 * s, x + Math.cos(a) * 62 * s, y + Math.sin(a) * 62 * s, "rgba(140,180,220,.6)", 2.4);
    }
    g.beginPath();
    g.arc(x, y, 19 * s, Math.PI, 0);
    g.closePath();
    g.fillStyle = doorLit ? "#ffd98a" : "#7fa8c9";
    g.fill();
  };
  igloo(112, 402, 1.05, !has("igloo"));
  igloo(486, 388, 0.72);
  // cabins with lit windows (difference: window count lit)
  house(g, 196, 402, 104, 76, "#8a5a3e", "#5e3a26", "#4a2c1a", "#ffe9a3");
  if (has("cabinwindow")) rect(g, 210, 348, 20, 24, "#5b7a9e");
  house(g, 372, 396, 92, 68, "#7a4a63", "#4e2e40", "#3a2230", "#ffe9a3");
  // smoke from the left cabin (difference)
  rect(g, 272, 300, 14, 30, "#8d99ae");
  if (!has("smoke")) {
    circle(g, 280, 288, 9, "rgba(255,255,255,.85)");
    circle(g, 290, 268, 12, "rgba(255,255,255,.65)");
    circle(g, 304, 244, 15, "rgba(255,255,255,.45)");
  }
  // pines with snow and string lights (difference: star on top)
  const snowyPine = (x, y, s) => {
    pineTree(g, x, y, s, "#14503e", "#1e6b52");
    poly(g, [[x, y - 92 * s], [x - 13 * s, y - 66 * s], [x + 13 * s, y - 66 * s]], "#ffffff");
    ellipse(g, x - 15 * s, y - 40 * s, 12 * s, 5 * s, "#ffffff");
    ellipse(g, x + 14 * s, y - 24 * s, 11 * s, 5 * s, "#ffffff");
  };
  snowyPine(36, 452, 1.0);
  snowyPine(548, 448, 1.05);
  snowyPine(322, 392, 0.78);
  if (!has("treestar")) sparkle(g, 322, 314, 13, "#ffd166");
  const bulbCols = ["#ff5964", "#ffd166", "#3dffb0", "#4cc9f0", "#f2a7d8"];
  for (let i = 0; i < 9; i++) {
    const t = i / 8;
    circle(g, 322 + (t - 0.5) * 64, 332 + t * 48 + Math.sin(t * Math.PI) * 6, 4, bulbCols[i % 5]);
  }
  // penguins on the ice (differences: scarf, one penguin missing)
  const penguin = (x, y, s, scarf = null) => {
    shadow(g, x, y + 4, 20 * s, 5);
    ellipse(g, x, y - 26 * s, 19 * s, 27 * s, "#2b3550");
    ellipse(g, x, y - 20 * s, 12.5 * s, 19 * s, "#ffffff");
    circle(g, x - 6 * s, y - 44 * s, 3 * s, "#ffffff");
    circle(g, x + 6 * s, y - 44 * s, 3 * s, "#ffffff");
    circle(g, x - 6 * s, y - 44 * s, 1.6 * s, "#22283a");
    circle(g, x + 6 * s, y - 44 * s, 1.6 * s, "#22283a");
    poly(g, [[x - 4 * s, y - 39 * s], [x + 4 * s, y - 39 * s], [x, y - 33 * s]], "#ff9e5e");
    ellipse(g, x - 20 * s, y - 26 * s, 6 * s, 15 * s, "#2b3550", 0.5);
    ellipse(g, x + 20 * s, y - 26 * s, 6 * s, 15 * s, "#2b3550", -0.5);
    ellipse(g, x - 9 * s, y + 1, 8 * s, 3.6 * s, "#ff9e5e");
    ellipse(g, x + 9 * s, y + 1, 8 * s, 3.6 * s, "#ff9e5e");
    if (scarf) {
      roundRect(g, x - 13 * s, y - 36 * s, 26 * s, 8 * s, 4 * s, scarf);
      rect(g, x + 6 * s, y - 30 * s, 8 * s, 18 * s, scarf);
    }
  };
  penguin(232, 452, 1, has("scarf") ? "#2a9d8f" : "#ff5964");
  penguin(292, 462, 0.78);
  if (!has("penguin")) penguin(352, 450, 0.9, "#ffd166");
  // sled with gifts (difference: gift colour)
  line(g, 420, 456, 492, 456, "#b03a48", 5);
  g.beginPath();
  g.arc(492, 450, 9, -Math.PI / 2, Math.PI * 0.4);
  g.strokeStyle = "#b03a48";
  g.lineWidth = 5;
  g.stroke();
  rect(g, 426, 438, 58, 7, "#8a5a33");
  line(g, 434, 445, 434, 456, "#8a5a33", 4);
  line(g, 476, 445, 476, 456, "#8a5a33", 4);
  const gift = (x, y, s, body, ribbonCol) => {
    rect(g, x, y - s, s, s, body);
    rect(g, x + s / 2 - 3, y - s, 6, s, ribbonCol);
    rect(g, x, y - s / 2 - 3, s, 6, ribbonCol);
    ellipse(g, x + s / 2 - 7, y - s - 4, 7, 4.5, ribbonCol, -0.5);
    ellipse(g, x + s / 2 + 7, y - s - 4, 7, 4.5, ribbonCol, 0.5);
  };
  gift(432, 438, 30, has("gift") ? "#2a9d8f" : "#b03a48", "#ffd166");
  gift(464, 438, 22, "#4a6fa5", "#ffffff");
  // lantern path lights (difference: one dark)
  for (let i = 0; i < 4; i++) {
    const x = 160 + i * 84;
    const dark = has("pathlight") && i === 2;
    line(g, x, 470, x, 446, "#5b6b82", 4);
    if (!dark) circle(g, x, 440, 15, "rgba(255,214,120,.35)");
    circle(g, x, 440, 6.5, dark ? "#6b7690" : "#ffd98a");
  }
  // falling snow
  const snow = rng(1357);
  for (let i = 0; i < 80; i++) circle(g, snow() * 580, snow() * 450, 1.3 + snow() * 2.4, "rgba(255,255,255,.9)");
}

const auroraIceVillage = {
  id: "aurora-ice-village", name: "Aurora Ice Village", tier: "Expert", seconds: 105,
  blurb: "Penguins, gift sleds and ribbons of polar light.",
  draw: drawAuroraIceVillage,
  differences: [
    D("aurora", 290, 112, 44, "an aurora ribbon turned pink"),
    D("igloo", 112, 384, 40, "the igloo door went dark"),
    D("cabinwindow", 220, 360, 32, "a cabin window went dark"),
    D("smoke", 290, 266, 40, "the cabin smoke stopped"),
    D("treestar", 322, 314, 30, "the pine-top star vanished"),
    D("scarf", 232, 420, 34, "a penguin scarf turned teal"),
    D("penguin", 352, 424, 38, "a penguin waddled away"),
    D("gift", 447, 424, 34, "a gift turned teal"),
    D("pathlight", 328, 440, 30, "a path light went out"),
  ],
};

export const SCENES_B = [rainyBookshop, greenhouseObservatory, harborDawn, mushroomHollow, auroraIceVillage];
