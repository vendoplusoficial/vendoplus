/* =========================================================
   DUET UI · INICIO (25 dic 2026) — solo celular
   Arriba, en negro: saludo y la ganancia de hoy y la lupa (el + se quitó el 26 dic).
   Abajo, en blanco: los diseños de la Tienda digital por tipo de tienda, como baraja.
   · Deslizar a la IZQUIERDA = el siguiente; a la DERECHA = el anterior (el usuario lo corrigió el 26 dic).
   · El botón azul abre el diseño (duAbrir).
   LOS DISEÑOS TODAVÍA NO EXISTEN: el usuario los va a mandar. Mientras, nombre y descripción de relleno
   e IMÁGENES EN BLANCO. No inventes menús ni dibujos (se hicieron y pidió quitarlos).
========================================================= */
const DU_TIPOS = [['todos', 'Todos'], ['comida', 'Comida'], ['ropa', 'Ropa'], ['postres', 'Postres'], ['belleza', 'Belleza']];
const DU_IC = {
  lupa:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="11" cy="11" r="6.5"/><path d="m16 16 4 4"/></svg>',
  atras:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="m14.500 5.500-6.500 6.500 6.500 6.500"/></svg>',
  abrir:'<svg viewBox="0 0 28 28"><rect x="5" y="5" width="18" height="18" rx="5.500" transform="rotate(45 14 14)" fill="#fff"/><path d="m11.200 16.800 5.400-5.400M12.300 11.200h4.500v4.500" fill="none" stroke="#4695FE" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>'
};
/* Tres lugares por tipo de tienda, vacíos */
const DU_DISENOS = DU_TIPOS.slice(1).flatMap(([tipo, n]) => [1, 2, 3].map(k => ({ id:tipo + k, tipo, name:n + ' ' + k, desc:'Aquí va la descripción de este diseño.' })));

const du = { tipo:'todos', i:0, t:0, abierto:null };
const duDiseno = id => DU_DISENOS.find(d => d.id === id) || null;
const duLista = () => DU_DISENOS.filter(d => du.tipo === 'todos' || d.tipo === du.tipo);
const duCalma = () => { try{ return prefersLessMotion(); }catch(e){ return false; } };

/* SOLO estas llevan el diseño de Duet (26 dic 2026, lo pidió el usuario): las de la barra y lo que se abre desde ellas
   (horario = renglón de Perfil; portada = Stripe / Tienda digital sin Premium). Las demás siguen con el diseño viejo y SIN
   acceso en celular hasta que el usuario diga cómo van (Nueva venta se abre desde Tienda digital → Venta libre). */
const DU_VISTAS = ['inicio', 'history', 'stripefin', 'menu', 'portada', 'products', 'stats', 'account', 'horario', 'pasos'];

/* ---------- Pantalla de Inicio ---------- */
function renderInicio(){
  const hoy = new Date(), h = hoy.getHours(), saludo = h >= 5 && h < 12 ? 'buenos días' : (h >= 12 && h < 19 ? 'buenas tardes' : 'buenas noches');
  const ventas = visibleSales().filter(s => !s.cancelled && isSameDay(new Date(s.date), hoy));
  /* Quien no tiene permiso de ver ganancias ve lo que vendió */
  const ver = can('verGanancias'), monto = ver ? computeProfit(ventas).profit : round2(ventas.reduce((a, s) => a + s.total, 0));
  const mio = mdCfg().active && !du.cambia ? duDiseno(mdCfg().du) : null;      /* tienda activa: se ve el diseño elegido */
  return `<section class="du">
    <header class="du-negro">
      <div class="du-top"><h1>Hola, ${saludo}</h1><button type="button" class="du-red" onclick="duBuscar()" aria-label="Buscar">${DU_IC.lupa}</button></div>
      <div class="du-din"><small>${ver ? 'Ganancia de hoy' : 'Vendido hoy'}</small><b>${formatMoney(monto)}</b>${du.cambia ? '<button type="button" class="du-cambiar" onclick="duCambia(false)">Cancelar</button>' : ''}</div>
    </header>
    <div class="du-hoja">${mio ? `
      <div class="du-mia-top"><b>Tu diseño</b>${can('gestionarProductos') ? '<button type="button" class="du-cambiar" onclick="duCambia(true)">Cambiar</button>' : ''}</div>
      <section class="du-mia" onclick="duAbrir('${mio.id}', this.querySelector('.du-azul'))">${duTarjeta(mio)}</section>` : `
      <nav class="du-tipos" aria-label="Tipo de tienda">${DU_TIPOS.map(([k, n]) => `<button type="button" class="du-tipo${k === du.tipo ? ' on' : ''}" aria-pressed="${k === du.tipo}" onclick="duTipo('${k}', this)">${n}</button>`).join('')}</nav>
      <div class="du-baraja" data-morph-keep="baraja" role="group" aria-label="Diseños para tu tienda"></div>`}
    </div>
  </section>`;
}
EXTRA_VIEWS.inicio = renderInicio;
/* "Cambiar" / "Cancelar": de tu diseño a la baraja y de regreso */
function duCambia(si){
  du.cambia = si; render(); duLado = si ? -1 : 1;
  if(!duCalma()) duDeLado(document.querySelectorAll('.du-tipos, .du-baraja, .du-mia-top, .du-mia'));
}

/* ---------- Activa tu tienda (28 dic, lo pidió el usuario) ----------
   Al tocar "Usar" sin la tienda activa: tres cuadros blancos (datos del restaurante, productos y activar), cada uno con su línea
   de 2 puntitos al lado, que se pinta de azul cuando el paso está listo. Usa los formularios de siempre. */
