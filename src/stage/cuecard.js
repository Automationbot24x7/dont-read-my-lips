// The line to say, on a painted card that is pushed up into the picture on a stick.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { Spring } from './figures.js';
import { wood } from './materials.js';
import { TRICK, isHard } from '../show/letters.js';
import { drawLips } from '../ui/chart.js';

const W = 1536,
  H = 384,
  SKIN = {
    viv: { paper: '#c8f0e0', edge: '#1b8a86', ink: '#0d3532', hard: '#e8402a', tag: 'VIV SAYS', hint: 'LIPS STILL' },
    you: {
      paper: '#f7dcae',
      edge: '#8d5528',
      ink: '#3a1d0c',
      hard: '#3a1d0c',
      tag: 'CHIP SAYS (YOU)',
      hint: 'LIPS FREE',
    },
    back: { paper: '#fff4dc', edge: '#7d0f20', ink: '#3b0a12' },
  };
const GOOD = '#14706c',
  SO_SO = '#b86a00',
  BAD = '#c8301c';
const TYPE = '"Caprasimo Letters", "Instrument Sans"'; // digits come from the second one, see style.css
const RAIL = 540,
  FOOT = 58; // half length of the lip meter and its height above the lower edge, in card pixels
export class CueCard {
  constructor() {
    this.canvas = document.createElement('canvas');
    this.canvas.width = W;
    this.canvas.height = H;
    this.map = new THREE.CanvasTexture(this.canvas);
    this.map.colorSpace = THREE.SRGBColorSpace;
    this.map.anisotropy = 8;
    this.group = new THREE.Group();
    this.panel = new THREE.Group(); // everything that turns over, the stick stays
    this.face = new THREE.Mesh(
      new THREE.PlaneGeometry(6.5, 1.625),
      new THREE.MeshBasicMaterial({ map: this.map, transparent: true, toneMapped: false }),
    );
    this.face.position.z = 0.07;
    this.board = new THREE.Mesh(
      new RoundedBoxGeometry(6.5, 1.625, 0.12, 4, 0.05),
      new THREE.MeshStandardMaterial({ color: '#c79a5e', roughness: 0.8 }),
    );
    const stick = new THREE.Mesh(
      new RoundedBoxGeometry(0.3, 2.6, 0.12, 3, 0.05),
      wood('#c8894c', '#8d5528', { scale: 1.2 }),
    );
    stick.position.set(0, -1.9, -0.06);
    this.panel.add(this.board, this.face);
    this.group.add(this.panel, stick);
    this.lamp();
    this.meter();
    this.y = new Spring(-3.4, 95, 13);
    this.rise = new Spring(0, 420, 24);
    this.tilt = new Spring(0, 60, 6);
    this.up = false;
    this.shown = null;
  }
  // The lamp pops up on top of the card, with light all around it: now it is your turn. Afterwards it goes away again.
  lamp() {
    const c = document.createElement('canvas');
    c.width = 512;
    c.height = 128;
    const g = c.getContext('2d');
    g.fillStyle = '#fff';
    g.font = `92px ${TYPE}`;
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillText('SPEAK NOW', 256, 66, 470);
    const t = new THREE.CanvasTexture(c),
      b = new THREE.Group();
    this.lampText = new THREE.MeshBasicMaterial({ map: t, transparent: true, color: '#8a4a40', toneMapped: false });
    this.lampBox = new THREE.MeshStandardMaterial({
      color: '#5a0f16',
      roughness: 0.4,
      emissive: '#ff2a12',
      emissiveIntensity: 0,
    });
    const box = new THREE.Mesh(new RoundedBoxGeometry(1.9, 0.46, 0.3, 4, 0.12), this.lampBox),
      brass = new THREE.Mesh(
        new RoundedBoxGeometry(2.04, 0.58, 0.22, 4, 0.14),
        new THREE.MeshStandardMaterial({ color: '#d9a03a', metalness: 0.9, roughness: 0.35 }),
      ),
      text = new THREE.Mesh(new THREE.PlaneGeometry(1.7, 0.425), this.lampText);
    brass.position.z = -0.05;
    text.position.z = 0.16;
    b.add(brass, box, text);
    b.position.z = 0.02;
    this.panel.add(b);
    this.lampGroup = b;
    const h = document.createElement('canvas');
    h.width = 512;
    h.height = 192;
    const q = h.getContext('2d');
    q.filter = 'blur(16px)';
    q.strokeStyle = '#fff';
    q.lineWidth = 26;
    q.beginPath();
    q.roundRect(46, 46, 420, 100, 22);
    q.stroke();
    this.halo = new THREE.MeshBasicMaterial({
      map: new THREE.CanvasTexture(h),
      transparent: true,
      opacity: 0,
      color: '#ffb35a',
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      toneMapped: false,
    });
    const halo = new THREE.Mesh(new THREE.PlaneGeometry((6.5 * 512) / 420, (1.625 * 192) / 100), this.halo);
    halo.position.z = -0.12;
    this.panel.add(halo);
    this.lit = 0;
    this.on = false;
  }
  // The lip meter sits where you are reading anyway: the frame of the card changes colour, and a bar along the foot
  // grows from the middle like a mouth. The red ends are your personal limit.
  meter() {
    const c = document.createElement('canvas');
    c.width = 1024;
    c.height = 256;
    const g = c.getContext('2d');
    g.strokeStyle = '#fff';
    g.lineWidth = 12;
    g.beginPath();
    g.roundRect(14.7, 14.7, 994.6, 226.6, 17);
    g.stroke();
    const t = new THREE.CanvasTexture(c);
    t.anisotropy = 8;
    const px = 6.5 / W;
    this.tone = {
      still: new THREE.Color('#1b8a86'),
      near: new THREE.Color('#f0a51e'),
      over: new THREE.Color('#f03a22'),
    };
    this.rimM = new THREE.MeshBasicMaterial({ map: t, transparent: true, toneMapped: false });
    this.rim = new THREE.Mesh(new THREE.PlaneGeometry(6.5, 1.625), this.rimM);
    this.rim.position.z = 0.08;
    this.rimC = c;
    this.barM = new THREE.MeshBasicMaterial({ toneMapped: false });
    this.bar = new THREE.Mesh(new THREE.PlaneGeometry(2 * RAIL * px, 24 * px), this.barM);
    this.bar.position.set(0, (FOOT - H / 2) * px, 0.082);
    this.panel.add(this.rim, this.bar);
    this.strain = 0;
    this.seen = 0;
  }
  live(on) {
    this.on = on;
  }
  show(line) {
    this.flat();
    this.next = line;
    if (this.up || this.y.v > -2.6) {
      this.up = false;
      this.wait = true;
    } else this.paint(line);
  }
  hide() {
    this.flat();
    this.up = false;
    this.wait = false;
  }
  flat() {
    this.over = null;
    this.panel.rotation.x = 0;
  }
  // Turns the card over. On its back are the two witnesses, see verdict().
  flip(line) {
    if (!this.up || this.wait) return this.show(line);
    this.over = { line, k: 0 };
  }
  paint(line) {
    this.shown = line;
    this.rim.visible = this.bar.visible = !this.watching && line.who === 'viv';
    this.draw(line);
    if (this.rim.visible && this.rimC) {
      const g = this.rimC.getContext('2d');
      g.clearRect(33, 0, this.tag * (2 / 3) + 2, 40);
      this.rimM.map.needsUpdate = true;
      this.rimC = null;
    }
    this.up = true;
    this.wait = false;
    this.tilt.d = 0.9;
  }
  // An empty painted card. Comes back with what draws on it.
  blank(s, seed) {
    const g = this.canvas.getContext('2d');
    g.clearRect(0, 0, W, H);
    g.fillStyle = s.paper;
    g.beginPath();
    g.roundRect(6, 6, W - 12, H - 12, 34);
    g.fill();
    g.lineWidth = 9;
    g.strokeStyle = s.edge;
    g.beginPath();
    g.roundRect(22, 22, W - 44, H - 44, 24);
    g.stroke();
    const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    for (let i = 0; i < 420; i++) {
      g.fillStyle = `rgba(70,40,10,${rnd() * 0.05})`;
      g.fillRect(rnd() * W, rnd() * H, 1 + rnd() * 3, 1 + rnd() * 3);
    }
    return g;
  }
  // The little label at the upper edge. Comes back with its width.
  label(g, s, text, x) {
    g.font = '700 30px "Instrument Sans"';
    g.textAlign = 'left';
    g.textBaseline = 'middle';
    const w = g.measureText(text).width + 44;
    g.fillStyle = s.edge;
    g.beginPath();
    g.roundRect(x, 6, w, 48, [0, 0, 16, 16]);
    g.fill();
    g.fillStyle = s.paper;
    g.fillText(text, x + 22, 31);
    return w;
  }
  draw(line) {
    if (line.who === 'verdict') return this.verdict(line);
    const { who = 'viv', text = '' } = line,
      s = this.watching ? { ...SKIN[who], hint: '', ...(who === 'you' && { tag: 'CHIP SAYS' }) } : SKIN[who],
      g = this.blank(s, text.length + 7);
    this.tag = this.label(g, s, s.tag, 52);
    g.fillStyle = s.edge;
    g.textAlign = 'right';
    g.font = '700 34px "Instrument Sans"';
    g.fillText(s.hint, W - 58, 54);
    // the biggest letters that fit in at most three rows. Yours leave room above for the letters to say instead.
    let size = 118,
      rows;
    const trick = who === 'viv' && !this.watching,
      high = trick ? 1.3 : 1.06;
    for (; size > 46; size -= 4) {
      g.font = `700 ${size}px ${TYPE}`;
      rows = [];
      let row = '';
      for (const w of text.split(' ')) {
        const t = row ? row + ' ' + w : w;
        if (g.measureText(t).width > W - 150 && row) {
          rows.push(row);
          row = w;
        } else row = t;
      }
      rows.push(row);
      if (
        rows.length * size * high < H - (trick ? 140 : 104) &&
        Math.max(...rows.map((r) => g.measureText(r).width)) <= W - 150
      )
        break;
    }
    for (let w = W - 170; rows.length > 1 && w > 500; w -= 20) {
      const r = [];
      let row = '';
      for (const x of text.split(' ')) {
        const t = row ? row + ' ' + x : x;
        if (g.measureText(t).width > w && row) {
          r.push(row);
          row = x;
        } else row = t;
      }
      r.push(row);
      if (r.length !== rows.length || Math.max(...r.map((q) => g.measureText(q).width)) > w) break;
      rows = r;
    } // rows of about the same length
    const lh = size * high,
      top = (H + 34) / 2 - (trick ? 22 - size * 0.15 : 0) - ((rows.length - 1) * lh) / 2;
    g.textBaseline = 'middle';
    g.textAlign = 'left';
    rows.forEach((r, k) => {
      let x = (W - g.measureText(r).width) / 2;
      const y = top + k * lh;
      for (let i = 0; i < r.length; i++) {
        const w = g.measureText(r.slice(0, i + 1)).width - g.measureText(r.slice(0, i)).width,
          hard = who === 'viv' && isHard(r, i);
        g.fillStyle = hard ? s.hard : s.ink;
        g.fillText(r[i], x, y);
        if (hard && trick) {
          g.save();
          g.font = `700 ${size * 0.44}px "Instrument Sans"`;
          g.textAlign = 'center';
          g.fillStyle = '#14706c';
          g.fillText(TRICK[r[i].toLowerCase()], x + w / 2, y - size * 0.66);
          g.restore();
        }
        x += w;
      }
    });
    if (trick) {
      const y = H - FOOT;
      g.fillStyle = 'rgba(13,53,50,.2)';
      g.beginPath();
      g.roundRect(W / 2 - RAIL - 7, y - 19, 2 * RAIL + 14, 38, 19);
      g.fill();
      g.fillStyle = 'rgba(232,64,42,.62)';
      for (const x of [W / 2 - RAIL - 7, W / 2 + RAIL - 53]) {
        g.beginPath();
        g.roundRect(x, y - 19, 60, 38, x < W / 2 ? [19, 0, 0, 19] : [0, 19, 19, 0]);
        g.fill();
      }
    }
    this.map.needsUpdate = true;
  }
  // Two witnesses who cannot both be right. The webcam saw nobody talk, and the crowd heard every word.
  // graph: the lips during the line, seen: how much of it the engine took for talking, heard: [{ word, ok }], got and of: words understood
  verdict({ graph, seen, heard, got, of }) {
    const s = SKIN.back,
      g = this.blank(s, heard.length + 11),
      MID = 756;
    this.label(g, s, 'THE WEBCAM SAW', 52);
    this.label(g, s, 'THE CROWD HEARD', MID + 40);
    g.strokeStyle = 'rgba(125,15,32,.35)';
    g.lineWidth = 4;
    g.setLineDash([4, 14]);
    g.lineCap = 'round';
    g.beginPath();
    g.moveTo(MID, 78);
    g.lineTo(MID, H - 50);
    g.stroke();
    g.setLineDash([]);
    g.lineCap = 'butt';
    drawLips(g, graph, { left: 128, right: MID - 44, top: 76, bottom: 258, ink: s.ink });
    const [saw, tone] = graph.slip
      ? [graph.word ? `lips moved: \u201c${graph.word}\u201d` : 'lips moving', BAD]
      : seen == null
        ? ['still lips', GOOD]
        : seen <= 0.15
          ? ['nobody talking', GOOD]
          : seen <= 0.5
            ? ['hardly any talking', SO_SO]
            : ['somebody talking', BAD];
    g.textBaseline = 'middle';
    const below = (text, x, colour) => {
      for (let size = 54; size > 30; size -= 2) {
        g.font = `700 ${size}px ${TYPE}`;
        if (g.measureText(text).width < MID - 102) break;
      }
      g.textAlign = 'left';
      g.fillStyle = colour;
      g.fillText(text, x, 313);
    };
    below(saw, 58, tone);
    below(
      got >= of ? 'every word' : got ? `${got} of ${of} words` : 'not one word',
      MID + 46,
      got >= of * 0.68 ? GOOD : BAD,
    );
    // the sentence as large as it fits, wrong words in red
    const said = heard.length ? heard : [{ word: 'nothing', ok: false }],
      wide = W - MID - 104;
    let size = 88,
      rows;
    for (; size > 34; size -= 3) {
      g.font = `700 ${size}px ${TYPE}`;
      const gap = g.measureText(' ').width;
      rows = [[]];
      let x = 0;
      for (const w of said) {
        const long = g.measureText(w.word).width;
        if (x && x + long > wide) {
          rows.push([]);
          x = 0;
        }
        rows.at(-1).push({ ...w, x, long });
        x += long + gap;
      }
      if (rows.length * size * 1.08 < 196 && rows.every((r) => r.at(-1).x + r.at(-1).long <= wide)) break;
    }
    rows.forEach((r, k) => {
      const y = 170 + (k - (rows.length - 1) / 2) * size * 1.08;
      for (const w of r) {
        g.fillStyle = w.ok ? s.ink : BAD;
        g.fillText(w.word, MID + 46 + w.x, y);
      }
    });
    this.map.needsUpdate = true;
  }
  update(dt, t) {
    const o = this.over;
    if (o) {
      const before = o.k;
      o.k = Math.min(1, o.k + dt / 0.36);
      if (before < 0.5 && o.k >= 0.5) this.paint(o.line);
      const k = o.k * o.k * (3 - 2 * o.k);
      this.panel.rotation.x = Math.PI * (o.k < 0.5 ? k : k - 1);
      if (o.k >= 1) this.over = null;
    }
    this.lit += ((this.on ? 1 : 0) - this.lit) * Math.min(1, dt * 18);
    const l = this.lit * (0.88 + 0.12 * Math.sin(t * 9)),
      up = this.rise.to(this.on && this.up && !this.watching ? 1 : 0, dt);
    this.lampGroup.visible = up > 0.03;
    this.lampGroup.scale.y = Math.max(0.03, up);
    this.lampGroup.position.y = 0.79 + 0.23 * up;
    this.halo.visible = this.lampGroup.visible;
    this.lampBox.emissiveIntensity = 2.6 * l;
    this.lampText.color.setRGB(0.36 + 0.64 * l, 0.13 + 0.85 * l, 0.11 + 0.75 * l);
    this.halo.opacity = 0.95 * l;
    const k = (this.seen += (this.strain - this.seen) * Math.min(1, dt * (this.strain > this.seen ? 26 : 8))),
      T = this.tone;
    this.bar.scale.x = Math.max(0.018, k);
    this.barM.color.copy(T.still);
    if (k > 0.45) this.barM.color.lerp(T.near, Math.min(1, (k - 0.45) / 0.3));
    if (k > 0.8) this.barM.color.lerp(T.over, Math.min(1, (k - 0.8) / 0.15));
    this.rimM.color.copy(this.barM.color);
    if (this.wait && this.y.v < -2.6) this.paint(this.next);
    const y = this.y.to(this.up ? 0 : -3.4, dt);
    this.group.position.y = this.base + y;
    this.group.rotation.z = this.tilt.to(0, dt) * 0.12 + 0.012 * Math.sin(t * 1.3);
    this.group.visible = y > -3.2;
  }
}
