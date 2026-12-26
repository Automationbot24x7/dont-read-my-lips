// Letters that need lips, and the word that gets the blame.
import assert from 'node:assert';
import { guiltyWord, isHard, over, paceOf, rested } from '../src/show/letters.js';
const hard = (t) => [...t].filter((_, i) => isHard(t, i)).join('');
assert.equal(hard('Hello. I do all the talking.'), '');
assert.equal(hard('Popcorn'), 'Pp');
assert.equal(hard('My lamb saw a few wrong phones'), 'Mmfp');
assert.equal(hard('Butter. Bubble gum.'), 'BBbm');
const sock = "Chip's heart is doing 96. He is scared of a sock.",
  plum = 'Popcorn. Plum pie. Anything with a P.';
// A test voice says these lines in 2.6, 3.3 and 2.8 seconds. The lips slip 0.88, 2.3 and 1.7 seconds in.
const pike = 'Chip blinked 4 times. Are you winking at Mrs Pike?',
  at = (text, all, slip, heard) => guiltyWord(text, slip, paceOf(text, all), heard);
assert.equal(at(plum, 2.6, 0.1), 'Popcorn');
assert.equal(at(plum, 2.6, 0.88), 'Plum');
assert.equal(at(plum, 2.6, 1.15), 'pie');
assert.equal(at(plum, 2.6, 2.5), 'P');
assert.equal(at(sock, 3.3, 2.3), 'of');
assert.equal(at(pike, 2.8, 1.7), 'winking');
assert.equal(at(pike, 2.8, 0.5), 'blinked');
assert.equal(at(sock, 3.3, 2.3, 7), 'of'); // both agree on "scared", the nearest word with an F is "of"
assert.equal(at(plum, 2.6, 0.88, 6), 'Plum'); // the model understood nonsense, the clock wins
assert.equal(guiltyWord(plum, 0.77, 23.5, 2), 'Plum'); // heard a moment longer, but "with" was not said yet
assert.equal(guiltyWord('Hello there.', 0.5), 'there'); // nothing to blame, take the word itself
assert(paceOf(plum, 2.6) > 14 && paceOf(plum, 2.6) < 20);
assert.equal(paceOf('Hi.', 0.01), 7);
// A pause after "Popcorn." or after "Plum pie." is a breath, not the end. After "with a P" it is the end.
const done = (spoken, quiet, breaths, more) => over(plum, { spoken, quiet, breaths, ...more });
assert(!done(0.6, 1, 0));
assert(!done(1.6, 1, 1));
assert(done(3, 0.8, 2));
assert(done(1.6, 1.7, 1)); // nothing more is coming
assert(done(2.2, 0.5, 2, { understood: true })); // the crowd has understood the last word
assert(!done(3, 0.8, 2, { pace: 9 })); // a slow speaker gets more time, a quick one less
assert(done(2.2, 0.8, 2, { pace: 20 }));
assert.equal(rested({ rests: [[1, 0.5], [3, 0.25]] }), 0.75); // prettier-ignore
assert.equal(rested({ rests: [[1, 0.5], [3, 0.25]] }, 2), 0.5); // prettier-ignore
console.log('letters ok');
