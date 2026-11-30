const area = document.getElementById("heart-area");
const canvas = document.createElement("canvas");
const ctx = canvas.getContext("2d");
area.appendChild(canvas);

const W = 800;
const H = 600;
let time = 0;
let width = 800;
let height = 600;
let dpr = 1;

function resize() {
  const rect = area.getBoundingClientRect();
  width = Math.max(280, rect.width);
  height = Math.max(260, rect.height);
  dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.round(width * dpr);
  canvas.height = Math.round(height * dpr);
  ctx.setTransform(canvas.width / W, 0, 0, canvas.height / H, 0, 0);
}
window.addEventListener("resize", resize);
resize();

const stars = Array.from({ length: 125 }, () => ({
  x: Math.random() * W,
  y: Math.random() * H,
  r: 0.7 + Math.random() * 1.7,
  phase: Math.random() * Math.PI * 2,
  shine: Math.random() > 0.78
}));

const tinyHearts = Array.from({ length: 25 }, () => ({
  x: 35 + Math.random() * (W - 70),
  y: Math.random() * H,
  size: 7 + Math.random() * 11,
  speed: 0.12 + Math.random() * 0.28,
  phase: Math.random() * Math.PI * 2,
  alpha: 0.3 + Math.random() * 0.45
}));

function heartPath(size) {
  ctx.beginPath();
  ctx.moveTo(0, size * 0.92);
  ctx.bezierCurveTo(-size * 0.12, size * 0.78, -size * 1.02, size * 0.12, -size * 1.02, -size * 0.38);
  ctx.bezierCurveTo(-size * 1.02, -size * 1.02, -size * 0.20, -size * 1.12, 0, -size * 0.56);
  ctx.bezierCurveTo(size * 0.20, -size * 1.12, size * 1.02, -size * 1.02, size * 1.02, -size * 0.38);
  ctx.bezierCurveTo(size * 1.02, size * 0.12, size * 0.12, size * 0.78, 0, size * 0.92);
  ctx.closePath();
}

function drawHeart(x, y, size, pulse) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(pulse, pulse);
  heartPath(size);

  ctx.shadowColor = "rgba(133, 15, 65, .45)";
  ctx.shadowBlur = 30;
  ctx.shadowOffsetY = 12;
  const fill = ctx.createLinearGradient(-size, -size, size, size);
  fill.addColorStop(0, "#ffd9e6");
  fill.addColorStop(0.25, "#ff9cbd");
  fill.addColorStop(0.55, "#f64b87");
  fill.addColorStop(0.82, "#df245f");
  fill.addColorStop(1, "#a90f4b");
  ctx.fillStyle = fill;
  ctx.fill();

  ctx.shadowColor = "rgba(255, 80, 145, .8)";
  ctx.shadowBlur = 24;
  ctx.shadowOffsetY = 0;
  ctx.strokeStyle = "rgba(255, 225, 238, .82)";
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.shadowBlur = 0;
  ctx.beginPath();
  ctx.ellipse(-size * 0.39, -size * 0.58, size * 0.12, size * 0.25, -0.45, 0, Math.PI * 2);
  ctx.fillStyle = "rgba(255,255,255,.23)";
  ctx.fill();
  ctx.restore();
}

function drawTinyHeart(x, y, size, alpha) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(size / 30, size / 30);
  ctx.globalAlpha = alpha;
  heartPath(30);
  ctx.fillStyle = "#ffe0eb";
  ctx.shadowColor = "#ff80aa";
  ctx.shadowBlur = 12;
  ctx.fill();
  ctx.restore();
}

function drawStars() {
  for (const star of stars) {
    const a = 0.28 + (Math.sin(time * 1.8 + star.phase) + 1) * 0.28;
    ctx.beginPath();
    ctx.arc(star.x, star.y, star.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(255,248,252,${a})`;
    ctx.shadowColor = "#fff1f7";
    ctx.shadowBlur = star.shine ? 13 : 5;
    ctx.fill();

    if (star.shine) {
      ctx.strokeStyle = `rgba(255,245,250,${a * 0.8})`;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(star.x - 5, star.y);
      ctx.lineTo(star.x + 5, star.y);
      ctx.moveTo(star.x, star.y - 5);
      ctx.lineTo(star.x, star.y + 5);
      ctx.stroke();
    }
  }
  ctx.shadowBlur = 0;
}

function animate() {
  ctx.clearRect(0, 0, W, H);
  time += 0.025;
  drawStars();

  for (const heart of tinyHearts) {
    heart.y -= heart.speed;
    if (heart.y < -30) {
      heart.y = H + 25;
      heart.x = 25 + Math.random() * (W - 50);
    }
    drawTinyHeart(
      heart.x + Math.sin(time + heart.phase) * 8,
      heart.y,
      heart.size,
      heart.alpha
    );
  }

  const pulse = 1 + Math.sin(time * 2.2) * 0.025;
  drawHeart(400, 310, 190, pulse);
  requestAnimationFrame(animate);
}

animate();

const noticeScreen = document.getElementById("notice-screen");
const surprise = document.getElementById("surprise");
document.getElementById("open-surprise").addEventListener("click", () => {
  noticeScreen.hidden = true;
  surprise.hidden = false;
  document.body.style.overflow = "auto";
});
