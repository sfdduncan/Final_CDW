let pacman = {
  x: 100,
  y: 100,
  r: 30,
  angle: 0,
  speed: 2,
  mouthOpen: true,
  mouthAngle: 0.3
};

let direction = 'RIGHT';

function setup() {
  createCanvas(400, 400);
  angleMode(RADIANS);
}

function draw() {
  background(20);

  // Movement
  if (keyIsDown(LEFT_ARROW)) {
    pacman.x -= pacman.speed;
    direction = 'LEFT';
  } else if (keyIsDown(RIGHT_ARROW)) {
    pacman.x += pacman.speed;
    direction = 'RIGHT';
  } else if (keyIsDown(UP_ARROW)) {
    pacman.y -= pacman.speed;
    direction = 'UP';
  } else if (keyIsDown(DOWN_ARROW)) {
    pacman.y += pacman.speed;
    direction = 'DOWN';
  }

  // Animate mouth
  if (frameCount % 5 === 0) {
    pacman.mouthOpen = !pacman.mouthOpen;
  }

  drawPacman();
}

function drawPacman() {
  push();
  translate(pacman.x, pacman.y);

  let start, stop;
  switch (direction) {
    case 'RIGHT':
      rotate(0);
      break;
    case 'LEFT':
      rotate(PI);
      break;
    case 'UP':
      rotate(3 * PI / 2);
      break;
    case 'DOWN':
      rotate(PI / 2);
      break;
  }

  start = pacman.mouthOpen ? pacman.mouthAngle : 0;
  stop = pacman.mouthOpen ? TWO_PI - pacman.mouthAngle : TWO_PI;
  fill('yellow');
  arc(0, 0, pacman.r * 2, pacman.r * 2, start, stop, PIE);

  pop();
}
