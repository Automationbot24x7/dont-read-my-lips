// The microphone: loudness, pitch, start and end of a line, a clip of it, and Viv's voice.
import { Emitter } from '../signals/emitter.js';
import { better } from './devices.js';
import { Gate, Mouth, Shifter } from './shifter.js';
import { BREATH, over, rested } from '../show/letters.js';

export const RATE = 48000;
export function resample(x, from, to) {
  if (from === to) return x.slice();
  const n = Math.floor((x.length * to) / from),
    o = new Float32Array(n),
    k = from / to,
    half = Math.max(1, Math.floor(k / 2));
  for (let i = 0; i < n; i++) {
    const p = Math.floor(i * k);
    let s = 0,
      c = 0;
    for (let j = -half; j <= half; j++)
      if (x[p + j] !== undefined) {
        s += x[p + j];
        c++;
      }
    o[i] = c ? s / c : 0;
  }
  return o;
}
// How loud every 20 milliseconds are, from quiet to loud.
function levels(x) {
  const l = [];
  for (let i = 0; i + 960 < x.length; i += 960) {
    let e = 0;
    for (let j = i; j < i + 960; j++) e += x[j] * x[j];
    l.push(Math.sqrt(e / 960));
  }
  return l.sort((a, b) => a - b);
}
// Every microphone is different. This brings the spoken parts to the same loudness as the rest of the cast.
export function even(x, goal = 0.13) {
  const l = levels(x),
    k = Math.min(24, Math.max(0.3, goal / Math.max(0.002, l[Math.floor(l.length * 0.7)] || 0.01)));
  return x.map((v) => Math.tanh(v * k * 1.05) / 1.05);
}
function pitchOf(x) {
  const d = 4,
    r = RATE / d,
    n = Math.floor(x.length / d),
    y = new Float32Array(n);
  let e = 0;
  for (let i = 0; i < n; i++) {
    y[i] = (x[i * d] + x[i * d + 1] + x[i * d + 2] + x[i * d + 3]) / 4;
    e += y[i] * y[i];
  }
  if (e / n < 2e-6) return 0;
  let best = 0,
    at = 0;
  const w = Math.floor(n / 2);
  for (let L = Math.floor(r / 380); L < Math.min(w, r / 70); L++) {
    let c = 0,
      a = 1e-9,
      b = 1e-9;
    for (let i = 0; i < w; i++) {
      c += y[i] * y[i + L];
      a += y[i] * y[i];
      b += y[i + L] * y[i + L];
    }
    c /= Math.sqrt(a * b);
    if (c > best + 0.03) {
      best = c;
      at = L;
    }
  }
  return best > 0.72 ? r / at : 0;
}

