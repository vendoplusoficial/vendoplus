const IX={"yo": "<svg viewBox=\"0 0 256 256\" fill=\"currentColor\" aria-hidden=\"true\"><path d=\"M128,16a88.1,88.1,0,0,0-88,88c0,75.3,80,132.17,83.41,134.55a8,8,0,0,0,9.18,0C136,236.17,216,179.3,216,104A88.1,88.1,0,0,0,128,16Zm0,56a32,32,0,1,1-32,32A32,32,0,0,1,128,72Z\"/></svg>", "wa": "<svg viewBox=\"0 0 256 256\" fill=\"currentColor\" aria-hidden=\"true\"><path d=\"M152.58,145.23l23,11.48A24,24,0,0,1,152,176a72.08,72.08,0,0,1-72-72A24,24,0,0,1,99.29,80.46l11.48,23L101,118a8,8,0,0,0-.73,7.51,56.47,56.47,0,0,0,30.15,30.15A8,8,0,0,0,138,155ZM232,128A104,104,0,0,1,79.12,219.82L45.07,231.17a16,16,0,0,1-20.24-20.24l11.35-34.05A104,104,0,1,1,232,128Zm-40,24a8,8,0,0,0-4.42-7.16l-32-16a8,8,0,0,0-8,.5l-14.69,9.8a40.55,40.55,0,0,1-16-16l9.8-14.69a8,8,0,0,0,.5-8l-16-32A8,8,0,0,0,104,64a40,40,0,0,0-40,40,88.1,88.1,0,0,0,88,88A40,40,0,0,0,192,152Z\"/></svg>", "cop": "<svg viewBox=\"0 0 256 256\" fill=\"currentColor\" aria-hidden=\"true\"><path d=\"M192,72V216a8,8,0,0,1-8,8H40a8,8,0,0,1-8-8V72a8,8,0,0,1,8-8H184A8,8,0,0,1,192,72Zm24-40H72a8,8,0,0,0,0,16H208V184a8,8,0,0,0,16,0V40A8,8,0,0,0,216,32Z\"/></svg>", "mira": "<svg aria-hidden=\"true\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 256 256\" fill=\"currentColor\"><path d=\"M248,121.58a15.76,15.76,0,0,1-11.29,15l-.2.06-78,21.84-21.84,78-.06.2a15.77,15.77,0,0,1-15,11.29h-.3a15.77,15.77,0,0,1-15.07-10.67L41,61.41a1,1,0,0,1-.05-.16A16,16,0,0,1,61.25,40.9l.16.05,175.92,65.26A15.78,15.78,0,0,1,248,121.58Z\"/></svg>", "ok": "<svg viewBox=\"0 0 256 256\" fill=\"currentColor\" aria-hidden=\"true\"><path d=\"M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm45.66,85.66-56,56a8,8,0,0,1-11.32,0l-24-24a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35a8,8,0,0,1,11.32,11.32Z\"/></svg>"};
/* Lo común a todas las muestras: carrito, pantallas, animaciones, dirección, pago y ticket. El diseño y el acomodo van en cada página.
   REGLA: nada se vuelve a dibujar completo. pinta() compara (morf) y solo cambia lo que cambió; por eso las fotos no parpadean ni brinca la pantalla. */
const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)];
const S={c:{},srv:'',pay:'',hora:'',cat:'',v:'',x:{},t:{}},V={},TR={},FN={};
let D={},CATS=[],INI='menu',VU=true,MARCA='',MESA=new URLSearchParams(location.search).get('mesa')||'',ED={t:{},i:{},c:{},s:{},f:{},x:{},b:[]},EDI=false,MIOS=null,TEL='';
const f=n=>'$'+Math.round(n).toLocaleString('es-MX'),lim=t=>String(t||'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;');
const cant=()=>Object.values(S.c).reduce((a,b)=>a+b,0),subt=()=>Object.entries(S.c).reduce((a,[k,n])=>a+D[k].p*n,0);
const envio=()=>S.srv==='casa'?35:0;let tot=()=>subt()+envio();
const lin=()=>Object.entries(S.c).filter(([k])=>D[k]).map(([k,q])=>({id:k,q,...D[k]})),de=c=>Object.entries(D).filter(([,p])=>p.k===c).map(([id,p])=>({id,...p}));
let HAY=()=>cant()>0,LT=()=>lin().map(l=>({q:l.q,n:l.n,d:l.d2||'',p:l.p*l.q}));
const SRV={rec:'Paso a recoger',casa:'A domicilio',get aqui(){return MESA?'Mesa '+MESA:'Comer aquí'}},PAY={efe:'Efectivo',tar:'Tarjeta',tra:'Transferencia'},PAYS=[['efe','Efectivo','efe'],['tar','Tarjeta','tar'],['tra','Transferencia','tra']];
const SRVS=[['casa','A domicilio','Llega en 35 minutos'],['rec','Paso a recoger','Listo en 20 minutos']];

