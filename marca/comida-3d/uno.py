import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from base import *
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'out/')
PX = int(os.environ.get('PX', 420)); MU = int(os.environ.get('MU', 48))
R = random.Random(4)

def hoja_ondas(nombre, r0, z, m, amp=.09, n=11, seed=0, c1='#8FC24A', c2='#4E9A2E', cae=.10):
    def f(u, v):
        a = u * tau; w = v ** 2.2
        r = r0 * (.35 + .65 * v) * (1 + .05 * sin(a * 3 + seed) + .035 * w * sin(a * n * 2.1 + seed))
        h = w * amp * (sin(a * n + seed) + .5 * sin(a * (n * 1.9) + 1.3 * seed)) - cae * w
        return (r * cos(a), r * sin(a), z + h)
    return sup(nombre, f, 420, 26, m, cu=True, col=lambda p, u, v: mix(lin('#D6E59A'), mix(lin(c1), lin(c2), nz(p, 3) + .55), ss(.45, .95, v)), grosor=.018)

def hamburguesa():
    pan = mat('pan', rough=.36, sss=.25, escala=.06, radio=(1, .5, .25), coat=.25, coat_r=.25, bump=.06, bs=14, bump2=.05, bs2=90)
    def cp(p, u, v):
        t = nz(p, 2.2, 4, 1); alto = ss(.0, .42, p.z - .52)
        c = mix(lin('#F2CB86'), lin('#D88A35'), alto + t * .35); return mix(c, lin('#B9641F'), ss(.5, 1, alto + t * .5) * .55)
    def dp(p, u, v): return p * (1 + .018 * nz(p, 1.6, 3, 2))
    torno('panA', [(0, .50), (.55, .50), (.93, .505), (1.03, .56), (1.045, .68), (.97, .87), (.78, 1.06), (.45, 1.2), (.15, 1.245), (0, 1.25)], pan, dis=dp, col=cp).location = (0, 0, .07)
    def cb(p, u, v): return mix(lin('#F0C67E'), lin('#D48A3A'), ss(.35, 1, 1 - abs(p.z + .52) * 4 + nz(p, 3) * .6))
    torno('panB', [(0, -.68), (.6, -.68), (.9, -.665), (1.0, -.58), (1.01, -.47), (.95, -.39), (.6, -.37), (0, -.37)], pan, dis=dp, col=cb)
    aj = mat('ajo', '#F7E7C0', rough=.45, sss=.3, escala=.02)
    def fs(u, v):
        t = v * pi; r = sin(t) * (1 - .25 * cos(t)); return (.026 * r * cos(u * tau), .017 * r * sin(u * tau), .045 * cos(t))
    s = sup('sem', fs, 16, 12, aj, cu=True); s.location = (0, 0, .9)
    P = []
    while len(P) < 95:
        a, q = R.random() * tau, sqrt(R.random()) * .82
        p = (q * cos(a), q * sin(a))
        if min([math.dist(p, k) for k in P] or [9]) < .105: continue
        P.append(p)
    def alt(x, y):
        q = sqrt(x * x + y * y); lo, hi = .3, 1
        perf = [(1.045, .68), (.97, .87), (.78, 1.06), (.45, 1.2), (.15, 1.245), (0, 1.25)]
        for k in range(120):
            w = spline([(a, b, 0) for a, b in perf], k / 119)
            if w[0] <= q: return w[1]
        return 1.25
    for x, y in P:
        z = alt(x, y); q = Vector((x, y, 0)); n = Vector((x, y, .8 + (1 - q.length) * 1.1)).normalized()
        t = Matrix.Rotation(R.random() * tau, 3, n) @ n.orthogonal(); rot = t.to_track_quat('Z', 'Y')
        copia(s, Vector((x, y, z)) * (1 + .018 * nz((x, y, z), 1.6, 3, 2)) + n * .006 + Vector((0, 0, .07)), rot, .9 + R.random() * .25)
    lech = mat('lech', rough=.38, sss=.35, escala=.05, radio=(.4, 1, .2), coat=.2)
    hoja_ondas('l1', 1.13, .50, lech, amp=.06, n=9, seed=1, cae=.06); hoja_ondas('l2', 1.08, .53, lech, amp=.055, n=11, seed=4, cae=.04)
    tom = mat('tom', rough=.16, sss=.35, escala=.08, radio=(1, .2, .1), coat=.6, coat_r=.05)
    for x, y, g in ((-.42, -.36, .03), (.42, -.34, -.03), (0, .44, 0)):
        o = torno('t', [(0, -.045), (.5, -.045), (.60, -.04), (.625, 0), (.60, .04), (.5, .045), (0, .045)], tom, col=lambda p, u, v: mix(lin('#E8432C'), lin('#C81E14'), ss(.5, .6, sqrt(p.x ** 2 + p.y ** 2))))
        o.location = (x, y, .29 + abs(x) * .06); o.rotation_euler = (g, g, 0)
    que = mat('que', '#F7A81B', rough=.3, sss=.3, escala=.08, radio=(1, .6, .2), coat=.3, coat_r=.15)
    def fq(u, v):
        x, y = (u - .5) * 2.0, (v - .5) * 2.0; a = pi / 4; X, Y = x * cos(a) - y * sin(a), x * sin(a) + y * cos(a); q = sqrt(X * X + Y * Y)
        k = max(0, q - .93); return (X * (1 - k * .32), Y * (1 - k * .32), .178 - k * .72 - .6 * k * k + .008 * nz((X, Y, 0), 3))
    sup('q', fq, 90, 90, que, grosor=.035)
    car = mat('car', rough=.5, coat=.35, coat_r=.3, bump=.75, bs=11, bd=10, bump2=.5, bs2=45)
    def dc(p, u, v): return p * (1 + .06 * nz(p, 4, 5, 3) + .02 * nz(p, 14, 3))
    torno('c', [(0, -.3), (.6, -.3), (.93, -.28), (1.05, -.17), (1.055, -.04), (.97, .09), (.6, .125), (0, .125)], car, nu=260, nv=140, dis=dc, col=lambda p, u, v: mix(lin('#4A2413'), lin('#8A4B28'), .5 + 1.3 * nz(p, 5, 5, 6)))
    hoja_ondas('l3', 1.08, -.31, lech, amp=.045, n=10, seed=7, cae=.05)
    render(OUT + 'hamburguesa.png', rot=(0, .0, .35), elev=13, px=PX, muestras=MU)

def dona():
    masa = mat('masa', rough=.55, sss=.25, escala=.05, radio=(1, .5, .25), bump=.12, bs=25, bump2=.1, bs2=120)
    RR, r = .72, .40
    def fd(u, v):
        a, b = u * tau, v * tau; q = Vector(((RR + r * cos(b)) * cos(a), (RR + r * cos(b)) * sin(a), r * .8 * sin(b)))
        return q * (1 + .012 * nz(q, 2, 3))
    sup('d', fd, 200, 90, masa, cu=True, cv=True, col=lambda p, u, v: mix(mix(lin('#C98237'), lin('#B06A28'), nz(p, 4) + .5), lin('#F3D596'), exp(-((p.z - .0) / .07) ** 2) * .85))
    gl = mat('gl', '#F27DA6', rough=.16, sss=.35, escala=.06, radio=(1, .4, .5), coat=.7, coat_r=.06)
    def borde(a, s): return .16 + .15 * (nz((cos(a) * 1.6, sin(a) * 1.6, s), 1.5, 2, s) * 2 + .28 * sin(a * 7 + s) + .2 * sin(a * 12 + 2 * s))
    def fg(u, v):
        a = u * tau; b0, b1 = .42 - borde(a, 3) * 1.1, pi + borde(a, 9); b = b0 + (b1 - b0) * v
        e = .034 * (1 - abs(2 * v - 1) ** 9) + .02 * exp(-((min(v, 1 - v) - .045) / .035) ** 2) - .012 * (1 if v in (0, 1) else 0)
        q = Vector(((RR + (r + e) * cos(b)) * cos(a), (RR + (r + e) * cos(b)) * sin(a), (r + e) * .8 * sin(b) + e * .2)); return q * (1 + .012 * nz(q, 2, 3))
    sup('g', fg, 300, 90, gl, cu=True)
    cols = [mat('c%d' % i, c, rough=.25, sss=.15, coat=.4) for i, c in enumerate(['#FFFFFF', '#FFD23F', '#3BB4E5', '#7A4BD0', '#FF5A36', '#3FBF6A'])]
    base = [tubo('s', [(0, 0, -.05), (0, 0, -.02), (0, 0, .02), (0, 0, .05)], romo(.0165, .3), m, nu=12, nv=16) for m in cols]
    for b in base: b.location = (0, RR, 0)
    P = []; n = 0
    while len(P) < 130 and n < 9000:
        n += 1; a, b = R.random() * tau, .25 + R.random() * (pi - .5)
        nn = Vector((cos(b) * cos(a), cos(b) * sin(a), sin(b) * 1.2)).normalized(); p = Vector(((RR + (r + .036) * cos(b)) * cos(a), (RR + (r + .036) * cos(b)) * sin(a), (r + .036) * .8 * sin(b) + .007)); p = p * (1 + .012 * nz(p, 2, 3))
        if min([(p - k).length for k in P] or [9]) < .1: continue
        P.append(p); t = Matrix.Rotation(R.random() * tau, 3, nn) @ nn.orthogonal(); copia(R.choice(base), p + nn * .008, t.to_track_quat('Z', 'Y'))
    render(OUT + 'dona.png', rot=(.75, .12, .3), elev=22, px=PX, muestras=MU)

