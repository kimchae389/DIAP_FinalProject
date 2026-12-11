function unit() { return min(width, height) / 900; }

function easeOutCubic(t) { return 1 - pow(1 - t, 3); }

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
  stroke(255, alpha * 0.35);
  line(len * 0.12, 0, len * 0.78, 0);
}
