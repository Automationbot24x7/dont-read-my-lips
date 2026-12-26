// The engine stamps pictures with a clock that runs ahead. Flow has to find out by how much, whatever happens at the start.
import assert from 'node:assert/strict';
import { Flow } from '../src/signals/camera.js';

// A camera with its own clock and a little jitter, and an engine that wakes up late and reads its first picture slowly.
// Like the real one it never takes a picture again after a gap of two seconds.
function evening({ wakes, slow, keepsOne, regular, freezes = [] }) {
  const flow = new Flow(),
    own = 9e8,
    day = 1.79e12,
    truth = new Map(),
    wrong = [];
  let ahead = null,
    waiting = null,
    queue = [],
    ready = 0,
    seed = 7,
    before = null;
  const chance = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  for (let k = 0; k < 600; k++) {
    const shot = k * 33.333,
      comes = shot + 6 + chance() * 9,
      took = Math.round(own + shot * 1000 + (regular ? 0 : (chance() - 0.5) * 900));
    if (freezes.some(([from, to]) => comes > from && comes < to)) continue; // the whole computer is stuck
    const at = Math.round(flow.time(took, 33333));
    // answers that came back before this picture
    queue = queue.filter((q) => {
      if (q.back > comes) return true;
      flow.ack(q.back, q.stamp);
      if (flow.acked > 2) wrong.push(Math.abs(flow.when(q.stamp) - truth.get(q.at)));
      return false;
    });
    if (!flow.allow(comes)) continue; // the second answer settles it
    if (before != null) assert.ok(at > before && at - before < 2e6, `a gap of ${(at - before) / 1e6} s`);
    before = at;
    flow.came(at, day + comes);
    truth.set(at, day + comes);
    if (comes < wakes) {
      waiting = keepsOne ? at : null;
      continue;
    } // the engine is not reading yet
    for (const a of waiting == null ? [at] : [waiting, at]) {
      ready = Math.max(ready, comes) + (ahead == null ? slow : 12);
      if (ahead == null) ahead = Math.round((day + ready) * 1000) - a;
      queue.push({ at: a, stamp: a + ahead, back: ready + 15 });
    }
    waiting = null;
  }
  assert.ok(wrong.length > 200, 'enough pictures went through: ' + wrong.length);
  return Math.max(...wrong);
}
for (const [name, o] of Object.entries({
  'wakes at once': { wakes: 0, slow: 30 },
  'reads the first one slowly': { wakes: 0, slow: 260 },
  'wakes after two seconds': { wakes: 2300, slow: 180 },
  'finds an old picture first': { wakes: 2300, slow: 180, keepsOne: true },
  'a camera like clockwork': { wakes: 1700, slow: 120, keepsOne: true, regular: true },
  'freezes for three seconds': { wakes: 0, slow: 30, freezes: [[4000, 7000]] }, // prettier-ignore
  'freezes three times': { wakes: 900, slow: 90, freezes: [[2500, 4400], [6000, 9500], [11000, 11900]] }, // prettier-ignore
  'freezes while the engine wakes up': { wakes: 5200, slow: 200, keepsOne: true, freezes: [[1500, 4300]] }, // prettier-ignore
})) {
  const off = evening(o);
  assert.ok(off < 16, `${name}: ${off.toFixed(1)} ms off`);
}
console.log('clock ok');
