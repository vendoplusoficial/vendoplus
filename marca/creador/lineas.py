"""Mete a menus/formas.js los iconos DE LÍNEA (Phosphor bold, licencia MIT) antes de los rellenos. Uso: python3 marca/creador/lineas.py <carpeta assets de @phosphor-icons/core>
   Córrelo otra vez si se vuelve a armar formas.js con arma_formas.py"""
import re,sys,os,json
A=sys.argv[1];F=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..','menus','formas.js')
I={'handbag':'Bolsa','shopping-cart-simple':'Carrito','basket':'Canasta','paper-plane-tilt':'Enviar','heart':'Corazón','chat-circle':'Comentario','bookmark-simple':'Guardar','house':'Casa','magnifying-glass':'Buscar','user':'Persona','storefront':'Tienda','caret-left':'Regresar','dots-three':'Más','list':'Lista','star':'Estrella','map-pin':'Ubicación','phone':'Teléfono','clock':'Reloj','camera':'Cámara','image':'Foto','motorcycle':'Moto','gift':'Regalo','percent':'Por ciento','sparkle':'Destello','fire':'Fuego','fork-knife':'Cubiertos','hamburger':'Hamburguesa','pizza':'Pizza','coffee':'Café','ice-cream':'Helado','cake':'Pastel','cookie':'Galleta','bread':'Pan','bowl-food':'Plato hondo','fish':'Pescado','pepper':'Chile'}
s=open(F).read();s=re.sub(r'"p-l-[a-z-]+":\[[^\]]*\],','',s);o=''
for k,n in I.items():
    d=''.join(re.findall(r'<path d="([^"]+)"',open(f'{A}/bold/{k}-bold.svg').read()));d=re.sub(r'\d+\.\d{3,}',lambda m:('%.2f'%float(m[0])).rstrip('0').rstrip('.'),d)
    o+=json.dumps('p-l-'+k)+':'+json.dumps([256,256,d,'De línea',n],ensure_ascii=False,separators=(',',':'))+','
i=s.index('"p-');s=s[:i]+o+s[i:];open(F,'w').write(s);print(len(I),'iconos',len(o)//1024,'KB')
