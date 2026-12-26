// Surfaces of the little theatre. Everything is painted by small shaders from the position on the
// object, so there are no picture files and nothing gets blurry up close.
import * as THREE from 'three';

export const HUES = {
  felt: '#2fb3a6',
  feltDark: '#1b8a86',
  coral: '#f0603f',
  yarn: '#f2ae24',
  mouth: '#7c1a2b',
  tongue: '#ee8279',
  heart: '#e0242f',
  skin: '#f4c79a',
  wood: '#c8894c',
  woodDark: '#8d5528',
  hair: '#5a2a17',
  lip: '#b8433a',
  suit: '#24346b',
  satin: '#10163a',
  shirt: '#f8efdd',
  bow: '#e0242f',
  velvet: '#7d0f20',
  gold: '#d9a03a',
  mustard: '#eba92f',
  mustardLight: '#f6cc62',
  cream: '#fff1d2',
  ink: '#1a100c',
};

const NOISE = /* glsl */ `
float h31(vec3 p){ p = fract(p * .1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
vec3 h33(vec3 p){ p = fract(p * vec3(.1031, .1030, .0973)); p += dot(p, p.yxz + 33.33); return fract((p.xxy + p.yxx) * p.zyx); }
uniform highp sampler3D uNoise;
float vnoise(vec3 p){ vec3 i = floor(p), f = p - i; return textureLod(uNoise, (i + f*f*(3.-2.*f) + .5) / 64., 0.).r; }
float fbm(vec3 p){ float a = .5, s = 0.; for (int i = 0; i < 4; i++) { s += a * vnoise(p); p = p * 2.03 + 11.7; a *= .5; } return s; }`;

// The random numbers behind the noise: h31 for a block of 64 x 64 x 64 points, worked out once. Working them out
// again for every pixel looks the same, but then the first picture takes three times as long.
let block = null;
function randomBlock() {
  if (block) return block;
  const N = 64,
    r = Math.fround,
    fract = (x) => r(x - Math.floor(x)),
    line = Array.from({ length: N }, (_, i) => fract(r((i < 50 ? i : i - N) * r(0.1031)))),
    data = new Uint8Array(N ** 3);
  let n = 0;
  for (const c of line)
    for (const b of line)
      for (const a of line) {
        const d = r(r(r(a * r(c + r(31.32))) + r(b * r(b + r(31.32)))) + r(c * r(a + r(31.32))));
        data[n++] = 255 * fract(r(r(r(a + d) + r(b + d)) * r(c + d))) + 0.5;
      }
  block = new THREE.Data3DTexture(data, N, N, N);
  block.format = THREE.RedFormat;
  block.minFilter = block.magFilter = THREE.LinearFilter;
  block.wrapS = block.wrapT = block.wrapR = THREE.RepeatWrapping;
  block.unpackAlignment = 1;
  block.needsUpdate = true;
  return block;
}

// Soft bending for ears, arms and hair: the further from the root, the more it swings.
const BEND = /* glsl */ `
uniform vec4 uBend; // sideways, forwards, length, curl
vec3 bendAt(vec3 p){ if (uBend.z <= 0.) return p; float k = clamp(length(p) / uBend.z, 0., 1.); k *= k;
  float a = uBend.x * k, b = uBend.y * k; float ca = cos(a), sa = sin(a), cb = cos(b), sb = sin(b);
  p = vec3(ca*p.x - sa*p.y, sa*p.x + ca*p.y, p.z); return vec3(p.x, cb*p.y - sb*p.z, sb*p.y + cb*p.z); }`;

