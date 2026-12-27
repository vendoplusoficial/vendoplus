"""Iconos REALISTAS (materiales y luz de foto de producto) para Productos sin nada.  PX=720 MU=96 python reales.py productos|foto|libreta"""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from base import *
from PIL import Image, ImageDraw, ImageFont
OUT = os.environ.get('OUT', 'out/'); PX = int(os.environ.get('PX', 720)); MU = int(os.environ.get('MU', 96)); TMP = os.path.abspath(OUT)
FT = '/usr/share/fonts/truetype/liberation/'
fu = lambda n, t: ImageFont.truetype(FT + n + '.ttf', t)
SE, SB, SI, SA = 'LiberationSerif-Regular', 'LiberationSerif-Bold', 'LiberationSerif-Italic', 'LiberationSans-Bold'

# ---------- materiales
def nodos(n, **k):
    m = mat(n, '#FFFFFF', **k); nt = m.node_tree; return m, nt, nt.nodes['Principled BSDF'], nt.nodes.new
def rampa(nt, pts):
    r = nt.nodes.new('ShaderNodeValToRGB'); e = r.color_ramp.elements
    while len(e) < len(pts): e.new(.5)
    for x, (p, c) in zip(e, pts): x.position = p; x.color = (*lin(c), 1)
    return r
def bump(nt, b, src, f, d=.02):
    u = nt.nodes.new('ShaderNodeBump'); u.inputs['Strength'].default_value = f; u.inputs['Distance'].default_value = d
    nt.links.new(src, u.inputs['Height'])
    if b.inputs['Normal'].is_linked: nt.links.new(b.inputs['Normal'].links[0].from_socket, u.inputs['Normal'])
    nt.links.new(u.outputs['Normal'], b.inputs['Normal'])
def madera(c=('#4A2A16', '#7A4A28', '#9C6538'), esc=(1.0, 9, 9)):
    m, nt, b, N = nodos('madera', rough=.42, coat=.18, coat_r=.3); L = nt.links.new
    tc = N('ShaderNodeTexCoord'); mp = N('ShaderNodeMapping'); mp.inputs['Scale'].default_value = esc; L(tc.outputs['Object'], mp.inputs['Vector'])
    n = N('ShaderNodeTexNoise'); n.inputs['Scale'].default_value = 1.5; n.inputs['Detail'].default_value = 10; n.inputs['Distortion'].default_value = 1.1; L(mp.outputs[0], n.inputs['Vector'])
    r = rampa(nt, [(.32, c[0]), (.5, c[1]), (.68, c[2])]); L(n.outputs[0], r.inputs[0]); L(r.outputs[0], b.inputs['Base Color']); bump(nt, b, n.outputs[0], .25); return m
def piel(c1='#5B3016', c2='#7C4726'):
    m, nt, b, N = nodos('piel', rough=.46, spec=.45); L = nt.links.new
    tc = N('ShaderNodeTexCoord'); v = N('ShaderNodeTexVoronoi'); v.inputs['Scale'].default_value = 46; L(tc.outputs['Object'], v.inputs['Vector'])
    n = N('ShaderNodeTexNoise'); n.inputs['Scale'].default_value = 2.6; n.inputs['Detail'].default_value = 6; L(tc.outputs['Object'], n.inputs['Vector'])
    r = rampa(nt, [(.3, c1), (.7, c2)]); L(n.outputs[0], r.inputs[0]); L(r.outputs[0], b.inputs['Base Color']); bump(nt, b, v.outputs['Distance'], .38, .012); return m
def acero(rough=.10, c='#E4E2DF'):
    m, nt, b, N = nodos('acero', rough=rough, metal=1); b.inputs['Base Color'].default_value = (*lin(c), 1); return m
def impreso(n, img, rough=.6, luz=0, coat=0):
    p = f'{TMP}/{n}.png'; img.save(p); m, nt, b, N = nodos(n, rough=rough, coat=coat, coat_r=.03); L = nt.links.new
    t = N('ShaderNodeTexImage'); t.image = bpy.data.images.load(p, check_existing=False); t.interpolation = 'Cubic'
    L(t.outputs['Color'], b.inputs['Base Color'])
    if img.mode == 'RGBA': L(t.outputs['Alpha'], b.inputs['Alpha'])
    if luz: L(t.outputs['Color'], b.inputs['Emission Color']); b.inputs['Emission Strength'].default_value = luz
    return m

