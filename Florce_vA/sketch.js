let system, resistance, breeze;

function setup() {
  createCanvas(windowWidth, windowHeight);
  background(0);
  system = new ParticleSystem(createVector(width / 2, height / 2));
  resistance = Force.drag(0.008);
  breeze = Force.wind(0.01);
}

function draw() {
  noStroke();
  fill(0, 24);
  rect(0, 0, width, height);

    system.addParticle();
    system.applyAttractors();
    system.applyForce(resistance);
    system.applyForce(breeze);
    system.run();
    
    for (let a of system.targets) a.show();

  stroke(255);
  strokeWeight(3);
  point(system.origin.x, system.origin.y);
}

function mouseClicked() {
  system.addTarget(new Attractor(mouseX, mouseY, { strength: 9, falloff: 1, radius: 99999 }));
}

function keyPressed() {
  if (key === 'c') { background(0); system.clear(); }
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
  background(0);
  system.origin.set(width / 2, height / 2);
}
