"""Arma menus/formas.js (letras, formas e iconos del creador). OJO: después hay que correr recorta.js (formas de curvas que se salían de su caja) y versiones.py"""
import os,re,json,math,shutil,glob
S='/tmp/claude-0/s/946741863148/scratchpad/';R='/home/user/vendoplus/menus/'
# ---------- letras ----------
G={'Manuscritas':'Pacifico,Lobster,Dancing Script,Great Vibes,Satisfy,Sacramento,Yellowtail,Kaushan Script,Parisienne,Cookie,Caveat,Gochi Hand,Amatic SC',
'Gruesas':'Anton,Bebas Neue,Alfa Slab One,Titan One,Lilita One,Paytone One,Luckiest Guy,Bangers,Fugaz One,Oswald,Archivo Narrow,Unbounded,Sigmar',
'Elegantes':'Playfair Display,Cormorant,Abril Fatface,DM Serif Display,Cinzel,Cinzel Decorative,Italiana,Lora,Josefin Sans',
'Divertidas':'Fredoka,Baloo 2,Righteous,Shrikhand,Chewy,Knewave,Bungee,Monoton,Limelight,Rye,Special Elite',
'Modernas':'Poppins,Montserrat,Instrument Sans,Raleway,Quicksand,Comfortaa,League Spartan,Space Grotesk'}
ya={'Manuscritas':['Grand Hotel','Permanent Marker','Sedgwick Ave Display'],'Gruesas':['Barlow Condensed','Fira Sans Extra Condensed','Rubik Mono One'],'Elegantes':['Bodoni Moda','Young Serif','Besley','Shippori Mincho'],'Modernas':['Figtree','Outfit','Jost','Nunito Sans','Rubik'],'Divertidas':[]}
m=open(R+'m.js').read();viejas={a:(w,f) for a,w,f in re.findall(r"\['([A-Z][A-Za-z ]*)','([0-9 ]*)','(\w+)'",m)}
L=[];kb=0
for g,t in G.items():
    for n in ya[g]: L.append([n,viejas[n][0],viejas[n][1],g])
    for n in t.split(','):
        d=n.lower().replace(' ','-');p=S+'fuentes/'+d+'/package/files/'
        if not os.path.isdir(p): print('falta',n);continue
        v=glob.glob(p+'*-latin-wght-normal.woff2');a=v or glob.glob(p+'*-latin-400-normal.woff2')
        if not a: print('sin',n);continue
        w='400'
        if v:
            css=''.join(open(x).read() for x in glob.glob(S+'fuentes/'+d+'/package/index.css'));w=re.search(r'font-weight:\s*([\d ]+)',css)[1].strip()
        elif n in('Poppins',): a=glob.glob(p+'*-latin-400-normal.woff2')
        f='k-'+d;shutil.copy(a[0],R+'l/'+f+'.woff2');kb+=os.path.getsize(a[0])
        L.append([n,w,f,g])
        if n=='Poppins': shutil.copy(p+'poppins-latin-700-normal.woff2',R+'l/k-poppins-7.woff2')
