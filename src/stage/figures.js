// Loads the two figures and gives every joint a simple handle.
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';
import { HUES, felt, addFuzz, wood, paintedFace, plain, wool } from './materials.js';

const FACE = { w: 0.5, top: 0.97, cheekL: [-0.76, 1.2, 1.2], cheekR: [0.76, 1.2, 1.2], freckleY: 1.42 };
const lerp = THREE.MathUtils.lerp,
  clamp = THREE.MathUtils.clamp;
// Moves a value towards a goal like a weight on a spring, for everything soft.
export class Spring {
  constructor(value = 0, stiff = 120, damp = 12) {
    this.v = value;
    this.d = 0;
    this.stiff = stiff;
    this.damp = damp;
  }
  to(goal, dt) {
    const n = Math.max(1, Math.ceil(dt / 0.008)),
      h = dt / n;
    for (let i = 0; i < n; i++) {
      this.d += ((goal - this.v) * this.stiff - this.d * this.damp) * h;
      this.v += this.d * h;
    }
    return this.v;
  }
}

// A file that the web page has already asked for (web/index.html), or a new request.
export const early = async (url) => {
  const first = await globalThis.early?.[url]?.catch(() => null);
  return first?.ok ? first : fetch(url);
};
async function load(url) {
  const bytes = await (await early(url)).arrayBuffer(),
    { scene } = await new GLTFLoader().setMeshoptDecoder(MeshoptDecoder).parseAsync(bytes, '');
  const parts = {};
  scene.traverse((o) => {
    if (o.name) parts[o.name] = o;
  });
  return { scene, parts };
}
const meshes = (o) => {
  const out = [];
  if (o.isMesh) out.push(o);
  for (const c of o.children)
    if (c.isMesh && c.name.startsWith(o.name + '_')) {
      if (/_\d+$/.test(c.name) && !/_(l|r)$/.test(c.name)) out.push(c);
    }
  return out;
};

