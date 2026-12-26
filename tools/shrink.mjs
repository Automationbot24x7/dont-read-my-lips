// Packs the three figures to about a quarter of their size, so the browser version opens quickly.
// Only needed after building them again:
//   npm install --no-save meshoptimizer
//   node tools/shrink.mjs assets/you.glb assets/viv.glb assets/pike.glb
import fs from 'node:fs';
import { MeshoptEncoder as M } from 'meshoptimizer';

const EXT = 'EXT_meshopt_compression',
  KIND = { 5123: Uint16Array, 5125: Uint32Array, 5126: Float32Array };
const read = (json, bin, i) => {
  const a = json.accessors[i],
    v = json.bufferViews[a.bufferView],
    n = a.count * { SCALAR: 1, VEC3: 3 }[a.type];
  return new KIND[a.componentType](bin.slice((v.byteOffset || 0) + (a.byteOffset || 0)).buffer, 0, n);
};
const sort = (from, size, places, count) => {
  const to = new Float32Array(count * size);
  places.forEach((p, i) => {
    if (p < count) to.set(from.subarray(i * size, i * size + size), p * size);
  });
  return to;
};
function shrink(file) {
  const glb = fs.readFileSync(file),
    end = 20 + glb.readUInt32LE(12),
    json = JSON.parse(glb.subarray(20, end)),
    bin = Uint8Array.from(glb.subarray(end + 8));
  if (json.extensionsUsed?.includes(EXT)) return console.log(file, 'is packed already');
  const parts = [],
    views = [];
  let packed = 0,
    plain = 0;
  const add = (bytes, count, stride, mode, filter) => {
    const small = M.encodeGltfBuffer(bytes, count, stride, mode),
      space = (4 - (small.length % 4)) % 4,
      whole = count * stride,
      more = { buffer: 0, byteOffset: packed, byteLength: small.length, byteStride: stride, count, mode };
    if (filter) more.filter = filter;
    const view = { buffer: 1, byteOffset: plain, byteLength: whole, extensions: { [EXT]: more } };
    if (mode === 'ATTRIBUTES') view.byteStride = stride;
    parts.push(Buffer.from(small), Buffer.alloc(space));
    packed += small.length + space;
    plain += whole + ((4 - (whole % 4)) % 4);
    return views.push(view) - 1;
  };
  for (const { primitives } of json.meshes)
    for (const p of primitives) {
      const index = Uint32Array.from(read(json, bin, p.indices)),
        [places, n] = M.reorderMesh(index, true, true),
        at = sort(read(json, bin, p.attributes.POSITION), 3, places, n),
        out = sort(read(json, bin, p.attributes.NORMAL), 3, places, n),
        four = new Float32Array(n * 4);
      for (let i = 0; i < n; i++) four.set(out.subarray(i * 3, i * 3 + 3), i * 4);
      const A = json.accessors,
        wide = n > 65535;
      Object.assign(A[p.attributes.POSITION], {
        count: n,
        bufferView: add(M.encodeFilterExp(at, n, 12, 15), n, 12, 'ATTRIBUTES', 'EXPONENTIAL'),
      });
      A[p.attributes.NORMAL] = {
        type: 'VEC3',
        componentType: 5122,
        normalized: true,
        count: n,
        bufferView: add(M.encodeFilterOct(four, n, 8, 12), n, 8, 'ATTRIBUTES', 'OCTAHEDRAL'),
      };
      const list = wide ? index : Uint16Array.from(index);
      A[p.indices] = {
        type: 'SCALAR',
        componentType: wide ? 5125 : 5123,
        count: index.length,
        bufferView: add(new Uint8Array(list.buffer), index.length, wide ? 4 : 2, 'TRIANGLES'),
      };
    }
  for (const a of json.accessors) delete a.byteOffset;
  json.bufferViews = views;
  json.buffers = [{ byteLength: packed }, { byteLength: plain, extensions: { [EXT]: { fallback: true } } }];
  json.extensionsUsed = json.extensionsRequired = [EXT, 'KHR_mesh_quantization'];
  let text = JSON.stringify(json);
  text += ' '.repeat((4 - (Buffer.byteLength(text) % 4)) % 4);
  const head = Buffer.alloc(20),
    next = Buffer.alloc(8),
    size = Buffer.byteLength(text);
  head.write('glTF', 0);
  head.writeUInt32LE(2, 4);
  head.writeUInt32LE(28 + size + packed, 8);
  head.writeUInt32LE(size, 12);
  head.write('JSON', 16);
  next.writeUInt32LE(packed, 0);
  next.write('BIN\0', 4);
  const small = Buffer.concat([head, Buffer.from(text), next, ...parts]);
  fs.writeFileSync(file, small);
  console.log(file, (glb.length / 1e6).toFixed(2), 'MB becomes', (small.length / 1e6).toFixed(2), 'MB');
}
await M.ready;
for (const f of process.argv.slice(2)) shrink(f);