/* ---------- fotos ---------- */
/* '@https…' = la foto de un producto del negocio; sin foto, un cuadro con su inicial */
const U=p=>{const j=p.indexOf('@');return j>=0?p.slice(j+1):p+'.webp'},img=(p,q)=>`<img class="${q}${p.includes('@')?' mio':''}" src="${lim(U(p))}" alt="" draggable="false">`;
const cl=(i,q='')=>img('c/'+i,q),ft=(i,q='')=>img('f/'+i,q);
/* las que NO son de un producto (portadas, adornos): se pueden cambiar con el lápiz */
const bn=(p,q='',x='')=>`<img class="${q}${ED.i[p]?' mia':''}" data-b="${p}" src="${lim(ED.i[p]||U(p))}" alt="" draggable="false" ${x}>`,bc=(i,q,x)=>bn('c/'+i,q,x),bf=(i,q,x)=>bn('f/'+i,q,x);
const lista=i=>{i.dataset.ok='1'};
document.addEventListener('load',e=>{if(e.target.tagName==='IMG')lista(e.target)},true);
/* con mal internet una foto puede fallar: se vuelve a pedir sola hasta 5 veces */
document.addEventListener('error',e=>{const i=e.target;if(i.tagName!=='IMG'||/^(data|blob):/.test(i.src))return;i._n=(i._n||0)+1;const u=i.getAttribute('src');if(i._n<6)setTimeout(()=>{if(i.getAttribute('src')===u){i.src='';i.src=u}},400*i._n*i._n)},true);
const fotos=r=>$$('img',r).forEach(i=>{if(i.complete&&i.naturalWidth)lista(i)});
/* las que siguen se bajan con el menú ya a la vista, de una en una, para que el carrito y lo demás abran con foto */
function adelanta(){const h=[];Object.values(D).forEach(p=>{if(p.i&&!p.i.includes('@'))h.push(p.i)});const L=[...new Set($$('script:not([src])').pop().textContent.match(/(?:cl|ft|bc|bf)\('([\w]+)'/g)||[])].map(x=>[/^(cl|bc)/.test(x)?'c/':'f/',x.match(/'(\w+)/)[1]].join('')),cf=$('img[src^="f/"]')&&!$('img[src^="c/"]')?'f/':'c/';h.forEach(i=>L.push(cf+i));let j=0;const s=()=>{if(j>=L.length)return;const i=new Image();i.onload=i.onerror=()=>setTimeout(s,30);i.src=L[j++]+'.webp'};s();s()}

/* ---------- comparar y cambiar solo lo distinto ---------- */
let nuevos=[],idos=[],QUIETO=false;
const llave=e=>{if(e.nodeType!==1)return'';if(e.dataset.k)return e.dataset.k;if(e.id)return'#'+e.id;const a=new Set();if(e.dataset.add)a.add(e.dataset.add);if(e.tagName==='IMG'||e.tagName==='BUTTON')return a.size?e.tagName+[...a][0]:'';for(const x of e.querySelectorAll('[data-add],[data-del]')){a.add(x.dataset.add||x.dataset.del);if(a.size>1)return''}return a.size?[...a][0]:''};
const igual=(a,b)=>a.nodeType===b.nodeType&&a.nodeName===b.nodeName;
function morf(a,b){
 if(a.nodeType===3){if(a.nodeValue!==b.nodeValue){const n=/^\s*[$×]?[\d,.]+\s*$/;if(n.test(a.nodeValue)&&n.test(b.nodeValue)&&a.parentElement)salta(a.parentElement,parseFloat(b.nodeValue.replace(/[^\d.]/g,''))>=parseFloat(a.nodeValue.replace(/[^\d.]/g,''))?1:-1);a.nodeValue=b.nodeValue}return}
 if(a.nodeType!==1||a.dataset.fijo!==undefined)return;
 if(a.namespaceURI.endsWith('svg')){if(a.outerHTML!==b.outerHTML)a.replaceWith(b.cloneNode(true));return}
 for(const {name,value} of [...b.attributes])if(a.getAttribute(name)!==value){if(a.tagName==='IMG'&&name==='src')delete a.dataset.ok;a.setAttribute(name,value)}
 for(const {name} of [...a.attributes])if(!b.hasAttribute(name)&&name!=='data-ok')a.removeAttribute(name);
 if(/^(INPUT|TEXTAREA)$/.test(a.tagName)){if(document.activeElement!==a&&a.value!==(b.getAttribute('value')??b.textContent))a.value=b.getAttribute('value')??b.textContent;return}
 hijos(a,b)}
function hijos(a,b){
 const v=[...a.childNodes].filter(n=>!n._ido),K=new Map(),usa=new Set(),kk=new Map();v.forEach(n=>{const k=llave(n);kk.set(n,k);if(k&&!K.has(k))K.set(k,n)});let p=0;const no=n=>usa.has(n)||kk.get(n);
 const sig=n=>{do n=n.nextSibling;while(n&&n._ido);return n};let cur=a.firstChild;while(cur&&cur._ido)cur=cur.nextSibling;
 for(const n of [...b.childNodes]){
  const k=llave(n);let o=k?K.get(k):null;if(o&&(usa.has(o)||!igual(o,n)))o=null;
  if(!o&&!k){while(p<v.length&&no(v[p]))p++;let q=p;while(q<v.length&&(no(v[q])||!igual(v[q],n)||(n.nodeType===1&&v[q].classList[0]!==n.classList[0])))q++;if(q<v.length)o=v[q];else{q=p;while(q<v.length&&(no(v[q])||!igual(v[q],n)))q++;o=v[q]||null}}
  if(o){usa.add(o);if(o!==cur)a.insertBefore(o,cur);else cur=sig(cur);morf(o,n)}
  else{const c=n;a.insertBefore(c,cur);if(c.nodeType===1)nuevos.push(c)}
 }
 for(const o of v)if(!usa.has(o)){if(o.nodeType===1)idos.push(o);else o.remove()}}
const salta=(e,s)=>{if(QUIETO)return;const c=getComputedStyle(e).display;if(c==='inline'||e.children.length)return;e.animate([{transform:`translate3d(0,${s*55}%,0)`,opacity:0},{transform:'none',opacity:1}],{duration:240,easing:SAL,composite:'add'})};

/* ---------- animar ---------- */
const SAL='cubic-bezier(.22,1,.36,1)',HOJ='cubic-bezier(.32,.72,0,1)',REB='cubic-bezier(.34,1.45,.5,1)',CALMA=matchMedia('(prefers-reduced-motion:reduce)').matches;
const an=(e,k,d,o={})=>e&&!CALMA?e.animate(k,{duration:d,easing:SAL,...o}):null;
/* deja en la pila solo estas pantallas */
const poda=L=>{for(const c of CAPAS.slice(0,-1))if(!L.includes(c.v)){CAPAS.splice(CAPAS.indexOf(c),1);setTimeout(()=>c.el.remove(),520)}};
const pega=e=>{const s=getComputedStyle(e);return/sticky|fixed/.test(s.position)&&s.bottom!=='auto'&&s.top==='auto'};
/* lo que se movió de lugar (porque algo entró o salió arriba) se desliza a su lugar nuevo */
function mide(sc){const m=new Map(),h=sc.clientHeight*1.6;const r=(e,p)=>{for(const c of e.children){if(c._ido||c.namespaceURI.endsWith('svg'))continue;const b=c.getBoundingClientRect();if(b.top>h||b.bottom<-200)continue;m.set(c,b.top);if(p<7)r(c,p+1)}};r(sc,0);return m}
function acomoda(sc,m){const r=(e,d0)=>{for(const c of e.children){if(!m.has(c)||c._ido)continue;const p=getComputedStyle(c).position;if(/sticky|fixed|absolute/.test(p))continue;const dy=m.get(c)-c.getBoundingClientRect().top,x=dy-d0;if(Math.abs(x)>1&&Math.abs(x)<700)c.animate([{transform:`translate3d(0,${x}px,0)`},{transform:'none'}],{duration:300,easing:SAL,composite:'add'});r(c,dy)}};r(sc,0)}
function entra(L){let i=0;for(const e of L){if(!e.isConnected)continue;if(pega(e))an(e,[{transform:'translate3d(0,130%,0)'},{transform:'none'}],380,{easing:HOJ,composite:'add'});else if(e.dataset.sin===undefined)an(e,[{opacity:0,transform:'translate3d(0,14px,0)'},{opacity:1,transform:'none'}],300,{delay:Math.min(i++,8)*28,fill:'backwards',composite:'accumulate'})}}
function sale(L){if(L.length>5||CALMA)return L.forEach(e=>e.remove());for(const e of L){if(pega(e)){e._ido=1;const a=an(e,[{transform:'none'},{transform:'translate3d(0,150%,0)'}],240,{composite:'add',fill:'forwards'});a.onfinish=()=>e.remove();continue}
 const p=e.offsetParent;if(!p){e.remove();continue}const r=[e.offsetTop,e.offsetLeft,e.offsetWidth,e.offsetHeight];e._r=r}
 for(const e of L)if(e._r){const [t,l,w,h]=e._r;e._ido=1;Object.assign(e.style,{position:'absolute',top:t+'px',left:l+'px',width:w+'px',height:h+'px',margin:0,pointerEvents:'none',zIndex:0});an(e,[{opacity:1,transform:'none'},{opacity:0,transform:'translate3d(24px,0,0) scale(.97)'}],190,{fill:'forwards'}).onfinish=()=>e.remove()}}
/* el producto vuela a la bolsa y la bolsa lo recibe */
function toma(b){if(VU===false||CALMA)return null;let e=b,im=b.querySelector('img');for(let i=0;!im&&e&&i<5;i++){e=e.parentElement;if(!e||e.classList.contains('zsc'))break;im=e.querySelector('img')}if(!im||!im.naturalWidth)return null;const r=im.getBoundingClientRect();return{e:im,s:im.currentSrc||im.src,r,q:r.left+r.width/2,w:r.top+r.height/2,foto:/\/f\//.test(im.src)||im.classList.contains('mio')}}
const meta=()=>{const h=innerHeight;return $$('[data-bolsa],[data-go="cart"]',cap().sc).filter(e=>!e._ido).map(e=>[e.querySelector('i,svg')||e,e.getBoundingClientRect(),e]).filter(([,r])=>r.width&&r.bottom>0&&r.top<h).pop()};
let vol=0;function vuela(o){if(!window.brinca&&o.e.isConnected)an(o.e,[{transform:'none'},{transform:'translate3d(0,-14px,0) scale(1.07)'},{transform:'none'}],380,{composite:'add',easing:'cubic-bezier(.3,.7,.4,1)'});const m=meta();if(!m||vol>3)return;const z=Math.min(92,Math.max(56,o.r.width*.5)),d=m[0].getBoundingClientRect(),x=d.left+d.width/2,y=d.top+d.height/2,c=document.createElement('div'),i=new Image();i.src=o.s;c.className='zvu';i.className=o.foto?'r':'';c.style.cssText=`width:${z}px;height:${z}px;left:${o.q-z/2}px;top:${Math.min(innerHeight-40,Math.max(0,o.w))-z/2}px`;c.append(i);document.body.append(c);vol++;const w=Math.min(innerHeight-40,Math.max(0,o.w));
 c.animate([{transform:'none'},{transform:`translate3d(${x-o.q}px,0,0)`}],{duration:520,easing:'cubic-bezier(.3,.2,.6,1)',fill:'forwards'});
 i.animate([{transform:'translate3d(0,0,0) scale(1)',easing:'cubic-bezier(.2,.8,.5,1)'},{transform:`translate3d(0,${Math.min(0,(y-w)*.2)-56}px,0) scale(.9)`,offset:.36,easing:'cubic-bezier(.6,0,.9,.5)'},{transform:`translate3d(0,${y-w}px,0) scale(.26)`}],{duration:520,fill:'forwards'}).onfinish=()=>{c.remove();vol--;an(m[2],[{transform:'scale(1)'},{transform:'scale(1.07)'},{transform:'none'}],260,{composite:'add'})}}

/* ---------- pantallas: cada una es su propia capa; regresar la deja tal como estaba ----------
   SIN animaciones de entrada ni cosas que se muevan solas al deslizar (el usuario: «tiembla la pantalla») */
const CAPAS=[],cap=()=>CAPAS[CAPAS.length-1];
const Y=()=>cap().sc.scrollTop,sube=(y,suave)=>cap().sc.scrollTo({top:y,behavior:suave&&!CALMA?'smooth':'auto'});
function arma(v){const t=document.createElement('template');t.innerHTML=pinCol(V[v]());bloques(t.content,v);textos(t.content);if(EDI&&SEL)marca(t.content);return t.content}
function hazCapa(v){const el=document.createElement('div'),sc=document.createElement('div');el.className='zpg';el.dataset.v=v;sc.className='zsc';sc.append(arma(v));el.append(sc);$('#app').append(el);fotos(sc);sc.addEventListener('pointerdown',()=>{sc._t=1},{passive:true});sc.addEventListener('wheel',()=>{sc._t=1},{passive:true});return{v,el,sc}}
const PASO={lado:[[{transform:'translate3d(100%,0,0)'},{transform:'none'}],[{transform:'none'},{transform:'translate3d(-24%,0,0)'}],380],
 sube:[[{transform:'translate3d(0,100%,0)'},{transform:'none'}],[{transform:'none'},{transform:'scale(.94)'}],440],
 baja:[[{transform:'translate3d(0,-100%,0)'},{transform:'none'}],[{transform:'none'},{transform:'translate3d(0,8%,0)'}],440],
 crece:[[{opacity:0,transform:'scale(.9)'},{opacity:1,transform:'none'}],[{transform:'none'},{transform:'scale(1.05)'}],300],
 gira:[[{transform:'perspective(1100px) rotateY(68deg)',opacity:0},{transform:'perspective(1100px) rotateY(0)',opacity:1}],[{transform:'perspective(1100px) rotateY(0)',opacity:1},{transform:'perspective(1100px) rotateY(-50deg)',opacity:0}],420],
 papel:[[{transform:'translate3d(0,104%,0) rotate(5deg)'},{transform:'none'}],[{transform:'none'},{transform:'scale(.96)'}],480],
 funde:[[{opacity:0},{opacity:1}],null,260]};
function pasa(ab,ar,t,d,fin){const [A,B,ms]=PASO[t]||PASO.lado,vu=k=>d>0?k:[...k].reverse(),o={duration:CALMA?1:d>0?ms:ms*.8,easing:HOJ,fill:'both'};ab.el.style.visibility='';let n=0;const x=ar.el.animate(vu(CALMA?PASO.funde[0]:A),o),L=[x];if(B&&!CALMA)L.push(ab.el.animate(vu(B),o));if(t!=='funde'&&t!=='gira'){const v=document.createElement('div');v.className='zvl';ab.el.append(v);L.push(v.animate(vu([{opacity:0},{opacity:.32}]),o));x.finished.then(()=>v.remove(),()=>v.remove())}
 x.onfinish=()=>{L.forEach(a=>a.cancel());if(d>0&&ab!==cap())ab.el.style.visibility='hidden';fin&&fin()}}
/* la foto que tocaste se vuelve la foto grande de la pantalla que abre (y al regresar vuelve a su lugar) */
const pinto=i=>{try{const c=document.createElement('canvas'),k=Math.min(1,1100/Math.max(i.naturalWidth,i.naturalHeight));c.width=Math.max(1,i.naturalWidth*k);c.height=Math.max(1,i.naturalHeight*k);c.getContext('2d').drawImage(i,0,0,c.width,c.height);return c}catch(e){return null}};
/* la que viaja es un dibujo (canvas) de la que YA se ve: una <img> nueva tarda un instante en salir y parpadeaba. Al llegar, la de verdad ya está debajo, sin desvanecido, y hasta entonces se quita la copia */
function heroe(a,b,ms){if(CALMA||!a||!b||!a.isConnected||!a.naturalWidth)return;const p=a.getBoundingClientRect(),q=b.getBoundingClientRect();if(!p.width||!q.width||p.bottom<0||p.top>innerHeight)return;const c=pinto(a),k=getComputedStyle(b);if(!c)return;c.className='zhe';c.style.cssText=`left:${q.left}px;top:${q.top}px;width:${q.width}px;height:${q.height}px;object-fit:${k.objectFit};object-position:${k.objectPosition};border-radius:${k.borderRadius}`;document.body.append(c);const e=(k.objectFit==='contain'?Math.min:Math.max)(p.width/q.width,p.height/q.height);
 for(const i of[a,b]){i.style.transition='none';i.style.opacity=0}const lista=b.decode?b.decode().catch(()=>{}):Promise.resolve();
 c.animate([{transform:`translate3d(${p.left+p.width/2-q.left-q.width/2}px,${p.top+p.height/2-q.top-q.height/2}px,0) scale(${e})`},{transform:'none'}],{duration:ms||400,easing:HOJ}).onfinish=()=>Promise.race([lista,new Promise(r=>setTimeout(r,900))]).then(()=>{b.dataset.ok='1';for(const i of[a,b])i.style.opacity='';requestAnimationFrame(()=>requestAnimationFrame(()=>{c.remove();for(const i of[a,b])i.style.transition=''}))})}
function ve(v,src){
 if(v===S.v||!V[v])return;const j=CAPAS.findIndex(c=>c.v===v);if(j>=0)return vuelve(j);
 const ab=cap(),a=hazCapa(S.v=v);a.src=src;CAPAS.push(a);const h=src&&$('[data-h]',a.sc);if(h){a.h=1;heroe(src,h)}pasa(ab,a,TR[v]||'lado',1);if(window.luego)luego(true);asoma(a)}
function vuelve(j){const L=CAPAS.splice(j+1),t=L.pop(),a=CAPAS[j];L.forEach(c=>c.el.remove());S.v=a.v;a.el.style.visibility='';cambia(a,1);const h=t.h&&$('[data-h]',t.sc);if(h&&t.src)heroe(h,t.src,320);pasa(a,t,TR[t.v]||'lado',-1,()=>t.el.remove());if(window.luego)luego('atras')}
function atras(){if(CAPAS.length>1)vuelve(CAPAS.length-2)}
/* empezar de cero en otra pantalla, sin nada atrás */
function reinicia(v,t='funde'){const L=CAPAS.splice(0),a=hazCapa(S.v=v);CAPAS.push(a);const u=L.pop();L.forEach(c=>c.el.remove());if(u)pasa(u,a,t,1,()=>u.el.remove());if(window.luego)luego(true);asoma(a)}
/* la primera vez que abren el carrito se asoma lo de abajo, para que se vea que se puede bajar; si ya deslizó, no */
let aso=0;function asoma(a){if(a.v!=='cart'||aso||CALMA)return;aso=1;setTimeout(()=>{const s=a.sc;if(a!==cap()||s._t||s.scrollTop>4||s.scrollHeight-s.clientHeight<110)return;s.scrollTo({top:84,behavior:'smooth'});setTimeout(()=>{if(!s._t)s.scrollTo({top:0,behavior:'smooth'})},640)},900)}
function cambia(a,callado){nuevos=[];idos=[];const m=callado||CALMA?null:mide(a.sc),y=a.sc.scrollTop,q=document.createElement('div');q.append(arma(a.v));hijos(a.sc,q);const mu=nuevos.length+idos.length,I=idos.filter(e=>e.parentElement);if(callado||mu>14)I.forEach(e=>e.remove());else sale(I);if(a.sc.scrollTop!==y)a.sc.scrollTop=y;if(m&&mu&&mu<15)acomoda(a.sc,m);if(!callado)entra(nuevos);fotos(a.sc)}
/* q = al elegir (cómo te llega, cómo pagas, hora…): nada se recorre ni brinca, lo nuevo solo aparece */
function pinta(q){if(!cap())return;if(q){QUIETO=true;try{cambia(cap(),1)}finally{QUIETO=false}nuevos.forEach(e=>e.isConnected&&an(e,[{opacity:0},{opacity:1}],160,{easing:'ease-out'}))}else cambia(cap());if(window.luego)luego(false)}
function suma(id,n=1){S.c[id]=(S.c[id]||0)+n;if(S.c[id]<=0)delete S.c[id]}

document.addEventListener('click',e=>{
 if(EDI&&!ABRE&&edToca(e))return;const b=e.target.closest('[data-go],[data-add],[data-del],[data-set],[data-fn],[data-atras]');if(!b||b.disabled)return;const d=b.dataset;let p=1,o=null;
 if(d.add){if(!/^(cart|listo|pagar)$/.test(S.v))o=toma(b);suma(d.add);S.ult=d.add}if(d.del)suma(d.del,-1);if(d.set){const j=d.set.indexOf(':');S[d.set.slice(0,j)]=d.set.slice(j+1)}
 if(d.fn){p=FN[d.fn](d.v,b)!==false}
 if(d.atras!==undefined)return atras();if(d.go)return ve(d.go);if(p)pinta(d.set||d.fn==='bi');if(o)vuela(o);if(d.add&&window.agrego)agrego(d.add,b)});
/* lo que se toca responde YA que se tocó. Nada de :active: al empezar a deslizar encima de una foto se achicaba y parecía que temblaba (en iPhone solo se aclara: con scale dejaba las letras dobles) */
const IOS=/iP(hone|ad|od)/.test(navigator.userAgent);
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.disabled||EDI)return;const z=Math.max(.92,1-9/Math.max(60,b.offsetWidth));an(b,IOS?[{opacity:1},{opacity:.6,offset:.35},{opacity:1}]:[{scale:1},{scale:z,offset:.35},{scale:1}],220)},true);
document.addEventListener('input',e=>{const k=e.target.dataset.in;if(k){S.t[k]=e.target.value;if(k==='dir')S.t.pos=null}});
/* con el teclado abierto NO se desliza nada (lo pidió el usuario): primero se cierra, con «Listo» o tocando afuera */
const CASI='input,textarea',para=e=>{if(e.cancelable)e.preventDefault()};let dedo=null;
document.addEventListener('focusin',e=>{if(!e.target.matches(CASI))return;document.documentElement.classList.add('zte');document.addEventListener('touchmove',para,{passive:false})});
document.addEventListener('focusout',()=>setTimeout(()=>{const a=document.activeElement;if(a&&a.matches(CASI)&&document.hasFocus())return;document.documentElement.classList.remove('zte');document.removeEventListener('touchmove',para);window.MENU&&MENU.tecla&&MENU.tecla()},0));
const afuera=t=>{const a=document.activeElement;if(a&&a.matches(CASI)&&!t.closest('input,textarea,label,button'))a.blur()};
document.addEventListener('touchstart',e=>{const t=e.touches[0];dedo=[t.clientX,t.clientY]},{passive:true});document.addEventListener('touchend',e=>{const t=e.changedTouches[0];if(dedo&&Math.hypot(t.clientX-dedo[0],t.clientY-dedo[1])<10)afuera(e.target)},{passive:true});document.addEventListener('mousedown',e=>afuera(e.target));
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.tagName==='INPUT')e.target.blur()});
/* lo que queda a la vista arriba del teclado: en iPhone solo lo sabe la página de afuera */
const visto=()=>{try{const v=parent.visualViewport,q=frameElement.getBoundingClientRect();return Math.min(innerHeight,v.height+v.offsetTop-q.top)}catch(e){return(window.visualViewport||{height:innerHeight}).height}};
/* en pantalla completa y con el lápiz: si la lista ya no da más, el dedo no jala la página de atrás */
let FIJA=false,y0=0,x0=0,lis=null;const alto=e=>{for(;e&&e!==document.documentElement;e=e.parentElement)if(e.scrollHeight>e.clientHeight+1&&/auto|scroll/.test(getComputedStyle(e).overflowY))return e;return null};
const inicia=e=>{y0=e.touches[0].clientY;x0=e.touches[0].clientX;lis=alto(e.target)},frena=e=>{if(!e.cancelable||e.touches.length>1||e.target.closest('.xm-m'))return;const d=e.touches[0].clientY-y0;if(Math.abs(e.touches[0].clientX-x0)>Math.abs(d))return;if(!lis||(d>0&&lis.scrollTop<=0)||(d<0&&lis.scrollTop+lis.clientHeight>=lis.scrollHeight-1))e.preventDefault()};
document.addEventListener('focusin',e=>{const i=e.target,c=cap();if(/^(INPUT|TEXTAREA)$/.test(i.tagName)&&c)setTimeout(()=>{const r=i.getBoundingClientRect(),h=visto();if(r.bottom>h-20||r.top<70)c.sc.scrollBy({top:r.top-h*.35,behavior:'smooth'})},320)});
/* buscador: esconde lo que no coincide, sin volver a dibujar */
document.addEventListener('input',e=>{const q=e.target.dataset.bus;if(!q)return;const n=t=>t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,''),t=n(e.target.value);$$(q,cap().sc).forEach(x=>x.style.display=n(x.textContent).includes(t)?'':'none')});
/* orilla de papel roto: polígono siempre igual para la misma semilla */
function roto(s,ar=1,ab=1,n=26,h=9){let r=s*97+13;const z=()=>(r=(r*9301+49297)%233280)/233280,a=[],b=[];for(let i=0;i<=n;i++){const x=(i/n*100).toFixed(1);a.push(`${x}% ${ar?(z()*h).toFixed(1):0}px`);b.unshift(`${x}% calc(100% - ${ab?(z()*h).toFixed(1):0}px)`)}return`clip-path:polygon(${a.concat(b).join(',')})`}

