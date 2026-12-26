// Check a local --keep show against the SmartSpectra packets saved by the same run.
// This is an offline consistency check. No webcam, key, model or SDK session is needed.
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import messages from '@smartspectra/node-sdk/messages';
import { LiveBody } from '../src/signals/live.js';

export function verifyFrames({ tape, reel, packets }) {
  const count = tape.frames?.length;
  const points = tape.points;
  if (
    !Number.isInteger(count) ||
    count < 1 ||
    !Number.isInteger(points) ||
    points < 468 ||
    reel.length !== 4 * points * count
  )
    throw new Error('Expected a full recording with a matching face track.');

  // Count repeats too. A packet can arrive just before or after the recorder listens.
  // Older recordings may also have completed two independent writes in reverse order.
  // Compare whole frames at the recorder's 1/16-pixel precision, without requiring packet order.
  const wanted = new Map();
  const stride = points * 4;
  for (let start = 0; start < reel.length; start += stride) {
    const frame = reel.toString('base64', start, start + stride);
    wanted.set(frame, (wanted.get(frame) || 0) + 1);
  }
  const body = new LiveBody({});
  let matched = 0,
    faces = 0,
    total = 0;
  body.on('face', (values) => {
    faces++;
    if (values.length !== points) return;
    const packed = Buffer.alloc(stride);
    values.forEach(({ x, y }, i) => {
      if (!Number.isFinite(x) || !Number.isFinite(y)) throw new Error('Invalid face coordinate.');
      packed.writeInt16LE(Math.round(x * 16), 4 * i);
      packed.writeInt16LE(Math.round(y * 16), 4 * i + 2);
    });
    const key = packed.toString('base64');
    const copies = wanted.get(key);
    if (!copies) return;
    wanted.set(key, copies - 1);
    matched++;
  });
  for (let pos = 0; pos < packets.length;) {
    // Same header as keep:raw in main.js. Four bytes for size and eight for time.
    if (pos + 12 > packets.length) throw new Error('Incomplete packet header.');
    const size = packets.readUInt32LE(pos);
    pos += 12;
    if (pos + size > packets.length) throw new Error('Incomplete SDK packet.');
    body.read(messages.decodeMetrics(packets.subarray(pos, pos + size)));
    pos += size;
    total++;
  }
  return { packets: total, faces, points, frames: count, matched, missing: count - matched };
}
if (process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url) {
  const dir = process.argv[2];
  if (!dir) {
    console.error('Use node tools/verify.mjs _shows/SHOW on your own complete local recording.');
    process.exitCode = 1;
  } else {
    try {
      const read = (file) => fs.readFileSync(path.join(dir, file));
      const result = verifyFrames({
        tape: JSON.parse(read('tape.json')),
        reel: read('points.bin'),
        packets: read('engine.ssm'),
      });
      const { packets, faces, points, frames, matched, missing } = result;
      console.log(packets + ' packets, ' + faces + ' face samples, ' + points + ' points per saved frame.');
      console.log(matched + ' of ' + frames + ' saved face frames matched. ' + missing + ' missing.');
      if (missing) process.exitCode = 1;
    } catch {
      console.error(
        'The recording could not be checked. Use your full, private --keep folder after you exit the game.',
      );
      process.exitCode = 1;
    }
  }
}
