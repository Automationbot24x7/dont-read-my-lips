'use strict';
// Draws a taped show into a film that cannot stutter, however busy the computer is.
//   electron tools/film/main.js --plan=plan.json --out=film.mp4 --ffmpeg=path [--tape=folder] [--told=folder] [--size=1920x1080] [--parts=3] [--fine=2]
// One quick pass finds the length and writes the sound, then several processes share the pictures.
const { app, BrowserWindow, protocol } = require('electron'),
  { spawn, execFileSync } = require('child_process'),
  fs = require('fs'),
  os = require('os'),
  path = require('path');
const arg = (n, or = '') => (process.argv.find((a) => a.startsWith(`--${n}=`)) || '').slice(n.length + 3) || or,
  ROOT = path.join(__dirname, '..', '..'),
  FPS = Number(arg('fps', '60')),
  [W, H] = arg('size', '1920x1080').split('x').map(Number),
  out = path.resolve(arg('out', 'film.mp4')),
  ff = arg('ffmpeg', 'ffmpeg'),
  part = arg('part'),
  tape = path.resolve(arg('tape', 'web/tape')),
  told = path.resolve(arg('told', 'told')),
  capture = arg('capture') ? path.resolve(arg('capture')) : null,
  work = out.replace(/\.mp4$/, '-work');
const TYPES = {
    '.html': 'text/html',
    '.js': 'text/javascript',
    '.css': 'text/css',
    '.json': 'application/json',
    '.glb': 'model/gltf-binary',
    '.jpg': 'image/jpeg',
    '.mp3': 'audio/mpeg',
    '.woff2': 'font/woff2',
  },
  PAGE =
    '<!doctype html><meta charset="utf-8"><link rel="stylesheet" href="/src/ui/style.css"><canvas id="stage"></canvas><div id="shade"></div><div id="ui"></div><script type="module" src="/dist/film.js"></script>';