export async function loadViv(base = 'assets/') {
  const { scene, parts: p } = await load(base + 'viv.glb');
  const made = {
    mouth: () => felt(HUES.mouth, { fuzz: 0.03, density: 34 }).base,
    tongue: () => plain(HUES.tongue, { rough: 0.7 }),
    coral: () => felt(HUES.coral, { fuzz: 0.05, density: 34 }),
    yarn: () => plain(HUES.yarn, { rough: 0.95, grainy: 0.25 }),
    eye_white: () => plain('#fffaf0', { rough: 0.3, coat: 0.8, grainy: 0.01 }),
    black: () => plain('#0e0b0a', { rough: 0.25, coat: 1, grainy: 0 }),
    heart: () => felt(HUES.heart, { fuzz: 0.035, density: 44 }),
    thread: () => plain('#fff3dc', { rough: 0.9 }),
    felt: () => felt(HUES.felt),
    felt_dark: () => felt(HUES.feltDark, { fuzz: 0.07 }),
  };
  const soft = {};
  scene.traverse((o) => {
    if (!o.isMesh || o.isInstancedMesh) return;
    o.castShadow = o.receiveShadow = true;
    const kind = o.material.name;
    const m = (made[kind] || made.felt)();
    if (m.shell) {
      o.material = m.base;
      const f = addFuzz(o, m.shell);
      soft[o.name] = [m.base.userData.uniforms.uBend.value, f.material.userData.uniforms.uBend.value];
    } else {
      o.material = m;
      soft[o.name] = [m.userData.uniforms.uBend.value];
    }
  });
  const v = new THREE.Vector3(),
    rest = {};
  for (const [k, o] of Object.entries(p)) rest[k] = { r: o.rotation.clone(), y: o.position.y };
  const bend = (name, x, y, len) => {
    x = lim(x, 1.1);
    y = lim(y, 0.9);
    for (const [k, list] of Object.entries(soft))
      if (k === name || k.startsWith(name + '_')) for (const b of list) b.set(x, y, len, 0);
  };
  const S = {
    ear: [new Spring(0, 60, 5), new Spring(0, 60, 5)],
    earF: [new Spring(0, 55, 5), new Spring(0, 55, 5)],
    hair: new Spring(0, 90, 6),
    headX: new Spring(0, 90, 11),
    headZ: new Spring(0, 70, 10),
    headY: new Spring(0, 60, 11),
    body: new Spring(0, 50, 9),
    mouth: new Spring(0, 900, 42),
    lid: new Spring(0.25, 260, 22),
    arm: [new Spring(0, 50, 8), new Spring(0, 50, 8)],
    heart: new Spring(0, 240, 17),
  };
  let last = null;
  const vel = new THREE.Vector3(),
    lim = (x, m) => Math.max(-m, Math.min(m, x));
  return {
    scene,
    parts: p,
    // s: { alive 0..1, mouth 0..1, lid 0..1, look {x,y}, beat 0..1, wave 0..1, energy 0..1, t }
    pose(s, dt) {
      const limp = 1 - s.alive,
        t = s.t || 0,
        flop = s.flop ?? 1,
        fold = 1 - Math.abs(flop); // flop: 1 away from him, -1 onto him, 0 forwards
      p.viv_head.rotation.set(
        rest.viv_head.r.x +
          S.headX.to(
            limp * (0.62 + 0.34 * fold) -
              s.alive * (0.03 + 0.05 * Math.sin(t * 1.7) + (s.look?.y || 0) * 0.35) -
              s.mouth * 0.1 +
              (s.nod || 0),
            dt,
          ),
        S.headY.to((s.look?.x || 0) * 0.6 * s.alive, dt),
        S.headZ.to(
          limp * (flop < 0 ? 0.52 : 0.34) * flop +
            s.alive * (0.06 * Math.sin(t * 1.1) + 0.05 * Math.sin(t * 2.7) * (s.energy || 0)),
          dt,
        ),
      );
      p.viv_jaw.rotation.x = rest.viv_jaw.r.x + S.mouth.to(Math.max(s.mouth, limp * 0.62), dt) * 0.62;
      const lid = S.lid.to(limp > 0.5 ? 0.8 : (s.lid ?? 0.22), dt);
      for (const k of ['l', 'r']) p['viv_lid_' + k].rotation.x = lerp(-0.62, 0.95, clamp(lid, 0, 1));
      for (const k of ['l', 'r'])
        p['viv_eye_' + k].rotation.set((s.look?.y || 0) * -0.35 + limp * 0.5, (s.look?.x || 0) * 0.5, 0);
      p.viv_body.rotation.z = S.body.to(
        limp * (flop < 0 ? 0.13 : -0.07 * flop) + s.alive * 0.025 * Math.sin(t * 1.3),
        dt,
      );
      p.viv_body.scale.y = 1 + 0.012 * Math.sin(t * 1.9) * s.alive - limp * 0.03;
      p.viv_head.getWorldPosition(v);
      if (!last || v.distanceTo(last) > 1.5) last = v.clone();
      vel.lerp(v.clone().sub(last).divideScalar(Math.max(dt, 1e-3)).clampLength(0, 6), 0.35);
      last.copy(v);
      const turn = lim((S.headY.d || 0) * 0.1 + (S.headZ.d || 0) * 0.14, 0.7),
        nod = lim((S.headX.d || 0) * 0.16, 0.6);
      bend(
        'viv_ear_l',
        S.ear[0].to(-turn - vel.x * 0.05 - limp * 0.12 - (s.perk || 0) * 0.55, dt),
        S.earF[0].to(-nod - vel.z * 0.05 + limp * 0.3, dt),
        2.9,
      );
      bend(
        'viv_ear_r',
        S.ear[1].to(-turn - vel.x * 0.05 + limp * 0.12 + (s.perk || 0) * 0.55, dt),
        S.earF[1].to(-nod + limp * 0.3, dt),
        2.9,
      );
      bend('viv_hair', S.hair.to(-turn * 1.4 + 0.05 * Math.sin(t * 2.3) + limp * 0.4, dt), limp * 0.3, 1.1);
      p.viv_arm_l.rotation.z =
        rest.viv_arm_l.r.z +
        S.arm[0].to(
          limp * 0.32 - s.alive * (0.12 + 0.1 * Math.sin(t * 2.1)) - (s.wave || 0) * (1.9 + 0.35 * Math.sin(t * 11)),
          dt,
        );
      p.viv_arm_r.rotation.z =
        rest.viv_arm_r.r.z + S.arm[1].to(-limp * 0.32 + s.alive * (0.12 + 0.1 * Math.sin(t * 2.4 + 1)), dt);
      const b = S.heart.to(s.beat || 0, dt);
      p.viv_heart.scale.setScalar(1 + 0.34 * b);
      for (const list of [soft.viv_heart]) void list;
      return b;
    },
  };
}

