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



let flowers = {};
let stems = {};
let listenLeafImg;
let lengthLeafImg;
let centerPlatformLeaves = {};



function preload() {
  // flower
  flowers['rock'] = loadImage('rock flower.png');
  flowers['vocaloid'] = loadImage('vocaloid flower.png');
  flowers['r&b'] = loadImage('rb flower.png');
  flowers['folk'] = loadImage('folk flower.png');
  flowers['pop'] = loadImage('pop flower.png');

  // stem
  stems['high'] = loadImage('enjoyment high stem.png');
  stems['mid'] = loadImage('enjoyment mid stem.png');
  stems['low'] = loadImage('enjoyment low stem.png');

  // leaves
  listenLeafImg = loadImage('listen leaf.png');
  lengthLeafImg = loadImage('length leaf.png');

  // 4. center
  centerPlatformLeaves['spotify'] = loadImage('spotify center.png');       
  centerPlatformLeaves['youtube'] = loadImage('youtube center.png');      
  centerPlatformLeaves['with another'] = loadImage('wa center.png'); 
}

function setup() {
  createCanvas(1000, 450);
  imageMode(CENTER);
}





function draw() {
  background('#5A3434'); 
  
  for (let i = 0; i < myData.length; i++) {
    let item = myData[i];
    let x = (i + 1) * 160 - 40;
    let y = height - 180;
    let flowerImg = flowers[item.genre];
    let stemImg = stems[item['enjoyment level']];
    let centerPlatformImg = centerPlatformLeaves[item['how do I listen']];
    let listenType = item['how do I listen'];
    let leftLeafScale = 18;
    if (listenType === 'spotify') leftLeafScale = 12;
    else if (listenType === 'youtube') leftLeafScale = 18;
    else if (listenType === 'with another') leftLeafScale = 24;

    // C. Right Length Leaf Size (driven by 'length' variable)
    let len = item['length'];
    let lengthScale = 35;
    if (len === 120) lengthScale = 25;
    else if (len === 440) lengthScale = 35;
    else if (len === 660) lengthScale = 45;

    let centerScale = 20;
    let centerOffsetY = -145; // Default vertical position
    
    if (listenType === 'spotify') {
      centerScale = 14;
    } else if (listenType === 'youtube') {
      centerScale = 20;
      centerOffsetY = -140; // Lowered slightly down for YouTube
    } else if (listenType === 'with another') {
      centerScale = 26;
    }
    push();
    translate(x, y);

    
    if (listenLeafImg) {
      let leftLeafX = -5; 
      image(listenLeafImg, leftLeafX, -55, leftLeafScale, leftLeafScale);
    }
    if (lengthLeafImg) {
      let lengthX = 45; 
      image(lengthLeafImg, lengthX, -40, lengthScale, lengthScale);
    }
    if (stemImg) {
      image(stemImg, 0, -60, 60, 140);
    }
    let flowerXOffset = -15;
    if (flowerImg) {
      image(flowerImg, flowerXOffset, -145, 100, 100);
    }
    if (centerPlatformImg) {
      image(centerPlatformImg, flowerXOffset, centerOffsetY, centerScale, centerScale);
    }

    pop();
    push();
    textAlign(CENTER, CENTER);
    fill(255);
    textSize(12);
    text(item.genre, x, 410);
    pop();
  }
}