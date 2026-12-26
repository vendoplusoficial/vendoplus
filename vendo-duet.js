/* =========================================================
   DUET UI · INICIO (25 dic 2026) — solo celular
   Arriba, en negro: saludo, lupa, + (punto de venta) y la ganancia de hoy.
   Abajo, en blanco: los diseños de la Tienda digital por tipo de tienda, como baraja.
   · Deslizar a la DERECHA = el siguiente; a la IZQUIERDA = el anterior (así lo pidió el usuario).
   · El botón azul abre el diseño (duAbrir).
   LOS DISEÑOS TODAVÍA NO EXISTEN: el usuario los va a mandar. Mientras, nombre y descripción de relleno
   e IMÁGENES EN BLANCO. No inventes menús ni dibujos (se hicieron y pidió quitarlos).
========================================================= */
const DU_TIPOS = [['todos', 'Todos'], ['comida', 'Comida'], ['ropa', 'Ropa'], ['postres', 'Postres'], ['belleza', 'Belleza']];
const DU_IC = {
  lupa:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="11" cy="11" r="6.5"/><path d="m16 16 4 4"/></svg>',
  mas:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
  atras:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="m14.500 5.500-6.500 6.500 6.500 6.500"/></svg>',
  abrir:'<svg viewBox="0 0 28 28"><rect x="5" y="5" width="18" height="18" rx="5.500" transform="rotate(45 14 14)" fill="#fff"/><path d="m11.200 16.800 5.400-5.400M12.300 11.200h4.500v4.500" fill="none" stroke="#4695FE" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>'
};
/* Tres lugares por tipo de tienda, vacíos */
const DU_DISENOS = DU_TIPOS.slice(1).flatMap(([tipo, n]) => [1, 2, 3].map(k => ({ id:tipo + k, tipo, name:n + ' ' + k, desc:'Aquí va la descripción de este diseño.' })));

const du = { tipo:'todos', i:0, t:0, anim:0, abierto:null };
const duDiseno = id => DU_DISENOS.find(d => d.id === id) || null;
const duLista = () => DU_DISENOS.filter(d => du.tipo === 'todos' || d.tipo === du.tipo);
const duCalma = () => { try{ return prefersLessMotion(); }catch(e){ return false; } };

/* SOLO estas llevan el diseño de Duet (26 dic 2026, lo pidió el usuario): las de la barra y lo que se abre desde ellas
   (horario = renglón de Perfil; portada = Stripe / Tienda digital sin Premium). Las demás siguen con el diseño viejo y SIN
   acceso en celular hasta que el usuario diga cómo van; Nueva venta solo se abre con el "+". */
const DU_VISTAS = ['inicio', 'history', 'stripefin', 'menu', 'portada', 'account', 'horario'];

/* ---------- Pantalla de Inicio ---------- */
function renderInicio(){
  const hoy = new Date(), h = hoy.getHours(), saludo = h >= 5 && h < 12 ? 'buenos días' : (h >= 12 && h < 19 ? 'buenas tardes' : 'buenas noches');
  const ventas = visibleSales().filter(s => !s.cancelled && isSameDay(new Date(s.date), hoy));
  /* Quien no tiene permiso de ver ganancias ve lo que vendió */
  const ver = can('verGanancias'), monto = ver ? computeProfit(ventas).profit : round2(ventas.reduce((a, s) => a + s.total, 0));
  return `<section class="du">
    <header class="du-negro">
      <div class="du-top"><h1>Hola, ${saludo}</h1>
        <button type="button" class="du-red" onclick="duBuscar()" aria-label="Buscar">${DU_IC.lupa}</button>
        <button type="button" class="du-red" onclick="goTo('sale')" aria-label="Nueva venta">${DU_IC.mas}</button></div>
      <div class="du-din"><small>${ver ? 'Ganancia de hoy' : 'Vendido hoy'}</small><b>${formatMoney(monto)}</b></div>
    </header>
    <div class="du-hoja">
      <nav class="du-tipos" aria-label="Tipo de tienda">${DU_TIPOS.map(([k, n]) => `<button type="button" class="du-tipo${k === du.tipo ? ' on' : ''}" aria-pressed="${k === du.tipo}" onclick="duTipo('${k}', this)">${n}</button>`).join('')}</nav>
      <div class="du-baraja" data-morph-keep="baraja" role="group" aria-label="Diseños para tu tienda"></div>
    </div>
  </section>`;
}
EXTRA_VIEWS.inicio = renderInicio;