# ---------- piezas acostadas (z hacia arriba)
def losa(n, w, h, t, r, m, z=0, bis=.02, x=0, y=0):
    """rectangulo de esquinas redondas acostado; z = su cara de ABAJO"""
    K = 14; P = []
    for cx, cy, a0 in ((w/2-r, h/2-r, 0), (-w/2+r, h/2-r, pi/2), (-w/2+r, -h/2+r, pi), (w/2-r, -h/2+r, 1.5*pi)):
        P += [(cx + r * cos(a0 + k / K * pi / 2), cy + r * sin(a0 + k / K * pi / 2)) for k in range(K + 1)]
    q = len(P); V = [(a, b, 0) for a, b in P] + [(a, b, t) for a, b in P]
    F = [tuple(range(q))[::-1], tuple(range(q, 2 * q))] + [(i, (i + 1) % q, q + (i + 1) % q, q + i) for i in range(q)]
    ob = malla(n, V, F, m); ob.location = (x, y, z)
    b = ob.modifiers.new('b', 'BEVEL'); b.width = min(bis, t * .49); b.segments = 5; b.limit_method = 'ANGLE'; b.angle_limit = .9; b.harden_normals = True; return ob
def lamina(n, w, h, m, f=lambda x, y: 0, z=0, x=0, y=0, nu=60, nv=60):
    """hoja con imagen, doblada por f(x,y)"""
    V = []; F = []; U = []
    for j in range(nv + 1):
        for i in range(nu + 1):
            u, v = i / nu, j / nv; a, b = (u - .5) * w, (v - .5) * h; V.append((a, b, f(a, b))); U.append((u, v))
    for j in range(nv):
        for i in range(nu): a = j * (nu + 1) + i; F.append((a, a + 1, a + nu + 2, a + nu + 1))
    ob = malla(n, V, F, m); uv = ob.data.uv_layers.new(name='u')
    for l in ob.data.loops: uv.data[l.index].uv = U[l.vertex_index]
    ob.location = (x, y, z); return ob
def junta(obs, pos=(0, 0, 0), rot=(0, 0, 0)):
    e = bpy.data.objects.new('e', None); bpy.context.scene.collection.objects.link(e)
    for o in obs:
        if not o.parent: o.parent = e
    e.location = pos; e.rotation_euler = rot; return e
def nuevos(ant): return [o for o in bpy.context.scene.objects if o not in ant]
def costura(w, h, r, z, m, paso=.075):
    """puntadas alrededor"""
    P = []; K = 10
    for cx, cy, a0 in ((w/2-r, h/2-r, 0), (-w/2+r, h/2-r, pi/2), (-w/2+r, -h/2+r, pi), (w/2-r, -h/2+r, 1.5*pi)): P += [Vector((cx + r * cos(a0 + k / K * pi / 2), cy + r * sin(a0 + k / K * pi / 2), 0)) for k in range(K + 1)]
    P.append(P[0]); L = [0]
    for a, b in zip(P, P[1:]): L.append(L[-1] + (b - a).length)
    n = int(L[-1] / paso); base = None
    def en(s):
        i = max(k for k in range(len(L) - 1) if L[k] <= s + 1e-9); g = (s - L[i]) / max(L[i + 1] - L[i], 1e-9); return P[i].lerp(P[i + 1], min(g, 1)), (P[i + 1] - P[i])
    for k in range(n):
        p, d = en((k + .5) * L[-1] / n)
        if base is None: base = tubo('pt', [(-.024, 0, 0), (0, 0, .004), (.024, 0, 0)], romo(.0085, .2), m, 10, 12); o = base
        else: o = copia(base, (0, 0, 0))
        o.location = (p.x, p.y, z); o.rotation_euler = (0, 0, math.atan2(d.y, d.x))

