// One evening at the theatre, from the curtain to the newspaper. Knows nothing about webcams or files:
// it asks the performer what the body does, the voice what is said, and tells the stage what to show.
import { CALLER, ENCORE, PIKE, SHOW, choose, rowOf } from './lines.js';
import { SHOTS } from './shots.js';
import { holdsBreath } from '../signals/breath.js';
import { Watch, remarks } from './watch.js';
import { Lesson } from './teeth.js';
import { guiltyWord, paceOf, rested } from './letters.js';
import { even, resample, RATE } from '../voice/voice.js';
import { named, polite, sorted, understood } from '../voice/ears.js';
import { Mouth } from '../voice/shifter.js';

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)),
  smooth = (k) => k * k * (3 - 2 * k),
  before = new WeakMap(),
  // any of them, but never the same one twice in a row
  one = (list) => {
    let i;
    do i = Math.floor(Math.random() * list.length);
    while (list.length > 1 && i === before.get(list));
    before.set(list, i);
    return list[i];
  },
  mean = (a) => (a.length ? a.reduce((x, y) => x + y, 0) / a.length : null),
  middle = (a) => (a.length ? [...a].sort((x, y) => x - y)[a.length >> 1] : null);
export class Stopped extends Error {}
export const NEAR = 0.82; // of the limit: a line that was close

export class Show {
  constructor({ stage, props, performer, voice, ears, sound, ui, desk }) {
    Object.assign(this, { stage, props, performer, voice, ears, sound, ui, desk });
    this.t = 0;
    this.waiters = [];
    this.view = {
      open: 0,
      viv: { alive: 0, mouth: 0, lid: 0.2, look: { x: 0, y: 0 }, beat: 0, energy: 0, perk: 0 },
      pike: {
        glasses: 1,
        lid: 0.4,
        blink: 0.1,
        brow: 0,
        mouth: 0,
        yaw: 0,
        look: { x: -0.4, y: -0.1 },
        lean: 0,
        glow: 0,
        gums: 0,
      },
      teeth: null,
      laugh: 0,
      scare: 0,
      mood: 0,
    };
    this.shot = { eye: [...SHOTS.wide[0]], at: [...SHOTS.wide[1]] };
    this.cut = null;
    this.phase = 0;
    this.shake = 0;
    this.echo = null;
    this.saying = null;
    this.tomatoes = 0;
    this.applause = 2.2; // seconds
    performer.on('caught', (t) => this.catching?.(t));
  }

  // ---- time: everything waits on the picture clock, so a pause really pauses ----
  tick() {
    if (this.stopped) return Promise.reject(new Stopped());
    return new Promise((ok, no) => this.waiters.push({ until: 0, ok, no }));
  }
  sleep(s) {
    if (this.stopped) return Promise.reject(new Stopped());
    return new Promise((ok, no) => this.waiters.push({ until: this.t + s, ok, no }));
  }
  async until(test, most = 1e9) {
    const end = this.t + most;
    while (!test()) {
      if (this.t > end) return false;
      await this.tick();
    }
    return true;
  }
  stop() {
    this.stopped = true;
    const w = this.waiters;
    this.waiters = [];
    for (const x of w) x.no(new Stopped());
  }