/* Entrada: lo de arriba llega desde la izquierda y lo blanco sube (como el acceso de Duet) */
function duEntra(){
  const v = document.querySelector('.du'); if(!v || !v.animate || duCalma()) return;
  const e = 'cubic-bezier(.22,1,.36,1)', o = { duration:560, easing:e, fill:'backwards' };
  v.querySelectorAll('.du-top > h1, .du-din, .du-red').forEach((n, i) => n.animate([{ opacity:0, transform:'translateX(-30px)' }, { opacity:1, transform:'none' }], Object.assign({ delay:32 + i * 40 }, o)));
  v.querySelector('.du-hoja').animate([{ transform:'translateY(90px)' }, { transform:'none' }], Object.assign({ delay:32 }, o));
  v.querySelector('.du-baraja').animate([{ opacity:0, transform:'translateY(40px)' }, { opacity:1, transform:'none' }], Object.assign({ delay:110 }, o));
}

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
  cancelAnimationFrame(du.anim); du.t = 0; du.meta = 0;
  const l = duLista(); if(du.i >= l.length) du.i = 0;
  b.innerHTML = l.map(duTarjeta).join('');
  duPinta();
  if(!b._listo){ b._listo = true; duGestos(b); }
}
/* t = cuánto va el dedo: de 0 a 1 hacia la derecha (sale la de enfrente, sigue la próxima),
   de 0 a -1 hacia la izquierda (regresa la anterior desde la derecha) */
