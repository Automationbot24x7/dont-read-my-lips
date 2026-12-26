// The real SDK wire format and the same path used by LiveBody, with invented numbers.
// No engine session, key, network, camera or microphone.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import renderer from '@smartspectra/node-sdk/renderer';
import messages from '@smartspectra/node-sdk/messages';
import { LiveBody, SHOW_METRICS } from '../src/signals/live.js';
import { Performer } from '../src/signals/performer.js';

const { MetricType: M } = renderer;
assert.deepEqual(
  new Set(SHOW_METRICS),
  new Set([
    M.FACE_LANDMARKS,
    M.BLINKING,
    M.TALKING,
    M.EXPRESSIONS,
    M.PULSE_RATE,
    M.ARTERIAL_PRESSURE_TRACE,
    M.CHEST_BREATHING,
    M.BREATHING_RATE,
  ]),
);
const body = new LiveBody({});
const p = new Performer(body);
const send = (m) => body.read(messages.decodeMetrics(messages.Metrics.encode(m).finish()));
const { points } = JSON.parse(fs.readFileSync(new URL('./face.json', import.meta.url)));
const value = Array.from({ length: points.length / 3 }, (_, i) => ({
  x: 480 + points[3 * i],
  y: 270 - points[3 * i + 1],
}));
send({ face: { landmarks: [{ value: value.slice(0, 200) }] } });
assert.equal(p.face, false);
send({
  face: {
    landmarks: [{ value }],
    talking: [{ detected: true }],
    expression: [{ scores: [{ type: 5, confidence: 87 }] }],
  },
});
assert.equal(p.points.length, 478);
assert.equal(p.sees, true);
assert.equal(p.grin, 0.87);
assert.ok(Number.isFinite(p.pose.jaw));
send({
  cardio: {
    pulseRate: [
      { value: 73, stable: false },
      { value: 300, stable: true },
    ],
  },
});
assert.equal(p.now, null);
send({ cardio: { pulseRate: [{ value: 80, stable: true, confidence: 95 }], arterialPressureTrace: [{ value: 0.5 }] } });
assert.equal(p.now, 80);
assert.equal(p.trace[0][1], 0.5);
assert.equal(p.rest(), 80);
p.pulseAt -= 6100;
assert.equal(p.now, null);
assert.equal(p.recent, 80);
p.pulseAt -= 8100;
assert.equal(p.recent, null);
const breath = { breathing: { rate: [{ value: 12, stable: true }] } };
p.room = 0.45;
send(breath);
assert.equal(p.breath, null);
p.room = 1.4;
send({ breathing: { rate: [{ value: 12, stable: false }] } });
assert.equal(p.breath, null);
send(breath);
assert.equal(p.breath, 12);
p.breathAt -= 10100;
assert.equal(p.breath, null);
console.log('SDK decoder, landmark input, confidence and freshness gates passed');
