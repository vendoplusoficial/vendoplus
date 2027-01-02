/* EL EDITOR del creador, lo de adentro del lienzo: elegir, mover, agrandar, girar y acomodar con guías. Los botones y paneles los pone la app (vendo-crea.js) desde afuera.
   Un toque elige lo de más arriba; otro toque en lo elegido escribe (texto o botón) o agarra lo que está debajo. Se arrastra SOLO lo ya elegido: así deslizar el menú nunca mueve nada sin querer.
   SEL: { k:'e' capas | 's' sección | 'c' carrito flotante | 'p' la pantalla, ids } */
(()=>{
const A=Math.PI/180,ov=document.createElement('div');ov.id='ov';ov.hidden=true;document.body.append(ov);
let Z=1,OX=0,OY=0,TAPA=0,MULTI=false,G=null,SE={k:'',ids:[]},guias=[];
const sc=()=>cap().sc,lugar=()=>{const P=DOC.p;return S.v==='menu'?P.menu.s.filter(s=>s&&SEC[s.t]).map(s=>({s,L:s.e||(s.e=[]),el:$(`[data-cs="${s.i}"]`,sc())})):[{s:P[S.v]||(P[S.v]={}),L:(P[S.v].e||(P[S.v].e=[])),el:$('.cpt',sc())||sc()}]};
const busca=id=>{for(const q of lugar()){const j=q.L.findIndex(e=>e.i===id);if(j>=0)return{...q,j,e:q.L[j],n:$(`[data-ce="${id}"]`,cap().el)}}return null};
const caja=q=>q.e.fj?cap().el:q.el;
/* medida de una capa en puntos, con su alto de verdad (el de los textos lo pone la letra) */
const med=q=>{const D0=CAD[q.e.t],n=q.n;return{x:N(q.e.x,D0.x),y:N(q.e.y,D0.y),w:N(q.e.w,D0.w),h:n?n.offsetHeight/K:N(q.e.h,D0.h||40),a:N(q.e.gi,0)}};
const pt=(x,y)=>({x:(x-OX)/Z,y:(y-OY)/Z});
/* dónde está (en la pantalla) el cuadro que contiene a la capa */
const org=q=>{const r=caja(q).getBoundingClientRect();return{x:r.left,y:r.top}};
function escala(){const W=innerWidth,m=CED?Math.max(20,W*.065):0;Z=CED?(W-m*2)/W:1;OX=m;OY=CED?10:0;const a=$('#app');a.style.cssText=CED?`max-width:none;margin:0;right:auto;bottom:auto;width:${W}px;height:${Math.round((innerHeight-OY)/Z)}px;transform-origin:0 0;transform:translate(${OX}px,${OY}px) scale(${Z})`:''}
addEventListener('resize',()=>{if(CED){escala();marco()}});

/* ---------- marco con sus asas ---------- */
const MI={dup:'<path d="M216,40V168a8,8,0,0,1-8,8H176V88a8,8,0,0,0-8-8H80V48a8,8,0,0,1,8-8H208A8,8,0,0,1,216,40ZM160,96H48a8,8,0,0,0-8,8V208a8,8,0,0,0,8,8H160a8,8,0,0,0,8-8V104A8,8,0,0,0,160,96Z"/>',bor:'<path d="M216,48H176V40a24,24,0,0,0-24-24H104A24,24,0,0,0,80,40v8H40a8,8,0,0,0,0,16h8V208a16,16,0,0,0,16,16H192a16,16,0,0,0,16-16V64h8a8,8,0,0,0,0-16ZM96,40a8,8,0,0,1,8-8h48a8,8,0,0,1,8,8v8H96Zm16,128a8,8,0,0,1-16,0V104a8,8,0,0,1,16,0Zm48,0a8,8,0,0,1-16,0V104a8,8,0,0,1,16,0Z"/>',gir:'<path d="M240,56v48a8,8,0,0,1-8,8H184a8,8,0,0,1-5.660-13.660L195.720,81A80,80,0,1,0,182,191a8,8,0,1,1,11,11.630A96,96,0,1,1,207,69.650l19.310-19.310A8,8,0,0,1,240,56Z"/>',can:'<path d="M208,80H176V56a48,48,0,0,0-96,0V80H48A16,16,0,0,0,32,96V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V96A16,16,0,0,0,208,80ZM96,56a32,32,0,0,1,64,0V80H96Z"/>'},mi=k=>`<svg viewBox="0 0 256 256" fill="currentColor">${MI[k]}</svg>`;
function cuadro(){const Q=SE.ids.map(busca).filter(q=>q&&q.n);if(!Q.length)return null;const r=q=>{const m=med(q),o=org(q);return{q,m,cx:o.x+(m.x+m.w/2)*K*Z,cy:o.y+(m.y+m.h/2)*K*Z,w:m.w*K*Z,h:m.h*K*Z}},L=Q.map(r);if(L.length===1)return{L,cx:L[0].cx,cy:L[0].cy,w:L[0].w,h:L[0].h,a:L[0].m.a};
 let a=1e9,b=1e9,c=-1e9,d=-1e9;L.forEach(z=>{const t=z.m.a*A,w=Math.abs(z.w*Math.cos(t))+Math.abs(z.h*Math.sin(t)),h=Math.abs(z.w*Math.sin(t))+Math.abs(z.h*Math.cos(t));a=Math.min(a,z.cx-w/2);c=Math.max(c,z.cx+w/2);b=Math.min(b,z.cy-h/2);d=Math.max(d,z.cy+h/2)});return{L,cx:(a+c)/2,cy:(b+d)/2,w:c-a,h:d-b,a:0}}
function marco(){if(!CED){ov.hidden=true;return}ov.hidden=false;let h='';
 if(SE.k==='e'){const c=cuadro();if(c){const q=c.L[0].q,uno=c.L.length===1,lk=c.L.some(z=>z.q.e.lk),t=uno?q.e.t:'',top=c.cy-Math.max(c.h,c.w*Math.abs(Math.sin(c.a*A)))/2,ar=top>58;
  h=(uno?'':c.L.map(z=>`<i class="sy" style="left:${z.cx-z.w/2}px;top:${z.cy-z.h/2}px;width:${z.w}px;height:${z.h}px;rotate:${z.m.a}deg"></i>`).join(''))+`<div data-k="sx" class="sx${lk?' lk':''}" style="left:${c.cx-c.w/2}px;top:${c.cy-c.h/2}px;width:${c.w}px;height:${c.h}px;rotate:${c.a}deg">${lk?'':(t==='l'?'':'<b data-a="-1,-1"></b><b data-a="1,-1"></b><b data-a="-1,1"></b><b data-a="1,1"></b>')+(uno?`<b class="ld" data-a="-1,0"></b><b class="ld" data-a="1,0"></b>${/[ifb]/.test(t)?'<b class="ar" data-a="0,-1"></b><b class="ar" data-a="0,1"></b>':''}`:'')+`<b class="gi" data-a="g">${mi('gir')}</b>`}</div><div data-k="sm" class="sm" style="left:${Math.max(62,Math.min(innerWidth-62,c.cx))}px;top:${Math.max(8,Math.min(innerHeight-TAPA-52,ar?top-54:c.cy+c.h/2+(lk?12:54)))}px">${lk?`<button data-m="lk" aria-label="Desbloquear">${mi('can')}</button>`:`<button data-m="dup" aria-label="Duplicar">${mi('dup')}</button><button data-m="bor" aria-label="Eliminar">${mi('bor')}</button>`}</div>`}}
 else if(SE.k==='s'||SE.k==='p'||SE.k==='c'){const e=SE.k==='s'?$(`[data-cs="${SE.ids[0]}"]`,sc()):SE.k==='c'?$('[data-cb]',cap().el):$('#app');if(e){const r=e.getBoundingClientRect(),y=Math.max(r.top,OY),b=Math.min(r.bottom,innerHeight+20),s=SE.k==='s'&&secDe(SE.ids[0]),al=s&&/^(libre|div|cin|cab)$/.test(s.t);h=`<i class="ss" style="left:${r.left}px;top:${r.top}px;width:${r.width}px;height:${r.height}px"></i>${al?`<b class="alt" data-a="h" style="left:${r.left+r.width/2}px;top:${r.bottom}px"></b>`:''}`}}
 pinOv(h+`<div data-k="gu" class="gu">${guias.map(([v,x])=>v?`<i style="left:${x}px;top:0;width:1px;height:100%"></i>`:`<i style="top:${x}px;left:0;height:1px;width:100%"></i>`).join('')}</div><em data-k="sz" class="sz" hidden></em>`)}
const cajon=document.createElement('div'),pinOv=h=>{cajon.innerHTML=h;mezN(ov,cajon)};
/* iguala un árbol con otro, nodo por nodo */
function mezN(a,b){const A=[...a.childNodes],B=[...b.childNodes];for(let i=0;i<Math.max(A.length,B.length);i++){const x=A[i],y=B[i];if(!y)x.remove();else if(!x)a.append(y);else if(x.nodeType!==y.nodeType||x.nodeName!==y.nodeName||(x.dataset&&(x.dataset.k!==y.dataset.k||x.dataset.a!==y.dataset.a||x.dataset.m!==y.dataset.m)))x.replaceWith(y);else if(x.nodeType===3){if(x.data!==y.data)x.data=y.data}else{for(const q of[...x.attributes])if(!y.hasAttribute(q.name))x.removeAttribute(q.name);for(const q of y.attributes)if(x.getAttribute(q.name)!==q.value)x.setAttribute(q.name,q.value);if(x.nodeName!=='svg')mezN(x,y)}}}
const secDe=id=>DOC.p.menu.s.find(s=>s.i===id);
const avisa=()=>{CR.alSel&&CR.alSel({k:SE.k,ids:SE.ids.slice()})};
function elige(k,ids,callado){SE={k:k||'',ids:[].concat(ids||[])};marco();if(!callado)avisa()}
const grupo=id=>{const q=busca(id);return q&&q.e.gr?q.L.filter(e=>e.gr===q.e.gr).map(e=>e.i):[id]};

/* ---------- tocar ---------- */
let ult=0;
function toca(x,y){const H=document.elementsFromPoint(x,y),C=[];let sec=null,con=false,car=false;for(const h of H){const c=h.closest('.ce');if(c){const id=c.dataset.ce,q=busca(id);if(q&&!C.includes(id)&&!con)C.push(id);else if(q&&con&&!C.includes(id))C.push(id);continue}if(h.closest('.ccb'))car=true;if(h.closest('.cc0')&&!h.matches('.cc0')&&!C.length)con=true;const s=h.closest('.cs');if(s&&!sec)sec=s.dataset.cs}
 if(!H.some(h=>h.id==='app'||h.closest&&h.closest('#app'))){return elige('',[])}
 if(car&&!C.some(id=>$(`[data-ce="${id}"]`,cap().el).closest('.cfj')))return elige('c',['ccb']);
 if(con&&C.length&&!(SE.k==='e'))C.length=0;                                                     /* tocó un platillo o un título: es su sección, no el adorno de atrás */
 if(MULTI&&C.length){const g=grupo(C[0]),ya=SE.k==='e'&&g.every(i=>SE.ids.includes(i));return elige('e',ya?SE.ids.filter(i=>!g.includes(i)):[...new Set((SE.k==='e'?SE.ids:[]).concat(g))])}
 if(C.length){const a=SE.k==='e'&&SE.ids.length===1?C.indexOf(SE.ids[0]):-1;if(a>=0){const q=busca(C[a]);if(q&&/[tb]/.test(q.e.t)&&!q.e.ne&&!q.e.lk){CR.alTexto&&CR.alTexto(C[a]);return}if(con&&a===C.length-1&&sec)return elige('s',[sec]);return elige('e',grupo(C[(a+1)%C.length]))}return elige('e',grupo(C[0]))}
 if(S.v==='menu')return sec?elige('s',[sec]):elige('',[]);elige('p',[S.v])}
addEventListener('click',e=>{if(!CED)return;e.preventDefault();e.stopImmediatePropagation();const m=e.target.closest('.sm button');if(m)return CR.alMini&&CR.alMini(m.dataset.m);if(e.target.closest('#ov b')||Date.now()-ult<350)return;toca(e.clientX,e.clientY)},true);
/* mientras se edita, lo de tocar un menú normal no corre */
for(const t of['touchstart','touchend','mousedown','focusin'])addEventListener(t,e=>{if(CED)e.stopPropagation()},true);
document.addEventListener('contextmenu',e=>{if(CED)e.preventDefault()});
/* dejar presionado = elegir varias */
let pre=0,px0=0,py0=0;document.addEventListener('pointerdown',e=>{if(!CED||!e.isPrimary)return;px0=e.clientX;py0=e.clientY;clearTimeout(pre);const c=e.target.closest('.ce');if(c&&!e.target.closest('#ov'))pre=setTimeout(()=>{ult=Date.now();MULTI=true;CR.alVarios&&CR.alVarios(true);elige('e',[...new Set((SE.k==='e'?SE.ids:[]).concat(grupo(c.dataset.ce)))]);setTimeout(()=>{ult=Date.now()},300);try{navigator.vibrate&&navigator.vibrate(8)}catch(_){}},480)},true);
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
  if(sx&&sy){const k=Math.max(.06,1+(sx*lx*c.w+sy*ly*c.h)/(c.w*c.w+c.h*c.h)),ex=c.cx+(-sx*c.w/2)*Math.cos(t)-(-sy*c.h/2)*Math.sin(t),ey=c.cy+(-sx*c.w/2)*Math.sin(t)+(-sy*c.h/2)*Math.cos(t);todos(k,0,ex,ey,0,0);sz=G.m.length===1&&G.m[0].q.e.t==='t'?r1(G.m[0].q.e.z)+'':`${Math.round(c.w*k/u)} × ${Math.round(c.h*k/u)}`}
  else{const m=G.m[0],e=m.q.e;let w=Math.max(14,m.w+sx*lx/u),h=Math.max(6,m.h+sy*ly/u);if(!N(e.gi,0)){const o=org(m.q);if(sx){const p=o.x+(sx>0?m.x+w:m.x+m.w-w)*u,s=cerca(G.sn.X,[p]);if(s){w+=sx*s[0]/u;guias.push([1,s[1]])}}if(sy){const p=o.y+(sy>0?m.y+h:m.y+m.h-h)*u,s=cerca(G.sn.Y,[p]);if(s){h+=sy*s[0]/u;guias.push([0,s[1]])}}}
   const cw=sx*(w-m.w)/2,ch=sy*(h-m.h)/2,nx=m.x+m.w/2+cw*Math.cos(t)-ch*Math.sin(t),ny=m.y+m.h/2+cw*Math.sin(t)+ch*Math.cos(t);if(sx){e.w=r1(w);e.x=r1(nx-w/2)}if(sy){e.h=r1(h);if(e.t==='b')e.r=Math.min(N(e.r,26),h)}e.y=r1(sy?ny-h/2:m.a?ny-m.h/2:m.y);if(sy&&m.a)e.x=r1(nx-m.w/2);sz=`${Math.round(w)} × ${Math.round(h)}`}}
 cancelAnimationFrame(pend);pend=requestAnimationFrame(()=>{if(!G)return;escribe();marco();const s=$('.sz',ov);if(s&&sz){s.hidden=false;s.textContent=sz;s.style.left=x+'px';s.style.top=Math.max(20,y-58)+'px'}orillas(y)})}
