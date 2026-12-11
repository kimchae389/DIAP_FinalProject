class Attractor {
  constructor(x, y, opt = {}) {
    this.position = createVector(x, y);
    this.strength = opt.strength ?? 100;
    this.radius = opt.radius ?? 150;
    this.falloff = opt.falloff ?? 2;
    this.sign = 1;
  }

  force(p) {
    let pos = p.body || p.position;
    let dir = p5.Vector.sub(this.position, pos);
    let d = dir.mag();
    if (d > this.radius) return createVector(0, 0);
    d = max(d, 8);
    return dir.setMag(this.sign * this.strength / pow(d, this.falloff));
  }

  show(range = false) {
    noFill();
    stroke(255, 120);
    strokeWeight(1);
    circle(this.position.x, this.position.y, 10);
    if (range) {
      stroke(255, 28);
      circle(this.position.x, this.position.y, this.radius * 2);
    }
  }
}

class Repeller extends Attractor {
  constructor(x, y, opt = {}) {
    super(x, y, opt);
    this.sign = -1;
  }
}
