// Drive the actual consent, light check and cancellation paths with generated streams.
// This test never opens hardware or starts a paid measurement session.
export async function checkEntry(game, makeLive, capture) {
  const pause = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
  const shot = async (name) => {
    await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
    await pause(150);
    await capture(name);
  };
  const assert = (ok, message) => {
    if (!ok) throw new Error(message);
  };
  const find = (s) => document.querySelector(s);
  const click = (s) => {
    const b = find(s);
    assert(b && !b.disabled, 'Cannot click ' + s);
    b.click();
  };
  const until = async (condition, what, timeout = 12000) => {
    const end = performance.now() + timeout;
    while (!condition()) {
      if (performance.now() > end) throw new Error('Waiting for ' + what + ' / ' + game.ui.board?.textContent);
      await pause(80);
    }
  };
  const saved = [],
    tracks = [];
  const canvas = document.createElement('canvas');
  canvas.width = 320;
  canvas.height = 180;
  const pen = canvas.getContext('2d');
  let level = 6,
    started = 0;
  const draw = setInterval(() => {
    pen.fillStyle = 'rgb(' + [level, level, level].join(',') + ')';
    pen.fillRect(0, 0, canvas.width, canvas.height);
  }, 31);
  navigator.mediaDevices.getUserMedia = async ({ video }) => {
    const s = video ? canvas.captureStream(30) : game.ctx.createMediaStreamDestination().stream;
    tracks.push(...s.getTracks());
    return s;
  };
  game.makeSource = undefined;
  game.makeBody = (desk) => {
    const b = makeLive(desk);
    b.start = async () => {
      started++;
      saved.push(level);
      if (started === 1) return true; // hold at the first face until the player goes Back
      return false; // reaching this line proves we would have opened the SDK
    };
    return b;
  };
  game.scripted = false;
  game.keepTape = () => {};
  game.desk.keepStart = async () => true;
  const begin = async () => {
    click('#play');
    await until(() => find('#allow'), 'notice');
    assert(find('#allow').disabled, 'Consent must start unchecked');
    click('#adult');
    click('#allow');
    await until(() => find('#light-back'), 'light card');
  };
  const off = async (sessions = 0) => {
    await until(() => !game.busy && find('#play'), 'title after cancelling');
    assert(!game.body && !game.voice && !game.show && !document.body.classList.contains('lamp'), 'Clean exit');
    assert(
      tracks.every((t) => t.readyState === 'ended'),
      'A media track was left on',
    );
    assert(game.ui.privacy.textContent.includes('Camera off'), 'Camera sign stuck');
    assert(started === sessions, 'Unexpected session');
  };
  try {
    await until(() => !find('#loading'), 'curtain');
    click('#play');
    await until(() => find('#allow'), 'consent');
    await shot('01-consent');
    assert(find('.recording') && find('#allow').disabled, 'Recording must be disclosed');
    click('#decline');
    assert(!tracks.length, 'Declining must open no devices');
    await begin();
    await until(() => tracks.length >= 2, 'both tracks');
    click('#light-back');
    await off();
    game.keepTape = null;
    click('#play');
    await until(() => find('#allow'), 'normal mode notice');
    assert(!find('.recording'), 'Wrong notice for regular play');
    await shot('02-regular');
    click('#decline');
    await begin();
    const waitFor = (s, ms) => until(() => find('#wait')?.textContent.includes(s), s, ms);
    await waitFor('too dark');
    await shot('03-dark');
    assert(!find('#anyway') && +find('.light-track').getAttribute('aria-valuenow') < 20, 'Dark reading');
    level = 31;
    await until(() => find('#anyway'), 'allowed override in dim light', 22000);
    await shot('04-dim');
    level = 254;
    await waitFor('too bright');
    await shot('05-glare');
    assert(!find('#anyway'), 'Glare still allows an override');
    level = 13;
    await waitFor('too dark');
    assert(!find('#anyway'), 'Darkness still allows an override');
    await shot('06-dark-again');
    dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    await off();
    await shot('07-back');
    level = 146;
    await begin();
    await until(() => +find('.light-track')?.getAttribute('aria-valuenow') > 80, 'lit reading');
    await shot('08-lit');
    await until(() => started === 1 && find('#light-back'), 'Back while waiting for the first face', 20000);
    await shot('09-finding');
    click('#light-back');
    await off(1);
    await begin();
    await until(() => !game.busy, 'completed light check');
    assert(started === 2 && saved.every((n) => n === 146), 'Only bright pictures should reach the engine');
    assert(
      tracks.every((t) => t.readyState === 'ended'),
      'Media tracks after engine failure',
    );
    console.log('PASS consent, decline, record notice, early Back, dark, dim, glare, Escape, bright and track release');
  } finally {
    clearInterval(draw);
    tracks.forEach((t) => t.stop());
  }
}
