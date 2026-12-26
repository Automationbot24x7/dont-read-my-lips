// Gets the webcam to a steady 30 pictures a second, bright enough to read, before the engine starts.
//
// In a dim room most webcams slow down to collect more light, and the engine stops below about 25 a
// second. So: look first, then ask the camera for a short exposure, then ask the player for a lamp. In direct sun it
// is the other way round: the face is white, so the exposure gets shorter still, or the player is asked for some shade.

const GOOD_FPS = 26.5;
const GOOD_LIGHT = 50; // mean brightness of the middle of the picture, 0 to 255
const FLOOR_LIGHT = 20; // below this even an explicit override cannot start a session
const WHITE = 225; // washed out: direct sun on the face
const BRIGHT = 85; // slow although it is this bright: the computer is busy, not the room dark
const LONGEST = 312.5; // 1/32 second in the camera's unit of 0.1 ms, the longest that fits 30 a second

const wait = (ms) => new Promise((r) => setTimeout(r, ms));

// The longest exposure that still fits 30 pictures a second, if this camera lets us choose one.
function shortExposure(caps) {
  const modes = caps?.exposureMode,
    time = caps?.exposureTime;
  if (!Array.isArray(modes) || !modes.includes('manual') || !(time?.max > 0)) return null;
  if ((time.min || 0) > LONGEST * 1.05) return null;
  return Math.min(LONGEST, time.max);
}

// Recheck the last complete measurement when a button is pressed. A lamp can go out
// between drawing the button and acting on the click.
function lightState({ fps, light }) {
  const white = light > WHITE,
    slow = fps < GOOD_FPS,
    busy = slow && light >= BRIGHT && !white;
  return {
    fps,
    light,
    white,
    slow,
    busy,
    ready: !slow && light >= GOOD_LIGHT && !white,
    canOverride: fps > 0 && light >= FLOOR_LIGHT && !white,
  };
}

// Only the brightness of the centre goes to the meter. Never show a preview.
async function tune(cam, ui = {}) {
  const steps = [];
  const cancelled = () => ui.signal?.aborted || ui.closed?.();
  const stopped = { ok: false, closed: true, steps };
  const read = async (ms) => {
    const m = await cam.measure(ms, ui.sample, ui.signal);
    if (!cancelled()) ui.sample?.(m.light);
    return m;
  };
  const keep = (name, m) => {
    if (steps.length < 40) steps.push({ name, fps: +m.fps.toFixed(1), light: Math.round(m.light) });
    return m;
  };
  await cam.wait(900); // let the automatic exposure settle
  if (cancelled()) return stopped;
  let m = keep('automatic', await read(1300)),
    how = 'automatic',
    time = null, // the exposure we chose, null while the camera decides
    longest = shortExposure(cam.caps());
  const white = () => m.light > WHITE,
    enough = () => lightState(m).ready;
  if (cancelled()) return stopped;
  if (enough()) return { ok: true, how, steps };

  const expose = async (t) => {
    try {
      await cam.apply({ exposureMode: 'manual', exposureTime: t });
    } catch (e) {
      steps.push({ name: 'short exposure refused', why: String(e?.message || e) });
      longest = null;
      return false;
    }
    time = t;
    how = 'short exposure';
    await cam.wait(700);
    if (cancelled()) return false;
    m = keep(how, await read(900));
    return !cancelled();
  };
  // One step towards a picture that is neither white nor black. False when there is nothing left to try.
  const adjust = async () => {
    if (cancelled() || longest == null) return false;
    const now = time ?? longest,
      least = Math.max(1, cam.caps()?.exposureTime?.min || 0),
      next = white() ? Math.max(least, now / 8) : m.light < GOOD_LIGHT ? Math.min(longest, now * 4) : time;
    return next !== time && (await expose(next));
  };

  if (!white()) {
    if (m.light < BRIGHT + 30) ui.brighten?.(); // a bright screen is a small lamp
    if (longest == null || !(await expose(longest))) {
      if (cancelled()) return stopped;
      await cam.wait(700);
      if (cancelled()) return stopped;
      m = keep(how, await read(1100));
    }
  }
  for (let n = 0; n < 4 && white() && (await adjust()); n++); // in the sun: shorter and shorter

  for (let good = enough() ? 2 : 0, waited = 0, busyFor = 0; good < 2;) {
    if (cancelled()) return stopped;
    const state = lightState(m);
    if (ui.forced?.() && state.canOverride) {
      keep('player continued', m);
      return { ok: true, forced: true, slow: state.slow, how, steps };
    }
    // Time spent in the dark does not count as a busy, well-lit camera.
    busyFor = state.busy && state.canOverride ? busyFor + 0.65 : 0;
    if (busyFor > 6) {
      keep('slow but bright', m);
      return { ok: true, busy: true, slow: true, how, steps };
    }
    // The camera tries first. The player is asked when it has nothing left to try, or when it takes too long.
    const tries = !enough() && (white() || m.light < GOOD_LIGHT) && (await adjust());
    if (cancelled()) return stopped;
    if (enough()) ui.settling?.();
    else if (!tries || waited > 5) ui.ask?.({ ...lightState(m), waited });
    if (!tries) m = await read(650);
    waited += tries ? 1.6 : 0.65;
    good = enough() ? good + 1 : 0;
    if (good === 2) keep(how + ', better light', m);
  }
  return cancelled() ? stopped : { ok: true, how, steps };
}