function duPasosEstado(){
  const c = mdCfg(), b = (currentUser() || {}).business || {}, wa = mdWhatsapp(), n = DB.getProducts().filter(p => p.active).length;
  const datos = [
    ['Nombre y logo', (b.name || '').trim() || 'Falta el nombre', !!(b.name || '').trim(), 'openBusinessForm()'],
    ['WhatsApp', wa ? mdWhatsappLabel() : 'Aquí te llegan los pedidos', !!wa, 'mdOpenWhatsappForm()'],
    ['Entrega y ubicación', c.delivery.on === null ? 'Cómo entregas y dónde estás' : !mdValidLatLng(c.delivery.lat, c.delivery.lng) ? 'Falta tu ubicación' : c.delivery.on ? (c.delivery.ghost ? 'Solo a domicilio' : 'En tienda y a domicilio') : 'Solo en tienda', c.delivery.on !== null && !!mdValidLatLng(c.delivery.lat, c.delivery.lng), 'mdOpenDeliveryForm()']
  ];
  return { datos, n, ok:[datos.every(x => x[2]), n > 0, c.active] };
}
function renderPasos(){
  const e = duPasosEstado(), d = duDiseno(mdCfg().du), listo = e.ok[0] && e.ok[1];
  const paso = (k, tit, txt, mas) => `<div class="du-paso${e.ok[k] ? ' ok' : ''}"><i class="du-linea" aria-hidden="true"></i><section><h2>${tit}</h2>${txt ? `<p>${txt}</p>` : ''}${mas}</section></div>`;
  return `<div class="du-cab du-pasos-cab"><span>Tu diseño</span><b>${escapeHtml(d ? d.name : 'Tienda digital')}</b><small>${e.ok.filter(Boolean).length} de 3 pasos listos</small></div>
    <div class="du-pasos">
      ${paso(0, 'Datos del restaurante', '', `<div class="du-datos">${e.datos.map(([t, s, ok, f]) => `<button type="button" onclick="${f}"><span><b>${t}</b><small${ok ? '' : ' class="falta"'}>${escapeHtml(s)}</small></span>${icon(ok ? 'check' : 'chevronRight')}</button>`).join('')}</div>`)}
      ${paso(1, 'Productos del menú', e.n ? (e.n === 1 ? '1 producto en tu menú' : e.n + ' productos en tu menú') : 'Sube al menos uno para empezar', `<div class="du-p-acc"><button type="button" class="btn ${e.n ? 'white' : 'primary'}" onclick="openProductForm()">${icon('plus')} Agregar producto</button>${e.n ? `<button type="button" class="btn white" onclick="goTo('products')">Ver todos</button>` : ''}</div>`)}
      ${paso(2, 'Activar Tienda digital', listo ? 'Todo listo. Actívala y comparte tu link' : 'Completa los pasos de arriba', `<div class="du-p-acc"><button type="button" class="btn primary" onclick="duActivar()" ${listo ? '' : 'disabled'}>Activar</button></div>`)}
    </div>`;
}
EXTRA_VIEWS.pasos = renderPasos;
function duActivar(){
  const c = mdCfg();
  if(c.payments.transfer === null){ c.payments.transfer = false; mdSaveCfg(c); }      /* empieza sin transferencia; se cambia en la ruedita */
  mdActivate();                                                 /* sin Premium abre su portada (vendo-premium.js) */
  if(mdCfg().active){ du.cambia = false; goTo('inicio'); }
}

/* Historial vive dentro de Estadísticas (lo pidió el usuario): en lo negro, Resumen | Historial. Solo celular */
const DU_PEST = { stats:'Resumen', history:'Historial' };
window.duPestanas = () => vpCasa() !== 'inicio' ? '' : `<div class="du-cab du-pest"><div class="du-seg${currentView === 'history' ? ' dos' : ''}"><i aria-hidden="true"></i>${Object.entries(DU_PEST).map(([v, n]) => `<button type="button" aria-pressed="${v === currentView}" onclick="if(currentView !== '${v}') goTo('${v}')">${n}</button>`).join('')}</div></div>`;

/* ---------- Entradas ----------
   Lo negro está arriba, así que entra DE ARRIBA HACIA ABAJO, completo (el nombre y su dato van en la misma pieza: por eso no se
   abre ninguna raya blanca en medio). Los nombres llegan desde la izquierda y lo de la hoja sube. NO uses la curva del
   acceso aquí (se probó y el usuario pidió algo propio de cada sección).
   TODO con transform / opacity en animaciones del navegador (nada cuadro por cuadro con JavaScript): así va fluido con
   ahorro de energía y en Android de gama baja. */
function duEsVista(){ return vpCasa() === 'inicio' && DU_VISTAS.includes(currentView); }
const DU_SUAVE = 'cubic-bezier(.22,1,.36,1)';
function duAnima(el, cuadros, ms, delay, ease){
  if(!el || !el.animate) return;
  if(el._duA) el._duA.cancel();
  el._duA = el.animate(cuadros, { duration:ms, delay:delay || 0, easing:ease || DU_SUAVE, fill:'backwards' });
}
/* TODO entra de lado (27 dic, lo pidió el usuario): si vas a una sección de más a la derecha en la barra, desde la IZQUIERDA;
   si regresas a una de más a la izquierda, desde la DERECHA. Junto y sin esperar: así la hoja nunca se ve vacía. */
const DU_ORDEN = { inicio:0, stripefin:1, menu:2, portada:2, products:3, stats:4, history:5, account:6, horario:7, pasos:.5 };
let duLado = -1;
const duDeLado = (els, ms) => { for(const n of els) if(n.offsetHeight && n.getBoundingClientRect().top < innerHeight * 1.5) duAnima(n, [{ opacity:0, transform:`translateX(${duLado * 38}vw)` }, { opacity:1, offset:.6 }, { opacity:1, transform:'none' }], ms || 520); };
const DU_BAJA = 'cubic-bezier(.3,.9,.25,1)';
/* LO NEGRO DE LAS SECCIONES ES UNA SOLA PIEZA (#duTela), siempre la misma: al cambiar de sección solo se mueve.
   Antes cada sección traía la suya dentro de #view y, al entrar a Tienda digital y Perfil, el iPhone la dibujaba gris un rato.
   duTelaPon la deja hasta donde termina lo negro (la barra, o el .du-cab si la sección trae) y dice hasta dónde quedó. */
