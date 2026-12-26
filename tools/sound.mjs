// Makes every noise and tune of the theatre from scratch: node tools/sound.mjs [name ...]
// Writes sound-work/*.wav, tools/crowd.py adds the crowd and packs everything as mp3. No samples, so nothing to license.
import fs from 'node:fs';
import path from 'node:path';
const R = 48000,
  OUT = path.join(import.meta.dirname, '..', 'sound-work'),
  TAU = Math.PI * 2;
fs.mkdirSync(OUT, { recursive: true });
let seed = 7;
const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647,
  noise = () => rnd() * 2 - 1,
  midi = (n) => 440 * 2 ** ((n - 69) / 12);
const buf = (s) => new Float32Array(Math.ceil(s * R));
const mix = (to, x, t, g = 1) => {
  const o = Math.round(t * R);
  for (let i = 0; i < x.length && o + i < to.length; i++) if (o + i >= 0) to[o + i] += x[i] * g;
};
const biquad = (x, type, f, q = 0.7, gain = 0) => {
  const y = new Float32Array(x.length),
    fn = typeof f === 'function' ? f : null;
  let a1, a2, b0, b1, b2;
  const set = (f0) => {
    const w = (TAU * Math.min(f0, R * 0.45)) / R,
      c = Math.cos(w),
      al = Math.sin(w) / (2 * q),
      A = 10 ** (gain / 40);
    let a0;
    if (type === 'lp') {
      b1 = 1 - c;
      b0 = b2 = b1 / 2;
      a0 = 1 + al;
      a1 = -2 * c;
      a2 = 1 - al;
    } else if (type === 'hp') {
      b1 = -(1 + c);
      b0 = b2 = (1 + c) / 2;
      a0 = 1 + al;
      a1 = -2 * c;
      a2 = 1 - al;
    } else if (type === 'bp') {
      b0 = al;
      b1 = 0;
      b2 = -al;
      a0 = 1 + al;
      a1 = -2 * c;
      a2 = 1 - al;
    } else {
      b0 = 1 + al * A;
      b1 = -2 * c;
      b2 = 1 - al * A;
      a0 = 1 + al / A;
      a1 = -2 * c;
      a2 = 1 - al / A;
    }
    b0 /= a0;
    b1 /= a0;
    b2 /= a0;
    a1 /= a0;
    a2 /= a0;
  };
  set(fn ? fn(0) : f);
  let x1 = 0,
    x2 = 0,
    y1 = 0,
    y2 = 0;
  for (let i = 0; i < x.length; i++) {
    if (fn && i % 32 === 0) set(fn(i / R));
    const v = b0 * x[i] + b1 * x1 + b2 * x2 - a1 * y1 - a2 * y2;
    x2 = x1;
    x1 = x[i];
    y2 = y1;
    y1 = v;
    y[i] = v;
  }
  return y;
};
const save = (name, x, peak = 0.89) => {
  let p = 1e-6;
  for (const v of x) p = Math.max(p, Math.abs(v));
  const b = Buffer.alloc(44 + x.length * 2);
  b.write('RIFF', 0);
  b.writeUInt32LE(36 + x.length * 2, 4);
  b.write('WAVEfmt ', 8);
  b.writeUInt32LE(16, 16);
  b.writeUInt16LE(1, 20);
  b.writeUInt16LE(1, 22);
  b.writeUInt32LE(R, 24);
  b.writeUInt32LE(R * 2, 28);
  b.writeUInt16LE(2, 32);
  b.writeUInt16LE(16, 34);
  b.write('data', 36);
  b.writeUInt32LE(x.length * 2, 40);
  for (let i = 0; i < x.length; i++) b.writeInt16LE(Math.round((x[i] / p) * peak * 32767), 44 + i * 2);
  fs.writeFileSync(path.join(OUT, name + '.wav'), b);
  console.log(name.padEnd(10), (x.length / R).toFixed(2) + ' s');
};
const env = (t, a, d) => Math.min(1, t / a) * Math.exp(-t / d);
// ---- instruments of a small pit band ----
const piano = (n, len = 0.5, v = 1) => {
  const f = midi(n),
    x = buf(len + 0.35),
    B = 0.00035 * (1 + (n - 40) / 30);
  for (const det of [0.9988, 1.0009, 1.0021])
    for (let h = 1; h <= 14; h++) {
      const fh = f * det * h * Math.sqrt(1 + B * h * h);
      if (fh > 13000) break;
      const a = (v / h ** 1.15) * (h % 7 === 0 ? 0.3 : 1),
        d = (0.75 / (1 + h * 0.34)) * (1 + (60 - n) / 60),
        ph = rnd() * 6;
      for (let i = 0; i < x.length; i++) {
        const t = i / R;
        x[i] +=
          a *
          Math.sin(TAU * fh * t + ph) *
          Math.min(1, t / 0.0025) *
          Math.exp(-t / d) *
          (t > len ? Math.exp(-(t - len) / 0.05) : 1);
      }
    }
  const k = biquad(
    Float32Array.from({ length: Math.round(R * 0.03) }, (_, i) => noise() * Math.exp(-i / (R * 0.006))),
    'bp',
    1800,
    0.8,
  );
  mix(x, k, 0, 0.5 * v);
  return x;
};
const tuba = (n, len = 0.3, v = 1) => {
  const f = midi(n),
    x = buf(len + 0.12);
  let p = 0;
  for (let i = 0; i < x.length; i++) {
    const t = i / R,
      g = Math.min(1, t / 0.03) * (t > len ? Math.exp(-(t - len) / 0.035) : 1 - (0.3 * t) / len),
      fr = f * (1 - 0.035 * Math.exp(-t / 0.018));
    p += (TAU * fr) / R;
    const b = 1.6 * Math.exp(-t / 0.09) + 0.8;
    x[i] =
      v *
      g *
      Math.tanh(
        1.4 * (Math.sin(p) + 0.42 * b * Math.sin(2 * p) + 0.22 * b * Math.sin(3 * p) + 0.1 * b * Math.sin(4 * p)),
      ) *
      0.8;
  }
  return biquad(x, 'lp', 1100, 0.7);
};
const clar = (n, len = 0.25, v = 1, vib = 0.004, from = 0) => {
  const f = midi(n),
    x = buf(len + 0.06);
  let p = 0;
  for (let i = 0; i < x.length; i++) {
    const t = i / R,
      g = Math.min(1, t / 0.02) * (t > len ? Math.exp(-(t - len) / 0.018) : 1),
      fr = f * 2 ** ((from * Math.exp(-t / 0.05)) / 12) * (1 + vib * Math.sin(TAU * 5.4 * t) * Math.min(1, t * 4));
    p += (TAU * fr) / R;
    const s =
      Math.sin(p) + 0.62 * Math.sin(3 * p) + 0.32 * Math.sin(5 * p) + 0.13 * Math.sin(7 * p) + 0.07 * Math.sin(2 * p);
    x[i] = v * g * 0.55 * s + noise() * 0.012 * g;
  }
  return biquad(x, 'lp', 5200, 0.6);
};
const bone = (n0, n1, len, v = 1, wah = 5) => {
  const x = buf(len + 0.1);
  let p = 0;
  for (let i = 0; i < x.length; i++) {
    const t = i / R,
      k = t / len,
      n = n0 + (n1 - n0) * k + 0.25 * Math.sin(TAU * 5.6 * t) * Math.min(1, k * 2),
      g = Math.min(1, t / 0.05) * (t > len ? Math.exp(-(t - len) / 0.04) : 1);
    p += (TAU * midi(n)) / R;
    let s = 0;
    for (let h = 1; h < 12; h++) s += Math.sin(h * p) / h ** 0.9;
    x[i] = v * g * s * 0.4;
  }
  return biquad(x, 'lp', (t) => 500 + 900 * (0.5 - 0.5 * Math.cos(TAU * wah * t)), 2.2);
};
const brush = (len = 0.09, v = 1, f = 5200) =>
  biquad(
    Float32Array.from(buf(len), (_, i) => noise() * env(i / R, 0.002, len / 3) * v),
    'hp',
    f,
    0.7,
  );