function patch(m, { uniforms = {}, vertHead = '', vert = '', fragHead = '', color = '', rough = '', normal = '' }) {
  m.userData.uniforms = {
    uBend: { value: new THREE.Vector4(0, 0, 0, 0) },
    uNoise: { value: randomBlock() },
    ...uniforms,
  };
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, m.userData.uniforms);
    s.vertexShader = s.vertexShader
      .replace('#include <common>', `#include <common>\nvarying vec3 vBase; varying vec3 vBaseN;\n${BEND}\n${vertHead}`)
      .replace(
        '#include <begin_vertex>',
        `vBase = position; vBaseN = normal; vec3 transformed = bendAt(vec3(position));\n${vert}`,
      );
    s.fragmentShader = s.fragmentShader
      .replace(
        '#include <common>',
        `#include <common>\nvarying vec3 vBase; varying vec3 vBaseN;\n${NOISE}\n${fragHead}`,
      )
      .replace('#include <color_fragment>', `#include <color_fragment>\n${color}`)
      .replace('#include <roughnessmap_fragment>', `#include <roughnessmap_fragment>\n${rough}`)
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>\n${normal}`);
  };
  m.customProgramCacheKey = () =>
    [vertHead, vert, fragHead, color, rough, normal].join('|').length + ':' + (vert + color + rough + normal);
  return m;
}
const col = (c) => new THREE.Color(c);

// ---- felt: a dark base and a few thin layers of fibres over it ----
const LAYERS = 10,
  FUR = { value: LAYERS },
  furry = [];
// Fewer layers for computers that cannot keep up. Looks a little shorter haired, costs half.
export function furLayers(n) {
  FUR.value = Math.min(LAYERS, n);
  for (const m of furry) m.count = FUR.value;
}
export function felt(color, { fuzz = 0.075, density = 30 } = {}) {
  const base = patch(new THREE.MeshStandardMaterial({ color: col(color), roughness: 1 }), {
    color: /* glsl */ `diffuseColor.rgb *= .50 + .22 * vnoise(vBase * 38.) + .12 * fbm(vBase * 3.);`,
  });
  const shell = patch(new THREE.MeshStandardMaterial({ color: col(color), roughness: 1, alphaToCoverage: true }), {
    uniforms: { uFuzz: { value: fuzz }, uDens: { value: density }, uFur: FUR },
    vertHead: `uniform float uFuzz, uFur; varying float vS;`,
    vert: /* glsl */ `vS = (float(gl_InstanceID) + 1.) / uFur; { vec3 comb = vec3(0., -.55, .15) * vS * vS; transformed += (normal + comb) * uFuzz * vS; }`,
    fragHead: `uniform float uDens; varying float vS;`,
    color: /* glsl */ `
      vec3 q = vBase * uDens; q += (fbm(vBase * 9.) - .5) * 1.6; vec3 c = floor(q), j = h33(c), f = fract(q) - .5 - (j - .5) * .55;
      float len = .30 + .70 * h31(c + 7.7) * (.72 + .56 * vnoise(vBase * 5.)); float r = length(f);
      if (vS > len || r > mix(.66, .13, vS / len)) discard;
      float tip = vS / len; diffuseColor.rgb *= mix(.58, 1.22, tip) * (.88 + .24 * j.x);
      diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(1.10, 1.06, .92), tip * tip * .7);`,
  });
  return { base, shell };
}
export function addFuzz(mesh, shellMaterial) {
  const m = new THREE.InstancedMesh(mesh.geometry, shellMaterial, LAYERS);
  const id = new THREE.Matrix4();
  for (let i = 0; i < LAYERS; i++) m.setMatrixAt(i, id);
  m.frustumCulled = false;
  m.receiveShadow = true;
  m.castShadow = false;
  m.name = mesh.name + '_fuzz';
  mesh.add(m);
  furry.push(m);
  return m;
}

// ---- turned wood, plain or under old paint ----
const WOODGRAIN = /* glsl */ `
float grain(vec3 p){ vec3 w = p + .22 * vec3(fbm(p * 1.3), fbm(p * 1.1 + 4.), fbm(p * 1.2 + 9.)); float ring = sin(length(w.xz * vec2(1., 1.25) + vec2(.7, .3)) * 26. + fbm(p * vec3(2., .5, 2.)) * 5.);
  float fibre = vnoise(vec3(p.x * 34., p.y * 2.1, p.z * 34.)); return clamp(.5 + .32 * ring * (.5 + .5 * fibre) + .34 * (fibre - .5), 0., 1.); }`;
export function wood(light = HUES.wood, dark = HUES.woodDark, { rough = 0.55, scale = 1 } = {}) {
  return patch(
    new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: rough, clearcoat: 0.25, clearcoatRoughness: 0.45 }),
    {
      uniforms: { uLight: { value: col(light) }, uDark: { value: col(dark) }, uScale: { value: scale } },
      fragHead: `uniform vec3 uLight, uDark; uniform float uScale;\n${WOODGRAIN}`,
      color: `float gr = grain(vBase * uScale); diffuseColor.rgb = mix(uDark, uLight, smoothstep(.05, .85, gr));`,
      rough: `roughnessFactor += .18 * (1. - gr);`,
    },
  );
}
// The face: paint over wood, worn at the edges, with cheeks and freckles. Positions are in the head's own space.
export function paintedFace(
  where,
  {
    jaw = false,
    skin = HUES.skin,
    blushColor = [0.8, 0.2, 0.12],
    blushSize = 0.6,
    freckles = 0.7,
    wear = 1,
    cracks = 0.55,
  } = {},
) {
  const v = (a) => ({ value: new THREE.Vector3(...a) });
  const m = new THREE.MeshPhysicalMaterial({
    color: 0xffffff,
    roughness: 0.5,
    clearcoat: 0.28,
    clearcoatRoughness: 0.42,
  });
  return patch(m, {
    uniforms: {
      uSkin: { value: col(skin) },
      uLight: { value: col('#d2965a') },
      uDark: { value: col('#6f3d1b') },
      uBlush: { value: 1 },
      uAt: v(where.offset || [0, 0, 0]),
      uCheekL: v(where.cheekL),
      uCheekR: v(where.cheekR),
      uRouge: { value: new THREE.Vector4(...blushColor, blushSize) },
      uMouth: { value: new THREE.Vector3(where.w, where.top, jaw ? 1 : 0) },
      uAge: { value: new THREE.Vector4(where.freckleY, freckles, wear, cracks) },
    },
    fragHead: `uniform vec3 uSkin, uLight, uDark, uAt, uCheekL, uCheekR, uMouth; uniform vec4 uRouge, uAge; uniform float uBlush; float worn = 0.; float gr = 0.; float edge(float a, float b, float n){ float w = fwidth(n) * .9; return smoothstep(a - w, b + w, n); }\n${WOODGRAIN}`,
    color: /* glsl */ `
      vec3 P = vBase + uAt; vec3 Pg = P.yxz * vec3(.55, .9, .9) + vec3(3., 0., 0.); gr = grain(Pg);
      vec3 bare = mix(uDark, uLight, smoothstep(.05, .85, gr)); vec3 skin = uSkin * (.80 + .24 * smoothstep(.1, .8, gr) + .06 * fbm(P * 7.)); // thin paint, the grain shows through
      float c1 = distance(P, uCheekL), c2 = distance(P, uCheekR); float blush = smoothstep(uRouge.w, uRouge.w * .5, min(c1, c2)) * uBlush;
      blush *= .75 + .25 * vnoise(P * 26.); skin = mix(skin, uRouge.rgb, blush * .52); // round painted cheeks
      vec2 fr = P.xy * 9.5; vec2 fc = floor(fr); float fh = h31(vec3(fc, 3.)); vec2 fo = vec2(h31(vec3(fc, 5.)), h31(vec3(fc, 8.))) * .5 + .25;
      float dot1 = smoothstep(.15, .08, distance(fract(fr), fo)) * step(.4, fh) * smoothstep(.55, .2, abs(abs(P.x) - .5)) * smoothstep(.26, .05, abs(P.y - uAge.x)) * step(0., vBaseN.z);
      skin = mix(skin, vec3(.45, .17, .07), dot1 * uAge.y);
      float side = abs(P.x), jaw = max(smoothstep(.10, .0, abs(side - uMouth.x + .05)), smoothstep(.07, .0, abs(P.y - uMouth.y + .03)));
      float slot = max(smoothstep(.12, .0, abs(side - uMouth.x)) * step(P.y, uMouth.y), smoothstep(.07, .0, abs(P.y - uMouth.y)) * step(side, uMouth.x));
      float cut = mix(slot, jaw, uMouth.z) * step(-.2, vBaseN.z); // paint comes off first where wood rubs on wood
      worn = edge(.46, .60, fbm(P * 13.) * .60 + cut * .46) + edge(.70, .735, fbm(P * vec3(3.4, 15., 3.4) + 5.)) * .9 + edge(.69, .72, fbm(P * 6.5 + 21.)) * .9; worn = clamp(worn * uAge.z, 0., 1.);
      float crack = smoothstep(.022, .0, abs(fbm(P * vec3(1.5, .5, 1.5) + 2.3) - .47)) * smoothstep(.45, .62, vnoise(P * 1.7 + 6.)); // hairline cracks along the grain
      diffuseColor.rgb = mix(mix(skin, bare, worn * .92), vec3(.13, .06, .03), crack * uAge.w);`,
    rough: `roughnessFactor = mix(.44, .78, worn);`,
    normal: /* glsl */ `{ float hgt = gr * .35 - worn * .22; vec3 dx = dFdx(vViewPosition), dy = dFdy(vViewPosition); float hx = dFdx(hgt), hy = dFdy(hgt); vec3 r1 = cross(dy, normal), r2 = cross(normal, dx); float det = dot(dx, r1); normal = normalize(abs(det) * normal - .010 * sign(det) * (hx * r1 + hy * r2)); }`,
  });
}
export function plain(color, { rough = 0.6, metal = 0, coat = 0, grainy = 0.06, sheen = 0 } = {}) {
  const m = new THREE.MeshPhysicalMaterial({
    color: col(color),
    roughness: rough,
    metalness: metal,
    clearcoat: coat,
    clearcoatRoughness: 0.25,
  });
  if (sheen) {
    m.sheen = sheen;
    m.sheenColor = col(color).lerp(col('#ffffff'), 0.35);
    m.sheenRoughness = 0.5;
  }
  return patch(m, {
    uniforms: { uGrain: { value: grainy } },
    fragHead: `uniform float uGrain;`,
    color: `diffuseColor.rgb *= 1. - uGrain + 2. * uGrain * fbm(vBase * 6.);`,
  });
}
// woven wool for the little suit
export function wool(color) {
  return patch(new THREE.MeshStandardMaterial({ color: col(color), roughness: 0.95 }), {
    color: /* glsl */ `{ vec2 w = vec2(vBase.x + vBase.z * .6, vBase.y) * 42.; float a = sin(w.x + w.y) * sin(w.x - w.y); diffuseColor.rgb *= .86 + .16 * a + .16 * (vnoise(vBase * 60.) - .5) + .12 * (fbm(vBase * 4.) - .5); }`,
  });
}
// velvet curtain, the folds and the opening happen in the shader
export function velvet(color) {
  const m = new THREE.MeshPhysicalMaterial({
    color: col(color),
    roughness: 0.92,
    side: THREE.DoubleSide,
    sheen: 0.55,
    sheenColor: col('#e0383c'),
    sheenRoughness: 0.42,
  });
  return patch(m, {
    uniforms: { uOpen: { value: 0 }, uTime: { value: 0 }, uSide: { value: 1 }, uW: { value: 10 }, uH: { value: 12 } },
    vertHead: /* glsl */ `
      uniform float uOpen, uTime, uSide, uW, uH;
      vec3 drape(vec2 u){ // u.x 0 at the wall, 1 at the middle. u.y 0 bottom, 1 top
        float w = mix(1.04, .17, uOpen); float gather = 1. - .30 * uOpen * smoothstep(1., .25, u.y) * smoothstep(0., .5, u.y) * u.x;
        float x = u.x * uW * w * gather; float k = 6.2831 * (6.5 * u.x + .22 * sin(u.x * 9.)); float deep = mix(.30, .62, uOpen) * (.55 + .45 * smoothstep(1., .3, u.y));
        float sway = .05 * sin(uTime * .9 + u.x * 7. + u.y * 2.) * (1. - u.y);
        return vec3(-uSide * (uW - x) + sway * uSide, u.y * uH, deep * (sin(k + .25 * sin(u.y * 3. + u.x * 11.)) + .22 * sin(2.3 * k + 1.)) + .12 * sin(u.y * 5. + u.x * 20.)); }`,
    vert: /* glsl */ `vBase = vec3(uv * vec2(uW, uH), 0.); transformed = drape(uv); { vec3 a = drape(uv + vec2(.002, 0.)) - transformed, b = drape(uv + vec2(0., .004)) - transformed; vec3 n = normalize(cross(a, b)) * uSide; vNormal = normalize(normalMatrix * n); }`,
    color: `diffuseColor.rgb *= .84 + .3 * fbm(vec3(vBase.xy * vec2(14., 2.2), 1.));`,
  });
}