/* ---------- cómo se lo lleva ----------
   El LINK es para pedir a domicilio o pasar a recoger. El CÓDIGO QR de la mesa (?mesa=4) es para comer aquí: ahí no se pregunta nada. SIN iconos (los quitó el usuario). */
const stp=l=>`<button data-del="${l.id}" aria-label="Quitar uno">${ic.menos}</button><b>${l.q||0}</b><button data-add="${l.id}" aria-label="Agregar uno">${ic.mas}</button>`;
/* A domicilio abre SU pantalla (V.dom): la casilla, el alfiler del mapa y la referencia. Queda elegido hasta que la guardan; en el carrito solo sale el renglón con la dirección */
const cual=v=>v==='casa'?'data-fn="casa"':`data-set="srv:${v}"`;
const dir=()=>S.srv==='casa'&&!MESA?`<button class="xdr" data-k="dir" data-fn="casa"><span><b>${lim(S.t.dir)}</b>${(S.t.ref||'').trim()?`<small>${lim(S.t.ref)}</small>`:''}</span><u>Cambiar</u></button>`:'';
FN.casa=()=>{ve('dom');return false};
V.dom=()=>`<section class="xp">${xa('A domicilio')}<div class="xh">¿A dónde te lo llevamos?</div><div class="xd" data-k="dom"><label for="xdi">Dirección</label><input id="xdi" data-in="dir" value="${lim(S.t.dir)}" placeholder="Calle, número y colonia" autocomplete="off" enterkeyhint="done"><button data-go="mapa" aria-label="Ponerla en el mapa">${IX.yo}</button><label for="xre">Referencia</label><input id="xre" data-in="ref" value="${lim(S.t.ref)}" placeholder="Portón, color, piso" autocomplete="off" enterkeyhint="done"></div><button class="xb" data-fn="dom">Guardar dirección</button></section>`;
FN.dom=()=>{if(!(S.t.dir||'').trim())return pide('dom');S.srv='casa';const a=document.activeElement;a&&a.blur();atras();if(window.enCasa)enCasa();return false};
/* para los que lo preguntan desde arriba del menú */
V.como=()=>`<section class="xp">${xa('')}${servicio('<div class="xh">¿Cómo te llega?</div>')}<button class="xb" style="margin-top:22px" data-atras>${S.srv?'Listo':'Ahora no'}</button></section>`;
const servicio=(h,q)=>MESA?`<div class="xme" data-k="mesa">Estás en la <b>mesa ${lim(MESA)}</b></div>`:`${h}<div class="${q||'xse'}" data-k="srv">${SRVS.map(([v,n,d])=>`<button class="${S.srv===v?'si on':''}" ${cual(v)} aria-pressed="${S.srv===v}"><span>${n}<small>${d}</small></span></button>`).join('')}</div>${dir()}`;
/* arriba en el menú: domicilio | recoger, para los que lo piden desde el inicio */
const arriba=(q='xsg')=>MESA?`<div class="${q} una"><button class="si on">Mesa ${lim(MESA)}</button></div>`:`<div class="${q}">${SRVS.map(([v,n])=>`<button class="${S.srv===v?'si on':''}" ${cual(v)}>${n}</button>`).join('')}</div>`;
const pagos=q=>`<div class="${q||'xpa'}" data-k="pay">${PAYS.map(([v,n,i])=>`<button class="${S.pay===v?'si on':''}" data-set="pay:${v}" aria-pressed="${S.pay===v}">${ic[i]}<span>${n}</span></button>`).join('')}</div>`;
/* lo que falta se señala: baja hasta ahí y se mueve tantito */
function pide(k){const s=cap().sc,e=k==='dom'?$('[data-k="dom"]',s):$(`[data-k="${k}"],[data-set^="${k}:"]`,s);if(!e)return false;const c=e.matches('button')?e.parentElement:e,r=c.getBoundingClientRect();if(r.top<80||r.bottom>s.clientHeight-90)s.scrollBy({top:r.top-s.clientHeight*.3,behavior:'smooth'});setTimeout(()=>{an(c,[0,-9,8,-6,4,0].map(x=>({transform:`translate3d(${x}px,0,0)`})),420,{easing:'ease-out',composite:'add'});const i=k==='dom'&&$('input',c);if(i)i.focus({preventScroll:true})},r.top<80||r.bottom>s.clientHeight-90?380:0);return false}
FN.fin=()=>{if(!HAY())return false;if(!MESA){if(!S.srv)return pide('srv');if(S.srv==='casa'&&!(S.t.dir||'').trim())return FN.casa();if(S.srv==='rec'&&!S.hora&&$('[data-set^="hora:"]',cap().sc))return pide('hora')}if(!S.pay)return pide('pay');ve('pagar');return false};
let INIF=()=>INI;FN.otra=()=>{S.c={};INI=INIF();S.pay=S.hora='';S.t={};S.x=window.X0?X0():{};S.srv=MESA?'aqui':'';reinicia(INI);return false};
FN.listo=()=>{if(S.pay==='tar'){const m=$('[data-tj="n"]').value.replace(/\D/g,'').length<13?'n':!/^\d\d\/\d\d$/.test($('[data-tj="v"]').value)?'v':$('[data-tj="c"]').value.length<3?'c':'';if(m){const i=$(`[data-tj="${m}"]`);an(i.closest('label'),[0,-8,7,-5,3,0].map(x=>({transform:`translate3d(${x}px,0,0)`})),400,{easing:'ease-out'});i.focus();return false}}if(S.pay==='efe'&&!(S.t.con>=tot()))return pide('con');S.no=Math.floor(100+Math.random()*800);reinicia('listo','sube');return false};
FN.bi=v=>{S.t.con=+v;$$('[data-in="con"]').forEach(i=>i.value='')};FN.ej=()=>{[['n','4242 4242 4242 4242'],['v','12/30'],['c','123'],['t','Ana Prueba']].forEach(([k,v])=>{const i=$(`[data-tj="${k}"]`);i.value=v;i.dispatchEvent(new Event('input',{bubbles:true}))});return false};
FN.cop=(v,b)=>{navigator.clipboard&&navigator.clipboard.writeText('000000000000000000').catch(()=>{});b.lastElementChild.textContent='Copiada';return false};
/* ---------- pagar: hasta el final. Muestra: nada de lo escrito se manda ni se guarda ---------- */
const xa=t=>`<div class="xa"><button data-atras aria-label="Regresar">${ic.at}</button><span>${t}</span></div>`;
V.pagar=()=>{const T=tot();if(S.pay==='tar')return`<section class="xp">${xa('Tarjeta')}<div class="xh">Paga ${f(T)}</div><div class="xtj" data-fijo><div class="a"><i></i><b data-ve="n">•••• •••• •••• ••••</b><span data-ve="t">TU NOMBRE</span><em data-ve="v">MM/AA</em></div><div class="b"><u></u><b data-ve="c">•••</b></div></div>
<div class="xca" data-fijo><label>Número de tarjeta<input data-tj="n" inputmode="numeric" autocomplete="off" maxlength="19" placeholder="0000 0000 0000 0000"></label><div><label>Vence<input data-tj="v" inputmode="numeric" autocomplete="off" maxlength="5" placeholder="MM/AA"></label><label>CVC<input data-tj="c" inputmode="numeric" autocomplete="off" maxlength="4" placeholder="123"></label></div><label>Nombre en la tarjeta<input data-tj="t" autocomplete="off" maxlength="26" placeholder="Como aparece en ella"></label></div><p class="xn">Es una muestra: no pongas tu tarjeta de verdad. <button data-fn="ej">Usar una de ejemplo</button></p><button class="xb" data-fn="listo">Pagar ${f(T)}</button></section>`;
 if(S.pay==='tra')return`<section class="xp">${xa('Transferencia')}<div class="xh">Transfiere ${f(T)}</div><div class="xda"><div><small>CLABE de ejemplo</small><b>0000 0000 0000 0000 00</b></div><div><small>A nombre de</small><b>${lim(MARCA)}</b></div><div><small>Concepto</small><b>Tu nombre</b></div><button data-fn="cop">${IX.cop}<span>Copiar CLABE</span></button></div><p class="xn">Cuando la hagas, avísanos aquí. El comprobante va en el mismo WhatsApp que tu ticket.</p><button class="xb" data-fn="listo">Ya transferí</button></section>`;
 const B=[...new Set([T,Math.ceil(T/50)*50,Math.ceil(T/100)*100,200,500,1000].filter(x=>x>=T))].sort((a,b)=>a-b).slice(0,4),c=S.t.con>=T?S.t.con:0;return`<section class="xp">${xa('Efectivo')}<div class="xh">¿Con cuánto pagas?</div><div class="xbi" data-k="con">${B.map(x=>`<button class="${c===x?'si':''}" data-fn="bi" data-v="${x}">${x===T?'Exacto':f(x)}</button>`).join('')}</div><label class="xot">Otra cantidad<input data-in="con" inputmode="numeric" autocomplete="off" placeholder="$"></label><div class="xcm"><span>Tu total</span><b>${f(T)}</b><span>${MESA?'Tu cambio, en la mesa':S.srv==='casa'?'Te llevamos de cambio':'Tu cambio'}</span><b data-cambio>${c?f(c-T):'—'}</b></div><button class="xb" data-fn="listo">Confirmar pedido</button></section>`};