function duPinta(){
  const b = document.querySelector('.du-baraja'); if(!b) return;
  const cs = b.children, n = cs.length, t = du.t, W = b.clientWidth * 1.250;
  for(let k = 0; k < n; k++){
    let p = (k - du.i + n) % n;
    if(t < 0 && n > 1 && p === n - 1) p = -1;
    p -= t;
    const s = cs[k].style;
    if(p < 0){                                              /* va saliendo (o regresando) por la derecha */
      const q = Math.min(1, -p);
      s.transformOrigin = '50% 100%'; s.transform = `translate(${q * W}px, ${q * 26}px) rotate(${q * 13}deg)`; s.opacity = 1; s.zIndex = 20;
    } else {
      const q = Math.min(p, 3);
      s.transformOrigin = '50% 0'; s.transform = `translateY(${-q * 19}px) rotate(${-q * 2}deg) scale(${1 - q * .045})`;
      s.opacity = p >= 3 ? 0 : p > 2 ? 3 - p : 1; s.zIndex = 10 - Math.round(p);
    }
    s.visibility = p >= 3 || p <= -1 ? 'hidden' : 'visible';
    cs[k].inert = Math.abs(p) > .5;
  }
}
/* Suelta con resorte (sin rebote), con la velocidad que traía el dedo */
function duSuelta(meta, vel){
  cancelAnimationFrame(du.anim); du.meta = meta;
  const fin = () => { du.meta = 0; const n = duLista().length; du.i = (du.i + meta + n) % n; du.t = 0; duPinta(); };
  if(duCalma()) return fin();
  let v = vel || 0, antes = performance.now();
  const K = 190, C = 2 * Math.sqrt(K);
  const paso = ahora => {
    let dt = Math.min(.05, Math.max(.001, (ahora - antes) / 1000)); antes = ahora;
    for(let j = 0; j < 4; j++){ const h = dt / 4; v += (-K * (du.t - meta) - C * v) * h; du.t += v * h; }
    if(Math.abs(du.t - meta) < .002 && Math.abs(v) < .03) return fin();
    if(meta && Math.abs(du.t) >= 1) return fin();
    duPinta(); du.anim = requestAnimationFrame(paso);
  };
  du.anim = requestAnimationFrame(paso);
}
function duGestos(b){
  let g = null;
  /* Si tocan mientras la carta aún se mueve, el cambio se da por hecho y se puede seguir deslizando */
  const cierra = () => { cancelAnimationFrame(du.anim); const n = b.children.length; du.i = (du.i + (du.meta || 0) + n) % n; du.meta = 0; du.t = 0; duPinta(); };
  b.addEventListener('pointerdown', e => {
    if(g || e.button) return;
    if(du.t) cierra();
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
    if(dt > 0){ g.v = .6 * ((e.clientX - g.ux) / w / dt * 1000) + .4 * g.v; g.ux = e.clientX; g.ut = e.timeStamp; }
    du.t = b.children.length < 2 ? dx / w * .15 : Math.max(-.98, Math.min(.98, dx / w));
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
  const r = desde ? desde.getBoundingClientRect() : { left:innerWidth / 2, top:innerHeight / 2, width:0, height:0 };
  p._x = Math.round(r.left + r.width / 2); p._y = Math.round(r.top + r.height / 2); p._r = Math.round(r.width / 2);
  if(p.animate && !duCalma()){
    const R = Math.ceil(Math.hypot(Math.max(p._x, innerWidth - p._x), Math.max(p._y, innerHeight - p._y)));
    p.animate([{ clipPath:`circle(${p._r}px at ${p._x}px ${p._y}px)` }, { clipPath:`circle(${R}px at ${p._x}px ${p._y}px)` }], { duration:520, easing:'cubic-bezier(.6,0,.2,1)' });
    const t = document.createElement('i'); t.className = 'du-tinte'; p.appendChild(t);
    t.animate([{ opacity:1 }, { opacity:1, offset:.3 }, { opacity:0 }], { duration:480, easing:'ease-out' }).onfinish = () => t.remove();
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
  if(du.busca){ e.stopImmediatePropagation(); duBuscaCierra(true); return; }
  if(du.abierto){ e.stopImmediatePropagation(); duCerrar('pop'); }
}, true);
function duAtras(){ if(du.busca){ duBuscaCierra(true); return true; } if(du.abierto){ duCerrar('pop'); return true; } return false; }

/* Todavía no hay nada que poner: cuando lleguen los diseños, aquí se guarda el elegido en la Tienda digital */
function duUsar(){ toast('Este diseño todavía no está listo'); }

/* ---------- La lupa: las secciones de la barra e Inventario ---------- */
function duSecLista(){
  return [['history', 'Historial'], ['stripefin', 'Stripe'], ['menu', 'Tienda digital'], ['products', 'Inventario'], ['account', 'Perfil']]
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
    duBuscaCierra(true);
    if(b.dataset.acc === 'stripefin') stAbrir(); else goTo(b.dataset.acc);
  };
}
function duBuscaCierra(yaSalio){
  const p = du.busca; if(!p) return;
  if(!yaSalio && !window.VendoNative && history.state && history.state.duFs){ history.back(); return; }
  if(yaSalio && history.state && history.state.duFs) try{ const s = Object.assign({}, history.state); delete s.duFs; history.replaceState(s, ''); }catch(e){}
  du.busca = null; document.body.classList.remove('du-fs-on');
  p.remove();
}

/* Botones de la derecha en lo negro de arriba: en Tienda digital, compartir y la configuración */
function duBarra(){
  const c = document.querySelector('.topbar .topbar-right'); if(!c) return;
  let d = document.getElementById('duAcc'); if(!d){ d = document.createElement('div'); d.id = 'duAcc'; c.appendChild(d); }
  const x = currentView === 'menu' && mdCfg().active ? `<button type="button" class="du-red" onclick="mdShareLink()" aria-label="Compartir tu Tienda digital">${icon('share')}</button><button type="button" class="du-red" onclick="mdSetCfgVisible(true)" aria-label="Configuración de la Tienda digital">${icon('gear')}</button>` : '';
  if(d._x !== x){ d._x = x; d.innerHTML = x; }
}

/* ---------- Después de dibujar: armar la baraja y el negro de arriba ---------- */
(function(){
  const r0 = window.render;
  window.render = render = function(){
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
      if(app) duBarra();
      if(si) duArma();
    }catch(e){ console.error('[inicio]', e); }
    return x;
  };
  /* Si la pantalla cambia de celular a tablet (o al revés), cada quien su pantalla principal */
  const mq = matchMedia('(max-width:699px)');
  const cambia = () => { if(currentView === 'inicio' && !mq.matches) goTo('sale'); };
  mq.addEventListener ? mq.addEventListener('change', cambia) : mq.addListener(cambia);
  /* Primera pantalla */
  if(currentView === 'sale') currentView = vpCasa();
  /* Al volver a la app: saludo y ganancia al día */
  document.addEventListener('visibilitychange', () => { if(!document.hidden && currentView === 'inicio' && !document.body.classList.contains('auth-open')) render(); });
})();
