'use strict';
// Only these numbers, lines, verdicts and pitched clips belong to the audience.
// A film folder (raw points) or a recording folder (voice, SDK data) must fail closed.
const fs = require('node:fs');
const path = require('node:path');
const { isDeepStrictEqual } = require('node:util');
const fields = (obj, names) =>
  Object.fromEntries(
    names
      .split(' ')
      .filter((k) => obj[k] !== undefined)
      .map((k) => [k, obj[k]]),
  );
const takeKeys = 'n who id text final start seconds clip seen caught strain slips word heard share';
const safeName = /^take-\d{2,3}$/;
function numberRows(rows, length) {
  return (
    Array.isArray(rows) &&
    rows.every((row) => Array.isArray(row) && row.length === length && row.every(Number.isFinite))
  );
}
function publicTape(t) {
  const start = t.marks?.show;
  if (!Number.isFinite(start) || !t.takes?.length || !t.label?.trim())
    throw new Error('Expected a labelled performance with an opening and lines.');
  const frames = t.frames.filter((f) => f[0] >= start - 1);
  const pulse = (t.pulse || []).filter((f) => f[0] >= start - 1);
  if (!frames.length || !numberRows(frames, 14) || !numberRows(pulse, 2))
    throw new Error('Unexpected performance data.');
  const takes = t.takes.map((take) => {
    if (take.room || take.silent || take.again || !safeName.test(take.clip) || !['you', 'viv'].includes(take.who))
      throw new Error('Expected a completed stage line.');
    const k = fields(take, takeKeys);
    if (
      Object.entries(k).some(([name, v]) =>
        name === 'slips'
          ? !Array.isArray(v) || !v.every(Number.isFinite)
          : v != null && !['number', 'string', 'boolean'].includes(typeof v),
      )
    )
      throw new Error('Unexpected line data.');
    return k;
  });
  if (new Set(takes.map((t) => t.clip)).size !== takes.length) throw new Error('Duplicate clips.');
  const settings = fields(t, 'version delay rest ratio limit label');
  if (Object.values(settings).some((v) => v != null && !['string', 'number'].includes(typeof v)))
    throw new Error('Unexpected settings.');
  return {
    ...settings,
    // Show-relative cue times only. The straight-face routine seeks twice.
    marks: {
      show: start,
      ...Object.fromEntries(['lesson', 'teeth'].filter((k) => Number.isFinite(t.marks[k])).map((k) => [k, t.marks[k]])),
    },
    frames,
    pulse,
    takes,
    lesson: t.lesson ? { after: Number.isFinite(t.lesson.after) ? t.lesson.after : null } : null,
    remarks: (t.remarks || []).map(({ n, line }) => ({ n: Number(n), line: String(line) })),
  };
}
function browserFiles(dir) {
  const src = path.join(dir, 'tape.json');
  const files = fs.readdirSync(dir, { withFileTypes: true });
  if (files.some((f) => !f.isFile() || (f.name !== 'tape.json' && !/^take-\d{2,3}\.mp3$/.test(f.name))))
    throw new Error('Private files found. Use tools/tape.mjs without --film in an empty folder.');
  const t = JSON.parse(fs.readFileSync(src, 'utf8'));
  if (!isDeepStrictEqual(t, publicTape(t))) throw new Error('Unrecognised tape fields. Export a browser tape first.');
  const expected = ['tape.json', ...t.takes.map((k) => k.clip + '.mp3')];
  if (!isDeepStrictEqual(files.map((f) => f.name).sort(), [...expected].sort()))
    throw new Error('Missing or extra clips.');
  return expected;
}
module.exports = { browserFiles, publicTape };