const DU_TELA = 640;
let duMira = null;
function duTelaPon(){
  const app = document.querySelector('.app'), w = document.getElementById('view'), barra = app.querySelector(':scope > .topbar');
  let t = document.getElementById('duTela');
  if(!t){ t = document.createElement('div'); t.id = 'duTela'; app.insertBefore(t, w); }
  const cab = w.querySelector('.du-cab'); let y = barra.offsetHeight - 1;
  if(cab){ const a = app.getBoundingClientRect(), c = cab.getBoundingClientRect(); y = (c.bottom - a.top) * cab.offsetHeight / c.height - 28; }
  t.style.top = (y - DU_TELA).toFixed(1) + 'px';
  if(window.ResizeObserver && t._cab !== cab){ t._cab = cab; if(duMira) duMira.disconnect(); if(cab){ duMira = new ResizeObserver(() => { if(cab.isConnected) duTelaPon(); }); duMira.observe(cab); duMira.observe(barra); } }
  return y;
}
/* Hasta dónde llega lo negro AHORITA en la pantalla (aunque vaya a media animación) */
function duBorde(){
  const y = el => el.getBoundingClientRect(), hoja = document.querySelector('.du-hoja');
  if(hoja) return y(hoja).top;
  const barra = document.querySelector('.app > .topbar'), t = document.getElementById('duTela'); if(!barra) return 0;
  return Math.max(0, y(barra).bottom, t ? y(t).bottom : 0);
}
/* La orilla de abajo (donde va la dirección de Safari). Safari solo se entera del color nuevo si la pieza es NUEVA */
function duPiso(){
  const v = document.getElementById('duAbajo'); if(v) v.remove();
  const n = document.createElement('div'); n.id = 'duAbajo'; document.body.appendChild(n); return n;
}
/* antes = hasta dónde llegaba lo negro en la sección anterior. Lo negro NO vuelve a empezar: solo se completa o se recoge
   lo que falte, y si mide igual no se mueve. Únicamente baja completo si la pantalla no tenía nada de negro. */
function duEntra(primera, antes, de){
  if(duCalma()) return;
  if(DU_PEST[de] && DU_PEST[currentView]){                       /* Resumen <-> Historial: lo negro quieto, la pastilla se desliza */
    const c = document.querySelector('#view > .du-pest');
    duAnima(c.querySelector('i'), [{ transform:`translateX(${currentView === 'history' ? 0 : 100}%)` }, { transform:`translateX(${currentView === 'history' ? 100 : 0}%)` }], 380);
    return duDeLado([...c.parentElement.children].filter(h => h !== c));
  }
  const nav = document.getElementById('vpCelNav');
  const sube = [{ opacity:0, transform:'translateY(40px)' }, { opacity:1, transform:'none' }];
  const desde = px => [{ transform:`translateY(${px.toFixed(1)}px)` }, { transform:'none' }];
  const falta = (el, final) => (antes - final) / (el.getBoundingClientRect().height / el.offsetHeight || 1);
  if(currentView === 'inicio'){
    const v = document.querySelector('.du'); if(!v) return;
    const hoja = v.querySelector('.du-hoja');
    /* Aquí lo negro es el fondo: la hoja blanca lo destapa o lo tapa */
    if(primera) duAnima(hoja, [{ transform:'translateY(100vh)' }, { transform:'none' }], 900, 40, 'cubic-bezier(.6,0,.14,1)');
    else{
      const f = antes > 0 ? falta(hoja, duBorde()) : -v.querySelector('.du-negro').offsetHeight;
      if(Math.abs(f) > 3) duAnima(hoja, desde(f), 560, 32, DU_BAJA);
    }
    if(primera) duAnima(v.querySelector('.du-baraja, .du-mia'), sube, 620, 240);
    duDeLado(v.querySelectorAll(primera ? '.du-top > *, .du-din' : '.du-top > *, .du-din, .du-tipos, .du-baraja, .du-mia-top, .du-mia'));
  }else{
    const barra = document.querySelector('.app > .topbar'); if(!barra) return;
    if(barra._duA){ barra._duA.cancel(); barra._duA = null; }
    const w = document.getElementById('view'), cab = w.querySelector('.du-cab'), tela = document.getElementById('duTela');
    if(tela._duA){ tela._duA.cancel(); tela._duA = null; }
    const y = tela.offsetTop + DU_TELA;                          /* ya quedó en su lugar final (duTelaPon) */
    if(primera || !(antes > 0)){
      const baja = desde(-(y + 30));
      duAnima(barra, baja, 560, 32, DU_BAJA); duAnima(tela, baja, 560, 32, DU_BAJA);
    }else{
      const f = falta(barra, 0) - y;
      if(Math.abs(f) > 3){
        duAnima(tela, desde(f), f > 0 ? 480 : 380, 0, DU_BAJA);
        /* Al recogerse va encima: lo de la sección se destapa en lugar de verse sobre lo negro */
        if(f > 0 && !cab){ tela.style.zIndex = 1; tela._duA.onfinish = tela._duA.oncancel = () => { tela.style.zIndex = ''; }; }
      }
    }
    duDeLado(barra.querySelectorAll('.vp-topname, #duAcc'));
    if(!cab) duDeLado(w.children);
    else{
      duDeLado(cab.children);
      for(let n = cab; n !== w; n = n.parentElement) duDeLado([...n.parentElement.children].filter(h => h !== n));
    }
  }
  if(primera) duAnima(nav, sube, 700, 420);
}
/* Quita lo negro de la carga (du-carga-pre, en index.html) cuando la pantalla YA está lista: así nunca se ve otra antes */
function duCargaFin(){
  const c = document.documentElement.classList;
  if(!c.contains('du-carga')) return true;
  const acceso = document.body.classList.contains('auth-open');
  if(c.contains('vp-cargando') || window.__duEspera || !(acceso || (AUTH.isLogged() && document.getElementById('view').firstElementChild))) return false;
  c.remove('du-carga'); duPiso();                              /* negro hasta la dirección mientras carga; luego del color de la sección */
  if(c.contains('du-vuelve')) duSalida();
  else if(!acceso && duEsVista()) duEntra(true);
  return true;
}
/* ---------- Al salirse de la app y volver ----------
   Se tapa con el nombre (#duNombre, negro como al inicio del acceso) y al volver sube, se va a la derecha y lo negro se recoge.
   Solo al VOLVER: al recargar o abrir de cero van las bolitas. */
