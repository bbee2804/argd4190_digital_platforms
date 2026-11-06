// Embedded JSON data
let myData = [
  {
    "genre": "r&b",
    "how do I listen": "spotify",
    "length": 120,
    "enjoyment level": "low",
    "production level": "mid"
  },
  {
    "genre": "folk",
    "how do I listen": "youtube",
    "length": 440,
    "enjoyment level": "mid",
    "production level": "low"
  },
  {
    "genre": "rock",
    "how do I listen": "with another",
    "length": 660,
    "enjoyment level": "high",
    "production level": "high"
  },
  {
    "genre": "pop",
    "how do I listen": "spotify",
    "length": 120,
    "enjoyment level": "high",
    "production level": "low"
  },
  {
    "genre": "vocaloid",
    "how do I listen": "youtube",
    "length": 440,
    "enjoyment level": "mid",
    "production level": "high"
  }
];

// Image containers
let flowers = {};
let stems = {};
let listenLeaves = {};
let lengthLeaves = {};

function preload() {
  // 1. Flower Heads
  flowers['rock'] = loadImage('rock flower.png');
  flowers['vocaloid'] = loadImage('vocaloid flower.png');
  flowers['r&b'] = loadImage('rb flower.png');
  flowers['folk'] = loadImage('folk flower.png');
  flowers['pop'] = loadImage('pop flower.png');

  // 2. Stems (mapped to enjoyment level)
  stems['high'] = loadImage('enjoyment high stem.png');
  stems['mid'] = loadImage('enjoyment mid stem.png');
  stems['low'] = loadImage('enjoyment low stem.png');

  // 3. Listen Leaves (mapped to how do I listen)
  listenLeaves['spotify'] = loadImage('listen leaf.png');
  listenLeaves['youtube'] = loadImage('listen leaf.png');
  listenLeaves['with another'] = loadImage('listen leaf.png');

  // 4. Length Leaves (mapped to production level)
  lengthLeaves['small low'] = loadImage('small low.png');
  lengthLeaves['mid low'] = loadImage('mid low.png');
  lengthLeaves['high low'] = loadImage('high low.png');
}

function setup() {
  createCanvas(1000, 500);
  imageMode(CENTER);
}

function draw() {
  background('#5A3434'); // Dark reddish-brown paper background
  
  if (!myData) return;

  for (let i = 0; i < myData.length; i++) {
    let item = myData[i];
    let x = (i + 1) * 160 - 40;
    let y = height - 180;

    // A. Pick Flower based on genre
    let genreKey = item.genre === 'r&b' ? 'r&b' : item.genre;
    let flowerImg = flowers[genreKey];

    // B. Pick Stem based on enjoyment level
    let stemImg = stems[item['enjoyment level']] || stems['mid'];

    // C. Pick Listen Leaf size based on "how do I listen"
    let listenType = item['how do I listen'];
    let listenScale = 60; // default size
    if (listenType === 'spotify') {
      listenScale = 40;     // smallest
    } else if (listenType === 'youtube') {
      listenScale = 60;     // middle
    } else if (listenType === 'with another') {
      listenScale = 85;     // biggest
    }
    let listenImg = listenLeaves[listenType];

    // D. Pick Length Leaf based on production level
    let prodLevel = item['production level'];
    let lenKey = 'mid low'; // default
    let lenScale = 60;
    
    if (prodLevel === 'low') {
      lenKey = 'small low';
      lenScale = 40;
    } else if (prodLevel === 'mid') {
      lenKey = 'mid low';
      lenScale = 60;
    } else if (prodLevel === 'high') {
      lenKey = 'high low';
      lenScale = 80;
    }
    let lengthImg = lengthLeaves[lenKey];

    push();
    translate(x, y);

    // 1. Draw Stem
    if (stemImg) {
      image(stemImg, 0, -100, 140, 280);
    }

    // 2. Draw Listen Leaf (Left side)
    if (listenImg && listenType) {
      image(listenImg, -35, -70, listenScale, listenScale);
    }

    // 3. Draw Length Leaf (Right side, controlled by production level)
    if (lengthImg) {
      image(lengthImg, 40, -110, lenScale, lenScale);
    }

    // 4. Draw Flower Head on top
    if (flowerImg) {
      image(flowerImg, 0, -210, 130, 130);
    }

    pop();
  }

  // Draw Genre Text Labels at the bottom
  for (let i = 0; i < myData.length; i++) {
    let item = myData[i];
    let x = (i + 1) * 160 - 40;
    push();
    textAlign(CENTER, CENTER);
    fill(255);
    textSize(12);
    text(item.genre, x, 460);
    pop();
  }
}