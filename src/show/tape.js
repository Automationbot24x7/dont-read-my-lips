// A recorded performance: how the wooden figure moved, how much the lips moved, the pulse and the voice.
// There is no picture and there are no face points in it. The same show can be performed again from a tape
// in a browser that has no camera. Only a show started with --keep also writes the face points into a file of
// its own (points.bin). It never leaves the computer, the film machine uses it for the blackboard.
import { Emitter } from '../signals/emitter.js';
import { Heckler } from '../signals/lips.js';
import { RATE, Voice } from '../voice/voice.js';

export const TRACKS = ['yaw', 'pitch', 'roll', 'jaw', 'lidL', 'lidR', 'browL', 'browR', 'gazeX', 'gazeY', 'smile'];
const read = (p, grin) => [p.yaw, p.pitch, p.roll, p.jaw, p.lidL, p.lidR, p.browL, p.browR, p.gaze.x, p.gaze.y, grin];
export function wav(x, rate = RATE) {
  const b = new DataView(new ArrayBuffer(44 + x.length * 2)),
    t = (o, s) => [...s].forEach((c, i) => b.setUint8(o + i, c.charCodeAt(0)));
  t(0, 'RIFF');
  b.setUint32(4, 36 + x.length * 2, true);
  t(8, 'WAVEfmt ');
  b.setUint32(16, 16, true);
  b.setUint16(20, 1, true);
  b.setUint16(22, 1, true);
  b.setUint32(24, rate, true);
  b.setUint32(28, rate * 2, true);
  b.setUint16(32, 2, true);
  b.setUint16(34, 16, true);
  t(36, 'data');
  b.setUint32(40, x.length * 2, true);
  for (let i = 0; i < x.length; i++) b.setInt16(44 + i * 2, Math.max(-1, Math.min(1, x[i])) * 32767, true);
  return new Uint8Array(b.buffer);
}

// Listens to a running show. `save(name, bytes)` writes the voice clips, `done()` returns the notes.
const SCALE = 16,
  pack = (p) => {
    const o = new Int16Array(p.length * 2);
    for (let i = 0; i < p.length; i++) {
      o[2 * i] = Math.round(p[i].x * SCALE);
      o[2 * i + 1] = Math.round(p[i].y * SCALE);
    }
    return o;
  };
