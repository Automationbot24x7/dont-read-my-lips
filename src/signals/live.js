// Your body through the webcam: camera, light check, SmartSpectra engine.
import renderer from '@smartspectra/node-sdk/renderer';
import messages from '@smartspectra/node-sdk/messages';
import { Emitter } from './emitter.js';
import { Flow, openCamera, steady, tune, wait } from './camera.js';
import { ADVICE } from './advice.js';

const { SmartSpectraSDK, ValidationCode, MetricType, faceMetrics } = renderer;
const { decodeMetrics } = messages;
const num = (t) =>
  t == null ? 0 : typeof t === 'number' ? t : typeof t.toNumber === 'function' ? t.toNumber() : Number(t);
const MOODS = ['', 'angry', 'contempt', 'disgust', 'fear', 'happy', 'neutral', 'sad', 'surprise'];
const OLD = 45; // a webcam picture is about this many milliseconds old when it arrives
const NAME = Object.fromEntries(Object.entries(ValidationCode).map(([k, v]) => [v, k.replace(/^k/, '')]));
// Ask only for the readings the game uses. No abdominal trace or HRV.
export const SHOW_METRICS = [
  ...faceMetrics,
  MetricType.PULSE_RATE,
  MetricType.ARTERIAL_PRESSURE_TRACE,
  MetricType.CHEST_BREATHING,
  MetricType.BREATHING_RATE,
];
export const WHY = {
  2: 'Presage did not accept the key.',
  4: 'The free Presage credits are used up.',
  5: 'The internet connection dropped.',
  7: 'The camera was taken away. Close other apps that use it.',
  14: 'The camera was too slow. More light in front of you helps.',
  busy: 'The computer is too busy with other programs right now.',
  camera: 'The camera did not start.',
  start: 'The engine did not wake up. It is quicker the second time.',
  silent: 'The engine does not answer any more.',
  face: 'The camera could not find your face.',
};