app.setPath('userData', path.join(os.tmpdir(), 'dont-read-my-lips-film-' + (part || 'lead').replace(/\W/g, '-')));
for (const s of ['force_high_performance_gpu']) app.commandLine.appendSwitch(s);
app.commandLine.appendSwitch('force-device-scale-factor', '1');
app.commandLine.appendSwitch('disable-features', 'CalculateNativeWinOcclusion');
protocol.registerSchemesAsPrivileged([
  { scheme: 'film', privileges: { standard: true, secure: true, supportFetchAPI: true, stream: true } },
]);
const x264 = [
  '-c:v',
  'libx264',
  '-preset',
  arg('preset', 'medium'),
  '-threads',
  arg('threads', '2'),
  '-crf',
  arg('crf', '18'),
  '-pix_fmt',
  'yuv420p',
  '-color_primaries',
  'bt709',
  '-color_trc',
  'bt709',
  '-colorspace',
  'bt709',
];
app.on('window-all-closed', () => {
  /* the lead goes on without a window */
});
app
  .whenReady()
  .then(async () => {
    fs.mkdirSync(work, { recursive: true });
    protocol.handle('film', async (req) => {
      const u = decodeURIComponent(new URL(req.url).pathname);
      if (req.method === 'POST') {
        fs.writeFileSync(path.join(work, path.basename(u)), Buffer.from(await req.arrayBuffer()));
        return new Response('ok');
      }
      if (u === '/') return new Response(PAGE, { headers: { 'content-type': 'text/html' } });
      const f =
        capture && /^\/capture\/frame-\d{4}\.jpg$/.test(u)
          ? path.join(capture, path.basename(u))
          : u.startsWith('/tape/')
            ? path.join(tape, u.slice(6))
            : u.startsWith('/told/')
              ? path.join(told, u.slice(6))
              : path.join(ROOT, u);
      try {
        return new Response(await fs.promises.readFile(f), {
          headers: { 'content-type': TYPES[path.extname(f)] || 'application/octet-stream' },
        });
      } catch {
        return new Response('not found', { status: 404 });
      }
    });
    const win = new BrowserWindow({
        x: -6000,
        y: 0,
        width: W,
        height: H,
        frame: false,
        useContentSize: true,
        show: false,
        skipTaskbar: true,
        focusable: false,
        webPreferences: {
          backgroundThrottling: false,
          contextIsolation: false,
          sandbox: false,
          preload: path.join(__dirname, 'clock.js'),
        },
      }),
      js = (c) => win.webContents.executeJavaScript(c);
    win.setContentSize(W, H);
    win.webContents.setAudioMuted(true);
    win.showInactive();
    win.webContents.on('console-message', (e) => {
      if (!/Security Warning/.test(e.message)) console.log((part || 'lead') + ':', e.message.slice(0, 500));
    });
    await win.loadURL('film://show/?fine=' + (part ? arg('fine', '1') : 1));
    const t0 = Date.now();
    while (!(await js('window.__loaded || false'))) {
      await js('__film.step(16.6667)');
      if (Date.now() - t0 > 90000) {
        console.log('FAILED to load');
        return app.exit(1);
      }
    }
    const sounds = ['sound', 'voice']
      .flatMap((d) => fs.readdirSync(path.join(ROOT, 'assets', d)).map((f) => d + '/' + f))
      .concat(
        fs.existsSync(told)
          ? fs
              .readdirSync(told)
              .filter((f) => /mp3$/.test(f))
              .map((f) => '../told/' + f)
          : [],
      );
    const plan = JSON.parse(fs.readFileSync(arg('plan'), 'utf8'));
    await js(`window.__sounds = ${JSON.stringify(sounds)}; __film.seed(4711); __roll(${JSON.stringify(plan)})`);
    while (!(await js('window.__filmState?.rolling || window.__filmState?.failed || false')))
      await js('new Promise((r) => __film.real.timeout(r, 30))');
    const [from, to] = part ? part.split('-').map(Number) : [0, 0],
      step = 1000 / FPS;
    const stills = new Set(
      arg('stills')
        ? arg('stills')
            .split(',')
            .map((t) => Math.round(Number(t) * FPS))
        : [],
    );
    let f = 0,
      status,
      ffm = null,
      sent = 0;
    const spent = [0, 0, 0, 0],
      clock = (i, a) => {
        const b = performance.now();
        spent[i] += b - a;
        return b;
      };
    const real = 'game.stage.render = game.stage.render_',
      none = 'game.stage.render_ ??= game.stage.render.bind(game.stage); game.stage.render = () => {}';
    await js(none + '; 0');
    if (part) {
      ffm = spawn(
        ff,
        [
          '-y',
          '-v',
          'error',
          '-f',
          'rawvideo',
          '-pix_fmt',
          'bgra',
          '-s',
          `${W}x${H}`,
          '-r',
          String(FPS),
          '-i',
          '-',
          '-vf',
          'scale=out_color_matrix=bt709:out_range=tv',
          ...x264,
          path.join(work, `part-${String(from).padStart(6, '0')}.mp4`),
        ],
        { stdio: ['pipe', 'inherit', 'inherit'], windowsHide: true },
      );
      status = new Promise((resolve) => ffm.once('close', (code) => resolve(code ?? 1)));
      ffm.on('error', (e) => {
        console.log('Encoder error', e.message);
        app.exit(1);
      });
      ffm.stdin.on('error', (e) => {
        console.log('Encoder input error', e.message);
        app.exit(1);
      });
    }
    for (;;) {
      if ((part && f === from) || stills.has(f)) await js(real + '; 0');
      let t = performance.now();
      const s = await js(`__film.step(${step})`);
      if (part && f >= from) t = clock(0, t);
      if (s?.done) {
        if (s.failed) {
          console.log('FAILED', s.failed);
          return app.exit(1);
        }
        break;
      }
      if (stills.has(f)) {
        await js('__film.shown()');
        const image = await win.webContents.capturePage();
        fs.writeFileSync(path.join(work, 'still-' + String(f).padStart(6, '0') + '-frame.jpg'), image.toJPEG(93));
        await js(none + ';0');
      }
      if (part && f >= from) {
        await js('__film.shown()');
        t = clock(1, t);
        let img = await win.webContents.capturePage();
        t = clock(2, t);
        const z = img.getSize();
        if (z.width !== W || z.height !== H) img = img.crop({ x: 0, y: 0, width: W, height: H });
        if (!ffm.stdin.write(img.toBitmap())) await new Promise((r) => ffm.stdin.once('drain', r));
        clock(3, t);
        if (++sent % 60 === 0)
          console.log(
            `${part}: ${sent} pictures, ${((1000 * sent) / spent.reduce((x, y) => x + y)).toFixed(1)} a second (step ${(spent[0] / sent).toFixed(0)}, shown ${(spent[1] / sent).toFixed(0)}, copy ${(spent[2] / sent).toFixed(0)}, write ${(spent[3] / sent).toFixed(0)} ms)`,
          );
      }
      f++;
      if (part && f >= to) break;
    }
    if (part) {
      ffm.stdin.end();
      const code = await status;
      if (sent !== to - from) console.log('Frame count mismatch', sent, to - from);
      return app.exit(code || Number(sent !== to - from));
    }
    fs.writeFileSync(path.join(work, 'events.json'), JSON.stringify(await js('game.events'), null, 2));
    await js('game.wav()');
    console.log(
      'length',
      (f / FPS).toFixed(2),
      's,',
      f,
      'pictures, simulated in',
      ((Date.now() - t0) / 1000).toFixed(0),
      's',
    );
    win.destroy();
    if (process.argv.includes('--sound-only') || stills.size) return app.exit(0);
    const only = arg('only'),
      a = only ? Math.round(only.split('-')[0] * FPS) : 0,
      b = only ? Math.min(f, Math.round(only.split('-')[1] * FPS)) : f,
      n = Number(arg('parts', '1')),
      size = Math.ceil((b - a) / n),
      jobs = [],
      list = [];
    if (!Number.isInteger(n) || n < 1 || n > 8 || a < 0 || !(b > a))
      throw new Error('Invalid film range or part count');
    for (let i = 0; i < n; i++) {
      if (a + i * size >= b) break;
      list.push('part-' + String(a + i * size).padStart(6, '0') + '.mp4');
      const p = `${a + i * size}-${Math.min(b, a + (i + 1) * size)}`;
      jobs.push(
        new Promise((r) =>
          spawn(
            process.execPath,
            [__filename, ...process.argv.slice(2).filter((x) => x.startsWith('--')), '--part=' + p],
            { stdio: 'inherit', windowsHide: true },
          )
            .on('error', () => r(1))
            .on('close', (code) => r(code ?? 1)),
        ),
      );
    }
    const codes = await Promise.all(jobs);
    if (codes.some((c) => c)) {
      console.log('FAILED parts', codes);
      return app.exit(1);
    }
    fs.writeFileSync(path.join(work, 'list.txt'), list.map((x) => `file '${x}'`).join('\n'));
    execFileSync(
      ff,
      [
        '-y',
        '-v',
        'error',
        '-f',
        'concat',
        '-safe',
        '0',
        '-i',
        path.join(work, 'list.txt'),
        '-ss',
        String(a / FPS),
        '-t',
        String((b - a) / FPS),
        '-i',
        path.join(work, 'sound.wav'),
        '-map',
        '0:v',
        '-map',
        '1:a',
        '-c:v',
        'copy',
        '-af',
        'loudnorm=I=-16:TP=-2:LRA=11',
        '-ar',
        '48000',
        '-c:a',
        'aac',
        '-b:a',
        '192k',
        '-movflags',
        '+faststart',
        out,
      ],
      { stdio: 'inherit', windowsHide: true },
    );
    for (const x of list) fs.rmSync(path.join(work, x));
    console.log('film', out, ((Date.now() - t0) / 1000).toFixed(0), 's');
    app.exit(0);
  })
  .catch((e) => {
    console.log('FAILED', e.message);
    app.exit(1);
  });
