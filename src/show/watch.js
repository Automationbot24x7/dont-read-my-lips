// What the webcam saw while one line was spoken, and what Mrs Pike makes of it.
import { holdsBreath } from '../signals/breath.js';
import { PIKE } from './lines.js';

export class Watch {
  // `share`: from which part of the limit on a mouth counts as moving
  constructor(performer, talking, share = 1) {
    this.trace = []; // time, lip movement as a share of the limit
    this.strain = 0; // the most the lips moved
    this.slips = []; // seconds into the line
    this.first = null; // when the lips first gave it away, on the clock of the microphone
    this.moved = this.calm = 0;
    this.low = 1;
    this.high = -1;
    this.grin = 0;
    this.stop = performer.on('frame', ({ t, move, limit }) => {
      this.trace.push([t, move / limit]);
      if (!talking(t)) return; // breathing in and licking your lips is free
      this.strain = Math.max(this.strain, move / limit);
      if (move > limit * share) this.moved++;
      else this.calm++;
      const brow = (performer.pose.browL + performer.pose.browR) / 2;
      this.low = Math.min(this.low, brow);
      this.high = Math.max(this.high, brow);
      this.grin += performer.grin || 0;
    });
  }
  // hardly any movement, although this line was yours
  get stiff() {
    return this.calm > 8 && this.moved < this.calm * 0.12;
  }
  get face() {
    const n = this.moved + this.calm;
    return { brows: n ? this.high - this.low : 0, grin: n ? this.grin / n : 0 };
  }
}

// Everything she could say about this very line. Each remark names the reading it comes from.
export function remarks(res, performer) {
  const { grin = 0, brows = 0, blinks = 0 } = res.face || {},
    up = performer.now && performer.restPulse ? performer.now - performer.restPulse : 0;
  return [
    grin > 0.5 && ['grin', 'Expression', `happy ${Math.round(grin * 100)}%`],
    brows > 0.7 && ['brows', 'Eyebrows', 'up and down'],
    holdsBreath(performer) && ['breath', 'Breathing', 'none for 5 s'],
    blinks >= 4 && ['blinks', 'Blinks', `${blinks} in one line`],
    up >= 14 && ['heart', 'Pulse', `up ${Math.round(up)}`],
    res.seen != null && res.seen < 0.08 && res.strain < 0.8 && ['nobody', 'Webcam', 'saw nobody talk'],
  ]
    .filter(Boolean)
    .map(([key, row, shows]) => ({ line: PIKE.read[key], row, shows }));
}
