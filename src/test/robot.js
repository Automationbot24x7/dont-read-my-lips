// A scripted player for tests: made-up face points, pulse and voice, so a whole show can run without a person.
// npm run test:show, or --test=name:first line:last line:lines where the lips slip:q (q = skip the fittings):voices
// (voices = another folder with the spoken lines, for example with a different accent)
// --test=film... goes through the real engine and costs credits: two short films of a face, _lab/face/talk.webm and
// still.webm, play the webcam, and the computer voice plays the microphone.
// --test=mona... is the real engine as well, but the Mona Lisa sits for it: npm run test:engine. monabreak stops the
// engine in the middle of a line, monaleave leaves while it starts again, monafreeze freezes the computer for
// three seconds, monaslow has a camera with 15 pictures a second, monasun sits in direct sun at first, monaload measures
// how much the engine can take.
import { Emitter } from '../signals/emitter.js';
import { prefer, slug } from '../show/lines.js';
import { checkEntry } from './check.js';
const LOWER = [
  146, 91, 181, 84, 17, 314, 405, 321, 375, 95, 88, 178, 87, 14, 317, 402, 318, 324, 152, 148, 176, 377, 400, 199, 200,
  18, 83, 313,
];
// A film of somebody who talks and a film of somebody who keeps the lips still, whichever the line needs.
async function reels(g) {
  const reel = async (n) => {
      const v = document.createElement('video');
      v.src = URL.createObjectURL(await (await fetch(`_lab/face/${n}.webm`)).blob());
      v.muted = v.loop = true;
      await v.play();
      return v;
    },
    still = await reel('still'),
    talk = await reel('talk'),
    me = window.me;
  let said = 0;
  return () => {
    if (me.open > 0.08) said = performance.now();
    const on = me.amp > 1 && performance.now() - said < 220;
    g.drawImage(on ? talk : still, 0, 0, 960, 540);
  };
}
// The Mona Lisa, who breathes a little and has a heartbeat of 72. All signals can be asked for without reading a real
// person, and no lips on earth are as still as hers.
const BEAT = 72;
async function sitter(g) {
  const p = await createImageBitmap(await (await fetch('test/sitter.jpg')).blob());
  return () => {
    const t = performance.now() / 1000,
      breath = Math.sin(t * 2 * Math.PI * 0.23),
      beat = Math.max(0, Math.sin((t * 2 * Math.PI * BEAT) / 60)) ** 2,
      x = 200 + 3 * Math.sin(t * 0.7),
      y = 70 + 2 * Math.sin(t * 0.5) - 1.5 * breath; // like at a laptop: the shoulders are at the very edge
    g.filter = 'blur(18px)';
    g.drawImage(p, -20, -200, 1000, 1050);
    g.filter = 'none';
    g.drawImage(p, x, y, 560, 588 + 3 * breath);
    g.fillStyle = `rgba(190, 40, 20, ${0.012 * beat})`;
    g.fillRect(x + 190, y + 60, 160, 200);
  };
}
export async function robot(game, wish) {
  const [plan, from = '1', to = '10', slip = plan === 'mixed' ? '5' : '', quick, voices = 'test/voice'] =
      wish.split(':'),
    part = { from: +from, to: +to };
  const rows = await face(),
    dur = rows.at(-1).t,
    N = rows[0].p.length / 2,
    me = { open: 0, amp: 0, who: '', text: '', n: part.from - 1, pulse: 78 };
  window.me = me;
  const shots = [];
  let last = '';
  const slips = slip.split(',').filter(Boolean).map(Number);
  class Body extends Emitter {
    async open() {
      return { light: 'test' };
    }
    async start() {
      const t0 = performance.now();
      let k = 0;
      // plan heart: like the engine, no pulse before twelve quiet seconds, and a big movement costs twelve more
      let quiet = t0;
      me.stir = () => {
        quiet = performance.now();
        this.emit('hint', 'Sit still for a moment.', 'ExcessiveMotion');
        setTimeout(() => this.emit('hint', '', 'Ok'), 400);
      };
      this.emit('hint', '', 'Ok');
      this.timer = setInterval(() => {
        const t = (performance.now() - t0) / 1000;
        k++;
        if (me.gone) return;
        let u = (t * 0.8) % (2 * dur);
        if (u > dur) u = 2 * dur - u;
        let i = rows.findIndex((r) => r.t >= u);
        if (i < 1) i = 1;
        const a = rows[i - 1],
          b = rows[i],
          f = Math.min(1, Math.max(0, (u - a.t) / (b.t - a.t || 1))),
          o = new Array(N);
        for (let j = 0; j < N; j++)
          o[j] = {
            // three quarters of the size and further up, so that the shoulders would be in the picture
            x: 640 + 0.72 * (a.p[2 * j] + (b.p[2 * j] - a.p[2 * j]) * f - 640),
            y: 100 + 0.72 * (a.p[2 * j + 1] + (b.p[2 * j + 1] - a.p[2 * j + 1]) * f - 187),
          };
        const LATE = 0.075,
          h = me.past || [],
          was = h.find((x) => x[0] >= Date.now() / 1000 - LATE)?.[1] ?? 0,
          drop = was * me.amp * (0.55 + 0.45 * Math.sin(t * 24));
        for (const j of LOWER) o[j] = { x: o[j].x, y: o[j].y + drop };
        const shut = (t * 0.31 + 0.12 * Math.sin(t * 0.7)) % 1 < 0.04;
        act(o, me.room ? (performance.now() - me.room) / 1000 : 99, shut);
        // Mrs Pike's teeth: a grin that is swallowed, and one that wins when they snap. Only the neat player laughs, the others stay wooden.
        me.out = game.show?.view.teeth ? (me.out || 0) + 0.033 : 0;
        const grin = neat ? 0.24 * hump(me.out, 1.7, 2.6) + hump(me.out, 3.35, 9) : 0;
        if (grin > 0.01) beam(o, grin);
        this.emit('shut', shut);
        this.emit('talking', was > 0.12 && me.amp > 5, Date.now() / 1000 - LATE);
        this.emit('face', o, Date.now() / 1000 - LATE, 1280, LATE * 1000);
        // the last line is said without breathing
        if (!(neat && me.n >= 10))
          me.air = Math.sin(t * 1.5 + 0.5 * Math.sin(t * 0.3)) * (1 + 0.25 * Math.sin(t * 0.5));
        this.emit('chest', me.air, Date.now() / 1000 - LATE);
        {
          me.ph = ((me.ph || 0) + (0.033 * me.pulse) / 60) % 1;
          this.emit(
            'trace',
            Math.exp(-((me.ph - 0.2) ** 2) / 0.008) + 0.35 * Math.exp(-((me.ph - 0.5) ** 2) / 0.01),
            Date.now() / 1000,
          );
        }
        if (k % 30 === 0 && t > 3) {
          const goal = me.goal ?? 78;
          if (neat) me.pulse += Math.max(-1.2, Math.min(3, (goal - me.pulse) * 0.45));
          else me.pulse += goal > me.pulse ? 1.4 : -0.8;
          if (plan !== 'heart' || performance.now() - quiet > 12400)
            this.emit('pulse', {
              value: me.pulse + 1.1 * Math.sin(t * 0.9) + 0.8 * Math.sin(t * 0.37 + 2),
              confidence: me.open > 0.1 && me.amp > 3 ? 38 : 82,
              stable: true,
            });
        }
        if (k % 6 === 0 && t > 6) {
          const s = Math.max(0, Math.sin(t * 0.31)) * 0.3,
            h = neat && me.n === 5 ? 0.85 : Math.max(0.05, 0.9 * grin);
          this.emit('mood', { neutral: Math.max(0, 1 - s - h), surprise: s, happy: h, sad: 0, angry: 0 });
        }
        if (k % 30 === 10 && t > 20)
          this.emit('breath', { value: 14 + 1.4 * Math.sin(t * 0.21), stable: true, confidence: 80 });
      }, 33);
      return true;
    }
    async again() {
      await new Promise((r) => setTimeout(r, 1500));
      return this.start();
    }
    get credits() {
      return 4;
    }
    async stop() {
      clearInterval(this.timer);
    }
  }
  const neat = /^(tape|show|board|leak)/.test(plan),
    AT = { 3: 0.7, 6: 0.6, 8: 0.34 }, // where in the line the lips slip
    STILL = 0.8; // nobody's lips are perfectly still
  if (neat) prefer(/quiet one|of a sock|^Liar|winking|with a P/);
  if (plan.startsWith('tape')) {
    game.rehearsal = plan.endsWith('all');
    game.keepTape = (n, b) => window.desk.testSave(plan + '/' + n, b);
  }
  const filmed = /^(film|mona)/.test(plan);
  if (filmed) {
    const c = document.createElement('canvas'),
      g = c.getContext('2d');
    c.width = 960;
    c.height = 540;
    const draw = plan.startsWith('mona') ? await sitter(g) : await reels(g);
    me.sun = plan === 'monasun';
    setInterval(
      () => {
        draw();
        if (!me.sun) return;
        g.fillStyle = 'rgba(255, 255, 255, 0.97)';
        g.fillRect(0, 0, c.width, c.height);
      },
      plan === 'monaslow' ? 66 : 33,
    );
    const look = setInterval(async () => {
      const said = document.querySelector('#wait')?.textContent || '';
      if (!me.sun || !/too bright/.test(said)) return;
      clearInterval(look);
      console.log('paused:', said, '| sign:', game.ui.privacy.textContent);
      setTimeout(() => (me.sun = false), 1500);
      await window.desk.testShot('monasun-60-sun.jpg');
    }, 200);
    const eye = c.captureStream(30);
    me.eyes = [];
    navigator.mediaDevices.getUserMedia = async () => {
      const s = eye.clone();
      me.eyes.push(s.getTracks()[0]);
      return s;
    };
  }
  const live = game.makeBody;
  if (plan === 'light') game.earsTest = true;
  if (!filmed) game.makeBody = () => new Body();
  if (plan === 'monaload') {
    // How many pictures have to be on their way at once? A few seconds each, and what came back.
    const make = game.makeBody.bind(game);
    game.makeBody = (desk) => {
      const body = make(desk),
        { flow } = body,
        came = flow.came.bind(flow),
        ack = flow.ack.bind(flow),
        out = [],
        back = [],
        STEPS = (new URLSearchParams(location.search).get('steps') || '6,10,16,24').split(',').map(Number);
      flow.came = (at, wall) => {
        out.push(performance.now());
        came(at, wall);
      };
      flow.ack = (t, stamp) => {
        back.push([t, t - out[back.length], flow.most]);
        const k = Math.floor((t - back[0][0]) / 6500);
        flow.most = STEPS[Math.min(k, STEPS.length - 1)];
        ack(t, stamp);
      };
      setInterval(() => {
        const row = STEPS.map((m) => {
          const l = back.filter((x) => x[2] === m).slice(20),
            w = l.map((x) => x[1]).sort((a, b) => a - b);
          return l.length > 30
            ? `${m} at once: ${(((l.length - 1) / (l.at(-1)[0] - l[0][0])) * 1000).toFixed(1)} a second, ${Math.round(w[w.length >> 1])} ms each`
            : '';
        });
        if (row.some(Boolean)) desk.note({ load: row.filter(Boolean) });
      }, 6500);
      return body;
    };
  }
  game.headphones = async () => plan.startsWith('live');
  game.desk = {
    ...window.desk,
    key: filmed ? window.desk.key : async () => 'test-key-not-real',
    remember: async () =>
      quick
        ? {
            keepLimits: true,
            limit: 4.3,
            ratio: 1.68,
            finished: true,
            best: { value: 1, text: '4 of 6 lines with still lips' },
          }
        : {},
    store: async () => true,
  };
  game.makeSource = async (ctx, voice) => {
    const out = ctx.createGain(),
      begin = voice.begin.bind(voice),
      an = ctx.createAnalyser();
    an.fftSize = 512;
    out.connect(an);
    const buf = new Float32Array(512);
    setInterval(() => {
      an.getFloatTimeDomainData(buf);
      let s = 0;
      for (const v of buf) s += v * v;
      me.open += (Math.min(1, Math.sqrt(s / 512) * 7) - me.open) * 0.5;
      (me.past ||= []).push([Date.now() / 1000, me.open]);
      if (me.past.length > 120) me.past.shift();
    }, 16);
    const hum = ctx.createConstantSource();
    hum.offset.value = 0.0002;
    hum.connect(out);
    hum.start();
    const load = async (n) => {
      for (const kind of ['.mp3', '.wav']) {
        const r = await fetch(`${voices}/${n}${kind}`).catch(() => null);
        if (r?.ok) return ctx.decodeAudioData(await r.arrayBuffer());
      }
      return null;
    };
    // Lines with a number are recorded for the numbers that come up. Any other number is read as one close by.
    const spoken = async (text) => {
      const n = Number(/\d+/.exec(text)?.[0]);
      for (const d of n ? [0, 1, -1, 2, -2, 3, -3, 4, -4, 5, -5, 6, -6] : [0]) {
        const b = await load(slug(text.replace(/\d+/, n + d)));
        if (b) return b;
      }
      return load('my-favourite-puppet-is-me');
    };
    voice.begin = (text) => {
      begin(text);
      if (plan === 'odd' && me.n === 2 && !me.kept) {
        me.kept = true;
        return;
      }
      if (plan === 'odd' && me.n === 3 && !me.left) {
        me.left = true;
        setTimeout(() => {
          me.gone = true;
          setTimeout(() => {
            me.gone = false;
          }, 3500);
        }, 900);
      }
      if (plan !== 'early') me.speak(0.35);
    };
    me.speak = async (after) => {
      const b = await spoken(me.text);
      if (!b) return;
      me.amp = me.who === 'you' && !(plan === 'odd' && me.n === 1) ? 26 : STILL;
      if (me.slip)
        setTimeout(
          () => {
            me.amp = 26;
            if (neat)
              setTimeout(() => {
                me.amp = STILL;
              }, 450);
          },
          (after + b.duration * ((neat && AT[me.n]) || 0.5)) * 1000,
        );
      /* a real slip comes in the middle of a line */ const s = ctx.createBufferSource();
      s.buffer = b;
      s.connect(out);
      s.start(ctx.currentTime + after);
    };
    return plan.startsWith('leak') ? desk(ctx, voice, out, DESKS[plan]) : out;
  };
  // A laptop without headphones: its microphone also hears its own loudspeakers, a little later and thinner, and the fan.
  const DESKS = {
    leak: { person: 0.3, speakers: 0.3, fan: 0.0013 },
    leakloud: { person: 0.3, speakers: 0.7, fan: 0.004 },
    leakquiet: { person: 0.03, speakers: 0.04, fan: 0.0004 }, // a microphone that hears very little
  };
  const desk = (ctx, voice, person, how) => {
    const mic = ctx.createGain(),
      far = ctx.createGain(),
      late = ctx.createDelay(0.2),
      thin = ctx.createBiquadFilter(),
      speakers = ctx.createGain(),
      noise = ctx.createBuffer(1, 48000 * 3, 48000),
      fan = ctx.createBufferSource(),
      end = voice.end.bind(voice),
      x = noise.getChannelData(0);
    far.gain.value = how.person;
    late.delayTime.value = 0.06;
    thin.type = 'highpass';
    thin.frequency.value = 220;
    speakers.gain.value = how.speakers;
    let low = 0,
      sum = 0;
    for (let i = 0; i < x.length; i++) {
      low += (Math.random() * 2 - 1 - low) * 0.12;
      sum += (x[i] = low) ** 2;
    }
    const k = how.fan / Math.sqrt(sum / x.length);
    for (let i = 0; i < x.length; i++) x[i] *= k;
    fan.buffer = noise;
    fan.loop = true;
    fan.start();
    fan.connect(mic);
    person.connect(far).connect(mic);
    game.sound.vol.connect(late).connect(thin).connect(speakers).connect(mic);
    voice.end = () => {
      const c = voice.clip,
        r = (v) => (v == null ? null : +v.toFixed(2));
      if (c)
        console.log(
          `   microphone: first sound ${r(c.first)} s, voice ${r(c.voiced)} s, last ${r(c.lastLoud)} of ${r(c.seconds)} s, room ${(voice.floor * 1000).toFixed(1)}`,
        );
      return end();
    };
    return mic;
  };
  new PerformanceObserver((l) => {
    for (const e of l.getEntries())
      if (e.duration > 150)
        console.log(`   long task ${Math.round(e.duration)} ms at ${(e.startTime / 1000).toFixed(1)} s`);
  }).observe({ entryTypes: ['longtask'] });
  // and who was it?
  new PerformanceObserver((l) => {
    for (const e of l.getEntries())
      if (e.duration > 60)
        console.log(
          `   slow picture ${Math.round(e.duration)} ms at ${(e.startTime / 1000).toFixed(1)} s (${last}):`,
          e.scripts
            .filter((s) => s.duration > 8)
            .map((s) => `${s.sourceFunctionName || '?'} from ${s.invoker} ${Math.round(s.duration)} ms`)
            .join(', ') || 'no script, drawing',
        );
  }).observe({ type: 'long-animation-frame' });
  const mark = (o, k) => {
    const f = o[k].bind(o);
    o[k] = async (...a) => {
      const t = performance.now(),
        r = await f(...a);
      console.log(
        `   ${k} took ${Math.round(performance.now() - t)} ms, done at ${(performance.now() / 1000).toFixed(1)} s`,
      );
      return r;
    };
  };
  game.robot = async () => {
    game.ears.onheard = (ms) =>
      console.log(`   ears took ${Math.round(ms)} ms, until ${(performance.now() / 1000).toFixed(1)} s`);
    if (plan === 'monadeaf') game.ears.open = async () => false; // without the speech model
    mark(game, 'audio');
    mark(game, 'makeSource');
    console.log('loaded after', Math.round(performance.now()), 'ms');
    setInterval(() => {
      const g = (game.gaps || []).slice(-120),
        m = g.reduce((a, b) => a + b, 0) / (g.length || 1),
        c = [...(me.cost || [])].sort((a, b) => a - b);
      console.log(
        `${(performance.now() / 1000).toFixed(0)} s, ${(1000 / m).toFixed(0)} pictures/s, update+draw p50 ${c[c.length >> 1]?.toFixed(1)} ms, detail step ${game.stage.level}`,
      );
      me.cost = [];
    }, 5000);
    const fr = game.frame.bind(game);
    game.frame = (t) => {
      const a = performance.now();
      if (me.lastT && t - me.lastT > 70)
        console.log(`   gap of ${Math.round(t - me.lastT)} ms at ${(t / 1000).toFixed(1)} s, before: ${last}`);
      me.lastT = t;
      fr(t);
      (me.cost ||= []).push(performance.now() - a);
    };
    const card = game.stage.card,
      show = card.show.bind(card),
      mirror = game.ui.mirror.bind(game.ui),
      hint = game.ui.hint.bind(game.ui);
    game.ui.hint = (text) => {
      console.log(`advice on the screen: ${text || 'none'}`);
      hint(text);
    };
    card.show = (l) => {
      me.n++;
      me.who = l.who;
      me.text = l.text;
      me.slip = slips.includes(me.n);
      if (plan === 'early') me.speak(0.05); // half a second before the lamp
      if (plan === 'heart' && me.n === 1) {
        setTimeout(me.stir, 500);
        setTimeout(me.stir, 9000);
        setTimeout(() => snap('74-stage'), 17500);
        console.log('room below the chin', game.performer.room?.toFixed(2), 'above', game.performer.above?.toFixed(2));
      }
      if ((plan === 'board' || (plan === 'mona' && me.n === 2)) && !game.board.on) game.board.toggle(true, false);
      // the whole computer freezes for three seconds in the middle of a line
      if (plan.endsWith('freeze') && me.n <= 2)
        setTimeout(() => {
          for (const t = performance.now(); performance.now() - t < 3000;);
          console.log('paused: frozen for three seconds in line', me.n);
        }, 1400);
      if (/break|leave/.test(plan) && [2, 4].includes(me.n) && !(me.breaks ||= {})[me.n]) {
        me.breaks[me.n] = 1;
        setTimeout(stopEngine, me.n === 2 ? 2600 : 200, me.n);
      }
      if (plan === 'odd' && me.n === 4)
        setTimeout(() => {
          game.pause();
          setTimeout(async () => {
            await snap('90-pause');
            const t = game.show.t;
            setTimeout(() => {
              console.log('paused: clock moved', (game.show.t - t).toFixed(2), 's');
              [...document.querySelectorAll('button')].find((b) => b.textContent === 'Carry on').click();
            }, 1500);
          }, 500);
        }, 900);
      me.goal = neat ? (me.n > 7 ? 93 : me.n > 3 ? 101 : me.n > 1 ? 96 : 78) : me.n > 1 ? 92 : 78;
      show(l);
    };
    game.ui.mirror = () => {
      me.room = performance.now();
      const m = mirror(),
        say = m.say;
      m.say = (h, w = '') => {
        if (w) {
          me.who = w;
          me.text = h.replace(/<[^>]+>/g, '');
        }
        // the engine stops while you sit still, and again in the middle of a take
        if (plan === 'roombreak' && /This is you/.test(h)) {
          setTimeout(() => game.body.emit('hint', 'A little closer, please.', 'FaceTooFar'), 900);
          setTimeout(() => snap('81-advice-early'), 1600);
          setTimeout(() => snap('82-advice-board'), 5200);
          setTimeout(() => game.body.emit('hint', '', 'Ok'), 6000);
        }
        if (plan === 'heart' && /This is you/.test(h)) me.fidget = setInterval(me.stir, 7000);
        if (plan === 'heart' && /Now your/.test(h)) {
          clearInterval(me.fidget);
          setTimeout(() => snap('70-heart'), 2500);
          setTimeout(me.stir, 3000);
          setTimeout(() => snap('71-moved'), 4500);
          setTimeout(() => snap('72-nearly'), 13500);
          setTimeout(() => snap('73-found'), 17000);
        }
        const when = /Now sit/.test(h) ? 'sitting' : w === 'viv' ? 'a take' : '';
        if (plan === 'roombreak' && when && !(me.breaks ||= {})[when]) {
          me.breaks[when] = 1;
          setTimeout(stopEngine, when === 'sitting' ? 3000 : 2600, when);
        }
        say(h, w);
      };
      return m;
    };
    // The engine gives up. After a moment somebody presses "Go on", and the same line has to come again.
    const stopEngine = async (n) => {
      const { body } = game,
        press = () => [...document.querySelectorAll('#interval button')].find((b) => b.textContent === 'Go on');
      if (filmed) body.fail(14);
      else {
        await body.stop();
        body.emit('problem', 'The computer is too busy with other programs right now.', 'busy');
      }
      if (n > 0) me.n = n - 1; // the card is shown again
      const t = game.show.t,
        was = performance.now();
      await new Promise((r) => setTimeout(r, 700));
      await snap(`80-break-${slug(String(n))}`);
      if (filmed) console.log('paused: sign in the break:', game.ui.privacy.textContent);
      press().click();
      if (plan === 'monaleave') {
        // the player presses "Go on" and leaves while the camera is still opening: nothing may stay on
        await new Promise((r) => setTimeout(r, 400));
        [...document.querySelectorAll('#interval button')].find((b) => b.textContent === 'Leave the stage').click();
        await new Promise((r) => setTimeout(r, 9000));
        console.log(
          `paused: left while starting, cameras on ${me.eyes.filter((t) => t.readyState === 'live').length} of ${me.eyes.length}, engine ${body.sdk ? 'ON' : 'off'}, show ${game.show ? 'ON' : 'over'}, body ${game.body ? 'ON' : 'gone'}`,
        );
        me.left();
        return;
      }
      while (document.querySelector('#interval')) await new Promise((r) => setTimeout(r, 100));
      console.log(
        `paused: engine stopped in ${n > 0 ? 'line ' + n : n}, back after ${Math.round(performance.now() - was)} ms, the clock moved ${(game.show.t - t).toFixed(2)} s, sign: ${game.ui.privacy.textContent}`,
      );
    };
    const snap = async (n) => {
      await window.desk.testShot(`${plan}-${n}.jpg`);
    };
    last = '';
    const eye = setInterval(() => {
      const s = game.show;
      if (neat && s && !s.tame) {
        s.tame = true;
        const b = s.body.bind(s);
        s.body = () => ({ ...b(), wobble: 0, smile: 0 });
      }
      const tag = document.querySelector('#paper')
        ? 'paper'
        : document.querySelector('#dress')
          ? 'dress-' + document.querySelector('#dress .say').textContent.slice(0, 12).replace(/\W+/g, '')
          : s
            ? s.shotName +
              '-' +
              me.n +
              (s.view.viv.alive ? '' : '-limp') +
              (card.shown?.who === 'verdict' && card.up ? '-verdict' : '')
            : '';
      if (tag && tag !== last) {
        last = tag;
        console.log((performance.now() / 1000).toFixed(1), tag);
        shots.push(tag);
        setTimeout(() => snap(String(shots.length).padStart(2, '0') + '-' + tag), 650);
      }
    }, 100);
    if (plan === 'light') {
      clearInterval(eye);
      await checkEntry(game, live, snap);
      window.__done = true;
      return;
    }
    if (plan === 'cards') {
      const press = (t) => [...document.querySelectorAll('button')].find((b) => b.textContent.includes(t))?.click(),
        step = async (n, f) => {
          await f();
          await new Promise((r) => setTimeout(r, 420));
          await snap(n);
        };
      await step('01-title', () => 0);
      await step('02-privacy', () => press('Camera off'));
      await step('03-settings', () => {
        press('Good');
        press('Settings');
      });
      await step('04-key', () => press('Change the key'));
      await step('05-key-wrong', () => game.askKey('That does not look like a key.', () => {}));
      await step('06-wiped', async () => {
        await game.settings();
        press('Wipe');
      });
      const no = async (problem, n) => {
        game.makeBody = () =>
          new (class extends Emitter {
            async open() {
              return { problem };
            }
            async start() {}
            async stop() {}
            get credits() {
              return 0;
            }
          })();
        game.play({});
        await new Promise((r) => setTimeout(r, 900));
        await snap(n);
      };
      await no('blocked', '07-blocked');
      await no('camera', '08-no-camera');
      game.makeBody = () =>
        new (class extends Emitter {
          async open(ui) {
            ui.ask({ busy: false, fps: 15, light: 6, waited: 12 });
            await new Promise((r) => setTimeout(r, 1500));
            return { problem: 'camera' };
          }
          async start() {}
          async stop() {}
          get credits() {
            return 0;
          }
        })();
      game.play({});
      await new Promise((r) => setTimeout(r, 900));
      await snap('09-dark');
      window.__done = true;
      return;
    }
    if (plan === 'title') {
      for (let i = 0; i < 14; i++) {
        await new Promise((r) => setTimeout(r, 560));
        await snap(String(i).padStart(2, '0'));
      }
      window.__done = true;
      return;
    }
    await new Promise((r) => setTimeout(r, 1200));
    await snap('00-title');
    const open = game.sound.open.bind(game.sound);
    let tape,
      bits = [];
    game.sound.open = (ctx) => {
      open(ctx);
      const d = ctx.createMediaStreamDestination();
      game.sound.vol.connect(d);
      tape = new MediaRecorder(d.stream, { mimeType: 'audio/webm;codecs=opus', audioBitsPerSecond: 128000 });
      tape.ondataavailable = (e) => bits.push(e.data);
      tape.start(500);
    };
    const gone = new Promise((r) => (me.left = r));
    const report = await game.play({ encore: plan.startsWith('encore'), part });
    if (plan === 'monaleave') await gone;
    await new Promise((r) => setTimeout(r, 1600));
    clearInterval(eye);
    if (tape) {
      await new Promise((r) => {
        tape.onstop = r;
        tape.stop();
      });
      await window.desk.testSave(`${plan}-sound.webm`, new Uint8Array(await new Blob(bits).arrayBuffer()));
    }
    const g = game.gaps.slice(120).sort((a, b) => a - b),
      q = (p) => g[Math.floor(p * (g.length - 1))]?.toFixed(1);
    console.log(
      'frames',
      g.length,
      'ms between pictures p50',
      q(0.5),
      'p95',
      q(0.95),
      'p99',
      q(0.99),
      'max',
      q(1),
      'detail step',
      game.stage.level,
    );
    if (report) {
      const { lines, pulse, ...rest } = report;
      console.log('report', JSON.stringify({ ...rest, pulse: { ...pulse, list: pulse.list.length } }));
      for (const l of lines)
        console.log(
          ' ',
          l.n,
          l.who,
          l.caught ? 'CAUGHT' : l.silent ? 'silent' : 'ok',
          'strain',
          l.strain.toFixed(2),
          l.stiff ? 'stiff' : '',
          '|',
          l.text,
          '|',
          l.heard,
          l.share,
        );
      if (plan === 'mona') {
        const found = pulse.list.map((x) => x[1] ?? x).sort((a, b) => a - b)[pulse.list.length >> 1],
          viv = lines.find((l) => l.who === 'viv'),
          [face, sure] = Object.entries(game.performer.mood || { '?': 0 }).sort((a, b) => b[1] - a[1])[0],
          fine = Math.abs(found - BEAT) < 3 && viv && !viv.caught && viv.seen < 0.2;
        console.log(
          `${fine ? 'ok  ' : 'FAILED'} the Mona Lisa: painted pulse ${BEAT}, the engine says ${found?.toFixed(1)}. Lips ${viv?.strain.toFixed(2)} of 1, seen talking ${viv?.seen}. Her smile: ${face}, ${Math.round(sure * 100)} percent`,
        );
        if (!fine) throw new Error('The engine test did not find the painted heartbeat and still lips.');
      }
      if (plan === 'show') {
        const actual = lines.filter((l) => l.caught).map((l) => l.n);
        const expected = slips
          .filter((n) => n >= part.from && n <= part.to)
          .sort((a, b) => a - b)
          .slice(0, 3);
        if (
          !lines.length ||
          lines.some((l) => l.silent) ||
          actual.join(',') !== expected.join(',') ||
          (expected.length < 3 && lines.at(-1).n !== part.to)
        )
          throw new Error('Wrong end of show or wrong catches');
      }
      if (report.saveError || lines.some((l) => l.clip || l.take))
        throw new Error('Recording or buffer cleanup failed');
      const b = await new Promise((r) => game.paper.toBlob(r));
      await window.desk.testSave(`${plan}-paper.png`, new Uint8Array(await b.arrayBuffer()));
    } else if (plan === 'show' || plan === 'mona') throw new Error('No newspaper for the scripted show');
    window.__done = true;
  };
}
const ease = (x) => {
    const k = Math.min(1, Math.max(0, x));
    return k * k * (3 - 2 * k);
  },
  hump = (t, from, to) => ease((t - from) / 0.3) * ease((to - t) / 0.3);