export class Recorder {
  constructor({ show, performer, voice, save }) {
    Object.assign(this, { show, performer, voice, save, reel: [], wave: [] });
    const t = (this.tape = {
      version: 3,
      tracks: TRACKS,
      delay: 0,
      rest: null,
      ratio: 1.6,
      frames: [],
      when: [],
      pulse: [],
      chest: [],
      respiration: [],
      takes: [],
      mood: [],
      hunt: [],
      remarks: [],
    });
    // while Mrs Pike's teeth are out the corners of the mouth count as well, see StraightFace
    const smile = (p) => (show.view.teeth ? Math.max(p.grin || 0, p.pose.smile || 0) : p.grin);
    let c = 0,
      far = null;
    this.off = [
      performer.on('frame', ({ t: at, move, limit }) => {
        t.when.push(Math.round(at * 1000));
        t.frames.push([
          +show.t.toFixed(3),
          ...read(performer.pose, smile(performer)).map((v) => Math.round((v || 0) * 1000)),
          Math.round((move / limit) * 100),
          performer.sees ? 1 : 0,
        ]);
        if (performer.points) this.reel.push(pack(performer.points));
        const seen = this.wave.at(-1)?.[1] || 0;
        for (const q of performer.trace) if (q[0] > seen) this.wave.push([+show.t.toFixed(3), q[0], +q[1].toFixed(4)]);
        const h = performer.chest.at(-1);
        if (h && performer.chestSeen && ++c % 3 === 0) t.chest.push([+show.t.toFixed(2), +h[1].toFixed(4)]);
        const rate = performer.breath;
        if (rate !== (t.respiration.at(-1)?.[1] ?? null) || performer.chestSeen !== t.respiration.at(-1)?.[2]) {
          t.respiration.push([+show.t.toFixed(3), rate, performer.chestSeen]);
        }
        const k = performer.hunt; // how far the engine is with looking for the pulse
        if (k != null && (far == null || Math.abs(k - far) > 0.03 || (k === 1 && far < 1)))
          t.hunt.push([+show.t.toFixed(2), +(far = k).toFixed(2)]);
      }),
      performer.on('pulse', (v) => t.pulse.push([+show.t.toFixed(2), +v.toFixed(1)])),
      performer.on('mood', (m) => {
        if (show.t - (t.mood.at(-1)?.[0] ?? -9) > 0.4)
          t.mood.push([+show.t.toFixed(2), Object.fromEntries(Object.entries(m).map(([k, v]) => [k, +v.toFixed(2)]))]);
      }),
    ];
  }
  keep(name, value) {
    this.tape[name] = value;
  }
  mark(name) {
    (this.tape.marks ||= {})[name] = +this.show.t.toFixed(2);
  }
  // Somebody who starts before the lamp: the clip then begins earlier than the lamp, and so does the take.
  begin(line) {
    this.early = this.voice.clip?.seconds || 0;
    this.take = { ...line, start: +(this.show.t - this.early).toFixed(3) };
  }
  end(result) {
    const k = this.take;
    if (!k) return;
    this.take = null;
    const x = this.voice.whole;
    k.seconds = x ? +(x.length / RATE).toFixed(3) : 0;
    k.clip = `take-${String(this.tape.takes.length + 1).padStart(2, '0')}`;
    Object.assign(k, result);
    if (k.slips) k.slips = k.slips.map((s) => +(s + this.early).toFixed(2)); // seconds into the clip
    if (x?.length) this.save(k.clip + '.wav', wav(x));
    this.tape.takes.push(k);
  }
  // A remark Mrs Pike made, so that she makes the same one when the evening is shown again.
  said(remark) {
    this.tape.remarks.push(remark);
  }
  heard(text, share) {
    const k = this.tape.takes.at(-1);
    if (k) {
      k.heard = text;
      k.share = share;
    }
  }
  blame(word, n) {
    const k = this.tape.takes.findLast((x) => x.n === n);
    if (k) k.word = word;
  }
  done() {
    for (const f of this.off) f();
    if (this.reel.length === this.tape.frames.length && this.reel.length) {
      const n = this.reel[0].length,
        o = new Int16Array(n * this.reel.length);
      this.reel.forEach((r, i) => o.set(r, i * n));
      this.save('points.bin', new Uint8Array(o.buffer));
      this.tape.points = n / 2;
      this.tape.wave = this.wave;
    }
    const p = this.performer,
      t = this.tape;
    t.delay = Math.round(p.delay || 0);
    t.rest = p.restPulse;
    t.ratio = this.voice.ratio;
    t.limit = p.meter.limit;
    t.proof = p.proof;
    return t;
  }
}

// Takes that had to be repeated are kept on the tape for tuning, but nobody wants to see them twice.
export const playable = (tape) => ({
  ...tape,
  takes: tape.takes.filter((t) => !t.room && !t.again && !t.silent && t.seconds > 0.6),
});
// The two takes from the dressing room, the same sentence said normally and with still lips. Only the film machine shows them.
export const fittings = (tape) =>
  ['normal', 'still'].map((k) => tape.takes.findLast((t) => t.room === k && !t.again)).filter(Boolean);
export const scriptOf = (tape) =>
  tape.takes.map(({ who, id, text, final, n }) => ({
    who,
    id,
    text,
    final,
    n,
    from: id === 'pulse' || id === 'lie' ? 'pulse' : id === 'habit' ? 'habit' : undefined,
  }));