  // ---- every picture ----
  update(dt) {
    this.t += dt;
    this.voice.tick?.(dt);
    this.performer.tick?.(dt);
    const due = this.waiters.filter((w) => w.until <= this.t);
    this.waiters = this.waiters.filter((w) => w.until > this.t);
    for (const w of due) w.ok(dt);
    this.camera(dt);
    const beat = (this.beat = this.heart(dt));
    this.mouths(dt);
    this.eyes(beat, dt);
    this.stage.update(dt, this.picture());
    this.stage.card.strain = this.catching ? this.performer.strain : 0;
    this.props.update(dt);
    this.view.laugh *= Math.exp(-dt * 0.9);
    this.view.scare *= Math.exp(-dt * 1.4);
  }
  go(name, seconds = 0.9) {
    const [eye, at] = SHOTS[name];
    this.cut = { from: { eye: [...this.shot.eye], at: [...this.shot.at] }, eye, at, t: 0, s: seconds };
    this.shotName = name;
  }
  camera(dt) {
    const c = this.cut,
      t = this.t;
    if (c) {
      c.t = Math.min(1, c.t + dt / Math.max(0.001, c.s));
      const k = smooth(c.t);
      for (const w of ['eye', 'at']) this.shot[w] = c.from[w].map((x, i) => x + (c[w][i] - x) * k);
      if (c.t >= 1) this.cut = null;
    }
    const s = (this.shake *= Math.exp(-dt * 7));
    this.stage.look(
      this.shot.eye.map((x, i) => x + (i < 2 ? s * Math.sin(t * (61 + i * 17)) * 0.35 : 0)),
      this.shot.at.map((x, i) => x + (i === 0 ? 0.05 * Math.sin(t * 0.4) : 0)),
    );
  }
  // Viv's heart beats at your pulse. Comes back with how far it is out right now, 0 to 1.
  heart(dt) {
    const { recent, now, hunt } = this.performer,
      bpm = recent || now || 0;
    if (bpm) {
      this.phase += (dt * bpm) / 60;
      if (this.phase >= 1) {
        this.phase %= 1;
        this.sound?.heart(0.5);
      }
    }
    const f = this.phase,
      beat = bpm ? Math.exp(-7 * f) + (f > 0.28 ? 0.55 * Math.exp(-9 * (f - 0.28)) : 0) : 0;
    this.ui?.pulse(bpm ? Math.round(bpm) : null, beat, this.performer.trace, hunt);
    return beat;
  }
  // Whose voice is moving which mouth.
  mouths(dt) {
    const { viv, pike } = this.view,
      follow = (clip) => {
        clip.t += dt;
        return clip.t > clip.length ? null : clip.open[Math.floor(clip.t / clip.step)] || 0;
      };
    let open = 0;
    if (this.echo) {
      open = follow(this.echo);
      if (open == null) this.echo = null;
    } else if (this.vivTalks) open = this.voice.open_;
    viv.mouth = viv.alive > 0.5 ? open || 0 : 0;
    viv.energy = open || 0;
    viv.perk = viv.energy * 0.3 + (viv.happy || 0) * 0.6;
    if (this.saying) {
      const m = follow(this.saying);
      if (m == null) this.saying = null;
      pike.mouth = m || 0;
    }
  }
  // Viv blinks when you blink. Mrs Pike leans in when your lips or your pulse go up.
  eyes(beat, dt) {
    const p = this.performer,
      { viv, pike } = this.view,
      t = this.t,
      shut = p.pose.lidL >= 1 && p.pose.lidR >= 1,
      strain = this.vivTalks && p.listening ? p.strain : 0;
    if (shut && !this.shut) this.sound?.fx('lid', { gain: 0.13 });
    this.shut = shut;
    viv.lid = shut ? 1 : 0.18;
    viv.beat = beat * (viv.alive ? 1 : 0.35);
    viv.look = viv.glance || { x: 0.22 * Math.sin(t * 0.7) - 0.7 * (viv.toChip || 0), y: 0.06 * Math.sin(t * 1.3) };
    pike.blink = Math.sin(t * 1.93) > 0.988 ? 1 : 0.1;
    pike.glow += (strain - pike.glow) * Math.min(1, dt * 14);
    pike.lean = clamp(((p.now || 0) - (p.restPulse || 999)) / 25) * 0.8 + strain * 0.5 + (pike.reach || 0) * 1.2;
    pike.brow = Math.max(pike.up || 0, strain * 0.7);
  }
  // What the stage has to show: your pose on the wooden figure, with a little theatre on top.
  picture() {
    const v = this.view,
      { pose } = this.performer,
      guilt = v.guilt || 0,
      caught = (v.slip || 0) > 0.2;
    return {
      open: v.open,
      peek: v.peek,
      mood: v.mood,
      laugh: v.laugh,
      scare: v.scare,
      viv: v.viv,
      pike: v.pike,
      teeth: v.teeth,
      you: {
        yaw: pose.yaw * 1.35 + guilt * 0.28,
        pitch: pose.pitch,
        roll: pose.roll,
        jaw: Math.max(pose.jaw, v.slip || 0, this.tell?.() || 0),
        lidL: caught ? -0.12 : pose.lidL,
        lidR: caught ? -0.12 : pose.lidR,
        browL: clamp(pose.browL + 0.12 + guilt * 0.8, -1, 1),
        browR: clamp(pose.browR + 0.12 + guilt * 0.8, -1, 1),
        gaze: { x: caught ? 0.12 : guilt ? 0.95 : pose.gaze.x, y: caught ? 0 : pose.gaze.y },
        worry: guilt,
        chest: this.chest(),
      },
    };
  }
  // The wooden chest breathes with you.
  chest() {
    const c = this.performer.chest;
    if (this.performer.chestSeen === false || c.length < 20) return 0.3 * Math.sin(this.t * 1.5);
    let lo = 1e9,
      hi = -1e9;
    for (const [, v] of c.slice(-240)) {
      lo = Math.min(lo, v);
      hi = Math.max(hi, v);
    }
    return clamp((c[c.length - 1][1] - lo) / Math.max(1e-6, hi - lo)) * 2 - 1;
  }

