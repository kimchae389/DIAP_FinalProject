// Force: "입자에게 어떤 힘을 줄지"만 정의하는 클래스.
// at(particle, t) 가 p5.Vector 를 돌려주고, 입자는 applyForce 로 그 힘을 받는다.
class Force {
  constructor(fn) { this.fn = fn; }
  at(p, t = frameCount) { return this.fn(p, t); }

  // 중력: 항상 같은 방향으로 당기는 힘 (낙화의 '당김')
  static gravity(g = 0.05) {
    return new Force(() => createVector(0, g));
  }

  // 바람: 위치와 시간에 따라 천천히 바뀌는 노이즈 힘
  static wind(strength = 0.04, scale = 0.003, speed = 0.004) {
    return new Force((p, t) => {
      let x = noise(p.position.x * scale, p.position.y * scale, t * speed);
      let y = noise(p.position.x * scale + 100, p.position.y * scale, t * speed);
      return createVector((x - 0.5) * 2 * strength, (y - 0.5) * strength);
    });
  }

  // 공기저항: 속도의 반대 방향, 빠를수록 크게
  static drag(c = 0.02) {
    return new Force((p) => {
      let v = p.velocity.copy();
      let s = v.mag();
      return v.mult(-c * s);
    });
  }

  // 소용돌이: center 둘레를 도는 접선 방향의 힘 (꽃잎이 돌며 펼쳐지는 느낌)
  static swirl(center, strength = 0.02) {
    return new Force((p) => {
      let r = p5.Vector.sub(p.position, center);
      return createVector(-r.y, r.x).setMag(strength);
    });
  }

  // 스프링: p.home 으로 되돌아가려는 힘 (개화 상태를 붙잡아 두는 힘)
  static spring(k = 0.05, damping = 0.15) {
    return new Force((p) => {
      let f = p5.Vector.sub(p.home, p.position).mult(k);
      return f.sub(p5.Vector.mult(p.velocity, damping));
    });
  }
}