async function openCamera() {
  const stream = await navigator.mediaDevices.getUserMedia({
    audio: false,
    video: { width: { ideal: 1280 }, height: { ideal: 720 }, frameRate: { ideal: 30 }, facingMode: { ideal: 'user' } },
  });
  const track = stream.getVideoTracks()[0];
  const caps = () => (track.getCapabilities ? track.getCapabilities() : {});
  return {
    stream,
    track,
    caps,
    wait,
    measure: (ms, sample, signal) => measure(track, ms, sample, signal),
    apply: (s) =>
      track.applyConstraints({
        width: { ideal: 1280 },
        height: { ideal: 720 },
        frameRate: { ideal: 30 },
        advanced: [s],
      }),
    stop: () => stream.getTracks().forEach((t) => t.stop()),
  };
}

// Counts the pictures that really arrive and how bright the middle of them is.
async function measure(track, ms, sample, signal) {
  const copy = track.clone();
  const reader = new MediaStreamTrackProcessor({ track: copy }).readable.getReader();
  const g = new OffscreenCanvas(16, 9).getContext('2d', { willReadFrequently: true });
  g.imageSmoothingQuality = 'high';
  const times = [],
    lights = [],
    end = performance.now() + ms;
  const release = () => {
    copy.stop();
    reader.cancel().catch(() => {});
  };
  signal?.addEventListener('abort', release, { once: true });
  try {
    while (!signal?.aborted && performance.now() < end) {
      const r = await Promise.race([reader.read(), wait(1200)]);
      if (!r || r.done) break;
      try {
        times.push(r.value.timestamp);
        if (times.length % 4 === 1) {
          g.drawImage(r.value, 0, 0, 16, 9);
          const px = g.getImageData(5, 2, 6, 5).data;
          let s = 0;
          for (let i = 0; i < px.length; i += 4) s += 0.299 * px[i] + 0.587 * px[i + 1] + 0.114 * px[i + 2];
          lights.push(s / (px.length / 4));
          sample?.(lights.at(-1));
        }
      } finally {
        r.value.close();
      }
    }
  } finally {
    signal?.removeEventListener('abort', release);
    release();
  }
  const span = times.length > 1 ? (times[times.length - 1] - times[0]) / 1e6 : 0;
  const tail = lights.slice(-3),
    latest = tail.at(-1);
  return {
    fps: span > 0 ? (times.length - 1) / span : 0,
    // A jump from blown highlights to darkness can average to "perfect light".
    light: !tail.length
      ? 0
      : latest < FLOOR_LIGHT || latest > WHITE
        ? latest
        : tail.reduce((a, b) => a + b, 0) / tail.length,
  };
}