  // ---- small stage business ----
  // `from` is the reading a remark was made from. The blackboard and the caption show it.
  async pike(line, from = null) {
    this.desk?.note?.({ pike: line, from: from?.shows });
    const s = await this.sound?.say('pike', line);
    if (s) this.saying = { t: 0, ...s };
    this.reading = from;
    this.ui.caption('Mrs Pike', line, from?.shows);
    await this.sleep(s ? s.length + 0.15 : 1.4);
    if (from) await this.sleep(0.5);
    this.reading = null;
    this.ui.caption();
  }
  laugh(k = 1) {
    this.view.laugh = Math.max(this.view.laugh, k);
    this.sound?.crowd('laugh', k);
  }
  clap(k = 1) {
    this.view.laugh = Math.max(this.view.laugh, k * 0.5);
    this.sound?.crowd('clap', k);
  }

  // ---- one line ----
  // What your body just did, for the writers of Viv's next line.
  body() {
    const p = this.performer;
    return {
      pulse: p.now,
      lately: p.now,
      rest: p.restPulse,
      before: this.before,
      blinks: p.blinks,
      breath: p.breath,
      smile: this.smiled || 0,
      wobble: this.wobbled || 0,
    };
  }
  async line(entry, n) {
    const { performer: p, ui } = this,
      text = entry.text || choose(entry, this.body(), (this.told ||= new Set()));
    if (entry.id === 'pulse' || entry.id === 'claim') this.before = p.now;
    const res = {
      n,
      who: entry.who,
      id: entry.id,
      text,
      from: entry.from,
      at: this.t,
      pulse: p.now,
      caught: false,
      heard: null,
      share: null,
      strain: 0,
      tries: 1,
    };
    // the first lines are judged kindly
    p.strict = entry.strict || (entry.who === 'you' ? 1 : n <= 3 ? 1.25 : entry.final ? 0.95 : 1.05);
    await this.cue(entry, text);
    while (await this.attempt(res, entry));
    ui.turn(null);
    this.reading = null;
    this.desk?.note?.({
      line: n,
      who: res.who,
      text,
      caught: res.caught,
      strain: +res.strain.toFixed(2),
      seen: res.seen,
      heard: res.heard,
      share: res.share,
      pulse: res.pulse && Math.round(res.pulse),
      tries: res.tries,
    });
    // A timestamp is enough for the newspaper. Discard the microphone
    // buffer and per-frame measurements as soon as the line is scored.
    res.endedAt = res.take?.at(-1)?.t ?? (this.voice.tape ? p.at : null);
    delete res.take;
    delete res.clip;
    return res;
  }
  // The card goes up and the house goes quiet. You speak when you are ready. Only the last line gets a drum roll.
  async cue({ who, from, final }, text) {
    const { sound } = this,
      row = from && rowOf(text);
    this.stage.card.show({ who, text });
    this.ui.turn(who, from);
    this.reading = row ? { row } : null; // the blackboard shows where this line comes from
    this.view.viv.toChip = who === 'viv' ? 0 : 1;
    sound?.fx(who === 'viv' ? 'ready' : 'card');
    if (!final) {
      if (!this.headphones) sound?.hush(true, 0.12); // the last laugh has to be over before the microphone counts
      return this.sleep(0.62);
    }
    await this.sleep(0.5);
    sound?.roll(1);
    this.go('final', 2.2);
    await this.sleep(1.9);
    sound?.stopRoll();
    await this.sleep(0.12);
  }
  // One go at the line. True if it has to be said again.
  async attempt(res, entry) {
    const { performer: p, voice, ui } = this,
      viv = res.who === 'viv',
      start = this.t;
    this.broken = false;
    const clip = await this.listen(res, entry),
      silent = !clip || clip.voiced < 0.25;
    if (!res.caught && (p.lost || silent))
      this.desk?.note?.({
        again: res.n,
        lost: p.lost,
        voiced: clip ? +clip.voiced.toFixed(2) : null,
        seconds: +(this.t - start).toFixed(1),
      });
    if (this.broken) {
      // the engine had to be started again in the middle of the line
      this.broken = false;
      voice.setLive(false);
      return true;
    }
    if (!res.caught && p.lost) {
      voice.setLive(false);
      await this.away();
      if (++res.tries < 4) return true;
    }
    if (res.slips.length) this.culprit(res);
    if (res.caught) {
      await this.caught(res);
      return false;
    }
    if (silent) {
      voice.setLive(false);
      res.silent = ++res.tries > 3;
      if (res.silent) return false;
      await this.pike(one(PIKE.silent));
      return true;
    }
    const spoken = clip.to - clip.from - rested(clip);
    if (spoken > 0.8) voice.pace = (voice.pace || 15) * 0.5 + paceOf(res.text, spoken) * 0.5;
    if (viv) await this.clean(res, clip, entry);
    else await this.mine(res, clip);
    return false;
  }
  // The lamp comes on, you speak, the webcam watches. Comes back when the line is over, or given away.
  async listen(res, entry) {
    const { performer: p, voice, sound } = this,
      { card } = this.stage,
      viv = res.who === 'viv',
      start = this.t,
      blinks = p.blinks,
      talking = (t) => !!voice.clip?.from && t > voice.clip.from - 0.02 && voice.at(t);
    sound?.hush(true);
    this.record(res.text);
    this.recorder?.begin({ n: res.n, who: res.who, id: res.id, text: res.text, final: !!entry.final });
    this.vivTalks = viv;
    if (viv && this.headphones) voice.setLive(true);
    p.mode = viv ? 'still' : 'moving';
    p.listening = viv && talking;
    p.begin();
    card.live(true);
    const watch = new Watch(p, talking, viv ? 1 : 0.7);
    let caught = false;
    this.graph = null;
    this.catching =
      viv &&
      ((t) => {
        watch.first ??= t;
        watch.slips.push(+(this.t - start).toFixed(2));
        if (!this.rehearsal) caught = true; // a rehearsal goes on to the end of the line and only notes the slip
      });
    this.accuse =
      viv &&
      (() => {
        caught = true;
      });
    await this.until(() => {
      const spent = this.t - start;
      return caught || this.spoken() || p.lost || this.broken || spent > 13 || (spent > 7 && voice.clip.voiced < 0.15);
    });
    watch.stop();
    this.catching = this.accuse = null;
    p.listening = false;
    p.mode = '';
    card.live(false);
    const clip = voice.end();
    this.vivTalks = false;
    sound?.hush(false);
    const seen = voice.tape ? voice.now?.seen : clip?.from ? p.witness(clip.from, clip.to) : null;
    this.breathless = holdsBreath(p);
    Object.assign(res, {
      caught,
      clip,
      take: p.end(),
      seen: seen == null ? null : +seen.toFixed(2),
      slips: watch.slips,
      strain: voice.tape ? (voice.now?.strain ?? watch.strain) : watch.strain,
      face: { ...watch.face, blinks: p.blinks - blinks },
      stiff: !viv && watch.stiff,
    });
    this.recorder?.end({
      seen: res.seen,
      caught,
      silent: !caught && (!clip || clip.voiced < 0.25),
      again: (p.lost || this.broken) && !caught,
      strain: +res.strain.toFixed(2),
      slips: res.slips,
    });
    if (viv && clip?.from)
      this.graph = {
        trace: watch.trace,
        from: clip.from,
        to: caught ? (watch.trace.at(-1)?.[0] ?? clip.to) : clip.to,
        at: watch.first,
        slip: watch.first != null,
      };
    return clip;
  }
  spoken() {
    return this.voice.finished;
  }
  // The microphone opens for one line. Whenever the speaker stops for breath, the crowd says what it has understood so far:
  // if that was the whole line, nobody has to wait for the end of the pause.
  record(text) {
    const { voice } = this;
    voice.begin(text);
    if (voice.tape) return;
    voice.onpause = async () => {
      if (this.thrifty?.()) return; // a busy computer: the engine comes first, the crowd listens at the end
      const c = voice.clip,
        at = c.lastLoud,
        h = await this.heardAs(voice.sofar(), text);
      if (h) c.known = { ...h, at };
    };
  }
  // What the crowd understood, written down by a small speech model on this computer.
  async heardAs(clip, text) {
    if (clip.known) return clip.known;
    const a = this.ears?.ready ? await this.ears.hear(resample(even(clip.x), RATE, 16000), 2600) : null;
    if (a == null) return null;
    const t = named(text, a);
    return { text: polite(t), ...understood(text, t) };
  }
  async crowdHeard(res, hearing) {
    const h = await hearing;
    if (h) {
      res.heard = h.text;
      res.share = +h.share.toFixed(2);
      this.recorder?.heard(h.text, res.share);
    }
    return h;
  }
  // Which word gave it away? The clock and the crowd's ears each have an opinion, letters.js decides. A tape already knows.
  async culprit(res) {
    const c = res.clip,
      g = this.graph,
      known = this.voice.now?.word;
    if (known) return this.guilty(res, known);
    if (this.voice.tape || !c?.from || !g?.at) return;
    // the lips are over the limit for a moment before it counts as a slip, and the clip begins a little before the voice
    const seconds = Math.max(0, g.at - 0.15 - c.from),
      spoken = seconds - rested(c, c.first + seconds),
      h = seconds > 0.3 ? await this.heardAs({ x: c.x.slice(0, Math.floor((seconds + 0.63) * RATE)) }, res.text) : null,
      pace = res.caught ? this.voice.pace : paceOf(res.text, c.to - c.from - rested(c)),
      heard = h?.got.length === res.text.split(/\s+/).length ? h.got.lastIndexOf(true) : -1;
    this.guilty(res, guiltyWord(res.text, spoken, pace, heard));
    this.recorder?.blame(res.word, res.n);
    this.desk?.note?.({
      culprit: res.word,
      heard: h?.text,
      seconds: +seconds.toFixed(2),
      pace: +(pace || 0).toFixed(1),
    });
  }
  guilty(res, word) {
    res.word = word;
    this.graph = { ...this.graph, word };
    if (res.caught && !this.holding) this.ui.strip(this.graph); // nobody caught: the card shows it
  }
  // Mrs Pike reads the rest of you as well, each remark only once an evening and never two in a row.
  remark(res) {
    const then = this.performer.tape?.remarks;
    if (then) return then.find(({ n }) => n === res.n); // a recorded evening: what she said that night
    if (res.n < 3 || res.n - this.lastRemark < 2) return null;
    const r = remarks(res, this.performer).find(({ line }) => !this.said.has(line));
    if (r) {
      this.lastRemark = res.n;
      this.said.add(r.line);
      this.recorder?.said({ n: res.n, ...r });
    }
    return r;
  }
  // Without headphones the crowd hears the line again, now in Viv's voice.
  async repeat(clip) {
    const { voice, sound } = this,
      y = voice.changed(clip.x),
      step = 1 / 60,
      n = Math.round(RATE * step),
      m = new Mouth(),
      open = [];
    for (let i = 0; i < y.length; i += n) {
      let e = 0;
      for (let j = i; j < Math.min(y.length, i + n); j++) e += y[j] * y[j];
      open.push(m.push(Math.sqrt(e / n), step));
    }
    sound?.play(y, { bus: 'voice' });
    sound?.duck(y.length / RATE);
    this.echo = { t: -0.03, open, step, length: y.length / RATE };
    await this.sleep(y.length / RATE + 0.1);
  }
  // Lips still to the end. Now we find out what the crowd heard.
  async clean(res, clip, entry) {
    const { voice, view: v } = this,
      { card } = this.stage,
      hearing = this.heardAs(clip, res.text);
    voice.setLive(false);
    if (!this.headphones) await this.repeat(clip);
    const h = await this.crowdHeard(res, hearing),
      close = res.strain > NEAR;
    v.viv.happy = 1;
    await this.verdict(res, h, close ? 'That was close' : null);
    if (entry.final) {
      await this.sleep(0.9);
      return card.hide();
    }
    const said = close ? { line: one(PIKE.nearly) } : this.remark(res);
    if (said) {
      card.hide();
      v.pike.up = 1;
      await this.pike(said.line, said.row && said);
      v.pike.up = 0;
    }
    v.viv.happy = 0;
  }
  // The card turns over: what the webcam saw next to what the crowd heard. That is the whole trick in one picture.
  async verdict(res, h, words) {
    const { ui, sound } = this,
      funny = h && h.share < 0.68,
      right = h?.same.filter(Boolean).length,
      every = h && right === h.same.length;
    if (h) {
      this.stage.card.flip({
        who: 'verdict',
        graph: this.graph,
        seen: res.seen,
        heard: sorted(res.text, h.text),
        got: right,
        of: h.same.length,
      });
      sound?.fx('card');
      await this.sleep(0.36);
    } else ui.strip(this.graph); // this computer has no ears, or they are too slow
    if (funny) this.laugh(1);
    else this.clap(res.strain < 0.7 ? 1 : 0.7);
    ui.score(
      words ||
        (every
          ? 'Every word, and not a lip moved'
          : funny
            ? `Not a lip, and ${right ? 'hardly' : 'not'} a word`
            : 'Not a lip moved'),
    );
    if (every) this.props.roses(3);
    await this.sleep(h ? Math.max(1.6, 0.7 + h.text.split(' ').length * 0.17) : 1.15);
  }
  // Your own line: here the wooden mouth has to move.
  async mine(res, clip) {
    const hearing = this.heardAs(clip, res.text);
    if (res.stiff) {
      await this.pike(PIKE.yours[0]);
      this.laugh(0.6);
    } else {
      this.laugh(0.25);
      await this.sleep(0.35);
    }
    await this.crowdHeard(res, hearing);
  }
  // The moment the whole game is about: first the slip itself, held for a moment, the wooden mouth hangs open.
  // Then the one who saw it, never from the same side. Then the tomato.
  async caught() {
    const { voice, sound, view: v, stage, ui } = this,
      { pike } = v,
      turn = this.tomatoes++ % 3;
    voice.setLive(false);
    v.viv.alive = 0;
    v.viv.flop = [1, -1, 0][turn];
    v.scare = v.mood = v.guilt = 1;
    v.slip = 0.9;
    this.shake = 0.5;
    sound?.fx('thud');
    sound?.crowd('gasp', 1);
    stage.card.hide();
    ui.score(null);
    this.holding = true;
    this.go('slip', 0.15);
    await this.sleep(0.66);
    this.holding = false;
    ui.strip(this.graph);
    this.go(['pike', 'pikeLow', 'pikeNear'][turn], 0.5);
    if (turn !== 2) {
      pike.glasses = 0;
      sound?.fx('clink');
    }
    pike.reach = turn === 1 ? 1 : 0;
    await this.sleep(0.7);
    v.slip = 0;
    pike.up = 1;
    const fresh = PIKE.caught.filter((x) => !this.said.has(x)),
      line = this.tomatoes === 1 ? PIKE.caught[0] : one(fresh.length ? fresh : PIKE.caught);
    this.said.add(line);
    await this.pike(line);
    pike.reach = 0;
    this.go('mid', 0.6);
    await this.sleep(0.35);
    const hit = this.props.throwTomato();
    sound?.fx('throw');
    await Promise.race([hit, this.sleep(1.2)]);
    sound?.fx('splat');
    this.shake = 0.7;
    ui.tomatoes(this.tomatoes);
    this.laugh(1);
    await this.sleep(0.8);
    v.mood = v.guilt = pike.up = 0;
    pike.glasses = 1;
    await this.sleep(0.5);
    if (this.over) return;
    v.viv.alive = 1;
    v.viv.happy = 0;
    sound?.fx('wake');
    await this.sleep(0.5);
  }
  // Three tomatoes end the evening, unless the house forgives everything.
  get over() {
    return this.tomatoes >= 3 && !this.keepGoing;
  }
  async away() {
    if (!this.awayOnce) {
      this.awayOnce = true;
      await this.pike(PIKE.away[0]);
    }
    await this.until(() => !this.performer.lost, 25);
    await this.sleep(0.6);
  }
  // How much you smile and fidget through the evening.
  watch() {
    const p = this.performer;
    let last = null,
      way = 0,
      n = 0;
    this.smiled = 0;
    this.wobbled = 0;
    return p.on('frame', () => {
      const q = p.pose;
      if (last) way += Math.abs(q.yaw - last.yaw) + Math.abs(q.pitch - last.pitch) + Math.abs(q.roll - last.roll);
      last = { ...q };
      this.wobbled = (way / ++n) * 30;
      if (p.grin > 0.5) this.smiled += (1 - this.smiled) * 0.03;
      else this.smiled *= 0.999;
    });
  }