export async function loadYou(base = 'assets/') {
  const { scene, parts: p } = await load(base + 'you.glb');
  const face = paintedFace(FACE),
    jaw = paintedFace({ ...FACE, offset: [0, 1.1, 0.12] }, { jaw: true });
  const made = {
    wood_face: plain(HUES.skin, { rough: 0.4, coat: 0.5, grainy: 0.05 }),
    wood: wood(),
    paint_hair: wood('#7a3416', '#3a1409', { rough: 0.42, scale: 0.9 }),
    paint_lip: plain(HUES.lip, { rough: 0.4, coat: 0.4 }),
    slot: plain('#160a08', { rough: 0.95 }),
    eye_white: plain('#fffaf0', { rough: 0.22, coat: 1, grainy: 0.01 }),
    iris: plain('#2b7f9e', { rough: 0.2, coat: 1, grainy: 0.12 }),
    black: plain('#0c0908', { rough: 0.2, coat: 1, grainy: 0 }),
    suit: wool(HUES.suit),
    satin: plain(HUES.satin, { rough: 0.32, sheen: 0.6 }),
    shirt: plain(HUES.shirt, { rough: 0.85 }),
    bow: plain(HUES.bow, { rough: 0.45, sheen: 0.8 }),
    shoe: plain('#14100e', { rough: 0.2, coat: 1 }),
    brass: plain(HUES.gold, { rough: 0.28, metal: 0.95, grainy: 0.1 }),
  };
  scene.traverse((o) => {
    if (!o.isMesh) return;
    o.castShadow = o.receiveShadow = true;
    const kind = o.material.name;
    o.material =
      kind === 'wood_face' && /skull/.test(o.name)
        ? face
        : kind === 'wood_face' && /jaw/.test(o.name)
          ? jaw
          : kind === 'wood_face' && /nose/.test(o.name)
            ? plain('#ee9a72', { rough: 0.35, coat: 0.6 })
            : made[kind] || made.wood;
  });
  p.you_head.scale.setScalar(1.17);
  const rest = {};
  for (const [k, o] of Object.entries(p)) rest[k] = { r: o.rotation.clone(), y: o.position.y, z: o.position.z };
  const S = {
    yaw: new Spring(0, 190, 18),
    pitch: new Spring(0, 190, 18),
    roll: new Spring(0, 190, 18),
    jaw: new Spring(0, 1400, 46),
    lid: new Spring(0, 900, 44),
    lid2: new Spring(0, 900, 44),
    brow: [new Spring(0, 240, 16), new Spring(0, 240, 16)],
    gx: new Spring(0, 220, 22),
    gy: new Spring(0, 220, 22),
    breath: new Spring(0, 30, 9),
  };
  return {
    scene,
    parts: p,
    blush: face.userData.uniforms.uBlush,
    // s: { yaw, pitch, roll in radians, jaw 0..1, lid 0..1, browL, browR -1..1, gaze {x,y}, chest 0..1 }
    pose(s, dt) {
      p.you_head.rotation.set(S.pitch.to(s.pitch || 0, dt), S.yaw.to(s.yaw || 0, dt), S.roll.to(s.roll || 0, dt));
      const j = S.jaw.to(clamp(s.jaw || 0, 0, 1), dt);
      p.you_jaw.position.y = rest.you_jaw.y - 0.3 * j;
      p.you_jaw.rotation.x = rest.you_jaw.r.x + 0.1 * j;
      const lids = [S.lid.to(s.lidL ?? s.lid ?? 0, dt), S.lid2.to(s.lidR ?? s.lid ?? 0, dt)];
      ['l', 'r'].forEach((k, i) => {
        p['you_lid_' + k].rotation.x = lerp(-0.72, 1.32, clamp(lids[i], -0.12, 1));
      });
      ['l', 'r'].forEach((k, i) => {
        const b = S.brow[i].to(k === 'l' ? s.browL || 0 : s.browR || 0, dt);
        p['you_brow_' + k].position.y = rest['you_brow_' + k].y + 0.17 * b;
        p['you_brow_' + k].rotation.z = (k === 'l' ? 1 : -1) * 0.22 * (s.worry || 0);
      });
      const gx = S.gx.to(s.gaze?.x || 0, dt),
        gy = S.gy.to(s.gaze?.y || 0, dt);
      for (const k of ['l', 'r']) p['you_eye_' + k].rotation.set(-gy * 0.4, gx * 0.55, 0);
      const c = S.breath.to(s.chest || 0, dt);
      p.you_torso.scale.set(1 + 0.028 * c, 1 + 0.032 * c, 1 + 0.07 * c);
      p.you_head.position.y = rest.you_head.y + 0.085 * c + (s.pop || 0);
    },
  };
}

