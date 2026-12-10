// 꽃잎 층 (안쪽 → 바깥쪽). 피보나치 수열 8·13·21장
const RINGS = [
  { n: 8,  r: 6,  len: 80,  wid: 26, delay: 0 },
  { n: 13, r: 10, len: 120, wid: 34, delay: 50 },
  { n: 21, r: 14, len: 165, wid: 38, delay: 100 },
];

class ParticleSystem {
  constructor(position) {
    this.origin = position.copy();
    this.particles = [];
    this.emptySince = null;
    this.bloom();
  }

  bloom() {
    // 바깥 층부터 넣어서 안쪽 꽃잎이 위에 그려지게 한다
    for (let k = RINGS.length - 1; k >= 0; k--) {
      let ring = RINGS[k];
      for (let i = 0; i < ring.n; i++) {
        let angle = TWO_PI * i / ring.n + k * PI / ring.n;
        this.particles.push(new Particle(this.origin, angle, ring));
      }
    }
    this.emptySince = null;
  }

  // who: 'attached' | 'falling' | 생략하면 전체
  applyForce(force, who) {
    for (let p of this.particles) {
      if (who === 'attached' && !p.attached) continue;
      if (who === 'falling' && p.attached) continue;
      p.applyForce(force.at(p));
    }
  }

  // Repeller 에 충분히 밀린 꽃잎은 꽃에서 떨어진다
  applyRepeller(rep) {
    for (let p of this.particles) {
      let f = rep.force(p);
      p.applyForce(f);
      if (p.attached && f.mag() > 0.04) p.detach(f);
    }
  }

  run() {
    for (let i = this.particles.length - 1; i >= 0; i--) {
      let p = this.particles[i];
      p.run();
      if (p.isDead()) this.particles.splice(i, 1);
    }
    // 모두 떨어지고 잠시 뒤 다시 개화
    if (!this.particles.some(p => p.attached)) {
      if (this.emptySince === null) this.emptySince = frameCount;
      else if (frameCount - this.emptySince > 120) this.bloom();
    }
  }
}
