'use strict';
// node build.js         bundles the desktop game into dist/
// node build.js --film  bundles the film machine's page (tools/film)
// node build.js --site  builds the browser version (a recorded show) into site/, ready for any static host
const esbuild = require('esbuild'),
  fs = require('fs'),
  path = require('path'),
  arg = (n, or) => (process.argv.find((a) => a.startsWith(`--${n}=`)) || '').slice(n.length + 3) || or;
const web = {
  bundle: true,
  format: 'esm',
  platform: 'browser',
  target: 'chrome130',
  logLevel: 'warning',
  minify: process.argv.includes('--small'),
};
const desktop = () =>
  Promise.all([
    esbuild.build({ ...web, entryPoints: { game: 'src/desk.js' }, outdir: 'dist' }),
    esbuild.build({
      ...web,
      entryPoints: { ears: 'src/voice/ears-worker.js', puppet: 'src/voice/puppet-worklet.js' },
      outdir: 'dist',
    }),
    esbuild.build({
      bundle: true,
      entryPoints: ['preload.js'],
      outfile: 'dist/preload.js',
      platform: 'node',
      external: ['electron'],
      logLevel: 'warning',
    }),
  ]);
const site = async () => {
  const to = path.join(__dirname, 'site'),
    tape = path.resolve(arg('tape', 'web/tape')),
    files = require('./tools/public-tape').browserFiles(tape);
  if (fs.existsSync(to) && fs.lstatSync(to).isSymbolicLink()) throw new Error('site/ must be a local build directory.');
  fs.rmSync(to, { recursive: true, force: true });
  fs.mkdirSync(to, { recursive: true });
  await esbuild.build({
    ...web,
    minify: true,
    target: ['chrome111', 'firefox115', 'safari16.4'],
    entryPoints: { game: 'src/web.js' },
    outdir: to,
  });
  fs.cpSync('assets', path.join(to, 'assets'), { recursive: true });
  fs.mkdirSync(path.join(to, 'tape'));
  for (const f of files) fs.copyFileSync(path.join(tape, f), path.join(to, 'tape', f));
  for (const f of fs.readdirSync('web'))
    if (/\.(png|jpg|ico)$/.test(f)) fs.copyFileSync(path.join('web', f), path.join(to, f));
  fs.writeFileSync(
    path.join(to, 'style.css'),
    fs.readFileSync('src/ui/style.css', 'utf8').replaceAll('../../assets/', 'assets/'),
  );
  fs.writeFileSync(
    path.join(to, 'index.html'),
    fs
      .readFileSync('web/index.html', 'utf8')
      .replaceAll('%HOME%', arg('home', 'https://github.com/Automationbot24x7/dont-read-my-lips'))
      .replaceAll('%DEMO%', arg('demo', ''))
      .replaceAll('%PAGE%', arg('page', '')),
  );
};
const film = () => esbuild.build({ ...web, entryPoints: { film: 'src/film.js' }, outdir: 'dist' });
(process.argv.includes('--site') ? site() : process.argv.includes('--film') ? film() : desktop()).then(
  () => console.log('built'),
  (e) => {
    console.error(e.message || e);
    process.exit(1);
  },
);