def sushi():
    arr = mat('arroz', '#FFFDF6', rough=.4, sss=.12, escala=.05, radio=(1, .95, .9), coat=.15)
    def nuc(u, v):
        a, t = u * tau, v * pi; f = lambda c, e: abs(c) ** e * (1 if c > 0 else -1)
        return Vector((1.0 * f(cos(a), .6) * f(sin(t), .5), .42 * f(sin(a), .6) * f(sin(t), .5), .30 * f(cos(t), .7)))
    sup('n', lambda u, v: nuc(u, v) * .97, 80, 50, arr, cu=True)
    g = tubo('g', [(-.07, 0, 0), (-.025, 0, .006), (.025, 0, .006), (.07, 0, 0)], romo(.034, .42), arr, nu=12, nv=14)
    for _ in range(1500):
        u, v = R.random(), math.acos(1 - 2 * R.random()) / pi; p = nuc(u, v); n = Vector((p.x, p.y * 5, p.z * 7)).normalized()
        t = Matrix.Rotation(R.random() * tau, 3, n) @ n.orthogonal(); copia(g, p + n * R.uniform(-.012, .016), t.to_track_quat('X', 'Z'), R.uniform(.85, 1.1))
    sal = mat('sal', rough=.2, sss=.4, escala=.1, radio=(1, .3, .15), coat=.6, coat_r=.08, bump=.05, bs=20)
    def fs(u, v):
        a = u * tau; f = lambda c, e: abs(c) ** e * (1 if c > 0 else -1); x = (v - .5) * 2.62; k = sqrt(max(0, 1 - abs(x / 1.31) ** 7))
        y = .53 * k * f(cos(a), .75); zz = .115 * k * f(sin(a), .8)
        z = .40 - .20 * (abs(x) / 1.2) ** 3.2 - .42 * abs(y) ** 2.3 + zz + .012 * nz((x, y, 0), 2.5)
        return (x, y, z)
    def cs(p, u, v):
        x = p.x * 1.0 + p.y * .75 + .10 * sin(p.y * 5) + .05 * nz(p, 3); w = abs((x * 5.2) % 1 - .5) * 2
        c = mix(lin('#F4742F'), lin('#EE5A20'), nz(p, 4) + .5); return mix(c, lin('#FFD9B8'), ss(.74, .95, w) * .85)
    sup('s', fs, 150, 320, sal, cu=True, col=cs)
    render(OUT + 'sushi.png', rot=(0, 0, .5), elev=24, relleno=100, px=PX, muestras=MU)

def cafe():
    pap = mat('pap', '#F4F1EA', rough=.55, sss=.1, bump=.03, bs2=200); neg = mat('neg', '#1B1A1C', rough=.33, coat=.15)
    kra = mat('kra', '#B9824F', rough=.8, bump=.12, bs=90, bump2=.15, bs2=260)
    torno('vaso', [(0, -1.2), (.5, -1.2), (.56, -1.21), (.575, -1.17), (.63, -.6), (.70, .1), (.78, .92), (.79, .97), (.78, .99)], pap)
    def rr(z): return .575 + (z + 1.17) / 2.09 * .205
    def manga(u, v):
        a = u * tau; z = -.62 + v * .98; return ((rr(z) + .022 + .004 * abs(sin(a * 45))) * cos(a), (rr(z) + .022 + .004 * abs(sin(a * 45))) * sin(a), z)
    sup('m', manga, 720, 10, kra, cu=True, grosor=.022)
    torno('tapa', [(.80, .90), (.835, .90), (.85, .925), (.85, .985), (.835, 1.005), (.79, 1.02), (.765, 1.06), (.745, 1.16), (.725, 1.19), (.69, 1.195), (.665, 1.17), (.65, 1.12), (.6, 1.105), (.3, 1.105), (0, 1.105)], neg, nv=160)
    caja('b', (.2, .06, .02), mat('h', '#050505', rough=.8), .012, (0, -.55, 1.112), (0, 0, 0))
    render(OUT + 'cafe.png', rot=(.0, .16, .5), elev=24, px=PX, muestras=MU)

def helado():
    cono = mat('cono', rough=.5, sss=.15, escala=.03, radio=(1, .5, .2), bump=.08, bs=60)
    def fc(u, v):
        a = u * tau; z = -1.75 + v * 1.75; r0 = .035 + .50 * v ** .96
        d1 = abs(((u * 9 + v * 4.2) % 1) - .5) * 2; d2 = abs(((u * 9 - v * 4.2) % 1) - .5) * 2
        e = max(ss(.68, .93, d1), ss(.68, .93, d2)); q = r0 + .028 * e * min(1, v * 6); return (q * cos(a), q * sin(a), z)
    def cc(p, u, v):
        d1 = abs(((u * 9 + v * 4.2) % 1) - .5) * 2; d2 = abs(((u * 9 - v * 4.2) % 1) - .5) * 2
        return mix(lin('#C27F35'), lin('#E9B467'), max(ss(.6, .95, d1), ss(.6, .95, d2)) + nz(p, 4) * .5)
    sup('c', fc, 540, 260, cono, cu=True, col=cc)
    torno('aro', [(.50, -.10), (.565, -.10), (.60, -.06), (.605, .03), (.585, .07), (.55, .06), (.50, .02)], cono, col=lambda p, u, v: mix(lin('#D99B4C'), lin('#C27F35'), nz(p, 5) + .5))
    def bola(n, c1, c2, z, R0, seed, chispas=None):
        m = mat(n, rough=.42, sss=.4, escala=.08, radio=(1, .7, .6), coat=.15, coat_r=.3, bump=.35, bs=9, bd=9, bump2=.25, bs2=40)
        def f(u, v):
            a, t = u * tau, v * pi; d = Vector((sin(t) * cos(a), sin(t) * sin(a), cos(t))); base = ss(-.35, -.75, d.z)
            falda = exp(-((d.z + .52) / .13) ** 2) * (.10 + .10 * nz((cos(a) * 2, sin(a) * 2, seed), 1.7, 3, seed))
            q = R0 * (1 + .035 * nz(d, 2.5, 4, seed) + .025 * nz(d * 1, 9, 3, seed) + falda); p = d * q; p.z = max(p.z, -R0 * .62 + .03 * nz(p, 4, 2, seed)); return p + Vector((0, 0, z))
        sup(n, f, 260, 160, m, cu=True, col=lambda p, u, v: mix(lin(c1), lin(c2), nz(p, 3.5, 4, seed) * 1.4 + .5))
    bola('b1', '#F58FAE', '#EE7396', .34, .60, 2); bola('b2', '#FFF3D6', '#F7E3B4', 1.08, .55, 5)
    sal = mat('choc', '#3A1C10', rough=.14, sss=.1, coat=.8, coat_r=.05)
    def ch(u, v):
        a = u * tau; lim = .95 + .34 * nz((cos(a) * 1.5, sin(a) * 1.5, 3), 1.6, 2, 3) * 2 + .16 * sin(a * 6 + 1); t = v * lim
        d = Vector((sin(t) * cos(a), sin(t) * sin(a), cos(t))); q = .53 * (1 + .035 * nz(d, 2.5, 4, 5)) + .03 * (1 - v ** 9) + .02 * exp(-((v - .93) / .05) ** 2); return d * q + Vector((0, 0, 1.12))
    sup('ch', ch, 300, 90, sal, cu=True)
    cer = mat('cer', '#C4101F', rough=.1, sss=.3, escala=.05, radio=(1, .1, .1), coat=1, coat_r=.03)
    torno('ce', [(0, -.15), (.09, -.14), (.17, -.04), (.17, .06), (.10, .135), (.03, .12), (0, .10)], cer).location = (0, 0, 1.80)
    tubo('ra', [(0, 0, 1.90), (.02, 0, 2.05), (.08, 0, 2.18), (.17, .02, 2.28)], .013, mat('r', '#5B7A2A', rough=.5), nv=30)
    render(OUT + 'helado.png', rot=(0, .13, .6), elev=10, px=PX, muestras=MU)

