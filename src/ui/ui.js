// Every sign and board in front of the stage. Plain HTML, one class, no framework.
import { TRICK, isHard } from '../show/letters.js';
import { LIMITS, drawLimits } from './limits.js';
import { drawLips } from './chart.js';
const HEART =
  'M21 37C9 28 4 21 4 13.5 4 8 8 4 13 4c3.4 0 6.4 1.9 8 5 1.6-3.1 4.6-5 8-5 5 0 9 4 9 9.5C38 21 33 28 21 37Z';
// Marks the letters that need lips and writes the trick letter above them.
export const spell = (text) =>
  [...text]
    .map((c, i) => (isHard(text, i) ? `<span class="hard" data-t="${TRICK[c.toLowerCase()]}">${c}</span>` : c))
    .join('');
const el = (tag, attrs = {}, ...kids) => {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (k === 'class') e.className = v;
    else if (k.startsWith('on')) e.addEventListener(k.slice(2), v);
    else if (k === 'html') e.innerHTML = v;
    else if (v !== false && v != null) e.setAttribute(k, v === true ? '' : v);
  }
  for (const c of kids.flat()) if (c != null && c !== false) e.append(c);
  return e;
};
export { el };
export class UI {
  constructor(root, { whose = 'your' } = {}) {
    this.root = root;
    this.whose = whose;
    this.hud = el(
      'div',
      { id: 'hud' },
      el('div', {
        id: 'pulse',
        class: 'board',
        html: `<svg viewBox="0 0 42 42"><path d="${HEART}" fill="#5d0f1b" stroke="#fff1d2" stroke-width="2.4"/><path class="full" d="${HEART}" fill="#ff4a3a" stroke="#fff1d2" stroke-width="2.4"/></svg><b>--</b><span>${whose}<br>pulse</span><canvas width="208" height="76"></canvas>`,
      }),
      el('div', { id: 'toms', role: 'status' }, el('i'), el('i'), el('i')),
      el('div', { id: 'score', role: 'status' }),
      el('button', { id: 'menu', onclick: () => this.onMenu?.() }, 'Pause'),
    );
    this.privacy = el(
      'button',
      { id: 'privacy', onclick: () => this.onPrivacy?.() },
      el('i'),
      el('span', {}, 'Camera off'),
    );
    root.append(
      this.hud,
      el('div', { id: 'hint', class: 'board hide', role: 'alert' }),
      el('div', { id: 'caption', class: 'hide', role: 'status' }),
      this.privacy,
    );
    const q = (s) => root.querySelector(s);
    this.heart = q('#pulse svg');
    this.num = q('#pulse b');
    this.toms = [...root.querySelectorAll('#toms i')];
    this.cap = q('#caption');
    this.scoreEl = q('#score');
    this.hintEl = q('#hint');
  }
  show(on) {
    this.hud.classList.toggle('on', on);
    if (!on) {
      this.num.parentElement.classList.remove('counter');
      this.looking = this.countText = this.shown = null;
    }
  }
  counter(n, label) {
    const text = n + ' ' + label;
    if (this.countText === text) return;
    this.countText = text;
    this.num.parentElement.classList.add('counter');
    this.num.textContent = n;
    this.num.parentElement.querySelector('span').textContent = label;
  }
  // The number, the beat, and the last four seconds of the real pulse wave when the engine sends one. While it is still
  // looking for the pulse the heart fills up; `hunt` says how far it is.
  pulse(n, beat, wave, hunt) {
    const looking = n == null && hunt != null;
    if (looking !== this.looking) {
      this.looking = looking;
      this.root.querySelector('#pulse span').innerHTML = !looking
        ? `${this.whose}<br>pulse`
        : this.whose === 'your'
          ? 'sit still,<br>listening'
          : 'still<br>listening';
    }
    this.heart.style.setProperty('--empty', `${looking ? Math.round(92 - 84 * hunt) : 0}%`);
    const c = (this.waveC ||= this.root.querySelector('#pulse canvas')),
      last = wave?.at?.(-1)?.[0];
    if (last == null || wave.length < 20) {
      if (this.waving !== false) {
        this.waving = false;
        c.style.display = 'none';
      }
    } else if (last !== this.waving) {
      this.waving = last;
      c.style.display = '';
      const g = c.getContext('2d'),
        W = c.width,
        H = c.height,
        P = wave.filter((p) => p[0] > last - 4);
      let lo = 1e9,
        hi = -1e9;
      for (const p of P) {
        lo = Math.min(lo, p[1]);
        hi = Math.max(hi, p[1]);
      }
      g.clearRect(0, 0, W, H);
      g.beginPath();
      P.forEach((p, i) => {
        const x = W - 5 - ((last - p[0]) / 4) * (W - 8),
          y = H - 7 - ((p[1] - lo) / Math.max(1e-9, hi - lo)) * (H - 14);
        if (i) g.lineTo(x, y);
        else g.moveTo(x, y);
      });
      g.strokeStyle = '#ffb3a3';
      g.lineWidth = 5;
      g.lineJoin = g.lineCap = 'round';
      g.stroke();
    }
    const t = n == null ? '--' : String(n);
    if (t !== this.shown) {
      this.shown = t;
      this.num.textContent = t;
    }
    this.heart.style.transform = `scale(${(1 + 0.26 * beat).toFixed(3)})`;
  }
  tomatoes(n) {
    this.toms.forEach((t, i) => t.classList.toggle('on', i < n));
    this.toms[0].parentNode.setAttribute('aria-label', `${n} of 3 tomatoes`);
  }
  turn(who, from) {
    this.root.querySelector('#pulse').classList.toggle('hot', !this.countText && from === 'pulse');
  }
  score(text) {
    const s = this.scoreEl;
    s.classList.remove('on');
    if (!text) return;
    s.textContent = text;
    void s.offsetWidth;
    s.classList.add('on');
  }
  // With a cue card on the stage the caption moves into the corner, so it never covers the line.
  // `reading` is what the webcam said, when that is what the line is about.
  caption(who, text, reading) {
    this.cap.classList.toggle('hide', !text);
    this.cap.classList.toggle('corner', !!this.cardUp?.());
    if (text)
      this.cap.replaceChildren(
        ...(who ? [el('b', {}, who)] : []),
        text,
        ...(reading ? [el('span', { class: 'reading' }, reading)] : []),
      );
  }
  // A mouth that bends with yours. `k` runs from a straight face to a smile, `after` says when you lost it.
  face(k, after, done) {
    if (k == null) return this.faceEl?.classList.remove('on');
    if (!this.faceEl) {
      this.faceEl = el('div', {
        id: 'face',
        class: 'board',
        role: 'status',
        html: '<svg viewBox="0 0 72 48"><path fill="none" stroke-width="9" stroke-linecap="round"/></svg><span></span>',
      });
      this.root.append(this.faceEl);
    }
    const he = this.whose === 'his',
      [mouth, words] = [this.faceEl.querySelector('path'), this.faceEl.querySelector('span')],
      text =
        after != null
          ? `${he ? 'He' : 'You'} smiled after ${after.toFixed(1)} s`
          : done
            ? 'Not a twitch'
            : he
              ? 'Will he smile?'
              : 'Keep a straight face';
    mouth.setAttribute('d', `M8 ${20 - 8 * k} Q36 ${20 + 46 * k} 64 ${20 - 8 * k}`);
    mouth.setAttribute('stroke', k >= 1 ? '#ff7a5c' : k > 0.6 ? '#ffc24a' : '#9fe8d2');
    if (words.textContent !== text) words.textContent = text;
    this.faceEl.classList.add('on');
  }
  // 'your' pulse on the stage, 'his' in Mrs Pike's seat
  belongs(whose) {
    this.whose = whose;
    this.looking = null; // the label by the heart is written again
  }
  // One big button in front of the stage. The space key presses it too.
  ask(text, press) {
    this.askEl?.remove();
    this.askEl = null;
    if (!text) return;
    this.askEl = el(
      'button',
      {
        id: 'ask',
        class: 'btn',
        onclick: (e) => {
          if (!e.detail) press();
        },
        onpointerdown: (e) => {
          e.preventDefault();
          press();
        },
      },
      text,
      el('kbd', {}, 'space'),
    );
    this.root.append(this.askEl);
  }
  // What the webcam measured while a line was spoken: lip movement over time, the limit, and what went over it.
  strip(o) {
    clearTimeout(this.stripOff);
    if (!o || o.trace.length < 6) {
      this.stripEl?.classList.remove('on');
      return;
    }
    const c = (this.stripC ||= el('canvas', { width: 760, height: 236 })),
      g = c.getContext('2d'),
      W = c.width,
      H = c.height;
    this.stripEl ||= this.root.appendChild(el('div', { id: 'strip' }, c));
    g.clearRect(0, 0, W, H);
    g.fillStyle = '#fbeccb';
    g.beginPath();
    g.roundRect(0, 0, W, H, 22);
    g.fill();
    const over = drawLips(g, o, { left: 104, right: W - 26, top: 62, bottom: H - 26 });
    if (over == null) return;
    g.font = '700 25px "Instrument Sans"';
    g.textAlign = 'left';
    g.fillStyle = '#7d0f20';
    g.fillText('WHAT THE WEBCAM MEASURED', 26, 34);
    g.textAlign = 'right';
    g.fillStyle = o.slip ? '#c8301c' : over ? '#b86a00' : '#14706c';
    g.fillText(o.word ? `\u201C${o.word}\u201D` : o.slip ? 'lips moved' : over ? 'nearly' : 'lips still', W - 26, 34);
    this.stripEl.classList.add('on');
    this.stripOff = setTimeout(() => this.stripEl.classList.remove('on'), 5200);
  }
  // Mrs Pike's opera glasses: two round holes in the dark, and the line to watch below.
  lens(on, text) {
    if (!this.lensEl) {
      const c = el('canvas'),
        say = el('div', { class: 'say viv' }),
        saw = el(
          'button',
          {
            id: 'saw',
            class: 'btn',
            onclick: (e) => {
              if (!e.detail) this.onSaw?.();
            },
            onpointerdown: (e) => {
              e.preventDefault();
              this.onSaw?.();
            },
          },
          'I saw that!',
          el('kbd', {}, 'space'),
        );
      this.lensEl = el('div', { id: 'lens' }, c, el('div', { class: 'fog' }), el('div', { class: 'low' }, say, saw));
      this.root.append(this.lensEl);
      this.lensC = c;
      this.lensSay = say;
      addEventListener('resize', () => this.lensDraw());
    }
    if (on) {
      this.score('');
      this.lensDraw();
      this.lensSay.innerHTML = spell(text || '');
    }
    this.lensEl.classList.toggle('on', !!on);
    this.lensEl.inert = !on;
  }
  lensDraw() {
    const c = this.lensC,
      k = Math.min(devicePixelRatio || 1, 1.5),
      w = innerWidth,
      h = innerHeight,
      key = `${w}x${h}`;
    if (c.dataset.k === key) return;
    c.dataset.k = key;
    c.width = w * k;
    c.height = h * k;
    const g = c.getContext('2d');
    g.scale(k, k);
    const r = Math.min(h * 0.405, w * 0.285),
      y = h * 0.425,
      xs = [w / 2 - r * 0.74, w / 2 + r * 0.74];
    g.fillStyle = '#0b0305';
    g.fillRect(0, 0, w, h);
    g.lineWidth = r * 0.075;
    for (const x of xs) {
      const m = g.createLinearGradient(x - r, y - r, x + r, y + r);
      m.addColorStop(0, '#fbe3a0');
      m.addColorStop(0.35, '#a56d1d');
      m.addColorStop(0.6, '#f0c25a');
      m.addColorStop(1, '#5f3a0c');
      g.strokeStyle = m;
      g.beginPath();
      g.arc(x, y, r * 1.03, 0, 7);
      g.stroke();
    }
    g.globalCompositeOperation = 'destination-out';
    g.fillStyle = '#000';
    for (const x of xs) {
      g.beginPath();
      g.arc(x, y, r, 0, 7);
      g.fill();
    }
    g.globalCompositeOperation = 'source-over';
    g.save();
    g.beginPath();
    for (const x of xs) {
      g.moveTo(x + r, y);
      g.arc(x, y, r, 0, 7);
    }
    g.clip();
    const v = g.createRadialGradient(w / 2, y, r * 1.0, w / 2, y, r * 1.78);
    v.addColorStop(0, 'rgba(11,3,5,0)');
    v.addColorStop(1, 'rgba(11,3,5,.85)');
    g.fillStyle = v;
    g.fillRect(0, 0, w, h);
    g.restore();
  }
  // The button goes down with the space key as well.
  pressed() {
    const b = this.lensEl?.querySelector('#saw');
    b?.classList.add('down');
    setTimeout(() => b?.classList.remove('down'), 260);
  }
  fog() {
    const f = this.lensEl?.querySelector('.fog');
    if (!f) return;
    f.classList.remove('on');
    void f.offsetWidth;
    f.classList.add('on');
  }
  hint(text) {
    this.hintEl.classList.toggle('hide', !text);
    this.hintEl.textContent = text || '';
  }
  camera(on, text) {
    this.privacy.classList.toggle('live', !!on);
    this.privacy.lastChild.replaceChildren(
      text || (on ? 'Camera on. The picture is\nnever shown, saved or sent.' : 'Camera off'),
    );
  }
  // ---- boards ----
  title({ best, sub, buttons, canPlay = true, onPlay, onEncore, onOptions, encore }) {
    this.clear();
    const t = el(
      'section',
      { id: 'title' },
      el(
        'div',
        { class: 'sign board' },
        el('h1', { html: "Don't Read<br>My <b>Lips</b>" }),
        el(
          'p',
          { class: 'sub' },
          sub ||
            'Make the puppet talk without moving your lips. Your webcam is the one person in the audience you cannot fool.',
        ),
      ),
      el(
        'div',
        { class: 'row' },
        buttons
          ? buttons.map((b) =>
              b.href
                ? el(
                    'a',
                    { class: 'btn ' + (b.quiet ? 'quiet small' : ''), href: b.href, target: '_blank', rel: 'noopener' },
                    b.text,
                  )
                : el('button', { class: 'btn ' + (b.quiet ? 'quiet small' : ''), onclick: b.on, id: b.id }, b.text),
            )
          : canPlay && el('button', { class: 'btn', onclick: onPlay, id: 'play' }, 'Take the stage'),
        encore && el('button', { class: 'btn quiet', onclick: onEncore }, 'Encore'),
        onOptions && el('button', { class: 'link', onclick: onOptions }, 'Settings'),
      ),
      best && el('p', { class: 'best' }, best),
    );
    this.board = t;
    this.root.append(t);
    t.querySelector('.btn')?.focus({ preventScroll: true });
  }
  card(title, body, buttons = [], cls = '') {
    this.clear();
    const c = el(
      'section',
      { class: 'card board ' + cls },
      title && el('h2', {}, title),
      ...[body].flat(),
      el(
        'div',
        { class: 'row' },
        buttons.map((b) =>
          el('button', { class: 'btn ' + (b.quiet ? 'quiet small' : 'small'), onclick: b.on, id: b.id }, b.text),
        ),
      ),
    );
    this.board = c;
    this.root.append(c);
    c.querySelector('input,.btn')?.focus({ preventScroll: true });
    return c;
  }
  mirror() {
    this.clear();
    const m = el('div', { id: 'mirror' }, el('div', { class: 'frame' })),
      f = m.firstChild,
      B = [];
    const add = (x, y) => {
      const b = el('div', { class: 'bulb', style: `left:${x};top:${y}` });
      f.append(b);
      B.push(b);
    };
    for (let i = 5; i >= 1; i--) add('-12px', i * 16.6 + '%');
    for (let i = 1; i <= 5; i++) add(i * 16.6 + '%', '-12px');
    for (let i = 1; i <= 5; i++) add('calc(100% + 12px)', i * 16.6 + '%');
    const say = el('div', { class: 'say' }),
      small = el('div', { class: 'small' }),
      meter = el('div', { class: 'meter' }, el('i')),
      proof = el('canvas', { ...LIMITS, class: 'proof' }),
      row = el('div', { class: 'row', style: 'justify-content:center;display:flex;gap:12px;margin-top:12px' }),
      d = el('section', { id: 'dress' }, say, small, meter, row);
    m.append(d);
    this.root.append(m);
    this.board = m;
    return {
      bulbs: (k) => B.forEach((b, i) => b.classList.toggle('on', i < Math.round(k * B.length))),
      say: (html, who = '') => {
        say.className = 'say ' + who;
        say.innerHTML = html;
        say.style.display = html ? '' : 'none';
      },
      small: (t) => {
        small.textContent = t || '';
      },
      chart: (o, k) => {
        if (!o) return proof.remove();
        if (!proof.isConnected) d.prepend(proof);
        drawLimits(proof.getContext('2d'), o, k);
      },
      beat: (b) => {
        say.style.transform = b ? `scale(${(1 + 0.1 * b).toFixed(3)})` : '';
      },
      meter: (k) => {
        meter.style.visibility = k == null ? 'hidden' : 'visible';
        meter.firstChild.style.width = Math.round(Math.max(0, Math.min(1, k || 0)) * 100) + '%';
      },
      buttons: (list = []) =>
        row.replaceChildren(
          ...list.map((b) => el('button', { class: 'btn small ' + (b.quiet ? 'quiet' : ''), onclick: b.on }, b.text)),
        ),
    };
  }
  paper(canvas, buttons, note) {
    this.clear();
    const p = el(
      'section',
      { id: 'paper' },
      el('div', { class: 'sheet' }, canvas),
      el(
        'div',
        { class: 'side' },
        buttons.map((b) =>
          b.href
            ? el('a', { class: 'btn quiet small', href: b.href, target: '_blank', rel: 'noopener' }, b.text)
            : el('button', { class: 'btn ' + (b.quiet ? 'quiet small' : ''), onclick: b.on }, b.text),
        ),
        note && el('p', {}, note),
      ),
    );
    this.board = p;
    this.root.append(p);
    p.querySelector('.btn')?.focus({ preventScroll: true });
  }
  clear() {
    this.board?.remove();
    this.board = null;
  }
}
