class Force {
  constructor(fn) { this.fn = fn; }
  at(p, t = frameCount) { return this.fn(p, t); }

  static gravity(g = 0.05) {
    return new Force(() => createVector(0, g));
  }

  static wind(strength = 0.04, scale = 0.003, speed = 0.004) {
    return new Force((p, t) => {
      let x = noise(p.position.x * scale, p.position.y * scale, t * speed);
      let y = noise(p.position.x * scale + 100, p.position.y * scale, t * speed);
      return createVector((x - 0.5) * 2 * strength, (y - 0.5) * strength);
    });
  }

  static drag(c = 0.02) {
    return new Force((p) => {
      let v = p.velocity.copy();
      let s = v.mag();
      return v.mult(-c * s);
    });
  }

  static swirl(center, strength = 0.02) {
    return new Force((p) => {
      let r = p5.Vector.sub(p.position, center);
      return createVector(-r.y, r.x).setMag(strength);
    });
  }

  static spring(k = 0.05, damping = 0.15) {
    return new Force((p) => {
      let f = p5.Vector.sub(p.home, p.position).mult(k);
      return f.sub(p5.Vector.mult(p.velocity, damping));
    });
  }
}