document.addEventListener('input',e=>{const i=e.target,k=i.dataset.tj;if(i.dataset.in==='con'){const n=+i.value.replace(/\D/g,'');S.t.con=n>=tot()?n:0;$$('.xbi .si').forEach(b=>b.classList.remove('si'));$('[data-cambio]').textContent=n>=tot()?f(n-tot()):'—';return}if(!k)return;let v=i.value;if(k!=='t')v=v.replace(/\D/g,'');if(k==='n')v=v.slice(0,16).replace(/(.{4})(?=.)/g,'$1 ');if(k==='v')v=v.slice(0,4).replace(/^(\d\d)(?=\d)/,'$1/');i.value=v;$(`[data-ve="${k}"]`).textContent=k==='c'?'•'.repeat(v.length)||'•••':k==='n'?v.replace(/\d(?=(\s?\d){4})/g,'•')||'•••• •••• •••• ••••':v.toUpperCase()||(k==='t'?'TU NOMBRE':'MM/AA')});
document.addEventListener('focusin',e=>{const t=$('.xtj');if(t&&e.target.dataset&&e.target.dataset.tj)t.classList.toggle('v',e.target.dataset.tj==='c')});
/* ---------- el ticket: se ve en pantalla y se manda por WhatsApp para que empiecen a preparar ---------- */
const donde=()=>MESA?'Mesa '+MESA:S.srv==='casa'?`A domicilio: ${(S.t.dir||'').trim()}${S.t.ref?` (${S.t.ref.trim()})`:''}`:'Paso a recoger'+(S.hora?', '+S.hora:'');
const como=()=>PAY[S.pay]+(S.pay==='efe'&&S.t.con>tot()?`, paga con ${f(S.t.con)}`:'');
const TK=(q='xb')=>`<div class="xt" data-noe><div class="xt-h"><b>Ticket ${S.no}</b><span>${lim(MARCA)}</span></div>${LT().map(l=>`<div><span>${l.q} ${lim(l.n)}${l.d?`<small>${lim(l.d)}</small>`:''}</span><span>${f(l.p)}</span></div>`).join('')}${envio()?`<div><span>Envío</span><span>${f(envio())}</span></div>`:''}<div class="xt-t"><span>Total</span><span>${f(tot())}</span></div><p>${lim(donde())}<br>${lim(como())}</p></div><p class="xw-p">Envía tu ticket por WhatsApp para que empiecen a preparar tu orden.</p><button class="xw" data-fn="wa">${IX.wa}Enviar ticket</button><button class="xo" data-fn="otra">Pedir otra cosa</button>`;
FN.wa=()=>{const p=S.t.pos,t=[`*Pedido ${S.no}* · ${MARCA}`,'',...LT().map(l=>`${l.q} x ${l.n}${l.d?` (${l.d})`:''}  ${f(l.p)}`),...(envio()?[`Envío  ${f(envio())}`]:[]),`*Total ${f(tot())}*`,'',donde(),...(p&&S.srv==='casa'?[`https://maps.google.com/?q=${p.lat},${p.lng}`]:[]),'Pago: '+como()+(S.pay==='efe'&&S.t.con>tot()?` (cambio ${f(S.t.con-tot())})`:'')].join('\n');window.open(`https://wa.me/${TEL}?text=${encodeURIComponent(t)}`,'_blank','noopener');return false};

