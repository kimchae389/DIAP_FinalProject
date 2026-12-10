// Florce A — 중심에서 출발한 파티클이 클릭한 지점으로 이어지며 추상적인 꽃을 그린다.
let system, target, resistance, breeze;

function setup() {
  createCanvas(windowWidth, windowHeight);
  background(0);
  system = new ParticleSystem(createVector(width / 2, height / 2));
  resistance = Force.drag(0.008);
  breeze = Force.wind(0.01);
}

function draw() {
  // 배경을 완전히 지우지 않고 살짝만 덮어서 궤적이 천천히 사라지게 한다
  noStroke();
  fill(0, 24);
  rect(0, 0, width, height);

  if (target) {
    system.addParticle();
    system.applyAttractor(target);
    system.applyForce(resistance);
    system.applyForce(breeze);
    system.run();
    target.show();
  }

  stroke(255);
  strokeWeight(3);
  point(system.origin.x, system.origin.y);
}

function mouseClicked() {
  // 클릭한 곳이 새 Attractor(꽃의 끝점)가 된다
  target = new Attractor(mouseX, mouseY, { strength: 9, falloff: 1, radius: 99999 });
  system.emitFor = 260;
}

function keyPressed() {
  if (key === 'c') { background(0); system.particles = []; target = null; }
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
  background(0);
  system.origin.set(width / 2, height / 2);
}
