// 캔버스 크기에 맞춰 크기를 조절하는 단위값
function unit() { return min(width, height) / 900; }

function easeOutCubic(t) { return 1 - pow(1 - t, 3); }

// 꽃잎 한 장 그리기. 호출 전에 translate / rotate 로 위치와 방향을 잡아둔다.
// 꽃잎은 원점에서 +x 방향으로 len 만큼 뻗는다.
function drawPetal(len, wid, alpha = 255) {
  if (len < 1) return;
  const N = 14;
  stroke(255, alpha);
  strokeWeight(1);
  fill(0, alpha * 0.85);
  beginShape();
  for (let i = 0; i <= N; i++) {
    let s = i / N;
    vertex(len * s, -wid * 0.5 * sin(PI * pow(s, 1.3)));
  }
  for (let i = N; i >= 0; i--) {
    let s = i / N;
    vertex(len * s, wid * 0.5 * sin(PI * pow(s, 1.3)));
  }
  endShape(CLOSE);
  // 꽃잎 중심의 가는 맥
  stroke(255, alpha * 0.35);
  line(len * 0.12, 0, len * 0.78, 0);
}
