'use strict';
if (!process.argv.includes('--no-engine')) {
  try {
    require('@smartspectra/node-sdk/preload');
  } catch {}
}
const { contextBridge, ipcRenderer: r } = require('electron');
contextBridge.exposeInMainWorld('desk', {
  key: () => r.invoke('key:read'),
  saveKey: (t) => r.invoke('key:save', t),
  forgetKey: () => r.invoke('key:forget'),
  openKeys: () => r.invoke('open:keys'),
  openPrivacy: () => r.invoke('open:privacy'),
  remember: () => r.invoke('memory:read'),
  store: (o) => r.invoke('memory:write', o),
  wipe: () => r.invoke('memory:wipe'),
  cameraStatus: () => r.invoke('camera:status'),
  cameraSettings: () => r.invoke('camera:settings'),
  load: () => r.invoke('load'),
  stuck: () => r.invoke('stuck'),
  cores: () => r.invoke('cores'),
  ahead: (on) => r.invoke('ahead', on),
  saveFile: (name, bytes) => r.invoke('save:file', name, bytes),
  keeping: () => r.invoke('keep:on'),
  keepStart: () => r.invoke('keep:start'),
  keepFlush: () => r.invoke('keep:flush'),
  keepRaw: (ts, b) => r.send('keep:raw', ts, b),
  note: (o) => r.send('keep:note', o),
  keepClip: (n, b) => r.send('keep:clip', n, b),
  keepMore: (n, b) => r.send('keep:more', n, b),
  testSave: (n, b) => r.invoke('test:save', n, b),
  testShot: (n) => r.invoke('test:shot', n),
});