/* ---------- la dirección en el mapa: se arrastra y el alfiler se queda en medio ---------- */
TR.mapa='sube';TR.pagar=TR.dom=TR.como='lado';let MAPA=null;
V.mapa=()=>`<section class="xm"><div class="xm-m" data-fijo></div><div class="xm-p" data-fijo><i></i><b>${IX.yo}</b></div><button class="xm-x" data-atras aria-label="Cerrar">${ic.x||ic.at}</button><button class="xm-y" data-fn="yo" aria-label="Usar mi ubicación">${IX.mira}</button><div class="xm-c"><b data-calle data-fijo>Arrastra el mapa hasta tu puerta</b><button class="xb" data-fn="aqui">Aquí es</button><small>Mapa © OpenStreetMap</small></div></section>`;
const pideJs=u=>new Promise((a,b)=>{if(window.L)return a();const s=document.createElement('script');s.src=u;s.onload=a;s.onerror=b;document.head.append(s)});
async function mapaPon(sc){const di=t=>{const e=$('[data-calle]',sc);if(e)e.textContent=t},pin=$('.xm-p',sc),B='mapa';let n=0;const st={p:S.t.pos,d:S.t.pos?S.t.dir:''};MAPA=st;if(!$('#zlf')){const l=document.createElement('link');l.id='zlf';l.rel='stylesheet';l.href=B+'.css?v=194';document.head.append(l)}
 try{await pideJs(B+'.js?v=194')}catch(e){return di('No se pudo abrir el mapa. Escribe tu dirección.')}if(!sc.isConnected)return;await new Promise(r=>setTimeout(r,460));
 const m=st.m=L.map($('.xm-m',sc),{zoomControl:false,attributionControl:false}).setView(st.p||[19.4326,-99.1332],st.p?18:12);L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19}).addTo(m);
 const busca=async()=>{const c=m.getCenter(),k=++n;st.p={lat:+c.lat.toFixed(6),lng:+c.lng.toFixed(6)};if(m.getZoom()<14){st.d='';return di('Acércate con dos dedos hasta ver tu calle')}di('Buscando la calle…');await new Promise(r=>setTimeout(r,450));if(k!==n)return;try{const j=await(await fetch(`https://nominatim.openstreetmap.org/reverse?format=jsonv2&zoom=18&accept-language=es&lat=${st.p.lat}&lon=${st.p.lng}`)).json(),a=j.address||{};if(k!==n)return;st.d=[[a.road,a.house_number].filter(Boolean).join(' '),a.neighbourhood||a.suburb||a.quarter,a.city||a.town||a.village].filter(Boolean).join(', ');di(st.d||'Aquí no sale el nombre de la calle')}catch(e){if(k===n)di('Aquí no sale el nombre de la calle')}};
 m.on('movestart',()=>{n++;pin.classList.add('alto')});m.on('moveend',()=>{pin.classList.remove('alto');busca()});if(!st.p)FN.yo(1)}
FN.yo=c=>{navigator.geolocation&&navigator.geolocation.getCurrentPosition(p=>{MAPA&&MAPA.m&&MAPA.m.setView([p.coords.latitude,p.coords.longitude],18,{animate:false})},()=>{if(c!==1){const e=$('[data-calle]');if(e)e.textContent='Prende la ubicación de tu celular o arrastra el mapa'}},{enableHighAccuracy:true,timeout:9000});return false};
FN.aqui=()=>{if(MAPA&&MAPA.m&&!MAPA.d&&MAPA.m.getZoom()<14){MAPA.m.setZoom(17);return false}if(MAPA&&MAPA.p&&MAPA.d){S.t.dir=MAPA.d;S.t.pos=MAPA.p}atras();return false};
/* mapita quieto con el punto de entrega (para la pantalla de pagar); se toca y abre el grande */
async function miniMapa(e){if(!e||!S.t.pos)return;const p=S.t.pos;if(!$('#zlf')){const l=document.createElement('link');l.id='zlf';l.rel='stylesheet';l.href='mapa.css?v=194';document.head.append(l)}try{await pideJs('mapa.js?v=194')}catch(x){return}if(!e.isConnected)return;if(!e._m){e._m=L.map(e,{zoomControl:false,attributionControl:false,dragging:false,touchZoom:false,doubleClickZoom:false,scrollWheelZoom:false,boxZoom:false,keyboard:false,tap:false,fadeAnimation:false}).setView(p,16);L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19}).addTo(e._m);setTimeout(()=>e.isConnected&&e._m.invalidateSize(false),480)}else e._m.setView(p,16,{animate:false})}
const ve0=ve;ve=function(v,s){ve0(v,s);if(v==='mapa'&&S.v==='mapa')mapaPon(cap().sc)};

/* ---------- editar (lo maneja la app desde afuera: window.MENU) ---------- */
let FUENTE='',CSS0='';const PROD=()=>{const s=new Set();Object.values(D).forEach(p=>[p.n,p.d,p.a,p.m].forEach(x=>x&&s.add(String(x).trim())));return s};
/* el nombre del negocio va en TODOS los diseños en cuanto lo tienen; si no, se queda el de muestra. ALIAS = otras formas en que sale escrito */
const NOM={o:'',n:''},conNom=t=>NOM.n?[NOM.o,...(window.ALIAS||[])].reduce((x,o)=>x.split(o).join(NOM.n),t):t;
function ponNom(){NOM.n=((MIOS&&MIOS.marca)||NEG.nombre||'').trim().slice(0,40);MARCA=NOM.n||NOM.o}
function textos(r){if(NOM.n)$$('input[placeholder]',r).forEach(i=>i.placeholder=conNom(i.placeholder));const P=EDI&&PROD(),w=document.createTreeWalker(r,4),L=[];while(w.nextNode())L.push(w.currentNode);for(const n of L){const o=n.nodeValue.trim(),p=n.parentElement;if(!o||(p&&p.closest('.zb')))continue;const suyo=NOM.n&&(o===NOM.o||(window.ALIAS||[]).includes(o)),cn=conNom(o),q=!suyo&&ED.t[o]!==undefined?ED.t[o]:cn!==o?cn:undefined;if(q!==undefined)n.nodeValue=n.nodeValue.replace(o,()=>q);if(suyo&&p&&!p.closest('.xt')){const q0=(o.length+3)/cn.length,z=Math.min(1,p.matches('.v')?Math.max(.34,q0*.82):p.matches('h1,h2')?Math.max(.62,Math.sqrt(q0)):Math.max(.7,q0));if(z<1){const x=document.createElement('e-t');x.style.fontSize=`max(13px,${z.toFixed(2)}em)`;n.replaceWith(x);x.append(n)}continue}
 const st=esti(ED.s[o]),ed=EDI&&!P.has(o)&&/[a-záéíóúñ]/i.test(o)&&FUENTE.includes(o);if((!st&&!ed)||!p||p.closest('svg,[data-noe]'))continue;
 if(!st&&p.childNodes.length===1)p.dataset.e=o;else{const s=document.createElement('e-t');if(ed)s.dataset.e=o;if(st)s.style.cssText=st;n.replaceWith(s);s.append(n)}}}
