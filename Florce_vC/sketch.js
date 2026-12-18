let stems = [], system, held = null, leaf = null;
let holdSpring, breeze, resistance;
let previousMouseX = 0;
let previousMouseY = 0;
let flicked = false;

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

    if (held) {
    // 마우스가 빠르게 움직였는지 확인
    let flickSpeed = dist(
      mouseX, mouseY,
      previousMouseX, previousMouseY
    );

    // 빠르게 튕기면 해당 줄기의 꽃잎 낙화
    if (flickSpeed > 20 * unit() && !flicked) {
      system.releaseStem(held);
      flicked = true;
    }

    held.grab.lerp(
      createVector(mouseX, mouseY),
      0.35
    );
  }

  previousMouseX = mouseX;
  previousMouseY = mouseY;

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
    previousMouseX = mouseX;
    previousMouseY = mouseY;
    flicked = false;
    held.grab.set(mouseX, mouseY);
    let anchor = best.shown(bestY);
    let side = mouseX >= anchor.x ? 1 : -1;
    
    leaf = system.addLeaf(best, bestY, side);
  }
}

function mouseReleased() {
  held = null;
  leaf = null;
  flicked = false;
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
  held = null;
  leaf = null;
  system.particles = [];
  buildStems();
}