def papas():
    rojo = mat('rojo', '#E3261F', rough=.42, coat=.2, coat_r=.3, bump=.02, bs=80); bla = mat('bl', '#F7F3EA', rough=.55)
    pp = mat('pp', rough=.42, sss=.35, escala=.06, radio=(1, .7, .3), coat=.12, bump=.18, bs=22, bump2=.2, bs2=110)
    H = 1.35
    def sec(t, w, d, v, k=0):  # contorno redondeado
        a = t * tau; f = lambda c, e: abs(c) ** e * (1 if c > 0 else -1); return (w * f(cos(a), .42), d * f(sin(a), .55))
    def cj(u, v):
        fr = sin(u * tau); at = ss(-.15, .5, fr); curva = ss(.0, 1, abs(cos(u * tau)) ** 2.2)
        top = (.62 + .42 * curva) * (1 - at) + (1.22 - .16 * abs(cos(u * tau)) ** 3) * at
        z = v * top * H; w = .56 + .24 * z / H; d = .25 + .11 * z / H; x, y = sec(u, w, d, v); return (x, y, z - .9)
    sup('caja', cj, 360, 60, rojo, cu=True, grosor=.024)
    sup('fondo', lambda u, v: tuple(q * v for q in sec(u, .56, .25, 0)) + (-.89,), 120, 4, rojo, cu=True)
    def franja(u, v):
        a = .5 + (u) * .5; x0, y0 = 0, 0
        z = (.12 + .30 * v) * H; w = .56 + .24 * z / H; d = .25 + .11 * z / H; x, y = sec(a, w + .014, d + .014, v); return (x, y, z - .9)
    sup('fr', franja, 200, 10, bla)
    def papa(l, seed):
        def f(u, v):
            a = u * tau; g = lambda c, e: abs(c) ** e * (1 if c > 0 else -1); t = (v - .5) * l; e = min(1, (min(v, 1 - v) * l / .03)); k = sqrt(1 - (1 - e) ** 2) if e < 1 else 1
            p = Vector((.066 * k * g(cos(a), .42), .066 * k * g(sin(a), .42), t)); p.x += .02 * sin(v * 3.1 + seed) + .008 * nz(p, 6, 3, seed); p.y += .008 * nz(p, 6, 3, seed + 4); return p
        return sup('p', f, 48, 90, pp, cu=True, col=lambda p, u, v: mix(mix(lin('#FFD766'), lin('#F6BC3D'), nz(p, 5, 3, seed) + .5), lin('#C97F22'), ss(.42, .5, abs(v - .5)) * .65 + max(0, nz(p, 9, 2, seed)) * .5))
    for i in range(50):
        fx, fy = R.uniform(-1, 1), (i % 5 - 2) / 2; l = R.uniform(1.25, 1.6); o = papa(l, i)
        A = Vector((fx * .40, fy * .13, -.72)); B = Vector((fx * .60 + R.uniform(-.07, .07), fy * .20 + R.uniform(-.02, .02), .35)); d = (B - A).normalized()
        o.rotation_mode = 'QUATERNION'; o.rotation_quaternion = d.to_track_quat('Z', 'Y') @ Euler((0, 0, R.choice((0, pi)))).to_quaternion()
        o.location = A + d * (l / 2 + R.uniform(0, .38) + .16 * (fy + 1) / 2 - .16 * fx * fx)
    render(OUT + 'papas.png', rot=(0, .0, .38), elev=16, px=PX, muestras=MU)

def pizza():
    AN = .43
    qu = mat('queso', rough=.27, sss=.35, escala=.07, radio=(1, .6, .2), coat=.45, coat_r=.12, bump=.22, bs=7, bd=5)
    ma = mat('masa', rough=.6, sss=.2, escala=.05, radio=(1, .5, .25), bump=.25, bs=16, bump2=.15, bs2=80)
    def alt(x, y): return .05 * nz((x, y, 0), 2.6, 4, 2) + .02 * nz((x, y, 0), 8, 2, 5)
    def P(u, v): q = .02 + v * 1.98; a = (u - .5) * 2 * AN; return q * sin(a), -q * cos(a) + 1.0, q
    def goteo(u): return max(0, abs(u - .5) * 2 - .93) / .07
    def ft(u, v):
        x, y, q = P(u, v); g = goteo(u); return (x * (1 + .012 * g), y, .06 + alt(x, y) * (1 - g) - .07 * g * (1 + 1.2 * nz((x, y, 0), 3, 2, 8)))
    def ct(p, u, v):
        n = nz(p, 3.2, 5, 4) + .5; c = mix(lin('#FFD777'), lin('#F6A72E'), n * 1.1 - .1); c = mix(c, lin('#D9481C'), ss(.62, .9, nz(p, 4.5, 3, 9) + .5) * .75); return mix(c, lin('#B9581C'), ss(.86, 1, v) * .6)
    sup('q', ft, 200, 260, qu, col=ct)
    def fb(u, v):  # masa de abajo, cerrada
        a = u * tau; x = cos(a); s = sin(a); q = .0 + v * 2.0; A = (AN * q) * .985; X = A * max(-1, min(1, x * 1.25)); an = X / max(q, 1e-3)
        return (q * sin(an), -q * cos(an) + 1.0, -.045 + .075 * max(-1, min(1, s * 1.6)) + .012 * nz((X, q, s), 5))
    sup('b', fb, 120, 160, ma, cu=True, col=lambda p, u, v: mix(lin('#EDC27C'), lin('#B97A33'), nz(p, 6) + .45 + (.25 if p.z < -.08 else 0)))
    def cor(t): a = (t - .5) * 2 * (AN + .012); return (2.06 * sin(a), -2.06 * cos(a) + 1.0, .075)
    tubo('c', [cor(k / 14) for k in range(15)], lambda t: romo(.185, .035)(t) * (1 + .10 * nz((t * 5, 0, 0), 1.7, 3, 3)), ma, nu=60, nv=260,
         dis=lambda p, u, v: Vector((p.x, p.y, .075 + (p.z - .075) * .92)) * (1 + .010 * nz(p, 6, 4)), col=lambda p, u, v: mix(mix(lin('#EDBE74'), lin('#C98238'), nz(p, 4) * 1.2 + .3 + p.z * 1.6), lin('#7A3E14'), ss(.68, .92, nz(p, 5, 3, 6) + .5) * .8))
    pe = mat('pep', rough=.42, sss=.2, escala=.04, radio=(1, .2, .1), coat=.25, coat_r=.25, bump=.3, bs=22, bump2=.3, bs2=60)
    for i, (x, y, g) in enumerate(((.0, .30, .06), (-.27, -.18, -.08), (.31, -.28, .06), (-.03, -.66, .0))):
        o = torno('pe', [(0, .028), (.14, .024), (.215, .034), (.245, .058), (.262, .05), (.262, .015), (.24, -.02), (0, -.02)], pe, nu=140, nv=70, dis=lambda p, u, v, i=i: p * (1 + .03 * nz(p, 5, 3, i)), col=lambda p, u, v, i=i: mix(mix(lin('#C6301C'), lin('#9C1D12'), nz(p, 9, 4, i) * 1.5 + .5), lin('#6E130C'), ss(.21, .26, sqrt(p.x ** 2 + p.y ** 2)) * .7))
        o.location = (x, y, .085 + alt(x, y)); o.rotation_euler = (.05 * (i % 2), g, i)
    al = mat('alb', rough=.35, sss=.25, escala=.03, radio=(.4, 1, .2), coat=.3)
    for x, y, r0, e in ((.20, .07, .6, .9), (-.46, -.60, 2.6, .95), (-.03, .66, 1.7, .6)):
        o = sup('al', lambda u, v: (.10 * sin(v * pi) ** .8 * (u - .5) * 2, (v - .5) * .34, .035 * cos((u - .5) * 3) + .03 * sin(v * 5) - .018 * exp(-((u - .5) / .06) ** 2)), 30, 50, al, col=lambda p, u, v: mix(lin('#4F9A2C'), lin('#2F6E1C'), abs(u - .5) * 2 + nz(p, 12)), grosor=.008)
        o.location = (x, y, .10 + alt(x, y)); o.rotation_euler = (.05, .1, r0); o.scale = (e, e, e)
    render(OUT + 'pizza.png', rot=(.62, .0, -.42), elev=30, px=PX, muestras=MU)

