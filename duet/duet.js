/* EatShop · acceso. Animaciones + cuentas (Supabase de EatShop). */
(() => {
'use strict';
const URL_SB = 'https://yacmyrpluhjaphvrbqno.supabase.co';
const LLAVE  = 'sb_publishable_uxy6ZYubuYn6Q2LPwuElpg_qYwwWinX';      /* clave PÚBLICA */
const MORADO = '#2B90FF';
const $ = (s, d) => (d || document).querySelector(s);
const $$ = (s, d) => [...(d || document).querySelectorAll(s)];
const PRUEBA = /[?&]prueba\b/.test(location.search);
const espera = ms => new Promise(r => setTimeout(r, ms));
const calma = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* La MISMA sesión que EatShop (misma llave): se entra aquí y EatShop abre ya con tu cuenta. */
const LLAVE_SES = 'sb-yacmyrpluhjaphvrbqno-auth-token';
const lee = (k, d) => { try{ return (d || localStorage).getItem(k); }catch(e){ return null; } };
/* Ya hay un negocio abierto en este celular: directo a EatShop */
if(lee('mesa_session') === '1' && lee('mesa_user') && lee(LLAVE_SES)){ location.replace('../'); return; }
try{ localStorage.removeItem('duet-sesion'); }catch(e){}
/* Con datos: mientras se inicia sesión la app ya se está guardando en el celular (sw.js); al tocar Continuar abre de inmediato */
if('serviceWorker' in navigator && location.protocol === 'https:' && /Android.+Mobile|iPhone|iPod/i.test(navigator.userAgent)){
  let ya = false; const guarda = () => { if(!ya){ ya = true; navigator.serviceWorker.register('/sw.js', { updateViaCache:'none' }).catch(() => {}); } };
  addEventListener('load', () => setTimeout(guarda, 400)); setTimeout(guarda, 5000);
}
/* Si la librería de las cuentas no bajó (mala señal), se vuelve a intentar sola */
try{ if(window.supabase) sessionStorage.removeItem('duet_intento'); else{ const n = +sessionStorage.getItem('duet_intento') || 0; if(n < 6){ sessionStorage.setItem('duet_intento', n + 1); setTimeout(() => location.reload(), 900 * (n + 1)); } } }catch(e){}
const sb = window.supabase && window.supabase.createClient(URL_SB, LLAVE, {
  auth:{ storageKey:LLAVE_SES, flowType:'pkce', persistSession:true, autoRefreshToken:true, detectSessionInUrl:true }
});

/* =================== MOVIMIENTO =================== */
const app = $('#app'), marca = $('#marca');
let W = 390, H = 780;
function medir(){
  document.documentElement.style.setProperty('--h', '0px');
  W = app.clientWidth; H = app.clientHeight;
  H = Math.max(H, 420);
  document.documentElement.style.setProperty('--h', H + 'px');
}

/* Que TODO quepa sin deslizar en cualquier celular: si a la pantalla le falta alto (celular chico, letra grande,
   mensaje de error…) se achica parejo, solo lo necesario. */
function ajustar(){
  const f = vista && formulario(vista); if(!f || f.hidden) return;
  let k = 1; f.style.setProperty('--k', 1);
  for(let i = 0; i < 6; i++){
    const alto = f.getBoundingClientRect().height;
    if(alto <= H + 1) break;
    k = Math.max(.62, k * Math.min(.985, H / alto)); f.style.setProperty('--k', k.toFixed(4));
  }
}
/* Color de las barras del navegador, arriba y abajo */
function barras(a, b){
  const s = document.documentElement.style; s.setProperty('--a', a); s.setProperty('--b', b);
  document.documentElement.classList.toggle('lleno', b === MORADO);      /* todo morado hasta la dirección; luego blanco */
  /* Safari no se entera si solo cambia el color: hay que ponerle una pieza NUEVA */
  for(const id of ['orillaA', 'orillaB']){ const v = document.getElementById(id), n = v.cloneNode(); v.replaceWith(n); }
  $('meta[name=theme-color]').content = a;
}

/* Curvas de aceleración */
const bez = (x1, y1, x2, y2) => x => {
  if(x <= 0) return 0; if(x >= 1) return 1;
  let a = 0, b = 1, t = x;
  for(let i = 0; i < 24; i++){ const v = 3*(1-t)*(1-t)*t*x1 + 3*(1-t)*t*t*x2 + t*t*t; if(v < x) a = t; else b = t; t = (a + b) / 2; }
  return 3*(1-t)*(1-t)*t*y1 + 3*(1-t)*t*t*y2 + t*t*t;
};
const FLUIDA = bez(.7, 0, .16, 1);

/* LO NEGRO: dos piezas fijas (una con la curva abajo, otra con la curva arriba) que SOLO se mueven con transform.
   Las mueve la tarjeta gráfica, no el JavaScript: va fluido también con ahorro de energía (ahí el iPhone deja el
   JavaScript en 30 cuadros) y en Android de gama baja. No regreses a redibujar el path cuadro por cuadro.
   Cada orilla son 3 puntos (izquierda, centro, derecha) con su propio retraso: por eso se siente como tela. Tres
   puntos = mover + inclinar + estirar la pieza, así que la forma sale exacta. */
const PIEZA = {
  A:{ el:$('#mantoA'), m:.533, ref:[.251, .415, .0975] },      /* la curva de la captura, negro hacia arriba */
  B:{ el:$('#mantoB'), m:.5,   ref:[0, -.3, 0] }               /* negro hacia abajo */
};
const FORMA = {
  lleno: () => [1.181, 1.345, 1.0275],
  curva: () => [.251, .415, .0975],
  tecla: () => [.232, .385, .15],                              /* con el teclado abierto: se recoge y queda más plana */
  tapa:  () => [0, -.3, 0],
  fuera: () => [1.32, 1.02, 1.32]
};
function armaManto(){
  const n = v => (v * H).toFixed(1), pon = (z, top, alto, d) => {
    z.el.setAttribute('viewBox', `0 ${n(top)} ${W} ${n(alto)}`);
    Object.assign(z.el.style, { top:n(top) + 'px', height:n(alto) + 'px', transformOrigin:`0 ${n(-top)}px` });
    z.el.firstElementChild.setAttribute('d', d);
  };
  const [d, e, f] = PIEZA.A.ref;
  pon(PIEZA.A, -1.15, 1.6, `M0 ${n(-1.15)}H${W}V${n(f)}Q${W * .533} ${n(e)} 0 ${n(d)}Z`);
  pon(PIEZA.B, -.16, 1.3, `M0 0Q${W * .5} ${n(-.3)} ${W} 0V${n(1.14)}H0Z`);
}
function comoTransform(z, [d, e, f]){
  const [d0, e0, f0] = z.ref, m = z.m;
  const a = (e - d - (f - d) * m) / (e0 - d0 - (f0 - d0) * m), b = ((f - d) - a * (f0 - d0)) * H / W, c = (d - a * d0) * H;
  return `translateY(${c.toFixed(2)}px) skewY(${Math.atan(b).toFixed(5)}rad) scaleY(${a.toFixed(4)})`;
}
/* Dónde va ahorita (sirve para cambiar de rumbo a media animación) */
function puntosDe(z){
  const v = z.va; if(!v) return z.p;
  const t = performance.now() - v.t0; return v.ini.map((p, i) => p + (v.meta[i] - p) * v.curva((t - v.ret[i]) / v.dur));
}
function poner(q, p){
  const z = PIEZA[q];
  if(z.va){ z.va.anim.cancel(); z.va = null; }
  z.p = p; z.el.style.transform = comoTransform(z, p); z.el.style.visibility = 'visible';
}
const quitar = q => { const z = PIEZA[q]; if(z.va){ z.va.anim.cancel(); z.va = null; } z.el.style.visibility = 'hidden'; };
function mover(q, meta, dur, ret, curva = FLUIDA){
  const z = PIEZA[q], ini = puntosDe(z);
  if(calma){ poner(q, meta); return Promise.resolve(); }
  const total = dur + Math.max(...ret), N = Math.ceil(total / 20), cuadros = [];
  for(let k = 0; k <= N; k++) cuadros.push({ transform:comoTransform(z, ini.map((p, i) => p + (meta[i] - p) * curva((k / N * total - ret[i]) / dur))) });
  const anim = z.el.animate(cuadros, { duration:total, fill:'both' }), va = { anim, ini, meta, dur, ret, curva, t0:performance.now() };
  if(z.va) z.va.anim.cancel();
  z.va = va; z.p = meta; z.el.style.visibility = 'visible'; z.el.style.transform = comoTransform(z, meta);
  return anim.finished.then(() => { if(z.va === va){ z.va = null; anim.cancel(); } }, () => {});
}
const subirNegro  = () => mover('A', FORMA.curva(), 900, [60, 130, 0]);
/* Lo negro también se mueve al abrir y cerrar el teclado, al mismo paso que la pantalla (.56 s en duet.css) */
const PASO = bez(.4, 0, .1, 1);
let recogido = false, cubriendo = false;
function recoger(si){
  if(si === recogido) return;
  recogido = si;
  if(!cubriendo) mover('A', si ? FORMA.tecla() : FORMA.curva(), 560, si ? [0, 90, 40] : [40, 130, 0], PASO);
}
const bajarNegro  = async () => { poner('B', FORMA.tapa()); quitar('A'); await mover('B', FORMA.fuera(), 900, [70, 130, 0]); quitar('B'); };

/* Todo entra desde la izquierda y se va hacia la derecha */
function entrar(els, retraso = 0, cada = 55){
  return Promise.all(els.map((el, i) => el.animate(
    [{ opacity:0, transform:calma ? 'none' : 'translateX(-44px)' }, { opacity:1, transform:'none' }],
    { duration:calma ? 150 : 760, delay:retraso + i * cada, easing:'cubic-bezier(.22,1,.36,1)', fill:'backwards' }).finished.catch(() => {})));
}
function irse(els, cada = 16){
  return Promise.all(els.map((el, i) => {
    const a = el.animate([{ opacity:1, transform:'none' }, { opacity:0, transform:calma ? 'none' : 'translateX(44px)' }],
      { duration:calma ? 80 : 240, delay:i * cada, easing:'cubic-bezier(.5,0,.9,.5)', fill:'both' });
    return a.finished.catch(() => {}).then(() => a);
  }));
}

/* ---------- BIENVENIDA ----------
   Las comidas dan la vuelta alrededor de la frase, todas al mismo paso y separadas parejo. Cada una lleva su propia
   animación del navegador (solo transform): va fluido con ahorro de energía. */
const hola = $('#hola'), ronda = $('#ronda'), platos = $$('#ronda i');
const VUELTA = 64000, TAM = [.225, .21, .19, .185, .225, .235, .225, .23, .235, .235], GIRO = [-6, 4, 6, 0, 0, -4, 8, 4, 0, 0];
let girando = [], nacio = 0;
function rondar(){
  const w = ronda.clientWidth, h = ronda.clientHeight, u = Math.min(w, h * .92);
  girando.forEach(a => a.cancel());
  platos.forEach((p, i) => { const t = TAM[i] * u; Object.assign(p.style, { width:t + 'px', height:t + 'px', margin:`${-t / 2}px 0 0 ${-t / 2}px` }); });
  const rx = w * .485, ry = Math.min(h / 2 - u * .118 - 6, rx * 1.18);
  /* puntos separados por la misma distancia sobre el óvalo */
  const M = 720, P = [], L = [0];
  for(let k = 0; k <= M; k++){ const a = k / M * Math.PI * 2; P.push([rx * Math.sin(a), -ry * Math.cos(a)]); if(k) L.push(L[k - 1] + Math.hypot(P[k][0] - P[k - 1][0], P[k][1] - P[k - 1][1])); }
  const N = 90, pts = []; for(let n = 0, k = 0; n <= N; n++){ while(k < M && L[k] < L[M] * n / N) k++; pts.push(P[k]); }
  const va = calma ? 0 : performance.now() - nacio;
  girando = platos.map((p, i) => {
    const an = p.animate(pts.map(([x, y], n) => ({ transform:`translate(${x.toFixed(1)}px,${y.toFixed(1)}px) rotate(${(GIRO[i] + 5 * Math.sin(n / N * Math.PI * 4)).toFixed(2)}deg)` })),
      { duration:VUELTA, iterations:Infinity, delay:-((i / platos.length + .04) * VUELTA + va) });
    if(calma) an.pause();
    return an;
  });
}
async function abrirHola(){
  hola.hidden = false; nacio = performance.now(); rondar();
  const fotos = $$('img', ronda); fotos.forEach(f => f.style.opacity = 0);
  await Promise.race([Promise.all(fotos.map(f => f.decode().catch(() => {}))), espera(3000)]);
  fotos.forEach((f, i) => {
    f.style.opacity = '';
    f.animate([{ opacity:0, transform:calma ? 'none' : 'scale(.7)' }, { opacity:1, transform:'none' }],
      { duration:calma ? 200 : 620, delay:calma ? 0 : i * 45, easing:'cubic-bezier(.22,1,.36,1)', fill:'backwards' });
  });
}
/* Empezar: el morado crece DESDE EL BOTÓN hasta llenar la pantalla, luego se recoge hacia arriba, queda su curva y entra "Iniciar sesión" */
let yendo = false;
async function irAlAcceso(n, error){
  if(yendo) return; yendo = true;
  if(!hola.hidden && !calma){
    const b = $('#holaBtn'), q = b.getBoundingClientRect(), a = app.getBoundingClientRect(), g = $('#gota');
    const x = q.left - a.left + q.width / 2, y = q.top - a.top + q.height / 2, d = 2 * Math.ceil(Math.hypot(Math.max(x, W - x), Math.max(y, H - y)) + 40);
    Object.assign(g.style, { width:d + 'px', height:d + 'px', left:x - d / 2 + 'px', top:y - d / 2 + 'px' }); g.hidden = false;
    b.animate([{ color:'#fff' }, { color:'transparent' }], { duration:140, fill:'forwards' });
    setTimeout(() => barras('#FFFFFF', MORADO), 170); setTimeout(() => barras(MORADO, MORADO), 360);
    await g.animate([{ transform:`scale(${(q.height - 4) / d})` }, { transform:'none' }], { duration:560, easing:'cubic-bezier(.6,0,.2,1)', fill:'both' }).finished.catch(() => {});
  }
  poner('A', FORMA.lleno()); barras(MORADO, MORADO);
  girando.forEach(a => a.cancel()); hola.hidden = true; $('#gota').hidden = true;
  await abrirAcceso(n, error);
}
$('#holaBtn').onclick = () => irAlAcceso('login');

/* ---------- Las 2 bolitas ----------
   La chica va y viene; al pasar por el centro la grande crece. Entre las dos hay un cuello
   líquido (metaball) calculado, no un filtro: se ve nítido y corre igual en cualquier celular. */
const NS = 'http://www.w3.org/2000/svg';
function cuello(x1, r1, x2, r2, tope){
  const d = Math.abs(x2 - x1);
  if(d <= Math.abs(r1 - r2) + .4 || d >= tope) return '';
  const dir = x2 > x1 ? 0 : Math.PI, v = .5 - .36 * Math.min(1, d / tope);
  const ac = n => Math.acos(Math.max(-1, Math.min(1, n)));
  const u1 = d < r1 + r2 ? ac((r1*r1 + d*d - r2*r2) / (2*r1*d)) : 0;
  const u2 = d < r1 + r2 ? ac((r2*r2 + d*d - r1*r1) / (2*r2*d)) : 0;
  const ms = ac((r1 - r2) / d);
  const a1 = u1 + (ms - u1) * v, a2 = Math.PI - u2 - (Math.PI - u2 - ms) * v;
  const pt = (x, r, a) => [x + r * Math.cos(dir + a), r * Math.sin(dir + a)];
  const p1 = pt(x1, r1, a1), p2 = pt(x1, r1, -a1), p3 = pt(x2, r2, a2), p4 = pt(x2, r2, -a2);
  const l = Math.min(v * 2.4, Math.hypot(p1[0]-p3[0], p1[1]-p3[1]) / (r1 + r2)) * Math.min(1, d * 2 / (r1 + r2));
  const h = (p, r, a) => [p[0] + r * l * Math.cos(dir + a), p[1] + r * l * Math.sin(dir + a)];
  const q = Math.PI / 2, s = p => p[0].toFixed(2) + ' ' + p[1].toFixed(2);
  return `M${s(p1)}C${s(h(p1, r1, a1 - q))} ${s(h(p3, r2, a2 + q))} ${s(p3)}L${s(p4)}C${s(h(p4, r2, -a2 - q))} ${s(h(p2, r1, -a1 + q))} ${s(p2)}Z`;
}
function bolitas(btn){
  const g = document.createElementNS(NS, 'svg'); g.setAttribute('class', 'bolas'); g.setAttribute('viewBox', '-50 -20 100 40'); g.setAttribute('aria-hidden', 'true');
  const [neck, grande, chica] = ['path', 'circle', 'circle'].map(t => { const e = document.createElementNS(NS, t); e.setAttribute('fill', '#F1F0EC'); g.append(e); return e; });
  btn.append(g);
  let vivo = true; const t0 = performance.now();
  const paso = ahora => {
    if(!vivo) return;
    const x = -30 * Math.cos((ahora - t0) / 1080 * Math.PI * 2);            /* ida y vuelta en ~1.1 s */
    const cerca = Math.max(0, 1 - Math.abs(x) / 21), s = cerca * cerca * (3 - 2 * cerca);
    const R = 10.4 + 3.6 * s, r = 6.6 - .8 * s;
    grande.setAttribute('r', R.toFixed(2)); chica.setAttribute('r', r.toFixed(2)); chica.setAttribute('cx', x.toFixed(2));
    neck.setAttribute('d', cuello(x, r, 0, R, 33));
    requestAnimationFrame(paso);
  };
  requestAnimationFrame(paso);
  return () => { vivo = false; g.remove(); };
}

/* =================== PANTALLAS =================== */
let vista = null, cambiando = false, ocupado = false;
const est = { correo:'', para:'crear', reloj:0, falta:0 };
const formulario = n => $('#v-' + n);
const piezas = n => $$('[data-in]', formulario(n));
function preparar(n){
  const f = formulario(n);
  $('.error', f).textContent = '';
  const c = $('input[name=email]', f); if(c && est.correo) c.value = est.correo;
  if(n === 'codigo'){
    const p = $('#codNota'); p.textContent = est.para === 'olvide' ? 'Si hay una cuenta con ' : 'Lo mandamos a ';
    const b = document.createElement('b'); b.textContent = est.correo; p.append(b, est.para === 'olvide' ? ', ahí te llegó un código. Revisa también Spam.' : '. Revisa también Spam.');
    $('#cod').value = ''; pintaCodigo();
  }
  if(n === 'clave'){ $('#kCorreo').value = est.correo; $('#kPw').value = ''; $('#kTxt').textContent = est.para === 'olvide' ? 'Guardar contraseña' : 'Crear cuenta'; }
}
async function ir(n){
  if(cambiando || vista === n) return;
  cambiando = true;
  if(document.activeElement) document.activeElement.blur();
  const antes = vista, sub = $('#sub');
  let viejas = [];
  if(antes) viejas = await irse([...piezas(antes), sub], 12);
  if(antes) formulario(antes).hidden = true;
  preparar(n); sub.textContent = formulario(n).dataset.sub;
  formulario(n).hidden = false; vista = n; ajustar();
  viejas.forEach(a => a.cancel());
  entrar([sub], 0); entrar(piezas(n), 40);
  cambiando = false;
  const foco = { codigo:'#cod', clave:'#kPw' }[n]; if(foco) $(foco).focus({ preventScroll:true });
}
/* El negro sube, queda la curva y todo aparece desde la izquierda */
async function abrirAcceso(n, error){
  cubriendo = recogido = false;
  preparar(n); vista = n;
  $$('.vista').forEach(f => f.hidden = f !== formulario(n));
  $('#sub').textContent = formulario(n).dataset.sub;
  $('#acceso').hidden = false; $('#fin').hidden = true; app.classList.add('claro');
  if(error) $('.error', formulario(n)).textContent = error;
  ajustar(); setTimeout(() => barras(MORADO, '#FFFFFF'), calma ? 0 : 400);      /* cuando el negro despega de abajo */
  marca.hidden = false;
  entrar($$('#marca > *'), 380, 80); entrar(piezas(n), 420, 45);
  await subirNegro();
}
/* ---------- CUENTA NUEVA: los menús pasan despacio, como en una rueda ----------
   Cada columna gira sobre el mismo eje (solo transform). Tarjetas en blanco hasta que el usuario mande los menús. */
const fin = $('#fin'), carrete = $('#carrete'), cols = $$('#carrete .col'), ANCHO = { dos:.455, alta:.455, cel:.40 };
let rodando = [];
function rodar(){
  const w = Math.min(carrete.clientWidth, carrete.clientHeight / 1.02), R = w * 1.75, aire = w * .056, g = 180 / Math.PI;
  rodando.forEach(a => a.cancel());
  carrete.style.perspective = w * 2.6 + 'px'; carrete.style.setProperty('--w', w + 'px');
  const anchos = cols.map(c => ANCHO[c.classList[1]] * w), vuelta = anchos.reduce((a, b) => a + b + aire, 0); let x = 0;
  rodando = cols.map((c, i) => {
    c.style.width = anchos[i] + 'px'; c.style.marginLeft = -anchos[i] / 2 + 'px';
    const centro = x + anchos[i] / 2; x += anchos[i] + aire;
    const gira = d => `translateZ(${-R}px) rotateY(${(d / R * g).toFixed(3)}deg) translateZ(${R}px)`;
    const an = c.animate([{ transform:gira(vuelta / 2) }, { transform:gira(-vuelta / 2) }], { duration:46000, iterations:Infinity, delay:-(1 - ((centro - anchos[0] / 2) / vuelta + .5) % 1) * 46000 });
    if(calma) an.pause();
    return an;
  });
}
/* Lo morado lo cubre todo y se va hacia abajo dejando ver la pantalla nueva */
async function cubrirTodo(dur){
  cubriendo = true;                                            /* cerrar el teclado ya no debe mover lo morado */
  if(document.activeElement) document.activeElement.blur();
  if($('#acceso').hidden) return;
  irse($$('#marca > *'), 20).then(as => { marca.hidden = true; as.forEach(a => a.cancel()); });
  setTimeout(() => barras(MORADO, MORADO), dur * .55);
  await mover('A', FORMA.lleno(), dur, [30, 0, 80]);
}
async function abrirFin(aviso){
  await cubrirTodo(640);
  clearInterval(est.reloj);
  $('#acceso').hidden = true; vista = null; $$('input').forEach(i => i.value = '');
  $('#finAviso').textContent = aviso || ''; $('#salir').hidden = !aviso;
  const tapado = PIEZA.A.el.style.visibility === 'visible';
  fin.hidden = false; rodar(); barras('#FFFFFF', tapado ? MORADO : '#FFFFFF');
  entrar($$('#fin [data-in]'), 300, 70);
  if(!calma) carrete.animate([{ opacity:0, transform:'translateY(40px)' }, { opacity:1, transform:'none' }], { duration:760, delay:340, easing:'cubic-bezier(.22,1,.36,1)', fill:'backwards' });
  if(tapado){ setTimeout(() => barras('#FFFFFF', '#FFFFFF'), 640); await bajarNegro(); }
}
/* A la app. EatShop lee la marca, baja los datos de la cuenta y abre (vpEntrarDesdeDuet en index.html) */
function alaApp(){
  try{ sessionStorage.setItem('duet_entrar', '1'); }catch(e){}
  location.replace('../');
}
/* Iniciar sesión: sin la pantalla de los menús, directo a la app */
async function entrarYa(){
  if(!$('#acceso').hidden && !calma){                          /* se aclara a blanco: la carga de la app es blanca con las bolitas moradas */
    cubriendo = true; if(document.activeElement) document.activeElement.blur();
    const v = document.createElement('div'); v.id = 'aBlanco'; v.style.cssText = 'position:fixed;inset:-300px 0;z-index:9999;background:#fff'; document.body.appendChild(v);
    setTimeout(() => barras('#FFFFFF', '#FFFFFF'), 170);
    await v.animate([{ opacity:0 }, { opacity:1 }], { duration:300, easing:'ease-out' }).finished;
  }
  alaApp();
}
async function salirAlAcceso(n){
  setTimeout(() => barras(MORADO, MORADO), 420);
  poner('B', FORMA.fuera());
  await mover('B', FORMA.tapa(), 760, [0, 0, 110]);
  poner('A', FORMA.lleno()); quitar('B');
  $('#fin').hidden = true; await abrirAcceso(n || 'login');
}

/* =================== CUENTAS =================== */
const limpio = v => String(v || '').trim().toLowerCase();
const esCorreo = v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
function limite(p, ms = 25000){ let t; return Promise.race([p, new Promise((_, no) => { t = setTimeout(() => no(new Error('timeout')), ms); })]).finally(() => clearTimeout(t)); }
const sinRed = e => !navigator.onLine || /timeout|failed to fetch|network|load failed/i.test(e && e.message || '') || (e && e.name === 'AuthRetryableFetchError');
function texto(e){
  const c = e && e.code || '', m = e && e.message || '';
  if(e && e.propio) return e.propio;
  if(sinRed(e)) return 'Sin conexión. Revisa tu internet e inténtalo otra vez.';
  if(c === 'invalid_credentials' || /invalid login credentials/i.test(m)) return 'Correo o contraseña incorrectos.';
  if(c === 'otp_expired' || /token.*(expired|invalid)/i.test(m)) return 'Ese código no es correcto o ya venció.';
  if(e && e.status === 429 || /rate_limit/.test(c)) return 'Fueron muchos intentos. Espera un minuto y vuelve a probar.';
  if(c === 'weak_password') return 'Esa contraseña es muy fácil de adivinar. Prueba con otra.';
  if(c === 'same_password') return 'Esa ya era tu contraseña. Escribe una distinta.';
  if(c === 'email_address_invalid' || c === 'validation_failed') return 'Revisa que tu correo esté bien escrito.';
  if(c === 'user_banned') return 'Esta cuenta está suspendida.';
  return 'Algo salió mal. Inténtalo otra vez.';
}
const propio = t => Object.assign(new Error(t), { propio:t });
const pide = async p => { const r = await limite(p); if(r.error) throw r.error; return r.data; };

/* Un botón, una sola petición a la vez, y las bolitas mínimo ~1 segundo.
   Lo que regresa la función es lo que sigue DESPUÉS de las bolitas. */
async function conBolitas(btn, fn){
  if(ocupado || cambiando) return;
  ocupado = true;
  const caja = btn.closest('form') || document, err = $('.error', caja);
  if(err) err.textContent = '';
  if(document.activeElement) document.activeElement.blur();
  btn.classList.add('cargando'); btn.setAttribute('aria-busy', 'true');
  const parar = bolitas(btn);
  let sigue = null, falla = null;
  try{
    if(!sb) throw propio('No se pudo cargar la conexión. Recarga la página.');
    [sigue] = await Promise.all([fn(), espera(1150)]);
  }catch(e){ falla = e; }
  const soltar = () => { btn.classList.remove('cargando'); btn.removeAttribute('aria-busy'); parar(); };
  try{
    if(falla){ soltar(); if(err) err.textContent = texto(falla); ajustar(); }
    else if(sigue){ await sigue(); soltar(); }
    else soltar();
  }finally{ ocupado = false; }
}

/* ¿Confirmó su correo pero le falta elegir contraseña? (con Google / Facebook no hace falta) */
async function faltaClave(u){
  const meta = u.user_metadata || {}, prov = (u.app_metadata || {}).providers || [];
  if(meta.vendo_pw || prov.some(p => p !== 'email')) return false;
  const { data, error } = await limite(sb.from('user_data').select('key').eq('key', 'mesa_user').limit(1), 9000);
  return !error && !(data && data.length);          /* las cuentas de antes de EatShop ya tienen datos */
}

function correoDe(f){
  const v = limpio($('input[name=email]', f).value);
  if(!esCorreo(v)) throw propio('Escribe un correo válido.');
  est.correo = v; return v;
}
async function mandarCodigo(correo, para){
  const r = await limite(sb.auth.signInWithOtp({ email:correo, options:{ shouldCreateUser:para === 'crear' } }));
  /* Al recuperar no se dice si el correo existe o no: nadie puede averiguar quién tiene cuenta. */
  if(r.error && !(para === 'olvide' && (/^(otp_disabled|user_not_found|signup_disabled)$/.test(r.error.code || '') || /signups not allowed/i.test(r.error.message || '')))) throw r.error;
  est.para = para; cuenta();
}
function cuenta(){
  clearInterval(est.reloj); est.falta = 60;
  const b = $('#reenviar'), p = () => { b.disabled = est.falta > 0; b.textContent = est.falta > 0 ? `Otro en ${est.falta} s` : 'Enviar de nuevo'; };
  p(); est.reloj = setInterval(() => { est.falta--; p(); if(est.falta <= 0) clearInterval(est.reloj); }, 1000);
}

const ACCION = {
  login: f => async () => {
    const email = correoDe(f), password = $('#lPw').value;
    if(!password) throw propio('Escribe tu contraseña.');
    const d = await pide(sb.auth.signInWithPassword({ email, password }));
    return entrarYa;
  },
  crear: f => async () => { await mandarCodigo(correoDe(f), 'crear'); return () => ir('codigo'); },
  olvide: f => async () => { await mandarCodigo(correoDe(f), 'olvide'); return () => ir('codigo'); },
  codigo: () => async () => {
    const token = $('#cod').value;
    if(token.length !== 6) throw propio('Escribe los 6 dígitos del código.');
    let d;
    try{ d = await pide(sb.auth.verifyOtp({ email:est.correo, token, type:'email' })); }
    catch(e){ $('#cod').value = ''; pintaCodigo(); throw e; }
    clearInterval(est.reloj);
    if(est.para === 'olvide') return () => ir('clave');
    /* Ese correo ya tenía cuenta: entra a la MISMA, no se crea otra. */
    if(!(await faltaClave(d.user))) return entrarYa;
    return () => ir('clave');
  },
  clave: () => async () => {
    const password = $('#kPw').value;
    if(password.length < 8) throw propio('Usa mínimo 8 caracteres.');
    const d = await pide(sb.auth.updateUser({ password, data:{ vendo_pw:true } }));
    return est.para === 'olvide' ? entrarYa : () => abrirFin();      /* la pantalla de los menús solo sale al CREAR la cuenta */
  }
};
Object.keys(ACCION).forEach(n => formulario(n).addEventListener('submit', e => { e.preventDefault(); conBolitas($('.btn', e.target), ACCION[n](e.target)); }));

/* Google y Facebook: Supabase une solo el correo ya verificado a la cuenta que exista. */
async function conRed(provider, nombre, btn){
  conBolitas(btn, async () => {
    const r = await limite(fetch(URL_SB + '/auth/v1/settings', { headers:{ apikey:LLAVE } }), 9000);
    const s = r.ok ? await r.json() : null;
    if(!s) throw propio('No se pudo conectar. Inténtalo otra vez.');
    if(!(s.external && s.external[provider])) throw propio(`Entrar con ${nombre} todavía no está activado. Usa tu correo.`);
    await pide(sb.auth.signInWithOAuth({ provider, options:{ redirectTo:location.origin + location.pathname, queryParams:provider === 'google' ? { prompt:'select_account' } : undefined } }));
    await espera(8000);                                        /* la página ya se está yendo */
  });
}

/* =================== PIEZAS =================== */
const FB = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#0866FF" d="M24 12a12 12 0 1 0-13.9 11.85v-8.38H7.08V12h3.02V9.36c0-3.01 1.8-4.67 4.54-4.67 1.32 0 2.69.23 2.69.23v2.96h-1.52c-1.49 0-1.95.93-1.95 1.87V12h3.32l-.53 3.47h-2.79v8.38A12 12 0 0 0 24 12z"/></svg>';
const GG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#4285F4" d="M23.5 12.27c0-.85-.08-1.67-.22-2.45H12v4.64h6.45a5.52 5.52 0 0 1-2.4 3.62v3h3.88c2.27-2.09 3.57-5.17 3.57-8.81z"/><path fill="#34A853" d="M12 24c3.24 0 5.96-1.07 7.94-2.91l-3.88-3a7.2 7.2 0 0 1-10.72-3.79H1.33v3.1A12 12 0 0 0 12 24z"/><path fill="#FBBC05" d="M5.34 14.3a7.2 7.2 0 0 1 0-4.6V6.6H1.33a12 12 0 0 0 0 10.8z"/><path fill="#EA4335" d="M12 4.77c1.76 0 3.35.6 4.6 1.8l3.43-3.44A12 12 0 0 0 1.33 6.6l4.01 3.1A7.15 7.15 0 0 1 12 4.77z"/></svg>';
const OJO = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="2.9"/><path class="raya" d="M3.5 20.5l17-17"/></svg>';

$$('.redes').forEach(r => {
  r.innerHTML = `<div class="o">o continúa con</div><div class="f"><button type="button" aria-label="Continuar con Facebook">${FB}</button><button type="button" aria-label="Continuar con Google">${GG}</button></div>`;
  const [f, g] = $$('button', r), b = $('.btn', r.closest('form'));
  f.onclick = () => conRed('facebook', 'Facebook', b);
  g.onclick = () => conRed('google', 'Google', b);
});
$$('.ojo').forEach(b => {
  b.innerHTML = OJO;
  b.onclick = () => { const i = b.previousElementSibling, v = i.type === 'password'; i.type = v ? 'text' : 'password'; b.setAttribute('aria-pressed', v); b.setAttribute('aria-label', v ? 'Ocultar contraseña' : 'Ver contraseña'); };
});
$$('[data-ir]').forEach(b => b.onclick = () => {
  if(ocupado) return;
  const c = $('input[name=email]', formulario(vista)); if(c) est.correo = limpio(c.value);
  ir(b.dataset.ir);
});
function pintaCodigo(){
  const v = $('#cod').value; $$('.codigo i').forEach((c, i) => { c.textContent = v[i] || ''; c.classList.toggle('aqui', i === Math.min(v.length, 5)); });
}
$('#cod').addEventListener('input', e => {
  e.target.value = e.target.value.replace(/\D/g, '').slice(0, 6); pintaCodigo();
  if(e.target.value.length === 6) formulario('codigo').requestSubmit();
});
$('#reenviar').onclick = async () => {
  if(ocupado || est.falta > 0) return;
  const err = $('.error', formulario('codigo')); err.textContent = '';
  $('#reenviar').disabled = true;
  try{ await mandarCodigo(est.correo, est.para); }catch(e){ err.textContent = texto(e); $('#reenviar').disabled = false; }
};
$('#otroCorreo').onclick = () => { if(!ocupado) ir(est.para === 'olvide' ? 'olvide' : 'crear'); };
/* scope local: solo sale de este celular */
const cerrar = () => limite(sb.auth.signOut({ scope:'local' }), 6000).catch(() => {});
$('#cancelar').onclick = async () => { if(ocupado) return; ocupado = true; await cerrar(); ocupado = false; est.correo = ''; ir('login'); };
$('#salir').onclick = async () => { if(ocupado) return; ocupado = true; try{ await cerrar(); est.correo = ''; await salirAlAcceso(); }finally{ ocupado = false; } };
$('#finBtn').onclick = () => { if(!ocupado) alaApp(); };

/* =================== ARRANQUE =================== */
async function quienEs(){
  if(!sb) return {};
  const q = new URLSearchParams(location.search), h = new URLSearchParams(location.hash.slice(1));
  const falloRed = q.get('error') || h.get('error'), volvia = q.has('code');
  let ses = null;
  try{ ses = (await limite(sb.auth.getSession(), 12000)).data.session; }catch(e){}
  if(falloRed || volvia) history.replaceState(null, '', location.pathname);
  if(falloRed) return { error:falloRed === 'access_denied' ? 'Cancelaste la entrada. Puedes intentarlo otra vez.' : 'No se pudo entrar con esa cuenta. Prueba con tu correo.' };
  if(!ses) return volvia ? { error:'No se pudo terminar de entrar. Inténtalo otra vez.' } : {};
  /* El servidor confirma de quién es la sesión; no basta con lo guardado en el celular. */
  let u = ses.user;
  try{
    const r = await limite(sb.auth.getUser(), 9000);
    if(r.error) throw r.error;
    u = r.data.user;
  }catch(e){ if(!sinRed(e)){ await cerrar(); return {}; } }
  let falta = false; try{ falta = await faltaClave(u); }catch(e){}
  return { u, falta };
}
/* ---------- TECLADO ----------
   Con el teclado abierto la pantalla NO se desliza con el dedo y la "cámara" se mueve sola para que
   se vea la casilla donde escribes (y, si cabe, también el botón). Al cerrarlo todo regresa a su lugar.
   Se mide con visualViewport (lo que de verdad se ve), así da igual el celular o el teclado. */
const vv = window.visualViewport;
let altoVisto = 0, anchoVisto = 0, corrido = 0, tCam = 0;
const casilla = () => { const e = document.activeElement; return e && e.tagName === 'INPUT' && app.contains(e) ? e : null; };
const visto = () => vv ? vv.height : innerHeight;
function conTeclado(i = casilla()){
  if(anchoVisto !== innerWidth){ anchoVisto = innerWidth; altoVisto = 0; }
  altoVisto = Math.max(altoVisto, visto());
  const abierto = !!i && altoVisto - visto() > 110;
  if(visto() !== altoAntes){ altoAntes = visto(); altoDesde = performance.now(); }
  /* iPhone: mientras abre da medidas a medias; solo se aprende el tamaño cuando ya no cambia (o si es más grande) */
  if(abierto){ const q = visto() / altoVisto; if(!IPHONE || q < parte || performance.now() - altoDesde > 280) parte = q; yaViene = 0; }
  return abierto || (!!i && performance.now() < yaViene);
}
/* iPhone: Safari 26 pone la dirección y las flechitas FLOTANDO encima de la página, arriba del teclado, y
   visualViewport no las descuenta: lo que quede ahí abajo no se ve. */
const IPHONE = CSS.supports('-webkit-touch-callout', 'none') || /iPhone|iPod/.test(navigator.userAgent);
const FLOTA = !IPHONE ? 0 : +((/Version\/(\d+)/.exec(navigator.userAgent) || [])[1] || 0) >= 26 ? 100 : 50;
let parte = +lee('duet_tec') || (IPHONE ? .657 : .62), yaViene = 0, fijo = null;      /* qué parte de la pantalla deja libre el teclado / "ya se va a abrir" */
const libre = () => {
  const real = altoVisto - visto() > 110 ? visto() : altoVisto * parte;
  return (IPHONE ? Math.min(real, altoVisto * parte) : real) - FLOTA;      /* a medio abrir ya se cuenta el teclado completo: sube UNA vez */
};
/* Lo que sube la pantalla (con animación) */
function correr(px){
  if(Math.abs(px - corrido) < 1) return;
  corrido = px; app.style.transform = px ? `translateY(${-px}px)` : '';
  /* La rayita de escribir se esconde mientras la pantalla se desliza: el iPhone la pinta aparte, ya en el lugar
     final, y se veía irse para arriba y regresar */
  sinRaya();
}
function sinRaya(){
  document.documentElement.classList.add('mueve');
  clearTimeout(tRaya); tRaya = setTimeout(() => document.documentElement.classList.remove('mueve'), 660);
}
/* Lo que el celular la mueve por su cuenta: se le quita AL INSTANTE (sin animación), si no tiembla */
let quitado = 0, sinDesde = 0, tRaya = 0, seFue = 0, tFue = 0, altoAntes = 0, altoDesde = 0;
function enderezar(){
  if(scrollY) scrollTo(0, 0);
  if(vv && vv.scale > 1.01) return;
  const mio = new DOMMatrix(getComputedStyle(app).transform).m42;
  const n = Math.round((vv ? vv.offsetTop : 0) - (app.getBoundingClientRect().top - mio - quitado));
  if(n !== quitado){ quitado = n; app.style.translate = n ? `0 ${n}px` : ''; }
  /* la orilla negra de arriba también se queda en su lugar */
  const o = document.getElementById('orillaA'), m = vv && vv.offsetTop ? `0 ${Math.round(vv.offsetTop)}px` : '';
  if(o.style.translate !== m) o.style.translate = m;
}
/* Face ID solo sale al tocar las casillas VACÍAS de iniciar sesión, y ya no cuando el teclado abrió una vez */
let yaAbrio = false;
const puedeCara = i => IPHONE && !yaAbrio && !!i.closest('#v-login') && $$('#v-login input').every(c => !c.value);
function camara(i = casilla()){
  const html = document.documentElement, abierto = conTeclado(i);
  /* Al autorrellenar, Safari suelta la casilla un instante y la vuelve a tomar: se espera tantito antes de bajar */
  if(i) sinDesde = 0;
  else if(fijo){
    if(!sinDesde) sinDesde = performance.now();
    if(performance.now() - sinDesde < 140){ enderezar(); setTimeout(camaraYa, 150); return; }
  }
  /* FACE ID (iPhone): al poner la contraseña guardada esconde el teclado un momento, pero la casilla SIGUE activa.
     No es que lo hayan cerrado: todo se queda quieto hasta 2.5 s. Con la palomita la casilla se suelta y cierra igual que siempre. */
  if(abierto) seFue = 0;
  else if(IPHONE && i && fijo){
    const ahora = performance.now();
    if(!seFue) seFue = ahora;
    if(ahora - seFue < 2500){
      enderezar(); clearTimeout(tFue); tFue = setTimeout(camaraYa, 2520 - (ahora - seFue)); return;
    }
  }
  if(!abierto){
    seFue = 0;
    if(html.classList.contains('tecla')){
      html.classList.remove('tecla');
      try{ localStorage.setItem('duet_tec', parte.toFixed(3)); }catch(e){}      /* la próxima vez ya sabe cuánto mide el teclado */
    }
    fijo = null; recoger(false); correr(0); enderezar(); return;
  }
  /* FACE ID (iPhone): sale justo cuando el teclado viene abriendo y lo esconde. Mientras pueda salir no se mueve NADA (ni lo
     negro ni las letras) hasta que el teclado lleva 250 ms abierto y quieto. En los demás toques sube al instante. */
  if(!(fijo && fijo.f === i.form) && puedeCara(i)){
    const quieto = performance.now() - altoDesde;
    if(quieto < 250){ enderezar(); clearTimeout(tFue); tFue = setTimeout(camaraYa, 260 - quieto); return; }
  }
  html.classList.add('tecla');
  /* Posiciones SIN lo que ya está corrido (la animación puede ir a la mitad) */
  const base = app.getBoundingClientRect().top;
  const f = i.form, hueco = libre(), aire = 14, cajas = $$('.campo,.codigo', f).filter(c => c.offsetParent);
  const pone = (a, b) => {                                     /* de la etiqueta de la casilla a, al final de la casilla b */
    const lab = a.previousElementSibling;
    return [(lab && lab.tagName === 'LABEL' ? lab : a).getBoundingClientRect().top - base, b.getBoundingClientRect().bottom - base];
  };
  /* Si caben todas las casillas juntas, la pantalla se queda quieta al pasar de una a otra */
  let [arriba, abajo] = pone(cajas[0], cajas[cajas.length - 1]);
  if(abajo - arriba + aire * 2 > hueco){ const c = i.closest('.campo,.codigo'); [arriba, abajo] = pone(c, c); }
  const fin = $('.btn', f).getBoundingClientRect().bottom - base;
  let y = 0;
  if(!IPHONE && fin + aire > hueco) y = fin + aire - hueco;    /* Android: que quepa hasta el botón… */
  if(arriba - aire < y) y = Math.max(0, arriba - aire);        /* …sin esconder la casilla */
  if(abajo + aire > y + hueco) y = abajo + aire - hueco;       /* iPhone: solo lo justo para ver las casillas (el usuario lo pidió poquito) */
  y = Math.round(y);
  /* Ya abierto se queda QUIETA (el teclado de la contraseña mide un poco distinto y la hacía temblar): solo se
     vuelve a mover si la casilla donde escribes no se ve. */
  /* iPhone: mientras el teclado va abriendo da medidas a medias; no se corrige nada hasta que deja de cambiar */
  const hora = performance.now();
  if(IPHONE && fijo && fijo.f === f && !fijo.medido && hora - altoDesde < 280){
    recoger(true); enderezar(); setTimeout(camaraYa, 300); return;
  }
  if(fijo && fijo.f === f && Math.abs(y - fijo.y) < 60){
    const c = i.closest('.campo,.codigo'), [a, b] = pone(c, c);
    if(y <= fijo.y + 14 || (fijo.medido && IPHONE && a >= fijo.y && b + 4 <= fijo.y + hueco)) y = fijo.y;
  }
  fijo = { f, y, medido:altoVisto - visto() > 110 };           /* medido: el teclado ya abrió de verdad */
  if(fijo.medido) yaAbrio = true;
  recoger(true); correr(y); enderezar();
}
const camaraYa = () => { cancelAnimationFrame(tCam); tCam = requestAnimationFrame(() => camara()); };
/* Unos celulares avisan el teclado antes, otros después: se revisa varias veces */
const camaraLuego = () => [0, 90, 260, 450, 700, 1000].forEach(ms => setTimeout(camaraYa, ms));
/* Tocar una casilla: PRIMERO se acomoda la pantalla y luego se abre el teclado. Si no, el iPhone la mueve él solo
   (de golpe) y se iba subiendo cada vez que cambiabas entre correo y contraseña. El foco se da con la pantalla ya
   en su lugar final, se regresa sin que se pinte y de ahí se desliza suave. */
let toque = null;
app.addEventListener('touchstart', e => { const t = e.touches[0]; toque = e.touches.length === 1 ? [t.clientX, t.clientY] : null; }, { passive:true });
app.addEventListener('touchend', e => {
  const i = e.target.closest('input'), t = e.changedTouches[0];
  if(!i || !toque || i === document.activeElement || ocupado || Math.hypot(t.clientX - toque[0], t.clientY - toque[1]) > 12) return;
  e.preventDefault();
  const antes = getComputedStyle(app).transform;
  app.style.transition = 'none';
  /* Sube al instante, sin esperar al teclado. Solo si puede salir Face ID se espera a que abra de verdad: si se
     adelanta, la pantalla subía y luego bajaba (26 dic 2026). */
  yaViene = puedeCara(i) ? 0 : performance.now() + 900;
  camara(i);
  const final = app.style.transform;
  /* Solo durante el foco (no se alcanza a pintar), si la casilla queda pegada al teclado se sube tantito: así Safari no la empuja */
  const sobra = i.getBoundingClientRect().bottom - (vv ? vv.offsetTop : 0) - (libre() - 40);
  if(sobra > 0) app.style.transform = `translateY(${Math.round(-corrido - sobra)}px)`;
  i.focus({ preventScroll:true });
  if(antes !== getComputedStyle(app).transform) sinRaya();
  app.style.transform = antes; app.getBoundingClientRect();
  app.style.transition = ''; app.style.transform = final;
}, { passive:false });
document.addEventListener('focusin', camaraLuego);
document.addEventListener('focusout', camaraLuego);
/* enderezar va EN el aviso, no un cuadro después: si no, se alcanza a ver el brinco */
if(vv) for(const ev of ['resize', 'scroll']) vv.addEventListener(ev, () => { enderezar(); camaraYa(); });
document.addEventListener('touchmove', e => {
  if(e.cancelable) e.preventDefault();                         /* ni deslizar, ni jalar para recargar, en ningún momento */
}, { passive:false });
/* Tocar fuera de la casilla cierra el teclado */
app.addEventListener('click', e => { const i = casilla(); if(i && !e.target.closest('input,button,a,label')) i.blur(); });

/* Al autorrellenar, el iPhone deja el correo SELECCIONADO (cuadro gris encima): mientras no toques ni escribas, no se pinta */
app.addEventListener('input', e => {
  const i = e.target, v = i.value || '', n = v.length - (i._n || 0); i._n = v.length;
  if(n > 2) document.documentElement.classList.add('relleno');
});
for(const ev of ['touchstart', 'keydown']) app.addEventListener(ev, e => { if(e.target.closest('input')) document.documentElement.classList.remove('relleno'); }, { passive:true });

/* MODO DE PRUEBA: duet/?prueba escribe en pantalla lo que hace el celular con el teclado (solo medidas,
   nunca lo que se escribe). Se quita cuando el teclado quede bien en iPhone. */
if(PRUEBA){
  const d = document.createElement('pre'), filas = [], t0 = performance.now(); let antes = '';
  d.id = 'prueba';
  d.style.cssText = 'position:fixed;left:0;right:0;top:0;z-index:99;margin:0;padding:4px 6px;font:10px/1.3 monospace;color:#7CFF9B;background:rgba(0,0,0,.72);pointer-events:none;white-space:pre-wrap';
  document.body.appendChild(d);
  const mira = () => {
    const n = [Math.round(visto()), Math.round(vv ? vv.offsetTop : 0), Math.round(scrollY), Math.round(app.getBoundingClientRect().top), Math.round(corrido), (casilla() || {}).id || '-', document.hasFocus() ? 'si' : 'NO'].join(' ');
    if(n !== antes){ antes = n; filas.push(((performance.now() - t0) / 1000).toFixed(2) + ' ' + n); if(filas.length > 14) filas.shift(); }
    d.style.top = (vv ? vv.offsetTop : 0) + 'px';
    d.textContent = 'v19 ' + innerWidth + 'x' + innerHeight + ' H' + Math.round(H) + ' tapa' + FLOTA + ' max' + Math.round(altoVisto) +
      '\nseg visto pan scroll app corrido casilla activa\n' + filas.join('\n');
    requestAnimationFrame(mira);
  };
  mira();
}

/* Girar o cambiar de tamaño (el teclado NO cuenta) */
let ancho = 0, tMed = 0;
addEventListener('resize', () => {
  clearTimeout(tMed);
  tMed = setTimeout(() => {
    camara();
    if(innerWidth === ancho && (casilla() || altoVisto - visto() > 110)) return;
    const w = W, h = H;
    ancho = innerWidth; medir(); ajustar(); armaManto();
    if(w === W && h === H) return;                             /* no cambió nada: lo negro no se toca */
    if(!$('#acceso').hidden && !ocupado) poner('A', FORMA.curva());
    else if(!hola.hidden) rondar(); else if(!fin.hidden) rodar();
  }, 140);
});
(async () => {
  ancho = innerWidth; medir(); armaManto(); conTeclado(); barras('#FFFFFF', '#FFFFFF');      /* conTeclado: aprende el alto sin teclado */
  /* EatShop perdió la sesión de este negocio: se pide otra vez la contraseña, con el correo ya puesto */
  const aviso = lee('duet_aviso', sessionStorage);
  const red = /[?&]code=/.test(location.search);
  const nuevo = !aviso && !lee(LLAVE_SES) && !/[?&#](code|error)=/.test(location.search + location.hash);
  const letras = Promise.race([Promise.all([document.fonts.load('700 22px Instrument'), document.fonts.load('500 27px Jakarta'), document.fonts.load('800 34px Marca')]).catch(() => {}), espera(1500)]);
  if(nuevo){ await letras; return abrirHola(); }
  let [{ u, falta, error }] = await Promise.all([quienEs(), letras]);
  if(aviso) try{ sessionStorage.removeItem('duet_aviso'); }catch(e){}
  if(u && falta){ est.correo = u.email || ''; est.para = 'crear'; return irAlAcceso('clave'); }
  /* No se pudo abrir la app (sin internet): se queda aquí para volver a intentar, sin dar vueltas solo */
  if(u && aviso) return abrirFin(aviso);
  /* Con Google / Facebook: si la cuenta se acaba de crear, primero la pantalla de los menús */
  if(u) return red && Date.now() - Date.parse(u.created_at) < 180000 ? abrirFin() : entrarYa();
  if(aviso) est.correo = limpio(lee('vp_ultimo_correo'));
  if(error || aviso) return irAlAcceso('login', error || aviso);
  abrirHola();
})();
})();