function duSalida(){
  const n = document.getElementById('duNombre'), c = document.documentElement.classList;
  const fin = () => { duSalida.va = 0; clearTimeout(duSalida.p); c.remove('du-vuelve', 'du-sube', 'du-sale'); duPiso(); n.getAnimations({ subtree:true }).forEach(a => a.cancel()); };
  clearTimeout(duSalida.t);
  duSalida.t = setTimeout(() => {
    if(document.hidden) return;
    if(duCalma() || !n.animate) return fin();
    [...n.children].forEach((e, i) => e.animate([{ opacity:1, transform:'none' }, { opacity:0, transform:'translateX(62vw)' }], { duration:460, delay:i * 50, easing:'cubic-bezier(.7,0,.84,.3)', fill:'both' }));
    duSalida.va = 1;
    duSalida.p = setTimeout(() => { c.add('du-sale'); duPiso(); }, 460);      /* lo negro ya despegó de abajo: la orilla regresa a su color */
    n.animate([{ transform:'none' }, { transform:'translateY(-112%)' }], { duration:760, delay:300, easing:'cubic-bezier(.7,0,.16,1)', fill:'both' }).onfinish = () => { if(!document.hidden && duSalida.va) fin(); };
  }, Math.max(0, 1050 - (Date.now() - window.__duDesde)));
}
(function(){
  let fue = 0, yendo = false;
  const c = document.documentElement.classList, guarda = v => { try{ v ? sessionStorage.setItem('du_fuera', '1') : sessionStorage.removeItem('du_fuera'); }catch(e){} };
  /* Recargar o irse a otra página también "esconde", pero avisa antes con pagehide */
  addEventListener('pagehide', () => { if(!document.hidden){ yendo = true; guarda(false); } });
  addEventListener('pageshow', () => { yendo = false; });
  document.addEventListener('visibilitychange', () => {
    if(document.hidden){
      const b = document.body.classList;
      if(yendo || !c.contains('duet-cel') || c.contains('du-carga') || b.contains('auth-open') || b.contains('dm-mode') || vpCasa() !== 'inicio') return;
      fue = Date.now(); guarda(true);
      clearTimeout(duSalida.t); clearTimeout(duSalida.p); duSalida.va = 0;
      document.getElementById('duNombre').getAnimations({ subtree:true }).forEach(a => a.cancel());
      c.remove('du-sube', 'du-sale'); c.add('du-vuelve'); duPiso();
    }else{
      guarda(false);
      if(!fue || !c.contains('du-vuelve')) return;
      if(Date.now() - fue < 700){ c.remove('du-vuelve'); duPiso(); return; }      /* ni alcanzó a salirse */
      window.__duDesde = Date.now(); c.add('du-sube'); duPiso(); duSalida();
    }
  });
})();
function duCargaEspera(){ if(!duCargaFin()) setTimeout(duCargaEspera, 50); }

/* ---------- La baraja ---------- */
function duTarjeta(d){
  return `<article class="du-carta" data-id="${d.id}"><div class="du-c-top"><div><h2>${escapeHtml(d.name)}</h2><p>${escapeHtml(d.desc)}</p></div>
      <button type="button" class="du-azul" aria-label="Ver el diseño ${escapeHtml(d.name)}">${DU_IC.abrir}</button></div>
    <div class="du-c-foto"><div class="du-tel"></div></div></article>`;
}
function duArma(){
  const b = document.querySelector('.du-baraja'); if(!b) return;
  if(b._tipo === du.tipo) return;
  b._tipo = du.tipo;
  duPara(); du.t = 0; du.meta = 0;
  const l = duLista(); if(du.i >= l.length) du.i = 0;
  b.innerHTML = l.map(duTarjeta).join('');
  duPinta();
  if(!b._listo){ b._listo = true; duGestos(b); }
}
/* t = cuánto va el dedo: de 0 a 1 hacia la izquierda (sale la de enfrente, sigue la próxima),
   de 0 a -1 hacia la derecha (regresa la anterior desde la izquierda) */
function duLugar(k, n, t, W){
  let p = (k - du.i + n) % n;
  if(t < 0 && n > 1 && p === n - 1) p = -1;
  p -= t;
  const x = p >= 3 || p <= -1;
  if(p < 0){ const q = Math.min(1, -p); return { p, x, o:'50% 100%', m:`translate(${-q * W}px, ${q * 26}px) rotate(${-q * 13}deg) scale(1)`, a:1, z:20 }; }
  const q = Math.min(p, 3);
  return { p, x, o:'50% 0', m:`translate(0px, ${-q * 19}px) rotate(${-q * 2}deg) scale(${1 - q * .045})`, a:p >= 3 ? 0 : p > 2 ? 3 - p : 1, z:10 - Math.round(p) };
}
function duPinta(){
  const b = document.querySelector('.du-baraja'); if(!b) return;
  const cs = b.children, n = cs.length, W = b.clientWidth * 1.250;
  for(let k = 0; k < n; k++){
    const l = duLugar(k, n, du.t, W), s = cs[k].style;
    s.transformOrigin = l.o; s.transform = l.m; s.opacity = l.a; s.zIndex = l.z; s.visibility = l.x ? 'hidden' : 'visible';
    cs[k].inert = Math.abs(l.p) > .5;
  }
}
/* Suelta con resorte (sin rebote), con la velocidad que traía el dedo. El resorte se calcula completo de una vez y
   lo mueve el navegador: no depende de que el JavaScript alcance cada cuadro */