// A smile: the corners of the mouth go out and up, and the cheeks go with them.
function beam(o, k) {
  const cx = (o[61].x + o[291].x) / 2,
    cy = (o[61].y + o[291].y) / 2,
    w = Math.abs(o[454].x - o[234].x) / 2,
    h = (o[152].y - o[10].y) / 2;
  o.forEach((p, i) => {
    const u = (p.x - cx) / w,
      v = (p.y - cy) / h,
      near = Math.exp(-((v / 0.2) ** 2) - (u / 0.75) ** 2),
      side = Math.min(1, Math.abs(u) / 0.36);
    o[i] = { x: p.x + Math.sign(u) * 0.11 * w * k * side * near, y: p.y - 0.085 * h * k * (side - 0.3) * near };
  });
}
// What people do when they see themselves in wood: look left, look right, eyebrows up, mouth open. And blinks.
const LIDS = [
    [246, 7],
    [161, 163],
    [160, 144],
    [159, 145],
    [158, 153],
    [157, 154],
    [173, 155],
    [466, 249],
    [388, 390],
    [387, 373],
    [386, 374],
    [385, 380],
    [384, 381],
    [398, 382],
  ],
  BROW = [70, 63, 105, 66, 107, 46, 53, 52, 65, 55, 300, 293, 334, 296, 336, 276, 283, 282, 295, 285],
  LIP = [61, 185, 40, 39, 37, 0, 267, 269, 270, 409, 291, 78, 191, 80, 81, 82, 13, 312, 311, 310, 415, 308];
