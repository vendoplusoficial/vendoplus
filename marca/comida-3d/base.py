import bpy, math, random, sys
from mathutils import Vector, noise, Matrix, Euler
from math import sin, cos, pi, tau, sqrt, exp

def lin(h):
    h = h.lstrip('#'); c = [int(h[i:i+2], 16) / 255 for i in (0, 2, 4)]
    return tuple(x / 12.92 if x <= .04045 else ((x + .055) / 1.055) ** 2.4 for x in c)
def mix(a, b, t):
    t = max(0, min(1, t)); return tuple(x + (y - x) * t for x, y in zip(a, b))
def ss(a, b, x):
    t = max(0, min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t)
def nz(p, s=1, o=4, seed=0):
    q = Vector((p[0] * s + seed * 7.3, p[1] * s - seed * 3.1, p[2] * s + seed * 1.7)); r = 0; a = .5
    for _ in range(o):
        r += a * noise.noise(q); q = q * 2.03; a *= .5
    return r

def limpia():
    bpy.ops.wm.read_factory_settings(use_empty=True)

def mat(nombre, color=None, rough=.5, sss=0, radio=(1, .4, .2), escala=.05, coat=0, coat_r=.1, bump=0, bs=30, bd=6, spec=.5, metal=0, trans=0, emi=0, bump2=0, bs2=200):
    m = bpy.data.materials.new(nombre); m.use_nodes = True
    nt = m.node_tree; b = nt.nodes['Principled BSDF']
    def pon(k, v):
        if k in b.inputs: b.inputs[k].default_value = v
    if color: pon('Base Color', (*lin(color), 1))
    else:
        a = nt.nodes.new('ShaderNodeVertexColor'); a.layer_name = 'Col'; nt.links.new(a.outputs['Color'], b.inputs['Base Color'])
    pon('Roughness', rough); pon('Subsurface Weight', sss); pon('Subsurface Radius', radio); pon('Subsurface Scale', escala)
    pon('Coat Weight', coat); pon('Coat Roughness', coat_r); pon('Specular IOR Level', spec); pon('Metallic', metal); pon('Transmission Weight', trans)
    prev = None
    for f, s in ((bump, bs), (bump2, bs2)):
        if not f: continue
        tc = nt.nodes.new('ShaderNodeTexCoord'); n = nt.nodes.new('ShaderNodeTexNoise'); n.inputs['Scale'].default_value = s; n.inputs['Detail'].default_value = bd
        bu = nt.nodes.new('ShaderNodeBump'); bu.inputs['Strength'].default_value = f; bu.inputs['Distance'].default_value = .02
        nt.links.new(tc.outputs['Object'], n.inputs['Vector']); nt.links.new(n.outputs[0], bu.inputs['Height'])
        if prev: nt.links.new(prev.outputs['Normal'], bu.inputs['Normal'])
        prev = bu
    if prev: nt.links.new(prev.outputs['Normal'], b.inputs['Normal'])
    return m

def malla(nombre, V, F, m, col=None, suave=True):
    me = bpy.data.meshes.new(nombre); me.from_pydata(V, [], F); me.update()
    if col:
        at = me.color_attributes.new('Col', 'FLOAT_COLOR', 'POINT')
        for i, c in enumerate(col): at.data[i].color = (*c, 1)
    ob = bpy.data.objects.new(nombre, me); bpy.context.scene.collection.objects.link(ob); me.materials.append(m)
    if suave: me.polygons.foreach_set('use_smooth', [True] * len(me.polygons))
    return ob

def sup(nombre, f, nu, nv, m, cu=False, cv=False, col=None, grosor=0):
    """superficie f(u,v), u,v en 0..1; cu/cv = cerrada en ese sentido"""
    V, C = [], []
    for j in range(nv + (0 if cv else 1)):
        for i in range(nu + (0 if cu else 1)):
            u, v = i / nu, j / nv; p = Vector(f(u, v)); V.append(p)
            if col: C.append(col(p, u, v))
    w = nu if cu else nu + 1; h = nv if cv else nv + 1; F = []
    for j in range(nv):
        for i in range(nu):
            a, b = i, (i + 1) % w; c, d = j, (j + 1) % h
            F.append((c * w + a, c * w + b, d * w + b, d * w + a))
    ob = malla(nombre, V, F, m, C if col else None)
    if grosor:
        s = ob.modifiers.new('g', 'SOLIDIFY'); s.thickness = grosor; s.offset = 0
        b = ob.modifiers.new('b', 'BEVEL'); b.width = grosor * .35; b.segments = 3; b.limit_method = 'ANGLE'
    return ob

def spline(P, t):
    """Catmull-Rom por los puntos P, t 0..1"""
    n = len(P) - 1; x = min(max(t, 0), .999999) * n; i = int(x); f = x - i
    g = lambda k: Vector(P[max(0, min(n, k))])
    a, b, c, d = g(i - 1), g(i), g(i + 1), g(i + 2)
    return .5 * ((2 * b) + (c - a) * f + (2 * a - 5 * b + 4 * c - d) * f * f + (3 * b - a - 3 * c + d) * f ** 3)

