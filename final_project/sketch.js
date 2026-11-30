let arcX = 0;
let arcY = 0;
let distance = 45;
let angle = 0;
let rate = 0.005;
let change = 0;
let weight = 10;
let ticksOffScreen = 0;
let start = false;

const TABLOID_W = 1650;
const TABLOID_H = 2550;

function setup() {
  createCanvas(TABLOID_W, TABLOID_H);
  smooth();
  noFill();
  clear(); // transparent background?

  arcX = width / 2;
  arcY = height / 2;
}






function draw() {
  if (!start) return;

  stroke(226, 214, 221); // swirl colors

  let n = 0;
  while (n < 50) {
    let r = random(0, 1);
    if (r < 0.4) weight++;
    else if (r < 0.6);
    else weight--;
    if (weight < 1) weight = 1;
    if (weight > 260) weight = 260;
    strokeWeight(weight * 0.35);
    let px = arcX + sin(angle) * distance;
    let py = arcY + cos(angle) * distance;
    point(px, py);
    angle += rate;
    change += abs(rate);

///////

    

    if (px < 0 || px > width || py < 0 || py > height) ticksOffScreen++;
    else ticksOffScreen = 0;

    if (change > PI * 1.8 && random(0, 1) > 0.99) {
      
      let splats = floor(random(0, 60));
      while (splats > 0) {
        strokeWeight(random(1.5, 4.5));
        point(
          px + random(-weight * 2.5, weight * 2.5),
          py + random(-weight * 2.5, weight * 2.5)
        );
        splats--;
      }

      let newDistance = ceil(random(0, 1 + weight)) * 16;
      change = 0;
      arcX = arcX + sin(angle) * (distance + newDistance);
      arcY = arcY + cos(angle) * (distance + newDistance);
      angle += PI;
      rate *= -1;
      distance = newDistance;
    }
    n++;
  }
}

function mousePressed() {
  start = true;
  arcX = mouseX;
  arcY = mouseY;
  distance = 4;
  weight = 2;
}

function keyPressed() {
  if (key === 's' || key === 'S') {
    saveCanvas('swirl-tabloid-gray', 'png');
  } else if (key === 'c' || key === 'C') {
    clear();
  }
}