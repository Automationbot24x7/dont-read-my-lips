// Runs in the audio thread: hands the raw voice to the game and, when asked, plays it back changed.
import { Gate, Shifter } from './shifter.js';
class Puppet extends AudioWorkletProcessor {
  constructor() {
    super();
    this.shift = new Shifter(sampleRate);
    this.gate = new Gate(sampleRate);
    this.block = new Float32Array(1024);
    this.n = 0;
    this.out = 0;
    this.want = 0;
    this.tmp = new Float32Array(128);
    this.port.onmessage = ({ data }) => {
      if (data.ratio) this.shift.ratio = data.ratio;
      if (data.gate) this.gate.open = data.gate;
      if (data.live != null) this.want = data.live ? 1 : 0;
    };
  }
  process(inputs, outputs) {
    const x = inputs[0]?.[0],
      y = outputs[0][0];
    if (!x) return true;
    this.shift.process(x, this.tmp);
    for (let i = 0; i < y.length; i++) {
      this.out += (this.want - this.out) * 0.004;
      y[i] = this.tmp[i] * this.out * this.gate.step(x[i]);
    }
    this.block.set(x, this.n);
    this.n += x.length;
    if (this.n >= 1024) {
      this.port.postMessage(this.block, [this.block.buffer]);
      this.block = new Float32Array(1024);
      this.n = 0;
    }
    return true;
  }
}
registerProcessor('puppet', Puppet);
