// Mrs Pike's false teeth. The only mouth in the house without lips.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { plain, HUES } from './materials.js';

const RAIL = { radius: 2.4, top: 1.59 }; // the edge of her box, see Stage.box
const LEG = 0.2; // the straight part behind the bow
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const smooth = (k) => k * k * (3 - 2 * k);

// A point on the bow of a jaw. `s` runs along it from one end (-1) over the front (0) to the other (1).
function bow(s, a, b) {
  const arc = (Math.PI / 2) * ((a + b) / 2),
    at = Math.abs(s) * (arc + LEG),
    side = Math.sign(s) || 1;
  if (at > arc) return { x: side * a, z: arc - at, turn: (side * Math.PI) / 2 };
  const w = at / ((a + b) / 2);
  return { x: side * a * Math.sin(w), z: b * Math.cos(w), turn: side * Math.atan2(b * Math.sin(w), a * Math.cos(w)) };
}
export class Teeth {
  constructor() {
    const gum = plain('#f2a2b4', { rough: 0.32, coat: 0.6, grainy: 0.12 }),
      ivory = plain('#fff2d6', { rough: 0.22, coat: 0.9, grainy: 0.06 }),
      gold = plain(HUES.gold, { rough: 0.22, metal: 0.95, grainy: 0.05 });
    this.group = new THREE.Group();
    this.upper = this.jaw(1, 0.44, 0.47, { gum, ivory, gold });
    this.lower = this.jaw(-1, 0.41, 0.44, { gum, ivory, gold });
    this.group.add(this.upper, this.lower);
    this.group.traverse((o) => {
      if (o.isMesh) o.castShadow = o.receiveShadow = true;
    });
    this.group.visible = false;
    this.from = new THREE.Vector3();
    this.eye = new THREE.Vector3();
    this.open = 0;
  }
  // Both jaws hang on the same hinge at the back, so opening is one turn.
  jaw(up, a, b, { gum, ivory, gold }) {
    const g = new THREE.Group(),
      hinge = -LEG - 0.04,
      put = (mesh, x, y, z) => {
        mesh.position.set(x, up * y, z - hinge);
        g.add(mesh);
        return mesh;
      };
    g.position.z = hinge;
    const path = new THREE.CatmullRomCurve3(
      Array.from({ length: 25 }, (_, i) => {
        const p = bow(i / 12 - 1, a, b);
        return new THREE.Vector3(p.x, 0, p.z);
      }),
    );
    put(new THREE.Mesh(new THREE.TubeGeometry(path, 60, 0.082, 14), gum), 0, 0.275, 0).scale.y = 1.25;
    for (const s of [-1, 1]) {
      const e = bow(s, a, b);
      put(new THREE.Mesh(new THREE.SphereGeometry(0.082, 16, 12), gum), e.x, 0.275, e.z).scale.y = 1.25;
      const spring = put(
        new THREE.Mesh(new THREE.TorusGeometry(0.06, 0.022, 8, 20), gold),
        s * (a + 0.02),
        0.05,
        hinge + 0.03,
      );
      spring.rotation.y = Math.PI / 2;
    }
    // the plate that sits against the palate
    const plate = new THREE.Mesh(new THREE.SphereGeometry(1, 36, 14, 0, 7, 0, Math.PI / 2), gum);
    put(plate, 0, 0.27, 0).scale.set(a + 0.03, up * (up > 0 ? 0.2 : 0.11), b + 0.03);
    const N = 6; // teeth on each side, the front ones tall and narrow
    let at = 0;
    for (let i = 0; i < N; i++) {
      const w = [0.128, 0.106, 0.112, 0.118, 0.15, 0.16][i] * (up > 0 ? 1 : 0.92),
        h = [0.27, 0.245, 0.26, 0.22, 0.2, 0.19][i],
        mid = at + w / 2;
      at += w + 0.004;
      for (const s of [-1, 1]) {
        const p = bow((s * mid) / ((Math.PI / 2) * ((a + b) / 2) + LEG), a, b),
          golden = up > 0 && i === 2 && s > 0,
          t = new THREE.Mesh(new RoundedBoxGeometry(w, h, i > 3 ? 0.15 : 0.085, 3, 0.034), golden ? gold : ivory);
        put(t, p.x, h / 2 + (up > 0 ? -0.012 : 0.004), p.z);
        t.rotation.set(0, p.turn, s * up * (i === 1 ? 0.05 : i === 2 ? -0.04 : 0.01));
        // the gum is a little hill over every tooth
        const hill = new THREE.Mesh(new THREE.SphereGeometry(1, 16, 12), gum);
        put(hill, p.x, h + 0.02, p.z);
        hill.scale.set(w * 0.66, 0.092, i > 3 ? 0.116 : 0.088);
        hill.rotation.y = p.turn;
      }
    }
    return g;
  }
  // s: { fly 0..1 out of her mouth and onto the rail, along (radians on the rail), hop 0..1, open 0..1, near 0..1 at the camera }
  pose(s, dt, mouth, camera) {
    const g = this.group;
    g.visible = !!s && s.fly > 0;
    if (!g.visible) return;
    this.open += (clamp(s.open || 0) - this.open) * Math.min(1, dt * 34);
    const from = g.parent.worldToLocal(mouth.getWorldPosition(this.from)).toArray();
    const a = s.along || 0,
      k = clamp(s.fly),
      e = smooth(k),
      to = [RAIL.radius * Math.sin(a), RAIL.top + 0.36, RAIL.radius * Math.cos(a)];
    g.position.set(...to.map((v, i) => from[i] + (v - from[i]) * e));
    g.position.y += 0.9 * Math.sin(Math.PI * k) + 0.3 * Math.sin(Math.PI * clamp(s.hop || 0));
    g.rotation.set((1 - k) * -5.2 - 0.16 * Math.sin(Math.PI * 2 * clamp(s.hop || 0)), a, 0);
    g.scale.setScalar(0.3 + 0.7 * Math.min(1, k * 1.6));
    if (s.near) {
      const n = clamp(s.near),
        to = g.parent.worldToLocal(this.eye.copy(camera.position)).sub(g.position);
      g.position.addScaledVector(to, 0.36 * n);
      g.rotation.y += (Math.atan2(to.x, to.z) - a) * n;
      g.rotation.x -= 0.1 * n;
    }
    this.upper.rotation.x = -0.62 * this.open;
    this.lower.rotation.x = 0.1 * this.open;
  }
}