  // ---- the whole evening ----
  // `script` is what was said on a tape, `bare` plays only the lines, for the film machine.
  async run({ encore = false, from = 1, to = SHOW.length, script, bare } = {}) {
    this.reset();
    const off = this.watch();
    try {
      if (bare) {
        this.view.open = this.view.viv.alive = 1;
        this.go('mid', 0.01);
        await this.sleep(0.35);
      } else await this.opening(encore);
      if (encore) await this.encore();
      else await this.program(script || SHOW.map((l, i) => ({ ...l, n: i + 1 })).slice(from - 1, to), bare);
      if (bare) return null;
      if (this.over) await this.hooked();
      else await this.finale();
    } finally {
      off();
      this.ui.strip(null);
      this.stage.card.live(false);
      this.sound?.hush(false);
      this.sound?.stopRoll();
      this.vivTalks = false;
      this.performer.listening = false;
    }
    return this.report(encore);
  }
  reset() {
    const { view: v, ui, props, stage } = this;
    this.results = [];
    this.tomatoes = this.lastRemark = 0;
    this.lesson = this.before = null;
    this.said = new Set();
    props.clean();
    stage.away = false;
    ui.tomatoes(0);
    v.open = v.peek = v.mood = v.guilt = v.viv.alive = 0;
    v.viv.glance = v.teeth = null;
    v.pike.glasses = 1;
  }
  // The curtain goes up while the names are being read.
  async opening(encore) {
    const { view: v, sound, ui } = this,
      words = encore ? CALLER.encore : CALLER.open;
    this.go('wide', 0.01);
    sound?.music('overture');
    await this.sleep(0.6);
    const s = await sound?.say('caller', words);
    if (s) {
      ui.caption('', words);
      this.sleep(s.length + 0.2).then(
        () => ui.caption(),
        () => {},
      );
      await this.sleep(1.15);
    }
    await this.curtain(true, 1.9);
    this.clap(0.8);
    await this.sleep(0.25);
    this.go('mid', 1.3);
    v.viv.alive = 1;
    sound?.fx('wake');
    await this.sleep(1.1);
    sound?.music(null);
    this.performer.blinks = 0;
  }
  async curtain(up, seconds) {
    if (up) this.sound?.fx('curtain');
    for (let k = 0; k < 1; k += (await this.tick()) / seconds) this.view.open = smooth(up ? k : 1 - k);
    this.view.open = up ? 1 : 0;
  }
  async program(lines, bare) {
    for (const l of lines) {
      if (this.over) break;
      if (l.final && !bare && this.teaches) this.lesson = await new Lesson(this).run();
      this.results.push(await this.line(l, l.n));
    }
  }
  // Old tapes were recorded before Mrs Pike's teeth had a part.
  get teaches() {
    const { tape } = this.performer;
    return !tape || !!tape.lesson;
  }
  // More lines for as long as you last, and she looks a little harder every time.
  async encore() {
    const pool = [...ENCORE].sort(() => Math.random() - 0.5);
    for (let n = 0; !this.over; n++)
      this.results.push(
        await this.line(
          { who: 'viv', id: 'encore', text: pool[n % pool.length], strict: Math.max(0.6, 1.1 - n * 0.045) },
          n + 1,
        ),
      );
  }
  async hooked() {
    const { sound, view: v } = this;
    this.stage.card.hide();
    await this.pike(PIKE.hook[0]);
    sound?.fx('hook');
    this.go('wide', 0.7);
    const pull = this.props.pull(() => this.tick());
    await this.sleep(0.75);
    v.viv.alive = 0;
    v.guilt = 1;
    await pull;
    this.laugh(1);
    sound?.music('sad');
    await this.curtain(false, 1.4);
    await this.sleep(0.8);
  }
  async finale() {
    const { sound, view: v } = this,
      last = this.results.at(-1),
      proud = last && !last.caught && !last.silent;
    this.stage.card.hide();
    this.ui.strip(null);
    if (proud) {
      this.go('pike', 0.6);
      v.pike.glasses = 0;
      v.pike.up = 1;
      await this.sleep(0.7);
      // nearly everybody holds the breath on the last line, and the webcam has seen it
      if (this.breathless) await this.pike(PIKE.read.breath, { row: 'Breathing', shows: 'none for 5 s' });
      else await this.pike(PIKE.proud[0]);
    }
    this.go('wide', 1.0);
    sound?.music('finale');
    this.stage.stand(proud ? 1 : 0.4);
    this.clap(1);
    this.props.roses(proud ? 16 : 6);
    v.viv.happy = 1;
    await this.sleep(this.applause);
    await this.curtain(false, 1.3);
    this.stage.stand(0);
    v.pike.glasses = 1;
    v.pike.up = 0;
    await this.peek();
  }
  // One last look: Viv puts her head through the closed curtain. She still blinks when you blink, and if you say something,
  // so does she. Nobody is holding her up now, and one person has noticed.
  async peek() {
    const { voice, sound, view: v, ui } = this,
      live = !voice.tape;
    this.go('peek', 0.7);
    await this.sleep(0.4);
    v.viv.alive = 1;
    v.viv.glance = { x: 0, y: 0 };
    v.pike.yaw = -0.45;
    v.peek = 1;
    sound?.fx('wake');
    this.vivTalks = live;
    if (live && this.headphones) voice.setLive(true);
    try {
      for (const [x, s] of [
        [0, 0.4],
        [-0.95, 0.55],
        [0.95, 0.5],
      ]) {
        v.viv.glance = { x, y: 0 };
        await this.sleep(s);
      }
      const s = await sound?.say('pike', PIKE.caught[0]);
      if (s) this.saying = { t: 0, ...s };
      ui.caption('Mrs Pike', PIKE.caught[0]);
      await this.sleep(0.75);
      v.viv.glance = { x: 0, y: 0 };
      await this.sleep(0.4);
    } finally {
      this.vivTalks = false;
      if (live) voice.setLive(false);
      ui.caption();
    }
    v.peek = 0;
    sound?.fx('throw', { gain: 0.7, rate: 1.4 });
    this.laugh(0.7);
    await this.sleep(0.45);
    v.viv.glance = null;
    v.pike.yaw = 0;
  }