export class LiveBody extends Emitter {
  constructor(desk) {
    super();
    this.desk = desk;
    this.flow = new Flow();
    this.on_ = false;
    this.seconds = 0;
    this.width = 960;
    this.late = [];
  }
  // The camera and the light come first. The engine, and with it the credits, starts only when the picture is good.
  async open(ui) {
    if (this.closed) return { problem: 'closed' };
    if ((await this.desk.cameraStatus()) === 'denied') return { problem: 'blocked' };
    if (this.closed) return { problem: 'closed' };
    let cam;
    try {
      cam = this.cam = await openCamera();
    } catch (e) {
      return {
        problem: this.closed
          ? 'closed'
          : e?.name === 'NotReadableError'
            ? 7
            : e?.name === 'NotAllowedError'
              ? 'blocked'
              : 'camera',
      };
    }
    if (this.closed) {
      cam.stop();
      this.cam = null;
      return { problem: 'closed' };
    }
    this.emit('camera', true); // the sign on the screen follows the camera, not the plan
    this.check = new AbortController();
    const light = await tune(cam, { ...ui, signal: this.check.signal, closed: () => this.closed });
    this.check = null;
    this.desk.note({ light });
    if (this.closed || !light.ok) {
      // the player left in the meantime
      cam.stop();
      this.cam = null;
      this.emit('camera', false);
      return { problem: 'closed' };
    }
    this.pictures = steady(cam.track, {
      flow: this.flow,
      width: this.width,
      height: Math.round((this.width * 9) / 16),
      below: 0.3, // room for the shoulders
    });
    return { light };
  }
  async start(key) {
    if (this.closed || !this.pictures) return false;
    const hide = (s) => String(s).replaceAll(key, '[key]');
    await this.desk.ahead();
    const { only } = await this.desk.keeping(); // --only=face: no pulse, no breathing, for checks with a filmed face
    if (this.closed || !this.pictures) {
      this.desk.ahead(false);
      return false;
    }
    const sdk = (this.sdk = new SmartSpectraSDK({
      apiKey: key,
      requestedMetrics: only === 'face' ? [...faceMetrics] : [...SHOW_METRICS],
      enableTelemetry: false,
    }));
    sdk.on('metrics', (buf, ts) => {
      try {
        this.read(decodeMetrics(buf));
      } catch (e) {
        this.desk.note({ decode: hide(e.message) });
      }
      if (this.recording) this.desk.keepRaw(num(ts), buf.slice ? buf.slice() : buf);
    });
    sdk.on('validationStatus', (code) => {
      const n = NAME[code] || String(code);
      if (n !== this.hint) {
        this.hint = n;
        this.desk.note({ hint: n, at: +((performance.now() - this.t0) / 1000).toFixed(1) });
        this.emit('hint', ADVICE[n] || '', n);
      }
    });
    sdk.on('frameSentThrough', (_sent, stamp) => this.flow.ack(performance.now(), stamp));
    sdk.on('error', (code, message) => {
      this.desk.note({ engineError: code, message: hide(message) });
      this.fail(code === 14 && this.flow.skipped > 20 ? 'busy' : code);
    });
    sdk.useMediaStream(this.pictures.stream);
    this.t0 = performance.now();
    this.on_ = true;
    this.guard();
    try {
      await sdk.start();
    } catch (e) {
      this.desk.note({ start: hide(e?.message || e) });
      this.fail(e?.code || 'start');
      return false;
    }
    return true;
  }
  // Does the engine still answer? While it does not, nobody knows whether you are there, so you count as there.
  // Every five seconds a note: how many pictures a second it manages and how busy the computer is.
  guard() {
    let was = 0,
      since = performance.now(),
      tick = since,
      page = 0;
    clearInterval(this.watch);
    this.watch = setInterval(async () => {
      const { flow } = this,
        now = performance.now(),
        slept = now - tick > 1500; // then the engine did not get a picture either
      page = Math.max(page, now - tick - 300);
      tick = now;
      if (flow.heard && now - flow.heard > 600) this.emit('asleep');
      if (slept) flow.heard &&= now;
      if (flow.heard && now - flow.heard > 6000) return this.fail('silent');
      if (now - since < 5000) return;
      const a = (flow.acked - was) / ((now - since) / 1000);
      since = now;
      was = flow.acked;
      const load = await this.desk.load(),
        main = await this.desk.stuck(),
        cores = await this.desk.cores();
      this.desk.note({
        engine: +a.toFixed(1),
        load: +load.toFixed(2),
        cores,
        skipped: flow.skipped,
        cuts: flow.cuts,
        stuck: [Math.round(page), Math.round(main)], // milliseconds: the window, the engine's process
      });
      page = 0;
    }, 300);
  }
  fail(why) {
    if (!this.on_) return;
    this.stopping = this.stop();
    this.emit('hint', '', 'Ok');
    this.emit('problem', WHY[why] || 'The engine stopped.', why);
  }
  // The engine gave up in the middle of a show and the player wants to go on: a new session, for the same listeners.
  async again(key, ui) {
    await this.stopping;
    this.flow = new Flow();
    this.hint = null;
    return !this.closed && !(await this.open(ui)).problem && this.start(key);
  }
  close() {
    this.closed = true;
    return (this.closing ??= this.stop());
  }
  read(m) {
    const at = (x) => (num(x.timestamp) > 1e15 ? this.flow.when(num(x.timestamp)) : Date.now()) - OLD;
    for (const b of m.face?.blinking || []) this.emit('shut', !!b.detected);
    for (const b of m.face?.talking || []) this.emit('talking', !!b.detected, at(b) / 1000);
    for (const l of m.face?.landmarks || [])
      if (l.value?.length >= 468) {
        const t = at(l),
          late = Date.now() - t;
        if (this.late.push(late) > 4000) this.late.shift();
        this.emit('face', l.value, t / 1000, this.width, late);
      }
    for (const e of m.face?.expression || [])
      if (e.scores?.length)
        this.emit(
          'mood',
          Object.fromEntries(e.scores.map((s) => [MOODS[s.type] || String(s.type).toLowerCase(), s.confidence / 100])),
        );
    for (const p of m.cardio?.pulseRate || [])
      this.emit('pulse', { value: p.value, confidence: p.confidence, stable: !!p.stable });
    for (const p of m.cardio?.arterialPressureTrace || []) this.emit('trace', p.value, at(p) / 1000);
    for (const p of m.breathing?.rate || [])
      this.emit('breath', { value: p.value, confidence: p.confidence, stable: !!p.stable });
    for (const p of m.breathing?.upperTrace || []) this.emit('chest', p.value, at(p) / 1000);
  }
  // One Presage credit pays for 30 seconds.
  get credits() {
    return Math.ceil((this.seconds + (this.on_ ? (performance.now() - this.t0) / 1000 : 0)) / 30);
  }
  async stop() {
    this.check?.abort();
    clearInterval(this.watch);
    if (this.on_) {
      this.on_ = false;
      this.seconds += (performance.now() - this.t0) / 1000;
      this.desk.note({
        pictures: { ...this.pictures?.count, skipped: this.flow.skipped, arrived: this.flow.acked },
        seconds: Math.round(this.seconds),
        late: [0.05, 0.5, 0.95].map((k) =>
          Math.round([...this.late].sort((a, b) => a - b)[Math.floor(k * this.late.length)] || 0),
        ),
      });
    }
    const s = this.sdk;
    this.sdk = null;
    // Stop the device straight away, even if native shutdown has to wait.
    this.pictures?.stop();
    this.cam?.stop();
    this.pictures = this.cam = null;
    this.emit('camera', false);
    try {
      await Promise.race([s?.stop(), wait(5000)]);
    } catch {}
    try {
      s?.destroy?.();
    } catch {}
    if (!this.on_) this.desk.ahead(false);
  }
}
