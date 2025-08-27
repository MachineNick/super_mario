let mario, platforms, coins, enemies;
let gravity = 0.5;
let jumpPower = -12;
let score = 0;

function setup() {
  createCanvas(800, 400);
  mario = {
    x: 50,
    y: 300,
    w: 20,
    h: 30,
    vx: 0,
    vy: 0,
    jumping: false
  };
  platforms = [
    { x: 0, y: 350, w: 800, h: 50 }, // Ground
    { x: 200, y: 250, w: 100, h: 20 }, // Platform 1
    { x: 400, y: 200, w: 100, h: 20 }  // Platform 2
  ];
  coins = [
    { x: 220, y: 220, collected: false },
    { x: 420, y: 170, collected: false }
  ];
  enemies = [
    { x: 300, y: 320, w: 20, h: 20, vx: -2 }
  ];
}

function draw() {
  background(135, 206, 235); // Sky blue
  // Draw Mario
  fill(255, 0, 0);
  rect(mario.x, mario.y, mario.w, mario.h);
  // Draw platforms
  fill(0, 128, 0);
  for (let p of platforms) {
    rect(p.x, p.y, p.w, p.h);
  }
  // Draw coins
  fill(255, 215, 0);
  for (let c of coins) {
    if (!c.collected) {
      ellipse(c.x, c.y, 10, 10);
    }
  }
  // Draw enemies
  fill(139, 69, 19);
  for (let e of enemies) {
    rect(e.x, e.y, e.w, e.h);
  }
  // Update Mario
  mario.vy += gravity;
  mario.x += mario.vx;
  mario.y += mario.vy;
  // Platform collision
  for (let p of platforms) {
    if (mario.x + mario.w > p.x && mario.x < p.x + p.w &&
        mario.y + mario.h > p.y && mario.y + mario.h < p.y + 10 &&
        mario.vy > 0) {
      mario.y = p.y - mario.h;
      mario.vy = 0;
      mario.jumping = false;
    }
  }
  // Ground collision
  if (mario.y > 300) {
    mario.y = 300;
    mario.vy = 0;
    mario.jumping = false;
  }
  // Coin collection
  for (let c of coins) {
    if (!c.collected && mario.x + mario.w > c.x - 5 && mario.x < c.x + 5 &&
        mario.y + mario.h > c.y - 5 && mario.y < c.y + 5) {
      c.collected = true;
      score += 10;
    }
  }
  // Enemy collision and movement
  for (let e of enemies) {
    e.x += e.vx;
    if (e.x < 0 || e.x > 780) e.vx *= -1;
    if (mario.x + mario.w > e.x && mario.x < e.x + e.w &&
        mario.y + mario.h > e.y && mario.y < e.y + e.h) {
      text("Game Over!", 350, 200);
      noLoop();
    }
  }
  // Display score
  fill(0);
  textSize(20);
  text("Score: " + score, 10, 30);
}

function keyPressed() {
  if (keyCode === LEFT_ARROW) {
    mario.vx = -5;
  } else if (keyCode === RIGHT_ARROW) {
    mario.vx = 5;
  } else if (keyCode === UP_ARROW && !mario.jumping) {
    mario.vy = jumpPower;
    mario.jumping = true;
  }
}

function keyReleased() {
  if (keyCode === LEFT_ARROW || keyCode === RIGHT_ARROW) {
    mario.vx = 0;
  }
}