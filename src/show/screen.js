// Films the game's own window while somebody plays, for a demo that is really live. Only with --keep --screen.
// The camera picture cannot be in it, because the game never shows that picture anywhere.
const TYPES = ['video/webm;codecs=h264,opus', 'video/webm;codecs=vp9,opus', 'video/webm'];
export class Screen {
  // Has to be called while a click is still fresh, or the browser refuses.
  static async film({ sound, more }) {
    const picture = await navigator.mediaDevices.getDisplayMedia({
        video: { frameRate: { ideal: 60, max: 60 }, cursor: 'never' },
        audio: false,
      }),
      ear = sound.ctx.createMediaStreamDestination();
    sound.vol.connect(ear);
    const s = new Screen();
    s.rec = new MediaRecorder(new MediaStream([...picture.getVideoTracks(), ...ear.stream.getAudioTracks()]), {
      mimeType: TYPES.find((t) => MediaRecorder.isTypeSupported(t)),
      videoBitsPerSecond: 12e6,
      audioBitsPerSecond: 192e3,
    });
    s.saved = Promise.resolve();
    s.rec.ondataavailable = ({ data }) => {
      s.saved = s.saved.then(async () => data.size && more('screen.webm', new Uint8Array(await data.arrayBuffer())));
    };
    s.close = () => {
      sound.vol.disconnect(ear);
      for (const t of picture.getTracks()) t.stop();
    };
    s.rec.onstart = () => {
      s.began = performance.now();
    };
    s.rec.start(1000);
    return s;
  }
  // How long it has been running, to find a line of the tape in the film again.
  get seconds() {
    return this.began ? (performance.now() - this.began) / 1000 : 0;
  }
  async stop() {
    if (this.rec.state === 'inactive') return this.saved;
    await new Promise((r) => {
      this.rec.onstop = r;
      this.rec.stop();
    });
    this.close();
    return this.saved;
  }
}
