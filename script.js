const canvas = document.getElementById("starfield");
const ctx = canvas.getContext("2d");

let stars = [];
let nebulas = [];
let shootingStars = [];
let time = 0;

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  createStars();
  createNebulas();
}

function createStars() {
  stars = [];

  for (let i = 0; i < 260; i++) {
    stars.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      radius: Math.random() * 1.7 + 0.2,
      speed: Math.random() * 0.18 + 0.03,
      opacity: Math.random() * 0.8 + 0.2,
      twinkleSpeed: Math.random() * 0.025 + 0.005,
      twinkleDirection: Math.random() > 0.5 ? 1 : -1
    });
  }
}

function createNebulas() {
  nebulas = [
    {
      x: canvas.width * 0.2,
      y: canvas.height * 0.3,
      radius: canvas.width * 0.35,
      color: "rgba(56, 189, 248, 0.18)",
      driftX: 0.08,
      driftY: 0.03
    },
    {
      x: canvas.width * 0.72,
      y: canvas.height * 0.25,
      radius: canvas.width * 0.32,
      color: "rgba(139, 92, 246, 0.22)",
      driftX: -0.05,
      driftY: 0.04
    },
    {
      x: canvas.width * 0.55,
      y: canvas.height * 0.78,
      radius: canvas.width * 0.28,
      color: "rgba(225, 29, 72, 0.14)",
      driftX: 0.04,
      driftY: -0.03
    }
  ];
}

function drawNebulas() {
  time += 0.005;

  for (const nebula of nebulas) {
    const pulse = Math.sin(time + nebula.radius * 0.001) * 0.04;

    const gradient = ctx.createRadialGradient(
      nebula.x,
      nebula.y,
      0,
      nebula.x,
      nebula.y,
      nebula.radius
    );

    gradient.addColorStop(0, nebula.color);
    gradient.addColorStop(0.35, nebula.color.replace(/0\.\d+\)/, `${0.10 + pulse})`));
    gradient.addColorStop(0.7, nebula.color.replace(/0\.\d+\)/, "0.04)"));
    gradient.addColorStop(1, "rgba(0, 0, 0, 0)");

    ctx.globalCompositeOperation = "lighter";
    ctx.fillStyle = gradient;
    ctx.beginPath();
    ctx.arc(nebula.x, nebula.y, nebula.radius, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalCompositeOperation = "source-over";

    nebula.x += nebula.driftX;
    nebula.y += nebula.driftY;

    if (nebula.x > canvas.width + nebula.radius) nebula.x = -nebula.radius;
    if (nebula.x < -nebula.radius) nebula.x = canvas.width + nebula.radius;
    if (nebula.y > canvas.height + nebula.radius) nebula.y = -nebula.radius;
    if (nebula.y < -nebula.radius) nebula.y = canvas.height + nebula.radius;
  }
}

function drawStars() {
  for (const star of stars) {
    ctx.beginPath();
    ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(255, 255, 255, ${star.opacity})`;
    ctx.fill();

    star.y += star.speed;
    star.opacity += star.twinkleSpeed * star.twinkleDirection;

    if (star.opacity > 1 || star.opacity < 0.2) {
      star.twinkleDirection *= -1;
    }

    if (star.y > canvas.height) {
      star.y = 0;
      star.x = Math.random() * canvas.width;
    }
  }
}

function createShootingStar() {
  shootingStars.push({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height * 0.45,
    length: Math.random() * 120 + 80,
    speed: Math.random() * 8 + 7,
    opacity: 1
  });
}

function drawShootingStars() {
  for (let i = shootingStars.length - 1; i >= 0; i--) {
    const meteor = shootingStars[i];

    const gradient = ctx.createLinearGradient(
      meteor.x,
      meteor.y,
      meteor.x - meteor.length,
      meteor.y + meteor.length * 0.45
    );

    gradient.addColorStop(0, `rgba(255, 255, 255, ${meteor.opacity})`);
    gradient.addColorStop(0.25, `rgba(56, 189, 248, ${meteor.opacity * 0.65})`);
    gradient.addColorStop(1, "rgba(255, 255, 255, 0)");

    ctx.beginPath();
    ctx.moveTo(meteor.x, meteor.y);
    ctx.lineTo(meteor.x - meteor.length, meteor.y + meteor.length * 0.45);
    ctx.strokeStyle = gradient;
    ctx.lineWidth = 2.2;
    ctx.shadowBlur = 12;
    ctx.shadowColor = "rgba(56, 189, 248, 0.9)";
    ctx.stroke();

    ctx.shadowBlur = 0;

    meteor.x += meteor.speed;
    meteor.y -= meteor.speed * 0.45;
    meteor.opacity -= 0.018;

    if (meteor.opacity <= 0) {
      shootingStars.splice(i, 1);
    }
  }
}

function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  drawNebulas();
  drawStars();
  drawShootingStars();

  requestAnimationFrame(animate);
}

window.addEventListener("resize", resizeCanvas);

setInterval(() => {
  createShootingStar();
}, 4500);

resizeCanvas();
animate();