function duPara(){ (du.anims || []).forEach(a => { a.onfinish = null; a.cancel(); }); du.anims = null; }
function duSuelta(meta, vel){
  duPara(); du.meta = meta;
  const b = document.querySelector('.du-baraja');
  const fin = () => { duPara(); du.meta = 0; const n = duLista().length; du.i = (du.i + meta + n) % n; du.t = 0; duPinta(); };
  if(!b || duCalma() || !b.animate) return fin();
  let t = du.t, v = vel || 0; const K = 190, C = 2 * Math.sqrt(K), pasos = [t];
  for(let j = 0; j < 90; j++){
    for(let q = 0; q < 4; q++){ const h = 1 / 240; v += (-K * (t - meta) - C * v) * h; t += v * h; }
    if((Math.abs(t - meta) < .002 && Math.abs(v) < .03) || (meta && Math.abs(t) >= 1)) break;
    pasos.push(t);
  }
  pasos.push(meta);
  const cs = b.children, n = cs.length, W = b.clientWidth * 1.250, lado = Math.sign(meta || du.t) * 1e-6;
  du.anims = [];
  for(let k = 0; k < n; k++){
    const ls = pasos.map(x => duLugar(k, n, x || lado, W));
    if(ls.every(l => l.x)) continue;
    const s = cs[k].style; s.visibility = 'visible'; s.transformOrigin = ls[0].o;
    du.anims.push(cs[k].animate(ls.map(l => ({ transform:l.m, opacity:l.x && l.p > 0 ? 0 : l.a })), { duration:(pasos.length - 1) * 1000 / 60, fill:'both' }));
  }
  if(!du.anims.length) return fin();
  du.anims[0].onfinish = fin;
}
function duGestos(b){
  let g = null;
  /* Si tocan mientras la carta aún se mueve, el cambio se da por hecho y se puede seguir deslizando */
  const cierra = () => { duPara(); const n = b.children.length; du.i = (du.i + (du.meta || 0) + n) % n; du.meta = 0; du.t = 0; duPinta(); };
  b.addEventListener('pointerdown', e => {
    if(g || e.button) return;
    if(du.anims) cierra();
    g = { id:e.pointerId, x:e.clientX, y:e.clientY, v:0, ux:e.clientX, ut:e.timeStamp, mueve:false };
  });
  b.addEventListener('pointermove', e => {
    if(!g || e.pointerId !== g.id) return;
    const dx = e.clientX - g.x;
    if(!g.mueve){
      if(Math.abs(dx) < 7 || Math.abs(dx) < Math.abs(e.clientY - g.y)) return;
      g.mueve = true; g.x = e.clientX; g.ux = e.clientX; try{ b.setPointerCapture(g.id); }catch(x){} return;
    }
    const w = b.getBoundingClientRect().width, dt = e.timeStamp - g.ut;
    if(dt > 0){ g.v = .6 * ((g.ux - e.clientX) / w / dt * 1000) + .4 * g.v; g.ux = e.clientX; g.ut = e.timeStamp; }
    du.t = b.children.length < 2 ? -dx / w * .15 : Math.max(-.98, Math.min(.98, -dx / w));
    duPinta();
  });
  const fin = e => {
    if(!g || e.pointerId !== g.id) return;
    const a = g; g = null;
    if(!a.mueve) return;
    b._ultimo = Date.now();
    const v = e.timeStamp - a.ut > 90 ? 0 : a.v;
    let meta = 0;
    if(e.type !== 'pointercancel' && b.children.length > 1 && (Math.abs(du.t) > .28 || (Math.abs(v) > .7 && v * du.t > 0))) meta = Math.sign(du.t);
    if(meta) vibrate(8);
    duSuelta(meta, v);
  };
  /* Aquí el dedo mueve cartas, no la página. Va así y no con touch-action:none: con eso Chrome se comía el toque siguiente */
  b.addEventListener('touchmove', e => { if(e.cancelable) e.preventDefault(); }, { passive:false });
  b.addEventListener('pointerup', fin); b.addEventListener('pointercancel', fin);
  b.addEventListener('click', e => {
    if(Date.now() - (b._ultimo || 0) < 250) return;
    const c = e.target.closest('.du-carta'); if(c && !c.inert) duAbrir(c.dataset.id, c.querySelector('.du-azul'));
  });
}
function duTipo(k, btn){
  if(k === du.tipo) return;
  const claves = DU_TIPOS.map(x => x[0]), dir = claves.indexOf(k) > claves.indexOf(du.tipo) ? 1 : -1;
  du.tipo = k; du.i = 0; vibrate(6);
  const nav = btn.parentNode;
  nav.querySelectorAll('.du-tipo').forEach(b => { const si = b === btn; b.classList.toggle('on', si); b.setAttribute('aria-pressed', si); });
  nav.scrollTo({ left:btn.offsetLeft - (nav.clientWidth - btn.offsetWidth) / 2, behavior:duCalma() ? 'auto' : 'smooth' });
  duArma();
  const b = document.querySelector('.du-baraja');
  if(b.animate && !duCalma()) b.animate([{ opacity:0, transform:`translateX(${dir * 46}px)` }, { opacity:1, transform:'none' }], { duration:380, easing:'cubic-bezier(.22,1,.36,1)' });
}

