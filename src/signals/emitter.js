export class Emitter {
  constructor() {
    this._f = {};
  }
  on(name, fn) {
    (this._f[name] ||= []).push(fn);
    return () => {
      this._f[name] = this._f[name].filter((x) => x !== fn);
    };
  }
  emit(name, ...a) {
    for (const fn of this._f[name] || []) fn(...a);
  }
}
