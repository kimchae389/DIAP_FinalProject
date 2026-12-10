// C 의 Particle = 줄기에서 피어나 흩어지는 꽃잎
class Particle {
  constructor(position, angle) {
    this.position = position.copy();
    this.velocity = p5.Vector.fromAngle(angle).mult(random(1.5, 4));
    this.acceleration = createVector(0, 0);
    this.mass = random(0.8, 1.5);
    this.len = random(12, 28) * unit();
    this.age = 0;
    this.lifespan = 255;
  }

  applyForce(f) { this.acceleration.add(p5.Vector.div(f, this.mass)); }

  update() {
    this.velocity.add(this.acceleration).limit(6);
    this.position.add(this.velocity);
    this.acceleration.mult(0);
    this.age++;
    this.lifespan -= 1.2;
  }

  display() {
    let grow = min(1, this.age / 14);   // 막 피어난 꽃잎은 작게 시작
    push();
    translate(this.position.x, this.position.y);
    rotate(this.velocity.heading());
    drawPetal(this.len * grow, this.len * 0.4 * grow, constrain(this.lifespan, 0, 255));
    pop();
  }

  run() { this.update(); this.display(); }
  isDead() { return this.lifespan < 0; }
}
