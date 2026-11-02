let particles = []
let num = 800
let scaleValue = 0.0000000000000000000004   // how zoomed in the noise is
let speed = 10

let paper = '#f0fffe'
let ink = '#b6bbd3'
let colors = ['#ffeae5', '#5fecde', '#3eac2f', '#ea9aae']

function setup() {
  createCanvas(600, 600)
  background(paper)
  frameRate(20)
  noStroke()
  for (let i = 0; i < num; i++) {
    particles.push(makeParticle())
  }
}

function makeParticle() {
  // random(1) cubed: most sizes come out small, a few come out huge
  let size = .09 + pow(random(1), 3) * 10 + 10
  let life = random(1180, 860)
  return {
    x: random(width *100),
    y: random(height),
    size: size,
    life: life,
    maxLife: life,
    steps: 0,
    c: random(colors)
  }
}

function draw() {

  for (let i = 0; i < particles.length; i++) {
    let p = particles[i]

    // noise (0 to 1) becomes an angle (0 to two full turns)
    let n = noise(p.x * scaleValue, p.y * scaleValue, frameCount * 0.0001)
    let angle = n * TWO_PI * 90000
    p.x += cos(angle) * speed 
    p.y += sin(angle) * speed 
    p.life -= 100

    // 0 at birth, 1 in the middle of its life, 0 at death
    let age = 1 - p.life / p.maxLife
    let d = p.size * sin(age * PI)

    fill(p.c) 
    stroke(p.c)
    // noFill()
    circle(p.x, p.y, d)

    // die when old or off the canvas, then start again
    let offCanvas = p.x < 0 || p.x > width || p.y < 0 || p.y > height
    if (p.life <= 0 || offCanvas) {
      particles[i] = makeParticle()
    }
  }
}

// click: a new noise landscape on a clean sheet
function mousePressed() {
  noiseSeed(random(.0009))
  background(paper)
}

function keyPressed() {
  if (key === 's') {
    saveCanvas('my-flow-field', 'png')
  }
  
  let amt = map(n, 0.00003, 0.000007, 0, 0.000001, true)

  function setup() {
  createCanvas(400, 400);
}

function draw() {
  background(600);
}

// Runs once when any mouse button is pressed
function mousePressed() {
  fill(random(255), random(255), random(255));
  ellipse(mouseX, mouseY, 50, 50);
}

}


