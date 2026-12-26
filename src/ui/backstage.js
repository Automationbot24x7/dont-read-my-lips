// The stagehand's blackboard: what the webcam engine sends, as it arrives. Press B to roll it in.
// 478 face points, the pulse wave, the breathing, and the lip meter that decides the show.
// In the dressing room it hangs next to the mirror, as large as the mirror: you in dots, and you in wood.
import { el } from './ui.js';
import { CHALK, drawLimits } from './limits.js';

const LIPS = [61, 146, 91, 181, 84, 17, 314, 405, 321, 375, 291, 409, 270, 269, 267, 0, 37, 39, 40, 185];
const INNER = [78, 95, 88, 178, 87, 14, 317, 402, 318, 324, 308, 415, 310, 311, 312, 13, 82, 81, 80, 191];
const EYES = [
  [33, 246, 161, 160, 159, 158, 157, 173, 133, 155, 154, 153, 145, 144, 163, 7],
  [263, 466, 388, 387, 386, 385, 384, 398, 362, 382, 381, 380, 374, 373, 390, 249],
];
const BROWS = [
    [70, 63, 105, 66, 107],
    [300, 293, 334, 296, 336],
  ],
  IRIS = [468, 473];
const TALL = [640, 1120],
  WIDE = [1000, 920];
const CREAM = '#f4efe2',
  DIM = '#cfd8cb',
  MINT = '#9fe8d2',
  RED = '#ff7a5c',
  PINK = '#ff9c8a',
  BLUE = '#a9d4ff',
  GOLD = '#ffd98a',
  FAINT = '#7f8f86',
  SLATE = '#23332e';

export class Backstage {
  constructor(root) {
    this.c = el('canvas', { width: TALL[0], height: TALL[1] });
    this.g = this.c.getContext('2d');
    this.box = el('div', { id: 'backstage', 'aria-label': 'What the webcam engine sends' }, this.c);
    root.append(this.box);
    this.root = root;
    this.on = false;
    this.wide = false;
    this.fitted = true;
    this.rate = [];
    this.slide = 0;
    this.limits = this.held = null;
    this.spoken = -9999;
  }

  // Wide hangs next to the mirror, otherwise it stands at the edge of the stage.
  toggle(on = !this.on, wide = this.wide) {
    if (on && wide !== this.wide) {
      this.wide = wide;
      [this.c.width, this.c.height] = wide ? WIDE : TALL;
      this.box.classList.toggle('wide', wide);
      this.cx = null;
    }
    this.on = on;
    this.box.classList.toggle('on', on);
    if (!on) this.limits = this.held = null;
  }

  // Your limit, drawn over the dots after the fitting. `k` runs from 0 to 1.
  chart(limits, k) {
    this.limits = limits && { limits, k };
  }

  // `slide` runs from 0 to 1 while the board comes in. Picture and stage move over together.
  move(dt, stage, inMirror) {
    const to = this.on ? 1 : 0;
    if (this.slide === to) return;
    this.slide =
      Math.abs(to - this.slide) < 0.004 || (!to && this.wide)
        ? to
        : this.slide + (to - this.slide) * Math.min(1, dt * 7);
    this.root.style.setProperty('--k', this.slide.toFixed(4));
    this.root.classList.toggle('pair', this.wide && this.slide > 0);
    if (this.wide) stage.shift(this.slide * 0.215, this.slide * 0.06, 1 + this.slide * 0.12);
    else stage.shift(this.slide * (inMirror ? 0.11 : 0.052));
  }

  // `reading` is what somebody on the stage is talking about. Its row lights up.
  draw(performer, voice, reading) {
    if (!this.on || !performer) return;
    this.reading = reading;
    if (voice?.speaking) this.spoken = performance.now();
    const { g } = this,
      [w, h] = this.wide ? WIDE : TALL;
    g.fillStyle = SLATE;
    g.fillRect(0, 0, w, h);
    g.textBaseline = 'alphabetic';
    g.lineJoin = 'round';
    g.lineCap = 'round';
    this.count(performer);
    if (this.wide) this.next(performer, voice);
    else this.tall(performer, voice);
  }

