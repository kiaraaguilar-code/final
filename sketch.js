let nPosX, nPosY, nSpeed, d;
// my array
let colorPalette = ['#F5534C', '#4CA7F5', '#F5844C', '#4CF5E9', '#A08F67', '#744CF5', '#FB8B24', '#F5C34C', '#9CA067', '#F54CDA'];
let cNoise;

function setup() {
  createCanvas(windowWidth, windowHeight);
  background(234,240,145);
  // where I start the noise pattern
  nPosX= 500;
  nPosY=5000;

  nSpeed=0.005;
  d = (5,70);
  
  cNoise = 9000;
}

function draw() {
  background(234,240,145,3);  
  display();
  display();
  display();
}

function display() {

  let xNoise = noise(nPosX += nSpeed);
  let yNoise = noise(nPosY += nSpeed);

  let xMove = map(xNoise,0,1,0,width);
  let yMove = map(yNoise,0,1,0,height);

  let c = noise(cNoise += 0.002);
  let colorIndex = floor(c * colorPalette.length);

  // outer rotating circle
  push();
  translate(xMove, yMove);
  rotate(radians(frameCount * 0.3));   
  stroke(colorPalette[colorIndex]);
  noFill();
  circle(0, 0, d + 40);    
  pop();

  fill(colorPalette[colorIndex]);
  noStroke();
  circle(xMove, yMove, d);

  fill(colorPalette[colorIndex]+'33');
  strokeWeight(0.2);
  circle(xMove,yMove,d);

  // --- OPTION 2: RADIATING LINES ---
  stroke(colorPalette[colorIndex] + '55');
  for (let i = 0; i < 12; i++) {
    let angle = i * (TWO_PI / 12);
    let x2 = xMove + cos(angle) * (d + 40);
    let y2 = yMove + sin(angle) * (d + 40);
    line(xMove, yMove, x2, y2);
  }

  mySign();
}

function display() {

  let xNoise = noise(nPosX += nSpeed);
  let yNoise = noise(nPosY += nSpeed);

  let xMove = map(xNoise,0,1,0,width);
  let yMove = map(yNoise,0,1,0,height);

  let c = noise(cNoise += 0.002);
  let colorIndex = floor(c * colorPalette.length);

  // outer rotating circle
  push();
  translate(xMove, yMove);
  rotate(radians(frameCount * 0.3));   
  stroke(colorPalette[colorIndex]);
  noFill();
  circle(0, 0, d + 40);    
  pop();

  fill(colorPalette[colorIndex]);
  noStroke();
  circle(xMove, yMove, d);

  fill(colorPalette[colorIndex]+'33');
  strokeWeight(0.2);
  circle(xMove,yMove,d);

  // --- OPTION 2: RADIATING LINES ---
  stroke(colorPalette[colorIndex] + '55');
  for (let i = 0; i < 12; i++) {
    let angle = i * (TWO_PI / 12);
    let x2 = xMove + cos(angle) * (d + 40);
    let y2 = yMove + sin(angle) * (d + 40);
    line(xMove, yMove, x2, y2);
  }

  mySign();
}

function mySign() {
  textSize(20);
  fill('#EDAB5F');
  text('Kiara Aguilar',width-170, height-20);
}
