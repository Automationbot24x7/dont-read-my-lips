'use strict';
// Runs before the page: gives it a clock of its own that only moves when the film machine says so.
let now = 0,
  id = 1,
  seed = 20261227;
const start = 1798200000000,
  timers = new Map(),
  rafs = new Map(),
  real = {
    raf: window.requestAnimationFrame.bind(window),
    timeout: window.setTimeout.bind(window),
    perf: performance.now.bind(performance),
  };
Math.random = () => (seed = (seed * 48271) % 2147483647) / 2147483647;
performance.now = () => now;
Date.now = () => start + now;
window.setTimeout = (f, ms = 0, ...a) => {
  timers.set(id, { at: now + Math.max(0, +ms || 0), f: () => f(...a) });
  return id++;
};
window.clearTimeout = window.clearInterval = (i) => {
  timers.delete(i);
};
window.setInterval = (f, ms = 0, ...a) => {
  timers.set(id, { at: now + Math.max(4, +ms), every: Math.max(4, +ms), f: () => f(...a) });
  return id++;
};
window.requestAnimationFrame = (f) => {
  rafs.set(id, f);
  return id++;
};
window.cancelAnimationFrame = (i) => {
  rafs.delete(i);
};
const breath = new MessageChannel(),
  waiting = [];
breath.port1.onmessage = () => waiting.shift()?.();
const macrotask = () =>
  new Promise((r) => {
    waiting.push(r);
    breath.port2.postMessage(0);
  });
// Loading and decoding take real time. The clock waits for them, so every run is the same run, picture for picture.
let pending = 0;
const track = (p) => {
    pending++;
    const done = () => {
      pending--;
    };
    p.then(done, done);
    return p;
  },
  hold = (o, k) => {
    const f = o[k];
    o[k] = function (...a) {
      return track(f.apply(this, a));
    };
  };
hold(window, 'fetch');
hold(window, 'createImageBitmap');
for (const k of ['arrayBuffer', 'json', 'text', 'blob']) hold(Response.prototype, k);
hold(FontFace.prototype, 'load');
hold(HTMLImageElement.prototype, 'decode');
hold(BaseAudioContext.prototype, 'decodeAudioData');
hold(Blob.prototype, 'arrayBuffer');
const blob = HTMLCanvasElement.prototype.toBlob;
HTMLCanvasElement.prototype.toBlob = function (f, ...a) {
  pending++;
  blob.call(
    this,
    (b) => {
      pending--;
      f(b);
    },
    ...a,
  );
};
const quiet = async () => {
  do await macrotask();
  while (pending || (await macrotask(), pending));
};
const seen = new WeakSet();
window.__film = {
  real,
  get now() {
    return now;
  },
  seed: (s) => {
    seed = s;
  },
  jump: (t) => {
    now = t;
  },
  async step(ms) {
    now += ms;
    for (let n = 0; n < 200; n++) {
      const due = [...timers].filter(([, t]) => t.at <= now).sort((a, b) => a[1].at - b[1].at)[0];
      if (!due) break;
      const [k, t] = due;
      if (t.every) t.at += t.every;
      else timers.delete(k);
      t.f();
    }
    await quiet();
    const r = [...rafs.values()];
    rafs.clear();
    for (const f of r) f(now);
    await quiet();
    for (const a of document.getAnimations()) {
      if (!seen.has(a)) {
        seen.add(a);
        a.pause();
        a.currentTime = 0;
        continue;
      }
      const end = a.effect?.getComputedTiming().endTime ?? 0,
        t = (Number(a.currentTime) || 0) + ms;
      if (t >= end) {
        try {
          a.finish();
        } catch {
          a.currentTime = t;
        }
      } else a.currentTime = t;
    }
    await macrotask();
    return window.__filmState || null;
  },
  shown: () => new Promise((r) => real.raf(() => real.raf(() => r(true)))),
};
// Sound is written on the same clock and rendered in one go at the end.
window.__film.sound = (seconds) => {
  const c = new OfflineAudioContext(2, Math.ceil(seconds * 48000), 48000);
  let zero = 0;
  Object.defineProperties(c, {
    currentTime: { get: () => Math.max(0, (now - zero) / 1000) },
    state: { get: () => 'running' },
  });
  c.resume = c.suspend = c.close = async () => {};
  c.zero = () => {
    zero = now;
  };
  window.AudioContext = function () {
    return c;
  };
  return c;
};