def taco():
    tor = mat('tor', rough=.55, sss=.25, escala=.05, radio=(1, .6, .2), bump=.2, bs=18, bump2=.18, bs2=90)
    # tortilla doblada: arco en U
    def ft(u, v):
        a = (u - .5) * pi * 1.0; q = v; x = sin(a) * 1.12 ; h = cos(a) * 1.0; return x, h
    def f(u, v):  # u a lo largo, v por el perfil de lado a lado
        s = (v - .5) * 2; X = (u - .5) * 2; alto = 1.02 * sqrt(max(0, 1 - abs(X) ** 2.3)); L = .30 + alto; d = abs(s) * L; rr = .24
        if d < rr * pi / 2: y, z = rr * sin(d / rr), rr * (1 - cos(d / rr))
        else: k = d - rr * pi / 2; y, z = rr + k * .17, rr + k * .985
        p = Vector((X * 1.12, y * (1 if s > 0 else -1), z)); return p + Vector((0, 1, .3)) * .035 * nz(p, 2.2, 3, 3)
    sup('t', f, 220, 220, tor, col=lambda p, u, v: mix(mix(lin('#F8D27A'), lin('#E9AE45'), nz(p, 3) * 1.2 + .5), lin('#A8641F'), ss(.66, .86, nz(p, 6, 3, 8) + .5) * .7), grosor=.035)
    def borde(x): return .30 + 1.02 * sqrt(max(0, 1 - abs(x / 1.12) ** 2.3))
    car = mat('car', rough=.42, coat=.4, coat_r=.2, bump=.8, bs=14, bd=9, bump2=.4, bs2=60)
    def bolita(seed, m, c1, c2, r, asp=.35):
        def g(u, v):
            a, t = u * tau, v * pi; d = Vector((sin(t) * cos(a), sin(t) * sin(a), cos(t))); return d * r * (1 + asp * nz(d, 1.8, 4, seed) * 2)
        return sup('b', g, 40, 26, m, cu=True, col=lambda p, u, v: mix(lin(c1), lin(c2), nz(p, 9, 3, seed) * 1.3 + .5))
    cs = [bolita(i, car, '#8C4A22', '#53260F', .1) for i in range(6)]
    for b in cs: b.location = (0, 0, .7)
    for i in range(210):
        x = R.uniform(-1.0, 1.0); z = R.uniform(.42, max(.45, borde(x) - .28)); copia(cs[i % 6], (x, R.uniform(-.15, .15) * (.5 + z * .5), z), (R.random() * 6, R.random() * 6, R.random() * 6), R.uniform(.8, 1.3))
    lech = mat('lech', rough=.36, sss=.35, escala=.04, radio=(.4, 1, .2), coat=.25)
    for i in range(70):
        x = R.uniform(-.98, .98); L = R.uniform(.3, .5); s0 = R.random() * 9
        o = sup('l', lambda u, v: ((v - .5) * L, (u - .5) * .085 + .03 * sin(v * 7 + s0), .05 * sin(v * 8 + s0) + .02 * sin(u * 5)), 6, 34, lech, col=lambda p, u, v: mix(lin('#CFE58A'), lin('#5FA834'), nz(p, 5, 2, i) + .35 + abs(u - .5)), grosor=.012)
        o.location = (x, R.uniform(-.27, .27), borde(x) - .17 + R.uniform(-.06, .10)); o.rotation_euler = (R.uniform(-.8, .8), R.uniform(-.6, .6), R.random() * 6)
    tom = mat('tom', '#DB2A1B', rough=.15, sss=.35, escala=.06, radio=(1, .15, .1), coat=.7, coat_r=.05); que = mat('que', '#FFC23A', rough=.35, sss=.3, escala=.05, radio=(1, .7, .2)); crema = mat('cre', '#FFFDF7', rough=.22, sss=.4, escala=.06, coat=.4)
    for i in range(24):
        x = -.95 + 1.9 * i / 23 + R.uniform(-.04, .04); caja('to', (.17, .15, .13), tom, .03, (x, R.uniform(-.2, .2), borde(x) - .05 + R.uniform(-.03, .06)), (R.random() * 3, R.random() * 3, R.random() * 3))
    for i in range(60):
        x = R.uniform(-.95, .95); caja('qu', (R.uniform(.2, .34), .032, .032), que, .009, (x, R.uniform(-.24, .24), borde(x) + R.uniform(-.03, .06)), (R.uniform(-.4, .4), R.uniform(-.5, .5), R.random() * 6), seg=2)
    render(OUT + 'taco.png', rot=(.16, 0, .42), elev=20, px=PX, muestras=MU)

def hotdog():
    pan = mat('pan', rough=.38, sss=.25, escala=.06, radio=(1, .5, .25), coat=.2, coat_r=.3, bump=.06, bs=14, bump2=.05, bs2=90)
    g = lambda c, e: abs(c) ** e * (1 if c > 0 else -1)
    def lado(sg):
        def f(u, v):
            a, t = u * tau, v * pi; x = 1.32 * g(cos(t), .62); k = sin(t) ** .42 if 0 < v < 1 else 0
            p = Vector((x, sg * .33 + .31 * k * cos(a), .36 * k * sin(a) - .03)); return p * (1 + .015 * nz(p, 1.8, 3, sg + 2))
        def c(p, u, v):
            mi = ss(.05, -.16, sg * p.y - .2); return mix(mix(lin('#F0C27A'), lin('#C9782C'), ss(-.2, .32, p.z + nz(p, 2.4) * .25)), lin('#FBE6B8'), mi)
        sup('p', f, 120, 160, pan, cu=True, col=c)
    lado(1); lado(-1)
    sup('u', lambda u, v: (1.22 * g(cos(v * pi), .62) , .4 * (sin(v * pi) ** .42 if 0 < v < 1 else 0) * cos(u * tau), -.2 + .18 * (sin(v * pi) ** .42 if 0 < v < 1 else 0) * sin(u * tau)), 80, 90, pan, cu=True, col=lambda p, u, v: lin('#DDA252'))
    sal = mat('sal', rough=.2, sss=.25, escala=.05, radio=(1, .25, .12), coat=.6, coat_r=.08, bump=.05, bs=30)
    tubo('s', [(-1.55, 0, .26), (-.8, 0, .20), (0, 0, .18), (.8, 0, .20), (1.55, 0, .26)], romo(.235, .075), sal, nu=70, nv=260, col=lambda p, u, v: mix(lin('#C5452A'), lin('#96281A'), nz(p, 3.5) * 1.3 + .45 + ss(1.3, 1.56, abs(p.x)) * .5))
    mo = mat('mo', '#FFC21A', rough=.18, sss=.3, escala=.05, radio=(1, .6, .1), coat=.6, coat_r=.06)
    n = 15; C = [(-1.25 + 2.5 * k / (n - 1), .125 * (1 if k % 2 else -1) * (0.4 if k in (0, n - 1) else 1), 0) for k in range(n)]
    def z(x, y): return .20 + .035 * abs(x) ** 2 * .7 + sqrt(max(0, .235 ** 2 - y * y))
    tubo('m', [(x, y, z(x, y) + .018) for x, y, _ in C], romo(.052, .02), mo, nu=24, nv=420)
    render(OUT + 'hotdog.png', rot=(.32, .0, .62), elev=32, px=PX, muestras=MU)

def mete(fn, alto, pos, giro=0):
    """arma otra comida (sin fotografiarla) y la pone, a esa altura, con la base en pos"""
    antes = set(bpy.context.scene.objects); r = globals()['render']; globals()['render'] = lambda *a, **k: None
    try: fn()
    finally: globals()['render'] = r
    obs = [o for o in bpy.context.scene.objects if o not in antes and o.type == 'MESH']; bpy.context.view_layer.update(); dg = bpy.context.evaluated_depsgraph_get()
    P = [o.evaluated_get(dg).matrix_world @ Vector(c) for o in obs for c in o.evaluated_get(dg).bound_box]
    lo = Vector([min(p[i] for p in P) for i in range(3)]); hi = Vector([max(p[i] for p in P) for i in range(3)]); k = alto / (hi.z - lo.z)
    M = Matrix.Translation(Vector(pos)) @ Matrix.Rotation(giro, 4, 'Z') @ Matrix.Scale(k, 4) @ Matrix.Translation(-Vector(((lo.x + hi.x) / 2, (lo.y + hi.y) / 2, lo.z)))
    W = [(o, o.matrix_world.copy()) for o in obs]
    for o, w in W: o.parent = None; o.matrix_world = M @ w