print(len(L),'letras',kb//1024,'KB nuevos')
# ---------- formas (0..100) ----------
F={}
def P(pts): return 'M'+'L'.join('%g %g'%(round(x,2),round(y,2)) for x,y in pts)+'Z'
def reg(n,rot=-90,r=50,cx=50,cy=50): return [(cx+r*math.cos(math.radians(rot+360*i/n)),cy+r*math.sin(math.radians(rot+360*i/n))) for i in range(n)]
def caja(pts):
    x=[p[0] for p in pts];y=[p[1] for p in pts];a,b,c,d=min(x),min(y),max(x),max(y);return [((p[0]-a)/(c-a)*100,(p[1]-b)/(d-b)*100) for p in pts]
def est(n,k,rot=-90): return caja([(50+(50 if i%2==0 else 50*k)*math.cos(math.radians(rot+180*i/n)),50+(50 if i%2==0 else 50*k)*math.sin(math.radians(rot+180*i/n))) for i in range(n*2)])
def suave(pts,t=.5):
    n=len(pts);o='M%g %g'%(round(pts[0][0],2),round(pts[0][1],2))
    for i in range(n):
        p0,p1,p2,p3=pts[i-1],pts[i],pts[(i+1)%n],pts[(i+2)%n];c1=(p1[0]+(p2[0]-p0[0])*t/3,p1[1]+(p2[1]-p0[1])*t/3);c2=(p2[0]-(p3[0]-p1[0])*t/3,p2[1]-(p3[1]-p1[1])*t/3)
        o+='C%g %g %g %g %g %g'%tuple(round(z,2) for z in (*c1,*c2,*p2))
    return o+'Z'
def f(k,n,d,g,w=100,h=100): F[k]=[w,h,d,g,n]
f('rect','Cuadro','M0 0H100V100H0Z','Básicas')
f('circ','Círculo','M50 0A50 50 0 1 1 50 100A50 50 0 1 1 50 0Z','Básicas')
f('tri','Triángulo','M50 0L100 100H0Z','Básicas');f('tri2','Triángulo esquina','M0 0L100 100H0Z','Básicas')
f('rombo','Rombo','M50 0L100 50L50 100L0 50Z','Básicas')
f('penta','Pentágono',P(caja(reg(5))),'Básicas');f('hexa','Hexágono',P(caja(reg(6,0))),'Básicas');f('octa','Octágono',P(caja(reg(8,22.5))),'Básicas')
f('trap','Trapecio','M18 0H82L100 100H0Z','Básicas');f('para','Inclinado','M22 0H100L78 100H0Z','Básicas')
f('medio','Medio círculo','M0 100A50 100 0 0 1 100 100Z','Básicas');f('cuarto','Cuarto','M0 0A100 100 0 0 1 100 100H0Z','Básicas')
f('arco','Arco','M0 100V50A50 50 0 0 1 100 50V100Z','Básicas');f('pildora','Píldora','M50 0H50A50 50 0 0 1 50 100H50A50 50 0 0 1 50 0Z','Básicas')
f('anillo','Anillo','M50 0A50 50 0 1 1 50 100A50 50 0 1 1 50 0ZM50 14A36 36 0 1 0 50 86A36 36 0 1 0 50 14Z','Básicas');f('cruz','Cruz','M34 0H66V34H100V66H66V100H34V66H0V34H34Z','Básicas')
f('corazon','Corazón','M50 100C10 70 0 48 0 28C0 11 12 0 27 0C37 0 46 6 50 15C54 6 63 0 73 0C88 0 100 11 100 28C100 48 90 70 50 100Z','Básicas')
f('est5','Estrella',P(est(5,.4)),'Estrellas');f('est4','Destello',suave(est(4,.3),.0).replace('C','C') ,'Estrellas');f('est6','Estrella de 6',P(est(6,.58)),'Estrellas');f('est8','Estrella de 8',P(est(8,.7)),'Estrellas')
f('est4','Destello','M50 0C53 34 66 47 100 50C66 53 53 66 50 100C47 66 34 53 0 50C34 47 47 34 50 0Z','Estrellas')
f('sello12','Sello',P(est(12,.84)),'Estrellas');f('sello20','Sello fino',P(est(20,.9)),'Estrellas');f('explota','Explosión',P(est(14,.62)),'Estrellas')
f('flor','Flor',suave(est(8,.72),1),'Estrellas');f('flor5','Margarita',suave(est(5,.6),1),'Estrellas');f('galleta','Galleta',suave(est(12,.86),1),'Estrellas');f('trebol','Trébol',suave(est(4,.56,-45),1),'Estrellas')
import random
def mancha(s,n=9,v=.24):
    r=random.Random(s);return suave(caja([(50+50*(1-r.random()*v)*math.cos(2*math.pi*i/n),50+50*(1-r.random()*v)*math.sin(2*math.pi*i/n)) for i in range(n)]),1)
for i,(s,v) in enumerate([(3,.42),(11,.5),(27,.46),(41,.55),(58,.4)]): f('mancha%d'%(i+1),'Mancha %d'%(i+1),mancha(s,8 if i%2 else 7,v),'Manchas')
def roto(s,ar=1,ab=1,izq=0,der=0,n=22,h=8):
    r=random.Random(s);p=[(0 if not izq else r.random()*3,r.random()*h if ar else 0)]
    for i in range(1,n): p.append((i/n*100,r.random()*h if ar else 0))
    p.append((100,r.random()*h if ar else 0));p.append((100,100-(r.random()*h if ab else 0)))
    for i in range(n-1,0,-1): p.append((i/n*100,100-(r.random()*h if ab else 0)))
    p.append((0,100-(r.random()*h if ab else 0)));return P(p)
f('roto','Papel roto',roto(4),'Papel y cintas');f('roto2','Papel roto abajo',roto(9,0,1),'Papel y cintas');f('roto3','Papel roto arriba',roto(13,1,0),'Papel y cintas')
def brocha(s,n=16):
    r=random.Random(s);a=[(0+r.random()*7,i) for i in (8,30,55,80)];t=[(6+i/n*88,r.random()*10) for i in range(n+1)];b=[(94-i/n*88,100-r.random()*12) for i in range(n+1)];d=[(100-r.random()*8,i) for i in (14,38,62,86)]
    return suave(t+d+b+a[::-1],.7)
f('brocha','Brochazo',brocha(5),'Papel y cintas');f('brocha2','Brochazo 2',brocha(21,9),'Papel y cintas')
f('cinta','Cinta','M0 0L4 12L0 25L4 37L0 50L4 62L0 75L4 88L0 100H100L96 88L100 75L96 62L100 50L96 37L100 25L96 12L100 0Z','Papel y cintas')
f('liston','Listón','M0 0H100L88 50L100 100H0L12 50Z','Papel y cintas');f('liston2','Listón derecha','M0 0H100L86 50L100 100H0Z','Papel y cintas');f('bandera','Banderín','M0 0H100V100L50 78L0 100Z','Papel y cintas')
f('boleto','Boleto','M0 0H100V34A16 16 0 0 0 100 66V100H0V66A16 16 0 0 0 0 34Z','Papel y cintas')
f('etiqueta','Etiqueta','M0 50L20 0H100V100H20Z','Papel y cintas');f('recibo','Recibo','M0 0H100V94L90 100L80 94L70 100L60 94L50 100L40 94L30 100L20 94L10 100L0 94Z','Papel y cintas')
f('esquinas','Esquinas cortadas','M12 0H88L100 12V88L88 100H12L0 88V12Z','Papel y cintas');f('ornato','Placa','M14 0H86A14 14 0 0 0 100 14V86A14 14 0 0 0 86 100H14A14 14 0 0 0 0 86V14A14 14 0 0 0 14 0Z','Papel y cintas')
def onda(n,a,arr=True):
    o='M0 %g'%a;w=100/n
    for i in range(n): o+='C%g %g %g %g %g %g'%(i*w+w*.35,a*2 if i%2 else 0,i*w+w*.65,a*2 if i%2 else 0,(i+1)*w,a)
    return o+'V100H0Z'
f('onda','Ola',onda(2,18),'Bordes');f('onda2','Ola doble',onda(4,12),'Bordes');f('zig','Zigzag','M0 18'+''.join('L%g %g'%(i*100/16,0 if i%2 else 18) for i in range(1,17))+'V100H0Z','Bordes')
f('festón','Festón','M0 0H100V70'+''.join('A5 30 0 0 1 %g 70'%(100-10*(i+1)) for i in range(10))+'Z','Bordes');F['feston']=F.pop('festón')
f('goteo','Goteo','M0 0H100V46C98 60 91 60 90 46C89 38 83 38 82 48V78C81 92 72 92 71 78V52C70 42 64 42 63 50C62 62 54 62 53 50C52 40 45 40 44 52V90C43 103 33 103 32 90V50C31 40 25 40 24 48V62C23 74 14 74 13 62V46C12 38 6 38 5 46C4 54 1 54 0 48Z','Bordes')
f('dia','Diagonal','M0 30L100 0V100H0Z','Bordes');f('curva','Curva','M0 30C30 0 70 0 100 30V100H0Z','Bordes');f('curva2','Curva hacia abajo','M0 0C30 30 70 30 100 0V100H0Z','Bordes')
f('globo','Globo de texto','M12 0H88A12 12 0 0 1 100 12V66A12 12 0 0 1 88 78H46L24 100V78H12A12 12 0 0 1 0 66V12A12 12 0 0 1 12 0Z','Avisos');f('globo2','Globo redondo','M50 0C78 0 100 17 100 39C100 61 78 78 50 78C45 78 40 77.500 36 76.500L14 100L18 69C7 62 0 51 0 39C0 17 22 0 50 0Z','Avisos')
f('pensa','Nube',suave(est(9,.8),1),'Avisos');f('flecha','Flecha','M0 30H62V0L100 50L62 100V70H0Z','Avisos');f('flecha2','Flecha doble','M0 50L25 0V30H75V0L100 50L75 100V70H25V100Z','Avisos');f('chev','Punta','M0 0H62L100 50L62 100H0L38 50Z','Avisos')
# ---------- iconos de Phosphor (relleno, MIT) ----------
I={'Comida':'pizza:Pizza,hamburger:Hamburguesa,bread:Pan,cookie:Galleta,cake:Pastel,ice-cream:Helado,popsicle:Paleta,popcorn:Palomitas,egg:Huevo,egg-crack:Huevo estrellado,fish:Pescado,fish-simple:Pez,shrimp:Camarón,carrot:Zanahoria,avocado:Aguacate,pepper:Chile,cherries:Cerezas,orange:Naranja,orange-slice:Rodaja,grains:Trigo,bowl-food:Plato hondo,bowl-steam:Sopa,cooking-pot:Olla,fork-knife:Cubiertos,knife:Cuchillo,chef-hat:Gorro de chef,oven:Horno,jar:Frasco,cow:Res,bird:Ave',
'Bebidas':'coffee:Café,coffee-bean:Grano de café,tea-bag:Té,beer-stein:Cerveza,beer-bottle:Botella,wine:Vino,martini:Coctel,champagne:Brindis,brandy:Copa,pint-glass:Vaso',
'Adornos':'star:Estrella,star-four:Destello,sparkle:Brillo,heart:Corazón,fire:Fuego,flame:Flama,crown:Corona,crown-simple:Corona sencilla,lightning:Rayo,confetti:Confeti,gift:Regalo,balloon:Globo,shooting-star:Estrella fugaz,sun:Sol,moon-stars:Luna,cloud:Nube,snowflake:Copo,drop:Gota,leaf:Hoja,plant:Brote,potted-plant:Maceta,flower:Flor,flower-lotus:Loto,flower-tulip:Tulipán,tree-palm:Palmera,butterfly:Mariposa,paw-print:Huella,feather:Pluma,music-notes:Música,pinwheel:Rehilete,sunglasses:Lentes',
'Negocio':'tag:Etiqueta,percent:Descuento,seal-percent:Oferta,seal-check:Garantía,ticket:Boleto,megaphone:Megáfono,storefront:Tienda,shopping-bag:Bolsa,shopping-cart:Carrito,basket:Canasta,money:Billete,credit-card:Tarjeta,coins:Monedas,tip-jar:Propina,motorcycle:Moto,scooter:Scooter,bicycle:Bici,truck:Camión,clock:Reloj,calendar-star:Fecha,map-pin:Ubicación,phone:Teléfono,wifi-high:Wifi,qr-code:Código QR,globe:Mundo,hand-heart:Apoyo,thumbs-up:Me gusta,smiley:Carita,smiley-wink:Guiño,hands-clapping:Aplausos,hand-pointing:Señala,hand-waving:Saludo',
'Flechas':'arrow-right:Derecha,arrow-left:Izquierda,arrow-down:Abajo,arrow-up:Arriba,arrow-fat-right:Flecha gruesa,arrow-fat-down:Flecha gruesa abajo,arrow-bend-down-right:Flecha curva,arrow-bend-right-down:Flecha curva 2,arrow-circle-right:En círculo,arrow-arc-right:Arco,arrow-u-down-left:Vuelta,caret-double-right:Doble',
'Redes':'instagram-logo:Instagram,facebook-logo:Facebook,tiktok-logo:TikTok,whatsapp-logo:WhatsApp,youtube-logo:YouTube,x-logo:X,pinterest-logo:Pinterest,spotify-logo:Spotify'}
n=0
for g,t in I.items():
    for x in t.split(','):
        k,nom=x.split(':');p=S+'npm2/package/assets/fill/'+k+'-fill.svg'
        if not os.path.exists(p): print('no icono',k);continue
        d=''.join(re.findall(r' d="([^"]+)"',open(p).read()));F['p-'+k]=[256,256,d,g,nom];n+=1
print(len(F),'formas',n,'iconos')
js='/* Formas e iconos del creador (se arma con arma_formas.py). Formas: hechas con fórmulas. Iconos: Phosphor relleno (licencia MIT). Letras: Google Fonts (licencia OFL), en menus/l */\n'
js+='const LE='+json.dumps(L,ensure_ascii=False,separators=(',',':'))+';\nconst FO='+json.dumps(F,ensure_ascii=False,separators=(',',':'))+';\n'
open(R+'formas.js','w').write(js);print(len(js)//1024,'KB')
