class ParticleSystem {
  constructor(position) {
    this.origin = position.copy();
    this.particles = [];
    this.count = 0;
  }

  addParticle(n = 1) {
    for (let i = 0; i < n; i++) {
      this.count++;
      this.particles.push(new Particle(this.origin, this.count * 2.39996 + random(-0.3, 0.3)));
    }
  }

  applyForce(force) {
    for (let p of this.particles) p.applyForce(force.at(p));
  }

  applyRepeller(rep) {
    for (let p of this.particles) p.applyForce(rep.force(p));
  }

  run() {
    for (let i = this.particles.length - 1; i >= 0; i--) {
      let p = this.particles[i];
      p.run();
      if (p.isDead()) this.particles.splice(i, 1);
    }
  }
}
