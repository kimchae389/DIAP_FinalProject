// 줄기: 위/아래로 흐르며 구불거리는 선. 잡아당기면(grab) 그 지점으로 끌려온다.
class Stem {
  constructor(x, dir) {
    this.x = x;
    this.dir = dir;                      // 1: 위→아래, -1: 아래→위
    this.amp = random(14, 34) * unit();
    this.freq = random(0.004, 0.009);
    this.speed = random(0.012, 0.03);
    this.phase = random(1000);
    this.alpha = random(110, 220);
    this.grab = createVector(0, 0);
    this.pull = 0;                       // 0 (놓음) → 1 (팽팽하게 당김)
  }

  point(y) {
    let t = frameCount;
    let wave = this.amp * sin(y * this.freq - t * this.speed * this.dir + this.phase);
    let drift = 30 * unit() * (noise(this.phase + y * 0.002, t * 0.004) - 0.5);
    return createVector(this.x + wave + drift, y);
  }

  update(held) {
    this.pull = lerp(this.pull, held ? 1 : 0, held ? 0.15 : 0.06);
  }

  distanceTo(mx, my) {
    let best = Infinity;
    for (let y = 0; y <= height; y += 12) {
      let p = this.shown(y);
      best = min(best, dist(p.x, p.y, mx, my));
    }
    return best;
  }



shown(y) {
  // 원래의 물결 애니메이션
  let p = this.point(y);

  if (this.pull > 0.001) {
    let originalGrab = this.point(this.grab.y);

    let displacement = p5.Vector.sub(
      this.grab,
      originalGrab
    );

    // 당기는 힘이 영향을 주는 범위를 축소
    let influence = 65 * unit();

    let w = this.pull * exp(
      -sq((y - this.grab.y) / influence)
    );

    // 줄기의 원래 움직임에 당기는 힘을 추가
    p.add(
      p5.Vector.mult(displacement, w)
    );
  }

  return p;
}


  show() {
    noFill();
    stroke(255, this.alpha);
    strokeWeight(1);
    beginShape();

    for (let y = -10; y <= height + 10; y += 6) {
      let p = this.shown(y);
      vertex(p.x, p.y);
    }
    endShape();
  }
  }