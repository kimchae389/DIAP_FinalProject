// Florce B — 꽃은 스스로 개화하고, 마우스가 닿으면 꽃잎이 떨어진다.
let flower, pusher, holdSpring, sway, gravity, breeze, resistance;

function setup() {
  createCanvas(windowWidth, windowHeight);
  flower = new ParticleSystem(createVector(width / 2, height / 2));
  pusher = new Repeller(-999, -999, { strength: 500, radius: 150 * unit() });

  holdSpring = Force.spring(0.08, 0.2);   // 개화 상태를 붙잡는 힘
  sway = Force.wind(0.004);               // 피어 있을 때의 아주 약한 흔들림
  gravity = Force.gravity(0.06);          // 낙화: 당김
  breeze = Force.wind(0.05);
  resistance = Force.drag(0.03);
}

function draw() {
  background(0);

  if (mouseX > 0 || mouseY > 0) pusher.position.set(mouseX, mouseY);

  flower.applyForce(holdSpring, 'attached');
  flower.applyForce(sway, 'attached');
  flower.applyForce(gravity, 'falling');
  flower.applyForce(breeze, 'falling');
  flower.applyForce(resistance, 'falling');
  flower.applyRepeller(pusher);
  flower.run();

  pusher.show(true);
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
  flower = new ParticleSystem(createVector(width / 2, height / 2));
  pusher.radius = 150 * unit();
}