/* ---------- Un diseño por dentro ---------- */
function duAbrir(id, desde){
  const d = duDiseno(id); if(!d || du.abierto) return;
  const p = document.createElement('div');
  p.className = 'du-fs'; p.id = 'duFs'; p.setAttribute('role', 'dialog'); p.setAttribute('aria-modal', 'true'); p.setAttribute('aria-label', d.name);
  p.innerHTML = `<div class="du-fs-in">
    <div class="du-fs-top"><button type="button" class="du-atras" onclick="duCerrar()" aria-label="Regresar">${DU_IC.atras}</button></div>
    <h1>${escapeHtml(d.name)}</h1>
    <div class="du-acc"><button type="button" class="du-usar" onclick="duUsar('${d.id}')">Usar</button></div>
    <p class="du-desc">${escapeHtml(d.desc)}</p>
    <div class="du-fotos" role="group" aria-label="Fotos del diseño">${'<div class="du-tel"></div>'.repeat(3)}</div>
    <div class="du-term"><b>Términos y condiciones</b><p>Al usar este diseño cambia cómo ven tus clientes tu Tienda digital. Tus productos y precios no se modifican.</p></div>
    <div class="du-marca"><b>DUET</b><span>UI/UX</span></div>
  </div>`;
  document.body.appendChild(p); du.abierto = p;
  document.body.classList.add('du-fs-on');
  if(!window.VendoNative) try{ history.pushState(Object.assign({}, history.state, { duFs:1 }), ''); }catch(e){}
  /* Se abre desde el botón azul, como "Comenzar" del acceso */
  if(p.animate && !duCalma()){
    const r = desde ? desde.getBoundingClientRect() : { left:innerWidth / 2, top:innerHeight / 2, width:0, height:0 };
    const x = r.left + r.width / 2, y = r.top + r.height / 2, D = 2 * Math.ceil(Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y))), L = Math.round(D / 3);
    const t = document.createElement('i'); t.className = 'du-tinte'; t.style.cssText = `width:${L}px;height:${L}px;left:${x - L / 2}px;top:${y - L / 2}px`;
    document.body.appendChild(t);
    p.animate([{ opacity:0 }, { opacity:0, offset:.97 }, { opacity:1 }], { duration:260, fill:'backwards' });
    t.animate([{ transform:`scale(${Math.max(1, r.width) / L})` }, { transform:'scale(3.05)' }], { duration:420, easing:'cubic-bezier(.55,0,.2,1)', fill:'forwards' });
    t.animate([{ opacity:1 }, { opacity:0 }], { duration:260, delay:270, easing:'ease-out', fill:'forwards' }).onfinish = () => t.remove();
    duAnima(p.firstElementChild, [{ transform:'translateY(34px)' }, { transform:'none' }], 520, 260);
  }
  p.querySelector('.du-atras').focus({ preventScroll:true });
}
function duCerrar(yaSalio){
  const p = du.abierto; if(!p) return;
  if(!yaSalio && !window.VendoNative && history.state && history.state.duFs){ history.back(); return; }   /* popstate la cierra */
  if(yaSalio === true && history.state && history.state.duFs) try{ const s = Object.assign({}, history.state); delete s.duFs; history.replaceState(s, ''); }catch(e){}
  du.abierto = null; p.removeAttribute('id');
  document.body.classList.remove('du-fs-on');
  if(!p.animate || duCalma()){ p.remove(); return; }
  p.style.pointerEvents = 'none';
  p.animate([{ opacity:1, transform:'none' }, { opacity:0, transform:'translateY(26px)' }], { duration:230, easing:'cubic-bezier(.4,0,.8,.4)', fill:'forwards' }).onfinish = () => p.remove();
}
/* En captura: así el Atrás del celular cierra esto y no llega al que regresa a la pantalla principal */
window.addEventListener('popstate', e => {
  const f = du.luego; du.luego = null;
  if(du.busca){ e.stopImmediatePropagation(); duBuscaCierra(true); if(f) f(); return; }
  if(du.abierto){ e.stopImmediatePropagation(); duCerrar('pop'); if(f) f(); }
}, true);
/* Cierra y luego hace algo (abrir otra sección), sin dejar una entrada de más en el historial: si no, Atrás pedía dos toques */
function duSal(cierra, luego){
  if(!window.VendoNative && history.state && history.state.duFs){ du.luego = luego; history.back(); }
  else{ cierra(true); luego(); }
}
function duAtras(){ if(du.busca){ duBuscaCierra(true); return true; } if(du.abierto){ duCerrar('pop'); return true; } return false; }

/* Guarda el elegido (mdCfg().du). Los diseños todavía no existen: la Tienda digital del cliente se ve como siempre */
function duUsar(id){
  if(!requirePerm('gestionarProductos', 'No tienes permiso para cambiar la Tienda digital')) return;
  const c = mdCfg(); c.du = id; mdSaveCfg(c);
  duSal(duCerrar, () => {
    du.cambia = false;
    if(!c.active) return goTo('pasos');
    render(); toast('Diseño elegido');
  });
}