// A picture for the engine: an exact copy with its own time, and with a plain grey strip under it, `share` of its height.
//
// The time needs a real copy: Chromium passes a picture on with the time the camera gave it, whatever time a new
// VideoFrame around it says.
//
// The strip is for the heart. As soon as the shoulders leave the picture, even for a tenth of a second, the engine
// drops the pulse and needs another twelve seconds to find it again. At a laptop the shoulders are always at the lower
// edge. The strip gives them room. Not a single pixel of the camera's picture changes. Takes about a millisecond.
const PLANES = {
  // for every plane: bytes of a row, rows, both as a share of the width and the height, and the grey
  I420: [[1, 1, 80], [0.5, 0.5, 128], [0.5, 0.5, 128]], // prettier-ignore
  NV12: [[1, 1, 80], [1, 0.5, 128]], // prettier-ignore
  RGBA: [[4, 1]],
  RGBX: [[4, 1]],
  BGRA: [[4, 1]],
  BGRX: [[4, 1]],
};
let empty = null; // one empty picture, ready to be copied
async function picture(frame, timestamp, share = 0) {
  const { width, height } = frame.visibleRect,
    { format, colorSpace } = frame,
    planes = width % 2 || height % 2 ? null : PLANES[format],
    tall = height + 2 * Math.round((height * share) / 2);
  if (!planes) {
    const c = new OffscreenCanvas(width, tall),
      g = c.getContext('2d', { alpha: false });
    g.fillStyle = '#4a4a4a';
    g.fillRect(0, 0, width, tall);
    g.drawImage(frame, 0, 0, width, height);
    return new VideoFrame(c, { timestamp });
  }
  const name = [format, width, tall].join();
  if (empty?.name !== name) {
    let offset = 0;
    const layout = planes.map(([w, h]) => {
      const at = { offset, stride: width * w };
      offset += width * w * tall * h;
      return at;
    });
    const data = new Uint8Array(offset);
    if (planes.length === 1) new Uint32Array(data.buffer).fill(0xff4a4a4a);
    else planes.forEach(([, , grey], i) => data.fill(grey, layout[i].offset, layout[i + 1]?.offset));
    empty = { name, layout, data };
  }
  const { layout } = empty,
    data = empty.data.slice();
  await frame.copyTo(data, { layout });
  return new VideoFrame(data, {
    format,
    colorSpace,
    codedWidth: width,
    codedHeight: tall,
    layout,
    timestamp,
    transfer: [data.buffer],
  });
}

// Keeps the pictures coming at 30 a second. Every real picture goes straight through with its own
// time. Only when the camera is late is the newest one sent again, so a slow moment does not stop
// the engine. Pulse and lips change slowly enough for that.
function steady(track, { fps = 30, flow = null, width = 0, height = 0, below = 0 } = {}) {
  const source = track.clone();
  if (width)
    source
      .applyConstraints({ width: { ideal: width }, height: { ideal: height }, frameRate: { ideal: fps } })
      .catch(() => {});
  const reader = new MediaStreamTrackProcessor({ track: source }).readable.getReader();
  const out = new MediaStreamTrackGenerator({ kind: 'video' });
  const writer = out.writable.getWriter();
  const step = 1e6 / fps,
    count = { real: 0, repeated: 0 };
  let last = null,
    sent = 0,
    sentAt = 0,
    repeating = false,
    on = true,
    line = Promise.resolve(); // copies take a moment, and the pictures have to stay in order
  const send = (frame, at, wall) => {
    sentAt = performance.now();
    at = Math.round(at);
    if (flow && !flow.allow(sentAt)) return;
    sent = at;
    flow?.came(at, wall);
    const own = frame.clone();
    line = line.then(async () => {
      try {
        if (own.timestamp === at && !below) return writer.write(own).catch(() => {});
        writer.write(await picture(own, at, below)).catch(() => {});
      } catch {
        // this one is lost, the next one comes in 33 ms
      }
      own.close();
    });
  };
  (async () => {
    while (on) {
      const r = await reader.read().catch(() => null);
      if (!r || r.done) break;
      last?.close();
      last = r.value;
      repeating = false;
      count.real++;
      const at = flow ? flow.time(last.timestamp, step) : last.timestamp;
      send(last, Math.max(at, sent + 1000), at >= sent + 1000 ? performance.timeOrigin + performance.now() : 0);
    }
  })();
  const timer = setInterval(() => {
    if (!last || performance.now() - sentAt < (step / 1000) * (repeating ? 0.98 : 1.35)) return;
    repeating = true;
    count.repeated++;
    send(last, sent + step);
  }, 6);
  return {
    stream: new MediaStream([out]),
    count,
    stop: () => {
      on = false;
      clearInterval(timer);
      reader.cancel().catch(() => {});
      writer.close().catch(() => {});
      source.stop();
      last?.close();
      last = null;
    },
  };
}

