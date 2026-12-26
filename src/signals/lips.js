// Reads lip movement from the SDK's 478 face points (x, y in pixels).
//
// Everything is a distance divided by the size of the face, so leaning, turning a little or tilting
// the head does not count. What matters is how fast the mouth changes shape, not how open it is:
// a performer holds the lips slightly apart and still.

const EYES = [33, 263]; // outer eye corners, the width of the face scale
const NOSE_TOP = 168;
const FOREHEAD = 10;
const NOSE_TIP = 1;
const CHIN = 152;
const GAPS = [
  [13, 14],
  [82, 87],
  [312, 317],
];

const KEYS = ['gap', 'height', 'width', 'jaw'];
const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);

// Shape of the mouth in one frame, in units of face size.
function shape(p) {
  const size = Math.sqrt(Math.max(1e-6, dist(p[EYES[0]], p[EYES[1]]) * dist(p[FOREHEAD], p[NOSE_TOP])));
  const gap = GAPS.reduce((s, [a, b]) => s + dist(p[a], p[b]), 0) / GAPS.length / size;
  return {
    size,
    gap, // between the lips
    height: dist(p[0], p[17]) / size, // outer lips, top to bottom
    width: dist(p[61], p[291]) / size, // corner to corner
    jaw: dist(p[NOSE_TIP], p[CHIN]) / size, // chin drop
  };
}

// The gap between the lips survives nodding and turning best, so it counts most.
const WEIGHT = { gap: 1, height: 0.8, width: 0.5, jaw: 0.35 };
// Turning and nodding also move the mouth in the picture. How much is learned from this person while
// nobody is talking, and taken away again. HEAD holds the smallest head movement worth learning from.
// Somebody who opens the mouth at the mirror teaches us nothing about the head: above OPENED the lips did it themselves.
// The three curved terms are there because a mouth in the picture does not change evenly while the head turns.
const OPENED = 0.012,
  LEVEL = 0.4,
  HEAD = { yaw: 0.012, nod: 0.01, roll: 0.01, size: 0.006, yaw2: 0.004, nod2: 0.004, both: 0.004 },
  HKEYS = Object.keys(HEAD);
const TERMS = HKEYS.length;
class HeadShare {
  constructor() {
    this.n = 0;
    this.xx = HKEYS.map(() => HKEYS.map(() => 0));
    this.xy = Object.fromEntries(KEYS.map((k) => [k, HKEYS.map(() => 0)]));
    this.w = Object.fromEntries(KEYS.map((k) => [k, HKEYS.map(() => 0)]));
  }
  learn(head, mouth) {
    this.n++;
    const a = Math.max(1 / this.n, 1 / 900),
      x = HKEYS.map((k) => head[k] / HEAD[k]);
    for (let i = 0; i < TERMS; i++) {
      for (let j = 0; j < TERMS; j++) this.xx[i][j] += a * (x[i] * x[j] - this.xx[i][j]);
      for (const k of KEYS) this.xy[k][i] += a * (x[i] * mouth[k] - this.xy[k][i]);
    }
    if (this.n > 30 && this.n % 10 === 0) for (const k of KEYS) this.w[k] = solve(this.xx, this.xy[k], 0.6);
  }
  of(head, k) {
    let s = 0;
    for (let i = 0; i < TERMS; i++) s += this.w[k][i] * (head[HKEYS[i]] / HEAD[HKEYS[i]]);
    return s;
  }
}
// Small ridge regression by elimination.
function solve(A, b, ridge) {
  const m = A.map((r, i) => [...r.map((v, j) => v + (i === j ? ridge : 0)), b[i]]),
    n = m.length;
  for (let i = 0; i < n; i++) {
    let p = i;
    for (let r = i + 1; r < n; r++) if (Math.abs(m[r][i]) > Math.abs(m[p][i])) p = r;
    [m[i], m[p]] = [m[p], m[i]];
    for (let r = 0; r < n; r++)
      if (r !== i) {
        const f = m[r][i] / m[i][i];
        for (let c = i; c <= n; c++) m[r][c] -= f * m[i][c];
      }
  }
  return m.map((r, i) => r[n] / r[i]);
}
// Smallest noise level we accept per part, so a frozen picture cannot make the meter explode.
const FLOOR = { gap: 0.0022, height: 0.003, width: 0.0035, jaw: 0.0045 };

const LEAST = 1.8; // the lowest limit, in units of the resting noise. Still lips of a real person stay below 1.2

class LipMeter {
  constructor(opts = {}) {
    this.fast = opts.fast || 0.045; // seconds, smooths single-frame jitter
    this.slow = opts.slow || 0.45; // seconds, follows the held pose
    this.hold = opts.hold || 0.12; // seconds, how quickly the reading falls back
    this.noise = { ...FLOOR };
    this.head = new HeadShare();
    this.limit = opts.limit || 5;
    this.reset();
  }

