'use strict';
// Don't Read My Lips: opens the window, serves the game's own files and connects the SmartSpectra engine.
const { app, BrowserWindow, ipcMain, protocol, safeStorage, session, shell, systemPreferences } = require('electron');
const fs = require('fs'),
  os = require('os'),
  path = require('path');
const cpu = require('./cpu');
const ROOT = __dirname,
  ARG = (n) => {
    const a = process.argv.find((x) => x.startsWith(`--${n}=`));
    return a ? a.slice(n.length + 3) : process.argv.includes(`--${n}`) ? '1' : '';
  };
const TEST = ARG('test'); // a scripted player instead of camera and microphone, hidden window
const FILMED = /^(film|mona)/.test(TEST || ''); // the same, but a filmed face or a painting goes through the real engine
const TYPES = {
  '.html': 'text/html',
  '.js': 'text/javascript',
  '.mjs': 'text/javascript',
  '.wasm': 'application/wasm',
  '.json': 'application/json',
  '.css': 'text/css',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.glb': 'model/gltf-binary',
  '.wav': 'audio/wav',
  '.mp3': 'audio/mpeg',
  '.webm': 'audio/webm',
  '.woff2': 'font/woff2',
};
if (TEST) app.commandLine.appendSwitch('disable-features', 'CalculateNativeWinOcclusion');
if (TEST) app.setPath('userData', path.join(os.tmpdir(), 'dont-read-my-lips-test-' + (ARG('slot') || 'a')));
// A hidden test must never access a real camera or microphone, even when a fixture fails.
if (TEST) app.commandLine.appendSwitch('use-fake-device-for-media-stream');
app.commandLine.appendSwitch(ARG('weak') ? 'force_low_power_gpu' : 'force_high_performance_gpu');
app.commandLine.appendSwitch('autoplay-policy', 'no-user-gesture-required');
protocol.registerSchemesAsPrivileged([
  {
    scheme: 'app',
    privileges: {
      standard: true,
      secure: true,
      supportFetchAPI: true,
      corsEnabled: true,
      stream: true,
      codeCache: true,
    },
  },
]);
cpu.start();

