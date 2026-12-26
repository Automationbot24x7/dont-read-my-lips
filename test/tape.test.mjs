// Test the public boundary with the supplied simulated fixture, never a private performance.
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import web from '../tools/public-tape.js';
import { TapePerformer, scriptOf } from '../src/show/tape.js';

const base = 'web/tape';
const reference = JSON.parse(fs.readFileSync(path.join(base, 'tape.json')));
const privateData = {
  ...reference,
  when: [123456],
  wave: [[1, 2, 3]],
  points: 478,
  chest: [[1, 1]],
  hrv: 2,
  mood: [{}],
  recording: 'private',
  respiration: [[1, 15, true]],
  room: [],
  fit: {},
  takes: reference.takes.map((k) => ({ ...k, got: ['raw'], debug: 'sensitive' })),
};
assert.deepEqual(web.publicTape(privateData), reference);
assert.equal(web.browserFiles(base).length, reference.takes.length + 1);
assert.throws(() => web.publicTape({ ...reference, frames: [[reference.marks.show, 1, 2, 'secret']] }));
assert.throws(() => web.publicTape({ ...reference, takes: [{ ...reference.takes[0], clip: '../input' }] }));
assert.throws(() => web.publicTape({ ...reference, takes: [{ ...reference.takes[0], room: 'normal' }] }));
assert.throws(() => web.publicTape({ ...reference, takes: [{ ...reference.takes[0], heard: { audio: [] } }] }));
assert.throws(() => web.publicTape({ ...reference, label: ' ' }));
assert.throws(() => web.publicTape({ ...reference, takes: [] }));
assert.ok(reference.marks.lesson && reference.marks.teeth);
const actor = new TapePerformer(reference);
for (const at of [reference.marks.show, reference.marks.lesson, reference.marks.teeth]) {
  actor.cue(at, 0);
  actor.tick(0.04);
  assert.ok(actor.at > at && Number.isFinite(actor.pose.jaw));
}
assert.throws(() => actor.cue(undefined));
assert.ok(scriptOf(reference).some((line) => line.from === 'pulse'));
const noPulse = new TapePerformer({ ...reference, pulse: [] });
noPulse.tick(0.05);
assert.equal(noPulse.now, null);
assert.equal(noPulse.breath, null);
let caught = 0;
noPulse.on('caught', () => caught++);
for (const line of reference.takes) {
  noPulse.cue(line.start);
  for (let s = 0; s < line.seconds + 0.25; s += 1 / 60) noPulse.tick(1 / 60);
}
assert.equal(
  caught,
  reference.takes.reduce((n, k) => n + k.slips.length, 0),
);
fs.mkdirSync('_lab', { recursive: true });
const dir = fs.mkdtempSync(path.join('_lab', 'export-'));
try {
  for (const name of web.browserFiles(base))
    fs.writeFileSync(path.join(dir, name), name === 'tape.json' ? JSON.stringify(reference) : 'fixture');
  web.browserFiles(dir);
  for (const name of ['points.bin', 'voice.wav', 'engine.ssm', 'take-97.mp3', 'notes.jsonl']) {
    const extra = path.join(dir, name);
    fs.writeFileSync(extra, 'private');
    assert.throws(() => web.browserFiles(dir));
    fs.unlinkSync(extra);
  }
  fs.writeFileSync(path.join(dir, 'tape.json'), JSON.stringify(privateData));
  assert.throws(() => web.browserFiles(dir));
} finally {
  for (const name of fs.readdirSync(dir)) fs.unlinkSync(path.join(dir, name));
  fs.rmdirSync(dir);
}
console.log('Recorded cues, no-pulse playback and public export checks passed');
