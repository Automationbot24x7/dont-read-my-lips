# Builds one figure and writes assets/you.glb or assets/viv.glb.
# blender -b -P tools/figures.py -- you|viv [preview.png] [ao]
import bpy, bmesh, math, random, sys, os, time
from mathutils import Vector, Matrix

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ARGS = sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else []
WHO = next((x for x in ('viv', 'pike', 'you') if x in ARGS), 'you')
T0 = time.time()
def tick(w): print(f'TIME {time.time() - T0:.1f} {w}', flush=True)
random.seed(7)
bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene

# ---------- small tools ----------
def link(o):
    scene.collection.objects.link(o); return o

def mat(name, rgb, rough=0.8, metal=0.0):
    m = bpy.data.materials.get(name)
    if m: return m
    m = bpy.data.materials.new(name); m.use_nodes = True
    b = m.node_tree.nodes['Principled BSDF']
    lin = [((c + 0.055) / 1.055) ** 2.4 if c > 0.04045 else c / 12.92 for c in rgb]
    b.inputs['Base Color'].default_value = (*lin, 1); b.inputs['Roughness'].default_value = rough; b.inputs['Metallic'].default_value = metal
    return m

def hexa(h): h = h.lstrip('#'); return tuple(int(h[i:i + 2], 16) / 255 for i in (0, 2, 4))