export async function loadPike(base = 'assets/') {
  const { scene, parts: p } = await load(base + 'pike.glb');
  const made = {
    plum: () => plain('#7a2f66', { rough: 0.9, sheen: 1 }),
    fur: () => felt('#fff1dd', { fuzz: 0.13, density: 22 }),
    lilac_hair: () => wood('#d9cdf0', '#a99ccb', { rough: 0.6, scale: 0.8 }),
    powder: () =>
      paintedFace(
        { w: 9, top: -9, cheekL: [-0.72, 0.74, 1.06], cheekR: [0.72, 0.74, 1.06], freckleY: 9 },
        { skin: '#f7dcc6', blushColor: [0.86, 0.16, 0.24], blushSize: 0.44, freckles: 0, wear: 0.18, cracks: 0.07 },
      ),
    eye_white: () => plain('#fffaf0', { rough: 0.2, coat: 1, grainy: 0.01 }),
    black: () => plain('#0c0908', { rough: 0.15, coat: 1, grainy: 0 }),
    brass: () => plain(HUES.gold, { rough: 0.25, metal: 0.95, grainy: 0.1 }),
    paint_lip: () => plain('#c4263a', { rough: 0.35, coat: 0.6 }),
    slot: () => plain('#2a0a0e', { rough: 0.9 }),
  };
  scene.traverse((o) => {
    if (!o.isMesh || o.isInstancedMesh) return;
    o.castShadow = o.receiveShadow = true;
    const m = (made[o.material.name] || made.powder)();
    if (m.shell) {
      o.material = m.base;
      addFuzz(o, m.shell);
    } else o.material = m;
  });
  const rest = {};
  for (const [k, o] of Object.entries(p)) rest[k] = { y: o.position.y, z: o.position.z, wide: o.scale.x };
  const S = {
    gums: new Spring(0, 320, 17),
    glass: new Spring(1, 95, 13),
    yaw: new Spring(0, 70, 12),
    pitch: new Spring(0, 80, 12),
    lid: new Spring(0.3, 300, 24),
    big: new Spring(0.1, 380, 26),
    mouth: new Spring(0, 700, 36),
    brow: new Spring(0, 200, 14),
    lean: new Spring(0, 60, 11),
  };
  return {
    scene,
    parts: p,
    // s: { glasses 0..1 (1 = up at the eyes), yaw, pitch, lid, blink, mouth, brow, lean, look {x,y}, t, gums 1 = without her teeth }
    pose(s, dt) {
      const g = S.glass.to(s.glasses ?? 1, dt),
        t = s.t || 0;
      p.pike_arm.rotation.set((1 - g) * 0.62, 0, (1 - g) * 0.55);
      p.pike_arm.position.y = rest.pike_arm.y - (1 - g) * 0.35;
      p.pike_head.rotation.set(
        S.pitch.to((s.pitch || 0) + 0.02 * Math.sin(t * 1.3), dt),
        S.yaw.to((s.yaw || 0) + 0.03 * Math.sin(t * 0.8), dt),
        0.02 * Math.sin(t * 0.9),
      );
      const lid = S.lid.to(s.lid ?? 0.35, dt),
        big = S.big.to(s.blink ?? 0.12, dt);
      for (const k of ['l', 'r']) {
        p['pike_lid_' + k].rotation.x = lerp(-0.6, 1.2, clamp(lid, 0, 1));
        p['pike_biglid_' + k].rotation.x = lerp(-0.75, 1.3, clamp(big, 0, 1));
        for (const e of ['pike_eye_', 'pike_big_'])
          p[e + k].rotation.set(-(s.look?.y || 0) * 0.5, (s.look?.x || 0) * 0.6, 0);
        p['pike_brow_' + k].position.y = rest['pike_brow_' + k].y + 0.13 * S.brow.to(s.brow || 0, dt / 2);
      }
      for (const k of ['l', 'r']) p['pike_big_' + k].visible = p['pike_biglid_' + k].visible = g > 0.8;
      const m = S.mouth.to(s.mouth || 0, dt),
        q = S.gums.to(s.gums || 0, dt);
      p.pike_lip_low.position.y = rest.pike_lip_low.y - 0.13 * m + 0.03 * q;
      p.pike_lip_up.position.y = rest.pike_lip_up.y + 0.035 * m;
      for (const k of ['pike_lip_low', 'pike_lip_up']) {
        p[k].scale.x = rest[k].wide * (1 - 0.36 * q); // without teeth the lips fall in
        p[k].position.z = rest[k].z - 0.1 * q;
      }
      p.pike_gap.scale.set(1, 0.25 + 1.1 * m, 1);
      const rim = p.pike_glasses.material,
        glow = s.glow || 0;
      rim.emissive.setRGB(1, 0.09, 0.02);
      rim.emissiveIntensity = glow * glow * 1.6;
      scene.rotation.x = 0.1 * S.lean.to(s.lean || 0, dt);
      scene.position.z = 0.25 + 0.35 * S.lean.v;
    },
  };
}