/* escala y gira todas las elegidas alrededor de un punto */
function todos(k,da,px1,py1,dx,dy){const u=K*Z,c=Math.cos(da*A),s=Math.sin(da*A);G.m.forEach((m,i)=>{const o=G.c.L[i],e=m.q.e,vx=(o.cx-px1)*k,vy=(o.cy-py1)*k,cx=px1+vx*c-vy*s+dx,cy=py1+vx*s+vy*c+dy,w=m.w*k,h=m.h*k;e.w=r1(w);if(e.t==='t'){e.z=r1(Math.max(5,m.z*k));if(e.cj&&0)e.cj.p*=1}else{e.h=r1(e.t==='l'?m.h0:h);if(e.t==='b')e.z=r1(Math.max(6,m.z*k));if(e.t==='l')e.g=r1(Math.max(.5,m.g*(G.asa?1:k)))}e.x=r1(m.x+m.w/2+(cx-o.cx)/u-w/2);e.y=r1(m.y+m.h/2+(cy-o.cy)/u-(e.t==='l'?m.h:h)/2);if(da)e.gi=r1(((m.a+da)%360+540)%360-180)})}
let orR=0;function orillas(y){cancelAnimationFrame(orR);if(!G||G.tipo!=='m')return;const v=y<46?-6:y>innerHeight-TAPA-46?6:0;if(!v)return;const s=sc(),a=s.scrollTop;s.scrollTop+=v/Z;const d=(s.scrollTop-a)*Z;if(!d)return;if(!G.c.L[0].q.e.fj){G.y-=d;G.c.cy-=d;G.c.L.forEach(z=>{z.cy-=d});G.sn.Y=G.sn.Y.map(q=>q-d)}orR=requestAnimationFrame(()=>mueveG(G.ux,G.uy))}
function acabaG(){if(!G)return;const g=G;G=null;guias=[];cancelAnimationFrame(pend);cancelAnimationFrame(orR);if(!g.mov)return marco();
 /* si quedó encima de otra sección, ahora es de ella: así se queda en su lugar aunque lo de arriba cambie */
 if(g.tipo==='m'&&S.v==='menu'){const L=lugar();g.m.forEach(m=>{const q=busca(m.q.e.i);if(!q||q.e.fj)return;const o=org(q),y=o.y+(N(q.e.y)+m.h/2)*K*Z,d=L.filter(quieta).find(z=>{const r=z.el.getBoundingClientRect();return y>=r.top&&y<r.bottom});if(d&&d.s!==q.s){const r=d.el.getBoundingClientRect();q.e.y=r1(N(q.e.y)+(o.y-r.top)/(K*Z));q.L.splice(q.j,1);d.L.push(q.e)}})}
 dibuja().then(marco);marco();CR.alCambio&&CR.alCambio()}
