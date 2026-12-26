'use strict';
// The native runtime needs an explicit process stop after its streams and the last
// window have closed. On Windows that final stop returns 1 even after a passing test.
// Report the actual result over a private parent/child pipe just before that stop.
const { fork } = require('node:child_process');
const path = require('node:path');
const channel = 'lips:window-closed';

function finishNative(status) {
  const end = () => process.kill(process.pid, 'SIGKILL');
  if (!process.send || !process.connected) return end();
  const timer = setTimeout(end, 1000);
  process.send({ type: channel, status }, () => {
    clearTimeout(timer);
    end();
  });
}

function exitStatus(code, signal, report) {
  const expectedStop = signal === 'SIGKILL' || (process.platform === 'win32' && code === 1 && !signal);
  const reported = report?.type === channel && [0, 1, 3].includes(report.status);
  if (expectedStop && reported) return report.status;
  if (signal) return 1;
  return code ?? 1;
}

function launch(args, project = path.resolve(__dirname, '..')) {
  const child = fork(project, args, {
    execPath: require('electron'),
    execArgv: [],
    stdio: ['inherit', 'inherit', 'inherit', 'ipc'],
  });
  let report;
  child.on('message', (m) => {
    if (m?.type === channel) report = m;
  });
  child.on('error', (error) => {
    console.error('Electron could not start.', error.code);
    process.exitCode = 1;
  });
  child.on('exit', (code, signal) => {
    process.exitCode = exitStatus(code, signal, report);
  });
}

if (require.main === module) launch(process.argv.slice(2));
module.exports = { finishNative, exitStatus, launch };