/* ---------- La lupa: abre las secciones ---------- */
function duSecLista(){
  return [['menu', 'Tienda digital'], ['sale', 'Venta libre'], ['products', 'Productos'], ['stats', 'Estadísticas'], ['history', 'Historial'], ['stripefin', 'Stripe'], ['account', 'Perfil']]
    .filter(x => (x[0] !== 'stripefin' || isOwner()) && (x[0] !== 'products' || can('gestionarProductos'))).map(([v, n]) => ({ v, n }));
}
function duBuscar(){
  if(du.busca) return;
  const p = document.createElement('div');
  p.className = 'du-fs du-busca'; p.setAttribute('role', 'dialog'); p.setAttribute('aria-modal', 'true'); p.setAttribute('aria-label', 'Buscar');
  p.innerHTML = `<div class="du-b-top"><button type="button" class="du-atras" onclick="duBuscaCierra()" aria-label="Regresar">${DU_IC.atras}</button>
    <label>${DU_IC.lupa}<input type="search" placeholder="Buscar" autocomplete="off" enterkeyhint="search" oninput="duBuscaPinta(this.value)" onkeydown="if(event.key==='Enter')this.blur()"></label></div><div class="du-b-res"></div>`;
  document.body.appendChild(p); du.busca = p; document.body.classList.add('du-fs-on');
  if(!window.VendoNative) try{ history.pushState(Object.assign({}, history.state, { duFs:1 }), ''); }catch(e){}
  duBuscaPinta('');
  p.querySelector('.du-b-res').addEventListener('touchmove', () => { const i = p.querySelector('input'); if(document.activeElement === i) i.blur(); }, { passive:true });
  p.querySelector('input').focus({ preventScroll:true });
  if(p.animate && !duCalma()) p.animate([{ opacity:0, transform:'translateY(22px)' }, { opacity:1, transform:'none' }], { duration:300, easing:'cubic-bezier(.22,1,.36,1)' });
}
function duBuscaPinta(q){
  const w = mdiNorm(q || '').split(' ').filter(Boolean), si = t => { const n = mdiNorm(t); return w.every(x => n.includes(x)); };
  const fila = (v, tit) => `<button type="button" class="du-b-fila" data-acc="${v}"><span><b>${escapeHtml(tit)}</b></span>${icon('chevronRight')}</button>`;
  const secs = duSecLista().filter(x => si(x.n)).map(x => fila(x.v, x.n));
  const g = (t, l) => l.length ? `<h2>${t}</h2>${l.join('')}` : '';
  const r = du.busca.querySelector('.du-b-res');
  r.innerHTML = g('Secciones', secs) || `<p class="du-b-nada">No encontramos “${escapeHtml(q)}”</p>`;
  r.scrollTop = 0;
  r.onclick = e => {
    const b = e.target.closest('[data-acc]'); if(!b) return;
    duSal(duBuscaCierra, () => { if(b.dataset.acc === 'stripefin') stAbrir(); else goTo(b.dataset.acc); });
  };
}
function duBuscaCierra(yaSalio){
  const p = du.busca; if(!p) return;
  if(!yaSalio && !window.VendoNative && history.state && history.state.duFs){ history.back(); return; }
  if(yaSalio && history.state && history.state.duFs) try{ const s = Object.assign({}, history.state); delete s.duFs; history.replaceState(s, ''); }catch(e){}
  du.busca = null; document.body.classList.remove('du-fs-on');
  p.remove();
}

/* Periodo de ventas: se jala hacia abajo con el dedo y se quita (la rayita de arriba o la hoja completa si está hasta arriba) */
function duJala(h){
  let g = null;
  h.addEventListener('touchstart', e => { const t = e.touches[0]; g = e.touches.length === 1 && h.scrollTop <= 0 && !e.target.closest('input') ? { x:t.clientX, y:t.clientY, d:0, v:0, uy:t.clientY, ut:e.timeStamp, t0:e.timeStamp } : null; }, { passive:true });
  h.addEventListener('touchmove', e => {
    if(!g) return;
    const t = e.touches[0], dy = t.clientY - g.y;
    if(!g.va){
      if(dy < -4 || Math.abs(t.clientX - g.x) > Math.max(10, dy)){ g = null; return; }
      if(dy < 7) return;
      g.va = true; g.y = t.clientY; h.style.animation = 'none'; h.getAnimations().forEach(a => a.cancel());
    }
    e.preventDefault();
    const z = h.getBoundingClientRect().height / h.offsetHeight || 1, dt = e.timeStamp - g.ut;
    if(dt > 0) g.v = (t.clientY - g.uy) / dt;
    g.uy = t.clientY; g.ut = e.timeStamp; g.d = Math.max(0, t.clientY - g.y) / z;
    h.style.transform = `translateY(${g.d}px)`; h.dataset.y = g.d;
  }, { passive:false });
  const suelta = e => {
    const a = g; g = null; if(!a || !a.va) return;
    if(a.d > h.offsetHeight * .28 || (Math.max(a.v, a.d / (e.timeStamp - a.t0 || 1)) > .3 && a.d > 16)) return closeModal();
    h.style.transform = ''; h.dataset.y = 0;
    if(!duCalma()) h.animate([{ transform:`translateY(${a.d}px)` }, { transform:'none' }], { duration:260, easing:DU_SUAVE });
  };
  h.addEventListener('touchend', suelta); h.addEventListener('touchcancel', suelta);
}

/* ---------- Stripe ---------- */
/* Las bolitas del acceso (duet/duet.js): la chica va y viene y la grande crece cuando pasa por el centro */
function duCuello(x1, r1, x2, r2, tope){
  const d = Math.abs(x2 - x1);
  if(d <= Math.abs(r1 - r2) + .4 || d >= tope) return '';
  const dir = x2 > x1 ? 0 : Math.PI, v = .5 - .36 * Math.min(1, d / tope), ac = n => Math.acos(Math.max(-1, Math.min(1, n)));
  const u1 = d < r1 + r2 ? ac((r1*r1 + d*d - r2*r2) / (2*r1*d)) : 0, u2 = d < r1 + r2 ? ac((r2*r2 + d*d - r1*r1) / (2*r2*d)) : 0, ms = ac((r1 - r2) / d);
  const a1 = u1 + (ms - u1) * v, a2 = Math.PI - u2 - (Math.PI - u2 - ms) * v;
  const pt = (x, r, a) => [x + r * Math.cos(dir + a), r * Math.sin(dir + a)], p1 = pt(x1, r1, a1), p2 = pt(x1, r1, -a1), p3 = pt(x2, r2, a2), p4 = pt(x2, r2, -a2);
  const l = Math.min(v * 2.4, Math.hypot(p1[0]-p3[0], p1[1]-p3[1]) / (r1 + r2)) * Math.min(1, d * 2 / (r1 + r2));
  const h = (p, r, a) => [p[0] + r * l * Math.cos(dir + a), p[1] + r * l * Math.sin(dir + a)], q = Math.PI / 2, s = p => p[0].toFixed(2) + ' ' + p[1].toFixed(2);
  return `M${s(p1)}C${s(h(p1, r1, a1 - q))} ${s(h(p3, r2, a2 + q))} ${s(p3)}L${s(p4)}C${s(h(p4, r2, -a2 - q))} ${s(h(p2, r1, -a1 + q))} ${s(p2)}Z`;
}
function duBolas(caja){
  caja.innerHTML = '<svg viewBox="-50 -20 100 40" fill="currentColor" aria-hidden="true"><path/><circle r="10.400"/><circle r="6.600"/></svg>';
  const [cu, g, c] = caja.firstElementChild.children, t0 = performance.now();
  const paso = ahora => {
    if(!caja.isConnected) return;
    const x = -30 * Math.cos((ahora - t0) / 1080 * Math.PI * 2), k = Math.max(0, 1 - Math.abs(x) / 21), s = k * k * (3 - 2 * k), R = 10.4 + 3.6 * s, r = 6.6 - .8 * s;
    g.setAttribute('r', R.toFixed(2)); c.setAttribute('r', r.toFixed(2)); c.setAttribute('cx', x.toFixed(2)); cu.setAttribute('d', duCuello(x, r, 0, R, 33));
    requestAnimationFrame(paso);
  };
  requestAnimationFrame(paso);
}
/* La sección se abre al instante; si el dinero aún no llega van las bolitas, y al llegar todo sube */
function duStripe(){
  const pg = document.getElementById('stfPage'); if(!pg || pg.firstElementChild) return;
  if(!stFin.data) stFin.cargando = true;
  stFinPaint(true);
  if(Date.now() - (duStripe.t || 0) > 4000 || !stFin.data){ duStripe.t = Date.now(); stFinCargar(); }
}
function duStfListo(pg){
  if(!pg.classList.contains('du-stf')) return;
  const b = pg.querySelector('.du-bolas'), s = pg.querySelector('.stf');
  if(b){ if(!b.firstElementChild) duBolas(b); pg._espera = true; }
  else if(pg._espera && s){ pg._espera = false; if(!duCalma()) duAnima(s, [{ opacity:0, transform:'translateY(46px)' }, { opacity:1, transform:'none' }], 620, 0); }
}

