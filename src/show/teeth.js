// The lesson before the last line. Mrs Pike's false teeth show how it is done, and the webcam watches one thing only:
// do you keep a straight face? Nothing is thrown for laughing. It just makes the last line harder.
import { PIKE } from './lines.js';

const LAND = -0.5, // where on the rail they land, and where they stop, in radians
  STAND = 0.38,
  STEPS = 5,
  SNAP = 0.55, // seconds after their line: long enough to believe that it is over
  STARE = 2.7; // seconds of looking at you, the snap included
const clamp = (v, a, b) => Math.min(b, Math.max(a, v)),
  bump = (k) => Math.sin(Math.PI * k);

// Follows your smile: the engine's expression score, or the corners of the mouth if they are quicker.
// Some people always look cheerful, so it counts from the face you had before.
class StraightFace {
  constructor(show) {
    this.show = show;
    this.known = show.performer.tape?.lesson; // a tape knows how it ended that evening
    this.before = [];
    this.now = 0;
    this.from = null;
    this.after = null; // seconds until you smiled
    this.over = 0;
    this.stop = show.performer.on('frame', () => {
      const p = show.performer;
      this.now = Math.max(p.grin || 0, p.pose.smile || 0);
      if (this.from == null) this.before.push(this.now);
    });
  }
  start() {
    const last = this.before.slice(-45).sort((a, b) => a - b);
    this.limit = clamp((last[last.length >> 1] || 0) + 0.3, 0.45, 0.85);
    this.from = this.show.t;
  }
  tick(dt) {
    if (this.from == null || this.after != null) return;
    const t = this.show.t - this.from;
    if (this.known) {
      if (this.known.after != null && t >= this.known.after) this.after = this.known.after;
      return;
    }
    this.over = this.now > this.limit ? this.over + dt : 0;
    if (this.over > 0.12) this.after = +t.toFixed(2);
  }
  // 0 is a poker face, 1 is a smile
  get share() {
    return this.after != null ? 1 : clamp(this.now / (this.limit || 0.6), 0, 0.98);
  }
}

export class Lesson {
  constructor(show) {
    this.show = show;
    this.face = new StraightFace(show);
    this.teeth = { fly: 0, along: LAND, hop: 0, open: 0, near: 0 };
  }
  async run() {
    const { show, face } = this,
      { view: v, ui, recorder } = show;
    this.sync('lesson');
    try {
      await this.start();
      await this.walk();
      await this.say();
      await this.stare();
      await this.verdict();
      await this.home();
    } finally {
      face.stop();
      ui.face(null);
      show.reading = v.teeth = null;
      v.pike.gums = v.pike.up = v.pike.mouth = 0;
      v.pike.glasses = 1;
    }
    const result = { after: face.after };
    recorder?.keep('lesson', result);
    return result;
  }
  // On a tape your face plays the same moment again, so it still belongs to what the teeth are doing.
  sync(moment) {
    const { performer: p, recorder } = this.show;
    recorder?.mark(moment);
    const at = p.tape?.marks?.[moment];
    if (Number.isFinite(at)) p.cue(at, 0);
  }
  // Runs f(0..1) over some seconds of the show, and keeps an eye on your face meanwhile.
  async play(seconds, f) {
    const { show, face } = this;
    for (let k = 0; k < 1;) {
      const dt = await show.tick();
      face.tick(dt);
      if (this.watching) {
        show.ui.face(face.share, face.after);
        show.reading = { row: 'Expression', live: `smile ${Math.round(face.now * 100)}%` };
        if (face.after != null && !this.rung) {
          this.rung = true; // caught in the very moment
          show.sound?.fx('ding');
        }
      }
      k = Math.min(1, k + dt / seconds);
      f?.(k);
    }
  }
  clack(gain = 0.8) {
    this.show.sound?.fx('clack', { gain, rate: 0.92 + 0.16 * Math.random() });
  }
  async bite(gain, seconds = 0.13) {
    const { teeth } = this;
    await this.play(seconds, (k) => {
      teeth.open = 0.5 * bump(k);
      teeth.hop = 0.25 * k;
    });
    teeth.hop = 0;
    this.clack(gain);
  }