  // Everything the newspaper needs.
  report(encore) {
    const p = this.performer,
      viv = this.results.filter((r) => r.who === 'viv'),
      clean = viv.filter((r) => !r.caught && !r.silent),
      strange = clean.filter((r) => r.heard && r.share < 0.68).sort((a, b) => a.share - b.share)[0],
      pulses = p.pulses.map((x) => x[1]),
      { still = [], moving = [] } = p.proof,
      seen = (who) => {
        const a = this.results.filter((l) => l.who === who && l.seen != null).map((l) => l.seen);
        return a.length > 1 ? mean(a) : null;
      };
    return {
      encore,
      lines: this.results,
      clean: clean.length,
      viv: viv.length,
      tomatoes: this.tomatoes,
      finished: this.tomatoes < 3,
      name: !encore && viv.at(-1)?.id === 'name' && !viv.at(-1).caught,
      strange: strange && { said: strange.text, heard: strange.heard },
      words: this.results.filter((l) => l.word).map((l) => l.word),
      understood: mean(clean.filter((r) => r.share != null).map((r) => r.share)),
      seen: { viv: seen('viv'), you: seen('you') },
      lesson: this.lesson,
      pulse: {
        rest: p.restPulse,
        top: pulses.length ? Math.max(...pulses) : null,
        low: pulses.length ? Math.min(...pulses) : null,
        list: p.pulses.slice(),
      },
      blinks: p.blinks,
      breath: p.breath || null,
      proof: { still: middle(still), moving: middle(moving), n: [still.length, moving.length] },
      limit: p.meter.limit,
      delay: Math.round(p.delay || 0),
      credits: null,
    };
  }
}
