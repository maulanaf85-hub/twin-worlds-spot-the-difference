// particles.js — confetti bursts, sparkle trails and floating score popups.
const particles = [];
const popups = [];
const CONFETTI = ["#ffd166", "#ff5964", "#3dffb0", "#4cc9f0", "#f2a7d8", "#ffffff"];

export function burst(x, y, count = 26, power = 1) {
  for (let i = 0; i < count; i++) {
    const angle = Math.random() * Math.PI * 2;
    const speed = (60 + Math.random() * 230) * power;
    particles.push({
      x, y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 90 * power,
      life: 0,
      ttl: 0.65 + Math.random() * 0.75,
      size: 3 + Math.random() * 5,
      color: CONFETTI[i % CONFETTI.length],
      spin: Math.random() * Math.PI * 2,
      spinRate: (Math.random() - 0.5) * 14,
      round: Math.random() > 0.55,
    });
  }
}

export function sparkleTrail(x, y) {
  particles.push({
    x: x + (Math.random() - 0.5) * 14,
    y: y + (Math.random() - 0.5) * 14,
    vx: (Math.random() - 0.5) * 24,
    vy: -26 - Math.random() * 30,
    life: 0,
    ttl: 0.55 + Math.random() * 0.4,
    size: 2.4 + Math.random() * 3.2,
    color: "#fff3a0",
    spin: Math.random() * Math.PI,
    spinRate: 3,
    round: false,
    star: true,
  });
}

export function popup(x, y, text, color = "#ffd166", size = 26) {
  popups.push({ x, y, text, color, size, life: 0, ttl: 1.25 });
}

export function clearParticles() {
  particles.length = 0;
  popups.length = 0;
}

export function updateParticles(dt) {
  for (let i = particles.length - 1; i >= 0; i--) {
    const p = particles[i];
    p.life += dt;
    if (p.life >= p.ttl) {
      particles.splice(i, 1);
      continue;
    }
    p.vy += 430 * dt;
    p.vx *= 1 - 1.7 * dt;
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    p.spin += p.spinRate * dt;
  }
  for (let i = popups.length - 1; i >= 0; i--) {
    const p = popups[i];
    p.life += dt;
    p.y -= 44 * dt;
    if (p.life >= p.ttl) popups.splice(i, 1);
  }
}

export function drawParticles(g) {
  for (const p of particles) {
    const fade = 1 - p.life / p.ttl;
    g.save();
    g.globalAlpha = Math.min(1, fade * 1.6);
    g.translate(p.x, p.y);
    g.rotate(p.spin);
    g.fillStyle = p.color;
    if (p.star) {
      const s = p.size * 2.1;
      g.beginPath();
      g.moveTo(0, -s);
      g.lineTo(s * 0.3, -s * 0.3);
      g.lineTo(s, 0);
      g.lineTo(s * 0.3, s * 0.3);
      g.lineTo(0, s);
      g.lineTo(-s * 0.3, s * 0.3);
      g.lineTo(-s, 0);
      g.lineTo(-s * 0.3, -s * 0.3);
      g.closePath();
      g.fill();
    } else if (p.round) {
      g.beginPath();
      g.arc(0, 0, p.size * 0.55, 0, Math.PI * 2);
      g.fill();
    } else {
      g.fillRect(-p.size / 2, -p.size / 3, p.size, p.size * 0.66);
    }
    g.restore();
  }
  g.textAlign = "center";
  g.textBaseline = "middle";
  for (const p of popups) {
    const t = p.life / p.ttl;
    const scale = t < 0.18 ? 0.6 + (t / 0.18) * 0.55 : 1.15 - Math.max(0, t - 0.18) * 0.18;
    g.save();
    g.globalAlpha = t > 0.7 ? 1 - (t - 0.7) / 0.3 : 1;
    g.translate(p.x, p.y);
    g.scale(scale, scale);
    g.font = `900 ${p.size}px "Segoe UI", system-ui, sans-serif`;
    g.lineWidth = 5;
    g.strokeStyle = "rgba(16,22,44,.85)";
    g.strokeText(p.text, 0, 0);
    g.fillStyle = p.color;
    g.fillText(p.text, 0, 0);
    g.restore();
  }
}