def plastico():
    m = bpy.data.materials.new('plastico'); m.use_nodes = True; nt = m.node_tree; b = nt.nodes['Principled BSDF']; out = nt.nodes['Material Output']
    b.inputs['Base Color'].default_value = (*lin('#D3DAE6'), 1); b.inputs['Roughness'].default_value = .12; b.inputs['Coat Weight'].default_value = .6; b.inputs['Coat Roughness'].default_value = .04
    tc = nt.nodes.new('ShaderNodeTexCoord'); n = nt.nodes.new('ShaderNodeTexNoise'); n.inputs['Scale'].default_value = 3.2; n.inputs['Detail'].default_value = 3
    bu = nt.nodes.new('ShaderNodeBump'); bu.inputs['Strength'].default_value = .55; bu.inputs['Distance'].default_value = .09
    lw = nt.nodes.new('ShaderNodeLayerWeight'); lw.inputs['Blend'].default_value = .32; mr = nt.nodes.new('ShaderNodeMapRange'); mr.inputs['To Min'].default_value = .10; mr.inputs['To Max'].default_value = .80
    t = nt.nodes.new('ShaderNodeBsdfTransparent'); mx = nt.nodes.new('ShaderNodeMixShader'); L = nt.links.new
    L(tc.outputs['Object'], n.inputs['Vector']); L(n.outputs[0], bu.inputs['Height']); L(bu.outputs['Normal'], b.inputs['Normal']); L(bu.outputs['Normal'], lw.inputs['Normal'])
    L(lw.outputs['Facing'], mr.inputs['Value']); L(mr.outputs['Result'], mx.inputs[0]); L(t.outputs[0], mx.inputs[1]); L(b.outputs[0], mx.inputs[2]); L(mx.outputs[0], out.inputs['Surface'])
    return m

def pedido():
    """bolsa transparente de restaurante, anudada, con la caja de comida, papas y cafe"""
    ca = mat('ca', '#C99257', rough=.72, bump=.05, bs=60, bump2=.04, bs2=260); mo = mat('mo', '#5433EB', rough=.35, coat=.3, coat_r=.2)
    def bloque(nom, a, b, z0, z1, m, bis):
        V = [(sx * q[0] / 2, sy * q[1] / 2, z) for q, z in ((a, z0), (b, z1)) for sx, sy in ((-1, -1), (1, -1), (1, 1), (-1, 1))]
        o = malla(nom, V, [(3, 2, 1, 0), (4, 5, 6, 7), (0, 1, 5, 4), (1, 2, 6, 5), (2, 3, 7, 6), (3, 0, 4, 7)], m, suave=False); d = o.modifiers.new('b', 'BEVEL'); d.width = bis; d.segments = 4; return o
    bloque('base', (1.72, 1.12), (1.96, 1.32), 0, .50, ca, .05); bloque('tapa', (2.02, 1.38), (1.84, 1.20), .515, .76, ca, .05)
    bloque('cinta', (.34, 1.395), (.34, 1.215), .513, .772, mo, .01); bloque('cinta2', (.34, 1.135), (.34, 1.335), .0, .512, mo, .01)
    mete(papas, 1.02, (-.42, .02, .77), .1); mete(cafe, .98, (.50, .05, .77), 0)
    # las papas mas claras: a traves del plastico se veian oscuras
    for o in bpy.context.scene.objects:
        at = o.type == 'MESH' and o.data.color_attributes.get('Col')
        if at and o.data.materials[0].name.startswith('pp') and not o.data.get('claro'):
            o.data['claro'] = 1
            for d in at.data: d.color = (*mix(tuple(d.color)[:3], lin('#FFE48C'), .72), 1)
    pl = plastico(); g = lambda x, e: math.copysign(abs(x) ** e, x)
    # bolsa tipo camiseta: cuerpo abierto arriba y dos asas anchas
    A = [(-.05, .02, .02), (-.06, .80, .50), (-.02, 1.08, .74), (.30, 1.13, .79), (.90, 1.13, .79), (1.40, 1.12, .74), (1.80, 1.10, .62), (2.08, 1.09, .50)]
    def f(u, v):
        q = spline(A, v); a = u * tau; k = ss(.9, 2.0, q[0]); w = 1 + k * (.022 * sin(a * 9 + 1.3 * sin(a * 2)) + .014 * sin(a * 17 + 2)) + .010 * sin(a * 5 + q[0] * 4)
        x, y = q[1] * g(cos(a), .5) * w, q[2] * g(sin(a), .55) * w; z = q[0]
        z -= ss(1.0, 2.08, z) * .42 * (1 - ss(.10, .78, abs(x)))          # el escote entre las asas
        d = .03 * nz((x, y, z), 1.7, 3, 5) * ss(.1, .6, z); return Vector((x * (1 + d), y * (1 + d), z))
    sup('bolsa', f, 320, 240, pl, cu=True)
    def asa(sg):
        C = [(sg * .80, -.50, 2.02), (sg * .80, -.42, 2.36), (sg * .76, -.24, 2.72), (sg * .73, 0, 2.90), (sg * .76, .24, 2.72), (sg * .80, .42, 2.36), (sg * .80, .50, 2.02)]
        def h(u, v):
            c = spline(C, v); m = sin(v * pi); an = .31 - .15 * m ** .8; t = u * 2 - 1
            return Vector((c[0] + t * an, c[1] + .035 * sin(t * 7 + v * 5) * (.4 + m) , c[2] - .05 * t * t * m + .012 * sin(t * 16 + v * 9)))
        sup('asa', h, 60, 140, pl)
    asa(-1); asa(1)
    render(OUT + 'pedido.png', rot=(0, 0, .34), elev=15, px=PX, muestras=MU)

def placa(nombre, w, h, t, r, m, pos=(0, 0, 0), rot=(0, 0, 0), bis=.02):
    """rectangulo de esquinas redondas parado (ancho x, alto z, grueso y)"""
    P = [(sx * (w / 2 - r) + r * cos(a0 + k * pi / 28), sz * (h / 2 - r) + r * sin(a0 + k * pi / 28)) for sx, sz, a0 in ((1, 1, 0), (-1, 1, pi / 2), (-1, -1, pi), (1, -1, 1.5 * pi)) for k in range(15)]
    n = len(P); V = [(x, -t / 2, z) for x, z in P] + [(x, t / 2, z) for x, z in P]
    F = [tuple(range(n)), tuple(range(2 * n - 1, n - 1, -1))] + [(k, n + k, n + (k + 1) % n, (k + 1) % n) for k in range(n)]
    o = malla(nombre, V, F, m, suave=False); b = o.modifiers.new('b', 'BEVEL'); b.width = min(bis, t * .45); b.segments = 5; b.limit_method = 'ANGLE'; b.angle_limit = .7; b.harden_normals = False
    o.location = pos; o.rotation_euler = rot; return o

def chispa(pos, r, m):
    """estrellita de 4 puntas (la de la IA), gordita"""
    def f(u, v):
        a, b = u * tau, (v - .5) * pi; R = r * (abs(cos(a)) ** .62 + abs(sin(a)) ** .62) ** (-1 / .62) * 1.0
        k = cos(b) ** .9 if 0 < v < 1 else 0; return Vector((R * cos(a) * k, .30 * r * sin(b) * (1 - .0 * k), R * sin(a) * k)) + Vector(pos)
    sup('chispa', f, 240, 60, m, cu=True)

def contorno(C, t, r, m, m2=None, n=220, SG=-1):
    """pieza plana con el contorno C (puntos x, z), grueso t y orilla redonda r; m2 = material del canto"""
    B = [spline([(x, z, 0) for x, z in C + [C[0]]], k / n) for k in range(n)]; V = []; F = []; N = []
    perf = [(-t / 2, r)] + [(-t / 2 + r * (1 - cos(a)), r * (1 - sin(a))) for a in [k * pi / 16 for k in range(1, 9)]] + [(t / 2 - r * (1 - cos(a)), r * (1 - sin(a))) for a in [k * pi / 16 for k in range(8, 0, -1)]] + [(t / 2, r)]
    for k in range(n):
        d = (B[(k + 1) % n] - B[k - 1]).normalized(); N.append(Vector((d.y, -d.x, 0)))
    for y, q in perf: V += [(B[k].x + N[k].x * q * SG, y, B[k].y + N[k].y * q * SG) for k in range(n)]
    for j in range(len(perf) - 1): F += [(j * n + k, j * n + (k + 1) % n, (j + 1) * n + (k + 1) % n, (j + 1) * n + k) for k in range(n)]
    F += [tuple(range(n - 1, -1, -1)), tuple((len(perf) - 1) * n + k for k in range(n))]
    o = malla('p', V, F, m)
    if m2: o.data.materials.append(m2)
    for f in o.data.polygons:
        if len(f.vertices) > 4: f.use_smooth = False
        elif m2 and abs(f.normal.y) < .75: f.material_index = 1
    return o

