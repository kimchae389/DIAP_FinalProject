class ParticleSystem {
  constructor(position) {
    this.origin = position.copy();
    this.particles = [];
    this.angle = 0;
    this.emitFor = 0;   // 앞으로 몇 프레임 더 내보낼지
  }

  addParticle() {
    if (this.emitFor > 0) {
      this.emitFor--;
      if (frameCount % 2 === 0) {
        this.angle += 2.39996;   // 황금각(137.5°): 꽃의 배열처럼 방향이 고르게 퍼진다
        this.particles.push(new Particle(this.origin, this.angle));
      }
    }
  }

  applyForce(force) {
    for (let p of this.particles) p.applyForce(force.at(p));
  }

  applyAttractor(a) {
    for (let p of this.particles) {
      p.applyForce(a.force(p));
      if (p5.Vector.dist(p.position, a.position) < 5) p.lifespan = 0;   // 도착하면 사라진다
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