  // ---- the board next to the mirror ----
  next(p, voice) {
    const { g } = this;
    if (this.fitted && !this.limits) this.witness(this.held || { mic: voice?.speaking, cam: p.sees });
    else {
      this.title('SmartSpectra SDK', 44, 82, 46);
      this.text(this.fresh ? `${this.fresh} times a second` : '', 956, 80, 30, DIM, 'right');
    }
    if (this.limits) {
      g.save();
      g.translate(50, 130);
      drawLimits(g, this.limits.limits, this.limits.k, CHALK);
      g.restore();
    } else if (p.points && !p.lost) {
      g.save();
      g.beginPath();
      g.rect(0, 118, 1000, 634);
      g.clip();
      this.face(p.points, 500, 436, 590, this.fitted ? this.colour(p) : MINT, 3.9);
      g.restore();
    } else this.text('Looking for your face', 500, 430, 36, DIM, 'center');
    if (this.fitted) {
      this.text('Lips', 44, 796, 36, DIM);
      this.meter(p, 176, 768, 590, 30);
      this.text(this.lips(p), 956, 796, 36, this.quiet ? DIM : this.colour(p), 'right', 700);
    } // no limit yet, no meter
    this.text('Pulse', 44, 872, 36, DIM);
    this.wave(p.trace, 176, 824, 590, 60, 6, PINK);
    this.text(p.now ? Math.round(p.now) : p.tape ? 'no steady reading' : 'listening', 956, 872, 36, PINK, 'right', 700);
  }

  // The whole trick in one row: the microphone hears a voice, the webcam sees nobody talking.
  witness({ mic, cam }) {
    const say = (x, align, who, what, colour) => {
      this.text(who, x, 50, 28, DIM, align);
      this.text(what, x, 98, 44, colour, align, 700);
    };
    say(44, 'left', 'The microphone hears', mic ? 'a voice' : 'nothing', mic ? GOLD : FAINT);
    say(956, 'right', 'The webcam sees', cam ? 'somebody talking' : 'nobody talking', cam ? RED : mic ? MINT : FAINT);
  }

  // ---- the tall board at the edge of the stage ----
  tall(p, voice) {
    const { g, reading } = this,
      left = 30,
      right = TALL[0] - 30,
      w = right - left,
      mood = p.mood && Object.entries(p.mood).sort((a, b) => b[1] - a[1])[0],
      hot = (name) => reading?.row === name;
    const row = (name, value, y, colour = CREAM) => {
      if (hot(name)) {
        g.fillStyle = GOLD;
        g.fillRect(8, y - 37, TALL[0] - 16, 50);
      }
      this.text(name, left, y, 34, hot(name) ? SLATE : DIM);
      this.text(value, right, y, 34, hot(name) ? SLATE : colour, 'right', 700);
    };
    this.title('SmartSpectra SDK', left, 58, 46);
    if (p.points) this.face(p.points, 320, 266, 366, this.colour(p), 2.6);
    row('Lips', this.lips(p), 508, this.quiet ? DIM : this.colour(p));
    this.meter(p, left, 526, w, 28);
    this.text('limit', TALL[0] / 2, 588, 28, GOLD, 'center');
    row('Pulse', p.now ? `${Math.round(p.now)} a minute` : p.tape ? 'no steady reading' : 'listening', 640, PINK);
    this.wave(p.trace, left, 658, w, 62, 5, PINK);
    row(
      'Breathing',
      p.chestSeen === false
        ? p.tape && !p.tape.respiration
          ? 'unavailable'
          : 'out of the picture'
        : p.breath
          ? `${Math.round(p.breath)} a minute`
          : p.tape
            ? 'unavailable'
            : 'listening',
      774,
      BLUE,
    );
    if (p.chestSeen !== false) this.wave(p.chest, left, 792, w, 40, 12, BLUE);
    row('Expression', reading?.live || (mood ? `${mood[0]} ${Math.round(mood[1] * 100)}%` : ''), 886);
    row('Blinks', `${p.blinks || 0} so far`, 936);
    row('Microphone', voice?.speaking ? 'hears a voice' : 'quiet', 986, voice?.speaking ? GOLD : CREAM);
    row('Webcam', p.sees ? 'sees you talk' : 'sees nobody talk', 1036, p.sees ? RED : MINT);
    row(`${p.points?.length || 478} points`, `${Math.round(p.delay)} ms behind you`, 1088, DIM);
  }

  // ---- the parts ----
  // Red means given away, and that needs a voice. Chewing in silence is allowed.
  colour(p) {
    return p.strain >= 1 && !this.quiet ? RED : MINT;
  }
  get quiet() {
    return performance.now() - this.spoken > 300;
  }
  lips(p) {
    return p.strain >= 1 ? 'moving' : 'still';
  }
  title(s, x, y, size) {
    const { g } = this;
    g.font = `400 ${size}px Caprasimo`;
    g.textAlign = 'left';
    g.fillStyle = CREAM;
    g.fillText(s, x, y);
  }
  text(s, x, y, size, colour = CREAM, align = 'left', weight = 600) {
    const { g } = this;
    g.font = `${weight} ${size}px "Instrument Sans"`;
    g.fillStyle = colour;
    g.textAlign = align;
    g.fillText(s, x, y);
  }

  // How often new points arrive, over the last two seconds.
  count(p) {
    const now = performance.now();
    if (p.points !== this.old) {
      this.old = p.points;
      this.rate.push(now);
    }
    while (this.rate[0] < now - 2000) this.rate.shift();
    const n = this.rate.length - 1;
    this.fresh = n > 4 ? Math.round((1000 * n) / (this.rate[n] - this.rate[0])) : 0;
  }

