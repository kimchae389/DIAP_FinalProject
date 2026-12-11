const DRIFT = 0.25;

class Particle {
  constructor(stem,y,side) {
    this.stem = stem;
    this.y = y;
    this.side = side;
    this.maxLen = random(90, 130) * unit();
    this.grow = 0;
    this.growing = true;
    this.base = stem.shown(y);
    this.position = this.base.copy();
    this.home = this.base.copy();
    this.velocity = createVector(0, 0);
    this.acceleration = createVector(0, 0);
    this.mass = 1;
  }

  applyForce(f) { this.acceleration.add(p5.Vector.div(f, this.mass)); }

  update() {
    if (this.growing) this.grow = min(1, this.grow + 0.012);
    else this.y += this.stem.dir * DRIFT;

    this.base = this.stem.shown(this.y);
    let rest = this.stem.tangent(this.y) + PI - this.side * 0.9;
    let len = this.maxLen * easeOutCubic(this.grow);
    this.home = p5.Vector.add(this.base, p5.Vector.fromAngle(rest).mult(len));

    this.velocity.add(this.acceleration).limit(8);
    this.position.add(this.velocity);
    this.acceleration.mult(0);
    let off = p5.Vector.sub(this.position, this.base);
    if (off.mag() > this.maxLen) this.position = p5.Vector.add(this.base, off.setMag(this.maxLen));
  }

  display() {
    let d = p5.Vector.sub(this.position, this.base);
    let len = d.mag();
    if (len < 2) return;
    push();
    translate(this.base.x, this.base.y);
    rotate(d.heading());
    drawPetal(len, len * 0.42, 255);
    pop();
  }

  run() { this.update(); this.display(); }
  isDead() { return this.y < -80 || this.y > height + 80; }
}
