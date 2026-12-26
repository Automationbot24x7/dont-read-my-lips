// The desktop version: webcam and microphone, or a scripted player with --test.
import { Game } from './game.js';
import { LiveBody } from './signals/live.js';
import { robot } from './test/robot.js';
const test = new URLSearchParams(location.search).get('test');
const game = (window.game = new Game({ desk: window.desk, makeBody: (d) => new LiveBody(d) }));
window.__bye = () => {
  if (game.show) game.saveTape(game.show);
  game.voice?.close();
  return Promise.all([game.body?.close?.() ?? game.body?.stop(), game.screen?.stop()]);
};
(async () => {
  const k = await window.desk.keeping();
  game.scripted = !!test;
  game.rehearsal = k.rehearsal;
  if (k.keep) game.keepTape = (name, bytes) => window.desk.keepClip(name, bytes);
  if (k.keep && k.screen) game.keepScreen = (name, bytes) => window.desk.keepMore(name, bytes);
  if (test) await robot(game, test);
  await game.load();
  if (game.earsTest) game.ears.open = () => Promise.resolve(false);
  game.title();
  if (test) await game.robot();
})().catch((e) => {
  console.log('FAILED', e.stack || e);
  const note = document.querySelector('#loading p');
  if (note) note.textContent = 'The theatre could not open. Check that WebGL is available and run npm start again.';
  window.__done = 'failed';
});
