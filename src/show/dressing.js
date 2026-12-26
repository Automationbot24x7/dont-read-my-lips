// The dressing room: light, a quiet moment for the pulse, and three short takes that set your personal lip limit.
import { spell } from '../ui/ui.js';
import { paceOf, rested } from './letters.js';
export class DressingRoom {
  constructor(o) {
    Object.assign(this, o);
  }
  async run({ saved, skip } = {}) {
    const { show, performer: p, voice, ui, sound } = this,
      m = (this.mirror = ui.mirror());
    ui.caption();
    show.go('mirror', 0.01);
    show.view.open = 1;
    show.view.viv.alive = 0;
    show.stage.solo(true);
    let lit = 0;
    const bulbs = (k) => {
      lit = Math.max(lit, k);
      m.bulbs(lit);
    };
    m.meter(null);
    show.recorder?.mark('mirror');
    m.say('This is you, in wood');
    m.small('Turn your head, blink, raise an eyebrow.');
    bulbs(0.07);
    await show.until(() => p.face && !p.lost);
    for (let k = 0; k < 1; k += (await show.tick()) / 7) {
      // these seconds teach the meter what your turning head does to your mouth
      bulbs(0.07 + 0.13 * k);
      if (p.lost) await show.until(() => !p.lost);
      if (k > 0.3 && !this.shown) {
        this.shown = true;
        if (this.board) {
          this.board.fitted = false;
          this.board.toggle(innerWidth / innerHeight > 1.5, true);
        }
        m.small('SmartSpectra tracks 478 dots. No camera picture is shown.');
      }
      if (k > 0.75) m.small('Turn your head, blink, raise an eyebrow.');
    }
    m.say('Now sit <em>still</em> for a moment');
    m.small('Breathe normally. Your pulse is on its way.');
    await show.sleep(0.9);
    p.begin();
    p.driver.sit();
    for (let k = 0; k < 1; k += (await show.tick()) / 5) {
      m.meter(k);
      bulbs(0.2 + k * 0.2);
      if (p.lost) k = 0;
    }
    const rest = p.end();
    p.driver.learn();
    m.meter(null);
    p.calibrate({ rest });
    if (this.board) this.board.fitted = true;
    if (skip && saved?.limit) {
      p.restore({ limit: saved.limit, noise: p.meter.noise });
      voice.ratio = saved.ratio || voice.ratio;
      voice.node?.port.postMessage({ ratio: voice.ratio });
      bulbs(1);
    } else {
      const line = 'Good evening. My name is Chip.',
        normal = await this.take(line, 'Say it out loud, the way you always talk.', 'you', bulbs, 0.6);
      voice.tune();
      let still = null;
      for (let n = 0; n < 2; n++) {
        const more = await this.take(
            line,
            n
              ? 'Once more. This time only your tongue does the work, the lips are painted on.'
              : 'Again, but <b>keep your lips still</b>: teeth nearly together, mouth a little open.<br>Red letters need lips, so say the small letter instead.',
            'viv',
            bulbs,
            0.85,
          ),
          r = p.calibrate({ rest, normal, still: more });
        if (!still || r.still < this.result.still) {
          still = more;
          this.result = r;
        }
        this.desk?.note?.({
          limits: { still: r.still, normal: r.normal, limit: r.limit, clear: r.clear, rest: p.meter.noise },
          ratio: voice.ratio,
          own: voice.own,
        });
        if (r.clear) break;
        if (!n) {
          m.say('Your lips moved too');
          m.small('Everybody does that the first time.');
          await show.sleep(2.2);
        }
      }
      this.result = p.calibrate({ rest, normal, still });
      bulbs(1);
      if (this.fooled != null && this.fooled < 0.25) {
        if (this.board) this.board.held = { mic: true, cam: false };
        m.say('');
        m.small('The microphone heard a voice. The webcam saw nobody talking. That is the whole trick.');
        await show.sleep(3.2);
        if (this.board) this.board.held = null;
      }
      await this.explain(normal, still);
    }
    m.say('');
    m.small('');
    if (!p.now) {
      // the engine finds a pulse in twelve quiet seconds, and starts again when you move
      m.say('Now your <em>heart</em>');
      m.small('Sit still. The webcam is looking for your heartbeat in the colour of your skin.');
      let far = 0;
      await show.until(() => {
        const k = p.hunt || 0;
        if (k < 0.05 && far > 0.2) m.small('Try sitting still for twelve more seconds. Face the light.');
        far = k;
        m.meter(k);
        return p.now;
      }, 28);
      m.meter(null);
    }
    p.rest();
    show.recorder?.mark('heart');
    m.small('');
    m.say(p.now ? `Your heart: ${Math.round(p.now)}` : 'Places, please');
    m.small(p.now ? 'Viv has it now. Places, please.' : 'No steady reading yet. Your lips are enough to play.');
    sound?.fx('clink');
    // the number beats at its own speed
    await show.until(() => m.beat(p.now ? show.beat : 0), 2.4);
    show.stage.solo(false);
    if (this.board?.wide) this.board.toggle(false);
    ui.clear();
    return { limit: p.meter.limit, noise: p.meter.noise, ratio: voice.ratio, result: this.result };
  }
  // The same sentence twice and the limit in between, so it is clear what Mrs Pike will be looking at.
  async explain(normal, still) {
    const { show, mirror: m, performer: p, sound } = this,
      line = (a) => a.map((x) => [+x.t.toFixed(3), +x.raw.toFixed(2)]),
      o = { normal: line(normal), still: line(still), limit: p.meter.limit };
    show.recorder?.keep('fit', o);
    m.say('');
    m.small(
      this.result.clear
        ? 'The dotted line is your own limit. Cross it while Viv talks, and you will need a napkin.'
        : 'Hard to tell apart tonight. More light on your face helps.',
    );
    const chart = (c, k) => {
      const chalk = this.board?.on && this.board.wide;
      this.board?.chart(chalk ? c : null, k);
      m.chart(chalk ? null : c, k);
    };
    sound?.fx('card');
    for (let k = 0; k < 1; k += (await show.tick()) / 1.6) chart(o, k);
    chart(o, 1);
    await show.sleep(2.4);
    chart(null);
  }
  async take(line, how, who, bulbs, to) {
    const { show, performer: p, voice, mirror: m } = this;
    for (let n = 0; ; n++) {
      m.say(who === 'viv' ? spell(line) : line, who);
      m.small('');
      this.ui.board.querySelector('.small').innerHTML = how;
      await show.sleep(who === 'viv' ? 1.3 : 0.7);
      show.record(line);
      p.begin();
      show.recorder?.begin({ n: 0, who, room: who === 'viv' ? 'still' : 'normal', text: line });
      show.broken = false;
      const said = await show.until(() => voice.finished || show.broken, 12),
        clip = voice.end(),
        take = p.end(),
        good = said && take.length > 15 && clip.voiced > 0.6 && !show.broken;
      show.recorder?.end({ again: !good });
      // only the part with a voice in it counts, matched by time
      if (good) {
        this.fooled = p.witness(clip.from, clip.to);
        bulbs(to);
        voice.pace = paceOf(line, clip.to - clip.from - rested(clip));
        const part = take.filter((x) => x.t >= clip.from && x.t <= clip.to);
        return part.length > 12 ? part : take;
      }
      if (show.broken) {
        n--;
        continue;
      }
      m.small(n ? 'I could not hear you. Is the right microphone on?' : 'A little louder, please.');
      await show.sleep(1.6);
    }
  }
}
