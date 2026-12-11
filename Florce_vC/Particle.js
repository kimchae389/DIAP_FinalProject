
const DRIFT = 0.25;

class Particle {
  constructor(stem, y, side) {
    this.stem = stem;
    this.y = y;
    this.side = side;

    // 꽃잎 크기 축소
    this.maxLen = random(60, 90) * unit();

    this.grow = 0;
    this.growing = true;
    this.growSpeed = 0.018;

    this.base = stem.shown(y);
    this.previousBase = this.base.copy();

    this.position = this.base.copy();
    this.home = this.base.copy();

    this.velocity = createVector(0, 0);
    this.acceleration = createVector(0, 0);
    this.mass = 1;
  }

  applyForce(f) {
    this.acceleration.add(p5.Vector.div(f, this.mass));
  }

  update() {
    // 1. 꽃잎 성장
    if (this.growing) {
      this.grow = min(1, this.grow + this.growSpeed);

      if (this.grow >= 1) {
        this.growing = false;
      }
    }

    // 2. 줄기에서 꽃잎이 시작되는 위치
    this.base = this.stem.shown(this.y);

    // 3. 줄기의 움직임만큼 꽃잎 전체 이동
    let baseMovement = p5.Vector.sub(
      this.base,
      this.previousBase
    );

    this.position.add(baseMovement);
    this.previousBase = this.base.copy();

    // 4. 줄기의 방향 계산
    let tangent = p5.Vector.sub(
      this.stem.shown(this.y + 3),
      this.stem.shown(this.y - 3)
    ).normalize();

    let normal = createVector(-tangent.y, tangent.x);

    if (normal.x * this.side < 0) {
      normal.mult(-1);
    }

    normal.y -= 0.16;
    normal.normalize();

    // 5. 성장에 따라 꽃잎 끝부분 이동
    let len = this.maxLen * easeOutCubic(this.grow);

    this.home = p5.Vector.add(
      this.base,
      p5.Vector.mult(normal, len)
    );

    // 6. 꽃잎이 자연스럽게 줄기를 따라가도록 설정
    let springForce = p5.Vector.sub(
      this.home,
      this.position
    ).mult(0.28);

    this.acceleration.add(springForce);

    this.velocity.add(this.acceleration);
    this.velocity.mult(0.94);
    this.velocity.limit(8);

    this.position.add(this.velocity);
    this.acceleration.mult(0);

    // 7. 꽃잎 길이 제한
    let offset = p5.Vector.sub(
      this.position,
      this.base
    );

    if (offset.mag() > this.maxLen * 1.15) {
      this.position = p5.Vector.add(
        this.base,
        offset.setMag(this.maxLen * 1.15)
      );
    }
  }

  // 8. 흰색으로 채워진 꽃잎
  display() {
    let direction = p5.Vector.sub(
      this.position,
      this.base
    );

    let len = direction.mag();

    if (len < 2) return;

    let w = len * 0.25;

    push();

    translate(this.base.x, this.base.y);
    rotate(direction.heading());

    noStroke();
    fill(255);

    beginShape();
    vertex(0, 0);

    bezierVertex(
      len * 0.22, -w,
      len * 0.78, -w,
      len, 0
    );

    bezierVertex(
      len * 0.78, w,
      len * 0.22, w,
      0, 0
    );

    endShape(CLOSE);

    pop();
  }

  run() {
    this.update();
    this.display();
  }

  isDead() {
    return this.y < -80 || this.y > height + 80;
  }
}
