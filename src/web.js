// The browser version. Nobody needs a webcam here: the show was recorded with one, as numbers and voice,
// and the visitor sits in Mrs Pike's seat.
import { Game } from './game.js';
import { Stopped } from './show/show.js';
import { Matinee } from './show/matinee.js';
import { TapeEars, TapePerformer, TapeVoice, playable, scriptOf } from './show/tape.js';
import { drawPaper } from './show/paper.js';
import { el } from './ui/ui.js';
import { early } from './stage/figures.js';

const HOME = document.querySelector('meta[name=project]')?.content || '#',
  DEMO = document.querySelector('meta[name=demo]')?.content,
  KEY = 'dont-read-my-lips',
  touch = matchMedia('(hover: none)').matches;
const desk = {
  remember: async () => {
    try {
      return JSON.parse(localStorage.getItem(KEY)) || {};
    } catch {
      return {};
    }
  },
  store: async (o) => {
    try {
      localStorage.setItem(KEY, JSON.stringify(o));
    } catch {
      /* private window */
    }
    return true;
  },
  note() {},
  saveFile: async (name, bytes) => {
    const u = URL.createObjectURL(new Blob([bytes], { type: 'image/png' }));
    el('a', { href: u, download: name }).click();
    setTimeout(() => URL.revokeObjectURL(u), 5000);
  },
};
class Theatre extends Game {
  constructor() {
    super({ desk, whose: 'his' });
    this.mute = true;
    const portrait = matchMedia('(orientation: portrait) and (max-width: 700px)');
    this.adjustForPhone = () => {
      const ui = document.getElementById('ui');
      if (!ui) return;
      ui.inert = portrait.matches;
      if (portrait.matches && this.show && !this.paused) this.pause();
      if (!portrait.matches && this.paused) document.querySelector('#interval button')?.focus();
    };
    portrait.addEventListener('change', this.adjustForPhone);
    this.adjustForPhone();
    document.addEventListener('visibilitychange', () => {
      if (!this.ctx || this.paused || this.mute) return;
      if (document.hidden && this.show) return this.pause();
      if (document.hidden) this.ctx.suspend();
      else {
        this.last = performance.now();
        this.ctx.resume();
      }
    });
    addEventListener('keydown', (e) => {
      if (e.target?.closest?.('a,button:not(#saw):not(#ask),input,select,textarea')) return;
      if (
        (e.code === 'Space' || e.code === 'Enter') &&
        this.show &&
        !this.paused &&
        !e.repeat &&
        !e.altKey &&
        !e.ctrlKey &&
        !e.metaKey
      ) {
        e.preventDefault();
        this.show.press();
      }
    });
  }
  async load() {
    this.tape = playable(await (await early('tape/tape.json')).json());
    await super.load();
    this.ui.onSaw = () => !this.paused && this.show?.press();
    this.ui.camera(false, 'Replay only\nCamera and mic off');
  }
  title() {
    this.done = this.paper = null;
    this.curtainUp();
    this.idle();
    this.ui.show(false);
    const best = this.memory.seat;
    this.ui.title({
      sub: 'Chip makes Viv talk. If his own lips move, catch him in the act. You have the opera glasses.',
      best: best && !/^0 /.test(best) && `Your best evening: ${best}`,
      buttons: [
        { text: 'Take your seat', on: () => this.invite(), id: 'play' },
        ...(DEMO ? [{ text: 'Watch the film', href: DEMO, quiet: true }] : []),
        { text: 'Webcam game & code', href: HOME, quiet: true },
      ],
    });
    if (!this.greeted) {
      this.greeted = true;
      this.attract();
    }
  }
  invite() {
    this.ui.card(
      'Row one, Mrs Pike',
      [
        el('p', {}, this.tape.label || 'This is a recorded show.'),
        el(
          'p',
          {},
          'When the glasses appear, watch the wooden mouth. ',
          el(
            'b',
            {},
            touch ? 'Tap “I saw that!” the moment it opens.' : 'Press SPACE or click “I saw that!” when it opens.',
          ),
          ' A false alarm fogs the lenses.',
        ),
      ],
      [
        { text: 'Open the curtain', on: () => this.watch(), id: 'open' },
        { text: 'Back', quiet: true, on: () => this.title() },
      ],
    );
  }
  async watch() {
    if (this.busy) return;
    this.busy = true;
    this.done = this.paper = null;
    const { ui, sound, stage, tape } = this;
    try {
      ui.card('One moment', el('p', {}, 'The house is finding its seats.'), []);
      this.mute = sound.mute = false;
      await this.audio();
      sound.headphones = true;
      const performer = new TapePerformer(tape),
        voice = (this.voice = new TapeVoice(tape, sound, '../tape/'));
      voice.onTake = (t) => t && performer.cue(t.start);
      if (!(await voice.ready())) throw new Error('The recording did not load.');
      ui.clear();
      const show = (this.show = new Matinee({
        stage,
        props: this.props,
        performer,
        voice,
        ears: new TapeEars(voice),
        sound,
        ui,
        desk,
      }));
      ui.show(true);
      this.adjustForPhone();
      const report = await show.run({ script: scriptOf(tape) }),
        photo = await this.photo();
      await this.leave();
      this.after(report, photo);
      const s = report.seat,
        value = s.seen * 10 - s.wrong * 3;
      if (value > (this.memory.seatValue ?? -99)) {
        this.memory.seatValue = value;
        this.memory.seat = `${s.seen} of ${s.slips} slips caught`;
        await desk.store(this.memory);
      }
      this.done = report;
    } catch (e) {
      await this.leave();
      if (e instanceof Stopped) this.title();
      else
        ui.card('The show has to stop', el('p', {}, String(e.message || e)), [
          { text: 'Try again', on: () => this.watch() },
          { text: 'Back', quiet: true, on: () => this.title() },
        ]);
    } finally {
      this.busy = false;
    }
  }
  async leave() {
    this.show = null;
    this.idle();
    this.ui.ask(null);
    this.ui.face(null);
    this.ui.caption();
    this.ui.lens(false);
    this.ui.strip(null);
    this.ui.show(false);
    this.voice?.close();
    this.voice = null;
    this.sound.stopRoll?.();
  }
  pause() {
    this.interval(
      'The replay is paused. Your camera and microphone are off. Watch Chip through the glasses and catch him moving his lips.',
    );
  }
  after(report, photo) {
    const paper = (this.paper = drawPaper(report, photo));
    this.sound.fx('press');
    this.ui.paper(
      paper,
      [
        { text: 'Watch again', on: () => this.watch() },
        { text: 'Webcam game & code', href: HOME, quiet: true },
        {
          text: 'Save the front page',
          quiet: true,
          on: () =>
            paper.toBlob(async (b) => desk.saveFile('the-evening-lip.png', new Uint8Array(await b.arrayBuffer()))),
        },
        { text: 'Go home', quiet: true, on: () => this.title() },
      ],
      'On stage it is much harder. You need a webcam and a free Presage key.',
    );
  }
  privacy() {
    if (this.show) return;
    this.ui.card(
      'What you are watching',
      [
        el('p', {}, this.tape.label || 'You are watching a replay.'),
        el(
          'p',
          {},
          'The browser game never asks for your camera, microphone or key. Your best score stays in this browser until you clear it. The host receives ordinary web requests. There are no game analytics.',
        ),
      ],
      [
        { text: 'Back', on: () => this.title() },
        {
          text: 'Clear my score',
          quiet: true,
          on: async () => {
            this.memory = {};
            await desk.store({});
            this.title();
          },
        },
      ],
    );
  }
}
const game = (window.game = new Theatre());
game
  .load()
  .then(() => game.title())
  .catch((e) => {
    console.log('FAILED', e.stack || e);
    window.noStage();
  });