def foto(salida, elev, alto, centro=(0, 0, 0), expo=0, hdri=.9, giro=0, sol=420, lente=100, claro=.12, cual='studio'):
    """luz de estudio (HDRI de Blender) y fondo transparente. SIN sombra en el piso: en Android se veia como una mancha gris"""
    sc = bpy.context.scene
    a = math.radians(elev); cam = bpy.data.cameras.new('c'); cam.lens = lente; o = bpy.data.objects.new('c', cam); sc.collection.objects.link(o); sc.camera = o
    d = alto * lente / 36; o.location = Vector(centro) + Vector((0, -d * cos(a), d * sin(a))); o.rotation_euler = (pi / 2 - a, 0, 0); cam.clip_end = 200
    w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True; nt = w.node_tree; bg = nt.nodes.get('Background') or nt.nodes.new('ShaderNodeBackground')
    t = nt.nodes.new('ShaderNodeTexEnvironment'); t.image = bpy.data.images.load(os.path.join(bpy.utils.resource_path('LOCAL'), 'datafiles/studiolights/world', os.environ.get('LUZ', cual) + '.exr'))
    tc = nt.nodes.new('ShaderNodeTexCoord'); mp = nt.nodes.new('ShaderNodeMapping'); mp.inputs['Rotation'].default_value = (0, 0, giro)
    nt.links.new(tc.outputs['Generated'], mp.inputs[0]); nt.links.new(mp.outputs[0], t.inputs[0]); 
    ad = nt.nodes.new('ShaderNodeVectorMath'); ad.operation = 'ADD'; ad.inputs[1].default_value = (claro, claro * .985, claro * .96); nt.links.new(t.outputs[0], ad.inputs[0]); nt.links.new(ad.outputs[0], bg.inputs[0]); bg.inputs[1].default_value = hdri
    if not any(l.to_node.type == 'OUTPUT_WORLD' for l in bg.outputs[0].links):
        wo = nt.nodes.new('ShaderNodeOutputWorld'); nt.links.new(bg.outputs[0], wo.inputs[0])
    luz((-4.2, 2.2, 6.2), 3.2, sol, (1, .97, .93)); luz((4.6, -3, 3.6), 4, sol * .28, (.95, .97, 1))
    r = sc.render; r.engine = 'CYCLES'; sc.cycles.samples = MU; sc.cycles.use_denoising = True; sc.cycles.max_bounces = 10; sc.cycles.sample_clamp_indirect = 6
    r.film_transparent = True; r.resolution_x = r.resolution_y = PX; r.image_settings.file_format = 'PNG'; r.image_settings.color_mode = 'RGBA'
    try: sc.view_settings.view_transform = os.environ.get('VT', 'Khronos PBR Neutral')
    except Exception as e: print('look', e)
    sc.view_settings.exposure = expo; r.filepath = os.path.abspath(salida); bpy.ops.render.render(write_still=True)

# ---------- dibujos de papel
def centra(d, y, s, f, c, w): d.text(((w - d.textlength(s, font=f)) / 2, y), s, font=f, fill=c)
def carta(w=1000, h=1400):
    i = Image.new('RGB', (w, h), '#FBF8F2'); d = ImageDraw.Draw(i); ne = '#2A211B'; gr = '#7C6F63'; ro = '#9A3B1E'
    d.rectangle((44, 44, w - 44, h - 44), outline=ne, width=4); d.rectangle((58, 58, w - 58, h - 58), outline=gr, width=2)
    centra(d, 104, 'MENÚ', fu(SB, 150), ne, w); d.line((330, 290, w - 330, 290), fill=ro, width=5)
    y = 340
    for t, L in (('Tacos', [('Pastor', '25'), ('Bistec', '28'), ('Suadero', '28')]), ('Hamburguesas', [('Clásica', '95'), ('Doble queso', '125')]), ('Bebidas', [('Agua fresca', '30'), ('Café de olla', '35')])):
        centra(d, y, t, fu('LiberationSerif-BoldItalic', 72), ro, w); y += 104
        for a, b in L:
            f = fu(SE, 54); d.text((130, y), a, font=f, fill=ne); x0 = 130 + d.textlength(a, font=f) + 16; x1 = w - 130 - d.textlength('$' + b, font=f) - 16
            for x in range(int(x0), int(x1), 18): d.ellipse((x, y + 42, x + 5, y + 47), fill=gr)
            d.text((x1 + 16, y), '$' + b, font=f, fill=ne); y += 74
        y += 34
    return i

