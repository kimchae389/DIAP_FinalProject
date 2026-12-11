
class Particle {
  constructor(stem, y, side) {
    this.stem = stem;
    this.y = y;
    this.side = side;

    // 꽃잎 크기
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
    this.acceleration.add(
      p5.Vector.div(f, this.mass)
    );
  }

  update() {
    // 꽃잎 성장
    if (this.growing) {
      this.grow = min(1, this.grow + this.growSpeed);

      if (this.grow >= 1) {
        this.growing = false;
      }
    }

    // 줄기의 현재 위치
    this.base = this.stem.shown(this.y);

    // 줄기가 움직인 거리만큼 꽃잎도 이동
    let movement = p5.Vector.sub(
      this.base,
      this.previousBase
    );

    this.position.add(movement);
    this.previousBase = this.base.copy();

    // 줄기 방향 계산
    let tangent = p5.Vector.sub(
      this.stem.shown(this.y + 3),
      this.stem.shown(this.y - 3)
    );

    tangent.normalize();

    let normal = createVector(-tangent.y, tangent.x);

    if (normal.x * this.side < 0) {
      normal.mult(-1);
    }

    normal.y -= 0.16;
    normal.normalize();

    // 꽃잎의 목표 위치
    let len = this.maxLen * easeOutCubic(this.grow);

    this.home = p5.Vector.add(
      this.base,
      p5.Vector.mult(normal, len)
    );

    // 꽃잎이 목표 위치를 따라가도록 함
    let spring = p5.Vector.sub(
      this.home,
      this.position
    );

    spring.mult(0.2);
    this.acceleration.add(spring);

    // 외부 힘 적용
    this.velocity.add(this.acceleration);
    this.velocity.mult(0.94);
    this.velocity.limit(8);

    this.position.add(this.velocity);
    this.acceleration.mult(0);

    // 꽃잎 길이 제한
    let offset = p5.Vector.sub(
      this.position,
      this.base
    );

    if (offset.mag() > this.maxLen * 1.15) {
      offset.setMag(this.maxLen * 1.15);

      this.position = p5.Vector.add(
        this.base,
        offset
      );
    }
  }

  display() {
    let direction = p5.Vector.sub(
      this.position,
      this.base
    );

    let len = direction.mag();

    if (len < 2) return;

    push();

    translate(this.base.x, this.base.y);
    rotate(direction.heading());

    // 흰색으로 채워진 작은 꽃잎
    noStroke();
    fill(255);
    ellipse(len * 0.5, 0, len, len * 0.5);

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
