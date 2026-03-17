const canvas = document.getElementById('snowCanvas');
const ctx = canvas.getContext('2d');

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let snowflakes = [];

function createSnowflakes() {
  const count = 200;
  for (let i = 0; i < count; i++) {
    snowflakes.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 4 + 1,
      d: Math.random() + 1,
      color: Math.random() > 0.7 ? "rgba(255, 215, 0, 0.8)" : "rgba(255, 255, 255, 0.9)"
    });
  }
}

function drawSnowflakes() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  for (let flake of snowflakes) {
    ctx.beginPath();
    ctx.fillStyle = flake.color;
    ctx.arc(flake.x, flake.y, flake.r, 0, Math.PI * 2);
    ctx.fill();
  }
  moveSnowflakes();
}

let angle = 0;

function moveSnowflakes() {
  angle += 0.001;
  for (let flake of snowflakes) {
    flake.y += Math.pow(flake.d, 2) + 0.8; 
    flake.x += Math.sin(angle) * 0.5; 

    if (flake.y > canvas.height) {
      flake.y = 0;
      flake.x = Math.random() * canvas.width;
    }
  }
}

function animateSnow() {
  drawSnowflakes();
  requestAnimationFrame(animateSnow);
}

createSnowflakes();
animateSnow();

window.addEventListener('resize', () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
});
