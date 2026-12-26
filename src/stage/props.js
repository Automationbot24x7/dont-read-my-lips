// Things that fly: tomatoes that stick, roses that land, and the hook that ends a bad night.
import * as THREE from 'three';
import { plain, HUES } from './materials.js';

const rand = (a, b) => a + Math.random() * (b - a);
export class Props {
  constructor(stage) {
    this.stage = stage;
    this.scene = stage.scene;
    this.live = [];
    this.splats = [];
    this.wet = new THREE.MeshPhysicalMaterial({
      vertexColors: true,
      roughness: 0.22,
      clearcoat: 1,
      clearcoatRoughness: 0.12,
      side: THREE.DoubleSide,
    });
    this.pip = new THREE.SphereGeometry(1, 10, 8).scale(0.027, 0.044, 0.018);
    this.pipSkin = new THREE.MeshPhysicalMaterial({ color: '#ffd873', roughness: 0.3, clearcoat: 1 });
    this.dot = new THREE.SphereGeometry(1, 14, 10);
    this.dot.setAttribute(
      'color',
      new THREE.Float32BufferAttribute(
        new Float32Array(this.dot.attributes.position.count * 3).map((_, i) => [0.82, 0.1, 0.035][i % 3]),
        3,
      ),
    );
    const red = plain('#d92a1c', { rough: 0.25, coat: 0.8, grainy: 0.1 }),
      green = plain('#3f7d2c', { rough: 0.7 });
    this.red = red;
    this.green = green;
    {
      const leaf = new THREE.Shape();
      leaf.moveTo(0, 0.02);
      leaf.quadraticCurveTo(0.085, 0.1, 0, 0.42);
      leaf.quadraticCurveTo(-0.085, 0.1, 0, 0.02);
      this.leaf = new THREE.ExtrudeGeometry(leaf, {
        depth: 0.02,
        bevelSize: 0.012,
        bevelThickness: 0.012,
        bevelSegments: 2,
        curveSegments: 6,
      });
      const q = this.leaf.attributes.position;
      for (let i = 0; i < q.count; i++) q.setZ(i, q.getZ(i) + 0.55 * q.getY(i) ** 2);
      this.leaf.computeVertexNormals();
    }
    this.tomato = () => {
      const g = new THREE.Group(),
        b = new THREE.Mesh(new THREE.SphereGeometry(0.42, 28, 20), red);
      b.scale.y = 0.86;
      g.add(b);
      for (let i = 0; i < 5; i++) {
        const l = new THREE.Mesh(new THREE.ConeGeometry(0.07, 0.3, 6), green);
        l.position.set(0.12 * Math.sin(i * 1.26), 0.36, 0.12 * Math.cos(i * 1.26));
        l.rotation.set(1.2 * Math.cos(i * 1.26), 0, -1.2 * Math.sin(i * 1.26));
        g.add(l);
      }
      g.traverse((o) => {
        o.castShadow = true;
      });
      return g;
    };
    const petal = plain('#c81633', { rough: 0.6, sheen: 1 });
    this.rose = () => {
      const g = new THREE.Group(),
        stem = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 1.1, 6), green);
      stem.position.y = -0.55;
      g.add(stem);
      for (let i = 0; i < 7; i++) {
        const p = new THREE.Mesh(new THREE.SphereGeometry(0.13, 10, 8), petal);
        p.scale.set(1, 1.1, 0.5);
        p.position.set(0.1 * Math.sin(i * 0.9) * (i / 7 + 0.3), 0.06, 0.1 * Math.cos(i * 0.9) * (i / 7 + 0.3));
        p.rotation.y = i * 0.9;
        g.add(p);
      }
      g.traverse((o) => {
        o.castShadow = true;
      });
      return g;
    };
    this.drops = new THREE.InstancedMesh(new THREE.SphereGeometry(0.09, 8, 6), red, 40);
    this.drops.count = 0;
    this.drops.frustumCulled = false;
    this.bits = [];
    this.scene.add(this.drops);
    // the hook: a long cane with a red and white stripe
    const c = new THREE.CatmullRomCurve3(
        [
          [-16, 0, 0],
          [-6, 0, 0],
          [0, 0, 0],
          [0.9, 0.05, 0],
          [1.75, 0.45, 0],
          [2.0, 1.25, 0],
          [1.55, 1.95, 0],
          [0.75, 2.05, 0],
          [0.25, 1.7, 0],
        ].map((p) => new THREE.Vector3(...p)),
        false,
        'catmullrom',
        0.4,
      ),
      geo = new THREE.TubeGeometry(c, 160, 0.15, 14);
    const m = plain('#f5ead2', { rough: 0.35, coat: 0.6 });
    m.onBeforeCompile = ((old) => (s, r) => {
      old(s, r);
      s.fragmentShader = s.fragmentShader.replace(
        '#include <roughnessmap_fragment>',
        '#include <roughnessmap_fragment>\n diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.55,.02,.04), step(.5, fract(vBase.x * .9 + vBase.y * .9)));',
      );
    })(m.onBeforeCompile);
    m.customProgramCacheKey = () => 'hook';
    this.hook = new THREE.Mesh(geo, m);
    this.hook.castShadow = true;
    this.hook.visible = false;
    this.scene.add(this.hook);
  }
  // Draws everything that can ever be on the stage once behind the scenes, so the first throw does not make the picture
  // stop.
  async warm() {
    const h = this.stage.you.parts.you_head,
      t = this.tomato(),
      r = this.rose();
    this.splat(h, new THREE.Vector3(0.42, 2.28, 1.2));
    this.scene.add(t, r);
    this.hook.visible = this.stage.teeth.group.visible = true;
    this.drops.count = 1;
    await this.stage.renderer.compileAsync(this.scene, this.stage.camera); // all of them at the same time
    this.stage.render();
    this.scene.remove(t, r);
    this.hook.visible = this.stage.teeth.group.visible = false;
    this.drops.count = 0;
    this.bits = [];
    this.clean();
  }
  // Throws one from the crowd. Resolves when it lands.
  throwTomato() {
    const head = this.stage.you.parts.you_head,
      g = this.tomato(),
      from = new THREE.Vector3(rand(-7, 5), 1.6, 9.2),
      n = this.splats.length,
      local = new THREE.Vector3(
        ...(this.spots || [
          [0.42, 2.28, 1.2],
          [-0.72, 1.12, 1.2],
          [0.1, 1.62, 1.5],
        ])[n % 3],
      );
    this.scene.add(g);
    return new Promise((done) =>
      this.live.push({
        g,
        t: 0,
        T: 0.62,
        from,
        to: () => head.localToWorld(local.clone()),
        high: 2.6,
        spin: [9, 5, 3],
        land: () => {
          this.scene.remove(g);
          this.splat(head, local, [0.6, 0.56, 0.8][n % 3]);
          done(local);
        },
      }),
    );
  }
  // The front of the head as a height map, so that wet things can lie on it.
  relief(head) {
    if (this.map) return this.map;
    const N = 150,
      M = 190,
      X0 = -1.75,
      Y0 = -0.7,
      S = 0.0235,
      z = new Float32Array(N * M).fill(-9),
      inv = new THREE.Matrix4(),
      v = [new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3()],
      m = new THREE.Matrix4();
    head.updateWorldMatrix(true, true);
    inv.copy(head.matrixWorld).invert();
    head.traverse((o) => {
      if (!o.isMesh || o.isInstancedMesh || o.userData.wet) return;
      const g = o.geometry,
        p = g.attributes.position,
        ix = g.index,
        n = ix ? ix.count : p.count;
      m.multiplyMatrices(inv, o.matrixWorld);
      for (let i = 0; i < n; i += 3) {
        for (let k = 0; k < 3; k++) v[k].fromBufferAttribute(p, ix ? ix.getX(i + k) : i + k).applyMatrix4(m);
        if (Math.max(v[0].z, v[1].z, v[2].z) < 0) continue;
        const u = v.map((q) => [(q.x - X0) / S, (q.y - Y0) / S]),
          x0 = Math.max(0, Math.floor(Math.min(u[0][0], u[1][0], u[2][0]))),
          x1 = Math.min(N - 1, Math.ceil(Math.max(u[0][0], u[1][0], u[2][0]))),
          y0 = Math.max(0, Math.floor(Math.min(u[0][1], u[1][1], u[2][1]))),
          y1 = Math.min(M - 1, Math.ceil(Math.max(u[0][1], u[1][1], u[2][1]))),
          d = (u[1][0] - u[0][0]) * (u[2][1] - u[0][1]) - (u[2][0] - u[0][0]) * (u[1][1] - u[0][1]);
        if (Math.abs(d) < 1e-9) continue;
        for (let y = y0; y <= y1; y++)
          for (let x = x0; x <= x1; x++) {
            const a = ((u[1][0] - x) * (u[2][1] - y) - (u[2][0] - x) * (u[1][1] - y)) / d,
              b = ((u[2][0] - x) * (u[0][1] - y) - (u[0][0] - x) * (u[2][1] - y)) / d,
              c = 1 - a - b;
            if (a < -0.3 || b < -0.3 || c < -0.3) continue;
            const h = a * v[0].z + b * v[1].z + c * v[2].z;
            if (h > z[y * N + x]) z[y * N + x] = h;
          }
      }
    });
    // a soft skin over it: highest neighbour, then smooth, so nothing pokes through
    const pass = (f) => {
      const o = new Float32Array(z);
      for (let y = 1; y < M - 1; y++) for (let x = 1; x < N - 1; x++) o[y * N + x] = f(z, y * N + x);
      z.set(o);
    };
    pass((q, i) => Math.max(q[i], q[i - 1], q[i + 1], q[i - N], q[i + N]));
    for (let k = 0; k < 5; k++)
      pass((q, i) => {
        if (q[i] < -5) return q[i];
        let s = 0,
          n = 0;
        for (const j of [0, 1, -1, N, -N, N + 1, N - 1, -N + 1, -N - 1])
          if (q[i + j] > -5) {
            s += q[i + j];
            n++;
          }
        return s / n;
      });
    return (this.map = (x, y) => {
      const u = Math.min(N - 2, Math.max(0, (x - X0) / S)),
        w = Math.min(M - 2, Math.max(0, (y - Y0) / S)),
        i = Math.floor(u),
        j = Math.floor(w),
        a = u - i,
        b = w - j,
        q = [z[j * N + i], z[j * N + i + 1], z[(j + 1) * N + i], z[(j + 1) * N + i + 1]];
      const lo = Math.max(...q);
      if (lo < -5) return null;
      const r = q.map((h) => (h < -5 ? lo : h));
      return (r[0] * (1 - a) + r[1] * a) * (1 - b) + (r[2] * (1 - a) + r[3] * a) * b;
    });
  }
  // One tomato, burst open: a thick wet middle, torn edges, pips, and runs that keep creeping down.
  splat(head, at, size = 0.62) {
    const z = this.relief(head),
      g = new THREE.Group(),
      wet = (geo, mat = this.wet) => {
        const m = new THREE.Mesh(geo, mat);
        m.userData.wet = true;
        m.castShadow = m.receiveShadow = true;
        g.add(m);
        return m;
      };
    const K = 16,
      L = 132,
      ph = [rand(0, 6), rand(0, 6), rand(0, 6), rand(0, 6)],
      spikes = Array.from({ length: 13 }, (_, i) => ({
        a: (i / 13) * 6.283 + rand(-0.2, 0.2),
        h: rand(0.1, 0.62) * (i % 2 ? 1 : 0.5),
        w: rand(0.06, 0.13),
      }));
    const R = (a) => {
        let r = 0.62 + 0.07 * Math.sin(2 * a + ph[0]) + 0.06 * Math.sin(3 * a + ph[1]) + 0.04 * Math.sin(7 * a + ph[2]);
        for (const s of spikes) {
          let d = Math.abs(a - s.a) % 6.283;
          if (d > 3.1416) d = 6.283 - d;
          r += s.h * Math.exp(-(d * d) / (2 * s.w * s.w)) * 0.55;
        }
        return r * size;
      },
      noise = (x, y) =>
        Math.sin(x * 13 + ph[0]) * Math.sin(y * 11 + ph[1]) +
        0.6 * Math.sin(x * 27 + y * 19 + ph[2]) +
        0.4 * Math.sin(y * 41 - x * 23 + ph[3]);
    const pos = [],
      col = [],
      idx = [];
    for (let k = 0; k <= K; k++)
      for (let i = 0; i < L; i++) {
        const a = (i / L) * 6.2832,
          q = k / K,
          r = R(a) * q,
          x = at.x + r * Math.cos(a),
          y = at.y + r * Math.sin(a) * 0.96,
          far = Math.hypot(r / size, 0),
          body = Math.sqrt(Math.max(0, 1 - q ** 5)),
          n = noise(x * 1.0, y * 1.0);
        const lift = 0.012 + body * (0.065 * Math.exp(-far * 1.3) + 0.045) + body * 0.016 * n * (1 - 0.5 * far);
        let h = z(x, y);
        for (let s = 0.95; h == null && s > 0; s -= 0.05) h = z(at.x + (x - at.x) * s, at.y + (y - at.y) * s);
        pos.push(x, y, (h ?? at.z) + (q > 0.995 ? -0.02 : lift));
        const deep = Math.min(1, Math.max(0, 0.45 + 0.3 * n - 0.25 * q));
        const flesh = Math.max(0, Math.min(1, (0.58 - q) * 2.6 + 0.35 * n));
        col.push(0.74 + 0.22 * flesh, 0.055 + 0.05 * deep + 0.2 * flesh, 0.022 + 0.055 * flesh);
      }
    for (let k = 0; k < K; k++)
      for (let i = 0; i < L; i++) {
        const a = k * L + i,
          b = k * L + ((i + 1) % L),
          c = a + L,
          d = b + L;
        idx.push(a, c, b, b, c, d);
      }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    geo.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
    geo.setIndex(idx);
    geo.computeVertexNormals();
    wet(geo);
    const put = (x, y, up) => new THREE.Vector3(x, y, (z(x, y) ?? at.z) + up);
    for (let i = 0; i < 30; i++) {
      const a = rand(0, 6.28),
        r = rand(0.08, 0.66) * size,
        m = wet(this.pip, this.pipSkin);
      m.position.copy(put(at.x + r * Math.cos(a), at.y + r * Math.sin(a), 0.085 - 0.05 * (r / size)));
      m.rotation.set(rand(-0.4, 0.4), rand(-0.4, 0.4), rand(0, 6));
    }
    for (let i = 0; i < 14; i++) {
      const a = rand(0, 6.28),
        r = rand(0.95, 1.75) * size,
        q = rand(0.018, 0.062),
        x = at.x + r * Math.cos(a),
        y = at.y + r * Math.sin(a);
      if (z(x, y) == null) continue;
      const m = wet(this.dot);
      m.scale.set(q, q * rand(1, 1.6), q * 0.55);
      m.position.copy(put(x, y, 0));
    }
    // the green star of leaves sticks to it, so nobody takes it for anything but a tomato
    const star = new THREE.Group(),
      lx = at.x + 0.16 * size,
      ly = at.y + 0.22 * size;
    for (let i = 0; i < 5; i++) {
      const l = new THREE.Mesh(this.leaf, this.green);
      l.userData.wet = true;
      l.rotation.z = i * 1.2566 + ph[0];
      l.castShadow = true;
      star.add(l);
    }
    star.position.copy(put(lx, ly, 0.105));
    star.rotation.set(rand(-0.3, 0.1), rand(-0.3, 0.3), 0);
    star.scale.setScalar(size * 1.05);
    g.add(star);
    const runs = [-0.55, -0.12, 0.34, 0.68].slice(0, 2 + Math.floor(rand(1, 3))).map((u) => ({
      x: at.x + u * size * 0.8 + rand(-0.04, 0.04),
      y: at.y - size * 0.28,
      long: rand(0.5, 1.15) * size * 1.25,
      w: rand(0.036, 0.062),
      sway: rand(0, 6),
      m: wet(new THREE.BufferGeometry()),
    }));
    for (const r of runs) {
      const n = 22,
        w = 6,
        ix = [];
      for (let k = 0; k < n; k++)
        for (let i = 0; i < w; i++) {
          const a = k * (w + 1) + i;
          ix.push(a, a + w + 1, a + 1, a + 1, a + w + 1, a + w + 2);
        }
      r.m.geometry.setAttribute('position', new THREE.BufferAttribute(new Float32Array((n + 1) * (w + 1) * 3), 3));
      r.m.geometry.setAttribute(
        'color',
        new THREE.BufferAttribute(
          new Float32Array((n + 1) * (w + 1) * 3).map((_, i) => [0.8, 0.085, 0.03][i % 3]),
          3,
        ),
      );
      r.m.geometry.setIndex(ix);
      r.m.frustumCulled = false;
    }
    head.add(g);
    const o = { g, age: 0, runs, z, at };
    this.splats.push(o);
    this.creep(o);
    g.scale.setScalar(1);
    const w = head.localToWorld(new THREE.Vector3(at.x, at.y, (z(at.x, at.y) ?? at.z) + 0.1));
    for (let i = 0; i < 26; i++)
      this.bits.push({
        p: w.clone(),
        v: new THREE.Vector3(rand(-5, 5), rand(0, 6), rand(2, 7)),
        r: rand(0.35, 1.4),
        age: 0,
      });
  }
  creep(o) {
    const k = 1 - Math.exp(-o.age * 0.75),
      n = 22,
      w = 6;
    for (const r of o.runs) {
      const p = r.m.geometry.attributes.position,
        L = r.long * k + 0.02;
      for (let i = 0; i <= n; i++) {
        const t = i / n,
          y = r.y - L * t,
          c = r.x + 0.03 * Math.sin(t * 4 + r.sway) * t,
          fat =
            r.w *
            (0.75 + 0.55 * Math.exp(-(((t - 0.93) / 0.09) ** 2)) + 0.5 * Math.exp(-t * 7)) *
            Math.sqrt(Math.max(0, 1 - Math.max(0, (t - 0.93) / 0.07) ** 2));
        for (let j = 0; j <= w; j++) {
          const u = (j / w) * 2 - 1,
            x = c + u * fat,
            h = o.z(x, y) ?? o.z(c, y) ?? -0.4;
          p.setXYZ(i * (w + 1) + j, x, y, h + 0.006 + Math.sqrt(Math.max(0, 1 - u * u)) * fat * 0.62);
        }
      }
      p.needsUpdate = true;
      r.m.geometry.computeVertexNormals();
    }
  }
  roses(n = 7) {
    for (let i = 0; i < n; i++) {
      const g = this.rose();
      g.scale.setScalar(1.15);
      this.scene.add(g);
      const to = new THREE.Vector3(rand(-6, 5), -0.75, rand(1.8, 4.2));
      this.live.push({
        g,
        t: -i * 0.13 - rand(0, 0.12),
        T: rand(0.8, 1.1),
        from: new THREE.Vector3(to.x + rand(-2, 2), 1.2, 9.4),
        to: () => to,
        high: rand(2.5, 4.2),
        spin: [rand(3, 8), rand(-4, 4), rand(-5, 5)],
        land: () => {
          g.rotation.set(1.5, rand(0, 6), rand(-0.3, 0.3));
          (this.floor ||= []).push(g);
        },
      });
    }
  }
  clean() {
    for (const s of this.splats) {
      s.g.parent?.remove(s.g);
      s.g.traverse((o) => {
        if (o.isMesh && o.geometry !== this.pip && o.geometry !== this.dot && o.geometry !== this.leaf)
          o.geometry.dispose();
      });
    }
    for (const g of this.floor || []) this.scene.remove(g);
    this.splats = [];
    this.floor = [];
  }
  // In from the left, round the neck, and off.
  async pull(tick) {
    const h = this.hook,
      pair = this.stage.pair,
      x0 = pair.position.x;
    h.visible = true;
    const e = (k) => k * k * (3 - 2 * k);
    for (let t = 0; t < 1; t += (await tick()) / 0.75) h.position.set(-13 + 11.05 * e(Math.min(1, t)), 4.55, 0.9);
    for (let t = 0; t < 1; t += (await tick()) / 0.4) h.position.x = -1.95 + 0.12 * Math.sin(t * 40) * (1 - t);
    for (let t = 0; t < 1; t += (await tick()) / 1.0) {
      const d = -16 * t * t;
      pair.position.x = x0 + d;
      pair.rotation.z = 0.25 * Math.min(1, t * 4);
      h.position.x = -1.95 + d;
    }
    h.visible = false;
    this.stage.away = true;
    pair.visible = false;
    pair.position.x = x0;
    pair.rotation.z = 0;
  }
  update(dt) {
    for (const o of this.live) {
      o.t += dt / o.T;
      if (o.t < 0) {
        o.g.visible = false;
        continue;
      }
      o.g.visible = true;
      const k = Math.min(1, o.t),
        to = o.to();
      o.g.position.lerpVectors(o.from, to, k);
      o.g.position.y += Math.sin(k * Math.PI) * o.high;
      o.g.rotation.x += o.spin[0] * dt;
      o.g.rotation.y += o.spin[1] * dt;
      o.g.rotation.z += o.spin[2] * dt;
      if (k >= 1) {
        o.gone = true;
        o.land();
      }
    }
    this.live = this.live.filter((o) => !o.gone);
    for (const s of this.splats) {
      s.age += dt;
      if (s.age < 5) this.creep(s);
    }
    const m = new THREE.Matrix4();
    let n = 0;
    for (const b of this.bits) {
      b.age += dt;
      b.v.y -= 16 * dt;
      b.p.addScaledVector(b.v, dt);
      if (b.age < 0.9 && n < 40) this.drops.setMatrixAt(n++, m.makeScale(b.r, b.r, b.r).setPosition(b.p));
    }
    this.bits = this.bits.filter((b) => b.age < 0.9);
    this.drops.count = n;
    this.drops.instanceMatrix.needsUpdate = true;
  }
}
void HUES;
