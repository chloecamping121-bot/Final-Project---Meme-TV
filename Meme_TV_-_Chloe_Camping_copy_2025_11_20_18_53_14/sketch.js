let stickbugged, stickbuggedImage;
let coconutmalled, coconutmalledImage;
let weezered, weezeredImage;
let rickrolled, rickrolledImage;
let krised, krisedImage;
let opacity = 0,
  opacity2 = 0,
  opacity3 = 0,
  opacity4 = 0,
  opacity5 = 0,
  opacity6 = 0;
let r = 100,
  g = 100,
  b = 100;
let buttons = [];

async function setup() {
  createCanvas(800, 600);
  background(25, 28, 36);
  fill(126, 189, 194);
  textAlign(CENTER);
  textSize(45);
  textFont("futura-pt");
  text("Loading...", width / 2, height / 2);

  stickbugged = await loadSound("Get-Stick-Bugged-lol.mp3");
  stickbuggedImage = await loadImage("Get-Stick-Bugged-lol.gif");
  coconutmalled = await loadSound("Coconut-Mall.mp3");
  coconutmalledImage = await loadImage("coconut-mall.gif");
  weezered = await loadSound("Weezered.mp3");
  weezeredImage = await loadImage("Weezered.GIF");
  rickrolled = await loadSound("rick-roll.mp3");
  rickrolledImage = await loadImage("rickroll-roll.gif");
  krised = await loadSound("Get-Krised.mp3");
  krisedImage = await loadImage("Get-krissed.gif");

  buttons[0] = new Button(50, 500, 120, 40, "Stickbug");
  buttons[1] = new Button(200, 500, 120, 40, "Coconut Mall");
  buttons[2] = new Button(350, 500, 120, 40, "Weezer");
  buttons[3] = new Button(500, 500, 120, 40, "Rick Roll");
  buttons[4] = new Button(650, 500, 120, 40, "Kris");
  tv = new TV(width / 2, height / 2, 400, 300);
  imageMode(CENTER);
}

function draw() {
  background(25, 28, 36);
  fill(r, g, b, opacity6);
  ellipse(400, 300, 400, 400);
  ellipse(400, 300, 450, 450);
  ellipse(400, 300, 500, 500);
  ellipse(400, 300, 550, 550);
  ellipse(400, 300, 600, 600);
  ellipse(400, 300, 650, 650);
  ellipse(400, 300, 700, 700);
  ellipse(400, 300, 750, 750);
  ellipse(400, 300, 800, 800);

  textAlign(LEFT);
  fill(126, 189, 194, 50);
  textSize(18);
  text("Press 'F' to toggle fullscreen", 50, 50);

  // Display all buttons
  for (let button of buttons) button.display();

  // Only show the image when opacity > 0
  if (opacity > 0) {
    tint(255, opacity);
    image(stickbuggedImage, width / 2.4, height / 1.72 - 50, 224, 200);
    noTint();
  }
  if (opacity2 > 0) {
    tint(255, opacity2);
    image(coconutmalledImage, width / 2.4, height / 1.72 - 50, 225, 200);
    noTint();
  }
  if (opacity3 > 0) {
    tint(255, opacity3);
    image(weezeredImage, width / 2.4, height / 1.72 - 50, 225, 200);
    noTint();
  }
  if (opacity4 > 0) {
    tint(255, opacity4);
    image(rickrolledImage, width / 2.4, height / 1.72 - 50, 225, 200);
    noTint();
  }
    if (opacity5 > 0) {
    tint(255, opacity5);
    image(krisedImage, width / 2.4, height / 1.72 - 50, 225, 200);
    noTint();
  }
  
  // TV Body
    fill(242, 170, 82);
    beginShape();

    vertex(200, 155);
    vertex(600, 155);
    vertex(600, 450);
    vertex(200, 450);

    beginContour();
    vertex(225, 200);
    vertex(225, 400);
    vertex(445, 400);
    vertex(445, 200);
    endContour();

    endShape(CLOSE);

  tv.display();
}

