
const DRIFT = 0.25;

class Particle {
  constructor(stem, y, side) {
    this.stem = stem;
    this.y = y;
    this.side = side;

    this.maxLen = random(115, 175) * unit();
    this.grow = 0;
    this.growing = true;
    this.growSpeed = 0.018;

    this.base = stem.shown(y);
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
    // 1. 꽃잎이 자라는 정도
    if (this.growing) {
      this.grow = min(1, this.grow + this.growSpeed);
    }

    // 2. 줄기에서 꽃잎이 시작되는 위치
    this.base = this.stem.shown(this.y);

    // 3. 줄기의 방향을 기준으로 꽃잎 방향 계산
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

    // 4. 성장에 따라 꽃잎 길이 증가
    let len = this.maxLen * easeOutCubic(this.grow);

    this.home = p5.Vector.add(
      this.base,
      p5.Vector.mult(normal, len)
    );

    // 5. 꽃잎 끝부분이 성장 위치를 따라감
    let springForce = p5.Vector.sub(
      this.home,
      this.position
    ).mult(0.2);

    this.acceleration.add(springForce);

    // 6. 외부 힘 적용
    this.velocity.add(this.acceleration);
    this.velocity.mult(0.94);
    this.velocity.limit(8);

    this.position.add(this.velocity);
    this.acceleration.mult(0);

    // 7. 꽃잎 길이 제한
    let offset = p5.Vector.sub(this.position, this.base);

    if (offset.mag() > this.maxLen * 1.15) {
      this.position = p5.Vector.add(
        this.base,
        offset.setMag(this.maxLen * 1.15)
      );
    }
  }

  // 꽃잎 모양 그리기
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

    drawPetal(len, len * 0.42, 255);

    pop();
  }

  // 입자 실행
  run() {
    this.update();
    this.display();
  }

  // 화면 밖으로 벗어났는지 확인
  isDead() {
    return this.y < -80 || this.y > height + 80;
  }
}
