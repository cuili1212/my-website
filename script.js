// 页面底部的年份
document.getElementById("year").textContent = new Date().getFullYear();

// 深色 / 浅色主题切换
const toggle = document.getElementById("themeToggle");
toggle.addEventListener("click", () => {
  document.body.classList.toggle("light");
  toggle.textContent = document.body.classList.contains("light") ? "深色主题" : "切换主题";
});

// 背景星空粒子
const canvas = document.getElementById("bg");
const ctx = canvas.getContext("2d");
let stars = [];

function resize() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  const count = Math.min(120, Math.floor(window.innerWidth / 12));
  stars = Array.from({ length: count }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: Math.random() * 1.6 + 0.4,
    vx: (Math.random() - 0.5) * 0.25,
    vy: (Math.random() - 0.5) * 0.25,
    alpha: Math.random() * 0.6 + 0.2,
  }));
}

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  const light = document.body.classList.contains("light");
  for (const s of stars) {
    s.x += s.vx;
    s.y += s.vy;
    if (s.x < 0) s.x = canvas.width;
    if (s.x > canvas.width) s.x = 0;
    if (s.y < 0) s.y = canvas.height;
    if (s.y > canvas.height) s.y = 0;
    ctx.beginPath();
    ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
    ctx.fillStyle = light
      ? `rgba(124, 92, 255, ${s.alpha * 0.5})`
      : `rgba(255, 255, 255, ${s.alpha})`;
    ctx.fill();
  }
  requestAnimationFrame(draw);
}

window.addEventListener("resize", resize);
resize();
draw();
