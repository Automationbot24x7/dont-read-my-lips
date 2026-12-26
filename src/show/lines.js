// What is said tonight. Viv's lines are picked while the show runs, from what your body just did.
let wanted = null;
export const prefer = (re) => {
  wanted = re;
}; // only for test shows, which have a recording for certain lines
const pick = (list, seen) => {
  const fresh = list.filter((x) => !seen.has(x));
  const l =
    (wanted && fresh.find((x) => wanted.test(x))) ||
    fresh[Math.floor(Math.random() * fresh.length)] ||
    list[Math.floor(Math.random() * list.length)];
  seen.add(l);
  return l;
};
const UP = 5,
  DOWN = -4;

// Each entry: who talks, which reading decides, and a function that turns the reading into a line.
export const SHOW = [
  { who: 'you', id: 'hello', say: () => ['Good evening! I am Chip, and my lips never move.'] },
  { who: 'viv', id: 'open', say: () => ['Hello. I do all the talking.', 'Hello. He is the quiet one.'] },
  {
    who: 'viv',
    id: 'pulse',
    from: 'pulse',
    say: (b) => {
      const n = Math.round(b.lately),
        d = b.rest ? n - b.rest : 0;
      if (!b.lately) return ['I cannot find a pulse. Well, Chip is made of wood.'];
      if (d >= UP)
        return [
          `Chip's heart is doing ${n}. He is scared of a sock.`,
          `Chip's heart is doing ${n}. That is a lot for a table.`,
        ];
      if (d <= DOWN) return [`Chip's heart is doing ${n}. Somebody wake Chip up.`];
      return [
        `Chip's heart is doing ${n}. That is normal for a table.`,
        `Chip's heart is doing ${n}. I can hear it from here.`,
      ];
    },
  },
  { who: 'you', id: 'claim', say: () => ['I am not nervous at all.'] },
  {
    who: 'viv',
    id: 'lie',
    from: 'pulse',
    say: (b) => {
      const n = Math.round(b.pulse),
        was = b.before || b.rest,
        d = n - was;
      if (!b.pulse || !was) return ['Chip is lying. I just cannot prove it.'];
      if (d >= 2) return [`Liar. Your heart just went up to ${n}.`];
      if (d <= -3) return [`True. Down to ${n}. Are you bored, Chip?`];
      return ['True. Your heart did not move. Neither did your lips.', `Very well. Still ${n}. I am the nervous one.`];
    },
  },
  {
    who: 'viv',
    id: 'habit',
    from: 'habit',
    say: (b) => {
      if (b.smile > 0.45) return ['Stop smiling. This is a serious theatre.'];
      if (b.wobble > 0.42) return ['Stop moving. You make me seasick.'];
      return [
        ...(b.breath ? [`Chip breathes ${Math.round(b.breath)} times a minute. I never do.`] : []),
        ...(b.blinks <= 3
          ? [`Chip blinked ${['zero times', 'once', 'twice', 'three times'][b.blinks]}. It is like sitting on an owl.`]
          : [
              `Chip blinked ${b.blinks} times. I was counting.`,
              `Chip blinked ${b.blinks} times. Are you winking at Mrs Pike?`,
            ]),
      ];
    },
  },
  { who: 'you', id: 'ask', say: () => ['What would you like for dinner, Viv?'] },
  {
    who: 'viv',
    id: 'hard',
    say: () => [
      'Popcorn. Plum pie. Anything with a P.',
      'Butter. Bubble gum. Anything with a B.',
      'Muffins. Marmalade. Anything with an M.',
    ],
  },
  { who: 'you', id: 'name?', say: () => ['You did that on purpose. Tell them your full name.'] },
  { who: 'viv', id: 'name', final: true, say: () => ['My name is Viv Pumblewoof.'] },
];
// After the show, for as long as you last. Every clean one makes Mrs Pike look a little harder.
export const ENCORE = [
  'Bring me a bucket of bubbles.',
  'My favourite puppet is me.',
  'Chip has a wooden bottom.',
  'Mrs Pike, I love your wig.',
  'We both want a bigger box.',
  'Five brave moths ate my jumper.',
  'Move over, you big plank.',
  'My mum was a very old sofa.',
  'Put the lamp back, Barbara.',
  'I would prefer a velvet pillow.',
  'Baby beavers build better bridges.',
  'Peter Piper picked a proper fight.',
  'Whoever wove me was a bit bored.',
  'Buy my book. Buy five.',
  'Some of my best friends are mops.',
];
export const PIKE = {
  caught: [
    'I saw that.',
    'Lips, dear.',
    'Your mouth moved.',
    'I am eighty one, not blind.',
    'I paid for a ventriloquist.',
    'Again with the lips.',
  ],
  nearly: ['Careful.', 'I nearly saw that.'],
  silent: ['Speak up, dear.'],
  yours: ['That one was yours, dear. Move your mouth.'],
  proud: ['Not one lip. How annoying.'],
  hook: ['Take them away.'],
  // what she reads in the rest of you: the engine's own talking detector, expression, eyebrows, breathing, blinks, pulse
  read: {
    nobody: 'My webcam swears nobody spoke.',
    grin: 'Do not grin at me.',
    brows: 'Lips still. Eyebrows shouting.',
    breath: 'You may breathe now, dear.',
    blinks: 'All that blinking. Guilty.',
    heart: 'That heart is telling on you, dear.',
  },
  // the lesson before the last line. Two of these are said without her teeth.
  lesson: {
    start: 'Watch and learn, dear.',
    teeth: 'Look, dear. No lips.',
    laughed: 'I thaw that.',
    serious: 'Tho therious. How annoying.',
  },
  away: ['Where did you go?'],
};
export const CALLER = {
  open: 'Ladies and gentlemen. Chip, Viv, and one pair of lips.',
  encore: 'They want more. Heaven knows why.',
};
// The row on the blackboard with the reading a line is about.
export const rowOf = (text) =>
  [
    [/heart|pulse/i, 'Pulse'],
    [/blinked/i, 'Blinks'],
    [/breathes/i, 'Breathing'],
    [/smiling/i, 'Expression'],
  ].find(([words]) => words.test(text))?.[1];
export function choose(entry, body, seen) {
  return pick(entry.say(body), seen);
}
export const slug = (s) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 48);