def clientes():
    """dos personas de cristal, naranja y azul (seccion Clientes sin nadie)"""
    P = [(-.98, -1.12), (-1.02, -.86), (-.90, -.52), (-.55, -.30), (-.30, -.14), (-.27, .06), (-.46, .30), (-.54, .66), (-.44, 1.04), (-.18, 1.26), (0, 1.29)]
    C = P + [(-x, z) for x, z in reversed(P[:-1])] + [(.86, -1.24), (0, -1.25), (-.86, -1.24)]
    for c, k, pos, giro, esc in (('#FF9A3D', .66, (.62, .75, .26), (.03, .10, -.30), 1.0), ('#3E8BFF', .60, (-.52, -.60, -.22), (.02, -.10, -.36), 1.08)):
        o = contorno(C, .34, .14, cristal(c, k, .96)); o.location = pos; o.rotation_euler = giro; o.scale = (esc,) * 3
    render(OUT + 'clientes.png', rot=(0, 0, 0), elev=6, px=PX, muestras=MU, relleno=26, expo=.12)

def cristal(c, centro=.34, orilla=.92, rough=.10):
    """vidrio de color: se ve a traves de el y las orillas quedan marcadas"""
    m = bpy.data.materials.new('cristal'); m.use_nodes = True; nt = m.node_tree; b = nt.nodes['Principled BSDF']; out = nt.nodes['Material Output']; L = nt.links.new
    b.inputs['Base Color'].default_value = (*lin(c), 1); b.inputs['Roughness'].default_value = rough; b.inputs['Coat Weight'].default_value = 1; b.inputs['Coat Roughness'].default_value = .03
    g = nt.nodes.new('ShaderNodeNewGeometry'); sp = nt.nodes.new('ShaderNodeSeparateXYZ'); tc = nt.nodes.new('ShaderNodeTexCoord'); ab = nt.nodes.new('ShaderNodeMath'); ab.operation = 'ABSOLUTE'
    L(tc.outputs['Normal'], sp.inputs[0]); L(sp.outputs[1], ab.inputs[0])      # la cara de enfrente (normal en y) es lo transparente; el canto no
    mr = nt.nodes.new('ShaderNodeMapRange'); mr.inputs['From Min'].default_value = .55; mr.inputs['From Max'].default_value = .99; mr.inputs['To Min'].default_value = orilla; mr.inputs['To Max'].default_value = centro
    t = nt.nodes.new('ShaderNodeBsdfTransparent'); mx = nt.nodes.new('ShaderNodeMixShader')
    L(ab.outputs[0], mr.inputs['Value']); L(mr.outputs['Result'], mx.inputs[0]); L(t.outputs[0], mx.inputs[1]); L(b.outputs[0], mx.inputs[2]); L(mx.outputs[0], out.inputs['Surface'])
    return m
def grupo(ant, pos, rot, esc=1):
    bpy.context.view_layer.update(); M = Matrix.Translation(pos) @ Euler(rot).to_matrix().to_4x4() @ Matrix.Scale(esc, 4)
    for o in set(bpy.context.scene.objects) - ant: o.matrix_world = M @ o.matrix_world
def tarjeta_v(c, pos, rot, esc=1, centro=.55, raya=None):
    """tarjeta de cristal; raya = banda magnetica"""
    ant = set(bpy.context.scene.objects); placa('t', 2.05, 1.38, .13, .13, cristal(c, centro), bis=.05)
    if raya: placa('r', 2.04, .26, .02, .01, mat('ry', raya, rough=.25, coat=.6), (0, -.066, .33), bis=.004)
    else:
        w = mat('w', '#FFFFFF', rough=.2, coat=1, coat_r=.04); placa('c', .22, .17, .04, .05, w, (-.76, -.075, .42), bis=.012); placa('c', .36, .13, .04, .06, w, (.70, -.075, -.47), bis=.012)
    grupo(ant, pos, rot, esc)

def cobros():
    """Finanzas sin activar: cuenta y dos tarjetas de cristal (nada de marcas)"""
    w = mat('w', '#FFFFFF', rough=.22, coat=1, coat_r=.04); gr = mat('gr', '#DCDDE4', rough=.22, coat=1, coat_r=.04); q = mat('q', '#4FA3A5', rough=.18, coat=1, coat_r=.04)
    ant = set(bpy.context.scene.objects); placa('h', 2.0, 2.95, .16, .14, cristal('#F6F7FC', .30), bis=.06); placa('p', 1.52, 1.50, .05, .09, cristal('#C9CCD8', .50), (0, -.10, .52), bis=.015)
    for k in range(3): z = .98 - k * .46; placa('q', .31, .31, .07, .06, q, (-.48, -.15, z), bis=.02); placa('l', .66, .13, .05, .06, w, (.22, -.14, z), bis=.02)
    placa('l', 1.30, .12, .05, .055, gr, (.08, -.10, -.62), bis=.02); placa('l', .68, .12, .05, .055, gr, (.39, -.10, -.92), bis=.02); grupo(ant, (-1.28, .1, -.38), (.05, -.10, .42))
    tarjeta_v('#101114', (.86, .25, .34), (.04, .04, .30), 1.08, .96, '#5C5D66'); tarjeta_v('#7DB4FF', (1.58, -.75, -.62), (.04, .05, .30), 1.1, .62)
    render(OUT + 'cobros.png', rot=(0, 0, 0), elev=6, px=PX, muestras=MU, relleno=30, expo=.22)

def cobros_ok():
    """Finanzas ya activa: las dos tarjetas y una flecha que sube"""
    tarjeta_v('#101114', (-.35, .45, .42), (.04, .03, .28), 1.05, .96, '#5C5D66'); tarjeta_v('#7DB4FF', (.52, -.55, -.42), (.04, .04, .28), 1.05, .62)
    v = mat('fl', '#12A06B', rough=.16, sss=.1, radio=(.2, 1, .5), coat=1, coat_r=.03); ant = set(bpy.context.scene.objects)
    C = [(-1.75, -.62), (-.72, .38), (-.02, -.22), (1.28, 1.02)]; g = .15; I = []; D = []
    for k, (x, z) in enumerate(C):
        d = [Vector((C[j + 1][0] - C[j][0], C[j + 1][1] - C[j][1], 0)).normalized() for j in (max(0, k - 1), min(len(C) - 2, k))]; N = [Vector((-e.y, e.x, 0)) for e in d]; m = (N[0] + N[1]).normalized(); e = g / m.dot(N[0]); I.append((x + m.x * e, z + m.y * e)); D.append((x - m.x * e, z - m.y * e))
    dr = Vector((C[3][0] - C[2][0], C[3][1] - C[2][1], 0)).normalized(); nr = Vector((-dr.y, dr.x, 0)); p = Vector((C[3][0], C[3][1], 0)); a1 = p + nr * .42; a2 = p - nr * .42; pt = p + dr * .62
    P = [*D, (a2.x, a2.y), (pt.x, pt.y), (a1.x, a1.y), *reversed(I)]; n = len(P); V = [(x, -.09, z) for x, z in P] + [(x, .09, z) for x, z in P]
    o = malla('f', V, [tuple(range(n)), tuple(range(2 * n - 1, n - 1, -1))] + [(k, n + k, n + (k + 1) % n, (k + 1) % n) for k in range(n)], v, suave=False); b = o.modifiers.new('b', 'BEVEL'); b.width = .055; b.segments = 6; b.limit_method = 'ANGLE'; b.angle_limit = .5
    grupo(ant, (-.05, -.05, .10), (.04, .0, .28))
    render(OUT + 'cobros_ok.png', rot=(0, 0, 0), elev=6, px=PX, muestras=MU, relleno=30, expo=.22)

def silueta(nombre, P, t, m, pos=(0, 0, 0), bis=.05):
    """figura plana con grosor, de los puntos (x, z) de su orilla"""
    n = len(P); V = [(x, -t / 2, z) for x, z in P] + [(x, t / 2, z) for x, z in P]
    o = malla(nombre, V, [tuple(range(n)), tuple(range(2 * n - 1, n - 1, -1))] + [(k, n + k, n + (k + 1) % n, (k + 1) % n) for k in range(n)], m, suave=False)
    b = o.modifiers.new('b', 'BEVEL'); b.width = bis; b.segments = 6; b.limit_method = 'ANGLE'; b.angle_limit = .5; o.location = pos; return o
def solido(n, c): return mat(n, c, rough=.18, coat=1, coat_r=.04)

def metal(n, c, rough=.16):
    m = mat(n, c, rough=rough, coat=1, coat_r=.04)
    for x in m.node_tree.nodes:
        if x.type == 'BSDF_PRINCIPLED': x.inputs['Metallic'].default_value = .92
    return m

