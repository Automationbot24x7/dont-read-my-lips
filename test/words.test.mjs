import assert from 'node:assert';
import { ENCORE, SHOW } from '../src/show/lines.js';
import { named, polite, sorted, understood, words } from '../src/voice/ears.js';
assert.deepEqual(words('His heart is doing a hundred and four.'), ['his', 'heart', 'is', 'doing', '104']);
assert.deepEqual(words('His heart is doing 104'), ['his', 'heart', 'is', 'doing', '104']);
assert.deepEqual(words('seventy-two, twenty five, nine'), ['72', '25', '9']);
assert.deepEqual(words('one hundred and twelve'), ['112']);
const show = (a, b) => {
  const r = understood(a, b);
  console.log(r.share.toFixed(2), '|', a, '|', b, '|', r.words.filter((_, i) => r.got[i]).join(' '));
  return r.share;
};
assert(show('My partner is made of wood.', 'My partner is made of wood') > 0.99);
assert(show('My partner is made of wood.', 'New York Dart Network is native wood') < 0.5);
assert(show('His heart is doing a hundred and four.', 'His heart is doing 104.') > 0.99);
assert(show('We both want a very big bowl of popcorn', 'We both want a very big dull of thought corn') > 0.6);
assert(show('Viv Pumblewoof', 'Vipumbo Woof') < 0.7);
assert.equal(understood('Hello', '').share, 0);
assert(show('Good evening, everybody', 'Good eating the dumbly doof') < 0.5);
// the card that turns over: wrong words in brackets
const card = (a, b) =>
  sorted(a, b)
    .map((w) => (w.ok ? w.word : `[${w.word}]`))
    .join(' ');
assert.equal(card('Hello. He is the quiet one.', "Hello, he's the quiet one."), "Hello, he's the quiet one.");
assert.equal(card('Popcorn. Plum pie.', 'Topcorn. Plum tie.'), '[Topcorn.] Plum [tie.]');
assert.equal(
  card(
    "Chip's heart is doing 104. He is scared of a sock.",
    "Chip's heart is doing a hundred and four. He's scared of a duck.",
  ),
  "Chip's heart is doing a hundred and four. He's scared of a [duck.]",
);
assert.equal(card('My name is Viv Pumblewoof.', 'My name is Viv Pumble Wolf.'), 'My name is Viv [Pumble] [Wolf.]');
assert.equal(card('Anything with a P.', 'Anything with a pee.'), 'Anything with a pee.');
assert.equal(card('Hello', ''), '');
// names are spelled by ear
const last = 'My name is Viv Pumblewoof.';
for (const h of ['My name is Viv Pumblewiff.', 'My name is Viv Pumble Wolf.', 'My name is Biv Pumblewoof.'])
  assert.equal(named(last, h), last);
assert.equal(named(last, 'My name is Vipumbo Woof.'), 'My name is Vipumbo Woof.');
// words that sound the same are printed the way the line has them
for (const [line, heard, card] of [
  [
    'Butter. Bubble gum. Anything with a B.',
    'Butter, bubblegum, anything with a bee.',
    'Butter, bubble gum, anything with a B.',
  ],
  ['Five brave moths ate my jumper.', 'Five brave moths eight my jumper.', 'Five brave moths ate my jumper.'],
  ['Put the lamp back, Barbara.', 'Put the lamp back, bar bara.', 'Put the lamp back, barbara.'],
  ['Buy my book. Buy five.', 'By my book by five', 'Buy my book buy five'],
  ['He is the quiet one.', 'By the bee.', 'By the bee.'],
])
  assert.equal(named(line, heard), card);
assert.equal(
  understood(
    'Butter. Bubble gum. Anything with a B.',
    named('Butter. Bubble gum. Anything with a B.', 'Butter, bubblegum, anything with a bee.'),
  ).share,
  1,
);
// the crowd coughs over a rude word, and over nothing that is really in the show
assert.equal(polite("Are you winking at Mrs Dick's, Chip?"), 'Are you winking at Mrs (cough), Chip?');
for (const line of [
  ...SHOW.flatMap((x) =>
    [0, 2, 12].flatMap((n) =>
      x.say({ pulse: 80 + n, rest: 80, before: 78 + n, blinks: n, breath: 14, smile: n / 12, wobble: 1 - n / 12 }),
    ),
  ),
  ...ENCORE,
])
  assert.equal(polite(line), line);
// other accents, and names that are too far away
for (const h of ['My name is with Pambuuf.', 'My name is Viv Tamdevov.', 'My name is Weave Pumbloof.'])
  assert.equal(named(last, h), last);
for (const h of ['My name is Viv Bumblebee.', 'My name is Steve Pumpernickel.', 'And one in none is the tunedle word.'])
  assert.equal(named(last, h), h);
assert.equal(
  named('What would you like for dinner, Viv?', 'What would you like for dinner with?'),
  'What would you like for dinner Viv?',
);
assert.equal(named('He is the quiet one.', 'He is Viv.'), 'He is Viv.');
console.log('words ok');
