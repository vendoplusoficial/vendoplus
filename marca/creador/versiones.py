"""Pone el ?v= de todo lo de menus/ según su contenido. Córrelo antes de publicar si cambió algo ahí:  python3 marca/creador/versiones.py
   (el ?v= de vendo-duet.js, vendo-duet.css, vendo-crea.js y vendo-crea.css en index.html se sube a mano)"""
import re,glob,hashlib,os
R=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..','')
h=lambda f:hashlib.md5(open(R+f,'rb').read()).hexdigest()[:7]
def cambia(f,*rs):
    s=t=open(R+f).read()
    for a,b in rs: t=re.sub(a,b,t)
    if t!=s: open(R+f,'w').write(t); print('cambió',f)
    return t!=s
V=lambda n:(re.escape(n)+r'\?v=\w+',n+'?v='+h('menus/'+n))
otro=[cambia(os.path.relpath(q,R),V('m.js'),V('base.css')) for q in glob.glob(R+'menus/d*.html')]
cambia('menus/crea.html',*[V(n) for n in ('base.css','crea.css','ic-hu.js','formas.js','m.js','crea-ej.js','crea.js','crea-ig.js','crea-ed.js','crea-p.js')])
cambia('vendo-crea.js',V('crea.html'),V('crea.css'))
d=hashlib.md5(b''.join(open(q,'rb').read() for q in sorted(glob.glob(R+'menus/d*.html')))).hexdigest()[:7]
cambia('vendo-duet.js',(r'(menus/d\$\{d\.m\}\.html)\?v=\w+',r'\1?v='+d))
e=hashlib.md5(b''.join(open(q,'rb').read() for q in sorted(glob.glob(R+'menus/d*.html'))+[R+'menus/crea.html'])).hexdigest()[:7]
cambia('vendo-menu.js',(r"(\+ '\.html)\?v=\w+",r'\1?v='+e))