  async start() {
    const { show } = this;
    show.stage.card.hide();
    show.go('pikeTalk', 0.55);
    show.view.pike.glasses = 0;
    show.sound?.fx('clink');
    await this.play(0.35);
    await show.pike(PIKE.lesson.start);
    await show.drop?.(); // in the browser the visitor decides when
  }
  // Out they come, and along the rail.
  async walk() {
    const { show, teeth } = this;
    this.sync('teeth');
    this.face.start();
    this.watching = true;
    show.view.teeth = teeth;
    show.view.pike.gums = 1;
    show.sound?.fx('pop');
    show.go('rail', 0.45);
    await this.play(0.42, (k) => {
      teeth.fly = k;
      teeth.open = 0.6 * bump(k);
    });
    this.clack(1);
    for (let i = 0; i < STEPS; i++) {
      await this.play(0.15, (k) => {
        teeth.hop = k;
        teeth.along = LAND + ((STAND - LAND) * (i + k)) / STEPS;
        teeth.open = 0.7 * bump(k);
      });
      this.clack();
    }
    teeth.hop = 0;
    await this.play(0.15);
  }
  // Her own mouth stays shut while they talk. That is the lesson. They clatter on every syllable.
  async say() {
    const { show, teeth } = this,
      line = PIKE.lesson.teeth,
      s = await show.sound?.say('teeth', line),
      long = (s?.length || 1.4) + 0.05;
    let most = 0;
    show.ui.caption('Her teeth', line);
    await this.play(long, (k) => {
      const open = s?.open[Math.floor((k * long) / s.step)] || 0;
      teeth.open = 0.85 * open;
      most = Math.max(most, open);
      if (most > 0.35 && open < most * 0.45) {
        most = 0;
        this.clack(0.6);
      }
    });
    teeth.open = 0;
    show.ui.caption();
  }
  // And now they look at you. Nothing happens. Then they jump at the camera and snap, twice.
  async stare() {
    const { show, face, teeth } = this,
      from = show.t,
      late = () => show.t - from;
    let jumped = false;
    show.go('stare', STARE + 1);
    while (late() < STARE && face.after == null) {
      await this.play(0.05);
      if (!jumped && late() > SNAP) {
        jumped = true;
        show.sound?.fx('throw', { gain: 0.8, rate: 1.5 });
        await this.play(0.13, (k) => {
          teeth.near = k;
          teeth.open = 0.9 * k;
        });
        show.shake = 0.45;
        teeth.open = 0;
        this.clack(1.25);
        await this.play(0.07);
        await this.bite(1.25, 0.16);
      }
    }
    this.watching = false;
    show.ui.face(face.share, face.after, true);
    show.reading = null;
  }
  async verdict() {
    const { show, face, teeth } = this,
      { pike } = show.view,
      laughed = face.after != null;
    if (laughed) {
      show.laugh(1);
      for (let i = 0; i < 6; i++) await this.bite(0.6, 0.1); // they laugh too
    } else {
      await this.play(0.3);
      show.clap(0.7);
      await this.play(0.4);
    }
    show.go('pikeTalk', 0.4);
    pike.up = 1;
    this.play(0.3, (k) => {
      teeth.near = 1 - k;
    }).catch(() => {}); // the show may be stopped
    await show.pike(laughed ? PIKE.lesson.laughed : PIKE.lesson.serious);
    await this.play(0.3); // she lets that sink in
    pike.up = 0;
  }
  // Back in, and a chew until they sit.
  async home() {
    const { show, teeth } = this,
      { pike } = show.view;
    show.sound?.fx('gulp');
    await this.play(0.3, (k) => {
      teeth.fly = 1 - k;
      teeth.open = 0.5 * (1 - k);
    });
    show.sound?.fx('pop', { gain: 0.9, rate: 0.8 });
    show.view.teeth = null;
    pike.gums = 0;
    await this.play(0.4, (k) => {
      pike.mouth = 0.45 * Math.abs(Math.sin(k * 9)) * (1 - k);
    });
    show.ui.face(null);
    show.go('mid', 0.7);
    await this.play(0.6); // the card waits until the camera is back
  }
}
