class Particle {
  constructor(center, angle, ring, scale = 1) {
    this.ring = ring;
    this.angle = angle;
    this.home = p5.Vector.add(center, p5.Vector.fromAngle(angle).mult(ring.r * unit() * scale));
    this.position = this.home.copy();
    this.velocity = createVector(0, 0);
    this.acceleration = createVector(0, 0);
    this.mass = random(0.9, 1.3);
    this.len = ring.len * unit() * scale * random(0.92, 1.08);
    this.wid = ring.wid * unit();
    this.born = frameCount + ring.delay;   // 바깥쪽 층일수록 늦게 피어난다
    this.open = 0;                         // 0 (봉오리) → 1 (활짝)
    this.attached = true;                  // 꽃에 붙어 있는가
    this.lifespan = 255;
    this.spin = 0;
    this.seed = random(1000);
  }

  // 꽃잎의 중간 지점. Repeller 는 이 지점을 기준으로 밀어낸다
  get body() {
    return p5.Vector.add(this.position, p5.Vector.fromAngle(this.angle).mult(this.len * this.open * 0.6));
  }

  applyForce(f) { this.acceleration.add(p5.Vector.div(f, this.mass)); }

  detach(impulse) {
    this.attached = false;
    this.spin = random(-0.03, 0.03);
    this.velocity.add(p5.Vector.mult(impulse, 10));
  }

  update() {
    if (this.attached) {
      this.open = easeOutCubic(constrain((frameCount - this.born) / 200, 0, 1));
    } else {
      this.lifespan -= 0.5;
      this.angle += this.spin;
    }
    this.velocity.add(this.acceleration).limit(8);
    this.position.add(this.velocity);
    this.acceleration.mult(0);
  }

  display() {
    if (this.open < 0.02) return;
    let sway = this.attached ? sin(frameCount * 0.015 + this.seed) * 0.04 * this.open : 0;
    push();
    translate(this.position.x, this.position.y);
    rotate(this.angle + sway);
    drawPetal(this.len * this.open, this.wid * this.open, constrain(this.lifespan, 0, 255));
    pop();
  }

  run() { this.update(); this.display(); }

  isDead() {
    return !this.attached && (this.lifespan < 0 || this.position.y > height + 200);
  }
}