// The body on a tape. To the show it looks exactly like a live performer.
export class TapePerformer extends Emitter {
  constructor(tape, reel) {
    super();
    this.tape = tape;
    this.reel = reel;
    this.trace = [];
    this.lead = (tape.delay || 0) / 1000;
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
    };
    this.driver = { pose: this.pose };
    this.heckler = new Heckler({ need: 0.16, rest: 1.2 });
    this.meter = { limit: tape.limit || 1 };
    this.restPulse = tape.rest;
    this.breath = null;
    this.chestSeen = false;
    this.delay = tape.delay;
    this.pulses = [];
    this.chest = [];
    this.blinks = 0;
    this.strain = 0;
    this.strict = 1;
    this.listening = false;
    this.mode = '';
    this.proof = { still: [], moving: [] };
    this.now = null;
    this.lost = false;
    this.face = true;
    this.slips = tape.takes.flatMap((k) => (k.slips || []).map((s) => k.start + s)).sort((a, b) => a - b);
    this.known = tape.takes.some((k) => k.slips);
    this.from(tape.marks?.show ?? tape.frames[0]?.[0] ?? 0);
  }
  // Start here. What was measured earlier in the evening stays in the past.
  from(t) {
    const first = (list, time = (x) => x[0]) => {
        const i = (list || []).findIndex((x) => time(x) >= t);
        return i < 0 ? list?.length || 0 : i;
      },
      { frames, pulse, chest, mood, wave, hunt } = this.tape;
    this.at = t;
    this.i = first(frames);
    this.pi = first(pulse);
    this.ci = first(chest);
    this.ri = first(this.tape.respiration);
    this.mi = first(mood);
    this.wi = first(wave);
    this.hi = first(hunt);
    this.hunt = hunt?.[this.hi - 1]?.[1];
    this.si = first(this.slips, (x) => x);
    this.last = pulse[this.pi - 1];
    this.stopAt = this.next(t);
    // the waves on the screen show the last few seconds, those come along
    const before = (list, s) =>
      (list || []).slice(
        first(list, (x) => x[0] + s),
        first(list),
      );
    this.trace = before(wave, 5).map((x) => [x[1], x[2]]);
    this.chest = before(chest, 25);
  }
  // Where the next line starts. Between two lines the figure keeps moving, but never runs into the next one.
  next(t) {
    const k = this.tape.takes.find((x) => x.start > t + 0.01);
    return k ? k.start + this.lead - 0.05 : Infinity;
  }
  // Jump to the moment a line began. The camera was a little late against the voice, so its part is taken from later.
  cue(t, lead = this.lead) {
    if (!Number.isFinite(t)) throw new Error('Missing time on recording');
    this.at = t + lead;
    this.stopAt = this.next(t);
    const F = this.tape.frames;
    this.i = F.findIndex((f) => f[0] >= this.at);
    if (this.i < 0) this.i = F.length;
    this.si = this.slips.findIndex((s) => s > t);
    if (this.si < 0) this.si = this.slips.length;
  }
  tick(dt) {
    this.at = Math.min(this.at + dt, this.stopAt);
    const F = this.tape.frames,
      p = this.pose;
    while (this.i < F.length && F[this.i][0] <= this.at) {
      const f = F[this.i++],
        shut = f[5] >= 1000 && f[6] >= 1000,
        ratio = f[12] / 100,
        t = f[0] - this.lead;
      if (shut && !this.shut) {
        this.blinks++;
        this.emit('blink');
      }
      this.shut = shut;
      const h = this.heckler.push(
        ratio,
        1,
        t,
        typeof this.listening === 'function' ? this.listening(t) : this.listening,
      );
      this.strain = h.strain;
      this.move = ratio * this.meter.limit;
      this.sees = !!f[13];
      // the webcam decided that evening which moments were slips, the tape only repeats it
      let caught = !this.known && h.caught;
      while (this.slips[this.si] <= f[0]) {
        this.si++;
        caught = true;
      }
      if (caught) this.emit('caught', t);
      this.emit('frame', { t, move: ratio, limit: 1 });
    }
    const a = F[Math.max(0, this.i - 1)],
      b = F[Math.min(F.length - 1, this.i)],
      k = b[0] > a[0] ? Math.min(1, Math.max(0, (this.at - a[0]) / (b[0] - a[0]))) : 0,
      v = (n) => (a[n] + (b[n] - a[n]) * k) / 1000;
    p.yaw = v(1);
    p.pitch = v(2);
    p.roll = v(3);
    p.jaw = v(4);
    p.lidL = a[5] / 1000;
    p.lidR = a[6] / 1000;
    p.browL = v(7);
    p.browR = v(8);
    p.gaze.x = v(9);
    p.gaze.y = v(10);
    p.smile = v(11);
    if (this.reel && this.i !== this.shown) {
      this.shown = this.i;
      const n = this.tape.points,
        o = Math.max(0, this.i - 1) * n * 2;
      this.points = Array.from({ length: n }, (_, j) => ({
        x: this.reel[o + 2 * j] / SCALE,
        y: this.reel[o + 2 * j + 1] / SCALE,
      }));
      const V = this.tape.wave || [];
      while (this.wi < V.length && V[this.wi][0] <= this.at) this.trace.push([V[this.wi][1], V[this.wi++][2]]);
      if (this.trace.length > 600) this.trace.splice(0, 200);
    }
    const M = this.tape.mood || [];
    while (M[this.mi]?.[0] <= this.at) this.mood = M[this.mi++][1];
    const P = this.tape.pulse,
      C = this.tape.chest;
    while (this.pi < P.length && P[this.pi][0] <= this.at) {
      const q = P[this.pi++];
      this.last = q;
      this.pulses.push([q[0], q[1]]);
      this.emit('pulse', q[1]);
    }
    const old = this.last && this.last[0] <= this.at ? this.at - this.last[0] : Infinity;
    this.now = old < 6 ? this.last[1] : null;
    this.recent = old < 14 ? this.last[1] : null;
    const H = this.tape.hunt || [];
    while (H[this.hi]?.[0] <= this.at) this.hunt = H[this.hi++][1];
    while (this.ci < (C?.length || 0) && C[this.ci][0] <= this.at) this.chest.push(C[this.ci++]);
    const breathing = this.tape.respiration;
    while (breathing?.[this.ri]?.[0] <= this.at) this.ri++;
    this.chestSeen = breathing?.[this.ri - 1]?.[2] ?? false;
    this.breath = this.chestSeen ? breathing[this.ri - 1][1] : null;
  }
  get grin() {
    return this.pose.smile;
  }
  rest() {
    return this.restPulse;
  }
  begin() {}
  end() {
    return [];
  }
}

