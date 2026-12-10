// Florce C — 구불거리는 줄기를 잡아당기면 그 지점에서 꽃잎이 피어난다.
let stems = [], system, held = null, anchor;
let gravity, breeze, resistance, swirl, burst;

function setup() {
  createCanvas(windowWidth, windowHeight);
  buildStems();
  anchor = createVector(width / 2, height / 2);
  system = new ParticleSystem(anchor);

  gravity = Force.gravity(0.012);
  breeze = Force.wind(0.03);
  resistance = Force.drag(0.025);
  swirl = Force.swirl(anchor, 0.02);   // anchor 를 중심으로 꽃잎이 돌며 펼쳐진다
  burst = new Repeller(anchor.x, anchor.y, { strength: 160, radius: 180 * unit() });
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
    anchor.set(held.grab);
    system.origin.set(anchor);
    burst.position.set(anchor);
    if (frameCount % 2 === 0) system.addParticle(1);
    system.applyRepeller(burst);   // 피어나는 순간 밖으로 밀어낸다
    system.applyForce(swirl);
  }

  system.applyForce(gravity);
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
    anchor.set(mouseX, mouseY);
    system.origin.set(mouseX, mouseY);
    system.addParticle(14);
  }
}

function mouseReleased() { held = null; }

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
  buildStems();
}