def cambia(m, rough=None, coat=0, sss=None, sat=1, val=1, manchas=0, esc=6, grano=0, ge=60, c=None):
    """a un material de uno.py le quita lo de plastico: menos brillo, color disparejo y grano fino"""
    nt = m.node_tree; b = nt.nodes['Principled BSDF']; N = nt.nodes.new; L = nt.links.new
    if rough is not None: b.inputs['Roughness'].default_value = rough
    b.inputs['Coat Weight'].default_value = coat; b.inputs['Coat Roughness'].default_value = .3
    if sss is not None: b.inputs['Subsurface Weight'].default_value = sss
    e = b.inputs['Base Color']; h = N('ShaderNodeHueSaturation'); h.inputs['Saturation'].default_value = sat; h.inputs['Value'].default_value = val
    if e.is_linked: L(e.links[0].from_socket, h.inputs['Color'])
    else: h.inputs['Color'].default_value = e.default_value
    out = h.outputs[0]; tc = N('ShaderNodeTexCoord')
    if manchas:
        n = N('ShaderNodeTexNoise'); n.inputs['Scale'].default_value = esc; n.inputs['Detail'].default_value = 8; n.inputs['Roughness'].default_value = .62; L(tc.outputs['Object'], n.inputs['Vector'])
        r = rampa(nt, [(.32, c or '#8A4A1E'), (.62, '#FFFFFF')]); L(n.outputs[0], r.inputs[0]); x = N('ShaderNodeMixRGB'); x.blend_type = 'MULTIPLY'; x.inputs[0].default_value = manchas; L(out, x.inputs[1]); L(r.outputs[0], x.inputs[2]); out = x.outputs[0]
    L(out, e)
    if grano: n = N('ShaderNodeTexNoise'); n.inputs['Scale'].default_value = ge; n.inputs['Detail'].default_value = 6; L(tc.outputs['Object'], n.inputs['Vector']); bump(nt, b, n.outputs[0], grano, .02)

def pon(fn, esc, pos, rot=(0, 0, 0)):
    """arma una comida de uno.py y la pone con su centro en pos, girada como sea"""
    import uno; antes = set(bpy.context.scene.objects); r = uno.render; uno.render = lambda *a, **k: None; uno.R.seed(4)
    try: fn()
    finally: uno.render = r
    acomoda([o for o in bpy.context.scene.objects if o not in antes], esc, pos, rot)
def acomoda(obs, esc, pos, rot):
    obs = [o for o in obs if o.type == 'MESH']; bpy.context.view_layer.update(); dg = bpy.context.evaluated_depsgraph_get()
    P = [o.evaluated_get(dg).matrix_world @ Vector(c) for o in obs for c in o.evaluated_get(dg).bound_box]
    c = Vector([(min(p[k] for p in P) + max(p[k] for p in P)) / 2 for k in range(3)])
    M = Matrix.Translation(Vector(pos)) @ Euler(rot).to_matrix().to_4x4() @ Matrix.Scale(esc, 4) @ Matrix.Translation(-c); W = [(o, o.matrix_world.copy()) for o in obs]
    for o, w in W: o.parent = None; o.matrix_world = M @ w