  reset() {
    this.f = null;
    this.s = null;
    this.t = null;
    this.move = 0;
    this.restSamples = [];
  }

  // One frame in, the current movement out. 1 is about the noise of a resting face.
  // `head` is where the head points (from features), `quiet` says that nobody is talking right now.
  push(points, t, head, quiet) {
    const now = shape(points),
      h = head && {
        yaw: head.yaw,
        nod: head.nod,
        roll: head.roll,
        size: Math.log(now.size),
        yaw2: head.yaw ** 2,
        nod2: (head.nod - LEVEL) ** 2,
        both: head.yaw * (head.nod - LEVEL),
      };
    if (!this.f || t - this.t > 0.5 || t < this.t) {
      this.f = { ...now };
      this.s = { ...now };
      this.hf = h && { ...h };
      this.hs = h && { ...h };
      this.t = t;
      this.move = 0;
      return { ...now, move: 0, raw: 0 };
    }
    const dt = Math.max(0.001, t - this.t);
    this.t = t;
    const a = 1 - Math.exp(-dt / this.fast);
    const b = 1 - Math.exp(-dt / this.slow);
    let sum = 0,
      w = 0;
    const band = {},
      turn = {};
    for (const k of KEYS) {
      this.f[k] += a * (now[k] - this.f[k]);
      this.s[k] += b * (now[k] - this.s[k]);
      band[k] = this.f[k] - this.s[k];
    }
    if (h && this.hf) {
      for (const k of HKEYS) {
        this.hf[k] += a * (h[k] - this.hf[k]);
        this.hs[k] += b * (h[k] - this.hs[k]);
        turn[k] = this.hf[k] - this.hs[k];
      }
      if (Math.abs(band.gap) > OPENED) this.opened = t;
      if (quiet && !(t - this.opened < 0.5)) this.head.learn(turn, band);
      for (const k of KEYS) band[k] -= this.head.of(turn, k);
    }
    for (const k of KEYS) {
      const z = band[k] / this.noise[k];
      sum += WEIGHT[k] * z * z;
      w += WEIGHT[k];
    }
    const raw = Math.sqrt(sum / w);
    // Rises at once, falls back slowly.
    this.move = Math.max(raw, this.move * Math.exp(-dt / this.hold));
    return { ...now, move: this.move, raw, band };
  }

  // Learn the noise of this face, camera and light while the person sits still.
  learnRest(bands) {
    if (bands.length < 20) return false;
    for (const k of KEYS) {
      const v = bands.map((x) => Math.abs(x[k])).sort((m, n) => m - n);
      const mad = v[Math.floor(v.length * 0.5)] * 1.4826;
      this.noise[k] = Math.max(FLOOR[k], mad);
    }
    return true;
  }

  // Personal limit: between "holding still while speaking" and "speaking normally". Many people hardly move their lips even
  // when they talk normally, so the limit may be low, but never so low that a face at rest could reach it.
  setLimit(stillMoves, normalMoves) {
    const q = (a, p) => {
      const s = [...a].sort((m, n) => m - n);
      return s[Math.min(s.length - 1, Math.floor(p * s.length))];
    };
    const still = q(stillMoves, 0.9),
      normal = q(normalMoves, 0.6);
    this.limit =
      normal > still
        ? Math.max(Math.min(LEAST, normal * 0.67), Math.sqrt(still * normal))
        : Math.max(LEAST, still * 1.15);
    return { still, normal, limit: this.limit, clear: normal > still * 1.6 };
  }
}

// Turns the movement into "caught" moments: over the limit for long enough, only while a line is on.
class Heckler {
  constructor(opts = {}) {
    this.need = opts.need || 0.15;
    this.rest = opts.rest || 1.0;
    this.reset();
  }
  reset() {
    this.over = 0;
    this.t = null;
    this.quietUntil = 0;
  }
  push(move, limit, t, listening) {
    const dt = this.t == null ? 0 : Math.min(0.1, Math.max(0, t - this.t));
    this.t = t;
    if (!listening || t < this.quietUntil) {
      this.over = 0;
      return { caught: false, strain: Math.min(1, move / limit) };
    }
    this.over = move > limit ? this.over + dt : Math.max(0, this.over - dt * 2);
    const caught = this.over >= this.need;
    if (caught) {
      this.over = 0;
      this.quietUntil = t + this.rest;
    }
    return { caught, strain: Math.min(1, move / limit) };
  }
}

export { shape, LipMeter, Heckler, KEYS };