// Pictures are large. If the engine falls behind they would pile up in memory until the whole
// computer crawls, so only some may be on their way at once. ack() is called when one arrived.
// Usually there are two or three. Room for sixteen means that a busy moment of a few seconds only makes the
// answers late. A picture that is not sent counts against us: the engine stops when it gets too few.
//
// It also keeps the time. The engine sets its clock when it has finished reading its first picture, so its
// stamps run ahead by a tenth of a second or more, and lips have to be compared with a voice to the moment.
// Every stamp is the picture's own time plus one fixed number. The first picture goes alone, and the first
// answers tell which number it is.
//
// And it cuts. After a gap of two seconds the engine throws away every picture that follows, for good and without
// an error. A computer that freezes for a moment must not end the show, so a long gap is taken out like a cut in a
// film. Every piece between two cuts remembers when it really happened.
const LONG = 1.5e6; // microseconds
class Flow {
  constructor(most = 16) {
    this.most = most;
    this.now = 0;
    this.lastAck = 0;
    this.skipped = 0;
    this.acked = 0;
    this.sent = [];
    this.ahead = null;
    this.heard = 0; // when the engine last answered
    this.cut = 0; // microseconds taken out so far
    this.pieces = [{ from: -Infinity, base: Infinity }];
  }
  get cuts() {
    return this.pieces.length - 1;
  }
  // The time the engine gets to see for a picture that the camera took at `own`.
  time(own, step) {
    const last = this.sent.at(-1),
      at = own - this.cut;
    if (last == null || at - last < LONG) return at;
    // a little uneven, so that no two pairs of pictures are the same distance apart
    const next = last + step + 1000 * (this.pieces.length % 9);
    this.cut = own - next;
    this.pieces.push({ from: Math.round(next), base: Infinity });
    return next;
  }
  allow(t) {
    const most = this.ahead ? this.most : 1;
    if (this.now >= most && t - this.lastAck > 1000) {
      this.now = 0;
      this.lastAck = t;
    } // those got lost
    if (this.now >= most) {
      this.skipped++;
      return false;
    }
    if (!this.now) this.lastAck = Math.max(this.lastAck, t);
    this.now++;
    return true;
  }
  // `at` is the picture's own time in microseconds, `wall` the moment it came from the camera, in milliseconds since 1970.
  came(at, wall) {
    this.sent.push(at);
    if (this.sent.length > 300) this.sent.shift();
    const now = this.pieces.at(-1);
    if (wall) now.base = Math.min(now.base + 0.002, wall - at / 1000);
  }
  ack(t, stamp) {
    this.lastAck = this.heard = t;
    this.acked++;
    if (this.now) this.now--;
    if (!(stamp > 0)) return;
    if (!this.ahead) this.skipped = 0; // waiting for the first answer is not falling behind
    if (!this.ahead) this.ahead = this.sent.map((at) => stamp - at).reverse();
    else if (this.ahead.length > 1) {
      const left = this.ahead.filter((n) => this.sent.some((at) => Math.abs(at + n - stamp) < 3));
      if (left.length) this.ahead = left;
    }
  }
  // When the picture with this stamp came from the camera, in milliseconds since 1970.
  when(stamp) {
    if (!this.ahead) return stamp / 1000;
    const at = stamp - this.ahead[0],
      piece = this.pieces.findLast((p) => p.from <= at + 3 && p.base < Infinity);
    return piece ? at / 1000 + piece.base : stamp / 1000;
  }
}

export {
  Flow,
  tune,
  shortExposure,
  openCamera,
  measure,
  steady,
  picture,
  wait,
  GOOD_FPS,
  GOOD_LIGHT,
  WHITE,
  FLOOR_LIGHT,
  lightState,
};
