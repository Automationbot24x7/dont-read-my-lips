'use strict';
// Processor use of this computer over the last second, 0 to 1.
const os = require('os');
const snap = () =>
  os.cpus().reduce(
    (a, c) => {
      const t = Object.values(c.times).reduce((x, y) => x + y, 0);
      return { idle: a.idle + c.times.idle, all: a.all + t };
    },
    { idle: 0, all: 0 },
  );
let last = snap(),
  value = 0;
module.exports = {
  start: () => {
    const t = setInterval(() => {
      const n = snap();
      if (n.all > last.all) value = 1 - (n.idle - last.idle) / (n.all - last.all);
      last = n;
    }, 1000);
    t.unref?.();
  },
  load: () => value,
};
if (require.main === module) {
  let n = 0;
  const t = setInterval(() => {
    const a = snap();
    setTimeout(() => {
      const b = snap();
      process.stdout.write(Math.round(100 * (1 - (b.idle - a.idle) / (b.all - a.all))) + '% ');
      if (++n >= Number(process.argv[2] || 8)) {
        clearInterval(t);
        console.log();
      }
    }, 800);
  }, 1000);
}
