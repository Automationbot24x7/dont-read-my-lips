// Headphones and microphones by their names, as Windows and Chrome write them.
import assert from 'node:assert';
import { better, speaker, worn } from '../src/voice/devices.js';
const d = (kind, deviceId, label) => ({ kind, deviceId, label }),
  laptop = [
    d('audioinput', 'default', 'Default - Microphone Array (Realtek(R) Audio)'),
    d('audioinput', 'a', 'Microphone Array (Realtek(R) Audio)'),
    d('audiooutput', 'default', 'Default - Speakers (Realtek(R) Audio)'),
    d('audiooutput', 'b', 'Speakers (Realtek(R) Audio)'),
  ],
  wireless = [
    d('audioinput', 'default', 'Default - Headset (WH-1000XM4) (Bluetooth)'),
    d('audioinput', 'a', 'Microphone Array (Realtek(R) Audio)'),
    d('audioinput', 'c', 'Headset (WH-1000XM4) (Bluetooth)'),
    d('audiooutput', 'default', 'Default - Headphones (WH-1000XM4) (Bluetooth)'),
    d('audiooutput', 'b', 'Speakers (Realtek(R) Audio)'),
  ];
for (const name of [
  'Headphones (Galaxy Buds2)',
  'External Headphones',
  'AirPods Pro (Bluetooth)',
  'Earphones',
  'Headset',
])
  assert.ok(worn(name), name);
for (const name of ['Speakers (Realtek(R) Audio)', 'Speakers (JBL Flip 5) (Bluetooth)', 'LG ULTRAGEAR (NVIDIA)', ''])
  assert.ok(!worn(name), name);
assert.ok(!worn(speaker(laptop)));
assert.ok(worn(speaker(wireless)));
assert.equal(speaker([]), '', 'no names, no guess');
assert.equal(better(laptop, laptop[0].label), null);
assert.equal(better(wireless, wireless[0].label), 'a');
assert.equal(better(wireless, 'Headset (Galaxy Buds2)'), 'a');
assert.equal(better(wireless, 'Headset Microphone (Realtek(R) Audio)'), null, 'a wire is fast enough');
assert.equal(better(wireless.slice(2), wireless[2].label), null, 'without another microphone it stays');
console.log('devices ok');
