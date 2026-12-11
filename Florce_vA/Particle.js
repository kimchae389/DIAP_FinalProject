class Particle {
  constructor(position, angle, target) {
    this.position = position.copy();
    this.prev = position.copy();
    this.velocity = p5.Vector.fromAngle(angle).mult(random(2.2, 3.6));
    this.acceleration = createVector(0, 0);
    this.mass = random(0.8, 1.4);
    this.lifespan = 255;
    this.target = target;   // ← 추가
  }

  applyForce(f) { this.acceleration.add(p5.Vector.div(f, this.mass)); }

  update() {
    this.velocity.add(this.acceleration).limit(5);
    this.prev = this.position.copy();
    this.position.add(this.velocity);
    this.acceleration.mult(0);
    this.lifespan -= 1.1;
  }

  // 점이 아니라 지난 위치와 이어지는 선을 그려서 꽃잎의 궤적을 남긴다
  display() {
    stroke(255, this.lifespan * 0.55);
    strokeWeight(0.8);
    line(this.prev.x, this.prev.y, this.position.x, this.position.y);
  }

  run() { this.update(); this.display(); }
  isDead() { return this.lifespan < 0; }
}
