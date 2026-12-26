// Asks the speech worker what a line sounded like, and compares it with what it should have been.
export class Ears {
  constructor({ worker = 'dist/ears.js', wasm } = {}) {
    this.ready = false;
    this.failed = false;
    this.n = 0;
    this.wait = new Map();
    this.url = worker;
    this.wasm = wasm || new URL('node_modules/onnxruntime-web/dist/', location.href).href;
  }
  open() {
    if (this.w) return this.opening;
    this.w = new Worker(this.url, { type: 'module' });
    this.opening = new Promise((done) => {
      this.w.onmessage = ({ data }) => {
        if (data.ready) {
          this.ready = true;
          done(true);
        } else if (data.progress != null) this.progress = data.progress;
        else if (data.error && data.id == null) {
          this.failed = data.error;
          done(false);
        } else if (data.id != null) {
          this.wait.get(data.id)?.(data.error ? null : data.text);
          this.wait.delete(data.id);
          this.ms = data.ms;
          this.onheard?.(data.ms);
        }
      };
      this.w.onerror = (e) => {
        this.failed = e.message || 'worker';
        done(false);
      };
    });
    this.w.postMessage({ load: true, wasm: this.wasm, threads: navigator.hardwareConcurrency < 12 ? 2 : 3 });
    return this.opening;
  }
  hear(pcm16k, most = 4000) {
    if (!this.ready || pcm16k.length < 4000) return Promise.resolve(null);
    const id = ++this.n;
    return new Promise((done) => {
      this.wait.set(id, done);
      setTimeout(() => {
        if (this.wait.delete(id)) done(null);
      }, most);
      this.w.postMessage({ id, pcm: pcm16k }, [pcm16k.buffer]);
    });
  }
}
const NUM = {
  zero: 0,
  one: 1,
  two: 2,
  three: 3,
  four: 4,
  five: 5,
  six: 6,
  seven: 7,
  eight: 8,
  nine: 9,
  ten: 10,
  eleven: 11,
  twelve: 12,
  thirteen: 13,
  fourteen: 14,
  fifteen: 15,
  sixteen: 16,
  seventeen: 17,
  eighteen: 18,
  nineteen: 19,
  twenty: 20,
  thirty: 30,
  forty: 40,
  fifty: 50,
  sixty: 60,
  seventy: 70,
  eighty: 80,
  ninety: 90,
};
// "a hundred and four" and "104" are the same word to the crowd, and "he's" is "he is".
export function words(text) {
  const raw = String(text)
      .toLowerCase()
      .replace(/[’]/g, "'")
      .replace(/\b(he|she|it|that|what|who|there|here|where)'s\b/g, '$1 is')
      .replace(/\bi'm\b/g, 'i am')
      .replace(/\b(you|we|they)'re\b/g, '$1 are')
      .replace(/\b(i|you|we|they)'ve\b/g, '$1 have')
      .replace(/\bpe[ea]\b/g, 'p') // the letter
      .replace(/-/g, ' ')
      .replace(/[^a-z0-9' ]+/g, ' ')
      .split(/\s+/)
      .filter(Boolean),
    out = [];
  for (let i = 0; i < raw.length; i++) {
    let j = i,
      n = null;
    if (raw[i] === 'a' && raw[i + 1] === 'hundred') {
      n = 100;
      j = i + 2;
    } else if (raw[i] in NUM) {
      n = NUM[raw[i]];
      j = i + 1;
      if (raw[j] === 'hundred') {
        n *= 100;
        j++;
      }
    }
    if (n != null) {
      while (j < raw.length) {
        if (raw[j] === 'and' && raw[j + 1] in NUM && n % 100 === 0 && n) j++;
        else if (
          raw[j] in NUM &&
          ((n % 100 === 0 && n >= 100) || (n % 10 === 0 && n % 100 >= 20 && NUM[raw[j]] < 10 && NUM[raw[j]] > 0))
        )
          n += NUM[raw[j++]];
        else break;
      }
      out.push(String(n));
      i = j - 1;
    } else out.push(raw[i].replace(/'/g, ''));
  }
  return out;
}
const near = (a, b) => {
  if (a === b) return 1;
  const m = a.length,
    n = b.length;
  if (Math.max(m, n) < 3) return 0;
  let row = Array.from({ length: n + 1 }, (_, i) => i);
  for (let i = 1; i <= m; i++) {
    const next = [i];
    for (let j = 1; j <= n; j++)
      next[j] = Math.min(row[j] + 1, next[j - 1] + 1, row[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    row = next;
  }
  return 1 - row[n] / Math.max(m, n);
};
// No speech model can know how to write a made-up name. So names are spelled by ear: what comes close is printed right.
// That holds for other accents too: "with" at the end of a question is Viv, and v, w, f and th count as one sound.
const sound = (w) =>
  w
    .replace(/wh|th|ph|gh|[fw]/g, 'v')
    .replace(/[aeiouy]+/g, 'a')
    .replace(/(.)\1+/g, '$1');
const NAMES = {
  Viv: (w) => (/^(v|wh?|f|th)(i|e|ea|ee|ie|y)(v|f+|ph|th)e?$/.test(w) ? 1 : near(w, 'viv')),
  Pumblewoof: (w) =>
    Math.max(near(w, 'pumblewoof'), /^[pbtd].*v$/.test(sound(w)) ? near(sound(w), 'pamblavav') + 0.1 : 0),
};
// Without lips "Pike" or "lamp back" can come out as a word that nobody prints. A polite audience coughs.
const RUDE = new RegExp(
  '^(d(ic|i|y)ke?s?|dick\\w*|k[iy]kes?|pike?ys?|chinks?|pakis?|f[ao]g(s|gots?)?|fuck\\w*|shit\\w*|bitch\\w*|cunts?|cocks?|tits?|titty' +
    '|twats?|pricks?|whores?|hookers?|sluts?|sluty|penis\\w*|vagina\\w*|puss(y|ies)|piss\\w*|arse\\w*|ass(es|holes?)?|nigg\\w*|negro\\w*' +
    '|rap(e|ed|es|ing|ists?)|nazis?|anal|anus|porn\\w*|sex\\w*|boobs?|coons?|gooks?|spics?|homos?|retard\\w*|wank\\w*|bastards?|horny|turds?)$',
);
export const polite = (heard) =>
  heard.replace(/[\w']+/g, (w) => (RUDE.test(w.toLowerCase().replace(/'s?$/, '')) ? '(cough)' : w));
// Words that sound the same. Which one it was cannot be heard, so the one in the line counts.
const TWINS = {
  eight: 'ate',
  by: 'buy',
  bye: 'buy',
  bee: 'b',
  be: 'b',
  pea: 'p',
  pee: 'p',
  em: 'm',
  mom: 'mum',
};
const bare = (w) => w.toLowerCase().replace(/[^a-z0-9]/g, ''),
  tail = (w) => /[^\w]*$/.exec(w)[0];
// The same goes for "bubblegum" and "bubble gum". What was heard, spelled the way the line spells it.
function spelled(line, out) {
  const own = line.split(/\s+/).map(bare),
    has = new Set(own),
    big = (w, like) => (/^[A-Z]/.test(like) || w.length === 1 ? w[0].toUpperCase() + w.slice(1) : w);
  for (let i = 0; i < out.length; i++) {
    const w = bare(out[i]),
      twin = !has.has(w) && has.has(TWINS[w]) && TWINS[w],
      pair = own.findIndex((x, k) => own[k + 1] && x + own[k + 1] === w),
      both = w + bare(out[i + 1] || '');
    if (twin) out[i] = big(twin, out[i]) + tail(out[i]);
    else if (!has.has(w) && pair >= 0) out.splice(i, 1, big(own[pair], out[i]), own[pair + 1] + tail(out[i]));
    else if (out[i + 1] && !has.has(w) && has.has(both)) out.splice(i, 2, big(both, out[i]) + tail(out[i + 1]));
  }
  return out;
}
export function named(line, heard) {
  const out = spelled(line, String(heard).trim().split(/\s+/).filter(Boolean));
  for (const name of Object.keys(NAMES).filter((n) => line.includes(n))) {
    let best = { s: name.length < 5 ? 0.66 : 0.72 };
    for (let i = 0; i < out.length; i++)
      for (let n = 1; n <= 3 && i + n <= out.length; n++) {
        const said = out
            .slice(i, i + n)
            .join('')
            .toLowerCase()
            .replace(/[^a-z]/g, ''),
          s = NAMES[name](said);
        if (s > best.s) best = { s, i, n };
      }
    if (best.n) out.splice(best.i, best.n, name + (/[^\w]+$/.exec(out[best.i + best.n - 1])?.[0] || ''));
  }
  return out.join(' ');
}
// Which words of what was heard are really in the line? For the card that shows both sides. Numbers written as
// several words ("a hundred and four") are one word in the comparison, so they stand or fall together.
export function sorted(line, heard) {
  const raw = String(heard).trim().split(/\s+/).filter(Boolean),
    { words: a, same } = understood(heard, line),
    number = same.some((g, i) => g && /^\d+$/.test(a[i]));
  let j = 0;
  return raw.map((word) => {
    const w = words(word);
    if (!w.length) return { word, ok: true };
    const at = a.indexOf(w[0], j);
    if (at < 0) return { word, ok: number };
    j = at + w.length;
    return { word, ok: w.every((_, i) => same[at + i]) };
  });
}
// Lines the two sentences up word by word. Returns the share that got through, which words did, and which of them exactly.
export function understood(line, heard) {
  const a = words(line),
    b = words(heard || '');
  const d = Array.from({ length: a.length + 1 }, () => new Float32Array(b.length + 1));
  for (let i = 1; i <= a.length; i++)
    for (let j = 1; j <= b.length; j++) {
      const s = near(a[i - 1], b[j - 1]);
      d[i][j] = Math.max(d[i - 1][j], d[i][j - 1], d[i - 1][j - 1] + (s >= 0.6 ? s : 0));
    }
  const got = new Array(a.length).fill(false),
    same = got.slice();
  for (let i = a.length, j = b.length; i > 0 && j > 0;) {
    const s = near(a[i - 1], b[j - 1]);
    if (s >= 0.6 && Math.abs(d[i][j] - d[i - 1][j - 1] - s) < 1e-4) {
      got[i - 1] = true;
      same[i - 1] = a[i - 1] === b[j - 1];
      i--;
      j--;
    } else if (d[i - 1][j] >= d[i][j - 1]) i--;
    else j--;
  }
  const heavy = a.map((w) => (w.length <= 2 ? 0.4 : 1)),
    all = heavy.reduce((x, y) => x + y, 0) || 1;
  return { share: got.reduce((s, g, i) => s + (g ? heavy[i] : 0), 0) / all, words: a, got, same };
}
