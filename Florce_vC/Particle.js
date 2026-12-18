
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
   
    this.released = false;
    this.alpha = 255;
    this.rotation = random(TWO_PI);
    this.spin = random(-0.06, 0.06);
  }
  release() {
  if (this.released) return;

  let direction = p5.Vector.sub(this.position, this.base);

  if (direction.mag() > 0) {
    direction.normalize();
    this.position = p5.Vector.add(
      this.base,
      p5.Vector.mult(direction, this.maxLen * this.grow * 0.5)
    );
  }

  this.released = true;

  this.velocity.add(
    createVector(random(-3, 3), random(-6, -2))
  );

  this.spin = random(-0.12, 0.12);
}


  applyForce(f) {
    this.acceleration.add(
      p5.Vector.div(f, this.mass)
    );
  }

  update() {
    // 분리된 꽃잎은 자유롭게 날아감
  if (this.released) {
  this.acceleration.add(
    createVector(random(-0.025, 0.025), 0.035)
  );

  this.velocity.add(this.acceleration);
  this.velocity.mult(0.995);
  this.position.add(this.velocity);

  this.rotation += this.spin;
  this.alpha -= 1.5;

  this.acceleration.mult(0);
  return;
}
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
  let direction = p5.Vector.sub(this.position, this.base);
  let len = direction.mag();

  if (len < 2) return;

  push();

  if (this.released) {
    translate(this.position.x, this.position.y);
    rotate(this.rotation);

    noStroke();
    fill(255, this.alpha);
    ellipse(0, 0, this.maxLen * this.grow, this.maxLen * this.grow * 0.5);

  } else {
    translate(this.base.x, this.base.y);
    rotate(direction.heading());

    noStroke();
    fill(255);

    ellipse(len * 0.5, 0, len, len * 0.5);
  }

    pop();
  }
  run() {
    this.update();
    this.display();
  }
  isDead() {
    if (this.released) {
      return this.alpha <= 0 ||
        this.position.y < -100 ||
        this.position.y > height + 100 ||
        this.position.x < -100 ||
        this.position.x > width + 100;
    }

    return false;
  }
}