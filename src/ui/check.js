// The player's choices and the projectionist's light meter. These boards contain no image of the player.
import { el } from './ui.js';
import { GOOD_LIGHT, WHITE, FLOOR_LIGHT } from '../signals/camera.js';

const line = (s) => el('p', {}, s);
export function privacyNotes(game) {
  const recording = !!game.keepTape;
  return [
    line(
      'The camera reads face movement, pulse and breathing. The microphone gives Viv your voice. The picture is never shown, saved or uploaded. Face points and audio stay on this computer.',
    ),
    line(
      'SmartSpectra automatically sends measurements such as pulse and breathing rate with a built-in prompt to Presage in the US and its AI provider for Insights. This cannot be switched off. The game adds no prompts and ignores the replies. Optional SDK telemetry is off.',
    ),
    recording
      ? el(
          'p',
          { class: 'recording' },
          'Recording is on. This saves face points, readings, notes and your original voice clips' +
            (game.keepScreen ? ', plus the game window and its sound' : '') +
            ' locally until you delete the show folder. Nothing is published automatically.',
        )
      : line(
          'Recording is off. Scores, preferences and any saved key stay here until you clear them. The game also caches the speech model.',
        ),
    el(
      'details',
      {},
      el('summary', {}, 'Game terms, storage and deletion'),
      line(
        'Only play by yourself, aged 18 or over. Stay alone in view and within earshot. The readings drive the puppets and decide the game. Leave the stage or close the window to stop. A pause alone does not stop sensing.',
      ),
      line(
        'The SDK also sends credentials, device and session details, IP address and usage to Presage. Presage keeps Insights during the account lifetime and deletes them within 60 days of closure, subject to exceptions. Usage and logs can last a year, security records seven years and backups 90 days. For deletion contact support@presagetech.com.',
      ),
      line(
        'The crowd uses a downloaded speech model locally. Settings can clear your saved key, options, calibration, credit count and scores. Your results stay visible until dismissed. Delete saved newspapers, recordings and cached files separately. This does not delete data at Presage.',
      ),
      line(
        'These game terms govern this game. No medical use, diagnosis or treatment. Do not reverse engineer Presage technology. To the extent permitted by law, Presage disclaims all warranties and liability for its technology. For game questions and requests contact the author at dev.to/reconscribe.',
      ),
      el(
        'button',
        { class: 'link', onclick: () => game.desk.openPrivacy() },
        'Read the SmartSpectra SDK privacy policy',
      ),
    ),
  ];
}

export function consent(game, agree) {
  const record = !!game.keepTape;
  const check = el('input', { type: 'checkbox', id: 'adult' });
  const panel = game.ui.card(
    record ? 'Record this show?' : 'Before the curtain rises',
    [
      ...privacyNotes(game),
      el('p', {}, el('label', {}, check, 'I am 18 or older and agree to these terms and data uses.')),
    ],
    [
      {
        id: 'allow',
        text: record ? 'Allow camera, mic and recording' : 'Allow camera and mic',
        on: () => {
          if (check.checked && panel.isConnected) agree();
        },
      },
      { text: 'Back', quiet: true, id: 'decline', on: () => game.title() },
    ],
    'notice',
  );
  const start = panel.querySelector('#allow');
  start.disabled = true;
  check.onchange = () => {
    start.disabled = !check.checked;
  };
  panel.scrollTop = 0;
}

export function advice({ busy, slow, ready, white, light, fps }) {
  if (ready) return 'Good light. Hold still for a moment.';
  if (white) return 'It is too bright. Move into the shade or turn away from direct sun.';
  if (!fps) return 'Waiting for a steady picture. Check that the camera is uncovered.';
  if (busy) return 'Your computer is busy. Pause other heavy apps while the camera catches up.';
  if (slow && light >= GOOD_LIGHT) return 'The camera is slow. Try more light or pause other heavy apps.';
  return 'It is too dark. Put a lamp in front of you, facing you. Keep your shoulders in view.';
}

export function lightCard(ui, cancel) {
  const tip = el('div', { class: 'tip' });
  const note = el(
    'p',
    { id: 'wait', role: 'status' },
    'Opening the camera. Face a lamp and keep your shoulders in view.',
  );
  const value = el('b', { id: 'brightness' }, 'Looking…');
  const bar = el(
    'div',
    {
      class: 'light-track',
      role: 'meter',
      'aria-label': 'Light at the centre of the camera',
      'aria-valuemin': '0',
      'aria-valuemax': '255',
    },
    el('span', { class: 'light-good' }),
    el('i', { class: 'light-pin' }),
  );
  const pct = (n) => ((n / 255) * 100).toFixed(2) + '%';
  bar.style.setProperty('--goal', pct(GOOD_LIGHT));
  bar.style.setProperty('--white', pct(WHITE));
  const meter = el(
    'div',
    { id: 'light-meter' },
    el('div', { class: 'light-row' }, el('span', {}, 'Camera light'), value),
    bar,
    el(
      'div',
      { class: 'light-row scale' },
      el('span', {}, 'Dark'),
      el('strong', {}, 'Aim for ' + GOOD_LIGHT + ' to ' + WHITE),
      el('span', {}, 'Too bright'),
    ),
  );
  const card = ui.card(
    'Check the light',
    [note, meter, tip],
    [{ id: 'light-back', text: 'Back', quiet: true, on: cancel }],
    'check',
  );
  const row = card.querySelector('.row');
  let force = false;
  const anyway = el(
    'button',
    {
      id: 'anyway',
      class: 'btn small quiet',
      onclick: () => {
        if (anyway.isConnected) force = true;
      },
    },
    'Go on anyway',
  );
  function sample(light) {
    if (!Number.isFinite(light)) return;
    const level = Math.round(light);
    value.textContent = level + ' / 255';
    bar.setAttribute('aria-valuenow', String(level));
    bar.style.setProperty('--level', pct(light));
    const good = light >= GOOD_LIGHT && light <= WHITE;
    value.classList.toggle('good', good);
    if (light < FLOOR_LIGHT || light > WHITE) {
      anyway.remove();
      force = false;
    }
  }
  return {
    tip,
    meter,
    wait: (s) => {
      note.textContent = s;
    },
    checking: {
      brighten: () => document.body.classList.add('lamp'),
      sample,
      settling: () => {
        anyway.remove();
        note.textContent = 'Good light. Hold still for a moment.';
      },
      ask: (state) => {
        if (!card.isConnected) return;
        sample(state.light);
        const s = advice(state);
        if (note.textContent !== s) note.textContent = s;
        if (state.waited > 10 && state.canOverride && !state.ready && !state.busy) {
          if (!anyway.isConnected) row.append(anyway);
        } else anyway.remove();
      },
      forced: () => {
        const click = force;
        force = false;
        return click;
      },
    },
    ready: () => {
      card.querySelector('h2').textContent = 'Finding your face';
      note.textContent = 'Look straight ahead with your shoulders in view. This takes about ten seconds.';
      anyway.remove();
      meter.remove();
    },
  };
}