/* tocar con el lápiz: un texto, una foto, algo agregado o un platillo. Se avisa a la app, que enseña sus opciones en el panel de la derecha */
function edToca(e){const t=e.target,x=t.closest('[data-e]'),b=t.closest('img[data-b]'),z=t.closest('.zb'),de=z&&z.dataset.zb,M=window.MENU,di=(k,v,y)=>{e.preventDefault();e.stopPropagation();SEL=v;marca();M.toca&&M.toca(k,v,y,de)};BOT=null;if(x){const k=x.dataset.e;BOT=x.closest('[data-go],[data-fn],[data-set],[data-atras]');if(de)BOT=null;di('t',k,ED.t[k]!==undefined?ED.t[k]:x.textContent.trim());const r=x.getBoundingClientRect();if(r.top<20||r.bottom>innerHeight*.42)aLaVista(x);return true}
 if(b){di('i',b.dataset.b,!!ED.i[b.dataset.b]);return true}
 if(z){di('b','§'+de);return true}
 if(!t.closest('img')&&!t.closest('button,input,label')){const h=document.elementsFromPoint(e.clientX,e.clientY),y=h.findIndex(q=>q.matches('img[data-b]')),w=h[y];if(w&&!h.slice(0,y).some(q=>q.matches('img'))){di('i',w.dataset.b,!!ED.i[w.dataset.b]);return true}}
 if(t.closest('img')||PROD().has(t.textContent.trim())){e.preventDefault();SEL='';marca();M.toca&&M.toca('p');return true}return false}
const hsl=h=>{const [r,g,b]=[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255),M=Math.max(r,g,b),m=Math.min(r,g,b);return[M-m,(M+m)/2]};
const todo=()=>{document.documentElement.classList.toggle('zed',EDI);CAPAS.forEach(c=>c.v==='mapa'||cambia(c,1))};
window.MENU={toca:null,
 editar(b){EDI=!!b;SEL='';marca();todo()},
 mesa(n){MESA=n?String(n):'';FN.otra()},
 /* L = productos del negocio [{id,n,p,d,k,img}] o null para los de prueba */
 productos(L,marca){if(!MENU.d0)MENU.d0={D,CATS};if(L&&L.length){MIOS={marca};D={};L.forEach(p=>{D['x'+p.id]={k:p.k||'Menú',n:p.n,p:+p.p||0,d:p.d||'',i:'@'+(p.img||inicial(p.n)),...(window.MIO?MIO(p):{})}});const c=[...new Set(Object.values(D).map(p=>p.k))];CATS=Array.isArray(MENU.d0.CATS[0])?c.map((n,j)=>window.CAT?CAT(n,de(n),j):[n,de(n)[0].i,de(n)[0].i]):c}else{MIOS=null;({D,CATS}=MENU.d0)}ponNom();S.cat='';if(window.PON)PON(!!MIOS);FN.otra()},
 set tel(t){TEL=String(t||'').replace(/\D/g,'')}};

/* ---------- lo que se agrega con el lápiz: banners, textos y secciones (30 dic, lo pidió el usuario) ----------
   Cada página dice en window.ZV qué partes tiene cada pantalla y entre ellas caben los agregados:
     ZV = { menu:[[nombre, selector, tipo, relleno de su caja, color de letra ahí], …] }
     tipo: f = va fijo arriba (nada antes) · o = se puede ocultar · c = categoría (su nombre es su título) · p = un platillo (en la lista salen juntos) · g = llega hasta la siguiente igual · m = aquí empieza la comida
   Un agregado: { i:'b1', t:tipo, v:pantalla, d:después de cuál parte ('' = hasta arriba), a:'c'|'d', k:color de fondo }. Sus textos y fotos van con los demás, en ED.t / ED.i, con la llave §b1.a */
const LET=[['Figtree','300 900','dab710cf2',0.442,0.588],['Outfit','100 900','357083765',0.444,0.582],['Jost','100 900','35841fe72',0.423,0.57],['Nunito Sans','200 1000','2a8836680',0.435,0.601],['Rubik','300 900','f673d8546',0.455,0.58],['Bodoni Moda','400 900','aad168b2d',0.452,0.631],['Young Serif','100 900','8cf70a5e0',0.495,0.697],['Besley','100 900','acc645025',0.531,0.766],['Shippori Mincho','100 900','0a9680e81',0.485,0.697],
 ['Barlow Condensed','100 900','7f84396d1',0.379,0.434],['Fira Sans Extra Condensed','100 900','87b7749e5',0.38,0.451],['Rubik Mono One','100 900','443c7e924',0.85,0.85],['Permanent Marker','100 900','db42b45f1',0.504,0.624],['Sedgwick Ave Display','100 900','6c8c5046a',0.433,0.551],['Yellowtail','100 900','44d54ff73',0.34,0.579],['Grand Hotel','100 900','ad08f8a4d',0.305,0.474]];
/* ancho de las que ya traen los diseños y no están arriba: así la letra nueva se ajusta y nada se sale */
const ANCHO={'Inter':[0.482,0.614],'Host Grotesk':[0.472,0.584],'Hanken Grotesk':[0.454,0.568],'Zen Kaku Gothic New':[0.446,0.582],'Fira Sans Condensed':[0.41,0.485]};
const HEX=/^#[0-9a-f]{6}$/i,esc=t=>t.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'),h6=h=>h.length===4?'#'+[...h.slice(1)].map(x=>x+x).join(''):h,clara=h=>{const [r,g,b]=[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));return r*.299+g*.587+b*.114>150};
let SEL='',BOT=null,ABRE=false,BASE=null;
/* de la hoja original: la letra de los textos, las de los títulos, el fondo, el color de la letra y el de los botones */
function base(){if(BASE)return BASE;const c=CSS0,u=(x,r)=>(c.match(r)||[])[x]||'',b=u(0,/body\{[^}]*\}/),raw=(k,z)=>{let v=((z||b).match(new RegExp(`(?:^|[;{])${k}:(#[0-9a-f]{3,6}|var\\(--\\w+\\))`,'i'))||[])[1]||'';const w=v.match(/var\((--\w+)\)/);return w?(c.match(new RegExp(`${w[1]}:(#[0-9a-f]{3,6})`,'i'))||[])[1]||'':v};
 const cu=(b.match(/font:[^;}]*?\/[\d.]+ '?([A-Z][^',;}]*)/)||[])[1]||'',F=[...new Set([...document.querySelectorAll('style:not([id])')].map(s=>s.textContent).join('').match(/font-family:'[^']+'/g)||[])].map(x=>x.slice(13,-1)).filter(x=>x!==cu&&x!=='Yuji Boku');
 return BASE={cu,ti:F,bg:raw('background'),tx:raw('color'),xb:raw('--xb',u(0,/:root\{[^}]*\}/))}}