ov.addEventListener('pointerdown',e=>{if(!CED||!e.isPrimary)return;const a=e.target.closest('b[data-a]'),b=e.target.closest('.sx');if(!a&&!b)return;e.preventDefault();try{ov.setPointerCapture(e.pointerId)}catch(_){}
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

/* ---------- lo que pide la app ---------- */
const arr=()=>lugar();
/* la sección que se está viendo, sin contar lo que tapa el panel */
const quieta=z=>z.el&&!(z.el.classList.contains('stk')&&sc().scrollTop>3);
function aqui(){const y=OY+(innerHeight-TAPA-OY)*.45,T=arr().filter(z=>z.el),F=T.filter(z=>!z.el.classList.contains('stk')&&z.el.offsetHeight>90*K),L=F.length?F:T;return L.find(z=>{const r=z.el.getBoundingClientRect();return y>=r.top&&y<r.bottom})||L.reduce((a,z)=>{const r=z.el.getBoundingClientRect(),d=Math.min(Math.abs(r.top-y),Math.abs(r.bottom-y));return!a||d<a.d?{...z,d}:a},null)}
Object.assign(CR,{
 modo(b){CED=!!b;document.documentElement.classList.toggle('ced',CED);MULTI=false;SE={k:'',ids:[]};escala();if(CAPAS.length)dibuja();marco()},
 sel:()=>({k:SE.k,ids:SE.ids.slice()}),elige,
 varios(b){MULTI=b;if(!b&&SE.k==='e'&&!SE.ids.length)elige('',[])},
 tapa(h){TAPA=h;const s=sc();s.style.scrollPaddingBottom='';let e=$('.cpt',s)||s.firstElementChild;s.style.paddingBottom=CED?Math.round((h+40)/Z)+'px':'';marco()},
 /* deja a la vista lo elegido, arriba del panel */
 vista(){const e=SE.k==='e'?(busca(SE.ids[0])||{}).n:SE.k==='s'?$(`[data-cs="${SE.ids[0]}"]`,sc()):null;if(!e||e.closest('.cfj'))return;const r=e.getBoundingClientRect(),t=OY+50,b=innerHeight-TAPA-30;if(r.top>=t&&r.bottom<=b)return;const d=r.height>b-t?r.top-t:r.bottom>b?r.bottom-b:r.top-t;sc().scrollBy({top:d/Z,behavior:CALMA?'auto':'smooth'})},
 /* capas elegidas (o una por su id) */
 capas:()=>SE.ids.map(busca).filter(Boolean).map(q=>q.e),busca:id=>{const q=busca(id);return q&&{e:q.e,s:q.s,L:q.L,j:q.j,m:q.n?med(q):null}},seccion:id=>secDe(id),
 /* pone capas nuevas en medio de lo que se ve; L trae x,y relativos entre ellas */
 mete(L,donde){const z=donde?arr().find(q=>q.s.i===donde):aqui();if(!z)return[];const r=z.el.getBoundingClientRect(),a=Math.min(...L.map(e=>N(e.y,0))),b=Math.max(...L.map(e=>N(e.y,0)+N(e.h,(e.z||20)*1.3))),ym=(OY+(innerHeight-TAPA-OY)*.45-r.top)/(K*Z),alto=r.height/(K*Z),y0=Math.max(8,Math.min(Math.max(8,alto-(b-a)-8),ym-(b-a)/2)),g=L.length>1?nuevoId('g'):'';const N2=L.map(e=>({...JSON.parse(JSON.stringify(e)),i:nuevoId(),y:r1(N(e.y,0)-a+y0),...(g?{gr:g}:{})}));z.L.push(...N2);elige('e',N2.map(e=>e.i),true);return N2},
 copia(){const o=[],gg={};SE.ids.map(busca).filter(Boolean).forEach(q=>{const c={...JSON.parse(JSON.stringify(q.e)),i:nuevoId(),x:N(q.e.x)+14,y:N(q.e.y)+14};if(c.gr)c.gr=gg[c.gr]=gg[c.gr]||nuevoId('g');q.L.push(c);o.push(c.i)});elige('e',o)},
 quita(){SE.ids.map(busca).filter(Boolean).forEach(q=>{const j=q.L.indexOf(q.e);q.L.splice(j,1)});elige('',[])},
 /* orden: fin = hasta enfrente, ini = hasta atrás, +1 / -1 un paso */
 orden(n){const Q=SE.ids.map(busca).filter(Boolean);(n==='ini'||n===1?Q.reverse():Q).forEach(q=>{const j=q.L.indexOf(q.e);q.L.splice(j,1);q.L.splice(n==='fin'?q.L.length:n==='ini'?0:Math.max(0,Math.min(q.L.length,j+n)),0,q.e)})},
 acomoda(d){const Q=SE.ids.map(busca).filter(Boolean),M=Q.map(med);if(!Q.length)return;const uno=Q.length===1,al=uno?(Q[0].e.fj?cap().el.clientHeight:(caja(Q[0]).offsetHeight))/K:0,X=uno?[0,393]:[Math.min(...M.map(m=>m.x)),Math.max(...M.map(m=>m.x+m.w))],Y=uno?[0,al]:[Math.min(...M.map(m=>m.y)),Math.max(...M.map(m=>m.y+m.h))];
  if(d==='hx'||d==='hy'){const k=d==='hx'?'x':'y',t=d==='hx'?'w':'h',o=Q.map((q,i)=>[q,M[i]]).sort((a,b)=>a[1][k]-b[1][k]);if(o.length<3)return;const ini=o[0][1][k],fin=o[o.length-1][1][k]+o[o.length-1][1][t],li=(fin-ini-o.reduce((a,z)=>a+z[1][t],0))/(o.length-1);let p=ini;o.forEach(([q,m])=>{q.e[k]=r1(p);p+=m[t]+li});return}
  Q.forEach((q,i)=>{const m=M[i];if(d==='i')q.e.x=r1(X[0]);if(d==='c')q.e.x=r1((X[0]+X[1]-m.w)/2);if(d==='d')q.e.x=r1(X[1]-m.w);if(d==='a')q.e.y=r1(Y[0]);if(d==='m')q.e.y=r1((Y[0]+Y[1]-m.h)/2);if(d==='b')q.e.y=r1(Y[1]-m.h)})},
 empuja(x,y){SE.ids.map(busca).filter(Boolean).forEach(q=>{const m=med(q);q.e.x=r1(m.x+x);q.e.y=r1(m.y+y)})},
 medida:()=>{const q=busca(SE.ids[0]);return q?med(q):null},
 /* fijar en la pantalla: se queda quieta al deslizar */
 fija(b){SE.ids.map(busca).filter(Boolean).forEach(q=>{if(!!q.e.fj===b)return;const r=q.el.getBoundingClientRect(),d=(r.top-OY)/(K*Z);q.e.y=r1(N(q.e.y)+(b?d:-d));q.e.fj=b?1:0})},
 pantalla:()=>S.v,
 /* abre otra pantalla para editarla, con un pedido de ejemplo para que se vea llena */
 pant(v){const I=Object.keys(D);if(v!=='menu'&&!cant()){S.c={};S.n={};if(I[3])S.c[I[3]]=1;if(I[4]||I[0])S.c[I[4]||I[0]]=2}S.x.p=S.x.p&&D[S.x.p]?S.x.p:I[3]||I[0];S.x.q=1;if(v==='pagar'&&!S.pay)S.pay='efe';if(v==='listo'){S.no=S.no||214;S.pay=S.pay||'efe';S.srv=S.srv||'rec'}SE={k:'',ids:[]};const L=CAPAS.splice(0);S.v=v;const c=hazCapa(v);CAPAS.push(c);L.forEach(x=>x.el.remove());ponHoja();ponLetras().then(marco);marco();avisa()},
 limpio(){S.c={};S.n={};S.srv=MESA?'aqui':'';S.pay='';S.t={}},
 secciones:()=>DOC.p.menu.s,
 meteSec(t,mas,tras){const L=DOC.p.menu.s,s={i:nuevoId('s'),t,...(mas||{})};if(s.e)s.e=s.e.map(e=>({...e,i:nuevoId()}));let j=tras?L.findIndex(x=>x.i===tras)+1:0;if(!j){const a=aqui();j=a?L.indexOf(a.s)+1:L.length}L.splice(j,0,s);return s},
 mueveSec(id,n){const L=DOC.p.menu.s,i=L.findIndex(s=>s.i===id),j=i+n;if(i<0||j<0||j>=L.length)return false;L.splice(j,0,L.splice(i,1)[0]);return true},
 vaSec(id){const e=$(`[data-cs="${id}"]`,sc());if(!e)return;let h=0;$$('.cs.stk',sc()).forEach(s=>{if(s!==e&&s.compareDocumentPosition(e)&4)h+=s.offsetHeight});const r=e.getBoundingClientRect();sc().scrollTo({top:Math.max(0,(r.top-OY)/Z+sc().scrollTop-h-20),behavior:CALMA?'auto':'smooth'})},
 anima(){$$('.ce',sc()).forEach(n=>{const e=busca(n.dataset.ce);if(e&&SE.ids.includes(e.e.i)){n.classList.remove('ver');void n.offsetWidth;n.classList.add('ver');n.style.animation='none';void n.offsetWidth;n.style.animation='';setTimeout(()=>n.classList.remove('ver'),2600)}})},
 marco});
const st=document.createElement('style');st.textContent=`.ced,.ced body{background:#fff!important}#ov{position:absolute;inset:0;z-index:60;pointer-events:none;overflow:hidden}.ced #app{box-shadow:0 0 0 1px rgba(20,16,40,.12),0 10px 34px rgba(20,16,40,.1)}.ced .ce{pointer-events:auto}.ced .ce *,.ced #app :is(input,textarea){pointer-events:none}.ced .cs-libre:empty{min-height:40px}
#ov .sx,#ov .sy,#ov .ss{position:absolute;box-shadow:0 0 0 1.5px #2b90ff}#ov .sx{pointer-events:auto;touch-action:none;cursor:move}#ov .sx.lk{box-shadow:0 0 0 1.5px #8a8a94}#ov .ss{box-shadow:inset 0 0 0 2.5px #2b90ff;border-radius:2px}#ov .sy{opacity:.6}
#ov b{position:absolute;pointer-events:auto;touch-action:none;width:38px;height:38px;margin:-19px;display:grid;place-items:center}#ov b::after{content:'';width:15px;height:15px;border-radius:50%;background:#fff;box-shadow:0 0 0 1px rgba(20,16,40,.16),0 1px 5px rgba(20,16,40,.28)}#ov b[data-a^="-1"]{left:0}#ov b[data-a^="1"]{left:100%}#ov b[data-a$=",-1"]{top:0}#ov b[data-a$=",1"]{top:100%}#ov b[data-a$=",0"]{top:50%}#ov b[data-a^="0"]{left:50%}#ov b.ld::after{width:7px;height:20px;border-radius:9px}#ov b.ar::after{width:20px;height:7px;border-radius:9px}
#ov b.gi{left:50%;top:calc(100% + 30px)}#ov b.gi::after{display:none}#ov b.gi svg{width:32px;height:32px;padding:7px;border-radius:50%;background:#fff;color:#0b0b0c;box-shadow:0 0 0 1px rgba(20,16,40,.12),0 2px 8px rgba(20,16,40,.2)}#ov b.alt{width:64px;height:36px;margin:-18px -32px}#ov b.alt::after{width:44px;height:8px;border-radius:9px;background:#2b90ff;box-shadow:0 0 0 2px #fff,0 1px 5px rgba(20,16,40,.3)}
#ov .sm{position:absolute;translate:-50% 0;display:flex;pointer-events:auto;border-radius:99px;background:#fff;box-shadow:0 0 0 1px rgba(20,16,40,.1),0 4px 16px rgba(20,16,40,.16);padding:2px}#ov .sm button{width:44px;height:40px;display:grid;place-items:center;color:#0b0b0c}#ov .sm svg{width:20px;height:20px}#ov .sm [data-m=bor]{color:#d70022}
#ov .gu i{position:absolute;background:#ff3d8b}#ov .sz{position:absolute;translate:-50% 0;padding:5px 10px;border-radius:99px;background:#0b0b0c;color:#fff;font:600 13px/1 system-ui;font-style:normal;white-space:nowrap}#ov .sz[hidden]{display:none}`;document.head.append(st);
})();