// ---- the player's own free key: kept encrypted by the system, never written to a log ----
let typed = ''; // works for this evening even where the system cannot keep a secret
const keyFile = () => path.join(app.getPath('userData'), 'presage-key');
const looksLikeKey = (s) => {
  const t = String(s || '')
    .trim()
    .split(/[\s=:"']+/)
    .pop();
  return t && t.length >= 12 ? t : '';
};
function readKey() {
  if (TEST && !FILMED) return '';
  const env = looksLikeKey(process.env.SMARTSPECTRA_API_KEY);
  if (env) return env;
  try {
    if (process.env.PRESAGE_KEY_FILE) {
      const hit = fs
        .readFileSync(process.env.PRESAGE_KEY_FILE, 'utf8')
        .replace(/^\uFEFF/, '')
        .split(/\r?\n/)
        .map(looksLikeKey)
        .find(Boolean);
      if (hit) return hit;
    }
  } catch {}
  try {
    return typed || safeStorage.decryptString(fs.readFileSync(keyFile()));
  } catch {
    return '';
  }
}
ipcMain.handle('key:read', () => readKey());
ipcMain.handle('key:save', (_e, text) => {
  const k = looksLikeKey(text);
  if (!k) return false;
  typed = k;
  if (safeStorage.isEncryptionAvailable()) fs.writeFileSync(keyFile(), safeStorage.encryptString(k));
  return true;
});
ipcMain.handle('key:forget', () => {
  typed = '';
  try {
    fs.rmSync(keyFile(), { force: true });
  } catch {}
  return true;
});
// ---- small things the game remembers: lip limits, best show, choices. One file, one button wipes it ----
const memoryFile = () => path.join(app.getPath('userData'), 'show.json');
ipcMain.handle('memory:read', () => {
  try {
    return JSON.parse(fs.readFileSync(memoryFile(), 'utf8'));
  } catch {
    return {};
  }
});
ipcMain.handle('memory:write', (_e, o) => {
  fs.writeFileSync(memoryFile(), JSON.stringify(o));
  return true;
});
ipcMain.handle('memory:wipe', () => {
  typed = '';
  for (const f of [memoryFile(), keyFile()]) fs.rmSync(f, { force: true });
  return true;
});
ipcMain.handle('camera:status', async () => {
  if (TEST || process.platform === 'linux') return 'granted';
  if (process.platform === 'darwin')
    for (const what of ['camera', 'microphone']) await systemPreferences.askForMediaAccess(what);
  return systemPreferences.getMediaAccessStatus('camera');
});
ipcMain.handle('camera:settings', () =>
  shell.openExternal(
    process.platform === 'darwin'
      ? 'x-apple.systempreferences:com.apple.preference.security?Privacy_Camera'
      : 'ms-settings:privacy-webcam',
  ),
);
ipcMain.handle('open:keys', () => shell.openExternal('https://physiology.presagetech.com'));
ipcMain.handle('open:privacy', () => shell.openExternal('https://presagetech.com/legal/privacy-policy#b'));
ipcMain.handle('load', () => cpu.load());
// How many processor cores each part of the game used since the last call: this process with the engine, the window with
// the theatre and the speech model, and the drawing.
let used = {},
  usedAt = 0;
ipcMain.handle('cores', () => {
  const now = {},
    at = performance.now();
  for (const m of app.getAppMetrics()) {
    const part = { Browser: 'engine', Tab: 'window', GPU: 'drawing' }[m.type] || 'rest';
    now[part] = (now[part] || 0) + (m.cpu.cumulativeCPUUsage || 0);
  }
  const out = Object.fromEntries(
    Object.entries(now).map(([k, v]) => [k, +((v - (used[k] || 0)) / ((at - usedAt) / 1000)).toFixed(1)]),
  );
  used = now;
  usedAt = at;
  return out;
});
// The longest time this process was stuck since the last call, in milliseconds. The engine gets its pictures here.
const stuck = require('perf_hooks').monitorEventLoopDelay({ resolution: 10 });
stuck.enable();
ipcMain.handle('stuck', () => {
  const ms = stuck.max / 1e6;
  stuck.reset();
  return ms;
});
let engine = false; // the SmartSpectra library was loaded in this run
let closeStatus = TEST ? 1 : 0;
let closedByGame = false;
// While the camera is on, the show goes before other programs, and the engine (it runs in this process) before the rest
// of the show, above all before the speech model.
ipcMain.handle('ahead', (_e, on = true) => {
  if (on) engine = true;
  const { PRIORITY_HIGH, PRIORITY_ABOVE_NORMAL, PRIORITY_NORMAL } = os.constants.priority;
  for (const m of app.getAppMetrics()) {
    try {
      os.setPriority(m.pid, !on ? PRIORITY_NORMAL : m.pid === process.pid ? PRIORITY_HIGH : PRIORITY_ABOVE_NORMAL);
    } catch {}
  }
  return true;
});
ipcMain.handle('save:file', async (_e, name, bytes) => {
  const { dialog } = require('electron');
  const r = await dialog.showSaveDialog(win, { defaultPath: path.join(app.getPath('pictures'), path.basename(name)) });
  if (r.canceled) return false;
  fs.writeFileSync(r.filePath, Buffer.from(bytes));
  return true;
});
// ---- raw notes of a show, only when started with --keep, for tuning on this computer ----
let keep = null;
let written = Promise.resolve(),
  writeFailed = false;
// Send each file to disk in capture order. Multiple concurrent appendFile calls
// could put two packets on the same clock tick in the wrong order.
function saveRecording(name, data, how = 'appendFile') {
  if (!keep) return;
  const target = path.join(keep, path.basename(name));
  written = written
    .then(() => fs.promises[how](target, data))
    .catch(() => {
      writeFailed = true;
    });
}
const KEEP = ARG('keep');
const SCREEN = KEEP && ARG('screen'); // also films the game's own window, never the camera picture
ipcMain.handle('keep:on', () => ({
  keep: !!KEEP,
  screen: !!SCREEN,
  rehearsal: !!ARG('rehearsal'),
  only: ARG('only') || '',
}));
ipcMain.handle('keep:start', async () => {
  if (!KEEP) return false;
  await written;
  writeFailed = false;
  const dir = path.resolve(KEEP === '1' ? path.join(ROOT, '_shows') : KEEP);
  keep = null;
  const name = new Date().toISOString().slice(0, 19).replace(/:/g, '-');
  const target = path.join(dir, name);
  try {
    fs.mkdirSync(dir, { recursive: true });
    fs.mkdirSync(target);
  } catch {
    return false;
  }
  keep = target;
  return true;
});
ipcMain.handle('keep:flush', async () => {
  await written;
  return !writeFailed;
});
ipcMain.on('keep:raw', (_e, ts, bytes) => {
  if (!keep) return;
  const b = Buffer.from(bytes),
    h = Buffer.alloc(12);
  h.writeUInt32LE(b.length, 0);
  h.writeDoubleLE(ts, 4);
  saveRecording('engine.ssm', Buffer.concat([h, b]));
});
ipcMain.on('keep:note', (_e, o) => {
  if (keep) saveRecording('notes.jsonl', JSON.stringify(o) + '\n');
  if (TEST) console.log('note', JSON.stringify(o).slice(0, 300));
});
const write = (how) => (_e, name, bytes) => {
  if (!keep) return;
  saveRecording(name, Buffer.from(bytes), how);
};
ipcMain.on('keep:clip', write('writeFile'));
ipcMain.on('keep:more', write('appendFile'));
if (TEST)
  ipcMain.handle('test:save', (_e, name, bytes) => {
    const to = path.join(ROOT, '_lab', 'test', name);
    fs.mkdirSync(path.dirname(to), { recursive: true });
    fs.writeFileSync(to, Buffer.from(bytes));
    return true;
  });
if (TEST)
  ipcMain.handle('test:shot', async (_e, name) => {
    const img = await win.webContents.capturePage(),
      to = path.join(ROOT, '_lab', 'test', path.basename(name));
    fs.mkdirSync(path.dirname(to), { recursive: true });
    try {
      fs.writeFileSync(to, /\.jpg$/.test(to) ? img.toJPEG(86) : img.toPNG());
    } catch (e) {
      console.log('picture not saved:', e.code);
    }
    return true;
  });

let win = null;
app.whenReady().then(async () => {
  protocol.handle('app', async (req) => {
    const file = path.normalize(path.join(ROOT, decodeURIComponent(new URL(req.url).pathname)));
    if (!file.startsWith(ROOT + path.sep)) return new Response('no', { status: 403 });
    const local = path.relative(ROOT, file).split(path.sep).join('/');
    // The renderer has no reason to fetch recordings, configuration or sources.
    const allowed =
      local === 'index.html' ||
      local === 'src/ui/style.css' ||
      /^(assets|node_modules\/onnxruntime-web\/dist)\//.test(local) ||
      /^dist\/(game|ears|puppet)\.js$/.test(local) ||
      (TEST && /^(test\/|_lab\/face\/)/.test(local));
    if (!allowed) return new Response('no', { status: 403 });
    try {
      return new Response(await fs.promises.readFile(file), {
        headers: {
          'content-type': TYPES[path.extname(file)] || 'application/octet-stream',
          'cross-origin-opener-policy': 'same-origin',
          'cross-origin-embedder-policy': 'credentialless',
        },
      });
    } catch {
      return new Response('not found', { status: 404 });
    }
  });
  session.defaultSession.setPermissionRequestHandler((wc, what, done, d) => {
    const types = d?.mediaTypes || [],
      from = d?.requestingUrl || wc.getURL() || '';
    done(
      (!TEST &&
        what === 'media' &&
        wc === win?.webContents &&
        types.length > 0 &&
        types.every((t) => t === 'video' || t === 'audio') &&
        from.startsWith('app://show/')) ||
        what === 'fullscreen' ||
        (what === 'display-capture' && !!SCREEN),
    );
  });
  if (SCREEN) session.defaultSession.setDisplayMediaRequestHandler((request, done) => done({ video: request.frame }));
  const [w, h] = (ARG('size') || '1440x810').split('x').map(Number);
  win = new BrowserWindow({
    show: !TEST,
    ...(TEST ? { x: -6000, y: 0, skipTaskbar: true, focusable: false } : {}),
    width: w,
    height: h,
    useContentSize: true,
    minWidth: 960,
    minHeight: 540,
    backgroundColor: '#120709',
    autoHideMenuBar: true,
    title: "Don't Read My Lips",
    webPreferences: {
      backgroundThrottling: false,
      preload: path.join(ROOT, 'dist', 'preload.js'),
      contextIsolation: true,
      sandbox: true,
      nodeIntegration: false,
    },
  });
  if (!TEST || FILMED) {
    const { bindSmartSpectraIpc } = require('@smartspectra/node-sdk/main');
    bindSmartSpectraIpc(win);
  }
  win.webContents.setWindowOpenHandler(() => ({ action: 'deny' }));
  win.webContents.on('will-navigate', (e) => e.preventDefault());
  // The engine has to stop before the window goes, or it takes the process down with it.
  let leaving = false;
  win.on('close', (e) => {
    if (leaving) return;
    leaving = true;
    e.preventDefault();
    win.hide();
    Promise.race([
      win.webContents.executeJavaScript('window.__bye && window.__bye()').catch(() => {}),
      new Promise((r) => setTimeout(r, 6000)),
    ])
      .then(() => new Promise((r) => setTimeout(r, 400)))
      .then(() => written)
      .then(() => {
        closedByGame = true;
        win.destroy();
      });
  });
  if (TEST) {
    win.webContents.on('console-message', (e) => {
      if (!/Security Warning/.test(e.message)) console.log('page:', e.message.slice(0, 700));
    });
    win.webContents.on('render-process-gone', (_e, d) => console.log('page gone', d.reason));
  }
  if (TEST) {
    win.webContents.setAudioMuted(true);
    win.showInactive();
  } // outside the screen: runs like a real window without being in the way
  await win.loadURL('app://show/index.html' + (TEST ? '?test=' + encodeURIComponent(TEST) : ''));
  if (TEST) {
    if (SCREEN) setInterval(() => win.webContents.executeJavaScript('1', true).catch(() => {}), 1000); // counts as a click
    const t0 = Date.now(),
      timer = setInterval(async () => {
        const done = await win.webContents.executeJavaScript('window.__done || false').catch(() => false);
        if (done || Date.now() - t0 > Number(ARG('seconds') || 100) * 1000) {
          clearInterval(timer);
          const status = done === true ? 0 : done ? 1 : 3;
          console.log('test end:', status === 0 ? 'done' : done ? 'failed' : 'time is up');
          process.exitCode = status;
          closeStatus = status;
          if (FILMED || KEEP)
            win.close(); // the way a player leaves
          else app.exit(status);
        }
      }, 250);
  }
});
// By now the engine has been stopped and everything is saved. Its library still aborts while Node unwinds,
// which would show a crash message, so the process ends here instead of winding down.
app.on('window-all-closed', () => {
  if (engine) require('./tools/launch').finishNative(closedByGame && !writeFailed ? closeStatus : 1);
  else app.quit();
});