  // The face as chalk dots. Lips, lids and brows get lines, so a blink is a blink on both sides.
  face(points, x, y, height, lips, dot) {
    const { g } = this;
    let x0 = 1e9,
      x1 = -1e9,
      y0 = 1e9,
      y1 = -1e9;
    for (const q of points) {
      x0 = Math.min(x0, q.x);
      x1 = Math.max(x1, q.x);
      y0 = Math.min(y0, q.y);
      y1 = Math.max(y1, q.y);
    }
    const mx = (x0 + x1) / 2,
      my = (y0 + y1) / 2,
      size = height / Math.max(40, y1 - y0);
    if (this.cx == null || Math.abs(mx - this.last) > 0.12 * (x1 - x0)) Object.assign(this, { cx: mx, cy: my, size }); // somebody new, or a cut in the film
    this.last = mx;
    this.size += (size - this.size) * 0.05;
    // the face may wander a little on the board, but never over its edge
    const most = (0.07 * height) / this.size,
      near = (from, to) => Math.min(to + most, Math.max(to - most, from + (to - from) * 0.08));
    this.cx = near(this.cx, mx);
    this.cy = near(this.cy, my);
    const X = (q) => x - (q.x - this.cx) * this.size,
      Y = (q) => y + (q.y - this.cy) * this.size; // mirrored, like looking into a mirror
    const line = (ring, closed) => {
      g.beginPath();
      ring.forEach((k, i) => (i ? g.lineTo(X(points[k]), Y(points[k])) : g.moveTo(X(points[k]), Y(points[k]))));
      if (closed) g.closePath();
      g.stroke();
    };
    g.fillStyle = 'rgba(244, 239, 226, .72)';
    g.beginPath();
    for (const q of points) {
      g.moveTo(X(q) + dot, Y(q));
      g.arc(X(q), Y(q), dot, 0, 7);
    }
    g.fill();
    // the part she is talking about is drawn in gold
    const about = { Blinks: 1, Eyebrows: 2, Expression: 3 }[this.reading?.row];
    g.strokeStyle = about === 1 ? GOLD : CREAM;
    g.lineWidth = dot * (about === 1 ? 2.2 : 1.1);
    for (const eye of EYES) line(eye, true);
    g.strokeStyle = about === 2 ? GOLD : CREAM;
    g.lineWidth = dot * (about === 2 ? 3.4 : 1.9);
    for (const brow of BROWS) line(brow);
    g.strokeStyle = about === 3 ? GOLD : lips;
    g.lineWidth = dot * (about === 3 ? 2.6 : 1.8);
    line(LIPS, true);
    line(INNER, true);
    EYES.forEach((eye, i) => {
      // an iris only while the eye is open
      const lid = points[eye[4]],
        low = points[eye[12]],
        a = points[eye[0]],
        b = points[eye[8]],
        iris = points[IRIS[i]];
      if (!iris || Math.hypot(lid.x - low.x, lid.y - low.y) < 0.13 * Math.hypot(a.x - b.x, a.y - b.y)) return;
      g.strokeStyle = GOLD;
      g.lineWidth = dot * 1.6;
      g.beginPath();
      g.arc(X(iris), Y(iris), dot * 3.4, 0, 7);
      g.stroke();
    });
  }

  // How far the lips are from the personal limit, which sits in the middle.
  meter(p, x, y, w, h) {
    const { g } = this,
      k = Math.min(1, p.move / Math.max(0.01, p.meter.limit * p.strict) / 2);
    g.fillStyle = 'rgba(244, 239, 226, .16)';
    g.fillRect(x, y, w, h);
    g.fillStyle = this.quiet ? 'rgba(159, 232, 210, .45)' : this.colour(p);
    g.fillRect(x, y, w * k, h);
    g.fillStyle = GOLD;
    g.fillRect(x + w / 2 - 2, y - 7, 4, h + 14);
  }

  // A line of recent values, drawn like chalk.
  wave(list, x, y, w, h, seconds, colour) {
    const { g } = this,
      end = list.at(-1)?.[0];
    if (end == null) return;
    const recent = list.filter((p) => p[0] > end - seconds);
    if (recent.length < 8) return;
    let lo = 1e9,
      hi = -1e9;
    for (const p of recent) {
      lo = Math.min(lo, p[1]);
      hi = Math.max(hi, p[1]);
    }
    if (hi - lo < 1e-9) return;
    g.beginPath();
    recent.forEach((p, i) => {
      const u = x + w * (1 - (end - p[0]) / seconds),
        v = y + h - ((p[1] - lo) / (hi - lo)) * h;
      if (i) g.lineTo(u, v);
      else g.moveTo(u, v);
    });
    g.strokeStyle = colour;
    g.lineWidth = 5;
    g.stroke();
  }
}
