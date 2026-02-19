
let stars = [];
const STAR_COUNT = 250;

class Star {
  constructor() {
    this.x = random(width);
    this.y = random(height);
    this.r = random(0.6, 2.5);
    this.alpha = random(120, 255);
    this.twinkleSpeed = random(0.01, 0.06);
    this.offset = random(1000);
  }

  update() {
    // subtle twinkle using sin with a per-star offset
    this.alpha = 140 + 115 * sin((frameCount + this.offset) * this.twinkleSpeed);
  }

  draw() {
    noStroke();
    fill(255, this.alpha);
    circle(this.x, this.y, this.r);

 

  }
}

function setup() {
  
  createCanvas(400, 400);
  noStroke();
  background(20);

  // draw stars
  for (let i = 0; i < STAR_COUNT; i++) {
    stars.push(new Star());
  }
}


function draw() {
  background(20);

    for (let s of stars) {
    s.update();
    s.draw();


      // Draw Full Moon
  fill(255, 255, 200);
  noStroke();
  ellipse(200, 200, 200, 200);

  // Animate Shadow (Simple Approach)
  fill(20);
  let shadowWidth = map(sin(frameCount * 0.01), -1, 1, 0, width);
  ellipse(shadowWidth, 200, 200, 200); 

  }
}