const EARLY = 0.8; // seconds that are kept from before the lamp
// The voice as it is, without the cleaning a phone call needs.
async function microphone() {
  const media = navigator.mediaDevices,
    plain = { echoCancellation: false, noiseSuppression: false, autoGainControl: false },
    open = (more) => media.getUserMedia({ audio: { ...plain, ...more } }),
    first = await open(),
    id = better(await media.enumerateDevices().catch(() => []), first.getAudioTracks()[0]?.label || '');
  if (!id) return first;
  const second = await open({ deviceId: { exact: id } }).catch(() => null);
  if (!second) return first;
  for (const t of first.getTracks()) t.stop();
  return second;
}
export class Voice extends Emitter {
  constructor() {
    super();
    this.level = 0;
    this.db = -90;
    this.floor = 0.003;
    this.mouth = new Mouth();
    this.open_ = 0;
    this.speaking = false;
    this.pitches = [];
    this.louds = [];
    this.ratio = 1.6;
    this.clip = null;
    this.last = new Float32Array(2048);
    this.live = false;
    this.past = [];
    this.before = [];
    this.clock = () => Date.now() / 1000 - 0.03;
  }
  async open({ ctx, source } = {}) {
    this.ctx = ctx;
    if (!source) {
      this.stream = await microphone();
      if (this.closed) return this.close();
      source = ctx.createMediaStreamSource(this.stream);
    }
    await ctx.audioWorklet.addModule('dist/puppet.js');
    if (this.closed) return;
    this.node = new AudioWorkletNode(ctx, 'puppet', {
      numberOfInputs: 1,
      numberOfOutputs: 1,
      outputChannelCount: [1],
      channelCount: 1,
      channelCountMode: 'explicit',
    });
    this.source = source;
    source.connect(this.node);
    this.out = ctx.createGain();
    this.node.connect(this.out);
    this.node.port.onmessage = ({ data }) => this.block(data);
  }
  block(x) {
    let e = 0;
    for (const v of x) e += v * v;
    const rms = Math.sqrt(e / x.length),
      dt = x.length / RATE;
    this.level = rms;
    this.db = 20 * Math.log10(rms + 1e-6);
    this.open_ = this.mouth.push(rms, dt);
    // quiet moments teach the room's own noise, speech is clearly above it, and above what comes out of the loudspeakers
    this.house = Math.max(this.speakers?.() || 0, (this.house || 0) * 0.9);
    this.floor += (rms - this.floor) * (rms < this.floor ? 0.2 : rms < this.floor * 2 ? 0.02 : 0.0008);
    this.floor = Math.max(0.0006, Math.min(0.03, this.floor));
    if ((this.told = (this.told || 0) + 1) % 24 === 1)
      this.node?.port.postMessage({ gate: Math.max(0.0015, this.floor * 2.2) });
    const loud = rms > Math.max(0.002, this.floor * 3.2, this.house * 1.5);
    this.run = loud ? Math.min(0.5, (this.run || 0) + dt) : Math.max(0, (this.run || 0) - dt * 0.6);
    this.speaking = loud;
    if (loud) {
      this.spoke = performance.now();
      this.louds.push(rms);
      if (this.louds.length > 600) this.louds.shift();
    }
    const at = this.clock() - dt / 2;
    this.past.push([at, loud]);
    if (this.past.length > 160) this.past.shift();
    if (this.clip) this.add(x, loud, at);
    else {
      this.before.push([x, loud, at]);
      if (this.before.length > EARLY / dt) this.before.shift();
    }
    this.last.copyWithin(0, 1024);
    this.last.set(x, 1024);
    if (loud && (this.k = (this.k || 0) + 1) % 2 === 0) {
      const p = pitchOf(this.last);
      if (p) {
        this.pitches.push(p);
        if (this.pitches.length > 400) this.pitches.shift();
      }
    }
    this.emit('block', rms);
  }
  // One more piece of the line that is being recorded.
  add(x, loud, at) {
    const c = this.clip,
      dt = x.length / RATE;
    c.parts.push(x);
    c.seconds += dt;
    if (loud) {
      const pause = this.quiet - dt;
      if (c.first != null && pause > BREATH) c.rests.push([c.seconds, pause - BREATH]);
      c.from ??= at - dt / 2;
      c.to = at + dt / 2;
      c.voiced += dt;
      c.lastLoud = c.seconds;
      c.first ??= c.seconds - dt;
    } else if (c.first != null && c.pause !== c.lastLoud && this.quiet > 0.4) {
      c.pause = c.lastLoud;
      this.onpause?.();
    }
  }
  // Viv always sings out at about the same height, whoever lends her the voice.
  tune() {
    const p = [...this.pitches].sort((a, b) => a - b);
    if (p.length > 12) {
      this.own = p[p.length >> 1];
      this.ratio = Math.max(1.32, Math.min(1.68, 225 / this.own));
      this.node?.port.postMessage({ ratio: this.ratio });
    }
    if (this.louds.length > 12) {
      const l = [...this.louds].sort((a, b) => a - b);
      if (this.out)
        this.out.gain.value = Math.min(24, Math.max(0.3, 0.13 / Math.max(0.002, l[Math.floor(l.length * 0.7)])));
    }
    return this.ratio;
  }
  // Was somebody talking at that moment? The camera's readings arrive later than the sound, so they are compared by time.
  at(t) {
    let near = 9;
    for (let i = this.past.length - 1; i >= 0; i--)
      if (this.past[i][1])
        near = Math.min(near, t >= this.past[i][0] ? (t - this.past[i][0]) * 0.5 : (this.past[i][0] - t) * 1.6);
    return near < 0.09;
  }
  // Nobody has said anything for a moment.
  get silent() {
    return performance.now() - (this.spoke || 0) > 400;
  }
  setLive(on) {
    this.live = on;
    this.node?.port.postMessage({ live: on });
  }
  begin(text) {
    this.clip = { text, parts: [], rests: [], seconds: 0, voiced: 0, lastLoud: 0 };
    // Somebody who starts before the lamp is on has not lost the first word.
    const b = this.before.splice(0),
      last = b.findLastIndex(([, loud]) => loud);
    let k = last;
    for (let i = last; i >= 0 && k - i < 12; i--) if (b[i][1]) k = i;
    if (last >= 0 && b.length - last < 12) for (const piece of b.slice(Math.max(0, k - 12))) this.add(...piece);
  }
  get quiet() {
    return this.clip.seconds - this.clip.lastLoud;
  }
  // Done when the line was said and it has been quiet for a moment, see letters.js.
  get finished() {
    const c = this.clip;
    if (!c || c.voiced <= 0.3) return false;
    return over(c.text, {
      spoken: c.lastLoud - c.first - rested(c),
      quiet: this.quiet,
      breaths: c.rests.length,
      pace: this.pace,
      understood: c.known?.at === c.lastLoud && c.known.got.at(-1),
    });
  }
  end() {
    const c = this.sofar();
    this.clip = null;
    return c;
  }
  // The recording so far, from just before the first sound to just after the last.
  sofar() {
    const c = this.clip;
    if (!c) return null;
    const n = c.parts.reduce((s, p) => s + p.length, 0),
      x = new Float32Array(n);
    let o = 0;
    for (const p of c.parts) {
      x.set(p, o);
      o += p.length;
    }
    this.whole = x;
    const a = Math.max(0, Math.floor(((c.first ?? 0) - 0.28) * RATE)),
      b = Math.min(n, Math.ceil((c.lastLoud + 0.45) * RATE));
    return {
      x: x.slice(a, Math.max(a, b)),
      voiced: c.voiced,
      seconds: (b - a) / RATE,
      offset: a / RATE,
      from: c.from,
      to: c.to,
      first: c.first,
      rests: c.rests,
      known: c.known?.at === c.lastLoud ? c.known : null, // what the crowd understood of it, if it was asked already
    };
  }
  changed(x, ratio = this.ratio) {
    const y = new Float32Array(x.length),
      s = new Shifter(RATE, { ratio });
    for (let i = 0; i < x.length; i += 128) s.process(x.subarray(i, i + 128), y.subarray(i, i + 128));
    const l = levels(x),
      at = (q) => l[Math.floor(l.length * q)] || 0,
      gate = new Gate(RATE, Math.max(0.0012, Math.min(at(0.1) * 2.5, at(0.75) * 0.25)));
    for (let i = 0; i < x.length; i++) y[i] *= gate.step(x[i]);
    return even(y);
  }
  close() {
    this.closed = true;
    this.stream?.getTracks().forEach((t) => t.stop());
    if (this.node) {
      this.node.port.onmessage = null;
      this.node.port.close();
      this.source?.disconnect(this.node);
    }
    this.node?.disconnect();
    this.out?.disconnect();
    this.source = this.stream = this.out = this.node = null;
    this.whole = this.clip = null;
    this.before.length = this.past.length = 0;
    this.last.fill(0);
  }
}
