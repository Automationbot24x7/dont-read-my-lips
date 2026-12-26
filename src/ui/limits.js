// The chart after the fitting: one sentence said twice, the usual way and with still lips, and your own limit in between.
// `k` runs from 0 to 1 while it is being drawn. Above the limit every doubling is one step up, or the quiet part would be a line.
const W = 900,
  H = 400,
  part = (k, from, to) => Math.min(1, Math.max(0, (k - from) / (to - from)));
export const LIMITS = { width: W, height: H };
// The value that a share `p` of all readings stays below.
const share = (list, p) => {
  const s = list.map((x) => x[1]).sort((a, b) => a - b);
  return s[Math.min(s.length - 1, Math.floor(p * s.length))] || 0;
};
// On paper for the mirror, in chalk for the blackboard next to it.
const PAPER = {
  h: H,
  side: 36,
  size: 25,
  sheet: '#fbeccb',
  title: '#7d0f20',
  usual: ['#f0906c', '#c8301c'],
  still: ['#3aa79b', '#14706c'],
  base: 'rgba(58,20,16,.3)',
  limit: '#3a1410',
  tag: '#fbeccb',
  quiet: '#8a6a50',
};
export const CHALK = {
  h: 570,
  side: 0,
  size: 34,
  title: '#f4efe2',
  usual: ['rgba(255,110,80,.66)', '#ffb3a4'],
  still: ['rgba(140,240,212,.85)', '#c9fff0'],
  base: 'rgba(244,239,226,.4)',
  limit: '#ffd98a',
  tag: '#23332e',
  quiet: '#aeb8aa',
};
export function drawLimits(g, { normal, still, limit }, k = 1, look = PAPER) {
  const L = look.side,
    R = W - L,
    T = look.size * 4.2,
    B = look.h - 34,
    z = look.size / 25;
  const most = [...normal].map((p) => p[1]).sort((a, b) => a - b)[Math.floor(normal.length * 0.97)] || 1,
    step = (v) => (v <= limit ? v / limit : 1 + Math.log2(v / limit)),
    top = Math.max(1.9, step(most)) * 1.06,
    Y = (v) => B - Math.min(1, step(v) / top) * (B - T);
  if (look.sheet) {
    g.clearRect(0, 0, W, H);
    g.fillStyle = look.sheet;
    g.beginPath();
    g.roundRect(0, 0, W, H, 24);
    g.fill();
  }
  g.textBaseline = 'middle';
  const text = (s, x, y, colour, align = 'left', size = 25) => {
    g.font = `700 ${size}px "Instrument Sans"`;
    g.textAlign = align;
    g.fillStyle = colour;
    g.fillText(s, x, y);
    return g.measureText(s).width;
  };
  // the same two numbers the limit is made from, see LipMeter.setLimit
  const usually = share(normal, 0.6),
    atMost = share(still, 0.9),
    write = (v) => (v < 10 ? v.toFixed(1) : Math.round(v));
  text('HOW MUCH YOUR LIPS MOVED', L, 38 * z, look.title, 'left', look.size);
  text('a resting face is 1', R, 38 * z, look.quiet, 'right', 21 * z);
  const next = L + 34 * z + text(`the usual way: ${write(usually)}`, L, 74 * z, look.usual[1], 'left', 25 * z);
  if (k > 0.36) text(`with still lips: ${write(atMost)}`, next, 74 * z, look.still[1], 'left', 25 * z);
  const curve = (list, share, fill, edge) => {
    if (share <= 0 || list.length < 4) return;
    const a = list[0][0],
      b = list.at(-1)[0],
      X = (t) => L + ((t - a) / (b - a)) * (R - L),
      S = list.map((p, i) => [
        X(p[0]),
        Y((Math.max(p[1], list[i - 1]?.[1] || 0) + p[1] + (list[i + 1]?.[1] ?? p[1])) / 3),
      ]);
    g.save();
    g.beginPath();
    g.rect(L, 0, (R - L) * share, look.h);
    g.clip();
    g.beginPath();
    g.moveTo(S[0][0], B);
    for (const [x, y] of S) g.lineTo(x, y);
    g.lineTo(S.at(-1)[0], B);
    g.closePath();
    g.fillStyle = fill;
    g.fill();
    g.beginPath();
    S.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y)));
    g.strokeStyle = edge;
    g.lineWidth = 4;
    g.lineJoin = 'round';
    g.stroke();
    g.restore();
  };
  curve(normal, part(k, 0, 0.42), ...look.usual);
  curve(still, part(k, 0.36, 0.78), ...look.still);
  g.fillStyle = look.base;
  g.fillRect(L, B, R - L, 2);
  const s = part(k, 0.78, 1);
  if (s > 0) {
    g.setLineDash([14, 10]);
    g.strokeStyle = look.limit;
    g.lineWidth = 4 * z;
    g.beginPath();
    g.moveTo(L, Y(limit));
    g.lineTo(L + (R - L) * s, Y(limit));
    g.stroke();
    g.setLineDash([]);
  }
  if (s >= 1) {
    g.fillStyle = look.limit;
    g.beginPath();
    g.roundRect(R - 178 * z, Y(limit) - 44 * z, 178 * z, 36 * z, 9);
    g.fill();
    text(`your limit: ${write(limit)}`, R - 89 * z, Y(limit) - 25 * z, look.tag, 'center', 24 * z);
  }
}
