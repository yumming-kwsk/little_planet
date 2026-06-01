let angle = 0;

let bgColor = '#9bd2e7';

let img;

function preload(){
  img = loadImage("flower01.jpg");
}

function setup() {
  createCanvas(1080, 1920);
  rectMode(CENTER);
  angleMode(DEGREES);
}

function draw() {
  background(bgColor);
  stroke('#ffffff');

  noFill();
  rect(0,0,140);
  rect(0,height,140);
  rect(width,0,140);
  rect(width,height,140);
  translate(width/2,height/2);

  rect(0,0,1020,1860);


  noStroke();
  fill('#ffffff');
  textFont("Sail");
  textAlign(CENTER);
  text('Flower',-20, -height/2.85);
  textSize(240);

  push();
  rotate(180);
  text('Planet',-20, -height/2.85);
  pop();


  drawingContext.save();

  drawingContext.beginPath();
  drawingContext.roundRect(
  -300, -550,
  600, 1100,
  [300,300,0,0]
  );
  drawingContext.clip();

  image(img, -460, -550,img.width*1.1, img.height*1.1);

  drawingContext.restore();

  //----------------------//

  noFill();
  stroke('#ffffff');
  strokeWeight(4);
  rect(0,-15,660,1130,340,340,0,0);

  push();
  rotate(-20);
  stroke(bgColor);
  arc(0,5, 800, 200, -9, 193);
  stroke('#ffffff');
  arc(0, 0, 800, 200, -9, 193);

  let x = cos(angle) * 400;
  let y = sin(angle) * 100;

 noStroke();
  if(y < -60){
    stroke('#ffffff22');
    fill('#ffffff22');
    circle(x, y, 60);
    kirari(x, y, 50);
  } else {
    stroke('#ffffff');
    fill('#ffffff');
    circle(x, y, 60);
    fill(bgColor);
    kirari(x, y, 50);
  }

  angle += 1.5;

  pop();

  fill('#ffffff');
  noStroke();

  kirari(-width/2.9,-height/4,60);
  kirari(-width/2.9+70,-height/4+80,30);
  kirari(width/3.3,height/5,60);
  kirari(width/3.3+70,height/5+60,30);

}


function kirari(x, y, r){

  push();
		translate(x, y);

    let ks = abs(sin(angle));
    scale(ks);
	  
		beginShape();
		for (let theta = 0; theta < 360; theta++) {
		  vertex(r * pow(cos(theta), 3), r * 1.4 * pow(sin(theta), 3));
		}
		endShape(CLOSE);
	  
		pop();
}