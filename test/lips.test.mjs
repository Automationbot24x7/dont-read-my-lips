// The lip meter against a face made of numbers: it turns, nods and trembles like a person in front of a webcam.
import { features } from '../src/signals/face.js';
import { Heckler, LipMeter } from '../src/signals/lips.js';

let seed = 7;
const rnd = () => (seed = (seed * 48271) % 2147483647) / 2147483647 - 0.5;
// The points the meter looks at, on a head about two units high. x to the side, y up, z towards the camera.
const HEAD = {
  10: [0, 0.95, 0.45],
  168: [0, 0.27, 0.95],
  1: [0, -0.05, 1.25],
  152: [0, -0.95, 0.65],
  234: [-0.78, 0, 0],
  454: [0.78, 0, 0],
  105: [-0.32, 0.42, 0.85],
  334: [0.32, 0.42, 0.85],
  33: [-0.46, 0.22, 0.65],
  133: [-0.18, 0.2, 0.8],
  159: [-0.32, 0.26, 0.8],
  145: [-0.32, 0.17, 0.8],
  468: [-0.32, 0.215, 0.82],
  263: [0.46, 0.22, 0.65],
  362: [0.18, 0.2, 0.8],
  386: [0.32, 0.26, 0.8],
  374: [0.32, 0.17, 0.8],
  473: [0.32, 0.215, 0.82],
  61: [-0.24, -0.45, 0.8],
  291: [0.24, -0.45, 0.8],
  0: [0, -0.37, 0.98],
  13: [0, -0.43, 0.96],
  82: [-0.08, -0.43, 0.95],
  312: [0.08, -0.43, 0.95],
  14: [0, -0.45, 0.95],
  87: [-0.08, -0.45, 0.94],
  317: [0.08, -0.45, 0.94],
  17: [0, -0.55, 0.92],
};
const LOWER = new Set(['14', '87', '317', '17', '152']);
// One picture of that head. `open` moves the lower lip and the chin, everything else moves all points.
function picture({ yaw = 0, nod = 0, open = 0, near = 1 }) {
  const p = Array.from({ length: 478 }, () => ({ x: 480, y: 270 })),
    [cy, sy, cn, sn] = [Math.cos(yaw), Math.sin(yaw), Math.cos(nod), Math.sin(nod)];
  for (const [k, [x, y0, z]] of Object.entries(HEAD)) {
    const y = y0 - (LOWER.has(k) ? open * 0.3 : 0),
      a = x * cy + z * sy,
      b = z * cy - x * sy,
      c = y * cn - b * sn,
      d = b * cn + y * sn,
      s = (150 * near) / (1 - d * 0.12);
    p[k] = { x: 480 + a * s + rnd() * 0.35, y: 270 - c * s + rnd() * 0.35 };
  }
  return p;
}
const look = (t) => ({ yaw: 0.2 * Math.sin(t * 1.6), nod: 0.09 * Math.sin(t * 2.1 + 1) }),
  turn = (t) => ({
    yaw: 0.28 * Math.sin(t * 1.7),
    nod: 0.14 * Math.sin(t * 2.3 + 1),
    near: 1 + 0.05 * Math.sin(t * 0.9),
  }),
  sway = (t) => ({ yaw: 0.1 * Math.sin(t * 1.3), nod: 0.05 * Math.sin(t * 1.9 + 1) }),
  chat = (t) => 0.22 * Math.max(0, Math.sin(t * 21) + 0.4 * Math.sin(t * 13));

// A whole dressing room: play at the mirror, sit still, the sentence twice, then a line on stage. The voice starts half a second into a take.
function evening({ faces = false, slip = false } = {}) {
  const m = new LipMeter(),
    h = new Heckler({ need: 0.16, rest: 1.2 }),
    take = () => ({ raw: [], band: [] });
  let t = 0;
  const go = (seconds, pose, { quiet = false, into, listening = false } = {}) => {
    const caught = [],
      from = t;
    for (; t < from + seconds; t += 1 / 30) {
      const p = picture(pose(t - from, t)),
        r = m.push(p, t, features(p, 960), quiet);
      if (into && t - from > 0.5) {
        into.raw.push(r.raw);
        into.band.push(r.band);
      }
      if (h.push(r.move, m.limit, t, listening && t - from > 0.5).caught) caught.push(+(t - from).toFixed(2));
    }
    return caught;
  };
  const grin = (u) => (faces ? 0.9 * Math.max(0, Math.sin(u * 2.4)) ** 3 : 0),
    rest = take(),
    normal = take(),
    still = take();
  go(7, (u, w) => ({ ...turn(w), nod: turn(w).nod + 0.12 * grin(u), open: grin(u) }), { quiet: true });
  go(5, () => ({}), { quiet: true, into: rest });
  m.learnRest(rest.band.slice(10));
  const read = () => go(2.5, (u, w) => sway(w), { quiet: true });
  read();
  go(3, (u, w) => ({ ...sway(w), open: chat(u) }), { into: normal });
  read();
  go(3, (u, w) => ({ ...sway(w), open: 0.06 }), { into: still });
  const limit = m.setLimit(still.raw, normal.raw);
  read();
  return {
    ...limit,
    caught: go(6, (u, w) => ({ ...look(w), open: 0.06 + (slip && u > 2 && u < 2.5 ? chat(u) : 0) }), {
      listening: true,
    }),
  };
}

let bad = 0;
const check = (name, ok, more) => {
    console.log(ok ? 'ok  ' : 'BAD ', name, more);
    if (!ok) bad++;
  },
  n = (v) => v.toFixed(1);
const clean = evening(),
  slipped = evening({ slip: true }),
  fun = evening({ faces: true }),
  both = evening({ faces: true, slip: true });
check(
  'still lips and talking are far apart',
  clean.clear && clean.normal > clean.still * 2.5,
  `${n(clean.still)} against ${n(clean.normal)}, limit ${n(clean.limit)}`,
);
check('a turning, nodding head is not a slip', clean.caught.length === 0, clean.caught.join(' '));
check(
  'half a second of talking is a slip',
  slipped.caught.length === 1 && slipped.caught[0] > 2 && slipped.caught[0] < 2.6,
  `at ${slipped.caught.join(' ')} s, the lips moved at 2 s`,
);
check(
  'pulling faces at the mirror changes nothing',
  fun.clear && fun.caught.length === 0 && both.caught.length === 1,
  `${n(fun.still)} against ${n(fun.normal)}, ${fun.caught.length} false`,
);
// a real person in front of a laptop moves the lips much less than the face made of numbers
const quiet = new LipMeter().setLimit(Array(50).fill(0.84), Array(50).fill(2.68)),
  fidget = new LipMeter().setLimit(Array(50).fill(0.3), Array(50).fill(0.9)); // moved while the noise was learned
check(
  'somebody who hardly moves the lips gets a limit below the normal way of talking',
  quiet.limit > 1.5 && quiet.limit < 2 && fidget.limit > 0.45 && fidget.limit < 0.7,
  `${n(quiet.limit)} and ${n(fidget.limit)}`,
);
console.log(bad ? 'lips FAILED' : 'lips ok');
process.exit(bad ? 1 : 0);
