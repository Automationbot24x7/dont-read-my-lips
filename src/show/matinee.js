// The recorded show for people without a webcam: somebody else is on stage, and you are Mrs Pike.
// You look through her opera glasses and press the moment his lips move. The webcam's own readings,
// taken when the show was recorded, decide who was right.
import { NEAR, Show } from './show.js';

const EARLY = 0.4,
  LATE = 1.7; // seconds: how long before and after the webcam's verdict a press still counts

export class Matinee extends Show {
  constructor(o) {
    super(o);
    this.headphones = true;
    this.rehearsal = true;
    this.seen = 0;
    this.missed = 0;
    this.wrong = 0;
    this.quick = null;
    this.slipAt = [];
    this.press_ = null;
    this.performer.on('caught', () => {
      if (this.accuse) this.slipAt.push(this.t);
    });
  }
  // No pulse on the recording? Use that space for the player's score.
  heart(dt) {
    if (this.performer.tape.pulse.length) return super.heart(dt);
    this.ui.counter(this.seen, this.seen === 1 ? 'slip caught' : 'slips caught');
    return 0;
  }
  // Chip gives himself away as the reading crosses his limit.
  tell() {
    const p = this.performer;
    return this.accuse ? Math.min(0.9, Math.max(0, (p.move / p.meter.limit - 0.9) * 0.9)) : 0;
  }
  // Lips that slip on the very last word: the line stays up for a moment, so that there is time to press.
  spoken() {
    return super.spoken() && !(this.t - this.slipAt.at(-1) < LATE - 0.2);
  }
  // Somebody pressed the button.
  press() {
    if (this.dropping) return this.dropping();
    if (!this.accuse || this.press_ || this.t < (this.fog || 0)) return;
    this.press_ = this.t;
    this.ui.pressed();
    this.sound?.fx('card', { gain: 0.6 });
  }
  // Mrs Pike's teeth are your teeth. If you are shy, they come out by themselves.
  async drop() {
    let go = false;
    this.dropping = () => {
      go = true;
    };
    this.ui.ask('Drop your teeth', this.dropping);
    try {
      await this.until(() => go, 5);
    } finally {
      this.dropping = null;
      this.ui.ask(null);
    }
  }
  update(dt) {
    super.update(dt);
    const p = this.press_;
    if (p == null) return;
    const hit = this.slipAt.find((s) => p - s < LATE && s - p < EARLY);
    if (hit != null) {
      this.press_ = null;
      this.quick = Math.min(this.quick ?? 9, Math.max(0.1, p - hit + 0.16));
      this.accuse?.();
    } else if (this.t - p > EARLY || !this.accuse) {
      this.press_ = null;
      if (this.accuse) this.shush();
    }
  }
  // Nothing moved. The house does not like being disturbed, and warm breath is bad for glasses.
  shush() {
    this.wrong++;
    this.fog = this.t + 1.5;
    this.ui.fog();
    this.sound?.fx('shush');
    this.ui.caption('The house', 'Shhh! Nothing moved.');
    this.sleep(1.4).then(
      () => this.ui.caption(),
      () => {},
    );
  }
  async line(entry, n) {
    this.slipAt = [];
    this.press_ = null;
    const viv = entry.who === 'viv';
    let gone = false;
    this.ui.strip(null);
    if (viv)
      (async () => {
        await this.sleep(entry.final ? 2.5 : 0.35);
        if (gone) return;
        this.go('lens', 0.35);
        this.ui.lens(true, entry.text);
        await this.sleep(0.5);
        if (!gone) this.go('lensNear', 7); // you lean in without noticing
      })().catch(() => {});
    else if (this.shotName !== 'mid') this.go('mid', 0.6);
    try {
      return await super.line(entry, n);
    } finally {
      gone = true;
      this.ui.lens(false);
    }
  }
  down() {
    this.ui.lens(false);
    if (this.shotName.startsWith('lens')) this.go('mid', 0.4);
  }
  async caught(res) {
    this.seen++;
    this.down();
    if (this.props.splats.length > 2) this.props.clean();
    await super.caught(res);
  }
  async clean(res, clip, entry) {
    const { voice, view: v } = this;
    voice.setLive(false);
    this.down();
    res.missed = res.slips.length > 0;
    if (res.missed) this.missed++;
    const h = await this.crowdHeard(res, this.heardAs(clip, res.text));
    v.viv.happy = 1;
    await this.verdict(
      res,
      h,
      res.missed ? 'His lips moved. You missed it.' : res.strain > NEAR ? 'That was close' : null,
    );
    if (entry.final) await this.sleep(0.9);
    else v.viv.happy = 0;
    this.stage.card.hide();
  }
  // The house forgives him everything, tomatoes only decorate.
  async run(o) {
    const card = this.stage.card,
      p = this.props;
    this.keepGoing = card.watching = true;
    p.spots = [
      [0.42, 2.28, 1.2],
      [-0.72, 1.16, 1.2],
      [-0.42, 2.62, 1.1],
    ];
    try {
      return await super.run(o);
    } finally {
      card.watching = false;
      p.spots = null;
    }
  }
  report(encore) {
    const r = super.report(encore),
      viv = this.results.filter((l) => l.who === 'viv');
    return {
      ...r,
      finished: true,
      seat: {
        slips: viv.filter((l) => l.slips?.length).length,
        seen: this.seen,
        wrong: this.wrong,
        quick: this.quick,
        lines: viv.length,
      },
    };
  }
}