def v_productos():
    """cristal: hamburguesa y vaso delante de un menu (paso 1 y Productos sin nada)"""
    w = solido('w', '#FFFFFF'); gr = solido('gr', '#DCDDE4')
    ant = set(bpy.context.scene.objects); placa('h', 2.1, 2.9, .16, .16, cristal('#F6F7FC', .30), bis=.06)
    for k in range(4): z = 1.02 - k * .40; placa('q', .27, .27, .07, .07, solido('q', ['#F5A524', '#3DBE6C', '#FF6B5E', '#4C8DFF'][k]), (-.66, -.12, z), bis=.02); placa('l', .92, .11, .05, .05, gr, (.16, -.11, z), bis=.02)
    grupo(ant, (-.52, .55, .55), (.03, -.10, .16))
    ant = set(bpy.context.scene.objects); e = 40
    silueta('pan', [(1.12 * cos(pi * k / e), .80 * abs(sin(pi * k / e)) ** .72) for k in range(e + 1)], .50, cristal('#FFB24A', .49), (0, 0, .42), .12)
    for x, z in ((-.52, .82), (-.16, 1.0), (.24, .98), (.58, .78), (.03, .74)): placa('aj', .15, .085, .05, .042, w, (x, -.27, z), bis=.02)
    placa('le', 2.40, .20, .54, .10, cristal('#4CCB6A', .53), (0, 0, .27), bis=.05); placa('qu', 2.18, .13, .52, .06, cristal('#FFD43B', .59), (0, 0, .09), bis=.04)
    placa('ca', 2.28, .34, .52, .16, cristal('#8A4A2B', .67), (0, 0, -.16), bis=.07); placa('pb', 2.20, .44, .50, .18, cristal('#FFB24A', .49), (0, 0, -.58), bis=.09); grupo(ant, (-.10, -.55, -.62), (.05, .03, .20))
    ant = set(bpy.context.scene.objects); silueta('va', [(-.40, -.86), (.40, -.86), (.55, .62), (-.55, .62)], .52, cristal('#5AA2FF', .37), bis=.11); placa('ta', 1.28, .19, .60, .09, cristal('#F6F7FC', .55), (0, 0, .73), bis=.05)
    placa('et', .52, .50, .05, .25, w, (0, -.28, -.12), bis=.02); o = placa('po', .12, .95, .12, .055, solido('po', '#FF5A4E'), (.14, 0, 1.22), bis=.03); o.rotation_euler = (0, .16, 0); grupo(ant, (1.55, -.15, -.28), (.04, .05, .22))
    render(OUT + 'v_productos.png', rot=(0, 0, 0), elev=7, px=PX, muestras=MU, relleno=30, expo=.22)

def v_tienda():
    """cristal: puesto con toldo (Informacion de tu tienda)"""
    w = solido('w', '#FFFFFF'); ant = set(bpy.context.scene.objects)
    placa('mu', 2.5, 1.75, .42, .16, cristal('#F1F2FA', .38), (0, 0, -.42), bis=.07); placa('ve', 1.18, .74, .10, .10, cristal('#BFE3FF', .55), (-.42, -.26, -.38), bis=.03); placa('pu', .62, 1.18, .12, .08, cristal('#9A5B2E', .80), (.72, -.26, -.66), bis=.04); placa('vi', .36, .34, .06, .05, cristal('#BFE3FF', .80), (.72, -.33, -.38), bis=.02); placa('t', .36, .42, .05, .05, cristal('#7C4520', .85), (.72, -.33, -.88), bis=.02); placa('pe', .09, .09, .07, .045, metal('or', '#E8B64A'), (.50, -.36, -.66), bis=.02)
    placa('re', 1.30, .10, .16, .05, w, (-.42, -.30, -.82), bis=.03); n = 6; W = 2.94; a = W / n
    for k in range(n):
        P = [(-a / 2, .62), (a / 2, .62), (a / 2, -.12)] + [(a / 2 * cos(pi * j / 14), -.12 - a / 2 * sin(pi * j / 14)) for j in range(1, 14)] + [(-a / 2, -.12)]
        silueta('to', P, .30, cristal('#FF6B5E', .61) if k % 2 == 0 else cristal('#FFFFFF', .62), (-W / 2 + a * (k + .5), -.36, .62), .05)
    placa('te', 3.02, .20, .40, .09, cristal('#FF6B5E', .67), (0, -.30, 1.27), bis=.06); placa('pi', 2.9, .16, .62, .07, cristal('#DCDDE8', .55), (0, -.06, -1.36), bis=.05)
    grupo(ant, (0, 0, 0), (.03, .02, .30)); render(OUT + 'v_tienda.png', rot=(0, 0, 0), elev=8, px=PX, muestras=MU, relleno=30, expo=.22)

def v_disena():
    """cristal: menu con sus bloques, otro detras y un lapiz (Disena tu tienda)"""
    w = solido('w', '#FFFFFF'); gr = solido('gr', '#DCDDE4'); ant = set(bpy.context.scene.objects)
    placa('a', 1.7, 2.7, .16, .18, cristal('#FFB24A', .45), bis=.06); placa('l', .9, .12, .05, .055, w, (.18, -.11, .95), bis=.02); placa('l', .9, .12, .05, .055, w, (.18, -.11, .55), bis=.02); grupo(ant, (.78, .55, .22), (.03, .20, .12))
    ant = set(bpy.context.scene.objects); placa('b', 1.95, 3.0, .18, .20, cristal('#F6F7FC', .32), bis=.07); placa('im', 1.55, .92, .08, .13, cristal('#5433EB', .59), (0, -.12, .82), bis=.03)
    for x, c in ((-.42, '#3DBE6C'), (.42, '#FF6B5E')): placa('c', .70, .62, .08, .12, cristal(c, .54), (x, -.12, -.10), bis=.03); placa('l', .52, .09, .05, .04, gr, (x - .06, -.12, -.56), bis=.015)
    placa('bo', 1.50, .27, .08, .13, solido('ne', '#16161A'), (0, -.13, -1.02), bis=.03); grupo(ant, (-.42, -.10, 0), (.04, -.08, .22))
    ant = set(bpy.context.scene.objects); placa('cu', .34, 1.55, .32, .07, cristal('#5AA2FF', .49), (0, 0, .15), bis=.05); placa('go', .36, .24, .34, .09, solido('go', '#FF8FA3'), (0, 0, 1.06), bis=.05); placa('an', .37, .11, .35, .03, solido('an', '#DCDDE4'), (0, 0, .92), bis=.02)
    silueta('pu', [(-.17, .0), (.17, .0), (.05, -.36), (-.05, -.36)], .30, solido('ma', '#FFD9A8'), (0, 0, -.63), .03); silueta('mi', [(-.06, .0), (.06, .0), (.012, -.14), (-.012, -.14)], .10, solido('mi', '#16161A'), (0, 0, -.97), .01); grupo(ant, (1.02, -.75, -.42), (.06, .52, .20))
    render(OUT + 'v_disena.png', rot=(0, 0, 0), elev=7, px=PX, muestras=MU, relleno=30, expo=.22)

def v_dominio():
    """cristal: ventana de internet con dos eslabones (Agrega un dominio)"""
    w = solido('w', '#FFFFFF'); gr = solido('gr', '#DCDDE4'); ant = set(bpy.context.scene.objects)
    placa('v', 3.1, 2.25, .18, .20, cristal('#F6F7FC', .32), bis=.07); placa('ba', 2.80, .44, .08, .14, cristal('#C9CCD8', .52), (0, -.12, .75), bis=.02)
    for k, c in enumerate(('#FF6B5E', '#FFC93C', '#3DBE6C')): placa('p', .17, .17, .07, .083, solido('p', c), (-1.16 + k * .25, -.18, .75), bis=.02)
    placa('d', 1.62, .22, .06, .10, w, (.44, -.18, .75), bis=.02); placa('l', 1.05, .13, .05, .06, gr, (-.76, -.12, .18), bis=.02); placa('l', .74, .13, .05, .06, gr, (-.92, -.12, -.14), bis=.02); grupo(ant, (-.18, .25, .22), (.04, -.06, .20))
    def eslabon(c, pos, giro):
        L = .46; r = .37; P = [(L + r * sin(a), 0, r * cos(a)) for a in [pi * k / 20 for k in range(21)]] + [(-L - r * sin(a), 0, -r * cos(a)) for a in [pi * k / 20 for k in range(21)]]; n = len(P); q = .145
        def f(u, v):
            k = u * n; i = int(k) % n; t = k - int(k); A = Vector(P[i]); B = Vector(P[(i + 1) % n]); p = A.lerp(B, t); d = (Vector(P[(i + 2) % n]).lerp(B, 1 - t) - A.lerp(Vector(P[i - 1]), 1 - t)); d.normalize(); no = d.cross(Vector((0, 1, 0))); return p + no * q * cos(v * tau) + Vector((0, q * sin(v * tau), 0))
        a = set(bpy.context.scene.objects); sup('es', f, 260, 40, metal('es', c), cu=True, cv=True); grupo(a, pos, (.0, giro, .10))
    eslabon('#C3C8D0', (.42, -.78, -.92), -.62); eslabon('#D9DDE3', (1.18, -.62, -.40), -.62)
    render(OUT + 'v_dominio.png', rot=(0, 0, 0), elev=7, px=PX, muestras=MU, relleno=30, expo=.22)

