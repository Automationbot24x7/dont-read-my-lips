// Turns a recorded show (started with --keep) into small files for the browser version:
//   node tools/tape.mjs <folder with tape.json and take-*.wav> <out folder> [ffmpeg] [label] [--film]
// With --film the pulse wave and the face points come along, for a film made on this computer (tools/film).
// Both voices are pitch shifted. They may still be recognisable. Listen and get permission before publishing.
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { Voice, RATE } from '../src/voice/voice.js';
import { fittings, playable, wav } from '../src/show/tape.js';
import exportsForWeb from './public-tape.js';
const [from, to, ffmpeg = 'ffmpeg', label = ''] = process.argv.slice(2).filter((a) => a !== '--film'),
  FILM = process.argv.includes('--film'),
  pre = fs
    .readdirSync(from)
    .find((f) => f.endsWith('tape.json'))
    .replace(/tape\.json$/, ''),
  whole = JSON.parse(fs.readFileSync(path.join(from, pre + 'tape.json'), 'utf8')),
  tape = playable(whole),
  begin = tape.marks?.show;
if (!Number.isFinite(begin) || !tape.takes.length) throw new Error('This recording did not reach the stage.');
if (!FILM && !label.trim()) throw new Error('Add a truthful label describing the recorded or simulated performance.');
if (fs.existsSync(to) && fs.readdirSync(to).length) throw new Error('Choose a new, empty export folder.');
fs.mkdirSync(to, { recursive: true });
const v = new Voice();
if (FILM) {
  tape.room = fittings(whole);
  // Old recordings did not distinguish a visible chest from the bottom edge of the picture.
  if (!tape.respiration) tape.chest = [];
  delete tape.breath;
  delete tape.hrv;
}
for (const t of [...(tape.room || []), ...tape.takes]) {
  if (!/^take-\d{2,3}$/.test(t.clip)) throw new Error('Unexpected clip filename.');
  const b = fs.readFileSync(path.join(from, pre + t.clip + '.wav')),
    n = (b.length - 44) / 2,
    x = new Float32Array(n);
  for (let i = 0; i < n; i++) x[i] = b.readInt16LE(44 + i * 2) / 32768;
  // silence before and after stays, so mouth and voice keep together; the room's hiss goes
  const y = v.changed(x, t.who === 'viv' ? tape.ratio : 0.9),
    tmp = path.join(to, t.clip + '.wav');
  try {
    fs.writeFileSync(tmp, wav(y));
    execFileSync(
      ffmpeg,
      [
        '-y',
        '-v',
        'error',
        '-i',
        tmp,
        '-af',
        'afftdn=nf=-38,highpass=f=90',
        '-ac',
        '1',
        '-ar',
        String(RATE),
        '-b:a',
        '64k',
        path.join(to, t.clip + '.mp3'),
      ],
      { windowsHide: true },
    );
  } finally {
    fs.rmSync(tmp, { force: true });
  }
  delete t.got;
}
tape.label = label;
if (FILM) fs.copyFileSync(path.join(from, pre + 'points.bin'), path.join(to, 'points.bin'));
else for (const k of ['when', 'wave', 'points', 'mood', 'fit']) delete tape[k]; // only for the film machine, never for the web
const r = (v) => (v == null ? null : +v.toFixed(2)),
  mid = (a = []) => {
    const s = [...a].sort((p, q) => p - q);
    return s.length ? s[s.length >> 1] : null;
  };
tape.rest = r(tape.rest);
tape.limit = r(tape.limit);
tape.ratio = r(tape.ratio);
tape.proof = {
  still: mid(tape.proof?.still),
  moving: mid(tape.proof?.moving),
  n: [tape.proof?.still?.length || 0, tape.proof?.moving?.length || 0],
};
fs.writeFileSync(path.join(to, 'tape.json'), JSON.stringify(FILM ? tape : exportsForWeb.publicTape(tape)));
if (!FILM) exportsForWeb.browserFiles(to);
console.log(
  tape.takes
    .map(
      (t) =>
        `${t.n} ${t.who} ${t.seconds}s ${t.slips?.length ? 'SLIP at ' + t.slips.join(', ') : ''} | ${t.text} | ${t.heard ?? '-'}`,
    )
    .join('\n'),
);
const kb = fs.readdirSync(to).reduce((s, f) => s + fs.statSync(path.join(to, f)).size, 0) / 1024;
console.log(tape.frames.length, 'readings,', Math.round(kb), 'KB in all');
