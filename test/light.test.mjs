// The light check on made-up cameras: a normal room, an evening room, a dark room, direct sun, a busy computer.
import assert from 'node:assert/strict';
import { shortExposure, tune, lightState } from '../src/signals/camera.js';

const FULL = { exposureMode: ['continuous', 'manual'], exposureTime: { min: 0.61, max: 1250, step: 0.61 } };
// room(t): how bright the picture would be with 1/16 second. By itself the camera aims at 110, never exposes shorter
// than 1/250 and slows down in the dark.
function camera({ room, caps, fps = 30 }) {
  let t = 0,
    own = null;
  const calls = [],
    seen = (exposure) => Math.min(255, room(t) * (exposure / 625)),
    look = () => {
      const auto = Math.min(667, Math.max(40, (110 / room(t)) * 625)),
        exposure = own ?? auto;
      return { fps: Math.min(fps, exposure > 330 ? 15 : 30), light: seen(exposure) };
    };
  return {
    calls,
    at: () => t,
    caps: () => caps,
    wait: async (ms) => void (t += ms / 1000),
    measure: async (ms) => {
      t += ms / 1000;
      return look();
    },
    apply: async (s) => {
      calls.push(s.exposureTime);
      if (!caps?.exposureTime) throw new Error('not supported');
      own = s.exposureTime;
    },
  };
}
let asked, lamp;
const ui = (more = {}) => {
  asked = [];
  lamp = 0;
  return { ask: (o) => asked.push(o), brighten: () => lamp++, ...more };
};

assert.equal(shortExposure(FULL), 312.5);
assert.equal(shortExposure({}), null);
assert.equal(shortExposure({ exposureMode: ['manual'], exposureTime: { min: 10, max: 100 } }), 100);

let r = await tune(camera({ room: () => 400, caps: FULL }), ui());
assert.ok(r.ok && r.how === 'automatic' && !asked.length && !lamp, 'a normal room starts at once');

r = await tune(camera({ room: () => 160, caps: FULL }), ui());
assert.ok(r.how === 'short exposure' && !asked.length && lamp === 1, 'an evening room only needs the short exposure');

let c = camera({ room: (t) => (t < 8 ? 40 : 300), caps: FULL });
r = await tune(c, ui());
assert.ok(
  asked.length > 3 && asked.every((a) => !a.white && !a.busy) && c.at() < 11,
  'a dark room waits for a lamp and goes on by itself',
);

c = camera({ room: () => 9000, caps: FULL });
r = await tune(c, ui());
assert.ok(
  r.ok && !asked.length && !lamp && r.steps.at(-1).light < 225,
  'direct sun: a very short exposure brings the face back',
);
assert.ok(c.at() < 7, 'and that does not take long');

c = camera({ room: (t) => (t < 6 ? 9000 : 500), caps: {} });
r = await tune(c, ui());
assert.ok(
  asked.length > 2 && asked.every((a) => a.white) && !c.calls.length,
  'a camera without a choice asks for shade',
);

c = camera({ room: (t) => (t < 5 ? 90000 : 200), caps: FULL });
r = await tune(c, ui());
assert.ok(r.ok && r.steps.at(-1).light >= 50 && c.at() < 14, 'out of the sun the exposure gets longer again');

let n = 0;
r = await tune(camera({ room: () => 60, caps: {} }), ui({ forced: () => ++n > 4 }));
assert.ok(r.forced && r.slow, 'the player can go on anyway');

r = await tune(camera({ room: () => 400, caps: {}, fps: 14 }), ui());
assert.ok(r.busy && r.slow && asked.length && asked.every((a) => a.busy), 'a busy computer is not called a dark room');
for (const [light, override, ready] of [
  [0, false, false],
  [6, false, false],
  [13, false, false],
  [19.99, false, false],
  [20, true, false],
  [49.9, true, false],
  [50, true, true],
  [225, true, true],
  [225.01, false, false],
  [254, false, false],
]) {
  const state = lightState({ light, fps: 30 });
  assert.equal(state.canOverride, override, 'override at ' + light);
  assert.equal(state.ready, ready, 'automatic start at ' + light);
}
assert.equal(lightState({ light: 100, fps: 0 }).canOverride, false, 'a missing camera cannot be overridden');
for (const light of [6, 13, 254]) {
  let count = 0,
    samples = [];
  const cam = camera({ room: () => 0, caps: {} });
  cam.measure = async () => ({ light, fps: 30 });
  const abort = new AbortController();
  r = await tune(
    cam,
    ui({
      signal: abort.signal,
      forced: () => true,
      sample: (v) => {
        if (++count > 26) abort.abort();
        samples.push(v);
      },
    }),
  );
  assert.ok(
    !r.ok && r.closed && asked.length > 15 && samples.every((x) => x === light),
    'bad light never starts ' + light,
  );
}
{
  const cam = camera({ room: () => 0, caps: {} });
  let i = 0;
  cam.measure = async () => ({ fps: 30, light: [28, 28, 6, 99, 99][i++] });
  r = await tune(cam, ui({ forced: () => i === 3 }));
  assert.ok(r.ok && !r.forced && i === 5, 'a stale click cannot pass a fresh dark reading');
}
{
  const cam = camera({ room: () => 0, caps: {} });
  let i = 0;
  cam.measure = async () => ({ fps: 18, light: ++i < 22 ? 6 : i === 22 ? 115 : 13 });
  r = await tune(cam, ui({ closed: () => i >= 31 }));
  assert.ok(r.closed && !r.ok, 'one bright sample on a busy laptop after darkness cannot start a session');
}
console.log('light ok');
