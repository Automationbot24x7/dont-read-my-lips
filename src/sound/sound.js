// All sound goes through here: voices of the cast, the crowd, small noises, music and the heart.
import { Mouth } from '../voice/shifter.js';
import { slug } from '../show/lines.js';
const RATE = 48000;
export class Sound {
  constructor(base = 'assets/') {
    this.base = base;
    this.bank = new Map();
    this.level = { voice: 1.15, crowd: 0.62, fx: 0.75, music: 0.4, heart: 0.55 };
  }
  open(ctx) {
    this.ctx = ctx;
    const out = (this.master = ctx.createDynamicsCompressor());
    out.threshold.value = -9;
    out.ratio.value = 5;
    out.attack.value = 0.004;
    out.release.value = 0.18;
    this.vol = ctx.createGain();
    out.connect(this.vol).connect(ctx.destination);
    this.vol.connect((this.tap = ctx.createAnalyser()));
    this.tap.fftSize = 1024;
    this.now = new Float32Array(1024);
    this.bus = {};
    for (const k of Object.keys(this.level)) {
      const g = ctx.createGain();
      g.gain.value = this.level[k];
      const d = ctx.createGain();
      g.connect(d).connect(out);
      this.bus[k] = g;
      (this.under ||= {})[k] = d;
    }
    // the theatre itself: a short warm room
    const n = Math.floor(ctx.sampleRate * 1.3),
      ir = ctx.createBuffer(2, n, ctx.sampleRate);
    for (let c = 0; c < 2; c++) {
      const d = ir.getChannelData(c);
      let lp = 0;
      for (let i = 0; i < n; i++) {
        const t = i / ctx.sampleRate;
        lp += (Math.random() * 2 - 1 - lp) * (0.55 * Math.exp(-t * 2.2) + 0.08);
        d[i] = lp * Math.exp(-t * 5.2) * (i < 380 ? i / 380 : 1);
      }
    }
    this.room = ctx.createConvolver();
    this.room.buffer = ir;
    const wet = ctx.createGain();
    wet.gain.value = 0.5;
    this.room.connect(wet).connect(out);
    for (const [k, g] of [
      ['voice', 0.32],
      ['crowd', 0.5],
      ['fx', 0.35],
      ['music', 0.3],
    ]) {
      const s = ctx.createGain();
      s.gain.value = g;
      this.under[k].connect(s).connect(this.room);
    }
  }
  async get(path) {
    if (!this.bank.has(path))
      this.bank.set(
        path,
        fetch(this.base + path)
          .then((r) => (r.ok ? r.arrayBuffer() : null))
          .then((b) => (b ? this.ctx.decodeAudioData(b) : null))
          .catch(() => null),
      );
    return this.bank.get(path);
  }
  async preload(list) {
    await Promise.all(list.map((p) => this.get(p)));
  }
  play(what, { bus = 'fx', gain = 1, rate = 1, pan = 0, loop = false, delay = 0 } = {}) {
    if (!this.ctx || !what || this.mute) return null;
    let b = what;
    if (what instanceof Float32Array) {
      b = this.ctx.createBuffer(1, Math.max(1, what.length), RATE);
      b.copyToChannel(what, 0);
    }
    const s = this.ctx.createBufferSource(),
      g = this.ctx.createGain();
    s.buffer = b;
    s.loop = loop;
    s.playbackRate.value = rate;
    g.gain.value = gain;
    let last = g;
    if (pan) {
      const p = this.ctx.createStereoPanner();
      p.pan.value = pan;
      g.connect(p);
      last = p;
    }
    s.connect(g);
    last.connect(this.bus[bus]);
    s.start(this.ctx.currentTime + delay);
    return {
      source: s,
      gain: g,
      length: b.duration / rate,
      stop: (t = 0.12) => {
        const c = this.ctx.currentTime;
        g.gain.cancelScheduledValues(c);
        g.gain.setValueAtTime(g.gain.value, c);
        g.gain.linearRampToValueAtTime(0, c + t);
        s.stop(c + t + 0.02);
      },
    };
  }
  // Band and crowd step back while somebody speaks.
  duck(seconds, to = 0.2) {
    const t = this.ctx.currentTime;
    for (const k of ['music', 'crowd']) {
      const g = this.under[k].gain;
      g.cancelScheduledValues(t);
      g.setTargetAtTime(to, t, 0.06);
      g.setTargetAtTime(1, t + Math.max(0.1, seconds - 0.1), 0.22);
    }
  }
  async fx(name, opt) {
    const b = await this.get(`sound/${name}.mp3`);
    return this.play(b, { bus: 'fx', ...opt });
  }
  async crowd(name, k = 1) {
    const n = { laugh: 3, clap: 2, gasp: 2 }[name] || 1,
      i = ((this.turn ||= {})[name] = ((this.turn[name] ?? Math.floor(Math.random() * n)) + 1) % n);
    const b = await this.get(`sound/${name}${i + 1}.mp3`);
    if (this.lastCrowd && name !== 'gasp') this.lastCrowd.stop(0.35);
    return (this.lastCrowd = this.play(b, { bus: 'crowd', gain: 0.45 + 0.55 * k, rate: 0.97 + Math.random() * 0.06 }));
  }
  // A line by one of the cast. Comes back with its length and the mouth that belongs to it.
  async say(who, line, from = 'voice') {
    const b = await this.get(`${from}/${who}-${slug(line)}.mp3`);
    if (!b) return null;
    const x = b.getChannelData(0),
      step = 1 / 60,
      n = Math.round(b.sampleRate * step),
      m = new Mouth(),
      open = [];
    for (let i = 0; i < x.length; i += n) {
      let e = 0;
      for (let j = i; j < Math.min(x.length, i + n); j++) e += x[j] * x[j];
      open.push(m.push(Math.sqrt(e / n), step));
    }
    this.duck(b.duration);
    const h = this.play(b, { bus: 'voice', gain: who === 'pike' ? 1.1 : 0.95 });
    return { length: b.duration, open, step, stop: (t) => h?.stop(t) };
  }
  async roll(k = 1) {
    this.stopRoll();
    const id = (this.rollId = (this.rollId || 0) + 1),
      b = await this.get('sound/roll.mp3');
    if (id !== this.rollId || !b) return;
    this.rolling = this.play(b, { bus: 'music', gain: 0.75 * k, loop: true });
  }
  stopRoll() {
    this.rollId = (this.rollId || 0) + 1;
    this.rolling?.stop(0.06);
    this.rolling = null;
  }
  async music(name, loop = false) {
    this.tune?.stop(0.9);
    this.tune = null;
    const id = (this.tuneId = (this.tuneId || 0) + 1);
    if (!name) return;
    const b = await this.get(`sound/${name}.mp3`);
    if (id === this.tuneId && b) this.tune = this.play(b, { bus: 'music', loop });
  }
  heart(k = 0.5) {
    if (!this.ctx || k <= 0 || this.mute) return;
    const c = this.ctx,
      t = c.currentTime;
    for (const [d, g, f] of [
      [0, 1, 62],
      [0.17, 0.55, 74],
    ]) {
      const o = c.createOscillator(),
        a = c.createGain();
      o.frequency.setValueAtTime(f * 1.6, t + d);
      o.frequency.exponentialRampToValueAtTime(f * 0.7, t + d + 0.12);
      a.gain.setValueAtTime(0, t + d);
      a.gain.linearRampToValueAtTime(k * g, t + d + 0.008);
      a.gain.exponentialRampToValueAtTime(0.001, t + d + 0.2);
      o.connect(a).connect(this.bus.heart);
      o.start(t + d);
      o.stop(t + d + 0.22);
    }
  }
  // How loud the loudspeakers are at this moment. The microphone next to them hears that a little later.
  get loudness() {
    if (!this.tap) return 0;
    this.tap.getFloatTimeDomainData(this.now);
    return Math.sqrt(this.now.reduce((s, v) => s + v * v, 0) / this.now.length);
  }
  // While you speak the house keeps quiet, so the microphone hears only you.
  hush(on, fade = on ? 0.05 : 0.12) {
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    for (const [k, low] of [
      ['crowd', 0],
      ['music', 0],
      ['heart', this.headphones ? 1 : 0.0],
    ]) {
      const g = this.bus[k].gain;
      g.cancelScheduledValues(t);
      g.setTargetAtTime(this.level[k] * (on ? low : 1), t, fade);
    }
  }
}
