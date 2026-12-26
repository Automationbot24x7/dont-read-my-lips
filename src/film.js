// Performs a taped show for the film machine (tools/film/main.js). Same theatre, same code as the game, only the
// clock is stepped picture by picture. The plan is a list of scenes: title, mirror, show, seat, paper, black.
// Mrs Pike can tell the story in between: `tell` in a plan is a line of hers, recorded as told/pike-<line>.mp3.
import { Game } from './game.js';
import { Show, Stopped } from './show/show.js';
import { Matinee } from './show/matinee.js';
import { TapeEars, TapePerformer, TapeVoice, playable, scriptOf } from './show/tape.js';
import { drawPaper } from './show/paper.js';
import { el, spell } from './ui/ui.js';
import { RATE } from './voice/voice.js';
const film = window.__film,
  desk = { remember: async () => ({}), store: async () => true, note() {}, keeping: async () => ({}) };
class Cinema extends Game {
  // Store caption cues on the same clock as the rendered sound.
  mark(kind, data = {}) {
    this.events.push({ at: +this.ctx.currentTime.toFixed(3), kind, ...data });
  }
  label(seat = false) {
    this.ui.camera(false, seat ? 'Audience game\nCamera and mic off' : 'SmartSpectra SDK\nMy webcam replay');
  }
  async photo() {
    // The sound and preview passes skip regular WebGL draws. The newspaper's
    // one posed photograph still needs a real draw.
    const render = this.stage.render;
    this.stage.render = this.stage.render_ || render;
    try {
      return await super.photo();
    } finally {
      this.stage.render = render;
    }
  }
  // A continuous, normal-speed recording of the desktop window. Never use
  // camera frames here. Other scenes redraw the recorded performance.
  async captured(o) {
    const frame = el('img', { alt: 'The game responding to a webcam in real time' }),
      panel = el(
        'section',
        { id: 'capture' },
        el(
          'div',
          { class: 'capture-heading' },
          el('b', {}, 'LIVE GAME CAPTURE'),
          el('span', {}, 'Presage SmartSpectra SDK'),
        ),
        frame,
      );
    this.ui.clear();
    this.ui.root.append(panel);
    const start = film.now,
      length = Math.round(o.seconds * o.fps);
    let last = -1,
      error;
    const next = () => {
      if (!panel.isConnected) return;
      const i = Math.min(length - 1, Math.floor(((film.now - start + 0.01) * o.fps) / 1000));
      if (i !== last) {
        frame.src = 'capture/frame-' + String(i).padStart(4, '0') + '.jpg';
        frame.decode().catch((e) => {
          error = e;
        });
        last = i;
      }
      if (i < length - 1) requestAnimationFrame(next);
    };
    next();
    this.iris(true);
    if (o.tell) this.wait(o.after ?? 0.75).then(() => this.tell(o.tell));
    await this.wait(o.seconds - 0.4);
    await this.iris(false, undefined, 0.4);
    panel.remove();
    if (error || last !== length - 1) throw new Error('Missing game-window capture or incomplete clip.');
  }
  // A cut removes the same lead-in from the audio and the motion track.
  // The absolute time of every scored event on the tape stays unchanged.
  async prepare(voice, cuts = {}) {
    if (!(await voice.ready())) throw new Error('Missing voice clips');
    for (const [i, k] of voice.tape.takes.entries()) {
      const cut = cuts[k.clip] || 0;
      if (!cut) continue;
      if (cut < 0 || cut >= k.seconds || k.slips?.some((x) => x <= cut))
        throw new Error('Invalid cut before ' + k.clip);
      const original = voice.clips.get(k.clip),
        samples = Math.round(cut * original.sampleRate);
      const sound = this.ctx.createBuffer(1, original.length - samples, original.sampleRate);
      sound.copyToChannel(original.getChannelData(0).subarray(samples), 0);
      voice.clips.set(k.clip, sound);
      voice.tape.takes[i] = {
        ...k,
        start: k.start + cut,
        seconds: k.seconds - cut,
        slips: k.slips?.map((s) => s - cut),
      };
    }
  }
  cue(performer, k) {
    if (!k) return;
    this.mark('clip', { name: k.clip, who: k.who, text: k.text, duration: k.seconds, heard: k.heard });
    performer.cue(k.start);
  }
  // Drawn larger than the film and scaled down, so fur and edges do not flicker (--fine=2).
  fit() {
    this.stage.size(innerWidth, innerHeight, Number(new URLSearchParams(location.search).get('fine')) || 1);
  }
  title(o = {}) {
    this.curtainUp();
    this.idle();
    this.ui.show(false);
    this.label();
    this.ui.title({
      onPlay() {},
      onOptions: o.sub ? undefined : () => {},
      sub: o.sub,
      buttons: o.sub ? [] : undefined,
    });
    document.activeElement?.blur();
    if (o.gape) this.lob.jaw = 0.9; // he still has not noticed
  }
  // `row` is the reading on the blackboard she is talking about.
  async tell(text, row) {
    const s = await this.sound.say('pike', text, '../told');
    if (!s) throw new Error('not recorded: ' + text);
    if (this.show) this.show.saying = { t: 0, ...s };
    else this.lob.pike = { t: 0, ...s };
    if (this.show) this.show.reading = row ? { row } : null;
    this.ui.caption('Mrs Pike', text);
    await this.wait(s.length + 0.1);
    if (this.show) this.show.reading = null;
    this.ui.caption();
  }
  // The picture opens and closes in a circle, like an old cartoon.
  async iris(open, [x, y] = [50, 44], seconds = 0.5) {
    const d = (this.hole ||= document.body.appendChild(
        el('div', { style: 'position:fixed;inset:0;z-index:50;pointer-events:none' }),
      )),
      draw = (k) => {
        const r = k * k * (3 - 2 * k) * 74;
        d.style.background =
          k >= 1 ? 'none' : `radial-gradient(circle at ${x}% ${y}%, transparent ${r}vmax, #0b0305 ${r + 0.12}vmax)`;
      };
    for (let k = 0; k < 1; k += 1 / 60 / seconds) {
      draw(open ? k : 1 - k);
      await this.wait(1 / 60);
    }
    draw(open ? 1 : 0);
  }
  // Backstage the band is heard through the wall.
  wall(on) {
    const { bus, under } = this.sound,
      t = this.ctx.currentTime;
    if (!this.far) {
      this.far = this.ctx.createBiquadFilter();
      this.far.type = 'lowpass';
      this.far.Q.value = 0.4;
      this.far.frequency.value = 18000;
      bus.music.disconnect();
      bus.music.connect(this.far).connect(under.music);
    }
    this.far.frequency.cancelScheduledValues(t);
    this.far.frequency.setTargetAtTime(on ? 360 : 18000, t, 0.1);
  }
  // The dressing room: a face as dots on the blackboard, the same face in wood in the mirror, and one sentence said twice.
  async mirror(o, tape, reel) {
    const T = { ...tape, takes: [...(tape.room || [])] },
      { ui, stage, sound } = this,
      p = (this.performer = new TapePerformer(T, reel)),
      voice = (this.voice = new TapeVoice(T, sound, '../' + (o.tape || 'tape') + '/'));
    if (T.takes.length < 2 || !reel) throw new Error('Recording is missing face points or calibration');
    await this.prepare(voice, o.cut);
    voice.onTake = (t) => this.cue(p, t);
    const show = (this.show = new Show({ stage, props: this.props, performer: p, voice, ears: null, sound, ui, desk })),
      line = T.takes[0].text;
    show.headphones = true;
    ui.clear();
    this.wall(true);
    this.props.clean();
    show.go('mirror', 0.01);
    show.view.open = 1;
    show.view.viv.alive = 0;
    stage.solo(true);
    const m = ui.mirror();
    m.meter(null);
    this.label();
    p.from((tape.marks?.mirror ?? tape.frames[0][0]) + (o.skip || 0));
    const take = async (who) => {
      m.say(who === 'viv' ? spell(line) : line, who);
      await this.wait(0.45);
      voice.begin();
      p.listening = (t) => !!voice.clip?.from && t > voice.clip.from - 0.02 && voice.at(t);
      await show.until(() => voice.finished, 12);
      voice.end();
      p.listening = false;
    };
    if (o.open) this.iris(true);
    const chart = async () => {
      for (let k = 0; k < 1; k += 1 / 60 / 1.6) {
        this.board.chart(tape.fit, k);
        await this.wait(1 / 60);
      }
      this.board.chart(tape.fit, 1);
    };
    for (const s of o.steps) {
      if (s.show) m.say(s.show === 'still' ? spell(line) : line, s.show === 'still' ? 'viv' : 'you');
      if (s.dots) {
        this.board.fitted = false;
        this.board.toggle(!!reel, true);
      }
      if (s.take) this.board.fitted = true;
      if (s.bulbs) m.bulbs(s.bulbs);
      this.board.held = s.held ? { mic: s.held[0], cam: s.held[1] } : null;
      if (s.say != null) m.say(s.say);
      if (s.limits != null) {
        if (s.limits && tape.fit) {
          sound.fx('card');
          chart();
        } else this.board.chart(null);
      }
      if (s.note != null) m.small(s.note);
      let beats = !!s.pulse;
      if (beats) {
        // the moment the heart was found that evening
        const reading = tape.pulse.find((q) => q[0] >= (tape.marks?.heart || 0) - 6 && q[1] > 0) || tape.pulse[0];
        if (!reading) throw new Error('There is no recorded pulse to show');
        p.from(reading[0]);
        p.tick(0);
        m.say(`Your heart: ${Math.round(reading[1])}`);
        sound.fx('clink');
        show.until(() => (m.beat(beats ? show.beat : 0), !beats)).catch(() => {});
      }
      if (s.tell) await this.tell(s.tell);
      if (s.take) await take(s.take === 'still' ? 'viv' : 'you');
      if (s.wait) await this.wait(s.wait);
      beats = false;
    }
    if (o.close) await this.iris(false);
    this.wall(false);
    this.board.toggle(false);
    stage.solo(false);
    ui.clear();
    ui.camera(false);
    voice.close();
    this.idle();
  }
  wait(s) {
    return new Promise((r) => window.setTimeout(r, s * 1000));
  }
  async performed(o, tape, reel) {
    const T = { ...tape, takes: tape.takes.filter((t) => !o.lines || o.lines.includes(t.n)) },
      performer = (this.performer = new TapePerformer(T, reel)),
      voice = (this.voice = new TapeVoice(T, this.sound, '../' + (o.tape || 'tape') + '/'));
    await this.prepare(voice, o.cut);
    voice.onTake = (t) => this.cue(performer, t);
    if (o.bare) performer.from(T.takes[0].start - (o.early || 2.6)); // in the middle of the show, not from the beginning
    this.sound.headphones = true;
    const Kind = o.seat ? Matinee : Show,
      show = (this.show = new Kind({
        stage: this.stage,
        props: this.props,
        performer,
        voice,
        ears: new TapeEars(voice),
        sound: this.sound,
        ui: this.ui,
        desk,
      }));
    show.headphones = true;
    show.applause = o.applause ?? show.applause;
    if (o.shortEnding) show.peek = async () => {};
    if (o.fullPaper) {
      const prior = tape.takes.filter((k) => k.n < T.takes[0].n && k.caught).length;
      const reset = show.reset.bind(show);
      show.reset = () => {
        reset();
        show.tomatoes = prior;
        this.ui.tomatoes(prior);
      };
    }
    this.ui.clear();
    this.ui.show(true);
    this.label(o.seat);
    if (!o.seat && !tape.pulse.length && reel) {
      show.heart = () => {
        this.ui.counter(tape.points, 'face points');
        return 0;
      };
    }
    this.ui.belongs(o.seat ? 'his' : 'your');
    if (o.board || o.before) {
      const line = show.line.bind(show);
      show.line = async (e, n) => {
        this.board.toggle(!!reel && !!o.board?.includes(n), false);
        if (o.before?.[n]) {
          await this.tell(...[o.before[n]].flat());
          await this.wait(0.15);
        }
        return line(e, n);
      };
    }
    if (o.board) {
      const finale = show.finale.bind(show);
      show.finale = () => {
        this.board.toggle(false); // the applause gets the whole picture
        return finale();
      };
    }
    if (o.seat && o.press)
      performer.on('caught', () => {
        if (show.accuse && o.press.includes(show.results.length)) this.wait(0.66).then(() => show.press());
      });
    if (o.said) {
      // the scene is over as soon as Mrs Pike has said it
      const pike = show.pike.bind(show);
      show.pike = async (...a) => {
        await pike(...a);
        await this.iris(false, o.said, 0.4);
        throw new Stopped();
      };
    }
    if (o.open) this.iris(true);
    const report = await show.run({ script: scriptOf(T), bare: o.bare }).catch((e) => {
      if (!(e instanceof Stopped)) throw e;
    });
    if (o.close) await this.iris(false, o.close === true ? undefined : o.close);
    this.board.toggle(false);
    const photo = o.bare ? null : await this.photo();
    this.show = null;
    this.idle();
    this.ui.show(false);
    this.ui.camera(false);
    this.voice.close();
    return photo && { report: o.fullPaper ? this.fullPaper(tape) : report, photo };
  }
  // The excerpts omit several turns. Print the whole performance's score.
  fullPaper(tape) {
    const results = tape.takes.map((k) => ({ ...k, endedAt: k.start + (k.slips?.[0] ?? k.seconds) }));
    let blinks = 0,
      last = -1;
    for (const [i, f] of tape.frames.entries()) {
      if (f[0] < tape.marks.show || f[5] < 1000 || f[6] < 1000) continue;
      if (i && tape.frames[i - 1][5] >= 1000 && tape.frames[i - 1][6] >= 1000) continue;
      if (f[0] - last > 0.15) {
        blinks++;
        last = f[0];
      }
    }
    const performer = {
      blinks,
      restPulse: tape.rest,
      pulses: tape.pulse,
      proof: {},
      meter: { limit: tape.limit },
      delay: tape.delay,
    };
    const r = Show.prototype.report.call(
      { results, performer, tomatoes: results.filter((l) => l.caught).length, lesson: tape.lesson },
      false,
    );
    if (tape.proof) r.proof = tape.proof;
    if (tape.when?.[0] > 1e12) r.recordedOn = tape.when[0];
    this.mark('score', { clean: r.clean, viv: r.viv, tomatoes: r.tomatoes });
    return r;
  }
  programme(tape, report) {
    const side = document.querySelector('#paper .side');
    side.classList.add('programme');
    const values = [
      [tape.points, 'points per frame'],
      [tape.frames.length.toLocaleString('en-US'), 'frames in the replay'],
      [report.clean + ' / ' + report.viv, 'lines with still lips'],
    ];
    side.append(
      el('p', { class: 'byline' }, 'MY LIVE PERFORMANCE'),
      el('h2', {}, 'My night on stage'),
      ...values.map(([n, s]) => el('div', { class: 'result' }, el('b', {}, String(n)), el('span', {}, s))),
      el('p', { class: 'route' }, 'Presage SmartSpectra SDK'),
      el('code', {}, 'metrics → face.landmarks'),
      el('p', { class: 'rule' }, 'A voice plus sustained lip movement costs one tomato.'),
    );
  }
  async roll(plan, tapes) {
    this.ctx = film.sound(plan.reduce((s, o) => s + (o.seconds || 140), 0) + 4);
    this.sound.open(this.ctx);
    await this.sound.preload(window.__sounds);
    this.ctx.zero();
    this.events = [];
    const caption = this.ui.caption.bind(this.ui);
    this.ui.caption = (speaker, text, ...extra) => {
      if (text) this.mark('caption', { speaker, text });
      else this.mark('clear');
      return caption(speaker, text, ...extra);
    };
    window.__filmState = { rolling: true };
    let last = null;
    for (const o of plan) {
      window.__filmState.scene = o.scene;
      this.mark('scene', { scene: o.scene, sub: o.sub });
      if (o.music !== undefined) this.sound.music(o.music, !!o.loop);
      if (o.scene === 'title') {
        this.title(o);
        if (o.open) this.iris(true);
        if (o.tell)
          this.wait(o.after ?? 0.9)
            .then(() => this.tell(o.tell))
            .then(() => {
              if (!o.gape) return;
              this.lob.jaw = 0;
              this.sound.fx('clack');
            });
        else if (o.gag !== false) this.attract();
        await this.wait(o.seconds || 8);
        if (o.close) await this.iris(false, o.close === true ? undefined : o.close, o.slow || 0.5);
        this.ui.clear();
      }
      if (o.scene === 'mirror') await this.mirror(o, tapes[o.tape || 'tape'], tapes.reel);
      if (o.scene === 'capture') await this.captured(o);
      if (o.scene === 'show' || o.scene === 'seat')
        last = (await this.performed({ ...o, seat: o.scene === 'seat' }, tapes[o.tape || 'tape'], tapes.reel)) || last;
      if (o.scene === 'paper' && last) {
        const paper = drawPaper({ ...last.report, credits: 0 }, last.photo);
        this.sound.fx('press');
        this.ui.paper(paper, [], '');
        if (o.programme) this.programme(tapes[o.tape || 'tape'], last.report);
        else document.querySelector('#paper .side')?.remove();
        if (o.open) this.iris(true);
        if (o.tell) this.wait(o.after ?? 0.9).then(() => this.tell(o.tell));
        await this.wait(o.seconds || 5);
        if (o.close) await this.iris(false);
      }
      if (o.scene === 'black') {
        this.ui.clear();
        await this.wait(o.seconds || 1);
      }
    }
    this.mark('end');
    window.__filmState = { done: true, seconds: this.ctx.currentTime };
  }
  async wav() {
    const b = await this.ctx.startRendering(),
      n = Math.ceil(window.__filmState.seconds * RATE),
      l = b.getChannelData(0),
      r = b.getChannelData(1),
      o = new DataView(new ArrayBuffer(44 + n * 4)),
      t = (p, s) => [...s].forEach((c, i) => o.setUint8(p + i, c.charCodeAt(0)));
    t(0, 'RIFF');
    o.setUint32(4, 36 + n * 4, true);
    t(8, 'WAVEfmt ');
    o.setUint32(16, 16, true);
    o.setUint16(20, 1, true);
    o.setUint16(22, 2, true);
    o.setUint32(24, RATE, true);
    o.setUint32(28, RATE * 4, true);
    o.setUint16(32, 4, true);
    o.setUint16(34, 16, true);
    t(36, 'data');
    o.setUint32(40, n * 4, true);
    let peak = 1;
    for (let i = 0; i < n; i++) peak = Math.max(peak, Math.abs(l[i] || 0), Math.abs(r[i] || 0));
    const gain = 30000 / peak;
    for (let i = 0; i < n; i++) {
      o.setInt16(44 + i * 4, (l[i] || 0) * gain, true);
      o.setInt16(46 + i * 4, (r[i] || 0) * gain, true);
    }
    await fetch('/__save/sound.wav', { method: 'POST', body: o.buffer });
    return n / RATE;
  }
}
document.head.append(
  el(
    'style',
    {},
    `
  #menu { display:none !important; }
  #capture {position:fixed;inset:0;display:grid;justify-items:center;align-content:start;z-index:7;background:radial-gradient(ellipse at 50% 23%,#6c1e20,#1b060a 80%);}
  .capture-heading {width:81vw;height:8vh;display:flex;align-items:center;justify-content:space-between;color:#ffdf9c;font-weight:700;font-size:1.55vw;}
  .capture-heading b {letter-spacing:.11em;font-size:1.3vw}
  .capture-heading b:before {content:'';display:inline-block;width:.84em;height:.84em;border-radius:50%;background:#fe574c;margin-right:.8em;}
  #capture img {height:77vh;width:auto;border:.24vw solid #e4b164;border-radius:.6vw;box-shadow:0 .6vw 3vw #100002}
  #ui:has(#capture) #caption {z-index:8;bottom:3.35vh;background:none;}
  #ui #privacy, #ui:has(#backstage.on) #privacy {font-size:1.08vw;font-weight:700;line-height:1.13;opacity:1;letter-spacing:.01em;bottom:1.2vh;max-width:16vw;color:#ffdf9c;}
  #privacy i {display:none}
  #caption {font-size:1.58vw;}
  #title .sub {font-size:1.43vw;}
  #pulse.counter span {font-size:1.05vw}
  #paper:has(.programme) .sheet {animation:none}
  #paper .programme {width:37vw;padding:2.5vw 2.7vw 2.8vw;border:.23vw solid #ffd67d;background:linear-gradient(135deg,#740d1e,#440511);border-radius:1.5vw;box-shadow:0 0 0 .35vw #370612,0 1vw 5vw #120004a0;gap:.85vw;transform:rotate(1deg)}
  #paper .programme .byline{font-size:1.2vw;font-weight:700;letter-spacing:.13em;color:#ffd47a}
  #paper .programme h2 {font:400 3vw/1 Caprasimo;color:var(--cream);margin:0 0 .65vw}
  #paper .result {display:flex;align-items:center;justify-content:space-between;border-top:1px solid #ffd67d77;padding-top:.65vw}
  #paper .result b {font-size:2.1vw;color:#ffe198}
  #paper .result span,#paper .programme .route {font-size:1.44vw}
  #paper .programme .route {border-top:1px solid #ffd67d77;padding-top:1vw;font-weight:700;color:#c8f0e0}
  #paper .programme code {font:1.29vw monospace;color:#c8f0e0;line-height:1}
  #paper .programme .rule {font-size:1.45vw;line-height:1.22;}
`,
  ),
);
const game = (window.game = new Cinema({ desk }));
window.__roll = async (plan) => {
  film.jump(60000);
  game.last = 60000;
  const tapes = {};
  for (const n of new Set(plan.map((o) => o.tape || 'tape')))
    tapes[n] = playable(await (await fetch(n + '/tape.json')).json());
  if (plan.some((o) => o.board || o.scene === 'mirror')) {
    const r = await fetch('tape/points.bin');
    tapes.reel = r.ok ? new Int16Array(await r.arrayBuffer()) : null;
  }
  game.roll(plan, tapes).catch((e) => {
    console.log('FAILED', e.stack || e);
    window.__filmState = { done: true, failed: String(e) };
  });
  return true;
};
game.load().then(
  () => {
    game.curtainUp();
    window.__loaded = true;
  },
  (e) => {
    console.log('FAILED', e.stack || e);
  },
);