const kick = (v = 1) => {
  const x = buf(0.22);
  let p = 0;
  for (let i = 0; i < x.length; i++) {
    const t = i / R;
    p += (TAU * (52 + 90 * Math.exp(-t / 0.018))) / R;
    x[i] = v * Math.sin(p) * Math.exp(-t / 0.07);
  }
  return x;
};
const snare = (v = 1) => {
  const x = biquad(
      Float32Array.from(buf(0.16), (_, i) => noise() * Math.exp(-i / R / 0.045)),
      'hp',
      1400,
      0.7,
    ),
    y = buf(0.16);
  for (let i = 0; i < y.length; i++) {
    const t = i / R;
    y[i] = v * (x[i] * 0.7 + 0.5 * Math.sin(TAU * 196 * t) * Math.exp(-t / 0.03));
  }
  return y;
};
const cymbal = (len = 1.6, v = 1) => {
  const x = buf(len),
    fs_ = [2093, 2637, 3249, 4021, 5173, 6389, 7919];
  for (const f of fs_) {
    const ph = rnd() * 6;
    for (let i = 0; i < x.length; i++) {
      const t = i / R;
      x[i] +=
        Math.sign(Math.sin(TAU * f * t + ph + 2 * Math.sin(TAU * f * 1.41 * t))) * 0.06 * Math.exp(-t / (len * 0.28));
    }
  }
  for (let i = 0; i < x.length; i++) x[i] += noise() * 0.5 * Math.exp(-i / R / (len * 0.22));
  return biquad(x, 'hp', 4200, 0.6).map((y) => y * v);
};
// A tune is a list of [beat, length in beats, note]. Oom-pah underneath comes from the chords.
const CH = {
  C: [36, 43, [60, 64, 67]],
  G7: [31, 38, [59, 62, 65]],
  F: [41, 36, [60, 65, 69]],
  A7: [33, 40, [61, 64, 67]],
  D7: [38, 33, [60, 62, 66]],
  Dm: [38, 33, [62, 65, 69]],
  Am: [33, 40, [60, 64, 69]],
  E7: [40, 35, [59, 62, 68]],
};
const band = (bpm, chords, tune, { swing = 0.1, tail = 1.5, end = true } = {}) => {
  const b = 60 / bpm,
    x = buf(chords.length * 4 * b + tail),
    at = (k) =>
      (Math.floor(k) + (k % 1 >= 0.5 ? 0.5 + swing + ((k % 1) - 0.5) * (1 - 2 * swing) : (k % 1) * (1 + 2 * swing))) *
      b;
  chords.forEach((c, m) => {
    const [r, f, tri] = CH[c];
    for (let q = 0; q < 4; q++) {
      const t = at(m * 4 + q);
      if (q % 2 === 0) {
        mix(x, tuba(q ? f : r, b * 0.62, 0.8), t, 0.62);
        mix(x, piano(r + 12, 0.18, 0.6), t, 0.12);
        mix(x, kick(0.8), t, 0.4);
      } else {
        for (const n of tri) mix(x, piano(n, 0.1, 0.8), t + rnd() * 0.006, 0.17);
        mix(x, snare(0.5), t, 0.2);
      }
      mix(x, brush(0.06, 0.6), t, 0.12);
      mix(x, brush(0.05, 0.4), at(m * 4 + q + 0.5), 0.1);
    }
  });
  for (const [k, l, n, lead = 'c'] of tune) {
    const t = at(k) + rnd() * 0.005,
      d = l * b * 0.86;
    if (lead === 'c') mix(x, clar(n, d, 0.9, 0.005, rnd() < 0.3 ? -1 : 0), t, 0.42);
    mix(x, piano(n + (lead === 'p' ? 0 : 0), Math.max(0.12, d), 0.9), t, lead === 'p' ? 0.42 : 0.2);
    if (lead === 'p') mix(x, piano(n + 12, Math.max(0.1, d), 0.6), t, 0.2);
  }
  if (end) mix(x, cymbal(1.5, 0.7), at(chords.length * 4 - 1), 0.35);
  return x;
};
const MAKE = {
  roll: () => {
    const x = buf(1.6);
    for (let t = 0; t < 1.6; t += 1 / 27)
      mix(x, snare(0.55 + 0.35 * rnd() + 0.15 * Math.sin(t * 7.85)), t + rnd() * 0.004, 0.5);
    const y = biquad(x, 'lp', 6500);
    const n = Math.round(0.15 * R);
    for (let i = 0; i < n; i++) {
      const k = i / n;
      y[i] = y[i] * k + y[y.length - n + i] * (1 - k);
    }
    return y.slice(0, y.length - n);
  },
  thud: () => {
    const x = buf(0.7);
    mix(x, kick(1), 0, 1);
    mix(
      x,
      biquad(
        Float32Array.from(buf(0.25), (_, i) => noise() * Math.exp(-i / R / 0.03)),
        'lp',
        900,
      ),
      0,
      0.9,
    );
    mix(
      x,
      biquad(
        Float32Array.from(buf(0.3), (_, i) => noise() * Math.exp(-i / R / 0.05)),
        'lp',
        500,
      ),
      0.16,
      0.5,
    );
    return x;
  },
  clink: () => {
    const x = buf(0.9);
    for (const [f, g, d] of [
      [2310, 1, 0.16],
      [3890, 0.6, 0.1],
      [5640, 0.4, 0.07],
      [7420, 0.22, 0.05],
    ])
      for (const [o, k] of [
        [0, 1],
        [0.075, 0.45],
      ])
        for (let i = 0; i < x.length; i++) {
          const t = i / R - o;
          if (t > 0) x[i] += g * k * Math.sin(TAU * f * t) * Math.exp(-t / d);
        }
    return x;
  },
  throw: () =>
    biquad(
      Float32Array.from(buf(0.62), (_, i) => {
        const t = i / R;
        return noise() * Math.sin(Math.PI * Math.min(1, t / 0.6)) ** 1.5;
      }),
      'bp',
      (t) => 500 + 1900 * Math.sin(Math.PI * Math.min(1, t / 0.6)),
      2.4,
    ),
  splat: () => {
    const x = buf(0.75);
    mix(
      x,
      biquad(
        Float32Array.from(buf(0.3), (_, i) => noise() * Math.exp(-i / R / 0.045)),
        'lp',
        (t) => 3800 * Math.exp(-t / 0.05) + 260,
        1.4,
      ),
      0,
      1.3,
    );
    mix(x, kick(0.9), 0, 0.8);
    for (let k = 0; k < 9; k++) {
      const f0 = 300 + rnd() * 700,
        d = 0.02 + rnd() * 0.03,
        y = buf(0.09);
      let p = 0;
      for (let i = 0; i < y.length; i++) {
        const t = i / R;
        p += (TAU * f0 * (1 + t * 14)) / R;
        y[i] = Math.sin(p) * env(t, 0.003, d);
      }
      mix(x, y, 0.05 + rnd() * 0.35, 0.3 * rnd() + 0.1);
    }
    return x;
  },
  curtain: () => {
    const x = buf(2.3),
      n = biquad(
        Float32Array.from(x, (_, i) => {
          const t = i / R;
          return noise() * Math.sin(Math.PI * Math.min(1, t / 2.2)) ** 0.8 * (0.75 + 0.25 * Math.sin(TAU * 4.5 * t));
        }),
        'bp',
        (t) => 700 + 500 * Math.sin(t * 2.2),
        0.7,
      );
    mix(x, n, 0, 0.9);
    for (let t = 0.05; t < 2.1; t += 0.115 + rnd() * 0.02) {
      const y = buf(0.05);
      for (let i = 0; i < y.length; i++) {
        const u = i / R;
        y[i] = Math.sin(TAU * (1500 + 500 * rnd() * 0) * u) * Math.exp(-u / 0.007);
      }
      mix(x, y, t, 0.1 + 0.05 * rnd());
    }
    return x;
  },
  wake: () => {
    const x = buf(0.5);
    let p = 0;
    for (let i = 0; i < x.length; i++) {
      const t = i / R,
        f = 240 + 520 * (1 - Math.exp(-t / 0.05)) + 60 * Math.sin(TAU * 17 * t) * Math.exp(-t / 0.15);
      p += (TAU * f) / R;
      x[i] = (Math.sin(p) + 0.3 * Math.sin(2 * p)) * env(t, 0.008, 0.12);
    }
    return x;
  },
  hook: () => {
    const x = buf(1.0);
    let p = 0;
    for (let i = 0; i < x.length; i++) {
      const t = i / R,
        f = 420 + 1150 * Math.min(1, t / 0.75) ** 1.3 + 14 * Math.sin(TAU * 7 * t);
      p += (TAU * f) / R;
      x[i] =
        (Math.sin(p) + 0.08 * Math.sin(3 * p) + noise() * 0.05) *
        Math.min(1, t / 0.05) *
        (t > 0.76 ? Math.exp(-(t - 0.76) / 0.03) : 1);
    }
    return x;
  },
  ready: () => {
    const x = buf(0.62);
    for (let i = 0; i < 7; i++) mix(x, snare(0.35 + 0.09 * i), 0.026 * i, 0.5);
    mix(x, kick(1), 0.2, 0.9);
    mix(x, snare(1), 0.2, 0.7);
    return x;
  },
  card: () => {
    const x = buf(0.3);
    mix(
      x,
      biquad(
        Float32Array.from(buf(0.14), (_, i) => noise() * Math.exp(-i / R / 0.03)),
        'bp',
        700,
        1.2,
      ),
      0,
      0.9,
    );
    mix(x, kick(0.35), 0.02, 0.5);
    return x;
  },
  // false teeth: two hard rows of small bells without any ring
  clack: () => {
    const x = buf(0.16);
    for (const [o, k] of [
      [0, 1],
      [0.011, 0.55],
      [0.019, 0.3],
    ]) {
      for (const [f, g, d] of [
        [1380, 0.8, 0.012],
        [2240, 1, 0.009],
        [3650, 0.7, 0.006],
        [5200, 0.35, 0.004],
        [310, 0.8, 0.018],
      ])
        mix(
          x,
          Float32Array.from(buf(0.1), (_, i) => Math.sin((TAU * f * i) / R) * Math.exp(-i / R / d)),
          o,
          k * g,
        );
      mix(
        x,
        biquad(
          Float32Array.from(buf(0.02), (_, i) => noise() * Math.exp(-i / R / 0.0016)),
          'hp',
          2600,
          0.8,
        ),
        o,
        k * 1.6,
      );
    }
    return x;
  },
  // the bell on a hotel desk
  ding: () => {
    const x = buf(1.1);
    for (const [f, g, d] of [
      [2093, 1, 0.34],
      [2104, 0.5, 0.3],
      [4395, 0.45, 0.16],
      [6480, 0.3, 0.09],
      [9100, 0.16, 0.05],
    ])
      mix(
        x,
        Float32Array.from(buf(1.1), (_, i) => Math.sin((TAU * f * i) / R) * env(i / R, 0.0012, d)),
        0,
        g,
      );
    mix(
      x,
      biquad(
        Float32Array.from(buf(0.02), (_, i) => noise() * Math.exp(-i / R / 0.0012)),
        'hp',
        3000,
        0.8,
      ),
      0,
      0.8,
    );
    return x;
  },
  // out they come
  pop: () => {
    const x = buf(0.32);
    let p = 0;
    mix(
      x,
      Float32Array.from(buf(0.14), (_, i) => {
        const t = i / R;
        p += (TAU * (230 + 1250 * Math.min(1, t / 0.045) ** 1.6)) / R;
        return Math.sin(p) * Math.min(1, t / 0.003) * Math.exp(-Math.max(0, t - 0.03) / 0.018);
      }),
      0,
      1,
    );
    mix(
      x,
      biquad(
        Float32Array.from(buf(0.05), (_, i) => noise() * Math.exp(-i / R / 0.006)),
        'bp',
        1500,
        1.1,
      ),
      0.036,
      1.1,
    );
    return x;
  },
  // and back in
  gulp: () => {
    const x = buf(0.5);
    for (const [at, from, to, len, g] of [
      [0, 820, 190, 0.13, 1],
      [0.2, 170, 330, 0.09, 0.8],
    ]) {
      let p = 0;
      mix(
        x,
        Float32Array.from(buf(len), (_, i) => {
          const k = i / R / len;
          p += (TAU * from * (to / from) ** k) / R;
          return (Math.sin(p) + 0.25 * Math.sin(2 * p)) * Math.sin(Math.PI * Math.min(1, k)) ** 0.7;
        }),
        at,
        g,
      );
    }
    return x;
  },
  // wooden eyelids: they click when you blink
  lid: () => {
    const x = buf(0.16);
    for (const [o, k, f] of [
      [0, 1, 1750],
      [0.062, 0.4, 2300],
    ]) {
      mix(
        x,
        biquad(
          Float32Array.from(buf(0.03), (_, i) => noise() * Math.exp(-i / R / 0.0032)),
          'bp',
          f,
          2.2,
        ),
        o,
        k * 2.4,
      );
      mix(
        x,
        Float32Array.from(buf(0.05), (_, i) => Math.sin((TAU * f * 0.52 * i) / R) * Math.exp(-i / R / 0.007)),
        o,
        k * 0.5,
      );
    }
    return x;
  },
  shush: () => {
    const x = buf(1.15);
    for (let k = 0; k < 7; k++) {
      const at = k === 0 ? 0 : 0.04 + rnd() * 0.3,
        len = 0.45 + rnd() * 0.3,
        f = 2300 + rnd() * 1500,
        y = biquad(
          biquad(
            Float32Array.from(buf(len), (_, i) => {
              const t = i / R / len;
              return noise() * Math.sin(Math.PI * Math.min(1, t)) ** 0.6;
            }),
            'bp',
            f,
            0.9,
          ),
          'hp',
          1300,
          0.7,
        );
      mix(x, y, at, k === 0 ? 1 : 0.35 + rnd() * 0.4);
    }
    return x;
  },
  press: () => {
    const x = buf(1.3);
    for (const t of [0, 0.11, 0.22, 0.33, 0.44]) {
      mix(
        x,
        biquad(
          Float32Array.from(buf(0.1), (_, i) => noise() * Math.exp(-i / R / 0.012)),
          'bp',
          1500,
          1,
        ),
        t,
        0.5,
      );
      mix(x, kick(0.5), t, 0.5);
    }
    mix(
      x,
      biquad(
        Float32Array.from(buf(0.5), (_, i) => noise() * Math.exp(-i / R / 0.12)),
        'hp',
        2600,
      ),
      0.6,
      0.35,
    );
    mix(x, MAKE.thud(), 0.72, 0.8);
    return x;
  },
  overture: () =>
    band(
      196,
      ['C', 'C', 'G7', 'G7', 'C', 'A7', 'D7', 'G7', 'C', 'C', 'F', 'F', 'C', 'G7', 'C', 'C'],
      [
        [0, 1, 67],
        [1, 0.5, 68],
        [1.5, 0.5, 69],
        [2, 1, 72],
        [3, 1, 76],
        [4, 1.5, 74],
        [5.5, 0.5, 72],
        [6, 2, 69],
        [8, 1, 71],
        [9, 0.5, 72],
        [9.5, 0.5, 74],
        [10, 1, 77],
        [11, 1, 74],
        [12, 3, 71],
        [16, 1, 72],
        [17, 0.5, 74],
        [17.5, 0.5, 75],
        [18, 1, 76],
        [19, 1, 72],
        [20, 1, 73],
        [21, 0.5, 76],
        [21.5, 0.5, 79],
        [22, 2, 76],
        [24, 1, 74],
        [25, 0.5, 73],
        [25.5, 0.5, 74],
        [26, 1, 78],
        [27, 1, 81],
        [28, 1.5, 79],
        [29.5, 0.5, 77],
        [30, 1, 74],
        [31, 1, 71],
        [32, 1, 67],
        [33, 0.5, 68],
        [33.5, 0.5, 69],
        [34, 1, 72],
        [35, 1, 76],
        [36, 1.5, 79],
        [37.5, 0.5, 78],
        [38, 2, 79],
        [40, 1, 81],
        [41, 0.5, 80],
        [41.5, 0.5, 81],
        [42, 1, 84],
        [43, 1, 81],
        [44, 3, 77],
        [48, 1, 76],
        [49, 0.5, 75],
        [49.5, 0.5, 76],
        [50, 1, 79],
        [51, 1, 76],
        [52, 1, 74],
        [53, 1, 71],
        [54, 1, 67],
        [55, 1, 71],
        [56, 1, 72],
        [58, 0.5, 79],
        [59, 1, 84],
      ],
    ),
  finale: () =>
    band(
      208,
      ['C', 'E7', 'A7', 'A7', 'D7', 'G7', 'C', 'C'],
      [
        [0, 0.5, 72, 'p'],
        [0.5, 0.5, 76, 'p'],
        [1, 0.5, 79, 'p'],
        [1.5, 0.5, 84, 'p'],
        [2, 1, 83],
        [3, 1, 79],
        [4, 1, 80],
        [5, 0.5, 79],
        [5.5, 0.5, 80],
        [6, 2, 83],
        [8, 0.5, 81, 'p'],
        [8.5, 0.5, 79, 'p'],
        [9, 0.5, 76, 'p'],
        [9.5, 0.5, 73, 'p'],
        [10, 1, 76],
        [11, 1, 79],
        [12, 3, 81],
        [16, 1, 78],
        [17, 0.5, 79],
        [17.5, 0.5, 81],
        [18, 1, 84],
        [19, 1, 81],
        [20, 1, 83],
        [21, 0.5, 81],
        [21.5, 0.5, 79],
        [22, 1, 77],
        [23, 1, 74],
        [24, 2, 72],
        [26, 0.5, 79],
        [26.5, 0.5, 80],
        [27, 0.5, 81],
        [27.5, 0.5, 83],
        [28, 1.5, 84],
        [30, 0.4, 79],
        [31, 1, 84],
      ],
      { tail: 2 },
    ),
  sad: () => {
    const x = buf(4.0);
    let t = 0;
    for (const [a, b, l] of [
      [62, 61.8, 0.42],
      [61, 60.8, 0.42],
      [60, 59.8, 0.42],
      [59, 56.6, 1.7],
    ]) {
      mix(x, bone(a, b, l, 1, l > 1 ? 4.6 : 2.2), t, 0.8);
      mix(x, bone(a - 5, b - 5, l, 1, l > 1 ? 4.6 : 2.2), t, 0.35);
      t += l + 0.07;
    }
    mix(x, tuba(35, 0.35, 1), t + 0.16, 0.9);
    mix(x, piano(47, 0.3, 1), t + 0.16, 0.3);
    return x;
  },
  'bare-clap1': () => claps(3.1, 26, 1),
  'bare-clap2': () => claps(2.6, 18, 1.15),
};
// Many hands: every person claps at an own pace, first together, then thinning out.
function claps(len, people, pace) {
  const x = buf(len);
  for (let p = 0; p < people; p++) {
    const f = 900 + rnd() * 1500,
      q = 0.8 + rnd() * 1.4,
      gap = (0.17 + rnd() * 0.11) / pace,
      loud = 0.4 + rnd() * 0.6,
      stop = len * (0.55 + rnd() * 0.4);
    const one = biquad(
      Float32Array.from(buf(0.07), (_, i) => {
        const t = i / R;
        return (
          noise() *
          (Math.exp(-t / 0.004) +
            0.4 * Math.exp(-Math.abs(t - 0.009) / 0.004) * (t > 0.006 ? 1 : 0) +
            0.22 * Math.exp(-t / 0.018))
        );
      }),
      'bp',
      f,
      q,
    );
    for (let t = rnd() * 0.3; t < stop; t += gap * (0.93 + rnd() * 0.14))
      mix(x, one, t, loud * (0.75 + rnd() * 0.5) * Math.min(1, 1.6 * (1 - t / len)));
  }
  return x;
}
const want = process.argv.slice(2);
for (const [n, f] of Object.entries(MAKE)) if (!want.length || want.includes(n)) save(n, f());
