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
  let margin = 170 * unit()* scale;
  let pos, tries = 0;
  do {
    pos = createVector(random(margin, width - margin), random(margin, height - margin));
    tries++;
  } while (tries < 30 && flowers.some(f => p5.Vector.dist(f.origin, pos) < 260 * unit()));
  flowers.push(new ParticleSystem(pos, scale));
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
}
flowers = flowers.filter(f => !f.isDead());

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
  flowers = {};
  spawnFlower();
  pusher.radius = 150 * unit();
}
