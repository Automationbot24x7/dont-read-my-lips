// The little theatre: light, backdrop, curtain, boards, the trunk, and the figures on it.
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { furLayers, HUES, wood, plain, velvet, felt } from './materials.js';
import { loadViv, loadYou, loadPike, Spring } from './figures.js';
import { CueCard } from './cuecard.js';
import { Teeth } from './teeth.js';

const W = 21,
  FLOOR = -0.86;

function backdropTexture() {
  const c = document.createElement('canvas');
  c.width = 2048;
  c.height = 1280;
  const g = c.getContext('2d');
  let seed = 5;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  g.fillStyle = HUES.mustard;
  g.fillRect(0, 0, 2048, 1280);
  const cx = 1024,
    cy = 820,
    rays = 26;
  for (let i = 0; i < rays; i += 2) {
    const a = (i / rays) * Math.PI * 2 + 0.03,
      b = ((i + 1) / rays) * Math.PI * 2 + 0.03;
    g.fillStyle = HUES.mustardLight;
    g.beginPath();
    g.moveTo(cx, cy);
    g.lineTo(cx + 2600 * Math.cos(a + (rnd() - 0.5) * 0.012), cy + 2600 * Math.sin(a));
    g.lineTo(cx + 2600 * Math.cos(b + (rnd() - 0.5) * 0.012), cy + 2600 * Math.sin(b));
    g.fill();
  }
  // brush marks along the rays
  for (let i = 0; i < 5200; i++) {
    const a = rnd() * Math.PI * 2,
      r = 80 + rnd() * 1500,
      l = 30 + rnd() * 160;
    g.strokeStyle = rnd() > 0.5 ? `rgba(255,236,170,${0.02 + rnd() * 0.05})` : `rgba(140,72,8,${0.02 + rnd() * 0.05})`;
    g.lineWidth = 1 + rnd() * 5;
    g.beginPath();
    g.moveTo(cx + r * Math.cos(a), cy + r * Math.sin(a));
    g.lineTo(cx + (r + l) * Math.cos(a + 0.004), cy + (r + l) * Math.sin(a + 0.004));
    g.stroke();
  }
  // stars
  const star = (x, y, r, rot, fill) => {
    g.save();
    g.translate(x, y);
    g.rotate(rot);
    g.beginPath();
    for (let k = 0; k < 10; k++) {
      const q = k % 2 ? r * 0.45 : r,
        a = -Math.PI / 2 + (k * Math.PI) / 5;
      g.lineTo(q * Math.cos(a), q * Math.sin(a));
    }
    g.closePath();
    g.fillStyle = fill;
    g.fill();
    g.restore();
  };
  for (const [x, y, r] of [
    [250, 300, 54],
    [520, 180, 34],
    [1530, 170, 40],
    [1810, 330, 58],
    [170, 640, 36],
    [1890, 700, 38],
    [780, 110, 26],
    [1270, 95, 28],
  ])
    star(x, y, r, rnd() - 0.5, HUES.cream);
  for (const x of [330, 690, 1040, 1395, 1745]) {
    g.fillStyle = 'rgba(70,30,0,.38)';
    g.fillRect(x, 0, 3, 1280);
    g.fillStyle = 'rgba(255,240,190,.22)';
    g.fillRect(x + 3, 0, 2, 1280);
    for (let y = 60; y < 1280; y += 210)
      for (const d of [-14, 17]) {
        g.fillStyle = 'rgba(60,25,0,.5)';
        g.beginPath();
        g.arc(x + d, y + rnd() * 8, 3.2, 0, 7);
        g.fill();
      }
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

export class Stage {
  constructor(canvas, { shadows = 2048 } = {}) {
    const r = (this.renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      powerPreference: 'high-performance',
    }));
    r.shadowMap.enabled = true;
    r.shadowMap.type = THREE.PCFShadowMap;
    r.toneMapping = THREE.NeutralToneMapping;
    r.toneMappingExposure = 0.92;
    const s = (this.scene = new THREE.Scene());
    s.background = new THREE.Color('#120709');
    this.camera = new THREE.PerspectiveCamera(27, 16 / 9, 0.1, 120);
    const pm = new THREE.PMREMGenerator(r);
    s.environment = pm.fromScene(new RoomEnvironment(), 0.05).texture;
    s.environmentIntensity = 0.16;
    // light: one warm lamp from the balcony, footlights from below, a cool edge from behind
    const key = (this.key = new THREE.SpotLight('#ffdcaa', 820, 60, 0.3, 0.45, 1.75));
    key.position.set(-7.5, 15.5, 17);
    key.target.position.set(0.8, 3.6, 0);
    key.castShadow = true;
    key.shadow.mapSize.set(shadows, shadows);
    key.shadow.bias = -0.0004;
    key.shadow.normalBias = 0.03;
    key.shadow.radius = 5;
    key.shadow.camera.near = 8;
    key.shadow.camera.far = 40;
    const fill = new THREE.SpotLight('#ff9f5a', 120, 50, 0.5, 0.9, 1.75);
    fill.position.set(11, 8, 15);
    fill.target.position.set(0.5, 4, 0);
    const rim = new THREE.SpotLight('#8fdcff', 420, 40, 0.6, 0.8, 1.7);
    rim.position.set(6.5, 12, -6.5);
    rim.target.position.set(0.5, 5, 0.5);
    const rim2 = new THREE.SpotLight('#ff8a5c', 300, 40, 0.6, 0.8, 1.7);
    rim2.position.set(-8, 9.5, -5.5);
    rim2.target.position.set(0, 5, 0.5);
    const back = new THREE.SpotLight('#ffc063', 95, 40, 0.85, 1, 1.5);
    back.position.set(0, -0.4, -2.0);
    back.target.position.set(0, 7.5, -6.4);
    s.add(
      key,
      key.target,
      fill,
      fill.target,
      rim,
      rim.target,
      rim2,
      rim2.target,
      back,
      back.target,
      (this.hemi = new THREE.HemisphereLight('#ffd9a0', '#6a1f18', 0.3)),
    );
    // boards
    const boards = new THREE.Group();
    for (let i = 0; i < 15; i++) {
      const b = new THREE.Mesh(
        new RoundedBoxGeometry(2.02, 0.4, 12, 2, 0.035),
        wood(i % 3 ? '#a8693a' : '#98592e', '#5b2f15', { rough: 0.5, scale: 0.55 }),
      );
      b.geometry.translate(0, 0, i * 7.7);
      b.position.set((i - 7) * 2.05, FLOOR - 0.2, -1.2 - i * 7.7);
      b.receiveShadow = true;
      boards.add(b);
    }
    s.add(boards);
    const lip = new THREE.Mesh(
      new RoundedBoxGeometry(32, 1.7, 0.5, 3, 0.08),
      plain('#5e0b18', { rough: 0.5, coat: 0.3 }),
    );
    lip.position.set(0, FLOOR - 1.0, 5.05);
    s.add(lip);
    const trim = new THREE.Mesh(
      new RoundedBoxGeometry(32, 0.16, 0.62, 3, 0.06),
      plain(HUES.gold, { rough: 0.35, metal: 0.7 }),
    );
    trim.position.set(0, FLOOR - 0.08, 5.06);
    s.add(trim);
    // backdrop
    const wall = new THREE.Mesh(
      new THREE.PlaneGeometry(30, 18.75),
      new THREE.MeshStandardMaterial({ map: backdropTexture(), roughness: 0.9 }),
    );
    wall.position.set(0.2, 6.6, -5.4);
    wall.receiveShadow = true;
    s.add(wall);
    // the old trunk they sit on
    const trunk = new THREE.Group(),
      body = new THREE.Mesh(
        new RoundedBoxGeometry(6.2, 1.95, 2.3, 5, 0.16),
        plain('#8c3f22', { rough: 0.6, coat: 0.2, grainy: 0.2 }),
      );
    trunk.add(body);
    for (const x of [-2.1, 2.1]) {
      const b = new THREE.Mesh(
        new RoundedBoxGeometry(0.34, 2.02, 2.38, 3, 0.06),
        wood('#b67a43', '#7a4722', { scale: 1.4 }),
      );
      b.position.x = x;
      trunk.add(b);
    }
    for (const x of [-3.0, 3.0])
      for (const y of [-0.86, 0.86]) {
        const b = new THREE.Mesh(
          new RoundedBoxGeometry(0.42, 0.42, 2.42, 3, 0.1),
          plain(HUES.gold, { rough: 0.35, metal: 0.85 }),
        );
        b.position.set(x, y, 0);
        trunk.add(b);
      }
    trunk.traverse((o) => {
      if (o.isMesh) o.castShadow = o.receiveShadow = true;
    });
    trunk.position.set(0.1, FLOOR + 0.98, -0.85);
    s.add(trunk);
    // curtain, two halves and the scalloped top
    this.curtains = [1, -1].map((side) => {
      const m = velvet(HUES.velvet);
      m.side = side > 0 ? THREE.FrontSide : THREE.BackSide;
      m.shadowSide = THREE.DoubleSide;
      m.userData.uniforms.uSide.value = side;
      m.userData.uniforms.uW.value = W / 2 + 0.6;
      m.userData.uniforms.uH.value = 13.2;
      const c = new THREE.Mesh(new THREE.PlaneGeometry(1, 1, 260, 40), m);
      c.position.set(0, FLOOR + 0.03, 2.9);
      c.frustumCulled = false;
      c.castShadow = true;
      c.receiveShadow = true;
      c.customDepthMaterial = undefined;
      s.add(c);
      return c;
    });
    this.time = 0;
    this.card = new CueCard();
    this.card.group.position.set(0.95, 0, 9.7);
    this.card.group.scale.setScalar(0.84);
    this.card.base = 3.36;
    s.add(this.card.group);
    this.mood = new Spring(0, 70, 14);
    this.out = new Spring(0, 130, 15);
    this.keyPower = key.intensity;
    this.backPower = back.intensity;
    this.back = back;
    this.fill = fill;
    this.fillPower = fill.intensity;
  }
  async load(base) {
    const [viv, you, pike] = await Promise.all([loadViv(base), loadYou(base), loadPike(base)]);
    this.viv = viv;
    this.you = you;
    this.pike = pike;
    this.box(pike);
    this.teeth = new Teeth();
    this.boxGroup.add(this.teeth.group);
    this.crowd();
    you.scene.position.set(-1.55, 0, 0);
    you.scene.rotation.y = this.turn = 0.42;
    viv.scene.position.set(1.22, 2.02, 0.95);
    viv.scene.rotation.y = -0.2;
    viv.scene.scale.setScalar(0.88);
    this.pair = new THREE.Group();
    this.pair.add(you.scene, viv.scene);
    this.pair.position.set(0.2, 0, -0.75);
    this.scene.add(this.pair);
    return this;
  }
  // her private box beside the stage
  box(pike) {
    const g = (this.boxGroup = new THREE.Group());
    const gold = plain(HUES.gold, { rough: 0.3, metal: 0.9, grainy: 0.12 }),
      red = plain('#7a1022', { rough: 0.7, sheen: 1 }),
      cream = plain('#f3dfb6', { rough: 0.6, grainy: 0.1 });
    const arc = (r, h, m, y, bulge = 0) => {
      const pts = [];
      for (let i = 0; i <= 14; i++) {
        const t = i / 14;
        pts.push(new THREE.Vector2(r + bulge * Math.sin(t * Math.PI), h * t));
      }
      const o = new THREE.Mesh(new THREE.LatheGeometry(pts, 56, -Math.PI * 0.62, Math.PI * 1.24), m);
      o.position.y = y;
      m.side = THREE.DoubleSide;
      g.add(o);
      return o;
    };
    arc(2.35, 1.75, cream, -0.35, 0.16);
    const rail = new THREE.Mesh(new THREE.TorusGeometry(2.4, 0.15, 14, 60, Math.PI * 1.24), red);
    rail.rotation.set(-Math.PI / 2, 0, Math.PI * 0.88);
    rail.position.y = 1.44;
    g.add(rail);
    for (const [y, r] of [
      [1.26, 0.06],
      [-0.35, 0.1],
      [-0.14, 0.05],
    ]) {
      const t = new THREE.Mesh(new THREE.TorusGeometry(2.37, r, 10, 60, Math.PI * 1.24), gold);
      t.rotation.copy(rail.rotation);
      t.position.y = y;
      g.add(t);
    }
    for (let i = -3; i <= 3; i++) {
      const a = i * 0.42,
        star = new THREE.Mesh(new THREE.SphereGeometry(0.15, 20, 14), gold);
      star.scale.set(1, 1, 0.45);
      star.position.set(2.5 * Math.sin(a), 0.52, 2.5 * Math.cos(a));
      star.rotation.y = a;
      g.add(star);
    }
    const wall = new THREE.Mesh(
      new THREE.CylinderGeometry(2.3, 2.3, 7.6, 40, 1, true, Math.PI * 0.5, Math.PI),
      plain('#4a0c18', { rough: 0.95, sheen: 0.6 }),
    );
    wall.material.side = THREE.DoubleSide;
    wall.position.y = 3.4;
    g.add(wall);
    // canopy with scallops, and two small drapes
    const can = new THREE.LatheGeometry(
        [
          new THREE.Vector2(2.5, 0),
          new THREE.Vector2(2.46, 0.5),
          new THREE.Vector2(2.36, 1.0),
          new THREE.Vector2(2.42, 1.35),
        ],
        168,
        -Math.PI * 0.62,
        Math.PI * 1.24,
      ),
      cp = can.attributes.position;
    for (let i = 0; i < cp.count; i++) {
      const a = Math.atan2(cp.getX(i), cp.getZ(i));
      if (cp.getY(i) < 0.01) cp.setY(i, -0.34 * Math.abs(Math.sin(a * 6)));
      const fold = 1 + 0.018 * Math.sin(a * 60);
      cp.setX(i, cp.getX(i) * fold);
      cp.setZ(i, cp.getZ(i) * fold);
    }
    can.computeVertexNormals();
    const canopy = new THREE.Mesh(can, red);
    canopy.position.y = 5.75;
    g.add(canopy);
    for (const [y, r] of [
      [7.1, 0.11],
      [6.75, 0.05],
    ]) {
      const t = new THREE.Mesh(new THREE.TorusGeometry(2.43, r, 10, 60, Math.PI * 1.24), gold);
      t.rotation.copy(rail.rotation);
      t.position.y = y;
      g.add(t);
    }
    for (const sx of [-1, 1]) {
      const pts = [];
      for (let i = 0; i <= 24; i++) {
        const t = i / 24;
        pts.push(new THREE.Vector2(0.2 + 0.26 * Math.pow(Math.abs(t - 0.36) * 1.55, 1.3), t * 4.6));
      }
      const geo = new THREE.LatheGeometry(pts, 40),
        q = geo.attributes.position;
      for (let i = 0; i < q.count; i++) {
        const a = Math.atan2(q.getX(i), q.getZ(i)),
          f = 1 + 0.16 * Math.sin(a * 9);
        q.setX(i, q.getX(i) * f);
        q.setZ(i, q.getZ(i) * f);
      }
      geo.computeVertexNormals();
      const d = new THREE.Mesh(geo, red);
      d.position.set(sx * 2.12, 1.5, 0.75);
      g.add(d);
      const tie = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.06, 10, 24), gold);
      tie.rotation.x = Math.PI / 2;
      tie.position.set(sx * 2.12, 1.5 + 4.6 * 0.36, 0.75);
      g.add(tie);
    }
    g.traverse((o) => {
      if (o.isMesh) o.castShadow = o.receiveShadow = true;
    });
    pike.scene.position.set(0, -0.35, 0.25);
    g.add(pike.scene);
    const lamp = (this.boxLamp = new THREE.SpotLight('#ffe0b0', 46, 12, 0.62, 0.7, 1.6));
    lamp.position.set(-1.6, 6.4, 5.6);
    lamp.target = pike.parts.pike_head;
    g.position.set(6.35, 2.3, 3.4);
    g.rotation.y = -0.62;
    g.scale.setScalar(0.86);
    this.scene.add(g);
    g.updateMatrixWorld(true);
    lamp.position.applyMatrix4(g.matrixWorld);
    this.scene.add(lamp); // the lamp stays when the box is hidden: a change in the number of lamps rebuilds every surface
  }
  // the crowd: dark heads in front of the picture
  crowd() {
    const dark = new THREE.MeshStandardMaterial({ color: '#2b0d12', roughness: 1 }),
      hatM = new THREE.MeshStandardMaterial({ color: '#1c0a10', roughness: 0.9 });
    this.heads = [];
    let k = 3;
    const rnd = () => (k = (k * 16807) % 2147483647) / 2147483647;
    const make = (kind) => {
      const g = new THREE.Group(),
        add = (geo, x, y, z, m = dark) => {
          const o = new THREE.Mesh(geo, m);
          o.position.set(x, y, z);
          g.add(o);
          return o;
        };
      add(new THREE.SphereGeometry(0.62, 28, 20), 0, 0, 0).scale.set(0.92, 1.08, 0.95);
      add(new THREE.CapsuleGeometry(0.62, 0.8, 8, 20), 0, -1.55, 0).rotation.z = Math.PI / 2;
      add(new THREE.CylinderGeometry(0.24, 0.28, 0.6, 16), 0, -0.75, 0);
      for (const s of [-1, 1]) add(new THREE.SphereGeometry(0.15, 12, 10), s * 0.58, -0.05, 0);
      if (kind === 1) {
        add(new THREE.CylinderGeometry(0.5, 0.46, 0.75, 28), 0, 0.92, 0, hatM);
        add(new THREE.CylinderGeometry(0.78, 0.78, 0.06, 32), 0, 0.55, 0, hatM);
      }
      if (kind === 2) {
        add(new THREE.SphereGeometry(0.34, 20, 14), 0, 0.82, 0.1);
        add(new THREE.SphereGeometry(0.66, 24, 16), 0, 0.12, 0.08);
      }
      if (kind === 3)
        for (const s of [-1, 1]) {
          const e = add(new THREE.CapsuleGeometry(0.13, 0.75, 6, 12), s * 0.26, 1.0, 0);
          e.rotation.z = -s * 0.22;
        }
      if (kind === 4) {
        add(new THREE.SphereGeometry(0.66, 24, 12, 0, 7, 0, Math.PI / 2), 0, 0.2, 0, hatM);
        add(new THREE.CylinderGeometry(0.5, 0.5, 0.05, 24), 0, 0.22, -0.5, hatM);
      }
      if (kind === 5) for (const s of [-1, 1]) add(new THREE.SphereGeometry(0.33, 18, 14), s * 0.62, 0.5, 0);
      return g;
    };
    [
      [-7.6, 1],
      [-6.0, 0],
      [-4.5, 3],
      [-2.9, 2],
      [2.6, 4],
      [4.2, 0],
      [5.8, 5],
      [7.4, 1],
      [9.0, 2],
    ].forEach(([x, kind], i) => {
      const h = make(kind);
      h.position.set(x * 0.86, 2.15 + rnd() * 0.35, 8.4 + rnd() * 0.5);
      h.userData = { y: h.position.y, p: rnd() * 6, s: 0.8 + rnd() * 0.5, d: 0, v: 0 };
      this.heads.push(h);
      this.scene.add(h);
      void i;
    });
  }
  // the crowd on its feet
  stand(k) {
    this.standing = k;
  }
  // the mirror shows only you
  solo(on) {
    this.alone = on;
    this.viv.scene.visible = !on;
    this.boxGroup.visible = !on;
    for (const h of this.heads) h.visible = !on;
  }
  size(w, h, ratio = 1) {
    this.renderer.setPixelRatio(ratio);
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h;
    if (this.placed) this.shift(...this.placed);
    this.camera.updateProjectionMatrix();
  }
  // Moves the whole picture: k is a share of its width, up a share of its height, out makes everything smaller.
  shift(k, up = 0, out = 1) {
    this.placed = k ? [k, up, out] : null;
    const c = this.camera,
      w = c.aspect * 1000;
    if (k)
      c.setViewOffset(
        w,
        1000,
        (w - w * out) / 2 - k * w * out,
        (1000 - 1000 * out) / 2 + up * 1000 * out,
        w * out,
        1000 * out,
      );
    else c.clearViewOffset();
  }
  // The pictures are composed for a wide window. In a narrower one the camera opens up, so nobody is cut off.
  look(eye, at, fov = 27) {
    const narrow = Math.min(1.6, Math.max(1, 1.72 / this.camera.aspect));
    if (narrow > 1) fov = (360 / Math.PI) * Math.atan(Math.tan((fov * Math.PI) / 360) * narrow);
    this.camera.position.set(...eye);
    this.camera.lookAt(...at);
    if (this.camera.fov !== fov) {
      this.camera.fov = fov;
      this.camera.updateProjectionMatrix();
    }
  }
  update(dt, state) {
    this.time += dt;
    for (const c of this.curtains) {
      c.material.userData.uniforms.uOpen.value = state.open ?? 1;
      c.material.userData.uniforms.uTime.value = this.time;
    }
    this.card.update(dt, this.time);
    const m = this.mood.to(state.mood || 0, dt);
    this.key.intensity = this.keyPower * (1 - 0.8 * m);
    this.hemi.intensity = 0.3 * (1 - 0.6 * m);
    this.scene.environmentIntensity = 0.16 * (1 - 0.6 * m);
    this.back.intensity = this.backPower * (1 - 0.9 * m);
    this.fill.intensity = this.fillPower * (1 - 0.6 * m);
    if (this.boxLamp) this.boxLamp.intensity = this.alone ? 0 : 46 * (1 + 2.2 * m);
    const laugh = state.laugh || 0,
      scare = state.scare || 0;
    for (const h of this.heads || []) {
      const u = h.userData,
        goal =
          laugh * (0.16 + 0.12 * Math.sin(this.time * 13 * u.s + u.p)) +
          0.02 * Math.sin(this.time * 0.9 + u.p) -
          scare * 0.12;
      u.v += ((goal - u.d) * 160 - u.v * 14) * Math.min(dt, 0.02);
      u.d += u.v * Math.min(dt, 0.02);
      this.rise = (this.rise || 0) + ((this.standing || 0) - (this.rise || 0)) * Math.min(1, dt * 0.45);
      h.position.y = u.y + u.d + this.rise * (0.55 + 0.25 * u.s);
      h.rotation.z = laugh * 0.07 * Math.sin(this.time * 9 * u.s + u.p);
    }
    if (!this.away) this.pair.visible = (state.open ?? 1) > 0.015;
    const out = this.out.to(state.peek ? 1 : 0, dt),
      on = !!state.peek || out > 0.02;
    if (on || this.peeking) this.through(on, out);
    if (this.you) {
      const y = state.you || {};
      this.you.pose({ ...y, yaw: (y.yaw || 0) - this.turn * 0.9 }, dt);
    }
    if (this.pike) {
      this.pike.pose({ t: this.time, ...(state.pike || {}) }, dt);
      this.teeth.pose(state.teeth, dt, this.pike.parts.pike_gap, this.camera);
    }
    if (this.viv) this.viv.pose({ t: this.time, alive: 1, mouth: 0, ...(state.viv || {}), nod: on ? -0.62 : 0 }, dt);
  }
  // Viv puts her head through the closed curtain.
  through(on, out) {
    const V = this.viv.scene;
    if (on && !this.peeking) this.seat = [V.position.clone(), V.rotation.clone()];
    this.you.scene.visible = !on;
    if (!this.below) {
      const head = new Set();
      this.viv.parts.viv_head.traverse((o) => head.add(o));
      this.below = [];
      V.traverse((o) => {
        if (o.isMesh && !head.has(o)) this.below.push(o);
      });
    }
    if (on !== !!this.peeking) for (const o of this.below) o.layers.set(on ? 9 : 0); // only the head comes through, the rest of her stays behind the velvet
    if (on) {
      this.pair.visible = true;
      V.position.set(-0.2, 1.75, 0.7 + 2.1 * out);
      V.rotation.set(0.62, 0, 0);
    } else {
      V.position.copy(this.seat[0]);
      V.rotation.copy(this.seat[1]);
    }
    this.peeking = on;
  }
  // 0 is everything. Every step up saves drawing time: thinner fur first, shadows that move every second or third
  // picture, and only then a softer picture.
  ease(level) {
    this.level = level;
    furLayers([10, 6, 6, 4, 4][level]);
    this.renderer.shadowMap.autoUpdate = level === 0;
    this.shadowStep = [1, 2, 2, 3, 3][level];
  }
  get sharp() {
    return [1, 1, 0.84, 0.72, 0.6][this.level || 0];
  }
  get weak() {
    const gl = this.renderer.getContext(),
      x = gl.getExtension('WEBGL_debug_renderer_info'),
      n = x ? gl.getParameter(x.UNMASKED_RENDERER_WEBGL) : '';
    return /Intel(?!.*Arc)|Radeon.*(Graphics|Vega|\b\d{3}M)|Adreno|Mali|PowerVR|SwiftShader|Basic Render/i.test(n);
  }
  render() {
    if (this.level) {
      this.tickShadow = (this.tickShadow || 0) + 1;
      if (this.tickShadow % this.shadowStep === 0) this.renderer.shadowMap.needsUpdate = true;
    }
    this.renderer.render(this.scene, this.camera);
  }
}
