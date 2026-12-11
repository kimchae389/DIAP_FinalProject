let stems = [], system, held = null, leaf = null;
let holdSpring, breeze, resistance;

function setup() {
  createCanvas(windowWidth, windowHeight);
  buildStems();
  system = new ParticleSystem();
  holdSpring = Force.spring(0.15, 0.3);
  breeze = Force.wind(0.4);
  resistance = Force.drag(0.05);
}

function buildStems() {
  stems = [];
  let n = max(6, floor(width / 70));
  for (let i = 0; i < n; i++) {
    let x = map(i, 0, n - 1, 40, width - 40) + random(-12, 12);
    stems.push(new Stem(x, i % 2 ? 1 : -1));
  }
}

function draw() {
  background(0);

  for (let s of stems) { s.update(s === held); s.show(); }

  if (held) {
    held.grab.lerp(createVector(mouseX, mouseY), 0.35);
    leaf.y = held.grab.y;
  }

  system.applyForce(holdSpring);
  system.applyForce(breeze);
  system.applyForce(resistance);
  system.run();
}

function mousePressed() {
  let best = null, bestD = 70 * unit();
  for (let s of stems) {
    let d = s.distanceTo(mouseX, mouseY);
    if (d < bestD) { bestD = d; best = s; }
  }
  if (best) {
    held = best;
    held.grab.set(mouseX, mouseY);
    let side = mouseX >= best.point(mouseY).x ? 1 : -1;
    leaf = system.addLeaf(best, mouseY, side);
  }
}

function mouseReleased() {
  if (leaf) {
    leaf.growing = false;
    if (leaf.grow < 0.05) system.particles.splice(system.particles.indexOf(leaf), 1);
  }
  held = null;
  leaf = null;
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
  held = null;
  leaf = null;
  system.particles = [];
  buildStems();
}
