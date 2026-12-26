// The puppet's voice: your own voice, moved up, spliced at whole pitch periods so it stays clean.
// Plain arithmetic, so the same code runs live in the audio thread and offline for replays.
export class Shifter {
  constructor(rate = 48000, { ratio = 1.55, wobble = 0.012 } = {}) {
    this.rate = rate;
    this.ratio = ratio;
    this.wobble = wobble;
    this.n = 1 << Math.ceil(Math.log2(rate * 0.35));
    this.mask = this.n - 1;
    this.buf = new Float32Array(this.n);
    this.w = 0;
    this.near = Math.round(rate * 0.004);
    this.minLag = Math.round(rate / 420);
    this.maxLag = Math.round(rate / 68);
    this.fadeLen = Math.round(rate * 0.006);
    this.r = -this.near - this.maxLag;
    this.old = 0;
    this.fade = 0;
    this.t = 0;
    // tone: little bass, a nasal bump, softly pressed together
    this.hp = [0, 0];
    this.bp = [0, 0, 0, 0];
    const f0 = 1900,
      Q = 1.1,
      w0 = (2 * Math.PI * f0) / rate,
      al = Math.sin(w0) / (2 * Q),
      A = Math.pow(10, 7 / 40),
      a0 = 1 + al / A;
    this.pk = [
      (1 + al * A) / a0,
      (-2 * Math.cos(w0)) / a0,
      (1 - al * A) / a0,
      (-2 * Math.cos(w0)) / a0,
      (1 - al / A) / a0,
    ];
    this.hpA = Math.exp((-2 * Math.PI * 190) / rate);
  }
  at(pos) {
    const i = Math.floor(pos),
      f = pos - i,
      b = this.buf,
      m = this.mask;
    return b[i & m] * (1 - f) + b[(i + 1) & m] * f;
  }
  // How far to jump back so that the wave carries on without a step.
  lag() {
    const b = this.buf,
      m = this.mask,
      r = Math.floor(this.r),
      len = this.maxLag;
    let best = 0,
      at = this.maxLag;
    const back = r - len;
    let e0 = 1e-6;
    for (let i = 0; i < len; i += 4) {
      const v = b[(back + i) & m];
      e0 += v * v;
    }
    for (let L = this.minLag; L <= this.maxLag; L += 2) {
      let s = 0,
        e = 1e-6;
      for (let i = 0; i < len; i += 4) {
        const x = b[(back + i) & m],
          y = b[(back + i - L) & m];
        s += x * y;
        e += y * y;
      }
      const c = s / Math.sqrt(e0 * e) - L * 2e-5;
      if (c > best) {
        best = c;
        at = L;
      }
    }
    if (best > 0.25) {
      let s2 = 0,
        a2 = at;
      for (let L = at - 2; L <= at + 2; L++) {
        let s = 0;
        for (let i = 0; i < len; i += 2) s += b[(back + i) & m] * b[(back + i - L) & m];
        if (s > s2) {
          s2 = s;
          a2 = L;
        }
      }
      at = a2;
    }
    const need = this.maxLag * 0.8;
    return at * Math.max(1, Math.round(need / at));
  }
  process(input, output, gain = 1) {
    for (let i = 0; i < input.length; i++) {
      this.buf[this.w & this.mask] = input[i];
      this.w++;
      this.t += 1 / this.rate;
      const ratio = this.ratio * (1 + this.wobble * Math.sin(this.t * 34) * Math.sin(this.t * 3.1));
      this.r += ratio;
      if (this.w - this.r < this.near + 2) {
        this.old = this.r;
        this.r -= this.lag();
        this.fade = this.fadeLen;
      }
      let y = this.at(this.r);
      if (this.fade > 0) {
        this.old += ratio;
        const k = this.fade / this.fadeLen,
          g = 0.5 - 0.5 * Math.cos(Math.PI * k);
        y = y * (1 - g) + this.at(Math.min(this.old, this.w - 2)) * g;
        this.fade--;
      }
      const h = this.hpA * (this.hp[1] + y - this.hp[0]);
      this.hp[0] = y;
      this.hp[1] = h;
      const p = this.pk,
        z = this.bp,
        o = p[0] * h + p[1] * z[0] + p[2] * z[1] - p[3] * z[2] - p[4] * z[3];
      z[1] = z[0];
      z[0] = h;
      z[3] = z[2];
      z[2] = o;
      output[i] = Math.tanh(o * 1.6 * gain) * 0.8;
    }
  }
}
// Loudness of a voice as a mouth: 0 closed, 1 wide open.
export class Mouth {
  constructor() {
    this.env = 0;
    this.top = 0.05;
    this.floor = 0.004;
    this.v = 0;
  }
  push(rms, dt) {
    const k = rms > this.env ? 1 - Math.exp(-dt / 0.012) : 1 - Math.exp(-dt / 0.055);
    this.env += (rms - this.env) * k;
    this.top = Math.max(this.env, this.top * Math.exp(-dt / 6), 0.008);
    this.floor += (Math.min(this.env, 0.03) - this.floor) * (this.env < this.floor ? 0.1 : dt * 0.05);
    const x = (this.env - this.floor * 1.8) / Math.max(0.004, this.top * 0.72 - this.floor);
    this.v = Math.max(0, Math.min(1, x));
    return Math.pow(this.v, 0.75);
  }
}

// Shuts the puppet up between the words, so she never sings along with the noise of the room.
export class Gate {
  constructor(rate = 48000, open = 0.005) {
    const k = (s) => 1 - Math.exp(-1 / (rate * s));
    this.open = open;
    this.e = 0;
    this.g = 0;
    this.hold = 0;
    this.up = k(0.002);
    this.down = k(0.018);
    this.rise = k(0.004);
    this.fall = k(0.05);
    this.keep = rate * 0.11;
  }
  step(x) {
    const a = Math.abs(x);
    this.e += (a - this.e) * (a > this.e ? this.up : this.down);
    if (this.e > this.open) this.hold = this.keep;
    else if (this.hold > 0) this.hold--;
    const want = this.hold > 0 ? 1 : 0.03;
    return (this.g += (want - this.g) * (want > this.g ? this.rise : this.fall));
  }
}
