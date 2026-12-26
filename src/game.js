// Puts the evening together. The same game runs with a webcam, with a recording and with a scripted test player.
import { Stage } from './stage/stage.js';
import { Props } from './stage/props.js';
import { Performer } from './signals/performer.js';
import { Voice } from './voice/voice.js';
import { speaker, worn } from './voice/devices.js';
import { Ears } from './voice/ears.js';
import { Sound } from './sound/sound.js';
import { Show, Stopped } from './show/show.js';
import { DressingRoom } from './show/dressing.js';
import { drawPaper } from './show/paper.js';
import { UI, el } from './ui/ui.js';
import { advice, consent, lightCard, privacyNotes } from './ui/check.js';
import { Recorder } from './show/tape.js';
import { Screen } from './show/screen.js';
import { Backstage } from './ui/backstage.js';

// Reasons for an engine stop that a new start can cure: network, camera taken away, too few pictures, no answer.
const AGAIN = new Set([5, 7, 14, 'busy', 'silent']);
export class Game {
  constructor({ desk, makeBody, makeSource, whose }) {
    Object.assign(this, { desk, makeBody, makeSource, whose });
    this.canvas = document.getElementById('stage');
    this.scale = 1;
    this.slow = 0;
  }
  async load() {
    for (const [n, f, d] of [
      ['Caprasimo', 'caprasimo', {}],
      ['Caprasimo Letters', 'caprasimo', { weight: '400 700', unicodeRange: 'U+0-2F, U+3A-FFFF' }], // see style.css
      ['Instrument Sans', 'instrument', { weight: '400 700' }],
    ]) {
      const x = await new FontFace(n, `url(assets/fonts/${f}.woff2)`, d).load();
      document.fonts.add(x);
    }
    this.ui = new UI(document.getElementById('ui'), { whose: this.whose });
    this.board = new Backstage(document.getElementById('ui'));
    this.stage = new Stage(this.canvas);
    await this.stage.load('assets/');
    this.ui.cardUp = () => this.stage.card.up;
    this.props = new Props(this.stage);
    await this.props.warm();
    this.memory = (await this.desk.remember()) || {};
    this.sound = new Sound('assets/');
    this.ears = new Ears();
    this.stage.ease(this.stage.weak ? 1 : 0);
    this.fit();
    this.stage.solo(true);
    this.stage.look([-1.35, 6.9, 14.2], [-1.35, 6.35, 0]);
    this.stage.update(0.016, { open: 1 });
    this.stage.render();
    this.stage.solo(false);
    addEventListener('resize', () => this.fit());
    this.idle();
    this.last = performance.now();
    requestAnimationFrame((t) => this.frame(t));
    addEventListener('pointermove', (e) => {
      this.mouse = { x: (e.clientX / innerWidth) * 2 - 1, y: (e.clientY / innerHeight) * 2 - 1 };
    });
    addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        const back = document.querySelector('#light-back, #decline');
        if (back) back.click();
        else this.pause();
      }
      if ((e.key === 'b' || e.key === 'B') && this.show && this.performer?.points)
        this.board.toggle(!this.board.on, this.ui.board?.id === 'mirror' && innerWidth / innerHeight > 1.5);
    });
    this.ui.onMenu = () => this.pause();
    this.ui.onPrivacy = () => {
      if (this.show) this.pause();
      else if (this.busy) document.getElementById('light-back')?.click();
      else this.privacy();
    };
  }
  fit() {
    const r = Math.min(devicePixelRatio || 1, 1.5) * this.scale * this.stage.sharp;
    this.stage.size(innerWidth, innerHeight, r);
  }
  frame(now) {
    requestAnimationFrame((t) => this.frame(t));
    // if the whole computer was stuck, you have not left the stage
    const real = performance.now(),
      stuck = real - (this.awake || real);
    this.awake = real;
    if (stuck > 300) this.performer?.wait?.(stuck);
    const dt = Math.min(0.05, Math.max(0.001, (now - this.last) / 1000)) * (this.speed || 1);
    const raw = now - this.last;
    if (this.easy && raw < 28) return; // the engine needs the computer more than we do
    this.last = now;
    if (this.paused) return;
    this.count = (this.count || 0) + 1;
    (this.gaps ||= []).push(raw);
    if (this.gaps.length > 7200) this.gaps.splice(0, 3600);
    // if this computer cannot keep up, give up detail before smoothness
    this.slow += ((raw > (this.easy ? 45 : 24) ? 1 : 0) - this.slow) * 0.02;
    if (this.slow > 0.45 && (this.stage.level || 0) < 4 && this.count > 120 && !document.hidden) {
      this.stage.ease((this.stage.level || 0) + 1);
      this.slow = 0;
      this.count = 0;
      this.fit();
    }
    if (this.show) this.show.update(dt);
    else this.lobby(dt);
    this.advise(dt);
    if (this.show && this.board.on) this.board.draw(this.performer, this.voice, this.show.reading);
    this.board.move(dt, this.stage, this.ui.board?.id === 'mirror');
    this.stage.render();
  }
  // In the dressing room, for a few seconds, and whenever the engine has lost you, its advice is on the screen. Not
  // while you perform. The engine changes its mind many times a second, so an advice has to win the last second.
  advise(dt) {
    const p = this.show && this.performer,
      board = this.ui.board?.id,
      a = p?.advice || (p?.face && p.lost ? 'Come back into the picture.' : p?.seat || ''),
      votes = (this.votes ||= {});
    votes[a] ||= 0;
    for (const k in votes) votes[k] += ((k === a) - votes[k]) * Math.min(1, dt / 0.8);
    const won = Object.keys(votes).find((k) => votes[k] > 0.55) ?? this.advice?.text ?? '';
    if (won !== this.advice?.text) this.advice = { text: won, for: 0 };
    this.advice.for += dt;
    const on = board === 'mirror' ? p?.lost || this.advice.for < 7 : !this.ui.board && p?.lost,
      text = on ? won : '';
    if (text === this.advised) return;
    this.advised = text;
    this.ui.hint(text);
  }
  // The engine says it gets too few pictures. Then the theatre draws 30 instead of 60 a second until that is over. If it
  // happens again, it stays that way for the evening.
  relieve(low) {
    clearTimeout(this.relief);
    if (low) {
      if (!this.easy) this.eased = (this.eased || 0) + 1;
      this.easy = true;
      this.screen?.stop();
      this.desk.note({ easy: this.eased });
    } else if (this.easy && this.eased < 2)
      this.relief = setTimeout(async () => {
        if ((await this.busyness()) < 0.5) this.easy = false;
        else this.relieve(false);
      }, 12000);
  }
  // How much of the computer is in use, 0 to 1. A browser does not tell.
  async busyness() {
    return (await this.desk.load?.()) || 0;
  }
  // Before the show the cast waits, and Mrs Pike follows the mouse.
  idle() {
    if (this.lob) this.lob.gone = true;
    this.show = null;
    this.lob = { t: 0, wait: [], alive: 1, glasses: 1, jaw: 0, mood: 0, laugh: 0, scare: 0, up: 0 };
    this.stage.solo(false);
    this.stage.away = false;
    this.stage.card.hide();
  }
  lobby(dt) {
    const L = this.lob,
      t = (L.t += dt),
      m = this.mouse || { x: 0, y: 0 };
    for (const w of L.wait.filter((x) => x.at <= t)) w.go();
    L.wait = L.wait.filter((x) => x.at > t);
    const mouthOf = (e) => {
      if (!e) return 0;
      e.t += dt;
      return e.t > e.length ? 0 : e.open[Math.floor(e.t / e.step)] || 0;
    };
    const talk = L.alive ? mouthOf(L.viv) : 0,
      old = mouthOf(L.pike),
      k = L.front ?? 1;
    L.laugh *= Math.exp(-dt * 0.9);
    L.scare *= Math.exp(-dt * 1.4);
    const x = innerHeight <= 480 ? -3 : -1.75; // on a phone the sign takes up more of the picture
    this.stage.look([x, 5.6, 26.4], [x, 5.05, 0]);
    this.stage.update(dt, {
      open: 1,
      mood: L.mood,
      laugh: L.laugh,
      scare: L.scare,
      you: {
        yaw: 0.1 * Math.sin(t * 0.5) * k + m.x * 0.2 * k - 0.06 * (1 - k),
        pitch: 0.04 * Math.sin(t * 0.8) * k + m.y * 0.1 * k,
        lid: Math.sin(t * 1.37) > 0.985 && k ? 1 : 0.02,
        browL: 0.2 + (1 - k) * 0.6,
        browR: 0.2 + (1 - k) * 0.6,
        jaw: L.jaw,
        gaze: { x: k ? m.x * 0.7 + 0.1 : 0.9, y: -m.y * 0.4 * k },
        worry: 1 - k,
        chest: Math.sin(t * 1.5),
      },
      viv: {
        alive: L.alive,
        mouth: talk,
        energy: talk,
        lid: Math.sin(t * 1.11 + 2) > 0.985 ? 1 : 0.18,
        look: { x: -0.1 + 0.2 * Math.sin(t * 0.6), y: 0 },
        beat: Math.exp(-6 * ((t * 1.2) % 1)) * L.alive,
        perk: talk * 0.3,
      },
      pike: {
        glasses: L.glasses,
        mouth: old,
        blink: Math.sin(t * 1.93) > 0.988 ? 1 : 0.1,
        look: { x: m.x * 0.9 - 0.1, y: -m.y * 0.6 },
        yaw: m.x * 0.12,
        brow: L.up,
      },
    });
    this.props.update(dt);
  }
  // The whole game in six seconds: she talks, his lips slip, she drops, and somebody saw it.
  async attract() {
    const L = this.lob,
      wait = (s) => new Promise((go) => L.wait.push({ at: L.t + s, go })),
      s = this.sound;
    try {
      if (this.mute) {
        s.mute = true;
        this.ctx ||= new AudioContext({ sampleRate: 48000, latencyHint: 'interactive' });
        if (!s.ctx) s.open(this.ctx);
      } else await this.audio();
    } catch {
      return;
    }
    await wait(1.2);
    if (L.gone) return;
    const v = await s.say('viv', 'hello');
    if (!v || L.gone) return;
    L.viv = { t: 0, ...v };
    if (this.mute) this.ui.caption('Viv', 'Hello! I do all the talking. Chip never moves his lips.');
    L.front = 0;
    await wait(v.length - 0.36);
    if (L.gone) return v.stop();
    L.jaw = 1;
    await wait(0.16);
    v.stop(0.03);
    L.alive = 0;
    L.mood = 1;
    L.scare = 1;
    this.ui.caption();
    s.fx('thud');
    s.crowd('gasp', 0.8);
    await wait(0.75);
    L.jaw = 0;
    L.glasses = 0;
    s.fx('clink');
    await wait(0.75);
    if (L.gone) return;
    L.up = 1;
    const p = await s.say('pike', 'I saw that.');
    if (p) L.pike = { t: 0, ...p };
    this.ui.caption('Mrs Pike', 'I saw that.');
    await wait(1.35);
    this.ui.caption();
    if (L.gone) return;
    L.laugh = 1;
    s.crowd('laugh', 0.7);
    await wait(1.0);
    L.mood = 0;
    L.up = 0;
    L.glasses = 1;
    L.front = 1;
    await wait(0.7);
    L.alive = 1;
    if (!L.gone) s.fx('wake', { gain: 0.5 });
  }
  curtainUp() {
    const l = document.getElementById('loading');
    if (l) {
      l.classList.add('gone');
      setTimeout(() => l.remove(), 800);
    }
  }
  title() {
    this.paper = null;
    this.curtainUp();
    this.idle();
    this.ui.show(false);
    const best = this.memory.best;
    this.ui.title({
      best: best && `Best so far: ${best.text}`,
      onPlay: () => this.play({}),
      encore: !!this.memory.finished,
      onEncore: () => this.play({ encore: true }),
      onOptions: () => this.settings(),
    });
    if (!this.greeted) {
      this.greeted = true;
      this.attract();
      setTimeout(() => this.ears.open(), 2500);
    }
  }
  async audio() {
    if (!this.ctx) {
      this.ctx = new AudioContext({ sampleRate: 48000, latencyHint: 'interactive' });
      this.sound.open(this.ctx);
    }
    if (this.ctx.state !== 'running') await this.ctx.resume();
    return this.ctx;
  }
  // The name of the loudspeaker tells, unless the player has said otherwise about this very one.
  async headphones() {
    this.speaker = speaker((await navigator.mediaDevices?.enumerateDevices().catch(() => null)) || []);
    const said = this.memory.headphones;
    return said?.speaker === this.speaker ? said.worn : worn(this.speaker);
  }
  tick(text, on, set) {
    const checked = !!on,
      onchange = (e) => {
        set(e.target.checked);
        this.desk.store(this.memory);
      };
    return el('p', {}, el('label', {}, el('input', { type: 'checkbox', checked, onchange }), ' ', text));
  }
  wearing(on, then) {
    return this.tick('I am wearing headphones. Viv then speaks while you do.', on, (worn) => {
      this.memory.headphones = { speaker: this.speaker, worn };
      then?.(worn);
    });
  }
  async settings() {
    const { memory } = this,
      worn = await this.headphones();
    this.ui.card(
      'Settings',
      [
        this.wearing(worn),
        this.tick('Remember my lip limits for next time', memory.keepLimits, (on) => {
          memory.keepLimits = on;
          if (!on) {
            delete memory.limit;
            delete memory.ratio;
          }
        }),
        el('p', {}, 'Press B during a show to see what the webcam measures.'),
        el('p', {}, `This game has used about ${this.memory.credits || 0} Presage credits on this computer.`),
      ],
      [
        { text: 'Done', on: () => this.title() },
        { text: 'Change the key', quiet: true, on: () => this.askKey('', () => this.title()) },
        {
          text: 'Wipe saved settings',
          quiet: true,
          on: async () => {
            await this.desk.wipe();
            this.memory = {};
            this.ui.card(
              'Gone',
              el(
                'p',
                {},
                'Saved key, settings, limits and scores cleared. Delete exports and recording folders separately. Presage records are separate too.',
              ),
              [{ text: 'Back', on: () => this.title() }],
            );
          },
        },
      ],
    );
  }
  privacy() {
    if (this.show || this.busy) return;
    this.ui.card('What happens to your face', privacyNotes(this), [{ text: 'Good', on: () => this.title() }], 'notice');
  }
  askKey(error, then) {
    const i = el('input', {
      type: 'password',
      placeholder: 'Paste your key here',
      autocomplete: 'off',
      spellcheck: 'false',
      'aria-label': 'Presage key',
    });
    this.ui.card(
      'The theatre needs your free key',
      [
        el(
          'p',
          {},
          'Viv needs your own SmartSpectra key. The game saves it with system encryption when available. You can remove it in Settings. Your camera and microphone are still off.',
        ),
        i,
        el('p', { class: 'err', role: 'alert' }, error || ''),
      ],
      [
        {
          text: 'Save the key',
          on: async () => {
            if (await this.desk.saveKey(i.value)) then();
            else this.askKey('That does not look like a key.', then);
          },
        },
        { text: 'Get a free key', quiet: true, on: () => this.desk.openKeys() },
        { text: 'Back', quiet: true, on: () => this.title() },
      ],
    );
  }
  // ---- one evening: camera, dressing room, show, newspaper ----
  async play({ encore = false, part, agreed = false } = {}) {
    if (this.busy) return;
    this.busy = true;
    const { desk, ui, stage, sound } = this;
    let key = await desk.key();
    if (!key) {
      this.busy = false;
      this.askKey('', () => this.play({ encore }));
      return;
    }
    if (!this.scripted && !agreed) {
      this.busy = false;
      return consent(this, () => this.play({ encore, part, agreed: true }));
    }
    this.paper = null;
    const ctx = await this.audio();
    await this.screen?.stop();
    if (this.keepTape && (await desk.keepStart?.()) === false) {
      this.busy = false;
      return ui.card(
        'No room in the projection booth',
        el(
          'p',
          {},
          'The recording folder could not be created. Check the free space and write permissions, then try again.',
        ),
        [{ text: 'Back', on: () => this.title() }],
      );
    }
    this.screen = this.keepScreen
      ? await Screen.film({ sound, more: this.keepScreen }).catch((e) => desk.note({ screen: String(e) }))
      : null;
    this.ears.open();
    const body = (this.body = this.makeBody(desk)),
      performer = (this.performer = new Performer(body)),
      voice = (this.voice = new Voice());
    let problem = null;
    body.recording = !!this.keepTape;
    performer.quiet = () => voice.silent && !this.show?.saying;
    const show = new Show({ stage, props: this.props, performer, voice, ears: this.ears, sound, ui, desk });
    show.rehearsal = !!this.rehearsal;
    show.thrifty = () => this.easy;
    this.eased = 0;
    body.on('hint', (text, name) => {
      this.relieve(name === 'FrameRateTooLow');
      const w = !this.show && document.getElementById('wait');
      if (w) w.textContent = text || 'Waking the engine. This takes about ten seconds.';
    });
    body.on('camera', (on) => {
      if (on && this.body !== body) return;
      ui.camera(
        on,
        on
          ? this.keepTape
            ? 'Camera and mic on\nRecording locally'
            : 'Camera and mic on\nNo picture saved'
          : this.voice?.stream?.active
            ? 'Camera off. Mic on.'
            : 'Camera off',
      );
    });
    body.on('problem', (text, why) => {
      if (this.show === show && AGAIN.has(why) && body.again) {
        if (why === 'busy' || why === 14) {
          this.relieve(true);
          this.eased = 2; // and it stays like that
        }
        return this.interval(text + ' The microphone stays on. You can repeat the last line.', (say) =>
          body.again(key, {
            ask: (state) => {
              say.textContent = advice(state);
            },
          }),
        );
      }
      problem = text;
      show.stop();
    });
    try {
      let cancelled = false;
      const back = Promise.withResolvers();
      const light = lightCard(ui, () => {
        if (cancelled) return;
        cancelled = true;
        back.resolve(false);
        voice.close();
        body.close?.();
        light.wait('Closing the camera and microphone.');
      });
      try {
        await voice.open({ ctx, source: await this.makeSource?.(ctx, voice) });
        if (cancelled) throw new Stopped();
        voice.out.connect(sound.bus.voice);
        voice.speakers = () => (sound.headphones ? 0 : sound.loudness);
        if (voice.stream?.active) ui.camera(false, 'Camera off. Mic on.');
      } catch (e) {
        if (cancelled) throw new Stopped();
        desk.note({ mic: String(e.message || e) });
        throw Object.assign(new Error('mic'), { text: 'The microphone did not start. Viv needs your voice.' });
      }
      const hear = (worn) => (show.headphones = sound.headphones = worn);
      light.tip.append(this.wearing(hear(await this.headphones()), hear));
      if (cancelled) throw new Stopped();
      const cam = await body.open(light.checking);
      if (cancelled || cam.problem === 'closed') throw new Stopped();
      if (cam.problem === 'blocked') {
        const windows = /Windows/.test(navigator.userAgent);
        this.busy = false;
        await this.leave();
        ui.card(
          windows ? 'Windows is blocking the camera' : 'The camera is blocked',
          el(
            'p',
            {},
            windows
              ? 'Turn on "Camera access" and "Let desktop apps access your camera", then come back.'
              : 'Allow the camera for this app in the privacy settings, then come back.',
          ),
          [
            { text: 'Open the settings', on: () => desk.cameraSettings() },
            { text: 'Try again', quiet: true, on: () => this.play({ encore }) },
            { text: 'Back', quiet: true, on: () => this.title() },
          ],
        );
        return;
      }
      if (cam.problem)
        throw Object.assign(new Error('camera'), { text: 'The camera did not start. Another app may be using it.' });
      light.ready();
      if ((await this.busyness()) > 0.55) this.relieve(true); // busy before we even start
      // Back still works while native startup or the first face is pending.
      // Subscribe before start so a fast first packet cannot be missed.
      const face = Promise.withResolvers();
      const offFrame = performer.on('frame', () => face.resolve(true));
      const offProblem = body.on('problem', () => face.resolve(false));
      let seen, timer;
      try {
        const ready = await Promise.race([body.start(key), back.promise]);
        if (cancelled) throw new Stopped();
        if (!ready) throw Object.assign(new Error('engine'), { text: problem || 'The engine did not start.' });
        timer = setTimeout(() => face.resolve(false), 25000);
        seen = await Promise.race([face.promise, back.promise]);
        if (cancelled) throw new Stopped();
      } finally {
        clearTimeout(timer);
        offFrame();
        offProblem();
      }
      if (problem) throw Object.assign(new Error('engine'), { text: problem });
      if (!seen)
        throw Object.assign(new Error('face'), {
          text: 'The camera could not find your face. Sit in the middle, with light in front of you.',
        });
      this.show = show;
      if (this.keepTape) {
        show.recorder = new Recorder({ show, performer, voice, save: this.keepTape });
        if (this.screen) show.recorder.keep('screen', +(this.screen.seconds - show.t).toFixed(2)); // film time minus show time
      }
      const room = new DressingRoom({ show, performer, voice, ui, sound, desk, board: this.board });
      const set = await room.run({ saved: this.memory, skip: this.memory.keepLimits });
      if (this.memory.keepLimits) Object.assign(this.memory, { limit: set.limit, ratio: set.ratio });
      else {
        delete this.memory.limit;
        delete this.memory.ratio;
      }
      document.body.classList.remove('lamp');
      ui.show(true);
      show.recorder?.mark('show');
      const report = await show.run({ encore, ...part });
      this.saveTape(show);
      report.credits = body.credits;
      const photo = await this.photo();
      await this.leave();
      if (this.keepTape) report.saveError = (await desk.keepFlush?.()) === false;
      this.remember(report);
      this.after(report, photo, encore);
      return report;
    } catch (e) {
      this.saveTape(show);
      await this.leave();
      if (e instanceof Stopped && !problem) {
        this.title();
        return null;
      }
      const text = problem || e.text || 'Something went wrong backstage.';
      if (!e.text && !problem) desk.note({ crash: String(e.stack || e).slice(0, 500) });
      ui.card('The show has to stop', el('p', {}, text), [
        { text: 'Try again', on: () => this.play({ encore }) },
        { text: 'Back', quiet: true, on: () => this.title() },
      ]);
      return null;
    } finally {
      this.busy = false;
      document.body.classList.remove('lamp');
      const film = this.screen;
      if (film) setTimeout(() => film.stop(), 12000); // the newspaper as well
    }
  }
  // With --keep: the numbers of the evening, also of one that ended early.
  saveTape(show) {
    const { recorder } = show;
    show.recorder = null;
    if (recorder) this.keepTape('tape.json', new TextEncoder().encode(JSON.stringify(recorder.done())));
  }
  async leave() {
    this.board.toggle(false);
    const b = this.body;
    this.body = null;
    this.show = null;
    this.idle();
    this.ui.show(false);
    this.ui.camera(false);
    this.voice?.close();
    if (!this.scripted) this.performer = this.voice = null;
    this.sound.stopRoll?.();
    clearTimeout(this.relief);
    this.easy = false;
    if (b) {
      await (b.close || b.stop).call(b);
      this.memory.credits = (this.memory.credits || 0) + (b.credits || 0);
      await this.desk.store(this.memory);
    }
  }
  // The front page picture: the two of them on an empty stage, tomatoes and all.
  async photo() {
    const st = this.stage,
      p = this.props,
      over = this.show?.tomatoes >= 3 && !this.show.keepGoing;
    st.away = false;
    st.card.hide();
    for (const h of st.heads) h.visible = false;
    st.look([0.2, 6.0, 17.6], [0.35, 5.45, 0]);
    const s = {
      open: 1,
      you: { yaw: 0.06, lid: 0.1, browL: 0.6, browR: 0.2, jaw: over ? 0.7 : 0, gaze: { x: 0.2, y: 0.1 } },
      viv: { alive: over ? 0 : 1, mouth: 0.7, lid: 0.18, look: { x: 0, y: 0 } },
      pike: {},
    };
    for (let i = 0; i < 30; i++) {
      st.card.update(1 / 20, i / 20);
      st.update(1 / 20, s);
    }
    for (const f of p.floor || []) f.visible = false;
    st.render();
    const b = await createImageBitmap(st.renderer.domElement);
    for (const f of p.floor || []) f.visible = true;
    for (const h of st.heads) h.visible = true;
    return b;
  }
  remember(r) {
    const m = this.memory,
      value = r.encore ? r.clean : r.clean * 10 + (r.finished ? 5 : 0) - r.tomatoes;
    if (r.finished) m.finished = true;
    if (!m.best || (r.encore ? r.clean > (m.encore || 0) : value > (m.best.value ?? -1))) {
      if (r.encore) m.encore = r.clean;
      m.best = {
        value: r.encore ? (m.best?.value ?? -1) : value,
        text: r.encore ? `${r.clean} encore lines in a row` : `${r.clean} of ${r.viv} lines with still lips`,
      };
    }
    this.desk.store(m);
  }
  after(report, photo, encore) {
    const paper = (this.paper = drawPaper(report, photo));
    this.sound.fx('press');
    this.ui.paper(
      paper,
      [
        { text: 'Once more', on: () => this.play({ encore }) },
        ...(report.finished && !encore ? [{ text: 'Encore', quiet: true, on: () => this.play({ encore: true }) }] : []),
        {
          text: 'Save the front page',
          quiet: true,
          on: () =>
            paper.toBlob(async (b) => this.desk.saveFile('the-evening-lip.png', new Uint8Array(await b.arrayBuffer()))),
        },
        { text: 'Go home', quiet: true, on: () => this.title() },
      ],
      report.saveError
        ? 'The camera is off. Part of this recording could not be saved. Check the disk space.'
        : `This show used about ${report.credits || 0} Presage credits. The camera is off.`,
    );
  }
  pause() {
    this.interval(
      'The camera and mic stay on and your session still uses credits. Leave the stage to switch them off.',
    );
  }
  // Everything waits. `repair` starts the engine again when it had to stop, then the line is said once more.
  interval(text, repair) {
    const open = document.getElementById('interval');
    if (!this.show || (this.paused && !repair)) return;
    open?.remove();
    this.paused = true;
    this.ctx?.suspend();
    const go = () => {
        back.remove();
        this.paused = false;
        this.last = performance.now();
        this.ctx?.resume();
      },
      say = el('p', {}, text),
      on = el(
        'button',
        {
          class: 'btn small',
          onclick: async () => {
            if (!repair) return go();
            on.disabled = true;
            say.textContent = 'Waking the engine again. This takes about ten seconds.';
            this.show.broken = true;
            const p = this.performer,
              was = p.faceAt,
              since = performance.now();
            let ok = await repair(say).catch(() => false);
            while (ok && p.faceAt === was && performance.now() - since < 25000) {
              await new Promise((r) => setTimeout(r, 200));
              if (p.advice) say.textContent = p.advice;
            }
            ok &&= p.faceAt !== was;
            if (!back.isConnected) return; // it failed at once and there is a new card already
            if (ok) return go();
            on.disabled = false;
            say.textContent = 'The engine did not start. Try again, or leave the stage.';
          },
        },
        repair ? 'Go on' : 'Carry on',
      ),
      back = el(
        'section',
        { class: 'card board', id: 'interval' },
        el('h2', {}, repair ? 'A short break' : 'Interval'),
        say,
        el(
          'div',
          { class: 'row' },
          on,
          el(
            'button',
            {
              class: 'btn small quiet',
              onclick: () => {
                go();
                this.show?.stop();
              },
            },
            'Leave the stage',
          ),
        ),
      );
    document.getElementById('ui').append(back);
    on.focus();
  }
}
