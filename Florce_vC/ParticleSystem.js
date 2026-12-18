const MAX_LEAVES = 24;

class ParticleSystem  {
constructor() {
    this.particles = []
  }

  applyForce(force) {
    for (let p of this.particles) {
      if (!p.released) {
        p.applyForce(force.at(p));
      }
    }
  }

  addLeaf(stem, y, side) {
    let p = new Particle(stem, y, side);
    this.particles.push(p);
    if (this.particles.length > MAX_LEAVES) this.particles.shift();
    return p;
   }
  
    releaseStem(stem) {
    for (let p of this.particles) {
      if (p.stem === stem && !p.released) {
        p.release();
      }
    }
  }
  run() {
    for (let i = this.particles.length - 1; i >= 0; i--) {
      let p = this.particles[i];
      p.run();
      if (p.isDead()) this.particles.splice(i, 1);
    }
  }
}
