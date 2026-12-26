// Letters and lips: which letters a ventriloquist cannot say with still lips, what is said instead,
// and which word most likely gave the lips away.

// B, P, M, F, V and W need the lips. The trick is a neighbour that only needs the tongue.
export const TRICK = { b: 'd', p: 't', m: 'n', f: 'th', v: 'th', w: 'oo' };
export function isHard(text, i) {
  const c = text[i].toLowerCase(),
    next = (text[i + 1] || '').toLowerCase(),
    last = (text[i - 1] || '').toLowerCase();
  if (!(c in TRICK)) return false;
  if (c === 'p' && next === 'h') return true; // sounds like an F
  if (c === 'w' && (next === 'r' || 'oea'.includes(last || '-'))) return false; // wrong, how, few, saw: no lips
  if (c === 'b' && last === 'm' && !/[a-z]/.test(next)) return false; // lamb
  return c !== last; // a double letter counts once
}

// How long a word takes to say, counted in letters: a digit is a whole word ("96" is "ninety six") and a full stop is a breath.
const length = (word) =>
  word.length + 4 * (word.match(/\d/g) || []).length + (/[.!?]$/.test(word) ? 5 : /,$/.test(word) ? 2 : 0) + 1;
const total = (text) => text.split(/\s+/).reduce((s, w) => s + length(w), 0) - 6; // no breath after the last word
// How fast somebody said a line, in letters a second, within what people can do.
export const paceOf = (text, seconds) => Math.min(26, Math.max(7, total(text) / Math.max(0.5, seconds)));

// A breath is part of talking, a longer pause is not: the seconds more than that do not count as speaking time.
export const BREATH = 0.35;
export const rested = (clip, until = Infinity) =>
  (clip.rests || []).reduce((s, [at, more]) => s + (at <= until ? more : 0), 0);
// Is the line over? People stop for breath at a full stop. So a pause ends the line sooner when, at this player's pace, all
// of it can have been said, and later when a full stop is still waiting for its breath. If the crowd has already
// understood the last word, there is nothing to wait for.
//   spoken: seconds from the first sound to the last, without long pauses    quiet: seconds since then
//   breaths: long pauses so far
export function over(text, { spoken, quiet, breaths = 0, pace = 15, understood = false }) {
  if (understood) return quiet > 0.45;
  if (!text) return quiet > 0.75;
  const stops = (text.match(/[.!?](?=\s)/g) || []).length,
    part = (spoken * pace) / total(text);
  return quiet > Math.min(1.6, 0.75 + 3 * Math.max(0, (breaths < stops ? 1.1 : 0.85) - part));
}

// Two witnesses. The clock: people talk at a steady pace, so the time of the slip points at a word. And the speech
// model, which writes down what it heard up to a moment later. It knows about pauses, but it is bad at half a sentence:
// it may move the clock's word a little, and if the two are far apart, only the clock counts.
// The nearest word with a letter that needs lips is the one to blame, and rather an earlier one than one nobody has said yet.
//   seconds: from the first sound to the slip    pace: letters a second    heard: index of the last word understood, or -1
export function guiltyWord(text, seconds, pace = 15, heard = -1) {
  const said = text.split(/\s+/),
    hard = (i) => said[i] && [...said[i]].some((_, k) => isHard(said[i], k));
  let left = Math.max(0, seconds * pace),
    at = 0;
  while (at < said.length - 1 && left >= length(said[at])) left -= length(said[at++]);
  if (heard >= 0 && Math.abs(heard - at) <= 3)
    at = Math.min(said.length - 1, Math.max(heard - 1, Math.min(heard + 1, at)));
  const i = [at, at - 1, at + 1, at - 2, at + 2, at - 3, at + 3].find(hard) ?? at;
  return said[i].replace(/[^\p{L}\p{N}']/gu, '');
}
