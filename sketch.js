let maxRadius = 250;

function setup() {
  let canvas = createCanvas(600, 600);
  canvas.parent("pookalam-container");
  angleMode(DEGREES);
  noStroke();
}
function draw() {
  background(255, 245, 230); 
  translate(width / 2, height / 2);

  let t = frameCount * 0.5; 

 
  fill(255, 180, 60);
  ellipse(0, 0, maxRadius * 2, maxRadius * 2); 

  //Outer ring 
  drawRing(36, maxRadius, color(255, 140, 0), color(255, 220, 60), t * 0.5);


  //ring 2
  drawRing(30, maxRadius * 0.8, color(255, 120, 170), color(200, 0, 90), -t * 0.6);

  //ring 3
  drawRing(24, maxRadius * 0.6, color(255, 80, 80), color(255, 180, 100), -t * 0.8);

  //ring 4
  drawRing(18, maxRadius * 0.45, color(180, 120, 255), color(140, 70, 200), -t * 0.8);

  //ring inner
  drawRing(12, maxRadius * 0.3, color(255, 210, 80), color(255, 100, 40), t);

  //Center
  fill(255, 180, 0);
  ellipse(0, 0, 120, 120); -




  push();
  rotate(-t * 0.8);
  for (let i = 0; i < 8; i++) {
    rotate(45);
    fill(255, 130, 180); 
    ellipse(40, 0, 80, 40);
  }
  pop();
    fill(255); 
    ellipse(0, 0, 60, 60);
 
  push();
 fill(255, 200, 50);
  for (let i = 0; i < 12; i++) {
    let angle = i * 30;
    let x = cos(angle) * 40;
    let y = sin(angle) * 40;
    ellipse(x, y, 25, 25);
  }
  pop();
   
    noStroke();

    fill(255, 0, 100);
    ellipse(0, 0, 35, 35);

    fill(0, 200, 255);
    ellipse(0, 0, 25, 25);


for (let i = 0; i < 8; i++) {
  let angle = i * 45;
  fill(255, 200 - i*20, 50 + i*30);
  let x = cos(angle) * 18;
  let y = sin(angle) * 18;
  ellipse(x, y, 14, 20);
}


fill(255, 255, 0);
ellipse(0, 0, 10, 10);



fill(255, 255, 255); 
ellipse(0, 0, 16, 16);

  
  fill(255);
  for (let i = 0; i < 36; i++) {
    let angle = i * 10 + t;
    let x = cos(angle) * (maxRadius * 0.9);
    let y = sin(angle) * (maxRadius * 0.9);
    ellipse(x, y, 10, 10);
  }


  resetMatrix();
  fill(180, 50, 50);
  textAlign(CENTER, CENTER);
  textSize(36);
  textStyle(BOLD);
  text("🌸 Happy Onam 🌸", width / 2, height - 20);
}

function drawRing(petals, radius, c1, c2, rot) {
  push();
  rotate(rot);
  for (let i = 0; i < petals; i++) {
    push();
    rotate((360 / petals) * i);

    let c = lerpColor(c1, c2, (sin(frameCount * 0.03 + i) + 1) / 2);
    fill(c);

    beginShape();
    for (let r = 20; r < radius; r += 10) {
      let x = r * cos(r * 0.3);
      let y = r * sin(r * 0.3);
      vertex(x, y);
    }
    endShape(CLOSE);

    let tipX = radius * cos(radius * 0.3);
    let tipY = radius * sin(radius * 0.3);
    ellipse(tipX, tipY, 25, 25);

    pop();
  }
  pop();
}