////// MOUSE PRESSED /////////

function mousePressed() {
  for (let i = 0; i < buttons.length; i++) {
    if (buttons[i].isMouseOver()) {
      // Turn off all buttons first
      for (let j = 0; j < buttons.length; j++) {
        if (j !== i) {
          buttons[j].state = false;
        }
      }

      // Toggle the clicked button
      buttons[i].toggle();

      // Stop all sounds and reset opacities first
      stickbugged.stop();
      coconutmalled.stop();
      weezered.stop();
      rickrolled.stop();
      krised.stop();
      opacity = 0;
      opacity2 = 0;
      opacity3 = 0;
      opacity4 = 0;
      opacity5 = 0;
      r = 0;
      g = 0;
      b = 0;
      opacity6 = 0;

      // Now handle the specific button behavior
      if (i === 0 && buttons[i].state) {
        stickbugged.play();
        opacity = 255;
        r = 206;
        g = 255;
        b = 143;
        opacity6 = 10;
      } else if (i === 1 && buttons[i].state) {
        coconutmalled.play();
        opacity2 = 255;
        r = 255;
        g = 223;
        b = 143;
        opacity6 = 10;
      } else if (i === 2 && buttons[i].state) {
        weezered.play();
        opacity3 = 255;
        r = 24;
        g = 155;
        b = 204;
        opacity6 = 15;
      } else if (i === 3 && buttons[i].state) {
        rickrolled.play();
        opacity4 = 255;
        r = 247;
        g = 178;
        b = 158;
        opacity6 = 10;
      }
      else if (i === 4 && buttons[i].state) {
        krised.play();
        opacity5 = 255;
        r = 158;
        g = 247;
        b = 195;
        opacity6 = 10;
      }
    }
  }
}

function keyPressed() {
  if (keyCode === 70) {
    // 'F' key toggles fullscreen
    let fs = fullscreen();
    fullscreen(!fs);
  }
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}

/// CLASSES ///

class Button {
  constructor(x, y, w, h, label) {
    this.x = x;
    this.y = y;
    this.w = w;
    this.h = h;
    this.label = label;
    this.state = false;
  }

  isMouseOver() {
    return (
      mouseX > this.x &&
      mouseX < this.x + this.w &&
      mouseY > this.y &&
      mouseY < this.y + this.h
    );
  }

  toggle() {
    if (this.isMouseOver()) {
      this.state = !this.state;
    }
  }

  display() {
    fill(this.state ? color(187, 68, 48) : color(126, 189, 194));
    stroke(0);
    strokeWeight(2);
    rect(this.x, this.y, this.w, this.h, 10);
    noStroke();
    fill(0);
    textAlign(CENTER, CENTER);
    textSize(16);
    text(this.label, this.x + this.w / 2, this.y + this.h / 2);
  }
}

class TV {
  constructor(x, y, w, h) {
    this.x = x; // center x
    this.y = y; // center y
    this.w = w; // width of TV body
    this.h = h; // height of TV body
  }

  display() {
    push();
    translate(this.x, this.y);
    rectMode(CENTER);
    ellipseMode(CENTER);
    textAlign(CENTER, CENTER);
    noStroke();
    
    // Control panel
    fill(191, 44, 44);
    stroke(0);
    strokeWeight(4);
    rect(this.w / 3, 0, this.w / 6, this.h / 1.4, 10);

    // Knobs
    fill(242);
    stroke(0);
    strokeWeight(2);
    let knobX = this.w / 3;
    let knobY = -this.h / 6;
    let knobSpacing = this.h / 8;
    for (let i = 0; i < 3; i++) {
      ellipse(knobX, knobY + i * knobSpacing, 30, 30);
    }

    // Antennas
    stroke(242);
    strokeWeight(4);
    line(0, -this.h / 2, -this.w / 6, -this.h * 0.9);
    line(0, -this.h / 2, this.w / 6, -this.h * 0.9);

    pop();
  }
}
