const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const gravity = 0.8;
let gameSpeed = 5;
let isGameOver = false;

class Player {
  constructor() {
    this.x = 100;
    this.y = canvas.height - 50;
    this.width = 30;
    this.height = 30;
    this.velocityY = 0;
    this.jumpPower = -16;
    this.grounded = false;
  }

  draw() {
    ctx.fillStyle = "#00ffcc";
    ctx.fillRect(this.x, this.y, this.width, this.height);
  }

  update() {
    this.velocityY += gravity;
    this.y += this.velocityY;

    // الأرض
    if (this.y + this.height >= canvas.height - 20) {
      this.y = canvas.height - 20 - this.height;
      this.velocityY = 0;
      this.grounded = true;
    } else {
      this.grounded = false;
    }

    this.draw();
  }

  jump() {
    if (this.grounded) {
      this.velocityY = this.jumpPower;
    }
  }
}

class Obstacle {
  constructor(x) {
    this.x = x;
    this.width = 30 + Math.random() * 20;
    this.height = 30 + Math.random() * 20;
  }

  draw() {
    ctx.fillStyle = "#ff0033";
    ctx.beginPath();
    ctx.moveTo(this.x, canvas.height - 20);
    ctx.lineTo(this.x + this.width / 2, canvas.height - 20 - this.height);
    ctx.lineTo(this.x + this.width, canvas.height - 20);
    ctx.closePath();
    ctx.fill();
  }

  update() {
    this.x -= gameSpeed;
    this.draw();
  }
}

const player = new Player();
const obstacles = [];
let frame = 0;

function spawnObstacle() {
  if (frame % 100 === 0) {
    obstacles.push(new Obstacle(canvas.width + Math.random() * 200));
  }
}

function checkCollision(rect, triangle) {
  return (
    rect.x < triangle.x + triangle.width &&
    rect.x + rect.width > triangle.x &&
    rect.y + rect.height > canvas.height - 20 - triangle.height
  );
}

function gameOver() {
  isGameOver = true;
  ctx.fillStyle = "#fff";
  ctx.font = "30px Arial";
  ctx.fillText("Game Over!", canvas.width / 2 - 80, canvas.height / 2);
}

function gameLoop() {
  if (isGameOver) return;

  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // أرض
  ctx.fillStyle = "#444";
  ctx.fillRect(0, canvas.height - 20, canvas.width, 20);

  player.update();
  spawnObstacle();

  for (let i = obstacles.length - 1; i >= 0; i--) {
    const obs = obstacles[i];
    obs.update();

    if (checkCollision(player, obs)) {
      gameOver();
    }

    if (obs.x + obs.width < 0) {
      obstacles.splice(i, 1);
    }
  }

  frame++;
  requestAnimationFrame(gameLoop);
}

document.addEventListener("keydown", (e) => {
  if (e.code === "Space" || e.code === "ArrowUp") player.jump();
});

document.addEventListener("touchstart", () => {
  player.jump();
});

gameLoop();