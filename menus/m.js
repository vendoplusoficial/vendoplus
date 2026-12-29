/* Lo común a todas las muestras: carrito, pantallas y totales. El diseño y el acomodo van en cada página. */
const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)];
const S={c:{},srv:'',pay:'',hora:'',cat:'',v:'',pila:[],x:{},t:{}},V={},pos={};
let D={},CATS=[];
const f=n=>'$'+Math.round(n).toLocaleString('es-MX');
const cant=()=>Object.values(S.c).reduce((a,b)=>a+b,0);
const subt=()=>Object.entries(S.c).reduce((a,[k,n])=>a+D[k].p*n,0);
const envio=()=>S.srv==='casa'?35:0,tot=()=>subt()+envio();
const lin=()=>Object.entries(S.c).map(([k,q])=>({id:k,q,...D[k]}));
const de=c=>Object.entries(D).filter(([,p])=>p.k===c).map(([id,p])=>({id,...p}));
const SRV={rec:'Para recoger',casa:'A domicilio',aqui:'Comer aquí'},PAY={efe:'Efectivo',tar:'Tarjeta',tra:'Transferencia'};
const U=p=>window.I?I[p]:p+'.webp',cl=(i,q='')=>`<img class="${q}" src="${U('c/'+i)}" alt="">`,ft=(i,q='')=>`<img class="${q}" src="${U('f/'+i)}" alt="">`;
const SRVS=[['rec','Recoger','tienda'],['casa','A domicilio','moto'],['aqui','Comer aquí','mesa']],PAYS=[['efe','Efectivo','efe'],['tar','Tarjeta','tar'],['tra','Transferencia','tra']];
const dir=(q,t='Calle, número y colonia')=>S.srv==='casa'?`<input class="${q}" data-in="dir" value="${(S.t.dir||'').replace(/"/g,'&quot;')}" placeholder="${t}" autocomplete="off">`:'';
const stp=l=>`<button data-del="${l.id}" aria-label="Quitar uno">${ic.menos}</button><b>${l.q||0}</b><button data-add="${l.id}" aria-label="Agregar uno">${ic.mas}</button>`;
function pinta(nueva){const A=$('#app'),y=scrollY,xs=$$('[data-x]',A).map(e=>[e.dataset.x,e.scrollLeft,e.scrollTop]);document.body.dataset.v=S.v;A.innerHTML=V[S.v]();if(nueva){A.classList.remove('en');void A.offsetWidth;A.classList.add('en')}xs.forEach(([k,l,t])=>{const e=$(`[data-x="${k}"]`,A);if(e&&!nueva){e.scrollLeft=l;e.scrollTop=t}});scrollTo(0,nueva?(nueva==='atras'?pos[S.v]||0:0):y);window.luego&&luego(nueva)}
function ve(v){pos[S.v]=scrollY;if(S.v)S.pila.push(S.v);S.v=v;pinta(true)}
function atras(){const v=S.pila.pop();if(v){S.v=v;pinta('atras')}}
function suma(id,n=1){S.c[id]=(S.c[id]||0)+n;if(S.c[id]<=0)delete S.c[id]}
document.addEventListener('click',e=>{const b=e.target.closest('[data-go],[data-add],[data-del],[data-set],[data-fn],[data-atras]');if(!b||b.disabled)return;const d=b.dataset;e.stopPropagation();let p=1;
 if(d.add){suma(d.add);S.ult=d.add}if(d.del)suma(d.del,-1);if(d.set){const j=d.set.indexOf(':');S[d.set.slice(0,j)]=d.set.slice(j+1)}
 if(d.fn){p=FN[d.fn](d.v,b)!==false}
 if(d.atras!==undefined)return atras();if(d.go)return ve(d.go);if(p)pinta()});
document.addEventListener('input',e=>{const k=e.target.dataset.in;if(k)S.t[k]=e.target.value});
const FN={fin(){S.no=Math.floor(100+Math.random()*800);ve('listo');return false},otra(){S.c={};S.srv=S.pay=S.hora='';S.pila=[];S.v=INI;S.x=window.X0?X0():{};S.t={};pinta(true);return false}};
let INI='menu';
function empieza(v){if(location.hash==='#portada'&&window.PORT){if(window.X0)S.x=X0();document.body.className='portada';$('#app').innerHTML=PORT();return}INI=v;S.v=v;if(window.X0)S.x=X0();pinta(true)}
/* buscador: esconde lo que no coincide, sin volver a dibujar */
document.addEventListener('input',e=>{const q=e.target.dataset.bus;if(!q)return;const n=t=>t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,''),t=n(e.target.value);$$(q).forEach(x=>x.style.display=n(x.textContent).includes(t)?'':'none')});
/* orilla de papel roto: polígono siempre igual para la misma semilla */
function roto(s,ar=1,ab=1,n=26,h=9){let r=s*97+13;const z=()=>(r=(r*9301+49297)%233280)/233280,a=[],b=[];for(let i=0;i<=n;i++){const x=(i/n*100).toFixed(1);a.push(`${x}% ${ar?(z()*h).toFixed(1):0}px`);b.unshift(`${x}% calc(100% - ${ab?(z()*h).toFixed(1):0}px)`)}return`clip-path:polygon(${a.concat(b).join(',')})`}
