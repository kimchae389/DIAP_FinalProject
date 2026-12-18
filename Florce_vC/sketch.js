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
    let stem = new Stem(x, i % 2 ? 1 : -1);

// 5음 음계 기반으로 줄기마다 다른 음 지정
let scale = [0, 2, 4, 7, 9];
let step = scale[i % 5] + 12 * floor(i / 5);

stem.noteFreq = 110 * pow(2, step / 12);

stems.push(stem);
  }
}

function playStemNote(freq) {
  userStartAudio();

  let ctx = getAudioContext();

  let osc = ctx.createOscillator();
  let gain = ctx.createGain();

  osc.type = "triangle";
  osc.frequency.value = freq;

  gain.gain.setValueAtTime(0.0001, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(
    0.15, ctx.currentTime + 0.015
  );
  gain.gain.exponentialRampToValueAtTime(
    0.0001, ctx.currentTime + 0.8
  );

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start();
  osc.stop(ctx.currentTime + 0.85);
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
    if (flickSpeed > 60 * unit() && !flicked) {
  playStemNote(held.noteFreq);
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
