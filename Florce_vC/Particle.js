const DRIFT = 0.25;

class Particle {
  constructor(stem, y, side) {
    this.stem = stem;
    this.y = y;
    this.side = side;
    this.maxLen = random(115, 175) * unit();
    this.grow = 0;
    this.growing = true;
    this.growSpeed = 0.018;

    this.base = stem.shown(y);
    this.position = this.base.copy();
    this.home = this.base.copy();
    this.velocity = createVector(0, 0);
    this.acceleration = createVector(0, 0);
    this.mass = 1;
    this.angle = 0;
  }

  applyForce(f) {
    this.acceleration.add(p5.Vector.div(f, this.mass));
  }

  update() {
    if (this.growing) {
      this.grow = min(1, this.grow + this.growSpeed);
      if (this.grow >= 1) this.growing = false;
    }

    this.base = this.stem.shown(this.y);

    let tangent = p5.Vector.sub(
      this.stem.shown(this.y + 3),
      this.stem.shown(this.y - 3)
    ).normalize();

    let normal = createVector(-tangent.y, tangent.x);

    if (normal.x * this.side < 0) normal.mult(-1);

    normal.y -= 0.16;
    normal.normalize();
    this.angle = normal.heading();

    let len = this.maxLen * easeOutCubic(this.grow);
    this.home = p5.Vector.add(
      this.base,
      p5.Vector.mult(normal, len)
    );

    this.velocity.add(this.acceleration).mult(0.94).limit(8);
    this.position.add(this.velocity);
    this.acceleration.mult(0);

    let offset = p5.Vector.sub(this.position, this.home);
    this.position = this.home.copy().add(
      offset.limit(45 * unit())
    );
  }

  display() {
    let d = p5.Vector.sub(this.position, this.base);
    let len = d.mag();

    if (len < 1) return;

    push();
    translate(this.base.x, this.base.y);
    rotate(d.heading());
    drawPetal(len, len * 0.38, 255);
    pop();

    stroke(255, 210);
    strokeWeight(1.2);

    line(
      this.base.x,
      this.base.y,
      this.base.x + cos(d.heading()) * min(8, len),
      this.base.y + sin(d.heading()) * min(8, len)
    );
  }

  run() {
    this.update();
    this.display();
  }

  isDead() {
    return this.y < -80 || this.y > height + 80;
  }
}