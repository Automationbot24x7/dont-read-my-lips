import assert from 'node:assert/strict';
import messages from '@smartspectra/node-sdk/messages';
import { verifyFrames } from '../tools/verify.mjs';

// Two invented samples, one repeated. No recorded faces are needed for this test.
const points = 478;
function sample(n) {
  const value = Array.from({ length: points }, (_, i) => ({ x: 10 + n + i / 4, y: 8 + i / 16 }));
  const bytes = messages.Metrics.encode({ face: { landmarks: [{ value }] } }).finish();
  const header = Buffer.alloc(12);
  header.writeUInt32LE(bytes.length);
  const frame = Buffer.alloc(4 * points);
  value.forEach(({ x, y }, i) => {
    frame.writeInt16LE(x * 16, i * 4);
    frame.writeInt16LE(y * 16, i * 4 + 2);
  });
  return { frame, packet: Buffer.concat([header, bytes]) };
}
const a = sample(1),
  b = sample(2);
const fixture = {
  tape: { points, frames: [[], [], []] },
  reel: Buffer.concat([a.frame, a.frame, b.frame]),
  packets: Buffer.concat([b.packet, a.packet, a.packet, b.packet]),
};
assert.deepEqual(verifyFrames(fixture), { packets: 4, faces: 4, points, frames: 3, matched: 3, missing: 0 });
const different = Buffer.from(fixture.reel);
different[0] ^= 1;
assert.equal(verifyFrames({ ...fixture, reel: different }).missing, 1);
assert.equal(verifyFrames({ ...fixture, packets: Buffer.concat([a.packet, b.packet, b.packet]) }).missing, 1);
assert.throws(() => verifyFrames({ ...fixture, packets: fixture.packets.subarray(0, -1) }), /Incomplete SDK packet/);
assert.throws(() => verifyFrames({ ...fixture, packets: Buffer.alloc(8) }), /Incomplete packet header/);
assert.throws(() => verifyFrames({ ...fixture, reel: Buffer.alloc(8) }), /matching face track/);
console.log('Saved frame, repeated frame and truncated packet checks passed');