// The voice on a tape, played instead of a microphone and measured the same way. The clips are finished
// files: Viv's lines are already in her voice, so nobody's own voice has to be published.
export class TapeVoice extends Voice {
  constructor(tape, sound, base = 'tape/') {
    super();
    this.tape = tape;
    this.sound = sound;
    this.base = base;
    this.turn = -1;
    this.ratio = tape.ratio || 1.6;
    this.clips = new Map();
    this.clock = () => (this.now ? this.now.start + ((this.fed || 0) + 1024) / RATE : 0);
  }
  async ready() {
    await Promise.all(
      this.tape.takes.map(async (t) => {
        const b = await this.sound.get(this.base + t.clip + '.mp3');
        if (b) this.clips.set(t.clip, b);
      }),
    );
    return this.clips.size === this.tape.takes.length;
  }
  begin() {
    super.begin();
    this.floor = 0.003;
    this.past = [];
    this.fed = 0;
    this.pos = 0;
    this.over = false;
    this.now = this.tape.takes[++this.turn];
    this.src = this.clips.get(this.now?.clip) || null;
    this.onTake?.(this.now);
    if (this.src) {
      this.x = this.src.getChannelData(0);
      this.playing = this.sound.play(this.src, { bus: 'voice' });
    }
  }
  setLive(on) {
    this.live = on;
    if (!on) {
      this.playing?.stop(0.03);
      this.playing = null;
    }
  }
  tick(dt) {
    if (!this.clip || !this.src) return;
    this.pos += dt;
    const x = this.x,
      end = Math.min(x.length, this.pos * RATE);
    while (this.fed + 1024 <= end) {
      this.block(x.subarray(this.fed, this.fed + 1024));
      this.fed += 1024;
    }
    if (this.pos * RATE > x.length + 2048) this.over = true;
  }
  end() {
    const r = super.end();
    this.src = null;
    return r;
  }
  get finished() {
    return !!this.over;
  }
  close() {
    this.playing?.stop(0.05);
    this.playing = null;
  }
}
// The crowd's ears on a tape: what the speech model wrote down that evening.
export class TapeEars {
  constructor(voice) {
    this.voice = voice;
    this.ready = true;
  }
  async hear() {
    return this.voice.now?.heard ?? null;
  }
}
