"""Las 12 fotos (4 x 3) de los dibujitos de los esqueletos: menus/t/esq.webp. Si cambias las fotos, súbele el ?v= en vendo-crea.css (.cz-es .f)."""
import os
from PIL import Image
R=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..','menus')
N="b7 pizm bo1 be1 ta1 hecf pasl su4 crep al4 waf ens".split(); T=300; o=Image.new('RGB',(4*T,3*T))
for k,n in enumerate(N):
    a=Image.open(f'{R}/f/{n}.webp').convert('RGB'); z=min(a.size); a=a.crop(((a.width-z)//2,(a.height-z)//2,(a.width+z)//2,(a.height+z)//2)).resize((T,T),Image.LANCZOS); o.paste(a,(k%4*T,k//4*T))
o.save(f'{R}/t/esq.webp',quality=70,method=6)