def ball(loc, r, seg=40, rot=(0, 0, 0)):
    bm = bmesh.new(); bmesh.ops.create_uvsphere(bm, u_segments=seg, v_segments=seg // 2, radius=1)
    r = (r, r, r) if isinstance(r, (int, float)) else r
    m = Matrix.Translation(loc) @ Matrix.Rotation(rot[2], 4, 'Z') @ Matrix.Rotation(rot[1], 4, 'Y') @ Matrix.Rotation(rot[0], 4, 'X') @ Matrix.Diagonal((*r, 1))
    bm.transform(m); me = bpy.data.meshes.new('ball'); bm.to_mesh(me); bm.free()
    return link(bpy.data.objects.new('ball', me))

def box(lo, hi, bevel=0.0, seg=3):
    bm = bmesh.new(); bmesh.ops.create_cube(bm, size=1)
    size = Vector(hi) - Vector(lo); mid = (Vector(hi) + Vector(lo)) / 2
    bm.transform(Matrix.Translation(mid) @ Matrix.Diagonal((*size, 1)))
    if bevel: bmesh.ops.bevel(bm, geom=bm.edges[:], offset=bevel, segments=seg, profile=0.5, affect='EDGES')
    me = bpy.data.meshes.new('box'); bm.to_mesh(me); bm.free()
    return link(bpy.data.objects.new('box', me))

def tube(points, radii, res=14, seg=6):
    # A soft tube through the points, thicker or thinner along the way, closed with round ends.
    c = bpy.data.curves.new('tube', 'CURVE'); c.dimensions = '3D'; c.resolution_u = seg; c.bevel_depth = 1; c.bevel_resolution = max(1, res // 4); c.use_fill_caps = True
    s = c.splines.new('BEZIER'); s.bezier_points.add(len(points) - 1)
    for i, p in enumerate(points):
        b = s.bezier_points[i]; b.co = p; b.handle_left_type = b.handle_right_type = 'AUTO'; b.radius = radii[i] if isinstance(radii, (list, tuple)) else radii
    o = link(bpy.data.objects.new('tube', c)); return to_mesh(o)

def lathe(profile, seg=48, loc=(0, 0, 0)):
    # profile: list of (radius, z), turned around the z axis.
    bm = bmesh.new(); rings = []
    for r, z in profile: rings.append([bm.verts.new((r * math.cos(2 * math.pi * k / seg), r * math.sin(2 * math.pi * k / seg), z)) for k in range(seg)])
    for a, b in zip(rings, rings[1:]):
        for k in range(seg): bm.faces.new((a[k], a[(k + 1) % seg], b[(k + 1) % seg], b[k]))
    bm.faces.new(rings[0][::-1]); bm.faces.new(rings[-1])
    bm.transform(Matrix.Translation(loc)); bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    me = bpy.data.meshes.new('lathe'); bm.to_mesh(me); bm.free(); return link(bpy.data.objects.new('lathe', me))

def to_mesh(o):
    dg = bpy.context.evaluated_depsgraph_get(); me = bpy.data.meshes.new_from_object(o.evaluated_get(dg)); n = link(bpy.data.objects.new(o.name, me)); n.matrix_world = o.matrix_world
    bpy.data.objects.remove(o); return n

def join(objs):
    bm = bmesh.new()
    for o in objs:
        t = o.data.copy(); t.transform(o.matrix_world); bm.from_mesh(t); bpy.data.meshes.remove(t)
    me = bpy.data.meshes.new('join'); bm.to_mesh(me); bm.free()
    for o in objs: bpy.data.objects.remove(o)
    return link(bpy.data.objects.new('join', me))

def mod(o, kind, **kw):
    m = o.modifiers.new(kind, kind)
    for k, v in kw.items(): setattr(m, k, v)
    return to_mesh(o)

def fuse(objs, voxel=0.05, smooth=6, keep=1.0):
    o = join(objs) if isinstance(objs, (list, tuple)) else objs
    o = mod(o, 'REMESH', mode='VOXEL', voxel_size=voxel, use_smooth_shade=True)
    if smooth: o = mod(o, 'SMOOTH', factor=0.5, iterations=smooth)
    if keep < 1: o = mod(o, 'DECIMATE', ratio=keep)
    return o

def cut(o, tool, op='DIFFERENCE', keep_tool=False):
    o = mod(o, 'BOOLEAN', operation=op, object=tool, solver='MANIFOLD')
    if not keep_tool: bpy.data.objects.remove(tool)
    return o

def dup(o):
    n = o.copy(); n.data = o.data.copy(); return link(n)

def finish(o, name, material, pivot=(0, 0, 0), parent=None, smooth=True):
    if material.name in ('felt', 'felt_dark', 'coral', 'fur', 'heart') and len(o.data.polygons) > 1500: o = mod(o, 'DECIMATE', ratio=0.4)
    o.name = name; o.data.name = name; o.data.transform(o.matrix_world); o.matrix_world = Matrix()
    o.data.materials.clear(); o.data.materials.append(material)
    for p in o.data.polygons: p.material_index = 0
    if smooth:
        for p in o.data.polygons: p.use_smooth = True
    pv = Vector(pivot); o.data.transform(Matrix.Translation(-pv))
    base = Vector(PIVOT[parent.name]) if parent else Vector()
    o.parent = parent; o.location = pv - base; PIVOT[name] = tuple(pv); return o

def empty(name, pivot, parent=None):
    e = link(bpy.data.objects.new(name, None)); e.empty_display_size = 0.2
    base = Vector(PIVOT[parent.name]) if parent else Vector(); e.parent = parent; e.location = Vector(pivot) - base; PIVOT[name] = tuple(pivot); return e

def second(o, material, test):
    # Gives the faces that pass the test a second material.
    o.data.materials.append(material); i = len(o.data.materials) - 1
    for p in o.data.polygons:
        if test(p.center, p.normal): p.material_index = i
PIVOT = {}

# ---------- colours (the real surfaces are painted by the game's own shaders) ----------
FELT = mat('felt', hexa('#35b5a9')); FELT2 = mat('felt_dark', hexa('#1f8c86')); MOUTH = mat('mouth', hexa('#7a1c2c')); TONGUE = mat('tongue', hexa('#f08a80'))
CORAL = mat('coral', hexa('#f2694e')); YARN = mat('yarn', hexa('#efb02e')); WHITE = mat('eye_white', hexa('#fbf6ea'), 0.35); BLACK = mat('black', hexa('#15110f'), 0.3); RED = mat('heart', hexa('#d8232f')); THREAD = mat('thread', hexa('#fff3dc'))
SKIN = mat('wood_face', hexa('#f1cfa4'), 0.45); HAIR = mat('paint_hair', hexa('#2b1a14'), 0.25); LIP = mat('paint_lip', hexa('#c23a34'), 0.35); SLOT = mat('slot', hexa('#2a1410'), 0.9); WOOD = mat('wood', hexa('#c98f55'), 0.55)
SUIT = mat('suit', hexa('#1f2c56'), 0.9); SATIN = mat('satin', hexa('#0f1530'), 0.35); SHIRT = mat('shirt', hexa('#f6efe0'), 0.8); BOW = mat('bow', hexa('#d8232f'), 0.6); SHOE = mat('shoe', hexa('#17120f'), 0.25); IRIS = mat('iris', hexa('#2f6f8f'), 0.25); BRASS = mat('brass', hexa('#d9a03a'), 0.3, 1.0)
PLUM = mat('plum', hexa('#6b2a5a')); FUR = mat('fur', hexa('#fff0dc')); LILAC = mat('lilac_hair', hexa('#cfc3e6')); POWDER = mat('powder', hexa('#f6d9c4')); LENS = mat('lens', hexa('#cfe8f2'), 0.05)

# ================= VIV =================
# Everything here is in world space with her sitting at the origin, front towards -Y.
def viv():
    root = empty('viv', (0, 0, 0))
    body = fuse([ball((0, 0.02, 1.0), (1.2, 1.0, 1.1)), ball((0, 0, 1.85), (1.03, 0.86, 1.0)), ball((0, 0.06, 2.42), (0.8, 0.7, 0.66)), ball((0, 0.34, 2.78), (0.46, 0.4, 0.44))], 0.055, 22, 0.6)
    finish(body, 'viv_body', FELT, (0, 0, 0.4), root)

    head = empty('viv_head', (0, 0.35, 3.05), root)
    hc = Vector((0, -0.05, 4.05))
    def shape(k=1.0, drop=0.0):
        return fuse([ball(hc + Vector((0, 0, 0.12)), (1.42 * k, 1.22 * k, 1.22 * k)), ball(hc + Vector((0, -0.62, -0.28)), (1.18 * k, 0.98 * k, 0.72 * k)),
                     ball(hc + Vector((0.86, -0.45, -0.3)), 0.56 * k), ball(hc + Vector((-0.86, -0.45, -0.3)), 0.56 * k)], 0.05, 8)
    whole = shape()
    plane = hc.z - 0.42                                       # the mouth line, low on the face
    upper = cut(dup(whole), box((-4, -4, -4), (4, 4, plane)))
    lower = cut(whole, box((-4, -4, plane - 0.02), (4, 4, 9)))
    upper = fuse(upper, 0.042, 7, 0.55); lower = fuse(lower, 0.042, 7, 0.6)
    upper = finish(upper, 'viv_skull', FELT, tuple(PIVOT['viv_head']), head)
    second(upper, MOUTH, lambda c, n: n.z < -0.6 and c.z + PIVOT['viv_head'][2] < plane + 0.12 and (c.x / 1.12) ** 2 + ((c.y + 0.95) / 1.25) ** 2 < 1)
    hinge = (0, 0.55, plane + 0.02)
    jaw = finish(lower, 'viv_jaw', FELT, hinge, head)
    second(jaw, MOUTH, lambda c, n: n.z > 0.6 and (c.x / 1.06) ** 2 + ((c.y + 1.15) / 1.2) ** 2 < 1)
    finish(fuse([ball((0, -0.75, plane - 0.1), (0.55, 0.72, 0.14)), ball((0, -1.05, plane - 0.07), (0.42, 0.42, 0.13))], 0.04, 5, 0.6), 'viv_tongue', TONGUE, hinge, jaw)
    finish(ball((0, 0.28, plane), (1.0, 0.62, 0.3)), 'viv_throat', MOUTH, tuple(PIVOT['viv_head']), head)
    # one proud tooth
    finish(fuse([box((-0.4, -1.74, plane - 0.32), (-0.06, -1.56, plane + 0.12), 0.05)], 0.022, 4, 0.7), 'viv_tooth', WHITE, tuple(PIVOT['viv_head']), head)
    finish(ball((0, -1.72, 4.18), (0.36, 0.3, 0.28)), 'viv_nose', CORAL, (0, -1.6, 4.18), head)
    for s, side in ((-1, 'l'), (1, 'r')):
        e = Vector((0.43 * s, -1.16, 4.72)); r = 0.44
        eye = finish(ball(e, r, 40), f'viv_eye_{side}', WHITE, tuple(e), head)
        finish(ball(e + Vector((-0.05 * s, -r + 0.04, -0.02)), (0.165, 0.075, 0.185), 24), f'viv_pupil_{side}', BLACK, tuple(e), eye)
        lid = cut(ball(e, r + 0.045, 40), box((-9, -9, -9), (9, 9, e.z)))
        lid = cut(lid, ball(e, r + 0.004, 40))
        finish(lid, f'viv_lid_{side}', FELT2, tuple(e), head)
        # long soft ears, bent by the game
        a = Vector((0.98 * s, 0.08, 4.98))
        ear = fuse([tube([a, a + Vector((0.5 * s, 0, 0.2)), a + Vector((0.95 * s, 0, -0.2)), a + Vector((1.12 * s, 0, -0.95)), a + Vector((1.14 * s, 0, -1.7)), a + Vector((1.08 * s, 0, -2.15))], [0.2, 0.27, 0.34, 0.45, 0.53, 0.4]), ball(a + Vector((1.08 * s, 0, -2.2)), 0.4)], 0.045, 8, 0.6)
        for v in ear.data.vertices: v.co.y = a.y + (v.co.y - a.y) * (0.62 - 0.22 * min(1, max(0, (a.z - v.co.z) / 2)))
        finish(ear, f'viv_ear_{side}', FELT2, tuple(a), head)
        # arms and hands
        sh = Vector((0.82 * s, -0.12, 2.35))
        arm = fuse([tube([sh, sh + Vector((0.52 * s, -0.18, -0.35)), sh + Vector((0.78 * s, -0.5, -0.95))], [0.25, 0.22, 0.2])], 0.045, 5, 0.6)
        arm = finish(arm, f'viv_arm_{side}', FELT, tuple(sh), root)
        w = sh + Vector((0.78 * s, -0.5, -0.95))
        hand = fuse([ball(w + Vector((0, -0.05, -0.12)), (0.27, 0.2, 0.27))] + [tube([w + Vector((0.13 * k * 1.0, -0.06, -0.2)), w + Vector((0.2 * k, -0.12, -0.56))], [0.105, 0.09]) for k in (-1, 0, 1)] + [tube([w + Vector((-0.2 * s, -0.08, -0.08)), w + Vector((-0.42 * s, -0.16, -0.2))], [0.1, 0.09])], 0.035, 5, 0.6)
        finish(hand, f'viv_hand_{side}', FELT, tuple(w), arm)
        # dangling legs with coral boots
        hip = Vector((0.55 * s, -0.72, 0.5))
        leg = fuse([tube([hip, hip + Vector((0.1 * s, -0.55, -0.05)), hip + Vector((0.12 * s, -0.78, -0.7)), hip + Vector((0.12 * s, -0.8, -1.35))], [0.3, 0.27, 0.22, 0.2])], 0.05, 5, 0.6)
        leg = finish(leg, f'viv_leg_{side}', FELT, tuple(hip), root)
        f = hip + Vector((0.12 * s, -0.8, -1.4))
        finish(fuse([ball(f + Vector((0, 0.02, 0.02)), (0.26, 0.27, 0.24)), ball(f + Vector((0.02 * s, -0.3, -0.1)), (0.27, 0.42, 0.19))], 0.04, 6, 0.6), f'viv_boot_{side}', CORAL, tuple(f), leg)
    # yarn tuft
    strands = []
    for k in range(30):
        a = random.uniform(-1.15, 1.15); lean = random.uniform(-0.55, 0.35); L = random.uniform(0.6, 1.05)
        p0 = Vector((0.34 * math.sin(a) + random.uniform(-0.06, 0.06), 0.02 + lean * 0.35, 5.2 + random.uniform(-0.05, 0.03)))
        d = Vector((math.sin(a) * 0.9, lean * 1.1 - 0.12, 1.0 - 0.35 * abs(math.sin(a)))).normalized()
        strands.append(tube([p0, p0 + d * L * 0.55, p0 + d * L * 0.85 + Vector((math.sin(a) * 0.2, lean * 0.25, -0.05)), p0 + d * L + Vector((math.sin(a) * 0.42, lean * 0.5 - 0.1, -0.24))], [0.062, 0.066, 0.06, 0.042], 8, 4))
    finish(join(strands), 'viv_hair', YARN, (0, 0, 5.1), head)
    # the heart that beats
    hz, hx, hy = 1.98, 0.3, -0.83
    o = fuse([ball((hx - 0.15, hy, hz + 0.12), (0.225, 0.14, 0.225)), ball((hx + 0.15, hy, hz + 0.12), (0.225, 0.14, 0.225)), ball((hx, hy, hz - 0.02), (0.25, 0.14, 0.22)), ball((hx, hy, hz - 0.2), (0.15, 0.12, 0.17)), ball((hx, hy, hz - 0.33), (0.06, 0.09, 0.1))], 0.022, 9, 0.5)
    heart = finish(o, 'viv_heart', RED, (hx, hy, hz), root)
    stitches = []
    for k in range(22):
        t = 2 * math.pi * k / 22; x = 16 * math.sin(t) ** 3; z = 13 * math.cos(t) - 5 * math.cos(2 * t) - 2 * math.cos(3 * t) - math.cos(4 * t)
        t2 = t + 0.13; x2 = 16 * math.sin(t2) ** 3; z2 = 13 * math.cos(t2) - 5 * math.cos(2 * t2) - 2 * math.cos(3 * t2) - math.cos(4 * t2)
        k2 = 0.0232; at = lambda X, Z: Vector((hx + X * k2, hy - 0.1, hz + Z * k2 + 0.02))
        stitches.append(tube([at(x, z), (at(x, z) + at(x2, z2)) / 2 + Vector((0, -0.02, 0)), at(x2, z2)], 0.013, 8, 3))
    finish(join(stitches), 'viv_stitches', THREAD, (hx, hy, hz), heart)
    return root

# ================= YOU =================
def you():
    root = empty('you', (0, 0, 0))
    neck = Vector((0, 0.12, 5.35)); hc = Vector((0, 0, 7.0))
    # turned neck
    n = finish(lathe([(0.42, 4.75), (0.42, 5.2), (0.52, 5.26), (0.52, 5.4), (0.4, 5.46), (0.38, 5.75)], 48, (0, 0.1, 0)), 'you_neck', WOOD, tuple(neck), root)
    head = empty('you_head', tuple(neck), root); PV = PIVOT['you_head']
    skull = fuse([ball(hc + Vector((0, 0.08, 0.25)), (1.32, 1.3, 1.42)), ball(hc + Vector((0, -0.12, -0.6)), (1.02, 1.02, 0.92)), ball(hc + Vector((0.66, -0.62, -0.42)), 0.6), ball(hc + Vector((-0.66, -0.62, -0.42)), 0.6),
                  ball(hc + Vector((0, -0.62, -1.05)), (0.62, 0.55, 0.42)), ball(hc + Vector((1.36, 0.12, -0.05)), (0.17, 0.32, 0.42), rot=(0, 0, 0.25)), ball(hc + Vector((-1.36, 0.12, -0.05)), (0.17, 0.32, 0.42), rot=(0, 0, -0.25))], 0.045, 9)
    # the slot jaw: a block sawn out of the face, from the mouth line down through the chin
    top, w = hc.z - 0.68, 0.5
    block = (Vector((-w, -3, hc.z - 3)), Vector((w, 0.05, top)))
    jaw = cut(dup(skull), box(block[0] + Vector((0.05, 0, 0)), block[1] - Vector((0.05, 0, 0.03))), 'INTERSECT')
    skull = cut(skull, box(*block))
    jaw = mod(jaw, 'BEVEL', width=0.022, segments=2, limit_method='ANGLE', angle_limit=math.radians(50))
    skull = mod(skull, 'BEVEL', width=0.018, segments=2, limit_method='ANGLE', angle_limit=math.radians(50))
    finish(skull, 'you_skull', SKIN, PV, head)
    second(skull, SLOT, lambda c, nn: abs(c.x) < w + 0.01 and c.y + PV[1] > -1.12 + 0.0 and c.z + PV[2] < top + 0.01 and (abs(nn.x) > 0.9 or nn.z < -0.9 or nn.y < -0.9) and c.y + PV[1] < 0.07)
    hinge = (0, 0.0, hc.z - 0.55)
    j = finish(jaw, 'you_jaw', SKIN, hinge, head)
    second(j, SLOT, lambda c, nn: nn.z > 0.8 and c.z + hinge[2] > top - 0.09 and c.y + hinge[1] > -1.06)
    finish(box((-w + 0.01, -0.8, top - 0.56), (w - 0.01, 0.02, top + 0.05)), 'you_mouth', SLOT, PV, head, smooth=False)
    for q in (-1, 1): finish(ball((1.13 * q, -0.62, hc.z - 0.62), (0.05, 0.085, 0.085), 20, rot=(0, 0, 0.55 * q)), 'you_pin_' + ('l' if q < 0 else 'r'), BRASS, PV, head)
    # one thin painted lip on the jaw, and a row of white teeth that shows when it drops
    pts = [Vector((t * (w - 0.075), -1.150 + 0.13 * t * t, top - 0.062)) for t in (-1, -0.75, -0.5, -0.25, 0, 0.25, 0.5, 0.75, 1)]
    finish(tube(pts, [0.03, 0.034, 0.036, 0.037, 0.037, 0.037, 0.036, 0.034, 0.03], 12, 5), 'you_lip', LIP, hinge, j)
    finish(mod(box((-w + 0.03, -1.03, top - 0.2), (w - 0.03, -0.9, top + 0.02), 0.02), 'BEVEL', width=0.01, segments=2), 'you_teeth', WHITE, PV, head)
    finish(ball((0, -1.3, hc.z - 0.12), (0.235, 0.3, 0.25)), 'you_nose', SKIN, (0, -1.1, hc.z - 0.12), head)
    # painted hair, one carved piece with a parting and a wave
    hair = fuse([ball(hc + Vector((0, 0.2, 0.42)), (1.4, 1.34, 1.4)), ball(hc + Vector((0.5, -0.55, 1.36)), (0.8, 0.62, 0.42), rot=(0, 0.3, 0)), ball(hc + Vector((-0.42, -0.5, 1.4)), (0.62, 0.55, 0.36), rot=(0, -0.2, 0)), ball(hc + Vector((0.98, -0.42, 0.98)), (0.4, 0.5, 0.5))], 0.045, 7)
    hair = cut(hair, ball(hc + Vector((0, -1.14, -0.24)), (1.4, 1.14, 1.56)))
    hair = cut(hair, box((-3, -3, hc.z - 4), (3, 3, hc.z - 0.35)))
    hair = cut(hair, tube([hc + Vector((-0.2, -1.4, 1.62)), hc + Vector((-0.24, -0.6, 1.98)), hc + Vector((-0.26, 0.3, 2.02))], 0.06))
    finish(fuse(hair, 0.04, 6, 0.6), 'you_hair', HAIR, PV, head)
    for s, side in ((-1, 'l'), (1, 'r')):
        e = Vector((0.53 * s, -0.93, hc.z + 0.36)); r = 0.44
        eye = finish(ball(e, r, 40), f'you_eye_{side}', WHITE, tuple(e), head)
        finish(ball(e + Vector((-0.02 * s, -r + 0.06, 0)), (0.215, 0.076, 0.215), 32), f'you_iris_{side}', IRIS, tuple(e), eye)
        finish(ball(e + Vector((-0.02 * s, -r + 0.018, 0)), (0.115, 0.05, 0.115), 24), f'you_pupil_{side}', BLACK, tuple(e), eye)
        lid = cut(ball(e, r + 0.04, 40), box((-9, -9, -9), (9, 9, e.z))); lid = cut(lid, ball(e, r + 0.004, 40))
        finish(lid, f'you_lid_{side}', SKIN, tuple(e), head)
        b0 = hc + Vector((0.55 * s, -1.2, 0.93))
        brow = tube([b0 + Vector((-0.32 * s, 0.0, -0.03)), b0 + Vector((-0.08 * s, -0.03, 0.09)), b0 + Vector((0.3 * s, 0.14, 0.0))], [0.075, 0.085, 0.035], 12, 6)
        finish(brow, f'you_brow_{side}', HAIR, tuple(b0), head)
    # body: a small tuxedo
    torso = fuse([ball((0, 0.1, 3.75), (1.18, 0.78, 1.0)), ball((0, 0.12, 2.6), (1.02, 0.82, 1.25)), ball((0.78, 0.1, 4.2), (0.5, 0.46, 0.42)), ball((-0.78, 0.1, 4.2), (0.5, 0.46, 0.42)), ball((0, 0.12, 4.6), (0.6, 0.5, 0.4))], 0.05, 16, 0.6)
    t = finish(torso, 'you_torso', SUIT, (0, 0.1, 1.6), root)
    second(t, SHIRT, lambda c, nn: nn.y < -0.1 and c.z + 1.6 > 2.65 and abs(c.x) < 0.46 * (c.z + 1.6 - 2.6) / 2.2 + 0.02)
    for s, side in ((-1, 'l'), (1, 'r')):
        lap = tube([(0.4 * s, -0.42, 4.93), (0.44 * s, -0.7, 4.15), (0.27 * s, -0.79, 3.35), (0.05 * s, -0.77, 2.7)], [0.1, 0.17, 0.14, 0.04], 12, 8)
        for v in lap.data.vertices: v.co.y += 0.0
        finish(lap, f'you_lapel_{side}', SATIN, (0, 0.1, 1.6), t)
    finish(fuse([ball((0.36, -0.62, 5.02), (0.34, 0.15, 0.24), rot=(0, 0.18, 0)), ball((-0.36, -0.62, 5.02), (0.34, 0.15, 0.24), rot=(0, -0.18, 0)), ball((0, -0.68, 5.02), (0.13, 0.13, 0.14))], 0.03, 3, 0.6), 'you_bow', BOW, (0, -0.6, 5.02), t)
    for k, z in enumerate((3.75, 3.25)): finish(ball((0, -0.735, z), (0.055, 0.035, 0.055), 16), f'you_stud_{k}', BLACK, (0, 0.1, 1.6), t)
    # his right arm rests on the knee, the left one disappears behind Viv
    a = Vector((-1.08, 0.1, 4.15))
    arm = finish(fuse([tube([a, a + Vector((-0.35, -0.1, -0.9)), a + Vector((-0.28, -0.75, -1.6)), a + Vector((0.0, -1.25, -1.75))], [0.36, 0.31, 0.27, 0.24])], 0.045, 6, 0.6), 'you_arm_r', SUIT, tuple(a), root)
    wrist = a + Vector((0.02, -1.3, -1.76))
    finish(lathe([(0.2, 0), (0.24, 0.05), (0.24, 0.2), (0.2, 0.24)], 32), 'you_cuff_r', SHIRT, (0, 0, 0), None); c = bpy.data.objects['you_cuff_r']; c.parent = arm; c.location = wrist - a; c.rotation_euler = (math.radians(98), 0, math.radians(12)); PIVOT['you_cuff_r'] = tuple(wrist)
    hw = wrist + Vector((0.03, -0.25, 0.0))
    fingers = [tube([hw + Vector((0.12 * k - 0.05, -0.08, 0)), hw + Vector((0.13 * k - 0.05, -0.42, -0.02)), hw + Vector((0.13 * k - 0.05, -0.62, -0.18))], [0.075, 0.072, 0.06], 12, 5) for k in (-1.2, -0.2, 0.8, 1.8)]
    finish(fuse([ball(hw + Vector((0, -0.02, 0)), (0.27, 0.26, 0.13))] + fingers + [tube([hw + Vector((0.2, 0.05, 0)), hw + Vector((0.42, -0.2, -0.05))], [0.085, 0.07], 12, 5)], 0.026, 3, 0.6), 'you_hand_r', WOOD, tuple(wrist), arm)
    b = Vector((1.08, 0.1, 4.15))
    finish(fuse([tube([b, b + Vector((0.5, 0.05, -0.7)), b + Vector((0.75, -0.25, -1.35)), b + Vector((0.55, -0.35, -1.75))], [0.36, 0.32, 0.29, 0.26])], 0.045, 6, 0.6), 'you_arm_l', SUIT, tuple(b), root)
    # sitting legs
    for s, side in ((-1, 'r'), (1, 'l')):
        h = Vector((0.6 * s, 0.0, 1.75)); knee = Vector((0.98 * s, -1.75, 1.8))
        leg = finish(fuse([tube([h, (h + knee) / 2 + Vector((0, 0, 0.03)), knee, knee + Vector((0.03 * s, 0.0, -0.9)), knee + Vector((0.02 * s, 0.05, -2.1))], [0.52, 0.47, 0.42, 0.34, 0.3])], 0.055, 5, 0.6), f'you_leg_{side}', SUIT, tuple(h), root)
        f = knee + Vector((0.02 * s, -0.12, -2.4))
        finish(fuse([ball(f + Vector((0, 0.12, 0.08)), (0.3, 0.36, 0.26)), ball(f + Vector((0.03 * s, -0.35, -0.03)), (0.32, 0.5, 0.21))], 0.04, 5, 0.6), f'you_shoe_{side}', SHOE, tuple(f), leg)
    return root

# ================= MRS PIKE, who sees everything =================
def pike():
    root = empty('pike', (0, 0, 0)); hc = Vector((0, -0.1, 3.75))
    finish(fuse([ball((0, 0.1, 1.0), (1.35, 1.0, 1.3)), ball((0, 0.0, 1.75), (1.05, 0.85, 0.75)), ball((0, -0.42, 1.45), (0.95, 0.6, 0.55)), ball((0, 0.05, 2.35), (0.4, 0.38, 0.5))], 0.055, 10, 0.6), 'pike_body', PLUM, (0, 0, 0.4), root)
    # a stole of white fur
    ring = [ball((1.02 * math.cos(t), 0.0 + 0.82 * math.sin(t) - 0.08, 2.02 - 0.34 * max(0, -math.sin(t)) ** 1.5), 0.36) for t in [2 * math.pi * k / 16 for k in range(16)]]
    finish(fuse(ring, 0.06, 8, 0.6), 'pike_stole', FUR, (0, 0, 2.0), root)
    pearls = [ball((0.5 * math.cos(t), 0.47 * math.sin(t) - 0.02, 2.42 - 0.2 * max(0, -math.sin(t))), 0.072, 14) for t in [2 * math.pi * k / 20 for k in range(20)]]
    finish(join(pearls), 'pike_pearls', WHITE, (0, 0, 2.0), root)
    head = empty('pike_head', (0, 0.1, 2.65), root); PV = PIVOT['pike_head']
    finish(fuse([ball(hc + Vector((0, 0.05, 0.2)), (1.02, 1.0, 1.05)), ball(hc + Vector((0, -0.15, -0.52)), (0.8, 0.8, 0.68)), ball(hc + Vector((0.5, -0.52, -0.36)), 0.42), ball(hc + Vector((-0.5, -0.52, -0.36)), 0.42), ball(hc + Vector((0, -0.62, -0.9)), (0.34, 0.32, 0.25)),
                 ball(hc + Vector((1.02, 0.08, -0.1)), (0.12, 0.24, 0.32)), ball(hc + Vector((-1.02, 0.08, -0.1)), (0.12, 0.24, 0.32))], 0.045, 9, 0.7), 'pike_skull', POWDER, PV, head)
    finish(fuse([ball(hc + Vector((0, -1.0, 0.02)), (0.16, 0.34, 0.22)), ball(hc + Vector((0, -1.3, -0.14)), (0.19, 0.24, 0.19)), ball(hc + Vector((0, -1.42, -0.27)), (0.11, 0.14, 0.13))], 0.03, 8, 0.7), 'pike_nose', POWDER, PV, head)
    for s, side in ((-1, 'l'), (1, 'r')):
        e = hc + Vector((0.37 * s, -0.78, 0.2)); r = 0.24
        eye = finish(ball(e, r, 28), f'pike_eye_{side}', WHITE, tuple(e), head); finish(ball(e + Vector((0, -r + 0.03, 0)), (0.1, 0.05, 0.1), 20), f'pike_pupil_{side}', BLACK, tuple(e), eye)
        lid = cut(ball(e, r + 0.035, 32), box((-9, -9, -9), (9, 9, e.z))); lid = cut(lid, ball(e, r + 0.004, 32)); finish(lid, f'pike_lid_{side}', LILAC, tuple(e), head)
        b0 = hc + Vector((0.39 * s, -0.96, 0.62)); finish(tube([b0 + Vector((-0.2 * s, 0, 0)), b0 + Vector((0.02 * s, -0.02, 0.12)), b0 + Vector((0.24 * s, 0.12, 0.02))], [0.03, 0.035, 0.018], 10, 5), f'pike_brow_{side}', LILAC, tuple(b0), head)
        finish(join([ball(hc + Vector((1.1 * s, 0.02, -0.5)), (0.075, 0.075, 0.075), 16), ball(hc + Vector((1.1 * s, 0.02, -0.7)), (0.1, 0.1, 0.13), 16)]), f'pike_drop_{side}', BRASS, tuple(hc + Vector((1.1 * s, 0.02, -0.42))), head)
    # a pursed mouth: two lips that part
    m = hc + Vector((0, -0.98, -0.62))
    finish(fuse([ball(m + Vector((0.09, 0.03, 0.045)), (0.13, 0.08, 0.055)), ball(m + Vector((-0.09, 0.03, 0.045)), (0.13, 0.08, 0.055))], 0.018, 3, 0.7), 'pike_lip_up', LIP, tuple(m), head)
    finish(fuse([ball(m + Vector((0, 0.03, -0.05)), (0.17, 0.08, 0.055))], 0.018, 3, 0.7), 'pike_lip_low', LIP, tuple(m), head)
    finish(ball(m + Vector((0, 0.07, 0)), (0.15, 0.05, 0.11), 20), 'pike_gap', SLOT, tuple(m), head)
    # hair like a cream puff, with a comb
    swirl = [ball(hc + Vector((0, 0.3, 0.55)), (1.12, 0.95, 0.95)), ball(hc + Vector((0, 0.12, 1.25)), (0.98, 0.86, 0.5)), ball(hc + Vector((0.05, 0.15, 1.72)), (0.76, 0.7, 0.42)), ball(hc + Vector((-0.03, 0.18, 2.12)), (0.52, 0.5, 0.34)), ball(hc + Vector((0.08, 0.16, 2.44)), (0.28, 0.28, 0.24)),
             ball(hc + Vector((0.92, 0.0, 0.5)), (0.3, 0.42, 0.5)), ball(hc + Vector((-0.92, 0.0, 0.5)), (0.3, 0.42, 0.5))]
    finish(fuse(swirl, 0.045, 3, 0.6), 'pike_hair', LILAC, tuple(hc + Vector((0, 0.1, 0.9))), head)
    finish(join([ball(hc + Vector((0.98 * math.sin(a * 0.9), 0.12 - 0.92 * math.cos(a * 0.9), 1.02 + 0.13 * math.cos(a * 2))), 0.085, 14) for a in [-1.0, -0.5, 0, 0.5, 1.0]]), 'pike_comb', BRASS, tuple(hc + Vector((0, 0.1, 0.9))), head)
    # the arm with the opera glasses: turns at the elbow, below the picture
    el = Vector((-1.15, -0.75, 1.15)); arm = empty('pike_arm', tuple(el), root)
    hand = Vector((-0.98, -1.5, 3.32))
    finish(fuse([tube([el, el + (hand - el) * 0.5 + Vector((-0.06, 0.05, 0)), hand + Vector((0, 0.1, -0.2))], [0.32, 0.25, 0.2])], 0.045, 5, 0.6), 'pike_sleeve', FUR, tuple(el), arm)
    finish(fuse([ball(hand, (0.2, 0.17, 0.22)), tube([hand + Vector((0.05, -0.12, 0.12)), hand + Vector((0.2, -0.16, 0.22))], [0.08, 0.07]), tube([hand + Vector((0.08, -0.14, 0.0)), hand + Vector((0.24, -0.18, 0.06))], [0.08, 0.07]), tube([hand + Vector((0.07, -0.13, -0.12)), hand + Vector((0.22, -0.17, -0.09))], [0.078, 0.068])], 0.03, 3, 0.7), 'pike_hand', WHITE, tuple(el), arm)
    g = hc + Vector((0, -1.42, 0.2)); parts = []
    for s in (-1, 1):
        c = g + Vector((0.4 * s, 0, 0)); o = lathe([(0.25, 0), (0.27, 0.03), (0.27, 0.16), (0.32, 0.22), (0.38, 0.4), (0.42, 0.46), (0.42, 0.52), (0.36, 0.52), (0.35, 0.47)], 40); o.data.transform(Matrix.Translation(c + Vector((0, 0.34, 0))) @ Matrix.Rotation(math.radians(90), 4, 'X')); parts.append(o)
    parts.append(tube([g + Vector((-0.2, 0.1, 0.06)), g + Vector((0, 0.1, 0.1)), g + Vector((0.2, 0.1, 0.06))], [0.05, 0.045, 0.05], 10, 4)); parts.append(tube([g + Vector((-0.62, 0.05, -0.1)), g + Vector((-0.86, 0.02, -0.4)), hand + Vector((0.1, -0.12, 0.1)), hand + Vector((-0.02, -0.12, -0.42))], [0.045, 0.045, 0.045, 0.06], 10, 5))
    finish(join(parts), 'pike_glasses', BRASS, tuple(el), arm)
    for s, side in ((-1, 'l'), (1, 'r')):
        c = g + Vector((0.4 * s, 0.1, 0)); eye = finish(ball(c, (0.345, 0.27, 0.345), 32), f'pike_big_{side}', WHITE, tuple(c), arm); finish(ball(c + Vector((0, -0.235, 0)), (0.15, 0.06, 0.15), 24), f'pike_bigpupil_{side}', BLACK, tuple(c), eye)
        lid = cut(ball(c, (0.375, 0.3, 0.375), 32), box((-9, -9, -9), (9, 9, c.z))); lid = cut(lid, ball(c, (0.35, 0.275, 0.35), 32)); finish(lid, f'pike_biglid_{side}', LILAC, tuple(c), arm)
    return root

{'viv': viv, 'you': you, 'pike': pike}[WHO]()
tick('built')
for o in list(bpy.data.objects):
    if o.type == 'MESH' and not o.parent and o.name not in PIVOT: bpy.data.objects.remove(o)
tris = sum(sum(len(p.vertices) - 2 for p in o.data.polygons) for o in bpy.data.objects if o.type == 'MESH')
print('PARTS', len([o for o in bpy.data.objects if o.type == 'MESH']), 'TRIANGLES', tris)

# ---------- soft shadows in the corners, stored per point ----------
if 'ao' in ARGS:
    scene.render.engine = 'CYCLES'
    try:
        pr = bpy.context.preferences.addons['cycles'].preferences; pr.compute_device_type = 'OPTIX'; pr.get_devices(); [setattr(d, 'use', True) for d in pr.devices]; scene.cycles.device = 'GPU'
    except Exception as e: print('no gpu', e)
    scene.cycles.samples = 48; scene.render.bake.target = 'VERTEX_COLORS'
    scene.world = bpy.data.worlds.new('w'); scene.world.light_settings.distance = 1.4
    for o in bpy.data.objects:
        if o.type != 'MESH': continue
        o.data.color_attributes.new('Color', 'FLOAT_COLOR', 'POINT'); o.data.color_attributes.active_color_index = 0
        bpy.ops.object.select_all(action='DESELECT'); o.select_set(True); bpy.context.view_layer.objects.active = o
        bpy.ops.object.bake(type='AO')
bpy.ops.object.select_all(action='SELECT')
bpy.ops.export_scene.gltf(filepath=os.path.join(ROOT, 'assets', WHO + '.glb'), export_format='GLB', export_yup=True, export_apply=False, export_vertex_color='ACTIVE', export_all_vertex_colors=False, export_animations=False, export_texcoords=False, export_tangents=False)
tick('saved'); print('SAVED', os.path.getsize(os.path.join(ROOT, 'assets', WHO + '.glb')) // 1024, 'KB')

# ---------- preview ----------
shot = next((x for x in ARGS if x.endswith('.png')), None)
if shot:
    cam = link(bpy.data.objects.new('cam', bpy.data.cameras.new('cam'))); cam.data.lens = 70
    mid = Vector((0, 0, {'viv': 2.6, 'pike': 3.2, 'you': 4.6}[WHO])); far = {'viv': 15, 'pike': 13, 'you': 20}[WHO]
    turn = math.radians(18); eye = mid + Vector((math.sin(turn) * far, -math.cos(turn) * far, 1.2)); cam.location = eye; cam.rotation_euler = (mid - eye).to_track_quat('-Z', 'Y').to_euler(); scene.camera = cam
    for loc, e, sz in (((-7, -12, 13), 2600, 3), ((9, -9, 7), 1100, 5), ((0, 8, 11), 1200, 4)):
        l = bpy.data.lights.new('l', 'AREA'); l.energy = e; l.size = sz; lo = link(bpy.data.objects.new('l', l)); lo.location = loc; lo.rotation_euler = (mid - Vector(loc)).to_track_quat('-Z', 'Y').to_euler()
    w = scene.world or bpy.data.worlds.new('w'); scene.world = w; w.use_nodes = True; bg = w.node_tree.nodes.get('Background'); bg.inputs[0].default_value = (0.8, 0.5, 0.16, 1); bg.inputs[1].default_value = 0.5
    scene.render.engine = 'BLENDER_EEVEE'; scene.render.resolution_x, scene.render.resolution_y = 900, 900; scene.view_settings.view_transform = 'AgX'
    scene.render.filepath = os.path.abspath(shot); bpy.ops.render.render(write_still=True); tick('preview')
