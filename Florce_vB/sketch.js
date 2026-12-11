let flowers = [];
let pusher, holdSpring, sway, gravity, breeze, resistance;
const MAX_FLOWERS = 5;

function setup() {
  createCanvas(windowWidth, windowHeight);
  spawnFlower();
  pusher = new Repeller(-999, -999, { strength: 500, radius: 150 * unit() });

  holdSpring = Force.spring(0.08, 0.2);
  sway = Force.wind(0.004);
  gravity = Force.gravity(0.06);
  breeze = Force.wind(0.05);
  resistance = Force.drag(0.03);
}

function spawnFlower() {
  let scale = random(0.5, 1.0);
  let reach = 170 * unit() * scale;   // 이 꽃이 차지하는 반지름
  for (let tries = 0; tries < 50; tries++) {
    let pos = createVector(random(reach, width - reach), random(reach, height - reach));
    // 다른 꽃의 영역과 조금이라도 겹치면 그 자리는 버린다
    let free = flowers.every(f => p5.Vector.dist(f.origin, pos) > reach + 170 * unit() * f.scale);
    if (free) {
      flowers.push(new ParticleSystem(pos, scale));
      return;
    }
  }
}

function draw() {
  background(0);

  if (mouseX > 0 || mouseY > 0) pusher.position.set(mouseX, mouseY);

  if (frameCount % 120 === 0 && flowers.length < MAX_FLOWERS) spawnFlower();

  for (let f of flowers) {
    f.applyForce(holdSpring, 'attached');
    f.applyForce(sway, 'attached');
    f.applyForce(gravity, 'falling');
    f.applyForce(breeze, 'falling');
    f.applyForce(resistance, 'falling');
    f.applyRepeller(pusher);
    f.run();
  }

  flowers = flowers.filter(f => !f.isDead());
  pusher.show(true);
  }

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
  flowers = [];
  spawnFlower();
  pusher.radius = 150 * unit();
}