def guardado():
    """cristal: tres menus en abanico, el de enfrente con su pizza (Guardado sin nada)"""
    w = solido('w', '#FFFFFF'); gr = solido('gr', '#DCDDE4')
    def hoja(c, centro, pos, giro, dentro):
        ant = set(bpy.context.scene.objects); placa('h', 1.95, 2.85, .16, .20, cristal(c, centro), bis=.06); dentro(); grupo(ant, pos, giro)
    def renglones():
        for k in range(3): z = .92 - k * .62; placa('q', .40, .40, .07, .10, w, (-.55, -.11, z), bis=.02); placa('l', .78, .12, .05, .055, w, (.20, -.11, z + .09), bis=.02); placa('l', .50, .10, .05, .045, w, (.06, -.11, z - .12), bis=.02)
    hoja('#4CCB6A', .55, (-.86, .75, .04), (.02, -.26, .12), renglones); hoja('#FFC93C', .60, (.86, .42, .04), (.02, .26, .12), renglones)
    def frente():
        a0, a1 = -pi / 2 - .47, -pi / 2 + .47; f = lambda r, a: (r * cos(a), -r * sin(a)); arco = [a0 + (a1 - a0) * k / 16 for k in range(17)]; c = (0, -.42)
        ant = set(bpy.context.scene.objects)
        silueta('q', [(0, c[1])] + [(f(1.30, a)[0], c[1] + f(1.30, a)[1]) for a in reversed(arco)], .20, cristal('#FFC93C', .86), (0, 0, 0), .05)
        silueta('co', [(f(1.24, a)[0], c[1] + f(1.24, a)[1]) for a in arco] + [(f(1.54, a)[0], c[1] + f(1.54, a)[1]) for a in reversed(arco)], .30, cristal('#D98A3D', .86), (0, 0, 0), .09)
        for x, z, q in ((-.24, .58, .30), (.24, .52, .28), (-.01, .14, .26)): placa('pe', q, q, .08, q / 2 - .004, solido('pe', '#E0402F'), (x, -.13, z), bis=.03)
        for x, z in ((.02, .76), (.17, .26), (-.17, .30)): placa('al', .15, .07, .05, .03, solido('al', '#2FA05A'), (x, -.13, z), (0, .5, 0), bis=.015)
        grupo(ant, (0, -.24, .08), (0, .10, 0), .98)
        placa('l', 1.02, .13, .05, .06, gr, (-.22, -.11, -.68), bis=.02); placa('l', .70, .11, .05, .05, gr, (-.38, -.11, -.94), bis=.02)
    hoja('#F6F7FC', .40, (0, -.25, -.12), (.03, 0, .16), frente)
    render(OUT + 'guardado.png', rot=(0, 0, 0), elev=7, px=PX, muestras=MU, relleno=30, expo=.22)

def v_escanear():
    """cristal: celular leyendo un menu de papel (Escanear con IA)"""
    w = solido('w', '#FFFFFF'); gr = solido('gr', '#DCDDE4'); ne = solido('ne', '#17171B')
    ant = set(bpy.context.scene.objects); placa('h', 2.30, 3.05, .16, .20, cristal('#FFC27A', .62), bis=.06)
    placa('t', 1.10, .17, .06, .08, w, (0, -.11, 1.18), bis=.02)
    for k in range(4): z = .72 - k * .56; placa('l', .92, .12, .05, .055, w, (-.46, -.11, z), bis=.02); placa('l', .60, .10, .05, .045, w, (-.62, -.11, z - .19), bis=.02); placa('p', .40, .15, .05, .07, w, (.76, -.11, z), bis=.02)
    grupo(ant, (-.74, .62, .20), (.03, -.20, .16))
    ant = set(bpy.context.scene.objects); placa('m', 1.72, 3.20, .22, .30, ne, bis=.07); placa('s', 1.54, 3.02, .06, .22, cristal('#EEF4FF', .93), (0, -.10, 0), bis=.02); placa('i', .42, .11, .05, .054, ne, (0, -.14, 1.33), bis=.015)
    for k, c in enumerate(('#FF6B5E', '#FFC93C', '#3DBE6C')):
        z = .72 - k * .68; placa('f', .46, .46, .10, .12, cristal(c, .78), (-.42, -.18, z), bis=.03); placa('l', .62, .11, .05, .05, solido('g2', '#B9BCC8'), (.28, -.15, z + .10), bis=.02); placa('l', .42, .10, .05, .045, gr, (.18, -.15, z - .11), bis=.02)
    placa('b', 1.20, .27, .08, .13, ne, (0, -.17, -1.18), bis=.03)
    placa('ra', 2.16, .10, .10, .048, cristal('#21C267', .92), (0, -.34, .02), bis=.03)
    grupo(ant, (.55, -.35, -.10), (.03, .10, .24))
    render(OUT + 'v_escanear.png', rot=(0, 0, 0), elev=7, px=PX, muestras=MU, relleno=30, expo=.22)

def descuentos():
    """cristal: etiqueta roja con % y dos boletos (Descuentos sin nada)"""
    w = solido('w', '#FFFFFF')
    def pto(P, rr, m=9):      # poligono con esquinas redondeadas (P puede traer (x, z, radio))
        R_ = []
        for k in range(len(P)):
            a, b, c = Vector(P[k - 1][:2]), Vector(P[k][:2]), Vector(P[(k + 1) % len(P)][:2]); q = P[k][2] if len(P[k]) > 2 else rr; u = b + (a - b).normalized() * q; v = b + (c - b).normalized() * q
            R_ += [tuple((1 - t) ** 2 * u + 2 * t * (1 - t) * b + t * t * v) for t in [h / (m - 1) for h in range(m)]]; w_ = Vector(P[(k + 1) % len(P)][:2]); R_ += [tuple(v.lerp(w_ + (b - w_).normalized() * q, h / 5)) for h in range(1, 5)]
        return R_
    def boleto(c, pos, giro):
        a, h, q = 1.16, .60, .19; T = [-pi / 2 + pi * i / 10 for i in range(11)]
        C = pto([(-a, h), (a, h)] + [(a - q * cos(t), -q * sin(t), .012) for t in T] + [(a, -h), (-a, -h)] + [(-a + q * cos(t), q * sin(t), .012) for t in T], .13, 5)
        ant = set(bpy.context.scene.objects); contorno(C, .16, .035, cristal(c, .74, .96), n=640)
        for i in range(4): placa('d', .055, .15, .06, .025, w, (.52, -.09, .39 - i * .26), bis=.01)
        placa('l', .80, .13, .05, .06, w, (-.32, -.09, .13), bis=.02); placa('l', .52, .11, .05, .05, w, (-.46, -.09, -.16), bis=.02); grupo(ant, pos, giro)
    boleto('#FFC021', (.92, 1.15, .98), (.05, -.42, .16)); boleto('#2F9BFF', (-.98, .85, -.98), (.02, -.36, -.14))
    ant = set(bpy.context.scene.objects)
    contorno(pto([(-1.02, .98), (-.42, 1.62), (.42, 1.62), (1.02, .98), (1.02, -1.28), (-1.02, -1.28)], .30), .30, .10, cristal('#FF2D3D', .72, .97), n=480)
    bpy.ops.mesh.primitive_torus_add(major_radius=.17, minor_radius=.055, location=(0, -.17, 1.24), rotation=(pi / 2, 0, 0), major_segments=64, minor_segments=20); o = bpy.context.object; o.data.materials.append(solido('mt', '#D9DCE4')); bpy.ops.object.shade_smooth()
    for x, z in ((-.40, .28), (.40, -.66)):
        bpy.ops.mesh.primitive_torus_add(major_radius=.235, minor_radius=.095, location=(x, -.20, z), rotation=(pi / 2, 0, 0), major_segments=72, minor_segments=24); o = bpy.context.object; o.data.materials.append(w); bpy.ops.object.shade_smooth()
    placa('b', .19, 1.36, .16, .09, w, (0, -.20, -.19), (0, .62, 0), bis=.05)
    grupo(ant, (0, -.45, .02), (.03, .13, .26))
    render(OUT + 'descuentos.png', rot=(0, 0, 0), elev=6, px=PX, muestras=MU, relleno=28, expo=.15)

for n in sys.argv[1:]:
    limpia(); R.seed(4); globals()[n]()
