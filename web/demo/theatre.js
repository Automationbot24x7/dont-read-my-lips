'use strict';
const player = document.querySelector('video');
const links = [...document.querySelectorAll('[data-at]')];
const transcript = document.querySelector('#transcript');
const cc = document.querySelector('#cc');
const track = player.querySelector('track');
if (track.track && player.textTracks) {
  const captions = track.track;
  const sync = () => {
    const on = captions.mode === 'showing';
    cc.setAttribute('aria-pressed', String(on));
    cc.textContent = on ? 'English CC on' : 'English CC off';
  };
  cc.addEventListener('click', () => {
    captions.mode = captions.mode === 'showing' ? 'disabled' : 'showing';
    sync();
  });
  player.textTracks.addEventListener('change', sync);
  // The transport controls on small screens cover the bottom of the live mirror.
  const original = new WeakMap();
  const arrange = () => {
    const narrow = player.clientWidth < 530 && !document.fullscreenElement;
    for (const cue of Array.from(captions.cues || [])) {
      if (!original.has(cue)) original.set(cue, cue.line);
      const line = original.get(cue);
      if (typeof line === 'number' && line > 60) cue.line = narrow ? 7 : line;
    }
  };
  track.addEventListener('load', arrange);
  track.addEventListener('error', () => {
    cc.hidden = true;
  });
  player.textTracks.addEventListener('change', arrange);
  window.addEventListener('resize', arrange);
  document.addEventListener('fullscreenchange', arrange);
  sync();
  arrange();
  cc.hidden = false;
}
const reveal = () => {
  if (location.hash === '#transcript') transcript.open = true;
};
reveal();
window.addEventListener('hashchange', reveal);
document.querySelector('a[href="#transcript"]').addEventListener('click', () => {
  transcript.open = true;
});
function highlight() {
  const active = links.filter((b) => +b.dataset.at <= player.currentTime).pop();
  for (const b of links) {
    if (b === active) b.setAttribute('aria-current', 'true');
    else b.removeAttribute('aria-current');
  }
}
function fail() {
  document.querySelector('.error').hidden = false;
}
player.addEventListener('error', fail);
player.querySelector('source:last-of-type').addEventListener('error', fail);
player.addEventListener('loadedmetadata', () => {
  document.querySelector('.error').hidden = true;
});
player.addEventListener('timeupdate', highlight);
for (const link of links) {
  link.addEventListener('click', async () => {
    player.currentTime = Number(link.dataset.at);
    if (player.getBoundingClientRect().top < 0 || player.getBoundingClientRect().bottom > innerHeight)
      player.scrollIntoView({ block: 'center', behavior: 'instant' });
    try {
      await player.play();
    } catch {
      if (player.error) fail();
      else player.focus();
    }
  });
}
