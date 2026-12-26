// Lip movement during one line as a row of hills: teal below the personal limit, red where it went over.
// `o` is what Watch wrote down: { trace: [[time, share of the limit]...], from, to }. Comes back with true if anything went over.
export function drawLips(g, o, { left, right, top, bottom, ink = '#3a1410' }) {
  const a = o.from - 0.15,
    b = Math.max(o.to + 0.1, a + 0.8),
    X = (t) => left + ((t - a) / (b - a)) * (right - left),
    Y = (v) => bottom - (Math.min(2.6, v) / 2.6) * (bottom - top),
    P = o.trace.filter((p) => p[0] >= a && p[0] <= b);
  if (P.length < 4) return null;
  const hills = (from, to, fill) => {
    g.save();
    g.beginPath();
    g.rect(left, from, right - left, to - from);
    g.clip();
    g.beginPath();
    g.moveTo(X(P[0][0]), bottom);
    for (const [t, v] of P) g.lineTo(X(t), Y(v));
    g.lineTo(X(P.at(-1)[0]), bottom);
    g.closePath();
    g.fillStyle = fill;
    g.fill();
    g.restore();
  };
  hills(Y(1), bottom, '#3aa79b');
  hills(top - 4, Y(1), '#e8402a');
  g.fillStyle = 'rgba(58,20,16,.25)';
  g.fillRect(left, bottom, right - left, 2);
  g.setLineDash([12, 9]);
  g.strokeStyle = ink;
  g.lineWidth = 3;
  g.beginPath();
  g.moveTo(left, Y(1));
  g.lineTo(right, Y(1));
  g.stroke();
  g.setLineDash([]);
  g.font = '600 22px "Instrument Sans"';
  g.textBaseline = 'middle';
  g.textAlign = 'right';
  g.fillStyle = ink;
  g.fillText('limit', left - 14, Y(1));
  return P.some((p) => p[1] > 1);
}
