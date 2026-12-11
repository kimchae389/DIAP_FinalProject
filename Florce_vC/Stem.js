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
      let p = this.point(y);
      best = min(best, dist(p.x, p.y, mx, my));
    }
    return best;
  }
 shown(y) {
    let p = this.point(y);
    if (this.pull > 0.001) {
      let w = this.pull * exp(-sq((p.y - this.grab.y) / (140 * unit())));
      p.lerp(this.grab, w);
    }
    return p;
  }

   tangent(y) {
    return p5.Vector.sub(this.shown(y + 4), this.shown(y - 4)).heading();
  }

  show() {
    noFill();
    stroke(255, this.alpha);
    strokeWeight(1);
    beginShape();
    for (let y = -10; y <= height + 10; y += 6) {
      let p = this.point(y);
      vertex(p.x, p.y);
    }
    endShape();
  }
}