def torno(nombre, perfil, m, nu=160, nv=90, dis=None, col=None):
    """perfil de (r,z) girado"""
    P = [(r, z, 0) for r, z in perfil]
    def f(u, v):
        q = spline(P, v); a = u * tau; r = max(q[0], 0); p = Vector((r * cos(a), r * sin(a), q[1]))
        return dis(p, u, v) if dis else p
    return sup(nombre, f, nu, nv, m, cu=True, col=col)

def tubo(nombre, C, r, m, nu=24, nv=120, col=None, dis=None):
    """tubo por la curva C (lista de puntos); r = numero o funcion de t. Tapas redondas"""
    pts = [Vector(spline(C, k / nv)) for k in range(nv + 1)]
    ref = Vector((0.13, .31, .94)); fr = []
    for k in range(nv + 1):
        t = (pts[min(k + 1, nv)] - pts[max(k - 1, 0)]).normalized()
        s = (ref - t * ref.dot(t)).normalized(); ref = s; fr.append((t, s, t.cross(s)))
    def f(u, v):
        k = min(int(round(v * nv)), nv); t, s, b = fr[k]; R = r(v) if callable(r) else r; a = u * tau
        p = pts[k] + (s * cos(a) + b * sin(a)) * R
        return dis(p, u, v) if dis else p
    return sup(nombre, f, nu, nv, m, cu=True, col=col)
def romo(R, e=.12):
    return lambda t: R * sqrt(max(0, 1 - max(0, (e - t) / e, (t - 1 + e) / e) ** 2)) + 1e-4

def caja(nombre, d, m, bis=.03, pos=(0, 0, 0), rot=(0, 0, 0), seg=4):
    x, y, z = [q / 2 for q in d]
    V = [(a, b, c) for a in (-x, x) for b in (-y, y) for c in (-z, z)]
    F = [(0, 1, 3, 2), (4, 6, 7, 5), (0, 4, 5, 1), (2, 3, 7, 6), (0, 2, 6, 4), (1, 5, 7, 3)]
    ob = malla(nombre, V, F, m); b = ob.modifiers.new('b', 'BEVEL'); b.width = bis; b.segments = seg
    ob.location = pos; ob.rotation_euler = rot; return ob

def copia(ob, pos, rot=(0, 0, 0), esc=1):
    o = ob.copy(); bpy.context.scene.collection.objects.link(o); o.location = pos
    if isinstance(rot, (tuple, list)): o.rotation_euler = rot
    else: o.rotation_mode = 'QUATERNION'; o.rotation_quaternion = rot
    o.scale = esc if isinstance(esc, (tuple, list)) else (esc,) * 3
    return o

def luz(pos, tam, W, color=(1, 1, 1)):
    l = bpy.data.lights.new('l', 'AREA'); l.energy = W; l.size = tam; l.color = color
    o = bpy.data.objects.new('l', l); bpy.context.scene.collection.objects.link(o); o.location = pos
    o.rotation_euler = (-Vector(pos)).to_track_quat('-Z', 'Y').to_euler()

def render(salida, rot=(0, 0, 0), elev=22, px=640, muestras=96, expo=0, relleno=40):
    sc = bpy.context.scene
    obs = [o for o in sc.objects if o.type == 'MESH']
    g = bpy.data.objects.new('g', None); sc.collection.objects.link(g)
    for o in obs: o.parent = g
    g.rotation_euler = rot; bpy.context.view_layer.update()
    P = []; dg = bpy.context.evaluated_depsgraph_get()
    for o in obs:
        e = o.evaluated_get(dg); P += [e.matrix_world @ Vector(c) for c in e.bound_box]
    lo = Vector([min(p[i] for p in P) for i in range(3)]); hi = Vector([max(p[i] for p in P) for i in range(3)])
    c = (lo + hi) / 2; R = max((p - c).length for p in P); k = 1 / R
    g.scale = (k, k, k); g.location = -c * k
    a = math.radians(elev); cam = bpy.data.cameras.new('c'); cam.lens = 128; cam.sensor_width = 36
    o = bpy.data.objects.new('c', cam); sc.collection.objects.link(o); sc.camera = o
    d = 7.4; o.location = (0, -d * cos(a), d * sin(a)); o.rotation_euler = (pi / 2 - a, 0, 0)
    luz((-3.2, -2.6, 4.6), 2.6, 330, (1, .975, .94)); luz((3.8, -2.4, 1.6), 3.5, 90, (.95, .97, 1)); luz((1.6, 3.4, 3.4), 2.2, 260); luz((0, -4.5, .3 if relleno == 40 else -.8), 3, relleno)
    w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True
    bg = w.node_tree.nodes.get('Background') or w.node_tree.nodes.new('ShaderNodeBackground')
    bg.inputs[0].default_value = (1, 1, 1, 1); bg.inputs[1].default_value = .62
    r = sc.render; r.engine = 'CYCLES'; sc.cycles.samples = muestras; sc.cycles.use_denoising = True; sc.cycles.max_bounces = 8
    r.film_transparent = True; r.resolution_x = r.resolution_y = px; r.image_settings.file_format = 'PNG'; r.image_settings.color_mode = 'RGBA'
    sc.view_settings.view_transform = 'Standard'; sc.view_settings.exposure = expo - .25
    try: sc.view_settings.view_transform = 'Khronos PBR Neutral'
    except Exception: pass
    r.filepath = salida; bpy.ops.render.render(write_still=True)
