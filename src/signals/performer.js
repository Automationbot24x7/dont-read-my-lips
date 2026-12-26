// Collects everything your body does into one place: pose of the wooden figure, lip strain, pulse, blinks.
import { heave } from './breath.js';
import { Emitter } from './emitter.js';
import { FaceDriver } from './face.js';
import { Heckler, LipMeter } from './lips.js';

const median = (a) => {
  const s = [...a].sort((x, y) => x - y);
  return s[s.length >> 1];
};
export class Performer extends Emitter {
  constructor(body) {
    super();
    this.driver = new FaceDriver();
    this.meter = new LipMeter();
    this.heckler = new Heckler({ need: 0.16, rest: 1.2 });
    this.pose = this.driver.pose;
    this.pulse = null;
    this.pulseAt = 0;
    this.pulses = [];
    this.restPulse = null;
    this.blinks = 0;
    this.blinkAt = 0;
    this.strain = 0;
    this.move = 0;
    this.listening = false;
    this.strict = 1;
    this.face = false;
    this.faceAt = 0;
    this.t = 0;
    this.trace = [];
    this.chest = [];
    this.breaths = []; // when the engine was sure about your breathing, and how much the chest moved
    this.take = null;
    this.delay = 0;
    this.proof = { still: [], moving: [] };
    this.mode = '';
    body.on('face', (p, t, w, late) => this.look(p, t, w, late));
    body.on('asleep', () => this.wait(1e4));
    body.on('shut', (on) => {
      this.closed = on;
    });
    this.advice = '';
    this.calm = false;
    this.calmAt = 0;
    body.on('hint', (text, name = 'Ok') => {
      this.advice = text;
      const calm = name === 'Ok' || name === 'FrameRateTooLow'; // everything else costs the pulse
      if (!calm || !this.calm) this.calmAt = performance.now();
      this.calm = calm;
    });
    this.room = null;
    this.talks = [];
    this.sees = false;
    body.on('talking', (on, t) => {
      this.sees = on;
      this.talks.push([t, on]);
      if (this.talks.length > 900) this.talks.shift();
    });
    body.on('pulse', (p) => this.beat(p));
    body.on('trace', (v, t) => {
      this.trace.push([t, v]);
      if (this.trace.length > 600) this.trace.shift();
    });
    body.on('chest', (v, t) => {
      this.chest.push([t, v]);
      if (this.chest.length > 600) this.chest.shift();
    });
    body.on('breath', (b) => {
      if (!b.stable || !this.chestSeen) return;
      this.breathAt = performance.now();
      this.lastBreath = b.value;
      const much = heave(this.chest, 12);
      if (much < Infinity) this.breaths.push([this.chest.at(-1)[0], much]);
      if (this.breaths.length > 60) this.breaths.shift();
    });
    body.on('mood', (m) => {
      this.mood = m;
      this.moodAt = performance.now();
      this.emit('mood', m);
    });
  }
  look(points, t, w, late) {
    this.points = points;
    this.driver.push(points, w, this.closed);
    this.pose = this.driver.pose;
    const r = this.meter.push(points, t, this.driver.last, this.quiet ? this.quiet() : false);
    this.t = t;
    this.face = true;
    this.faceAt = performance.now();
    this.sit(points[10].y, points[152].y, (w * 9) / 16);
    if (late) this.delay += (late - this.delay) * 0.05;
    this.move = r.raw;
    const shut = this.pose.lidL >= 1 && this.pose.lidR >= 1;
    if (shut && !this.shut && t - this.blinkAt > 0.15) {
      this.blinks++;
      this.blinkAt = t;
      this.emit('blink');
    }
    this.shut = shut;
    const limit = this.meter.limit * this.strict,
      h = this.heckler.push(
        r.move,
        limit,
        t,
        typeof this.listening === 'function' ? this.listening(t) : this.listening,
      );
    this.strain = h.strain;
    if (this.take && r.band) this.take.push({ raw: r.raw, band: r.band, gap: r.gap, t });
    if (h.caught) this.emit('caught', t);
    this.emit('frame', { t, move: r.raw, limit });
  }
  beat(p) {
    if (p.confidence != null && this.mode) (this.proof[this.mode] ||= []).push(p.confidence);
    if (!p.stable || !(p.value > 35 && p.value < 210)) return;
    this.pulse = p.value;
    this.pulseAt = performance.now();
    this.pulses.push([this.t, p.value]);
    if (this.pulses.length > 900) this.pulses.shift();
    this.emit('pulse', p.value);
  }
  // A pulse that is still true: readings older than 6 seconds do not count.
  get now() {
    return this.pulse && performance.now() - this.pulseAt < 6000 ? this.pulse : null;
  }
  // The same for the eye: the last number may stay a little longer, until the next one can be there.
  get recent() {
    return this.pulse && performance.now() - this.pulseAt < 14000 ? this.pulse : null;
  }
  // The engine needs twelve quiet seconds to find a pulse, and twelve more after every big movement. How far is it?
  get hunt() {
    return this.now ? 1 : this.calm ? Math.min(1, (performance.now() - this.calmAt) / 12400) : 0;
  }
  // Where you sit: how much of the picture is left below your chin, counted in faces. The chest needs nearly one.
  sit(top, chin, height) {
    const room = (height - chin) / Math.max(1, chin - top);
    this.room = this.room == null ? room : this.room + (room - this.room) * 0.05;
    this.above = top / height;
  }
  get chestSeen() {
    return this.room != null && this.room > 0.85;
  }
  get breath() {
    return this.chestSeen && performance.now() - this.breathAt < 10000 ? this.lastBreath : null;
  }
  get seat() {
    if (this.chestSeen) return '';
    return this.above > 0.2
      ? 'Tilt the screen a little towards you. The camera would like to see your shoulders.'
      : 'Sit a little further back, until the camera sees your shoulders.';
  }
  // How much you are grinning: the engine's own expression score, or the corners of the mouth until it is ready.
  get grin() {
    return this.mood && performance.now() - this.moodAt < 2500 ? this.mood.happy || 0 : this.pose.smile;
  }
  get lost() {
    return performance.now() - this.faceAt > 900;
  }
  // The computer or the engine was asleep for a moment. That does not mean you have left.
  wait(ms) {
    if (this.face) this.faceAt = Math.min(performance.now(), this.faceAt + ms);
  }
  rest() {
    if (this.pulses.length) this.restPulse = median(this.pulses.slice(-12).map((p) => p[1]));
    return this.restPulse;
  }
  // The engine as a witness: in which share of that time did it see somebody talking? It never hears the voice.
  witness(from, to) {
    const s = this.talks.filter(([t]) => t >= from + 0.1 && t <= to + 0.1);
    return s.length > 8 ? s.filter(([, on]) => on).length / s.length : null;
  }
  begin() {
    this.take = [];
  }
  end() {
    const t = this.take || [];
    this.take = null;
    return t;
  }
  // Three short takes set the personal limit: sitting still, talking normally, talking with still lips.
  calibrate({ rest, normal, still }) {
    if (rest) this.meter.learnRest(rest.slice(10).map((x) => x.band));
    if (normal && still)
      this.limits = this.meter.setLimit(
        still.map((x) => x.raw),
        normal.map((x) => x.raw),
      );
    return { limit: this.meter.limit, noise: this.meter.noise, ...this.limits };
  }
  restore(saved) {
    if (saved?.limit) {
      this.meter.limit = saved.limit;
      this.meter.noise = { ...saved.noise };
    }
  }
}
