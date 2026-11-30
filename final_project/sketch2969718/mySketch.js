let img;
let pg;
let currentAlpha = 0;
let fadeSpeed = 15; // Faster fade for large print canvases
let startColor;
let endColor;

function preload() { img = loadImage('nan4.png'); }

function setup() {
	startColor = color(84, 0, 153);
	endColor = color(225, 213, 220);



	pixelDensity(1);
	createCanvas(3300, 5100); // tabloid 
	img.loadPixels();

	pg = createGraphics(img.width, img.height);
	pg.stroke(92, 59, 95);
	pg.strokeWeight(0.77);

	for (let y = 0; y < img.height; y += 2) {
		for (let x = 0; x < img.width; x += 2) {
			let index = (x + y * img.width) * 4;
			let r = img.pixels[index];
			let g = img.pixels[index + 1];
			let b = img.pixels[index + 2];
			let pembeda = (r + g + b) / 3;
			if (pembeda < 180) {
				let jumlahTitik = map(pembeda, 0, 180, 5, 1);
				for (let k = 0; k < jumlahTitik; k++) {
					let selerasX = x + random(-1.5, 1.5);
					let selerasY = y + random(-1.5, 1.5);

					pg.point(selerasX, selerasY);
				}
			}
		}
	}
}

function draw() {
	let t = currentAlpha / 255;

	let bgColor = lerpColor(
		startColor,
		endColor,
		t
	);

	background(bgColor);
	background(225, 213, 220);

	let scaleFactor = min(
		width / img.width,
		height / img.height
	);

	let drawWidth = img.width * scaleFactor;
	let drawHeight = img.height * scaleFactor;

	let startX = (width - drawWidth) / 2;
	let startY = (height - drawHeight) / 2;

	tint(255, currentAlpha);
	fill(84, 0, 153, 255 - currentAlpha);
	noStroke();
	rect(0, 0, width, height);

	image(
		pg,
		startX,
		startY,
		drawWidth,
		drawHeight
	);

	if (currentAlpha < 255) {
		currentAlpha += fadeSpeed;
	} else {
		noLoop();
	}
}

function windowResized() {
	redraw();
}