function act(o, t, shut) {
  if (shut) for (const [a, b] of LIDS) o[a] = { x: o[a].x, y: o[b].y - 1 };
  if (t > 7) return;
  const hold = (a, b) => ease((t - a) / 0.35) * ease((b - t) / 0.35),
    yaw = 0.52 * (hold(0.5, 1.9) - hold(1.9, 3.4)) + 0.4 * hold(5.9, 7),
    brow = hold(3.3, 4.4),
    wide = hold(4.4, 5.1) + hold(5.2, 6.0);
  const cx = (o[234].x + o[454].x) / 2,
    w = Math.abs(o[454].x - o[234].x) / 2,
    cy = (o[10].y + o[152].y) / 2,
    h = (o[152].y - o[10].y) / 2,
    mouth = (o[13].y + o[14].y) / 2,
    top = new Set(LIP),
    up = new Set(BROW),
    low = new Set(LOWER);
  o.forEach((p, i) => {
    const u = (p.x - cx) / w,
      v = (p.y - cy) / h,
      deep =
        w * 0.9 * Math.sqrt(Math.max(0, 1 - 0.85 * u * u - 0.25 * v * v)) +
        (i === 1 || i === 4 || i === 5 ? w * 0.25 : 0);
    let y = p.y;
    if (up.has(i)) y -= 0.09 * h * brow;
    if ((p.y >= mouth - 1 || low.has(i)) && !top.has(i)) y += 0.3 * h * wide * Math.exp(-((u / 0.62) ** 2));
    o[i] = { x: cx + (p.x - cx) * Math.cos(yaw) - deep * Math.sin(yaw), y };
  });
}
// Nobody's face, looking around a little. As it would be in a picture of 1280 by 720.
async function face() {
  const { points } = await (await fetch('test/face.json')).json(),
    rows = [];
  for (let t = 0; t <= 24; t += 0.1) {
    const yaw = 0.13 * Math.sin(t * 0.62) + 0.05 * Math.sin(t * 1.7 + 1),
      nod = 0.05 * Math.sin(t * 0.83 + 2) + 0.02 * Math.sin(t * 2.1),
      roll = 0.035 * Math.sin(t * 0.47 + 0.6),
      p = [];
    for (let i = 0; i < points.length; i += 3) {
      const [x, y, z] = points.slice(i, i + 3),
        a = x * Math.cos(yaw) + z * Math.sin(yaw),
        b = z * Math.cos(yaw) - x * Math.sin(yaw),
        c = y * Math.cos(nod) - b * Math.sin(nod),
        d = b * Math.cos(nod) + y * Math.sin(nod),
        s = 2.05 / (1 - d / 600);
      p.push(
        640 + 14 * Math.sin(t * 0.4) + (a * Math.cos(roll) - c * Math.sin(roll)) * s,
        372 - (c * Math.cos(roll) + a * Math.sin(roll)) * s,
      );
    }
    rows.push({ t, p });
  }
  return rows;
}
