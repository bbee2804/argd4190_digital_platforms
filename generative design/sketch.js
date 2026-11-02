let opacity = 70

// circles
let circleNumSlider
let circleGapSlider
let fromColorPicker
let toColorPicker

// triangle 1
let triangle1NumSlider
let triangle1LenSlider
let triangle1DistSlider
let triangle1SpinSlider
let triangle1ColorPicker
let triangle1StrokeWeightSlider
let showTriangles1Checkbox

// triangle 2
let triangle2NumSlider
let triangle2LenSlider
let triangle2DistSlider
let triangle2SpinSlider
let triangle2ColorPicker
let triangle2StrokeWeightSlider
let showTriangles2Checkbox

/// triangle 3
let triangle3NumSlider
let triangle3LenSlider
let triangle3DistSlider
let triangle3SpinSlider
let triangle3ColorPicker
let triangle3StrokeWeightSlider
let showTriangles3Checkbox





function setup() {
  createCanvas(400, 400);
  strokeCap(ROUND)
  
  // circles
  createP('Circles')
  createElement('label', 'num')
  circleNumSlider = createSlider(5, 22, 3) 
  createElement('label', 'gap')
  circleGapSlider = createSlider(30, 190, 60)
  fromColorPicker = createColorPicker("#f5c2c4")
  toColorPicker = createColorPicker("#1982c4")

  // triangle 1
  createP('Triangles 1')
  createElement('label', 'num')
  triangle1NumSlider = createSlider(1, 12, 3)
  createElement('label', 'len')
  triangle1LenSlider = createSlider(30, 150, 70)
  createElement('label', 'dist')
  triangle1DistSlider = createSlider(0, 159, 30)
  createElement('label', 'spin')
  triangle1SpinSlider = createSlider(0, 360, 30, 5)
  triangle1ColorPicker = createColorPicker("#e298f0")
  createElement('label', 'thickness')
  triangle1StrokeWeightSlider = createSlider(50, 50, 10)
  showTriangles1Checkbox = createCheckbox('show', true);

  // triangle 2
  createP('Triangles 2')
  createElement('label', 'num')
  triangle2NumSlider = createSlider(1, 12, 4)
  createElement('label', 'len')
  triangle2LenSlider = createSlider(30, 150, 60)
  createElement('label', 'dist')
  triangle2DistSlider = createSlider(10, 150, 60)
  createElement('label', 'spin')
  triangle2SpinSlider = createSlider(100, 360, 0, 5)
  triangle2ColorPicker = createColorPicker("#f448c1")
  createElement('label', 'thickness')
  triangle2StrokeWeightSlider = createSlider(5, 50, 8)
  showTriangles2Checkbox = createCheckbox('show', true); 

  // triangle 3
  createP('Triangles 3')
  createElement('label', 'num')
  triangle3NumSlider = createSlider(1, 12, 2)
  createElement('label', 'len')
  triangle3LenSlider = createSlider(100, 11, 40)
  createElement('label', 'dist')
  triangle3DistSlider = createSlider(0, 20, 21)
  createElement('label', 'spin')
  triangle3SpinSlider = createSlider(0, 960, 45, 5)
  triangle3ColorPicker = createColorPicker("#7614ff")
  createElement('label', 'thickness')
  triangle3StrokeWeightSlider = createSlider(5, 50, 10)
  showTriangles3Checkbox = createCheckbox('show', true);

  let jpgButton = createButton('Export JPG')
  jpgButton.mousePressed(function() {
    saveCanvas('myCanvas', 'jpg');
  })
}




function draw() {
  background(15);
  translate(width/2, height/2)
  
  drawCircles()

  if (showTriangles1Checkbox.checked()) {
    drawTriangles()
  }
  
  if (showTriangles2Checkbox.checked()) {
    drawTriangles2()
  }

  if (showTriangles3Checkbox.checked()) {
    drawTriangles3()
  }
}

function drawCircles() {
  let num = circleNumSlider.value()
  let gap = circleGapSlider.value()
  let from = color(fromColorPicker.value())
  let to = color(toColorPicker.value())
  for(let i = 0; i < num; i++) {
    push()
    noFill()
    strokeWeight(4)
    stroke(lerpColor(from, to, i/num))
    circle(0, 0, (i+1) * gap)
    pop()
  }
}

function drawTriangles() {
  let num = triangle1NumSlider.value()  
  let len = triangle1LenSlider.value() 
  let c = color(triangle1ColorPicker.value())
  c.setAlpha(opacity)
  for(let i = 0; i < num; i++) {
    push()
    strokeWeight(triangle1StrokeWeightSlider.value())
    stroke(c) 
    noFill()
    rotate(i/num * TWO_PI)
    translate(triangle1DistSlider.value(), 0) 
    rotate(radians(triangle1SpinSlider.value())) 
    triangle(-len/2, len/3, len/2, len/3, 0, -len/2)
    pop()
  }
}

function drawTriangles2() {
  let num = triangle2NumSlider.value() 
  let len = triangle2LenSlider.value() 
  let c = color(triangle2ColorPicker.value())
  c.setAlpha(opacity)
  for(let i = 0; i < num; i++) {
    push()
    stroke(c)
    strokeWeight(triangle2StrokeWeightSlider.value())
    noFill()
    rotate(i/num * TWO_PI)
    translate(triangle2DistSlider.value(), 0) 
    rotate(-radians(triangle2SpinSlider.value()))    
    triangle(-len/2, len/3, len/2, len/3, 0, -len/2) 
    pop()
  }
}

function drawTriangles3() {
  let num = triangle3NumSlider.value() 
  let len = triangle3LenSlider.value() 
  let c = color(triangle3ColorPicker.value())
  c.setAlpha(opacity)
  for(let i = 0; i < num; i++) {
    push()
    stroke(c)
    strokeWeight(triangle3StrokeWeightSlider.value())
    noFill()
    rotate(i/num * TWO_PI)
    translate(triangle3DistSlider.value(), 0) 
    rotate(radians(triangle3SpinSlider.value()))    
    triangle(-len/2, len/3, len/2, len/3, 0, -len/2) 
    pop()
  }
}