/* Botones de la derecha en lo negro de arriba: en Tienda digital, compartir y la configuración */
function duBarra(){
  const c = document.querySelector('.topbar .topbar-right'); if(!c) return;
  let d = document.getElementById('duAcc'); if(!d){ d = document.createElement('div'); d.id = 'duAcc'; c.appendChild(d); }
  const x = currentView === 'menu' && mdCfg().active ? `<button type="button" class="du-red" onclick="mdShareLink()" aria-label="Compartir tu Tienda digital">${icon('share')}</button><button type="button" class="du-red" onclick="mdSetCfgVisible(true)" aria-label="Configuración de la Tienda digital">${icon('gear')}</button>` : currentView === 'stripefin' && document.getElementById('stfPage') ? `<button type="button" class="du-red" onclick="stFin.giro = true; stFinCargar()" aria-label="Actualizar">${icon('refresh')}</button>` : '';
  if(d._x !== x){ d._x = x; d.innerHTML = x; }
}

/* ---------- Después de dibujar: armar la baraja y el negro de arriba ---------- */
(function(){
  const r0 = window.render; let vista = null, fondo = '', fechas = '';
  window.render = render = function(){
    const de = document.documentElement.classList, antes = de.contains('du-app') && !de.contains('du-carga') ? duBorde() : 0;
    const x = r0.apply(this, arguments);
    const cl = document.body.classList, app = vpCasa() === 'inicio' && DU_VISTAS.includes(currentView) && !cl.contains('dm-mode') && !cl.contains('auth-open');
    const h = document.documentElement, si = app && currentView === 'inicio';
    try{
      h.classList.toggle('du-ini', si);
      if(h.classList.contains('du-app') !== app){
        h.classList.toggle('du-app', app);
        /* Detrás de la hora: negro en las secciones de Duet, blanco en lo demás. El elemento se cambia por otro para que Safari lo note */
        const o = document.getElementById('duOrilla'); if(o) o.remove();
        if(app){ const n = document.createElement('div'); n.id = 'duOrilla'; document.body.appendChild(n); }
        const m = document.querySelector('meta[name="theme-color"]'); if(m) m.content = app ? '#000000' : '#FFFFFF';
      }
      const f = !app ? '' : '#FFFFFF';
      if(fondo !== f){                                            /* también se cambia la pieza, para que Safari lo note */
        fondo = f; h.style.setProperty('--du-f', f || '#FFFFFF');
        const piso = duPiso(); if(!f) piso.remove();
      }
      if(app) duBarra();
      if(!si) du.cambia = false;
      if(si) duArma();
      if(app && currentView === 'stripefin') duStripe();
      if(app && !si) duTelaPon();
      /* Historial: al elegir otras fechas, todas las ventas entran JUNTAS de izquierda a derecha, rápido y sin esperar */
      const f1 = historyFilters.period + historyFilters.from + historyFilters.to;
      if(app && vista === 'history' && currentView === 'history' && f1 !== fechas && !duCalma()){ duLado = -1; duDeLado(document.querySelectorAll('.period-bar, #historyList'), 300); }
      fechas = f1;
      if(vista !== currentView){ duLado = (DU_ORDEN[currentView] || 0) < (DU_ORDEN[vista] || 0) ? 1 : -1; const de1 = vista; vista = currentView; if(app && !h.classList.contains('du-carga')) duEntra(false, antes, de1); }
    }catch(e){ console.error('[inicio]', e); }
    return x;
  };
  /* Si la pantalla cambia de celular a tablet (o al revés), cada quien su pantalla principal */
  const mq = matchMedia('(max-width:699px)');
  const cambia = () => { if(currentView === 'inicio' && !mq.matches) goTo('sale'); };
  mq.addEventListener ? mq.addEventListener('change', cambia) : mq.addListener(cambia);
  /* Primera pantalla */
  if(currentView === 'sale') currentView = vpCasa();
  duCargaEspera();
  /* Al volver a la app: saludo y ganancia al día */
  document.addEventListener('visibilitychange', () => { if(!document.hidden && currentView === 'inicio' && !document.body.classList.contains('auth-open')) render(); });
})();