function paleta(){const B=base(),n={},L=[],sat=h=>{const [s]=hsl(h6(h));return s>.16};(CSS0.replace(/\.po[\s{.][^}]*}/g,'').match(/#[0-9a-f]{6}\b/gi)||[]).forEach(h=>{h=h.toLowerCase();if(sat(h))n[h]=(n[h]||0)+1});
 const xb=B.xb&&h6(B.xb).toLowerCase(),bg=B.bg&&h6(B.bg).toLowerCase(),pon=(k,v,t)=>L.push({k,v,n:t});
 if(bg&&n[bg])pon(bg,bg,/\.zpg\{[^}]*url\(/.test(CSS0)?'Principal':'Fondo');else if(bg)pon('bg',bg,'Fondo');delete n[bg];if(xb&&n[xb]){pon(xb,xb,'Botones');delete n[xb]}else if(xb)pon('xb',xb,'Botones');if(B.tx&&!n[h6(B.tx).toLowerCase()])pon('tx',h6(B.tx).toLowerCase(),'Letra');
 Object.entries(n).sort((a,b)=>b[1]-a[1]).slice(0,3).forEach(([h],i)=>pon(h,h,'Detalle '+(i+1)));return L}
/* los colores se cambian de una sola pasada: si no, uno recién puesto se volvía a cambiar */
const pinCol=s=>s.replace(/#[0-9a-f]{6}(?![0-9a-f])/gi,m=>{const v=ED.c[m.toLowerCase()];return HEX.test(v||'')?v:m});
function hoja(){const B=base(),c=ED.c;let s=pinCol(CSS0);const p=(k,raw,q)=>{if(raw&&HEX.test(c[k]||''))s=s.replace(new RegExp(`(${q}):${esc(raw)}(?![0-9a-f])`,'gi'),(m,a)=>a+':'+c[k])};
 p('bg',B.bg,'background|--xf');p('xb',B.xb,'background|--xb');p('tx',B.tx,'(?:[;{\\s])color|^color|--xt|--t');
 const L=n=>LET.find(l=>l[0]===n),cam=(de,a)=>{s=s.replace(new RegExp(`(['"]?)${esc(de)}\\1(?=\\s*[,;}])`,'g'),a)};if(L(ED.f.t))B.ti.forEach(x=>cam(x,'zT'));if(L(ED.f.p))cam(B.cu,'zP');if(L(ED.f.t))s+='h1,h2,h3,.zb h2{font-family:zT!important}';return s}
const cara=(n,l,z)=>`@font-face{font-family:${n};font-weight:${l[1]};font-display:block;src:url(l/${l[2]}.woff2) format('woff2')${z?`;size-adjust:${z}%`:''}}`;
/* si la letra nueva es más ancha que la del diseño, se achica sola */
function caras(){const B=base(),L=n=>LET.find(l=>l[0]===n),w=n=>{const l=L(n);return l?[l[3],l[4]]:ANCHO[n]||[.45,.62]},z=(de,a)=>{const q=w(de);return Math.round(Math.max(.5,Math.min(1.22,q[0]/a[3],q[1]/a[4]))*100)},o=[],t=L(ED.f.t),p=L(ED.f.p);if(t)o.push(cara('zT',t,z(B.ti[0]||B.cu,t)));if(p)o.push(cara('zP',p,z(B.cu,p)));
 [...new Set(Object.values(ED.s).map(x=>x&&x.f))].forEach(n=>{const l=L(n);if(l)o.push(cara('zL'+LET.indexOf(l),l,z(B.cu,l)))});return o.join('')}
function viste(){const s=hoja(),c=caras(),e=$('#zcs');let k=$('#zfo');if(!k){k=document.createElement('style');k.id='zfo';document.head.append(k)}const nuevo=k.textContent!==c;if(nuevo)k.textContent=c;if(e.textContent!==s)e.textContent=s;return nuevo&&c?Promise.race([Promise.all([...c.matchAll(/font-family:(z\w+)/g)].map(m=>document.fonts.load('20px '+m[1]).catch(()=>{}))),new Promise(r=>setTimeout(r,1200))]):Promise.resolve()}
/* tamaño, color y letra de UN texto */
const esti=s=>{if(!s)return'';const o=[],z=Math.max(-5,Math.min(8,+s.z||0)),l=LET.findIndex(x=>x[0]===s.f);if(z)o.push(`font-size:${Math.pow(1.12,z).toFixed(3)}em`);if(HEX.test(s.c||''))o.push('color:'+s.c);if(l>=0)o.push('font-family:zL'+l);return o.join(';')};
const zt=(b,k,d,g='p')=>{const q=`§${b.i}.${k}`,v=ED.t[q]!==undefined?ED.t[q]:d,s=esti(ED.s[q]);if(!EDI&&!v.trim())return'';return`<${g} data-e="${q}">${s?`<e-t style="${s}">${lim(v)}</e-t>`:lim(v)}</${g}>`};
const zf=(b,j='')=>{const q=`§${b.i}.f${j}`,L=Object.values(D).filter(p=>p.i),n=(+b.i.slice(1)||0)+(+j||0)*2;return`<img data-b="${q}" class="${ED.i[q]?'mia':''}" src="${lim(ED.i[q]||(L.length?U('f/'+L[n%L.length].i):`f/${(window.ZG||['mesa2'])[n%(window.ZG||[1]).length]}.webp`))}" alt="" draggable="false">`};
const ZI={reloj:'M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm56,112H128a8,8,0,0,1-8-8V72a8,8,0,0,1,16,0v48h48a8,8,0,0,1,0,16Z',ig:'M176,24H80A56.06,56.06,0,0,0,24,80v96a56.06,56.06,0,0,0,56,56h96a56.06,56.06,0,0,0,56-56V80A56.06,56.06,0,0,0,176,24ZM128,176a48,48,0,1,1,48-48A48.05,48.05,0,0,1,128,176Zm60-96a12,12,0,1,1,12-12A12,12,0,0,1,188,80Zm-28,48a32,32,0,1,1-32-32A32,32,0,0,1,160,128Z',
 fb:'M232,128a104.16,104.16,0,0,1-91.55,103.26,4,4,0,0,1-4.45-4V152h24a8,8,0,0,0,8-8.53,8.17,8.17,0,0,0-8.25-7.47H136V112a16,16,0,0,1,16-16h16a8,8,0,0,0,8-8.53A8.17,8.17,0,0,0,167.73,80H152a32,32,0,0,0-32,32v24H96a8,8,0,0,0-8,8.53A8.17,8.17,0,0,0,96.27,152H120v75.28a4,4,0,0,1-4.44,4A104.15,104.15,0,0,1,24.07,124.09c2-54,45.74-97.9,99.78-100A104.12,104.12,0,0,1,232,128Z',tt:'M232,80v40a8,8,0,0,1-8,8,103.25,103.25,0,0,1-48-11.71V156a76,76,0,0,1-152,0c0-36.9,26.91-69.52,62.6-75.88A8,8,0,0,1,96,88v42.69a8,8,0,0,1-4.57,7.23A20,20,0,1,0,120,156V24a8,8,0,0,1,8-8h40a8,8,0,0,1,8,8,48.05,48.05,0,0,0,48,48A8,8,0,0,1,232,80Z'},zi=k=>`<svg viewBox="0 0 256 256" fill="currentColor" aria-hidden="true"><path d="${ZI[k]}"/></svg>`;
const ZB={
 ba1:{n:'Banner con foto',h:b=>`${zf(b)}<div class="zg">${zt(b,'a','Hoy se antoja','h2')}${zt(b,'b','Escribe aquí tu promoción')}</div>`,ir:1,fo:1},
 ba2:{n:'Banner de color',h:b=>`<div class="zc1">${zt(b,'a','2 x 1 en martes','h2')}${zt(b,'b','Escribe aquí tu promoción')}</div>${zf(b)}`,ir:1,fo:1,co:1},
 ba3:{n:'Banner completo',h:b=>`${zf(b)}<div class="zg">${zt(b,'a','Recién hecho','h2')}${zt(b,'b','Todos los días, desde temprano')}</div>`,ir:1,fo:1},
 ba4:{n:'Aviso',h:b=>zt(b,'a','Envío gratis en tu primer pedido'),co:1},
 te1:{n:'Título',h:b=>zt(b,'a','Escribe tu título','h2')},
 te2:{n:'Subtítulo',h:b=>zt(b,'a','Escribe tu subtítulo')},
 te3:{n:'Párrafo',h:b=>zt(b,'a','Cuenta aquí lo que quieras: qué preparas, de dónde vienes o por qué les va a gustar.')},
 te4:{n:'Botón',h:b=>`<button>${zt(b,'a','Ver el menú','span')}</button>`,ir:1,co:1},
 se1:{n:'Lo más pedido',h:b=>{const q=window.ZP&&ZP(),L=Object.entries(D).filter(([,p])=>p.i&&p.k!=='').slice(0,8);return`${zt(b,'a','Lo más pedido','h2')}<div class="lado zpr" data-x="z${b.i}">${L.map(([id,p])=>`<button ${q?`data-fn="${q}" data-v`:'data-add'}="${id}">${ft(p.i)}<b>${lim(p.n)}</b><span>${f(p.p)}</span>${S.c[id]?`<i>${S.c[id]}</i>`:''}</button>`).join('')}</div>`}},
 se2:{n:'Fotos',h:b=>`${zt(b,'a','Así se ve','h2')}<div class="zfs">${zf(b)}${zf(b,1)}${zf(b,2)}</div>`,fo:1},
 se3:{n:'Nosotros',h:b=>`${zf(b)}${zt(b,'a','Quiénes somos','h2')}${zt(b,'b','Cuenta tu historia: cuándo empezaron, quién cocina y qué los hace diferentes.')}`,fo:1},
 se4:{n:'Horario',h:b=>`${zt(b,'a','Horario','h2')}<div class="zhr">${[['Lunes a jueves','1 a 10 pm'],['Viernes y sábado','1 a 11 pm'],['Domingo','1 a 8 pm']].map(([x,y],j)=>EDI||(ED.t[`§${b.i}.d${j}`]||x).trim()?`<div>${zt(b,'d'+j,x,'span')}${zt(b,'h'+j,y,'b')}</div>`:'').join('')}</div>`},
 se5:{n:'Dónde estamos',h:b=>`${zt(b,'a','Dónde estamos','h2')}<div class="zdo">${IX.yo}${zt(b,'b',NEG.dir||'Escribe aquí tu dirección')}</div><button data-fn="zmap" data-v="${b.i}">${zt(b,'c','Cómo llegar','span')}</button>`},
 se6:{n:'Síguenos',h:b=>`${zt(b,'a','Síguenos','h2')}<div class="zre">${[['ig','Instagram'],['fb','Facebook'],['tt','TikTok']].map(([k,n])=>EDI||(ED.t[`§${b.i}.${k}`]||'x').trim()?`<div>${zi(k)}${zt(b,k,n+': tu usuario','span')}</div>`:'').join('')}</div>`}};
let NEG={};
FN.zir=(v,b)=>{const L=cortes(cap().sc,S.v),y=b?b.getBoundingClientRect().top:0,c=L.find(c=>/[cpm]/.test(c.t)&&c.e.getBoundingClientRect().top>y)||L.find(c=>/[cpm]/.test(c.t));if(c)aLaVista(c.e);return false};
FN.zmap=v=>{window.open('https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(ED.t[`§${v}.b`]||NEG.dir||MARCA),'_blank','noopener');return false};
const nombre=e=>{const h=e.matches('h1,h2,h3')?e:$('h2,h3',e)||e,w=document.createTreeWalker(h,4);while(w.nextNode())if(w.currentNode.nodeValue.trim())return w.currentNode.nodeValue.trim();return''};
function cortes(r,v){const L=[];((window.ZV||{})[v]||[]).forEach(([n,q,t='',pad=0,col=''],i)=>$$(q,r).filter(e=>!e._ido).forEach((e,j)=>{let fin=e;if(t.includes('g'))while(fin.nextElementSibling&&!fin.nextElementSibling.matches(q)&&!fin.nextElementSibling.dataset.zb)fin=fin.nextElementSibling;L.push({k:i+'.'+j,n:t.includes('c')?nombre(e):n,e,fin,t,pad,col})}));return L}
const tras=(L,d)=>{if(!L.length)return null;let c=L.find(c=>c.k===d);if(!c&&d){const i=d.split('.')[0];c=L.filter(x=>x.k.split('.')[0]===i).pop()||L[L.length-1]}return c||(L[0].t.includes('f')?L[0]:null)};
function bloque(b,c){const T=ZB[b.t],t=document.createElement('template'),st=`--zp:${c.pad}px`+(c.col?`;--zt:${c.col}`:'')+(T.co&&HEX.test(b.k||'')?`;--xb:${b.k};--xk:${clara(b.k)?'#111111':'#ffffff'}`:'');
 t.innerHTML=`<section class="zb ${b.t} ${b.a==='c'?'zce':b.a==='d'?'zde':''} ${SEL==='§'+b.i?'zse':''}" data-zb="${b.i}" data-k="z${b.i}" style="${st}" ${T.ir?'data-fn="zir"':''}>${T.h(b)}</section>`;return t.content.firstChild}
function bloques(r,v){const L=cortes(r,v),U={};if(!L.length)return;L.forEach(c=>{if(ED.x[v+':'+c.k]&&c.t.includes('o'))for(let e=c.e;e;e=e===c.fin?null:e.nextElementSibling)e.hidden=true});
 ED.b.forEach(b=>{if(b.v!==v||!ZB[b.t])return;const c=tras(L,b.d),k=c?c.k:'',h=bloque(b,c||L[0]),x=U[k]||(c&&c.fin);if(x)x.after(h);else L[0].e.before(h);U[k]=h})}
/* el orden de la pantalla: sus partes y, entre ellas, lo agregado */
function orden(v){const L=cortes(cap().sc,v),o=[],mete=k=>ED.b.forEach(b=>{if(b.v===v&&ZB[b.t]&&(tras(L,b.d)||{k:''}).k===k)o.push({b:b.i,n:ZB[b.t].n})});mete('');L.forEach(c=>{o.push(c);mete(c.k)});return o}
function deOrden(v,o){let d='';const N={};o.forEach((x,i)=>{if(x.b===undefined)d=x.k;else N[x.b]=[i,d]});const p=o.find(x=>x.b===undefined);if(p&&p.t.includes('f'))for(const k in N)if(!N[k][1])N[k][1]=p.k;return ED.b.filter(b=>b.v!==v).concat(ED.b.filter(b=>b.v===v).sort((a,b)=>(N[a.i]||[0])[0]-(N[b.i]||[0])[0]).map(b=>N[b.i]?{...b,d:N[b.i][1]}:b))}
/* se desliza SOLO la lista donde está; con scrollIntoView se movía toda la app */
function aLaVista(e,k=.16){let s=e.parentElement;while(s&&s!==cap().sc&&!(s.scrollHeight>s.clientHeight+2&&/auto|scroll/.test(getComputedStyle(s).overflowY)))s=s.parentElement;s=s||cap().sc;const r=e.getBoundingClientRect(),q=s.getBoundingClientRect(),snap=getComputedStyle(s).scrollSnapType!=='none';s.scrollBy({top:r.top-q.top-(snap?0:q.height*k),behavior:CALMA?'auto':'smooth'})}
Object.assign(window.MENU,{letras:LET.map(l=>({n:l[0],f:l[2]})),tipos:Object.fromEntries(Object.entries(ZB).map(([k,z])=>[k,{n:z.n,co:!!z.co,fo:!!z.fo}])),paleta,
 ver(e){const o=x=>x&&typeof x==='object'&&!Array.isArray(x)?x:{};e=e||{};ED={t:o(e.t),i:o(e.i),c:o(e.c),s:o(e.s),f:o(e.f),x:o(e.x),b:Array.isArray(e.b)?e.b.filter(b=>b&&/^b\d+$/.test(b.i)&&ZB[b.t]):[]};const p=viste();todo();return p},
 /* renglones para la app: sus partes, lo agregado y, juntos, los platillos */
 lista(){const v=S.v,o=orden(v),L=[];o.forEach(x=>{if(x.b!==undefined)return L.push({id:x.b,b:1,n:x.n});if(x.t.includes('p')){const u=L[L.length-1];if(u&&u.p)u.p++;else L.push({id:'p'+x.k,p:1});return}L.push({id:'k'+x.k,k:x.k,n:x.n,o:x.t.includes('o'),x:!!ED.x[v+':'+x.k],f:x.t.includes('f')})});return{v,ok:!!((window.ZV||{})[v]),sin:window.ZN||[],L}},
 /* dónde cae uno nuevo: en el hueco que se está viendo */
 hueco(){const v=S.v,h=innerHeight*.5,L=cortes(cap().sc,v).filter(c=>!c.e.hidden);let m=null,z=1e9;L.forEach(c=>{const y=c.fin.getBoundingClientRect().bottom,d=Math.abs(y-h);if(!c.t.includes('f')||L.length<2||y>0)if(d<z){z=d;m=c.k}});return{v,d:m||''}},
 mueve(id,n){const v=S.v,o=orden(v),i=o.findIndex(x=>x.b===id),j=i+n;if(i<0||j<0||j>=o.length||(j===0&&o[0].b===undefined&&o[0].t.includes('f')))return null;const x=o.splice(i,1)[0];o.splice(j,0,x);return deOrden(v,o)},
 acomoda(ids){const v=S.v,o=orden(v),G={},n=[];let g=null;o.forEach(x=>{if(x.b!==undefined){g=null;return}if(x.t.includes('p')){if(!g)G['p'+x.k]=g=[];g.push(x)}else{g=null;G['k'+x.k]=[x]}});ids.forEach(q=>{if(G[q])n.push(...G[q]);else{const b=o.find(x=>x.b===q);if(b)n.push(b)}});return n.length===o.length?deOrden(v,n):null},
 puede(id){return[!!this.mueve(id,-1),!!this.mueve(id,1)]},
 va(id){const e=/^b/.test(id)?$(`[data-zb="${id}"]`,cap().sc):(cortes(cap().sc,S.v).find(c=>c.k===id)||{}).e;if(e&&!e.hidden)aLaVista(e)},
 elige(k){SEL=k||'';marca()},boton(){return!!BOT},menu(){const Z=window.ZV||{},j=CAPAS.findIndex(c=>Z[c.v]);if(j<0)return FN.otra();if(j<CAPAS.length-1)vuelve(j)},abre(){const b=BOT;if(!b||!b.isConnected)return;ABRE=true;try{b.click()}finally{ABRE=false}},neg(n){NEG=n||{};const a=NOM.n;ponNom();if(NOM.n!==a&&CAPAS.length)todo()},fija(b){if(FIJA===!!b)return;FIJA=!!b;for(const[t,g]of[['touchstart',inicia],['touchmove',frena]])FIJA?document.addEventListener(t,g,{passive:t==='touchstart'}):document.removeEventListener(t,g)},limpia(){SEL='';marca()}});
function marca(r=document){$$('.zse',r).forEach(q=>q.classList.remove('zse'));if(SEL)$$('[data-e],img[data-b],.zb',r).forEach(e=>{if((e.dataset.zb?'§'+e.dataset.zb:e.dataset.e||e.dataset.b)===SEL)e.classList.add('zse')})}

/* la app pinta detrás de la dirección del iPhone con el color de abajo del menú */
const piso=()=>{if(MENU.piso)setTimeout(()=>{let e=document.elementFromPoint(innerWidth/2,innerHeight-3),c='';for(;e&&e!==document.documentElement;e=e.parentElement){c=getComputedStyle(e).backgroundColor;if(c&&!/, 0\)$|transparent/.test(c))break;c=''}MENU.piso(c||'#fff')},60)};
/* cada cambio de pantalla: la app se entera (el panel de la derecha enseña las secciones de la que se está viendo) */
const aviso=()=>{SEL='';marca();piso();MENU.cambio&&MENU.cambio()},veP=ve;ve=function(...a){const v=S.v;veP(...a);if(S.v!==v)aviso()};const vuP=vuelve;vuelve=function(...a){vuP(...a);aviso()};const reP=reinicia;reinicia=function(...a){reP(...a);aviso()};window.MENU.mira=piso;
const inicial=n=>'data:image/svg+xml,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><rect width="200" height="200" fill="#e9e4dc"/><text x="100" y="134" font-family="system-ui" font-weight="700" font-size="96" fill="#8d857a" text-anchor="middle">${(String(n||'?').trim()[0]||'?').toUpperCase().replace(/[<&]/g,'')}</text></svg>`);
async function empieza(v){
 NOM.o=MARCA;FUENTE=$$('script:not([src])').pop().textContent;CSS0=$('#zcs').textContent;
 if(location.hash==='#portada'&&window.PORT){if(window.X0)S.x=X0();document.body.className='portada';$('#app').innerHTML=PORT();$$('img').forEach(i=>i.dataset.ok='1');return}
 if(typeof v==='function'){INIF=v;v=v()}else INIF=()=>v;INI=v;S.v=v;S.x=window.X0?X0():{};S.srv=MESA?'aqui':'';const a=hazCapa(v);CAPAS.push(a);
 /* entra ya con su letra y sus primeras fotos: si no, al llegar la letra todo brincaba */
 const h=innerHeight,L=$$('img',a.sc).filter(i=>i.getBoundingClientRect().top<h&&!i.complete);await Promise.race([Promise.all([document.fonts.ready,...L.map(i=>new Promise(r=>{i.addEventListener('load',r,{once:true});i.addEventListener('error',r,{once:true})}))]),new Promise(r=>setTimeout(r,1500))]);
 document.documentElement.classList.add('zya');if(window.luego)luego(true);MENU.listo=1;MENU.alListo&&MENU.alListo();setTimeout(adelanta,500)}
window.PORT=null;
