/* EL EDITOR del creador, lo de adentro del lienzo: elegir, mover, agrandar, girar y acomodar con guías. Los botones y paneles los pone la app (vendo-crea.js) desde afuera.
   Un toque elige lo de más arriba; otro toque en lo elegido escribe (texto o botón) o agarra lo que está debajo. Se arrastra SOLO lo ya elegido: así deslizar el menú nunca mueve nada sin querer. Tocar AFUERA de lo elegido solo lo suelta (no agarra otra cosa: lo pidió el usuario).
   El marco es como el del video que mandó: delgado y claro (nada de azul), arriba a la izquierda la X que lo quita, arriba a la derecha girar, abajo a la derecha la flecha de dos puntas y un punto en cada lado.
   SEL: { k:'e' capas | 's' sección | 'p' la pantalla, ids } */
(()=>{
const A=Math.PI/180,ov=document.createElement('div');ov.id='ov';ov.hidden=true;document.body.append(ov);
let Z=1,OX=0,OY=0,TAPA=0,MULTI=false,G=null,SE={k:'',ids:[]},guias=[];
/* H = la hoja que se está editando (menú, Buscar o Perfil); en las demás pantallas solo hay capas */
const sc=()=>cap().sc,H=()=>hojaDe(S.v),lugar=()=>{const P=DOC.p,h=H();return h?[...h.s.filter(s=>s&&SEC[s.t]).map(s=>({s,L:s.e||(s.e=[]),el:$(`[data-cs="${s.i}"]`,sc())})),{s:h,L:h.e||(h.e=[]),el:$('.cpt',sc()),fj:1},...(h===P.menu?[]:[{s:P.menu,L:P.menu.e||(P.menu.e=[]),el:$('.cpt',sc()),fj:1}])]:[{s:P[S.v]||(P[S.v]={}),L:(P[S.v].e||(P[S.v].e=[])),el:$('.cpt',sc())||sc()}]};
const busca=id=>{for(const q of lugar()){const j=q.L.findIndex(e=>e.i===id);if(j>=0)return{...q,j,e:q.L[j],n:$(`[data-ce="${id}"]`,cap().el)}}return null};
const caja=q=>q.e.fj?cap().el:q.el;
/* ¿la pieza tiene su propio alto (foto, forma, mapa) o mide lo que trae adentro (texto, buscador, horario)? · ¿de qué lados se estira? */
const suAlto=e=>/[ifb]/.test(e.t)||(e.t==='w'&&!!(WD[e.k]||{}).h),lados=e=>e.t==='w'?/^(logo|red)$/.test(e.k)?'':WD[e.k].h?'xy':'x':/[ifb]/.test(e.t)?'xy':'x';
/* medida de una capa en puntos, con su alto de verdad (el de los textos lo pone la letra) */
const med=q=>{const D0=q.e.t==='w'?{...CAD.w,...WD[q.e.k]}:CAD[q.e.t],n=q.n;return{x:N(q.e.x,D0.x),y:N(q.e.y,D0.y),w:N(q.e.w,D0.w),h:q.e.h&&(q.e.t==='w'?D0.h:/[iflb]/.test(q.e.t))?N(q.e.h):n?n.offsetHeight/K:N(q.e.h,D0.h||40),a:N(q.e.gi,0)}};
const pt=(x,y)=>({x:(x-OX)/Z,y:(y-OY)/Z});
/* dónde está (en la pantalla) el cuadro que contiene a la capa */
const org=q=>{const r=caja(q).getBoundingClientRect();return{x:r.left,y:r.top}};
function escala(){const W=innerWidth,m=CED?Math.max(20,W*.065):0;Z=CED?(W-m*2)/W:1;OX=m;OY=CED?10:0;const a=$('#app');a.style.cssText=CED?`max-width:none;margin:0;right:auto;bottom:auto;width:${W}px;height:${Math.round((innerHeight-OY)/Z)}px;transform-origin:0 0;transform:translate(${OX}px,${OY}px) scale(${Z})`:''}
addEventListener('resize',()=>{if(CED){escala();ancla();marco()}});
/* lo fijo que va abajo: su lugar se pasa a la pantalla en la que se está editando */
const altoP=()=>r1(cap().el.clientHeight/K);
function ancla(){if(!CED||!cap())return;const H=altoP();lugar().forEach(z=>z.L.forEach(e=>{if(!e.fj)return;if(N(e.vh,0)&&N(e.y)+N(e.h,40)/2>e.vh/2)e.y=r1(N(e.y)+H-e.vh);e.vh=H}))}

/* ---------- marco con sus asas ---------- */
const MI={x:'<path d="M208.490,191.510a12,12,0,0,1-17,17L128,145,64.490,208.490a12,12,0,0,1-17-17L111,128,47.510,64.490a12,12,0,0,1,17-17L128,111l63.510-63.520a12,12,0,0,1,17,17L145,128Z"/>',g:'<path d="M244,56v48a12,12,0,0,1-12,12H184a12,12,0,1,1,0-24H201.100l-19-17.380c-.130-.120-.260-.240-.380-.370A76,76,0,1,0,127,204h1a75.530,75.530,0,0,0,52.150-20.720,12,12,0,0,1,16.490,17.450A99.450,99.450,0,0,1,128,228h-1.370A100,100,0,1,1,198.510,57.060L220,76.720V56a12,12,0,0,1,24,0Z"/>',a:'<path d="M220,136v64a12,12,0,0,1-12,12H144a12,12,0,0,1,0-24h35L68,77v35a12,12,0,0,1-24,0V48A12,12,0,0,1,56,36h64a12,12,0,0,1,0,24H85L196,171V136a12,12,0,0,1,24,0Z"/>',lk:'<path d="M208,80H176V56a48,48,0,0,0-96,0V80H48A16,16,0,0,0,32,96V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V96A16,16,0,0,0,208,80ZM96,56a32,32,0,0,1,64,0V80H96Z"/>'},mi=(k,a)=>`<svg viewBox="0 0 256 256" fill="currentColor"${a?` style="rotate:${a}deg"`:''}>${MI[k]}</svg>`;
function cuadro(){const Q=SE.ids.map(busca).filter(q=>q&&q.n);if(!Q.length)return null;const r=q=>{const m=med(q),o=org(q);return{q,m,cx:o.x+(m.x+m.w/2)*K*Z,cy:o.y+(m.y+m.h/2)*K*Z,w:m.w*K*Z,h:m.h*K*Z}},L=Q.map(r);if(L.length===1)return{L,cx:L[0].cx,cy:L[0].cy,w:L[0].w,h:L[0].h,a:L[0].m.a};
 let a=1e9,b=1e9,c=-1e9,d=-1e9;L.forEach(z=>{const t=z.m.a*A,w=Math.abs(z.w*Math.cos(t))+Math.abs(z.h*Math.sin(t)),h=Math.abs(z.w*Math.sin(t))+Math.abs(z.h*Math.cos(t));a=Math.min(a,z.cx-w/2);c=Math.max(c,z.cx+w/2);b=Math.min(b,z.cy-h/2);d=Math.max(d,z.cy+h/2)});return{L,cx:(a+c)/2,cy:(b+d)/2,w:c-a,h:d-b,a:0}}
/* un botón del marco: x,y = qué esquina o lado (-1, 0, 1); se queda siempre a la vista aunque la pieza se salga de la pantalla */
function asa(c,k,x,y,d,h,n){const t=c.a*A,u=x*(c.w/2+d),v=y*(c.h/2+d),X=c.cx+u*Math.cos(t)-v*Math.sin(t),Y=c.cy+u*Math.sin(t)+v*Math.cos(t),B=innerHeight-TAPA;return`<b data-k="a${k}" data-a="${k}" class="${h?'bo':'pu'}" ${n?`role="button" aria-label="${n}"`:''} style="left:${Math.max(17,Math.min(innerWidth-17,X)).toFixed(1)}px;top:${Math.max(17,Math.min(B-17,Y)).toFixed(1)}px">${h}</b>`}
function marco(){if(!CED){ov.hidden=true;return}ov.hidden=false;let h='';
 if(SE.k==='e'){const c=cuadro();if(c){c.w=Math.max(c.w+8,56);c.h=Math.max(c.h+8,c.w<100?52:0);      /* lo muy chico lleva un marco un poco más grande: así sus botones no lo tapan y se puede agarrar */
  const uno=c.L.length===1,e=c.L[0].q.e,lk=c.L.some(z=>z.q.e.lk),la=uno&&!lk?lados(e):'',R=Math.hypot(c.w,c.h)/2,ve=c.cy+R>0&&c.cy-R<innerHeight-TAPA;
  h=(uno?'':c.L.map(z=>`<i class="sy" style="left:${z.cx-z.w/2}px;top:${z.cy-z.h/2}px;width:${z.w}px;height:${z.h}px;rotate:${z.m.a}deg"></i>`).join(''))+`<div data-k="sx" class="sx${lk?' lk':''}" style="left:${c.cx-c.w/2}px;top:${c.cy-c.h/2}px;width:${c.w}px;height:${c.h}px;rotate:${c.a}deg"></div>`+(!ve?'':lk?asa(c,'lk',-1,-1,5,mi('lk'),'Desbloquear'):(/x/.test(la)&&c.h>30?asa(c,'-1,0',-1,0,0,'')+asa(c,'1,0',1,0,0,''):'')+(/y/.test(la)&&c.w>76?asa(c,'0,-1',0,-1,0,'')+asa(c,'0,1',0,1,0,''):'')+asa(c,'g',1,-1,5,mi('g'),'Girar')+asa(c,uno&&e.t==='l'?'1,0':'1,1',1,1,5,mi('a',c.a),'Cambiar tamaño')+asa(c,'x',-1,-1,5,mi('x'),'Eliminar'))}}
 else if(SE.k==='s'||SE.k==='p'){const e=SE.k==='s'?$(`[data-cs="${SE.ids[0]}"]`,sc()):$('#app');if(e){const r=e.getBoundingClientRect(),s=SE.k==='s'&&secDe(SE.ids[0]),c={cx:r.left+r.width/2,cy:r.top+r.height/2,w:r.width,h:r.height,a:0,L:[]},ve=r.bottom>OY&&r.top<innerHeight-TAPA;h=`<i class="ss" data-k="ss" style="left:${r.left}px;top:${r.top}px;width:${r.width}px;height:${r.height}px"></i>${s&&ve?(s.t==='libre'?asa(c,'h',0,1,0,''):'')+asa(c,'x',-1,-1,-20,mi('x'),'Eliminar'):''}`}}
 pinOv(h+`<div data-k="gu" class="gu">${guias.map(([v,x])=>v?`<i style="left:${x}px;top:0;width:1px;height:100%"></i>`:`<i style="top:${x}px;left:0;height:1px;width:100%"></i>`).join('')}</div><em data-k="sz" class="sz" hidden></em>`)}
const cajon=document.createElement('div'),pinOv=h=>{cajon.innerHTML=h;mezN(ov,cajon)};
/* iguala un árbol con otro, nodo por nodo */
function mezN(a,b){const A=[...a.childNodes],B=[...b.childNodes];for(let i=0;i<Math.max(A.length,B.length);i++){const x=A[i],y=B[i];if(!y)x.remove();else if(!x)a.append(y);else if(x.nodeType!==y.nodeType||x.nodeName!==y.nodeName||(x.dataset&&(x.dataset.k!==y.dataset.k||x.dataset.a!==y.dataset.a||x.dataset.m!==y.dataset.m)))x.replaceWith(y);else if(x.nodeType===3){if(x.data!==y.data)x.data=y.data}else{for(const q of[...x.attributes])if(!y.hasAttribute(q.name))x.removeAttribute(q.name);for(const q of y.attributes)if(x.getAttribute(q.name)!==q.value)x.setAttribute(q.name,q.value);if(x.nodeName!=='svg')mezN(x,y)}}}
const secDe=id=>(H()||DOC.p.menu).s.find(s=>s.i===id);
const avisa=()=>{CR.alSel&&CR.alSel({k:SE.k,ids:SE.ids.slice()})};
function elige(k,ids,callado){const a=SE.k+SE.ids;SE={k:k||'',ids:[].concat(ids||[])};if(a!==SE.k+SE.ids){ov.classList.remove('nu');void ov.offsetWidth;if(SE.k)ov.classList.add('nu')}marco();if(!callado)avisa()}
const grupo=id=>{const q=busca(id);return q&&q.e.gr?q.L.filter(e=>e.gr===q.e.gr).map(e=>e.i):[id]};

/* ---------- tocar ---------- */
let ult=0;
function toca(x,y){const EP=document.elementsFromPoint(x,y),C=[];let sec=null,con=false;for(const h of EP){const c=h.closest('.ce');if(c){const id=c.dataset.ce,q=busca(id);if(q&&!C.includes(id)&&!con)C.push(id);else if(q&&con&&!C.includes(id))C.push(id);continue}if(h.closest('.cc0')&&!h.matches('.cc0')&&!C.length)con=true;const s=h.closest('.cs');if(s&&!sec)sec=s.dataset.cs}
 if(!EP.some(h=>h.id==='app'||h.closest&&h.closest('#app'))){return elige('',[])}
 /* con algo elegido, tocar afuera nada más lo suelta */
 if(!MULTI&&(SE.k==='e'&&!SE.ids.some(i=>C.includes(i))||SE.k==='s'&&sec!==SE.ids[0]))return elige('',[]);
 if(con&&C.length&&!(SE.k==='e'))C.length=0;                                                     /* tocó un platillo o un título: es su sección, no el adorno de atrás */
 if(MULTI&&C.length){const g=grupo(C[0]),ya=SE.k==='e'&&g.every(i=>SE.ids.includes(i));return elige('e',ya?SE.ids.filter(i=>!g.includes(i)):[...new Set((SE.k==='e'?SE.ids:[]).concat(g))])}
 if(C.length){const a=SE.k==='e'&&SE.ids.length===1?C.indexOf(SE.ids[0]):-1;if(a>=0){const q=busca(C[a]);if(q&&!q.e.ne&&!q.e.lk&&(/[tb]/.test(q.e.t)||q.e.t==='w'&&q.e.k==='red')){CR.alTexto&&CR.alTexto(C[a]);return}if(q&&q.e.t==='i'&&!q.e.s&&!q.e.lk){CR.alFoto&&CR.alFoto();return}if(con&&a===C.length-1&&sec)return elige('s',[sec]);return elige('e',grupo(C[(a+1)%C.length]))}return elige('e',grupo(C[0]))}
 if(H())return sec?elige('s',[sec]):elige('',[]);elige('p',[S.v])}
addEventListener('click',e=>{if(!CED)return;e.preventDefault();e.stopImmediatePropagation();const m=e.target.closest('#ov b.bo');if(m&&/^(x|lk)$/.test(m.dataset.a)){ult=Date.now();return CR.alMini&&CR.alMini(m.dataset.a==='x'?'bor':'lk')}if(e.target.closest('#ov b')||Date.now()-ult<350)return;if(CR.quieto)return CR.alQuieto&&CR.alQuieto();toca(e.clientX,e.clientY)},true);
/* mientras se edita, lo de tocar un menú normal no corre */
for(const t of['touchstart','touchend','mousedown','focusin'])addEventListener(t,e=>{if(CED)e.stopPropagation()},true);
document.addEventListener('contextmenu',e=>{if(CED)e.preventDefault()});
/* dejar presionado = elegir varias */
let pre=0,px0=0,py0=0;document.addEventListener('pointerdown',e=>{if(!CED||!e.isPrimary)return;px0=e.clientX;py0=e.clientY;clearTimeout(pre);const c=!CR.quieto&&e.target.closest('.ce');if(c&&!e.target.closest('#ov'))pre=setTimeout(()=>{ult=Date.now();MULTI=true;CR.alVarios&&CR.alVarios(true);elige('e',[...new Set((SE.k==='e'?SE.ids:[]).concat(grupo(c.dataset.ce)))]);setTimeout(()=>{ult=Date.now()},300);try{navigator.vibrate&&navigator.vibrate(8)}catch(_){}},480)},true);
document.addEventListener('pointermove',e=>{if(Math.hypot(e.clientX-px0,e.clientY-py0)>8)clearTimeout(pre)},{capture:true,passive:true});for(const t of['pointerup','pointercancel'])document.addEventListener(t,()=>clearTimeout(pre),true);

/* ---------- mover, agrandar y girar ---------- */
const r1=v=>Math.round(v*10)/10;
function empiezaG(tipo,x,y,asa){const c=cuadro();if(!c)return;if(c.L.some(z=>z.q.e.lk))return;G={tipo,asa,x,y,c,m:c.L.map(z=>({q:z.q,...z.m,z:N(z.q.e.z,CAD[z.q.e.t].z||20),g:N(z.q.e.g,3),h0:N(z.q.e.h,CAD[z.q.e.t].h||0)})),mov:false,sn:imanes(c)}}
/* a qué se pega: orillas, centro y márgenes de la pantalla, y las otras capas de su sección */
function imanes(c){const X=new Set(),Y=new Set(),o=org(c.L[0].q),W=393*K*Z;[0,16,196.5,377,393].forEach(v=>X.add(OX+v*K*Z));const q=c.L[0].q,r=caja(q).getBoundingClientRect();[r.top,r.top+r.height/2,r.bottom].forEach(v=>Y.add(v));if(!q.e.fj)q.L.forEach(e=>{if(SE.ids.includes(e.i)||e.hi||e.fj||N(e.gi,0))return;const z=busca(e.i);if(!z||!z.n)return;const m=med(z);X.add(o.x+m.x*K*Z).add(o.x+(m.x+m.w/2)*K*Z).add(o.x+(m.x+m.w)*K*Z);Y.add(o.y+m.y*K*Z).add(o.y+(m.y+m.h/2)*K*Z).add(o.y+(m.y+m.h)*K*Z)});return{X:[...X],Y:[...Y]}}
const cerca=(L,P,t=6)=>{let m=null;for(const p of P)for(const l of L){const d=l-p;if(Math.abs(d)<=t&&(!m||Math.abs(d)<Math.abs(m[0])))m=[d,l]}return m};
const escribe=()=>{G.c.L.forEach((z,i)=>{const e=z.q.e,n=busca(e.i).n;if(!n)return;const tmp=document.createElement('template');tmp.innerHTML=capa(e);const nu=tmp.content.firstChild;if(!nu)return;if(G.tipo==='m'){n.style.left=nu.style.left;n.style.top=nu.style.top}else{morf(n,nu);$$('img',n).forEach(q=>{q.dataset.ok='1'})}});ponHojaLigera()};
let pend=0;const ponHojaLigera=()=>{};
function mueveG(x,y,esc,giro){if(!G)return;const dx=x-G.x,dy=y-G.y,u=K*Z;if(!G.mov&&Math.hypot(dx,dy)<5&&esc===undefined)return;G.mov=true;guias=[];let sz='';
 if(G.tipo==='m'){let a=dx,b=dy;const c=G.c,sx=cerca(G.sn.X,c.a%90?[c.cx+a]:[c.cx+a,c.cx+a-c.w/2,c.cx+a+c.w/2]),sy=cerca(G.sn.Y,c.a%90?[c.cy+b]:[c.cy+b,c.cy+b-c.h/2,c.cy+b+c.h/2]);if(sx){a+=sx[0];guias.push([1,sx[1]])}if(sy){b+=sy[0];guias.push([0,sy[1]])}G.m.forEach(m=>{m.q.e.x=r1(m.x+a/u);m.q.e.y=r1(m.y+b/u)})}
 else if(G.tipo==='g'||G.tipo==='p'){let da=giro||0;if(G.tipo==='g')da=(Math.atan2(y-G.c.cy,x-G.c.cx)-Math.atan2(G.y-G.c.cy,G.x-G.c.cx))/A;let t=((G.c.a+da)%360+540)%360-180;const cer=Math.round(t/45)*45;if(Math.abs(t-cer)<(G.tipo==='p'?6:4.5))t=cer;da=t-G.c.a;const k=esc||1;todos(k,da,G.c.cx,G.c.cy,G.tipo==='p'?dx:0,G.tipo==='p'?dy:0);sz=Math.round(t)+'°'}
 else{const [sx,sy]=G.asa,t=G.c.a*A,lx=dx*Math.cos(t)+dy*Math.sin(t),ly=-dx*Math.sin(t)+dy*Math.cos(t),c=G.c;
  if(sx&&sy){const k=Math.max(.06,1+(sx*lx*c.w+sy*ly*c.h)/(c.w*c.w+c.h*c.h)),ex=c.cx+(-sx*c.w/2)*Math.cos(t)-(-sy*c.h/2)*Math.sin(t),ey=c.cy+(-sx*c.w/2)*Math.sin(t)+(-sy*c.h/2)*Math.cos(t);todos(k,0,ex,ey,0,0);sz=G.m.length===1&&G.m[0].q.e.t==='t'?r1(G.m[0].q.e.z)+'':G.m.length===1&&G.m[0].q.e.t==='w'&&!suAlto(G.m[0].q.e)?Math.round(G.m[0].q.e.z)+'%':`${Math.round(c.w*k/u)} × ${Math.round(c.h*k/u)}`}
  else{const m=G.m[0],e=m.q.e;let w=Math.max(14,m.w+sx*lx/u),h=Math.max(6,m.h+sy*ly/u);if(!N(e.gi,0)){const o=org(m.q);if(sx){const p=o.x+(sx>0?m.x+w:m.x+m.w-w)*u,s=cerca(G.sn.X,[p]);if(s){w+=sx*s[0]/u;guias.push([1,s[1]])}}if(sy){const p=o.y+(sy>0?m.y+h:m.y+m.h-h)*u,s=cerca(G.sn.Y,[p]);if(s){h+=sy*s[0]/u;guias.push([0,s[1]])}}}
   const cw=sx*(w-m.w)/2,ch=sy*(h-m.h)/2,nx=m.x+m.w/2+cw*Math.cos(t)-ch*Math.sin(t),ny=m.y+m.h/2+cw*Math.sin(t)+ch*Math.cos(t);if(sx){e.w=r1(w);e.x=r1(nx-w/2)}if(sy){e.h=r1(h);if(e.t==='b')e.r=Math.min(N(e.r,26),h)}e.y=r1(sy?ny-h/2:m.a?ny-m.h/2:m.y);if(sy&&m.a)e.x=r1(nx-m.w/2);sz=`${Math.round(w)} × ${Math.round(h)}`}}
 cancelAnimationFrame(pend);pend=requestAnimationFrame(()=>{if(!G)return;escribe();marco();const s=$('.sz',ov);if(s&&sz){s.hidden=false;s.textContent=sz;s.style.left=x+'px';s.style.top=Math.max(20,y-58)+'px'}orillas(y)})}
/* escala y gira todas las elegidas alrededor de un punto */
function todos(k,da,px1,py1,dx,dy){const u=K*Z,c=Math.cos(da*A),s=Math.sin(da*A);G.m.forEach((m,i)=>{const o=G.c.L[i],e=m.q.e,vx=(o.cx-px1)*k,vy=(o.cy-py1)*k,cx=px1+vx*c-vy*s+dx,cy=py1+vx*s+vy*c+dy,w=m.w*k,h=m.h*k;e.w=r1(w);if(e.t==='t')e.z=r1(Math.max(5,m.z*k));else if(e.t==='w'&&!WD[e.k].h)e.z=r1(Math.max(10,Math.min(600,m.z*k)));else{e.h=r1(e.t==='l'?m.h0:h);if(e.t==='b')e.z=r1(Math.max(6,m.z*k));if(e.t==='l')e.g=r1(Math.max(.5,m.g*(G.asa?1:k)))}e.x=r1(m.x+m.w/2+(cx-o.cx)/u-w/2);e.y=r1(m.y+m.h/2+(cy-o.cy)/u-(e.t==='l'?m.h:h)/2);if(da)e.gi=r1(((m.a+da)%360+540)%360-180)})}
let orR=0;function orillas(y){cancelAnimationFrame(orR);if(!G||G.tipo!=='m')return;const v=y<46?-6:y>innerHeight-TAPA-46?6:0;if(!v)return;const s=sc(),a=s.scrollTop;s.scrollTop+=v/Z;const d=(s.scrollTop-a)*Z;if(!d)return;if(!G.c.L[0].q.e.fj){G.y-=d;G.c.cy-=d;G.c.L.forEach(z=>{z.cy-=d});G.sn.Y=G.sn.Y.map(q=>q-d)}orR=requestAnimationFrame(()=>mueveG(G.ux,G.uy))}
function acabaG(){if(!G)return;const g=G;G=null;guias=[];cancelAnimationFrame(pend);cancelAnimationFrame(orR);if(!g.mov)return marco();
 /* si quedó encima de otra sección, ahora es de ella: así se queda en su lugar aunque lo de arriba cambie */
 g.m.forEach(m=>{if(m.q.e.fj)m.q.e.vh=altoP()});
 if(g.tipo==='m'&&H()){const L=lugar();g.m.forEach(m=>{const q=busca(m.q.e.i);if(!q||q.e.fj)return;const o=org(q),y=o.y+(N(q.e.y)+m.h/2)*K*Z,d=L.filter(z=>!z.fj&&quieta(z)).find(z=>{const r=z.el.getBoundingClientRect();return y>=r.top&&y<r.bottom});if(d&&d.s!==q.s){const r=d.el.getBoundingClientRect();q.e.y=r1(N(q.e.y)+(o.y-r.top)/(K*Z));q.L.splice(q.j,1);d.L.push(q.e)}})}
 dibuja().then(marco);marco();CR.alCambio&&CR.alCambio()}
ov.addEventListener('pointerdown',e=>{if(!CED||!e.isPrimary)return;const a=e.target.closest('b[data-a]'),b=e.target.closest('.sx');if(!a&&!b||a&&/^(x|lk)$/.test(a.dataset.a))return;e.preventDefault();try{ov.setPointerCapture(e.pointerId)}catch(_){}
 if(a&&a.dataset.a==='h'){const s=secDe(SE.ids[0]),h=N(s.h,SEC[s.t].d.h||200);G={tipo:'h',y:e.clientY,x:e.clientX,s,h,mov:false};return}
 const t=a?a.dataset.a:'';empiezaG(!a?'m':t==='g'?'g':'a',e.clientX,e.clientY,a&&t!=='g'?t.split(',').map(Number):null)});
ov.addEventListener('pointermove',e=>{if(!G||G.pz||!e.isPrimary)return;G.ux=e.clientX;G.uy=e.clientY;if(G.tipo==='h'){const h=Math.max(20,G.h+(e.clientY-G.y)/(K*Z));if(Math.abs(e.clientY-G.y)>3)G.mov=true;G.s.h=Math.round(h);cancelAnimationFrame(pend);pend=requestAnimationFrame(()=>{if(!G)return;dibuja(1);marco()});return}mueveG(e.clientX,e.clientY)});
for(const t of['pointerup','pointercancel'])ov.addEventListener(t,e=>{if(!G||G.pz||!e.isPrimary)return;if(G.tipo==='h'){const m=G.mov;G=null;dibuja().then(marco);if(m)CR.alCambio&&CR.alCambio();return}const m=G.mov,x=e.clientX,y=e.clientY,tp=G.tipo;acabaG();if(!m&&t==='pointerup'&&tp==='m'){ult=Date.now();ov.style.visibility='hidden';toca(x,y);ov.style.visibility=''}});
/* dos dedos: agranda y gira lo elegido */
const dos=e=>{const [a,b]=e.touches;return{x:(a.clientX+b.clientX)/2,y:(a.clientY+b.clientY)/2,d:Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY),g:Math.atan2(b.clientY-a.clientY,b.clientX-a.clientX)/A}};
addEventListener('touchstart',e=>{if(!CED||e.touches.length!==2)return;if(e.cancelable)e.preventDefault();clearTimeout(pre);if(SE.k!=='e')return;if(G)acabaG();const d=dos(e);empiezaG('p',d.x,d.y);if(G){G.pz=d}},{passive:false,capture:true});
addEventListener('touchmove',e=>{if(!CED)return;if(G&&G.pz&&e.touches.length>1){if(e.cancelable)e.preventDefault();const d=dos(e);let g=d.g-G.pz.g;g=((g+540)%360)-180;mueveG(d.x,d.y,Math.max(.1,d.d/G.pz.d),g)}else if(G&&e.cancelable)e.preventDefault()},{passive:false,capture:true});
addEventListener('touchend',e=>{if(G&&G.pz&&e.touches.length<2){ult=Date.now();acabaG()}},{passive:true,capture:true});
document.addEventListener('scroll',e=>{if(CED&&!G&&cap()&&e.target===cap().sc)marco()},{capture:true,passive:true});
CR.tras=()=>{if(CED)marco()};

/* ---------- soltar: las secciones que venían armadas (encabezado, horario, redes, galería…) se vuelven un lienzo con cada cosa suelta ----------
   Se mide lo que ya está dibujado y cada pieza queda justo donde estaba. Solo los platillos, lo más pedido y las categorías se quedan como secciones */
const FIJA=/^(libre|prods|cats|top)$/,ponAqui=()=>{ponHoja();cambia(cap(),1)};
const lt=(q,o={})=>({f:q.f,z:q.z,p:q.p,c:{t:'c',c:q.c},al:q.al||'i',lh:q.lh,...(q.ls?{ls:q.ls}:{}),...(q.ma?{ma:1}:{}),...(q.it?{it:1}:{}),...(q.su?{su:1}:{}),...(q.ta?{ta:1}:{}),...o});
const solo=(s,K0)=>{const o={};K0.split(' ').forEach(k=>{if(s[k]!==undefined)o[k]=JSON.parse(JSON.stringify(s[k]))});return o};
function libera(s0,nueva){const el=$(`[data-cs="${s0.i}"]`,sc()),s=ss(s0);if(!el||!s)return;const B=el.getBoundingClientRect(),u=K*Z,L=[],pa=N(s.pa,16),R=q=>{const r=(typeof q==='string'?$(q,el):q).getBoundingClientRect();return{x:r1((r.left-B.left)/u),y:r1((r.top-B.top)/u),w:r1(r.width/u),h:r1(r.height/u)}},pon=(e,m)=>L.push({i:nuevoId(),...e,x:m.x,y:m.y,w:m.w,...(m.h!==undefined?{h:m.h}:{})}),w=(k,q,K1,x={})=>{const m=R(q);delete m.h;pon({t:'w',k,p:{...solo(s0,K1||''),...x}},m)};
 if(s.ti&&s.ti.on&&$('.ck h2',el)){const q=s.ti,a=R('.ck'),b=R('.ck h2'),de=q.de,ln=(x,w0,y,g)=>pon({t:'l',g,c:q.dc},{x:r1(x),y:r1(y),w:r1(w0),h:12});pon({t:'t',tx:s.tt||'',...lt(q),...(de==='fondo'?{cj:{fo:{t:'c',c:q.dc},p:7,r:8}}:de==='marca'?{ef:{k:'marca',c:q.dc,n:35}}:{})},{x:a.x,y:b.y,w:a.w});if(de==='linea')ln(q.al==='c'?a.x+a.w/2-22:q.al==='d'?a.x+a.w-44:a.x,44,b.y+b.h+4,4);if(de==='lados')$$('.ck .dl',el).forEach(n=>{const m=R(n);ln(m.x,m.w,m.y-5,2)})}
 const T=s.t;
 if(T==='cab'){const b=R('.cca b');if(s.lo){const m=R('.lo');pon({t:'w',k:'logo'},m)}pon({t:'t',ne:1,...lt(s.no,{al:s.lo?'i':s.al})},s.al==='c'&&!s.lo?{x:60,y:b.y,w:273}:{x:b.x,y:b.y,w:r1(Math.max(60,(s.ca?326:377)-b.x))});if(s.ca){const m=R('.cc');pon({t:'w',k:'car',p:{fo:{t:'n'},c:s.no.c}},m)}if(s.li)pon({t:'l',g:1,c:'@li'},{x:0,y:r1(R('.cca').h-7),w:393,h:12})}
 if(T==='bus')w('bus','.cbu','h tx r cf cc bo');
 if(T==='gal'){if(s.mo==='car')pon({t:'w',k:'gal',p:solo(s0,'f ga ra k r cw pa')},{x:0,y:R('.cg').y,w:393});else $$('.cgf',el).forEach((n,i)=>pon({t:'i',s:(s0.f||[])[i]||'',k:s.k,r:s.r},R(n)))}
 if(T==='nos'){const n=$('.cgf',el),q=$('.cno p',el);if(n)pon({t:'i',...(s0.im?{s:s.im.s,fx:s.im.x,fy:s.im.y,z:s.im.z}:{s:''}),k:s.k,r:s.r},R(n));if(q){const m=R(q);delete m.h;pon({t:'t',tx:s.tx,...lt(s.te,{al:s.ti.al})},m)}}
 if(T==='hor')w('hor','.cho','te li');
 if(T==='dir'){w('dir','.cdi p','',{te:{...(s0.te||{}),al:s.ti.al}});if(s.ma)pon({t:'w',k:'map',p:{r:s.r}},R('.cmp'))}
 if(T==='red')$$('.cre button',el).forEach((n,i)=>{const k=['ig','fb','tt'][i],m=R($('i',n)),z=N(s.z,46)/46*100,W0=r1(76*z/100);pon({t:'w',k:'red',z:r1(z),p:{n:k,u:[s.ig,s.fb,s.tt2][i]||'',es:s.es,cf:s.cf,no:s.no}},{x:r1(m.x+m.w/2-W0/2),y:m.y,w:W0})});
 if(T==='serv')w('serv','.cse','es no cf on oc r ic bo');if(T==='pag')w('pag','.cpg','te cf c r es');if(T==='cue')w('cue','.ccu>div:last-child','a nz f cf c r');
 if(T==='opi')pon({t:'w',k:'opi',p:solo(s0,'te cf es r cw bo q pa')},{x:0,y:R('.cg').y,w:393});if(T==='cin')pon({t:'w',k:'cin',p:solo(s0,'tx h fo no ve ic iz')},{x:0,y:R('.cin').y,w:393});
 if(T==='preg')$$('.cpr',el).forEach((n,i)=>{const [a,b]=s.q[i],x=R($('button span',n)),y=$('p',n);pon({t:'t',tx:a,...lt(s.te,{p:700})},{x:pa,y:x.y,w:393-pa*2});if(y)pon({t:'t',tx:b,...lt(s.te)},{x:pa,y:R(y).y,w:393-pa*2})});
 if(T==='div')pon({t:'f',k:s.k,fo:{t:'c',c:s.c},...(s.vo||s.es?{gi:180}:{})},R('.cdv'));
 if(T==='pie'){const P=$$('.cpi p',el),m=q=>{const r=R(q);delete r.h;return r};pon({t:'t',ne:1,...lt(s.no,{al:'c'})},m('.cpi b'));pon({t:'t',tx:s.tx,...lt(s.te,{al:'c'})},m(P[0]));if(P[1]&&NEG.dir)pon({t:'w',k:'dir',p:{te:{...(s0.te||{c:'@ps',z:14.5}),al:'c'}}},m(P[1]));pon({t:'t',tx:'Hecho con EatShop',...lt(s.te,{al:'c',z:12.5})},m('.cpi small'))}
 const q={i:s0.i,t:'libre',h:Math.max(20,Math.round(B.height/u)),e:[...(s0.e||[]),...L]};if(s.fo&&T!=='cin')q.fo=s.fo;if(s.st)q.st=1;if(s.hi)q.hi=1;if(s.rc)q.rc=1;for(const k in s0)delete s0[k];Object.assign(s0,q)}
/* al abrir un diseño de antes: todo suelto, y el botón del pedido también */
CR.libera=()=>{let n=0;const m=DOC.p.menu,c=$('[data-cb]',cap().el);if(mez(CBD,m.cb).po!=='no'&&c){const b=mez(CBD,m.cb),r=c.getBoundingClientRect(),o=cap().el.getBoundingClientRect(),u=K*Z,H=altoP();(m.e=m.e||[]).push({i:nuevoId(),t:'w',k:'car',fj:1,vh:H,x:r1((r.left-o.left)/u),y:r1((r.top-o.top)/u),w:r1(r.width/u),h:r1(r.height/u),sh:b.sh,p:{fo:b.fo,c:b.c,ic:b.ic,r:b.po==='ba'||b.k!=='circ'?b.r:60,tx:b.po==='ba'?b.tx:'',si:b.si}});m.cb={po:'no'};n++}
 m.s.forEach(s=>{if(!FIJA.test(s.t)){libera(s);n++}});m.s.forEach(s=>{if(s.e)s.e=s.e.filter(e=>{if(!e.fj)return true;(m.e=m.e||[]).push(e);e.vh=e.vh||altoP();return false})});if(n)dibuja();return n};

/* ---------- lo que pide la app ---------- */
const arr=()=>lugar();
/* la sección que se está viendo, sin contar lo que tapa el panel */
const quieta=z=>z.el&&!(z.el.classList.contains('stk')&&sc().scrollTop>3);
function aqui(){const y=OY+(innerHeight-TAPA-OY)*.45,T=arr().filter(z=>z.el&&!z.fj),F=T.filter(z=>!z.el.classList.contains('stk')&&z.el.offsetHeight>90*K),L=F.length?F:T;return L.find(z=>{const r=z.el.getBoundingClientRect();return y>=r.top&&y<r.bottom})||L.reduce((a,z)=>{const r=z.el.getBoundingClientRect(),d=Math.min(Math.abs(r.top-y),Math.abs(r.bottom-y));return!a||d<a.d?{...z,d}:a},null)}
Object.assign(CR,{
 modo(b,ya){const a=$('#app'),de=a.style.transform||'translate(0px,0px) scale(1)';CED=!!b;document.documentElement.classList.toggle('ced',CED);MULTI=false;SE={k:'',ids:[]};escala();const al=a.style.transform||'translate(0px,0px) scale(1)';if(CAPAS.length){ancla();dibuja()}marco();if(!ya&&!CALMA&&de!==al)a.animate([{transform:de,transformOrigin:'0 0'},{transform:al,transformOrigin:'0 0'}],{duration:300,easing:HOJ})},
 arriba(){if(cap())cap().sc.scrollTop=0;marco()},ancla,sinAlto:e=>!suAlto(e),
 sel:()=>({k:SE.k,ids:SE.ids.slice()}),elige,
 varios(b){MULTI=b;if(!b&&SE.k==='e'&&!SE.ids.length)elige('',[])},
 tapa(h){TAPA=h;const s=sc();s.style.scrollPaddingBottom='';let e=$('.cpt',s)||s.firstElementChild;s.style.paddingBottom=CED?Math.round((h+40)/Z)+'px':'';marco()},
 /* deja a la vista lo elegido, arriba del panel */
 vista(){const e=SE.k==='e'?(busca(SE.ids[0])||{}).n:SE.k==='s'?$(`[data-cs="${SE.ids[0]}"]`,sc()):null;if(!e||e.closest('.cfj'))return;const r=e.getBoundingClientRect(),t=OY+50,b=innerHeight-TAPA-30;if(r.top>=t&&r.bottom<=b)return;const d=r.height>b-t?r.top-t:r.bottom>b?r.bottom-b:r.top-t;sc().scrollBy({top:d/Z,behavior:CALMA?'auto':'smooth'})},
 /* capas elegidas (o una por su id) */
 capas:()=>SE.ids.map(busca).filter(Boolean).map(q=>q.e),busca:id=>{const q=busca(id);return q&&{e:q.e,s:q.s,L:q.L,j:q.j,m:q.n?med(q):null}},seccion:id=>secDe(id),
 /* pone capas nuevas en medio de lo que se ve; L trae x,y relativos entre ellas */
 mete(L,donde){const al0=Math.max(...L.map(e=>N(e.y,0)+N(e.h,(e.z||20)*1.3)))-Math.min(...L.map(e=>N(e.y,0))),B0=innerHeight-TAPA,hueco=q=>{const r=q.el.getBoundingClientRect();return Math.min(r.bottom,B0)-Math.max(r.top,OY)},z=donde?arr().find(q=>q.s&&q.s.i===donde):arr().filter(q=>!q.fj&&q.el&&q.s.t==='libre'&&hueco(q)>=Math.min(al0*K*Z,140)).sort((a,b)=>hueco(b)-hueco(a))[0]||aqui();      /* si se ve un espacio libre ahí cae; si no, en medio de lo que se está viendo */
 if(!z)return[];const r=z.el.getBoundingClientRect(),a=Math.min(...L.map(e=>N(e.y,0))),b=Math.max(...L.map(e=>N(e.y,0)+N(e.h,(e.z||20)*1.3))),ym=((!donde&&z.s.t==='libre'?(Math.max(r.top,OY)+Math.min(r.bottom,B0))/2:OY+(B0-OY)*.45)-r.top)/(K*Z),alto=r.height/(K*Z),y0=Math.max(8,Math.min(Math.max(8,alto-(b-a)-8),ym-(b-a)/2)),g=L.length>1?nuevoId('g'):'';const N2=L.map(e=>({...JSON.parse(JSON.stringify(e)),i:nuevoId(),y:r1(N(e.y,0)-a+y0),...(g?{gr:g}:{})}));if(L.some(e=>e.fj)){const al=altoP();N2.forEach((e,j)=>{const b=e.k==='nav';e.y=r1(al-N(L[j].h,60)-(b?0:20));e.vh=al;if(b){e.x=0;e.w=393}});if(L[0].k==='nav')DOC.p.menu.e=(DOC.p.menu.e||[]).filter(e=>!CR.esNav(e));const h=L[0].k==='nav'?DOC.p.menu:H()||DOC.p.menu;(h.e=h.e||[]).push(...N2);CR.hojasDe()}else z.L.push(...N2);elige('e',N2.map(e=>e.i),true);return N2},
 copia(){const o=[],gg={};SE.ids.map(busca).filter(Boolean).forEach(q=>{const c={...JSON.parse(JSON.stringify(q.e)),i:nuevoId(),x:N(q.e.x)+14,y:N(q.e.y)+14};if(c.gr)c.gr=gg[c.gr]=gg[c.gr]||nuevoId('g');q.L.push(c);o.push(c.i)});elige('e',o)},
 /* se encoge y se va; si era lo último de su sección, la sección se va con él (menos si tiene foto o color de fondo) */
 quita(){const Q=SE.ids.map(busca).filter(Boolean),va=()=>{Q.forEach(q=>{const j=q.L.indexOf(q.e);if(j>=0)q.L.splice(j,1);const f=q.s.fo;if(H()&&q.s.t==='libre'&&!q.L.length&&(!f||f.t==='n'||f.t==='c'&&/^(@fo|#ffffff)$/i.test(f.c))){const L=H().s,k=L.indexOf(q.s);if(k>=0)L.splice(k,1)}})};elige('',[]);if(CALMA){va();return Promise.resolve()}return Promise.all(Q.map(q=>q.n?q.n.animate([{transform:'none',opacity:1},{transform:'scale(.82)',opacity:0}],{duration:150,easing:'ease-out',fill:'forwards'}).finished.catch(()=>{}):0)).then(va)},
 /* lo que se acaba de poner entra creciendo */
 entra(ids){if(!CALMA)ids.forEach(i=>{const q=busca(i);if(q&&q.n)q.n.animate([{transform:'scale(.86)',opacity:0},{transform:'none',opacity:1}],{duration:240,easing:SAL})})},
 /* orden: fin = hasta enfrente, ini = hasta atrás, +1 / -1 un paso */
 orden(n){const Q=SE.ids.map(busca).filter(Boolean);(n==='ini'||n===1?Q.reverse():Q).forEach(q=>{const j=q.L.indexOf(q.e);q.L.splice(j,1);q.L.splice(n==='fin'?q.L.length:n==='ini'?0:Math.max(0,Math.min(q.L.length,j+n)),0,q.e)})},
 acomoda(d){const Q=SE.ids.map(busca).filter(Boolean),M=Q.map(med);if(!Q.length)return;const uno=Q.length===1,al=uno?(Q[0].e.fj?cap().el.clientHeight:(caja(Q[0]).offsetHeight))/K:0,X=uno?[0,393]:[Math.min(...M.map(m=>m.x)),Math.max(...M.map(m=>m.x+m.w))],Y=uno?[0,al]:[Math.min(...M.map(m=>m.y)),Math.max(...M.map(m=>m.y+m.h))];
  if(d==='hx'||d==='hy'){const k=d==='hx'?'x':'y',t=d==='hx'?'w':'h',o=Q.map((q,i)=>[q,M[i]]).sort((a,b)=>a[1][k]-b[1][k]);if(o.length<3)return;const ini=o[0][1][k],fin=o[o.length-1][1][k]+o[o.length-1][1][t],li=(fin-ini-o.reduce((a,z)=>a+z[1][t],0))/(o.length-1);let p=ini;o.forEach(([q,m])=>{q.e[k]=r1(p);p+=m[t]+li});return}
  Q.forEach((q,i)=>{const m=M[i];if(d==='i')q.e.x=r1(X[0]);if(d==='c')q.e.x=r1((X[0]+X[1]-m.w)/2);if(d==='d')q.e.x=r1(X[1]-m.w);if(d==='a')q.e.y=r1(Y[0]);if(d==='m')q.e.y=r1((Y[0]+Y[1]-m.h)/2);if(d==='b')q.e.y=r1(Y[1]-m.h)})},
 empuja(x,y){SE.ids.map(busca).filter(Boolean).forEach(q=>{const m=med(q);q.e.x=r1(m.x+x);q.e.y=r1(m.y+y)})},
 medida:()=>{const q=busca(SE.ids[0]);return q?med(q):null},
 /* fijar en la pantalla: se queda quieta al deslizar */
 fija(b){SE.ids.map(busca).filter(Boolean).forEach(q=>{if(!!q.e.fj===b)return;const M=!!H(),d0=b?q:M?aqui()||q:q,r=d0.el.getBoundingClientRect(),d=(r.top-OY)/(K*Z);q.e.y=r1(N(q.e.y)+(b?d:-d));if(b){q.e.fj=1;q.e.vh=altoP()}else{delete q.e.fj;delete q.e.vh}if(M){q.L.splice(q.L.indexOf(q.e),1);(b?H().e||(H().e=[]):d0.s.e||(d0.s.e=[])).push(q.e)}})},
 pantalla:()=>S.v,hojas:()=>(DOC.p.menu.e||[]).some(CR.esNav)?HOJAS.filter(hojaDe):['menu'],
 /* abre otra pantalla para editarla, con un pedido de ejemplo para que se vea llena */
 pant(v){const I=Object.keys(D);if(!HOJAS.includes(v)&&!cant()){S.c={};S.n={};if(I[3])S.c[I[3]]=1;if(I[4]||I[0])S.c[I[4]||I[0]]=2}S.x.p=S.x.p&&D[S.x.p]?S.x.p:I[3]||I[0];S.x.q=1;if(v==='pagar'&&!S.pay)S.pay='efe';if(v==='listo'){S.no=S.no||214;S.pay=S.pay||'efe';S.srv=S.srv||'rec'}SE={k:'',ids:[]};const L=CAPAS.splice(0);S.v=v;const c=hazCapa(v);CAPAS.push(c);L.forEach(x=>x.el.remove());ponHoja();ponLetras().then(marco);marco();avisa()},
 limpio(){S.c={};S.n={};S.srv=MESA?'aqui':'';S.pay='';S.t={}},
 secciones:()=>(H()||DOC.p.menu).s,
 meteSec(t,mas,tras){const L=(H()||DOC.p.menu).s,s={i:nuevoId('s'),t,...(mas||{})};if(s.e)s.e=s.e.map(e=>({...e,i:nuevoId()}));let j=tras?L.findIndex(x=>x.i===tras)+1:0;if(!j){const a=aqui();j=a?L.indexOf(a.s)+1:L.length}L.splice(j,0,s);if(!FIJA.test(t)){ponAqui();libera(s,1)}return s},
 mueveSec(id,n){const L=(H()||DOC.p.menu).s,i=L.findIndex(s=>s.i===id),j=i+n;if(i<0||j<0||j>=L.length)return false;L.splice(j,0,L.splice(i,1)[0]);return true},
 vaSec(id){const e=$(`[data-cs="${id}"]`,sc());if(!e)return;let h=0;$$('.cs.stk',sc()).forEach(s=>{if(s!==e&&s.compareDocumentPosition(e)&4)h+=s.offsetHeight});const r=e.getBoundingClientRect();sc().scrollTo({top:Math.max(0,(r.top-OY)/Z+sc().scrollTop-h-20),behavior:CALMA?'auto':'smooth'})},
 anima(){$$('.ce',sc()).forEach(n=>{const e=busca(n.dataset.ce);if(e&&SE.ids.includes(e.e.i)){n.classList.remove('ver');void n.offsetWidth;n.classList.add('ver');n.style.animation='none';void n.offsetWidth;n.style.animation='';setTimeout(()=>n.classList.remove('ver'),2600)}})},
 marco});
const st=document.createElement('style');st.textContent=`.ced,.ced body{background:#fff!important}#ov{position:absolute;inset:0;z-index:60;pointer-events:none;overflow:hidden}.ced #app{box-shadow:0 0 0 1px rgba(20,16,40,.12),0 10px 34px rgba(20,16,40,.1)}.ced .ce{pointer-events:auto}.ced .ce *,.ced #app :is(input,textarea){pointer-events:none!important}.ced .cs-libre:empty{min-height:40px}
#ov :is(.sx,.sy,.ss){position:absolute;box-shadow:0 0 0 1px rgba(20,16,40,.42),0 0 0 2.5px #fff,inset 0 0 0 1.5px #fff}#ov .sx{pointer-events:auto;touch-action:none;cursor:move}#ov .ss{box-shadow:inset 0 0 0 1.5px #fff,inset 0 0 0 2.5px rgba(20,16,40,.42),inset 0 0 0 4px #fff}#ov .sy{opacity:.55}#ov .sx.lk{opacity:.6}
#ov b{position:absolute;pointer-events:auto;touch-action:none;width:44px;height:44px;margin:-22px;display:grid;place-items:center;color:#242424}#ov b.pu{width:34px;height:34px;margin:-17px}#ov b.pu::after{content:'';width:13px;height:13px;border-radius:50%;background:#fff;box-shadow:0 0 0 1px rgba(20,16,40,.2),0 1px 4px rgba(20,16,40,.28)}#ov b.bo svg{width:30px;height:30px;padding:7px;box-sizing:border-box;border-radius:50%;background:#fff;box-shadow:0 0 0 1px rgba(20,16,40,.1),0 2px 8px rgba(20,16,40,.24)}#ov b.pu[data-a=h]{width:80px;margin:-17px -40px}
#ov.nu .sx,#ov.nu .ss{animation:ovA .2s ease-out}#ov.nu b::after,#ov.nu b svg{animation:ovB .26s cubic-bezier(.22,1,.36,1) both}@keyframes ovA{from{opacity:0;transform:scale(1.03)}}@keyframes ovB{from{opacity:0;transform:scale(.4)}}
#ov .gu i{position:absolute;background:#ff3d8b}#ov .sz{position:absolute;translate:-50% 0;padding:5px 10px;border-radius:99px;background:#0b0b0c;color:#fff;font:600 13px/1 system-ui;font-style:normal;white-space:nowrap}#ov .sz[hidden]{display:none}`;document.head.append(st);
})();
