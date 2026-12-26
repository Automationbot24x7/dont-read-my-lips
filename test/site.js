'use strict';
// Sits in Mrs Pike's seat and plays the browser version once, in a muted window outside the screen:
//   node build.js --site && electron test/site.js --visitor=sharp|sleepy|jumpy [--shots=folder] [--size=1280x720] [--weak]  (--weak uses the slower graphics chip)
const { app, BrowserWindow, protocol, session } = require('electron'),
  fs = require('fs'),
  os = require('os'),
  path = require('path');
const arg = (n, or = '') => (process.argv.find((a) => a.startsWith(`--${n}=`)) || '').slice(n.length + 3) || or,
  kind = arg('visitor', 'sharp'),
  shots = arg('shots'),
  ROOT = path.join(__dirname, '..', 'site'),
  [w, h] = arg('size', '1280x720').split('x').map(Number);
const TYPES = {
  '.html': 'text/html',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.json': 'application/json',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.glb': 'model/gltf-binary',
  '.mp3': 'audio/mpeg',
  '.woff2': 'font/woff2',
};
// Runs in the page. The sharp one presses at every slip, the sleepy one never, and the jumpy one also when nothing moved.
function visitor(kind) {
  let armed = 0,
    last = -1,
    waited = null;
  window.pressed = [];
  const press = (why) => {
    window.pressed.push(why);
    if (window.pressed.length % 2) {
      window.dispatchEvent(new KeyboardEvent('keydown', { key: ' ', code: 'Space', bubbles: true, cancelable: true }));
    } else {
      document
        .querySelector('#lens.on #saw')
        ?.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, cancelable: true }));
    }
  };
  setInterval(() => {
    const s = window.game.show;
    if (kind === 'sleepy' || !s) return;
    if (!Number.isFinite(s.performer.at)) {
      window.pressed.push('invalid time');
      return;
    }
    if (s.dropping) {
      waited ??= s.t;
      if (s.t - waited < 1) return;
      window.pressed.push('teeth');
      document
        .getElementById('ask')
        .dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, cancelable: true }));
      return;
    }
    if (!s.accuse) return;
    const slip = s.slipAt.at(-1);
    if (slip != null && slip !== last && s.t - slip > 0.45) {
      last = slip;
      press('slip');
    }
    if (kind === 'jumpy' && armed !== s.results.length && slip == null && s.voice.clip?.seconds > 1.2) {
      armed = s.results.length;
      press('nothing');
    }
  }, 25);
}
app.setPath('userData', path.join(os.tmpdir(), 'dont-read-my-lips-site-' + kind));
app.commandLine.appendSwitch('disable-features', 'CalculateNativeWinOcclusion');
app.commandLine.appendSwitch(process.argv.includes('--weak') ? 'force_low_power_gpu' : 'force_high_performance_gpu');
protocol.registerSchemesAsPrivileged([
  { scheme: 'site', privileges: { standard: true, secure: true, supportFetchAPI: true, stream: true } },
]);
app.whenReady().then(async () => {
  const missing = [];
  protocol.handle('site', async (req) => {
    const f = path.normalize(path.join(ROOT, decodeURIComponent(new URL(req.url).pathname)));
    try {
      return new Response(await fs.promises.readFile(f), {
        headers: { 'content-type': TYPES[path.extname(f)] || 'application/octet-stream' },
      });
    } catch {
      missing.push(path.relative(ROOT, f));
      return new Response('not found', { status: 404 });
    }
  });
  const outside = [],
    permissions = [];
  session.defaultSession.webRequest.onBeforeRequest((d, go) => {
    if (!/^(site|blob|data|devtools):/.test(d.url)) outside.push(d.url);
    go({ cancel: !/^(site|blob|data|devtools):/.test(d.url) });
  });
  session.defaultSession.setPermissionRequestHandler((_w, what, done) => {
    console.log('asked for', what);
    permissions.push(what);
    done(false);
  });
  const win = new BrowserWindow({
      x: -6000,
      y: 0,
      width: w,
      height: h,
      useContentSize: true,
      show: false,
      skipTaskbar: true,
      focusable: false,
      webPreferences: { backgroundThrottling: false },
    }),
    js = (c) => win.webContents.executeJavaScript(c),
    wait = (ms) => new Promise((r) => setTimeout(r, ms));
  win.webContents.setAudioMuted(true);
  win.showInactive();
  win.webContents.on('console-message', (e) => {
    if (!/Security Warning/.test(e.message)) console.log('page:', e.message.slice(0, 400));
  });
  let n = 0;
  const snap = async (name) => {
    if (!shots) return;
    const img = await win.webContents.capturePage();
    fs.mkdirSync(shots, { recursive: true });
    fs.writeFileSync(path.join(shots, `${kind}-${String(n++).padStart(2, '0')}-${name}.jpg`), img.toJPEG(82));
  };
  await win.loadURL('site://show/index.html');
  const t0 = Date.now();
  while (!(await js("!!document.getElementById('play')"))) {
    if (Date.now() - t0 > 40000) {
      console.log('FAIL: no title');
      return app.exit(1);
    }
    await wait(200);
  }
  console.log('title after', Date.now() - t0, 'ms');
  for (let i = 0; i < 7; i++) {
    await wait(i ? 1000 : 700);
    await snap('title');
  }
  await js("document.getElementById('privacy').click()");
  await wait(550);
  await snap('privacy');
  const info = await js("document.querySelector('.card')?.textContent||''");
  if (!info.includes('best score') || !(await js("!!document.querySelector('.card button')"))) {
    console.log('FAIL: missing audience privacy notice');
    return app.exit(1);
  }
  await js("document.querySelector('.card button').click(); document.getElementById('play').click()");
  await wait(500);
  await snap('invite');
  await js(`document.getElementById('open').click(); game.speed = ${Number(arg('speed', '1'))}`);
  while (!(await js('!!game.show')) && Date.now() - t0 < 60000) await wait(50);
  await js("document.getElementById('menu').click()");
  const paused = await js(
    "!!game.paused && !!document.getElementById('interval')?.textContent.includes('replay is paused')",
  );
  if (!paused) {
    console.log('FAIL: pause');
    return app.exit(1);
  }
  await wait(550);
  await snap('pause');
  await js("document.querySelector('#interval button').click()");
  await js(`(${visitor})('${kind}')`);
  await wait(100);
  let tag = '',
    done = null,
    moved = Date.now(),
    lines = -1;
  const from = Date.now();
  while (!done && Date.now() - from < Number(arg('seconds', '170')) * 1000 && Date.now() - moved < 25000) {
    await wait(60);
    const s = await js(
      "(() => { const g = window.game, s = g.show; if (g.done) return { done: JSON.stringify({ ...g.done.seat, lesson: g.done.lesson }) }; if (!s) return {}; return { n: s.results.length + s.shotName.length * 0.01, tag: s.shotName + '-' + s.results.length + (s.accuse ? '-live' : '') + (document.querySelector('#lens.on') ? '-lens' : '') + (document.querySelector('#lens .fog.on') && s.t < s.fog ? '-fog' : '') + (s.stage.card.shown?.who === 'heard' && s.stage.card.up ? '-heard' : '') }; })()",
    ).catch(() => ({}));
    if (s.n != null && Math.floor(s.n) !== lines) {
      lines = Math.floor(s.n);
      moved = Date.now();
    }
    if (s.done) done = s.done;
    else if (s.tag && s.tag !== tag) {
      tag = s.tag;
      await wait(420 / Number(arg('speed', '1')));
      await snap(tag);
    }
  }
  await wait(4800); // the newspaper has finished swinging into place
  await snap('paper');
  const g = await js(
    '(() => { const g = game.gaps.slice(60).sort((a, b) => a - b), q = (p) => +g[Math.floor(p * (g.length - 1))].toFixed(1); return { frames: g.length, p50: q(.5), p95: q(.95), p99: q(.99), max: q(1), detail: game.stage.level, pressed: window.pressed }; })()',
  );
  console.log('report', done);
  console.log('pictures', JSON.stringify(g));
  let restarted = false,
    cleared = false;
  if (done) {
    const started = await js("document.querySelector('#paper button').click(); true");
    const start = Date.now();
    while (!(await js('!!game.show')) && Date.now() - start < 12000) await wait(50);
    if (started && (await js('!!game.show'))) {
      await js("document.getElementById('menu').click(); document.querySelector('#interval .quiet').click()");
      while (!(await js("!!document.getElementById('play')")) && Date.now() - start < 15000) await wait(50);
      restarted = await js(
        "!!document.getElementById('play') && !game.busy && !game.show && !game.paused && !game.voice",
      );
    }
    if (restarted) {
      const stored = await js("!!JSON.parse(localStorage.getItem('dont-read-my-lips')||'{}').seat");
      await js("document.getElementById('privacy').click(); document.querySelector('.card .quiet').click()");
      await wait(150);
      cleared =
        stored &&
        (await js(
          "!!document.getElementById('play') && !game.memory.seat && !JSON.parse(localStorage.getItem('dont-read-my-lips')||'{}').seat",
        ));
    }
  }
  console.log('replay and leave', restarted, '| clear best score', cleared);
  console.log(
    'files not found:',
    missing.join(', ') || 'none',
    '| calls to other servers:',
    outside.length ? outside.slice(0, 3).join(', ') : 'none',
  );
  const want = {
      sharp: (r) => r.seen === r.slips && r.wrong === 0 && g.pressed.includes('teeth'),
      sleepy: (r) => r.seen === 0 && r.wrong === 0 && r.slips > 0,
      jumpy: (r) => r.wrong > 0 && r.seen > 0,
    }[kind],
    ok =
      done &&
      restarted &&
      cleared &&
      JSON.parse(done).lesson &&
      want(JSON.parse(done)) &&
      !missing.filter((f) => !/icon|cover/.test(f)).length &&
      !outside.length &&
      !permissions.length &&
      !g.pressed.includes('invalid time');
  console.log(ok ? 'PASS' : 'FAIL');
  app.exit(ok ? 0 : 1);
});