def etiqueta():
    """lata de refresco SIN marca de nadie (Coca-Cola es marca registrada: no se copia)"""
    w, h = 1800, 1100; i = Image.new('RGB', (w, h), '#E3061E'); d = ImageDraw.Draw(i); F = os.environ.get('FUENTE')
    for k in range(3):
        x = 100 + k * 600; f = ImageFont.truetype(F, 285) if F else fu(SB, 330); t = Image.new('RGBA', (760, 420), (0, 0, 0, 0)); q = ImageDraw.Draw(t); q.text((380, 210), 'Cola', font=f, fill='#FFFFFF', anchor='mm'); t = t.rotate(9, expand=True, resample=Image.BICUBIC); i.paste(t, (x + 200 - t.width // 2, 520 - t.height // 2), t)
        for a, b, r in ((330, 250, 26), (395, 190, 16), (300, 160, 11), (20, 860, 24), (-40, 920, 14), (60, 940, 10)): d.ellipse((x + a - r, b - r, x + a + r, b + r), outline='#FFFFFF', width=7)
    d.rectangle((0, 0, w, 60), fill='#FFFFFF'); d.rectangle((0, h - 60, w, h), fill='#FFFFFF'); return i
def lata():
    al = acero(.16, '#E9EAEC'); im = impreso('lata', etiqueta(), .20, coat=.7); b = im.node_tree.nodes['Principled BSDF']; b.inputs['Metallic'].default_value = .35
    R = .50; H = 1.62; nu = 180; V = []; F = []; U = []
    for j in range(2):
        for k in range(nu + 1): a = tau * k / nu; V.append((R * cos(a), R * sin(a), .13 + j * (H - .30))); U.append((k / nu, j))
    for k in range(nu): F.append((k, k + 1, nu + 2 + k, nu + 1 + k))
    ob = malla('cuerpo', V, F, im); uv = ob.data.uv_layers.new(name='u')
    for l in ob.data.loops: uv.data[l.index].uv = U[l.vertex_index]
    torno('pie', [(0, .03), (.30, .03), (.34, 0), (.38, .0), (.42, .04), (.49, .12), (R, .135)], al, 160, 60)
    z = H - .17; torno('hombro', [(R, z), (.485, z + .05), (.435, z + .13), (.425, z + .155), (.437, z + .17), (.437, z + .19), (.42, z + .195), (.408, z + .17), (.395, z + .125), (.38, z + .12), (.36, z + .14), (0, z + .14)], al, 180, 160)
    t = z + .155; tubo('ani', [(.09 * cos(q) * 1.1, -.05 + .13 * sin(q), t + .012) for q in [tau * k / 24 for k in range(25)]], .017, al, 12, 90); torno('rem', [(0, t + .02), (.03, t + .018), (.036, t)], al, 40, 16); sup('boca', lambda u, v: (.10 * v * cos(u * tau), -.21 + .085 * v * sin(u * tau), t - .012), 50, 6, mat('boca', '#8C8F94', rough=.3, metal=1), cu=True)
    ag = mat('agua', '#FFFFFF', rough=.02, trans=1, spec=.5); ag.node_tree.nodes['Principled BSDF'].inputs['IOR'].default_value = 1.33; g = sup('gota', lambda u, v: (sin(v * pi) * cos(u * tau), sin(v * pi) * sin(u * tau), cos(v * pi)), 16, 10, ag, cu=True); g.location = (0, 0, .5); g.scale = (.01,) * 3; r = random.Random(9)
    for _ in range(330):
        a = r.random() * tau; q = .008 + .017 * r.random() ** 3; o = copia(g, (R * cos(a), R * sin(a), r.uniform(.16, H - .2)), (0, 0, a), (q * .45, q, q * r.uniform(1, 1.35)))

def productos():
    """varios productos de un menu: hamburguesa, pizza, lata de refresco y sushi, con colores vivos"""
    av = sys.argv; sys.argv = av[:1]; import uno; sys.argv = av
    pon(uno.pizza, 1.02, (-1.00, .62, 1.22), (1.30, .24, 0))
    ant = set(bpy.context.scene.objects); lata(); acomoda([o for o in bpy.context.scene.objects if o not in ant], 1.32, (1.10, .42, 1.12), (0, .13, -2.32))
    pon(uno.hamburguesa, .84, (-.08, -.42, .74), (0, 0, .35))
    pon(uno.sushi, .47, (1.02, -1.02, .27), (0, 0, .42)); pon(uno.sushi, .47, (-1.22, -.92, .27), (0, 0, -.30))
    f = lambda k, **q: [cambia(x, **q) for x in bpy.data.materials if x.name.split('.')[0] == k]
    f('pan', rough=.40, coat=.16, sss=.15, sat=1.12, val=.98, manchas=.38, esc=3.2, grano=.08, ge=70, c='#C4762E')
    f('lech', rough=.36, coat=.10, sss=.25, sat=1.12, val=1.10, manchas=.35, esc=5, grano=.45, ge=9, c='#7DB02E')
    f('tom', rough=.18, coat=.45, sss=.25, sat=1.1, val=1.02, manchas=.2, esc=7, c='#C8301A'); f('que', rough=.36, coat=.12, sss=.3, sat=1.12, val=1.05)
    f('car', rough=.55, coat=.3, sat=1.1, val=.85, manchas=.6, esc=9, grano=.9, ge=26, c='#4A2413')
    f('queso', rough=.30, coat=.35, sss=.35, sat=1.12, val=1.04, grano=.2, ge=14); f('masa', rough=.55, sss=.2, sat=1.1, val=1.0, manchas=.3, esc=5, grano=.2, ge=40, c='#B8722E'); f('pep', rough=.38, coat=.3, sss=.2, sat=1.15, val=1.05, manchas=.3, esc=14, grano=.35, ge=50, c='#8E1E12')
    f('alb', rough=.35, coat=.2, sss=.25, sat=1.15, val=1.15); f('sal', rough=.18, coat=.6, sss=.35, sat=1.12, val=1.02, grano=.04, ge=30)
    luz((0, -6, 2.2), 4, 190); foto(OUT + 'productos.png', 13, 4.5, (0, 0, 1.12), expo=float(os.environ.get('EX', .13)), hdri=1.0, giro=1.2, sol=430, claro=.14)

def foto_():
    """un celular tomandole foto a la carta"""
    pi1 = piel(); hilo = mat('hilo', '#D9B383', rough=.8); C = carta()
    ant = set(bpy.context.scene.objects)
    losa('tapa', 2.62, 3.56, .09, .11, pi1, 0, .035); costura(2.50, 3.44, .08, .092, hilo)
    lamina('hoja', 2.24, 3.136, impreso('carta', C, .62), lambda x, y: .012 + .02 * (abs(x) / 1.12) ** 3 + .012 * sin(y * 1.7), .094)
    junta(nuevos(ant), (-.42, .10, 0), (0, 0, .20))
    ant = set(bpy.context.scene.objects); ti = mat('ti', '#2B2B2E', rough=.27, metal=1); ne = mat('ne', '#050506', rough=.08, coat=1, coat_r=.02)
    W, H = 1.56, 3.26; losa('cel', W, H, .19, .27, ti, 0, .045); losa('vid', W - .045, H - .045, .02, .25, ne, .178, .009)
    # lo que ve la camara: la carta, con su marco de escaneo
    w, h = 700, 1512; s = Image.new('RGB', (w, h), '#3B2A20'); g = C.resize((760, 1064), Image.LANCZOS).rotate(5, expand=True, fillcolor='#3B2A20', resample=Image.BICUBIC); s.paste(g, ((w - g.width) // 2, 150)); d = ImageDraw.Draw(s, 'RGBA')
    d.rectangle((0, 0, w, 130), fill=(0, 0, 0, 255)); d.rectangle((0, h - 300, w, h), fill=(0, 0, 0, 255))
    a, b, c_, e = 60, 210, w - 60, h - 370; k = 120
    for x, y, sx, sy in ((a, b, 1, 1), (c_, b, -1, 1), (a, e, 1, -1), (c_, e, -1, -1)):
        for p in ((x, y, x + sx * k, y), (x, y, x, y + sy * k)): d.line(p, fill=(255, 190, 30, 255), width=22)
        d.ellipse((x - 11, y - 11, x + 11, y + 11), fill=(255, 190, 30, 255))
    X, Y = w // 2, h - 160; d.ellipse((X - 92, Y - 92, X + 92, Y + 92), outline=(255, 255, 255, 255), width=12); d.ellipse((X - 72, Y - 72, X + 72, Y + 72), fill=(255, 255, 255, 255))
    d.rounded_rectangle((X - 105, 34, X + 105, 92), 29, fill=(0, 0, 0, 255)); ma = Image.new('L', (w, h), 0); ImageDraw.Draw(ma).rounded_rectangle((0, 0, w - 1, h - 1), 96, fill=255); s.putalpha(ma)
    lamina('pan', W - .11, H - .11, impreso('pan', s, .1, .55, 1), z=.2, nu=2, nv=2)
    losa('b1', .03, .42, .07, .012, ti, .06, .01, W / 2 + .008, .52); losa('b2', .03, .24, .07, .012, ti, .06, .01, -W / 2 - .008, .72); losa('b3', .03, .24, .07, .012, ti, .06, .01, -W / 2 - .008, .38)
    junta(nuevos(ant), (.80, -.42, .62), (.16, .05, -.17))
    foto(OUT + 'foto.png', 62, 4.75, (.10, -.02, .2), expo=.35, hdri=.95, giro=1.2, sol=430)

def libreta():
    """libreta de piel cafe con hojas blancas y una pluma negra"""
    pi1 = piel(); hilo = mat('hilo', '#D9B383', rough=.8); pap = mat('pap', '#F7F4EE', rough=.7); w, h = 1000, 1400
    i = Image.new('RGB', (w, h), '#FCFAF6'); d = ImageDraw.Draw(i)
    d.text((110, 96), 'Mi menú', font=fu('LiberationSerif-BoldItalic', 128), fill='#231C17'); d.line((110, 262, 520, 262), fill='#9A3B1E', width=7)
    for k, (a, b) in enumerate((('Tacos al pastor', '$25'), ('Quesadilla', '$45'), ('Hamburguesa', '$95'), ('Papas', '$50'), ('', ''), ('', ''))):
        y = 340 + k * 168; d.line((110, y + 104, w - 110, y + 104), fill='#D8D2C8', width=4); f = fu(SI, 78); d.text((118, y), a, font=f, fill='#231C17'); d.text((w - 118 - d.textlength(b, font=f), y), b, font=f, fill='#231C17')
    ant = set(bpy.context.scene.objects)
    losa('tapa', 2.72, 3.62, .10, .15, pi1, 0, .04); costura(2.60, 3.50, .11, .102, hilo)
    for k in range(9): losa('h', 2.40 + .006 * (k % 3), 3.30 + .005 * (k % 2), .017, .07, pap, .10 + k * .0185, .003, .02, .003 * (k % 4))
    lamina('hoja', 2.36, 3.26, impreso('lista', i, .66), lambda x, y: .002 + .16 * max(0, (x + y * .7 - 1.55) / 1.0) ** 2, .268)
    el = mat('el', '#141416', rough=.55); losa('liga', .085, 3.66, .012, .03, el, .272, .004, -1.02) if 0 else None
    # argollas de laton
    la = mat('la', '#C79A4B', rough=.2, metal=1)
    for k in range(9):
        x = -1.0 + k * .25; tubo('ar', [(x + .012 * sin(q), 1.60 + .155 * cos(q), .19 + .175 * sin(q)) for q in [tau * j / 24 for j in range(25)]], .022, la, 14, 90)
    junta(nuevos(ant), (-.1, .02, 0), (0, 0, .16))
    ant = set(bpy.context.scene.objects); ng = mat('ng', '#0C0C0E', rough=.13, coat=1, coat_r=.03); cr = acero(.09, '#E9DFC9')
    torno('cu', [(.050, .42), (.092, .62), (.118, 1.0), (.124, 1.5)], ng, 90, 60); torno('an', [(.124, 1.5), (.134, 1.51), (.134, 1.57), (.124, 1.58)], cr, 90, 30)
    torno('ta', [(.126, 1.58), (.132, 2.0), (.126, 2.55), (.112, 2.72), (.098, 2.76)], ng, 90, 60); torno('fi', [(.099, 2.755), (.102, 2.78), (.085, 2.82), (0, 2.835)], cr, 80, 30)
    torno('pt', [(0, 0), (.011, .012), (.018, .06), (.040, .30), (.052, .43)], cr, 60, 40)
    tubo('cl', [(0, -.10, 2.74), (0, -.155, 2.70), (0, -.165, 2.5), (0, -.158, 2.1), (0, -.145, 1.86)], lambda t: .021 + .006 * t, cr, 16, 80)
    junta(nuevos(ant), (.02, -.72, .29), (0, 1.40, .62))
    foto(OUT + 'libreta.png', 60, 4.75, (.12, 0, .15), expo=.35, hdri=.95, giro=1.2, sol=430)

def corazon(m, esc=1):
    """corazon inflado, como globo"""
    def f(u, v):
        t = u * tau; q = sin(v * pi); x = 16 * sin(t) ** 3; y = 13 * cos(t) - 5 * cos(2 * t) - 2 * cos(3 * t) - cos(4 * t); return (x * q / 16 * esc, -cos(v * pi) * .42 * esc, (y * q + 2.5) / 16 * esc)
    return sup('cora', f, 160, 60, m, cu=True)
def tarjeta():
    """la tarjeta del cliente que va en la bolsa: carita, nombre y sus datos"""
    w, h = 900, 1000; i = Image.new('RGB', (w, h), '#FFFFFF'); d = ImageDraw.Draw(i); F = os.environ.get('FUENTE'); f = lambda t: ImageFont.truetype(F, t) if F else fu(SA, t); X = w // 2
    d.ellipse((X - 185, 80, X + 185, 450), fill='#FFC93C'); m = Image.new('L', (w, h), 0); ImageDraw.Draw(m).ellipse((X - 185, 80, X + 185, 450), fill=255)
    c = Image.new('RGB', (w, h), '#FFC93C'); q = ImageDraw.Draw(c); q.ellipse((X - 128, 130, X + 128, 400), fill='#4A2413'); q.rounded_rectangle((X - 128, 260, X + 128, 440), 40, fill='#4A2413'); q.ellipse((X - 160, 372, X + 160, 640), fill='#E3061E'); q.rounded_rectangle((X - 34, 330, X + 34, 410), 30, fill='#E8A878'); q.ellipse((X - 86, 176, X + 86, 366), fill='#F6BE92'); q.pieslice((X - 100, 140, X + 100, 300), 180, 360, fill='#4A2413')
    q.ellipse((X - 46, 258, X - 26, 282), fill='#2A1710'); q.ellipse((X + 26, 258, X + 46, 282), fill='#2A1710'); q.arc((X - 36, 270, X + 36, 326), 20, 160, fill='#B23A2A', width=8); i.paste(c, (0, 0), m)
    d.text((X, 560), 'Ana', font=f(190), fill='#1B1B1F', anchor='mm')
    for k in range(5):
        x = X - 220 + k * 110; P = []
        for j in range(10): r = 48 if j % 2 == 0 else 21; a = -pi / 2 + j * pi / 5; P.append((x + r * cos(a), 735 + r * sin(a)))
        d.polygon(P, fill='#FFB800')
    d.rounded_rectangle((X - 230, 832, X + 230, 922), 45, fill='#5433EB'); d.text((X, 875), 'Cliente fiel', font=f(58), fill='#FFFFFF', anchor='mm'); return i
def clientes():
    """el pedido de un cliente de siempre: bolsa morada con su tarjeta, papas y un corazon"""
    av = sys.argv; sys.argv = av[:1]; import uno; sys.argv = av
    m, nt, b, N = nodos('bolsa', rough=.52, spec=.4); b.inputs['Base Color'].default_value = (*lin('#4A1FE0'), 1); L = nt.links.new
    tc = N('ShaderNodeTexCoord'); n = N('ShaderNodeTexNoise'); n.inputs['Scale'].default_value = 1.9; n.inputs['Detail'].default_value = 3; n.inputs['Distortion'].default_value = .15; L(tc.outputs['Object'], n.inputs['Vector']); bump(nt, b, n.outputs[0], .45, .16)
    n = N('ShaderNodeTexNoise'); n.inputs['Scale'].default_value = 60; L(tc.outputs['Object'], n.inputs['Vector']); bump(nt, b, n.outputs[0], .10, .01)
    W, D, H = 1.86, 1.02, 2.10; ant = set(bpy.context.scene.objects); V = []; F = []; nu = 240; nv = 50; ri = .05
    def borde(a):   # rectangulo de orillas casi rectas; los costados se hunden como fuelle
        per = [(W, 0), (D, 1), (W, 2), (D, 3)]; s = a * 2 * (W + D)
        for l, k in per:
            if s <= l: break
            s -= l
        g = s / l - .5; return [(g * W, -D / 2), (W / 2, g * D), (-g * W, D / 2), (-W / 2, -g * D)][k], k, g
    for j in range(nv + 1):
        z = H * j / nv; t = j / nv
        for i in range(nu):
            (x, y), k, g = borde(i / nu); hu = max(0, 1 - abs(g) * 2)
            if k in (1, 3): x -= math.copysign(.17 * hu * t, x)
            else: y += math.copysign(.03 * sin(t * 3) * hu, y)
            V.append((x * (1 + .015 * t), y, z + (.014 if j == nv and i % 6 < 3 else 0)))
    for j in range(nv):
        for i in range(nu): a, c = j * nu + i, j * nu + (i + 1) % nu; F.append((a, c, c + nu, a + nu))
    F.append(tuple(range(nu))[::-1]); o = malla('bolsa', V, F, m)
    for p in o.data.polygons: p.use_smooth = False
    s = o.modifiers.new('s', 'SOLIDIFY'); s.thickness = .02
    cu = mat('cuerda', '#FFFFFF', rough=.7)
    for y in (-D / 2 - .012, D / 2 + .012): tubo('asa', [(-.40, y, H - .28), (-.40, y, H + .02), (-.36, y * .95, H + .30), (-.20, y * .9, H + .47), (0, y * .88, H + .52), (.20, y * .9, H + .47), (.36, y * .95, H + .30), (.40, y, H + .02), (.40, y, H - .28)], .034, cu, 16, 120)
    ant2 = set(bpy.context.scene.objects); losa('tar', 1.20, 1.34, .03, .10, mat('tb', '#FFFFFF', rough=.35), 0, .01); lamina('car', 1.12, 1.244, impreso('tarjeta', tarjeta(), .35, coat=.3), z=.0315, nu=2, nv=2)
    junta(nuevos(ant2), (.02, -D / 2 - .01, .98), (pi / 2, .045, 0)); bpy.context.view_layer.update()
    acomoda(nuevos(ant), 1, (-.28, .12, 1.32), (0, 0, .26))
    pon(uno.papas, .62, (1.12, -.50, .66), (0, 0, -.22))
    ro = mat('ro', '#C90018', rough=.16, coat=.8, coat_r=.04); c = corazon(ro, .46); acomoda([c], 1, (1.16, .10, 2.30), (.05, .16, -.18))
    f = lambda k, **q: [cambia(x, **q) for x in bpy.data.materials if x.name.split('.')[0] == k]
    f('pp', rough=.5, sss=.2, sat=1.1, val=1.08, manchas=.75, esc=3.4, grano=.25, ge=40, c='#E08A1E')
    luz((-3, -6, 3), 3, 150); foto(OUT + 'clientes.png', 13, 3.62, (.12, 0, 1.30), expo=.02, hdri=.78, giro=1.2, sol=430, claro=.05)

for n in sys.argv[1:]:
    limpia(); random.seed(4); globals()[{'foto': 'foto_'}.get(n, n)]()
