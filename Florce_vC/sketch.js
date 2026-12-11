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

  // 마우스 위치를 먼저 반영
  if (held) {
    held.grab.lerp(
      createVector(mouseX, mouseY),
      0.35
    );
  }

  // 줄기 애니메이션과 당기는 힘
  for (let s of stems) {
    s.update(s === held);
    s.show();
  }

  system.applyForce(holdSpring);
  system.applyForce(breeze);
  system.applyForce(resistance);
  system.run();
}


function mousePressed() {
  let best = null
  let bestD = 70 * unit();
  let bestY = mouseY;
  for (let s of stems) {
    let d = s.distanceTo(mouseX, mouseY);

    if (d < bestD) {
      bestD = d;
      best = s;
      bestY = constrain(mouseY, 0, height);
    }
  }

  if (best) {
    held = best;
    held.grab.set(mouseX, mouseY);
    let anchor = best.shown(bestY);
    let side = mouseX >= anchor.x ? 1 : -1;
    
    //leaf = system.addLeaf(best, bestY, side);
  }
}

function mouseReleased() {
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
