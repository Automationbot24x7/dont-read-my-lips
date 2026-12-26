// Turns the 478 face points into the pose of the wooden figure.
// Everything is mirrored, so you look into a wooden mirror, and measured against your own resting face.
import { shape } from './lips.js';

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const soft = (v, most) => most * Math.tanh(v / most); // small movements in full, large ones ever less
const middle = (a, at = 0.5) => {
  const s = [...a].sort((x, y) => x - y);
  return s[Math.floor(s.length * at)] || 0;
};
// r is your right side, which is the right side of the mirror and of the picture.
const P = {
  r: { out: 33, in: 133, top: 159, low: 145, brow: 105, iris: 468, side: 234, corner: 61 },
  l: { out: 263, in: 362, top: 386, low: 374, brow: 334, iris: 473, side: 454, corner: 291 },
  nose: 1,
  chin: 152,
  crown: 10,
};

export function features(p, W) {
  const q = (i) => ({ x: W - p[i].x, y: p[i].y }),
    s = shape(p),
    a = q(P.r.out),
    b = q(P.l.out),
    e = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
  const roll = Math.atan2(a.y - b.y, a.x - b.x),
    c = Math.cos(-roll),
    d = Math.sin(-roll);
  const up = (i) => {
    const v = q(i),
      x = v.x - e.x,
      y = v.y - e.y;
    return { x: (x * c - y * d) / s.size, y: (x * d + y * c) / s.size };
  };
  const nose = up(P.nose),
    crown = up(P.crown),
    out = { roll, gap: s.gap, height: s.height, width: s.width, size: s.size, cx: e.x, cy: e.y };
  const sr = up(P.r.side),
    sl = up(P.l.side);
  out.yaw = (nose.x - (sr.x + sl.x) / 2) / Math.max(0.2, (sr.x - sl.x) / 2);
  out.nod = nose.y / Math.max(0.2, nose.y - crown.y);
  let gx = 0,
    gy = 0,
    n = 0;
  for (const k of ['r', 'l']) {
    const o = up(P[k].out),
      i = up(P[k].in),
      t = up(P[k].top),
      l = up(P[k].low),
      w = Math.hypot(o.x - i.x, o.y - i.y);
    out['lid_' + k] = Math.hypot(t.x - l.x, t.y - l.y) / w;
    out['brow_' + k] = (o.y + i.y) / 2 - up(P[k].brow).y;
    out['corner_' + k] = up(P[k].corner).y;
    const g = up(P[k].iris),
      u = (g.x - (o.x + i.x) / 2) / w,
      v = (g.y - (o.y + i.y) / 2) / w;
    if (Math.abs(u) < 0.5 && Math.abs(v) < 0.5) {
      gx += u;
      gy += v;
      n++;
    }
  }
  out.gazeX = n ? gx / n : 0;
  out.gazeY = n ? gy / n : 0;
  return out;
}
export const FEATURES = [
  'yaw',
  'nod',
  'roll',
  'gap',
  'width',
  'lid_r',
  'lid_l',
  'brow_r',
  'brow_l',
  'corner_r',
  'corner_l',
  'gazeX',
  'gazeY',
  'cx',
  'cy',
  'size',
];

export class FaceDriver {
  constructor() {
    this.rest = null;
    this.seen = [];
    this.n = 0;
    this.dark = -99;
    this.wink = 0;
    this.winkL = this.winkR = -99;
    this.word = false;
    this.pose = {
      yaw: 0,
      pitch: 0,
      roll: 0,
      jaw: 0,
      lidL: 0,
      lidR: 0,
      browL: 0,
      browR: 0,
      gaze: { x: 0, y: 0 },
      smile: 0,
      sway: 0,
      near: 0,
    };
  }
  // Asked to sit still: whatever comes now is the resting face, also when the camera stands at the side.
  sit() {
    this.rest = null;
    this.seen = [];
    this.asked = true;
  }
  // The resting face, learned from a few quiet seconds. Until then the first frames with a straight head are used:
  // whoever sees himself in wood for the first time turns the head at once.
  learn(list = this.seen) {
    if (list.length < 8) return false;
    this.rest = {};
    for (const k of FEATURES)
      this.rest[k] = middle(
        list.map((f) => f[k]),
        /^lid/.test(k) ? 0.7 : 0.5,
      );
    return true;
  }
  // `shut` is the engine's own word that the eyes are closing.
  push(points, W, shut = false) {
    const f = features(points, W);
    if (
      this.seen.length < 60 &&
      (this.asked || !this.seen.length || (Math.abs(f.yaw) < 0.12 && Math.abs(f.roll) < 0.16))
    ) {
      this.seen.push(f);
      this.learn(this.seen);
    }
    const r = this.rest || f,
      p = this.pose;
    this.last = f;
    p.yaw = soft((f.yaw - r.yaw) * 1.1, 0.42);
    p.pitch = soft((f.nod - r.nod) * 3.2, 0.36);
    p.roll = soft(-(f.roll - r.roll) * 1.15, 0.4);
    p.jaw = clamp((f.gap - Math.min(r.gap, 0.05) - 0.012) / 0.22);
    // Eyelids. With the head turned, the eye on the far side cannot be read, so the near one speaks for both. Both move
    // together: a wink has to be clear and last a moment. The engine's own word counts for blinks too quick for the points.
    const turn = f.yaw - r.yaw,
      k = clamp((Math.abs(turn) - 0.08) / 0.1),
      l = f.lid_l / Math.max(0.05, r.lid_l),
      e = f.lid_r / Math.max(0.05, r.lid_r),
      v = (l + e) / 2 + ((turn < 0 ? e : l) - (l + e) / 2) * k;
    const now = ++this.n,
      word = shut && !this.word;
    this.word = shut;
    if (v < 0.42) this.dark = now + 1;
    else if (word && now - this.dark > 12) this.dark = now + 4;
    this.wink = !k && Math.min(l, e) < 0.4 && Math.max(l, e) > 0.75 ? this.wink + 1 : 0;
    if (this.wink > 5) this[l < e ? 'winkL' : 'winkR'] = now + 3;
    const lid = v > 1 ? Math.max(-0.25, (1 - v) * 1.6) : clamp((0.85 - v) / 0.6);
    p.lidL = p.lidR = lid;
    if (this.dark >= now) p.lidL = p.lidR = 1;
    else {
      if (this.winkL >= now) {
        p.lidL = 1;
        p.lidR = 0;
      }
      if (this.winkR >= now) {
        p.lidR = 1;
        p.lidL = 0;
      }
    }
    p.browL = clamp((f.brow_l - r.brow_l) * 7, -1, 1);
    p.browR = clamp((f.brow_r - r.brow_r) * 7, -1, 1);
    p.gaze.x = clamp((f.gazeX - r.gazeX) * 4.5, -1, 1);
    p.gaze.y = clamp(-(f.gazeY - r.gazeY) * 5, -1, 1);
    p.smile = clamp((f.width - r.width) * 3 + (r.corner_l - f.corner_l + (r.corner_r - f.corner_r)) * 4);
    p.sway = clamp(((f.cx - r.cx) / Math.max(40, r.size)) * 0.5, -1, 1);
    p.near = clamp(f.size / Math.max(1, r.size) - 1, -0.4, 0.6);
    return p;
  }
}
