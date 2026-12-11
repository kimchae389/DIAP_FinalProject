const MAX_TARGETS = 12;

class ParticleSystem {
  constructor(position) {
    this.origin = position.copy();
    this.particles = [];
    this.targets = [];
  }

    addTarget(a) {
    a.emitFor = 160;
    a.sweep = random(TWO_PI);
    this.targets.push(a);
    if (this.targets.length > MAX_TARGETS) this.targets.shift();
    
  }

  addParticle() {
   if (frameCount % 2 !== 0) return;
    for (let a of this.targets) {
      if (a.emitFor <= 0) continue;
      a.emitFor--;
      a.sweep += 2.39996;
      let toward = p5.Vector.sub(a.position, this.origin).heading();
      let angle = toward + sin(a.sweep) * 1.5;
      this.particles.push(new Particle(this.origin, angle, a));
     }
   }

  applyForce(force) {
    for (let p of this.particles) p.applyForce(force.at(p));
  }

  applyAttractors() {
    for (let p of this.particles) {
      p.applyForce(p.target.force(p));
      if (p5.Vector.dist(p.position, p.target.position) < 5) p.lifespan = 0;   // 도착하면 사라진다
    }
  }
clear() {
  this.particles = [];
  this.targets = [];
 }

  run() {
    for (let i = this.particles.length - 1; i >= 0; i--) {
      let p = this.particles[i];
      p.run();
      if (p.isDead()) this.particles.splice(i, 1);
    }
  }
}
