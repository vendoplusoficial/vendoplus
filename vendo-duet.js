/* =========================================================
   DUET UI EN CELULAR, CON LA FORMA DE RAPPI (29 dic 2026, lo pidió el usuario; medidas tomadas de sus capturas de Google Play)
   Inicio: lo negro con el saludo y la ganancia, el buscador montado en su orilla, pestañas por tipo de tienda y los diseños.
   LOS DISEÑOS TODAVÍA NO EXISTEN: el usuario los va a mandar. Mientras, nombre y descripción de relleno y las fotos en blanco (solo
   su color). Los iconos y objetos 3D (img/duet) son propios: no se usa ningún archivo, logo ni foto de Rappi.
========================================================= */
const DU_TIPOS = [['todos', 'Todos'], ['comida', 'Comida', 'Menús de comida', 'Restaurantes y antojitos'], ['ropa', 'Ropa', 'Tiendas de ropa', 'Moda y accesorios'], ['postres', 'Postres', 'Menús de postres', 'Repostería y café'], ['belleza', 'Belleza', 'Tiendas de belleza', 'Maquillaje y cuidado']];
const DU_IC = {
  lupa:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="11" cy="11" r="6.5"/><path d="m16 16 4 4"/></svg>',
  atras:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="m14.500 5.500-6.500 6.500 6.500 6.500"/></svg>',
  ir:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12h15.500M13 5.500l6.500 6.500-6.500 6.500"/></svg>'
};
const DU_LIN = {      /* iconos de las pestañas */
  todos:'<rect x="4" y="4" width="6.500" height="6.500" rx="1.800"/><rect x="13.500" y="4" width="6.500" height="6.500" rx="1.800"/><rect x="4" y="13.500" width="6.500" height="6.500" rx="1.800"/><rect x="13.500" y="13.500" width="6.500" height="6.500" rx="1.800"/>',
  comida:'<path d="M4 10.500c0-3.400 3.500-6 8-6s8 2.600 8 6ZM3.500 13.800c1.400 0 1.400 1.200 2.800 1.200s1.500-1.200 2.900-1.200 1.400 1.200 2.800 1.200 1.400-1.200 2.800-1.200 1.500 1.200 2.900 1.200 1.400-1.200 2.800-1.200M4.500 17.500h15a2.500 2.500 0 0 1-2.500 2.500H7a2.500 2.500 0 0 1-2.500-2.500Z"/>',
  ropa:'<path d="m8.500 4-5.300 3 2 4.200 2.300-.9V20h9v-9.700l2.300.9 2-4.200-5.300-3a3.500 3.500 0 0 1-7 0Z"/>',
  postres:'<path d="M6.200 11.200a5.800 5.800 0 1 1 11.600 0ZM7.200 11.200 12 21l4.800-9.800"/>',
  belleza:'<path d="M9.300 10.500V5.700l5.400-2.700v7.500M8 10.500h8v4.200H8ZM6.800 14.700h10.400V21H6.800Z"/>'
};
const duLin = k => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.700" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${DU_LIN[k]}</svg>`;
/* Tres lugares por tipo de tienda, vacíos */
const DU_DISENOS = DU_TIPOS.slice(1).flatMap(([tipo, n]) => [1, 2, 3].map(k => ({ id:tipo + k, tipo, name:n + ' ' + k, desc:'Aquí va la descripción de este diseño.' })));

const du = { tipo:'todos', abierto:null };
const duDiseno = id => DU_DISENOS.find(d => d.id === id) || null;
const duCalma = () => { try{ return prefersLessMotion(); }catch(e){ return false; } };

/* SOLO estas llevan el diseño de Duet (26 dic 2026, lo pidió el usuario): las de la barra y lo que se abre desde ellas
   (horario = renglón de Perfil; portada = Stripe / Tienda digital sin Premium). Las demás siguen con el diseño viejo y SIN
   acceso en celular hasta que el usuario diga cómo van (Nueva venta se abre desde Tienda digital → Venta libre). */
const DU_VISTAS = ['sale', 'inicio', 'history', 'stripefin', 'menu', 'portada', 'products', 'stats', 'account', 'horario', 'pasos'];

/* ---------- Pantalla de Inicio ---------- */
const du3d = t => `<img src="img/duet/${t}.webp?v=1" alt="" decoding="async">`;
function duTarjeta(d){ return `<article class="du-carta" onclick="duAbrir('${d.id}', this)"><div class="du-foto du-c-${d.tipo}"></div><button type="button" class="du-nom">${escapeHtml(d.name)}</button><p>${escapeHtml(d.desc)}</p></article>`; }
function duLista(){
  const uno = DU_TIPOS.slice(1).find(t => t[0] === du.tipo), de = t => DU_DISENOS.filter(d => d.tipo === t[0]).map(duTarjeta).join('');
  const tit = (t, mas) => `<div class="du-tit du-t-${t[0]}">${du3d(t[0])}<h2>${t[2]}<small>${t[3]}</small></h2>${mas ? `<button type="button" class="du-ir" onclick="duTipo('${t[0]}')" aria-label="Ver más: ${t[2]}">Ver más</button>` : ''}</div>`;
  if(uno) return `<section class="du-sec">${tit(uno)}<div class="du-dos">${de(uno)}</div></section>`;
  return DU_TIPOS.slice(1).map(t => `<section class="du-sec">${tit(t, true)}<div class="du-fila">${de(t)}</div></section>`).join('');
}
function renderInicio(){
  const hoy = new Date(), h = hoy.getHours(), saludo = h >= 5 && h < 12 ? 'buenos días' : (h >= 12 && h < 19 ? 'buenas tardes' : 'buenas noches');
  const ventas = visibleSales().filter(s => !s.cancelled && isSameDay(new Date(s.date), hoy));
  /* Quien no tiene permiso de ver ganancias ve lo que vendió */
  const ver = can('verGanancias'), monto = ver ? computeProfit(ventas).profit : round2(ventas.reduce((a, s) => a + s.total, 0));
  const mio = mdCfg().active && !du.cambia ? duDiseno(mdCfg().du) : null;      /* tienda activa: se ve el diseño elegido */
  return `<section class="du">
    <i class="du-tapa" aria-hidden="true"></i>
    <header class="du-neg">${du3d('ganancia')}<h1>Hola, ${saludo}</h1><small>${ver ? 'Ganancia de hoy' : 'Vendido hoy'}</small><b>${formatMoney(monto)}</b></header>
    <button type="button" class="du-buscar" onclick="duBuscar()">${DU_IC.lupa}<span>Buscar</span></button>
    ${mio ? `<section class="du-sec du-mia"><div class="du-tit"><h2>Tu diseño</h2>${can('gestionarProductos') ? '<button type="button" class="du-cambiar du-ir" onclick="duCambia(true)">Cambiar</button>' : ''}</div>${duTarjeta(mio)}</section>` : `
    <nav class="du-tipos" aria-label="Tipo de tienda">${DU_TIPOS.map(([k, n]) => `<button type="button" class="du-tipo${k === du.tipo ? ' on' : ''}" aria-pressed="${k === du.tipo}" onclick="duTipo('${k}')"><i>${duLin(k)}</i>${n}</button>`).join('')}</nav>
    ${du.cambia ? '<button type="button" class="du-cambiar du-ir du-cancela" onclick="duCambia(false)">Cancelar</button>' : ''}
    <div class="du-lista" role="group" aria-label="Diseños para tu tienda">${duLista()}</div>`}
  </section>`;
}
EXTRA_VIEWS.inicio = renderInicio;
/* "Cambiar" / "Cancelar": de tu diseño a todos y de regreso */
function duCambia(si){ du.cambia = si; render(); duLado = si ? -1 : 1; duEntraInicio(); }

/* ---------- Activa tu tienda (28 dic, lo pidió el usuario) ----------
   Al tocar "Usar" sin la tienda activa: tres cuadros blancos (datos del restaurante, productos y activar), cada uno con su línea
   de 2 puntitos al lado, que se pinta de verde cuando el paso está listo. Usa los formularios de siempre. */
/* ---------- Productos ---------- */
window.duDeCategoria = l => DB.getCategories().some(c => c.id === du.cat) ? l.filter(p => p.category === du.cat) : l;
window.duChips = (cats, prods) => {
  const c = cats.filter(x => prods.some(p => p.category === x.id)); if(c.length < 2) return '';
  const uno = (id, n) => `<button type="button" class="du-chip${(c.some(x => x.id === du.cat) ? du.cat : '') === id ? ' on' : ''}" onclick="duCat('${id}')">${escapeHtml(n)}</button>`;
  return `<div class="du-chips" role="group" aria-label="Categorías">${uno('', 'Todos')}${c.map(x => uno(x.id, x.name)).join('')}</div>`;
};
function duCat(id){
  const f = document.querySelector('.du-chips'), x = f ? f.scrollLeft : 0; du.cat = id; vibrate(6); render();
  const n = document.querySelector('.du-chips'); if(n) n.scrollLeft = x;
  if(!duCalma()) document.querySelectorAll('.du-prods').forEach(g => duAnima(g, [{ opacity:0, transform:'translateY(14px)' }, { opacity:1, transform:'none' }], 320));
}
window.duProducto = (p, cat, st, edita) => {
  const precio = p.sizesOn && p.sizes && p.sizes.length ? 'Desde ' + formatMoney(Math.min(...p.sizes.map(s => s.price))) : formatMoney(p.price) + (p.unit && p.unit !== 'pieza' ? ' por ' + unitOf(p.unit).short : '');
  const f = p.image && vpThumb(p.image);
  return `<article class="prod-row du-prod${p.active ? '' : ' no'}" data-pid="${p.id}">
    <div class="du-prod-f"${edita ? ` onclick="openProductForm('${p.id}')"` : ''}>${f ? `<img src="${f}" alt="" ${vpImgA(f)}>` : `<span>${icon('plate')}</span>`}</div>
    ${edita ? `<label class="switch" aria-label="A la venta"><input type="checkbox" ${p.active ? 'checked' : ''} onchange="toggleProductActive('${p.id}', this.checked)"><span class="track"></span></label>` : ''}
    <b class="pr-name">${escapeHtml(p.name)}</b><span class="du-prod-p">${precio}</span>
    ${st.control ? stockBadge(p) : ''}${!edita && !p.active ? '<span class="tag cancel">Inactivo</span>' : ''}
    ${edita ? `<div class="du-prod-a"><button type="button" onclick="openProductForm('${p.id}')">Editar</button>${st.control ? `<button type="button" class="s" aria-label="Existencias" onclick="openStockForm('${p.id}')">${icon('boxes')}</button>` : ''}<button type="button" class="s" aria-label="Eliminar" onclick="deleteProduct('${p.id}')">${icon('trash')}</button></div>` : ''}
  </article>`;
};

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
  const paso = (k, tit, txt, mas) => `<div class="du-paso${e.ok[k] ? ' ok' : ''}"><i class="du-linea" aria-hidden="true"></i><section><div class="du-paso-t">${du3d(['local', 'caja', 'movil'][k])}<div><h2>${tit}</h2>${txt ? `<p>${txt}</p>` : ''}</div></div>${mas}</section></div>`;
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

/* Historial vive dentro de Estadísticas (lo pidió el usuario): arriba, Resumen | Historial. Solo celular */
const DU_PEST = { stats:'Resumen', history:'Historial' };
DU_LIN.stats = '<path d="M4 4v14a2 2 0 0 0 2 2h14M8.500 15.500v-3.500M12.800 15.500V7.500M17 15.500v-5.800"/>'; DU_LIN.history = '<path d="M6.500 3.500h11a1 1 0 0 1 1 1v16l-2.600-1.700-2 1.700-1.900-1.700-1.900 1.700-2-1.700-2.600 1.700v-16a1 1 0 0 1 1-1ZM9 8.500h6M9 12.500h6"/>';
window.duPestanas = () => vpCasa() !== 'inicio' ? '' : `<div class="du-cab du-pest"><div class="du-seg${currentView === 'history' ? ' dos' : ''}"><i aria-hidden="true"></i>${Object.entries(DU_PEST).map(([v, n]) => `<button type="button" aria-pressed="${v === currentView}" onclick="if(currentView !== '${v}') goTo('${v}')">${duLin(v)}${n}</button>`).join('')}</div></div>`;

/* ---------- Movimiento ----------
   Resortes como los de iOS (sin duración pegada: arrancan rápido y se asientan solos), calculados aquí y corridos por el navegador:
   SOLO transform y opacity, nada cuadro por cuadro con JavaScript, para que vaya fluido con ahorro de energía y en Android de gama baja. */
function duEsVista(){ return vpCasa() === 'inicio' && DU_VISTAS.includes(currentView); }
const duResorte = (freno, resp, ms) => {
  if(!(window.CSS && CSS.supports && CSS.supports('transition-timing-function', 'linear(0, 1)'))) return 'cubic-bezier(.22,1,.36,1)';
  const w = 2 * Math.PI / resp, wd = w * Math.sqrt(1 - freno * freno), n = 36, p = [];
  for(let i = 0; i <= n; i++){ const t = i / n * ms / 1000; p.push(i === n ? 1 : +(1 - Math.exp(-freno * w * t) * (Math.cos(wd * t) + freno * w / wd * Math.sin(wd * t))).toFixed(4)); }
  return `linear(${p.join(',')})`;
};
const DU_SUAVE = duResorte(.97, .42, 560), DU_VIVO = duResorte(.8, .4, 640);
document.documentElement.style.setProperty('--du-vivo', DU_VIVO);
function duAnima(el, cuadros, ms, delay, ease){
  if(!el || !el.animate) return;
  if(el._duA) el._duA.cancel();
  el._duA = el.animate(cuadros, { duration:ms, delay:delay || 0, easing:ease || DU_SUAVE, fill:'backwards' });
}
/* TODO entra de lado (lo pidió el usuario): si vas a una sección de más a la derecha en la barra, desde la IZQUIERDA; si regresas,
   desde la DERECHA. Cada bloque sale 22 ms después del de arriba: se siente como una sola pieza con peso, sin esperar. */
const DU_ORDEN = { inicio:0, menu:1, portada:1, sale:1.5, products:2, stripefin:3, stats:4, history:5, account:6, horario:7, pasos:.5 };
let duLado = -1;
const duDeLado = (els, ms, paso) => { let k = 0; for(const n of els) if(n.offsetHeight && n.getBoundingClientRect().top < innerHeight) duAnima(n, [{ opacity:0, transform:`translateX(${duLado * 72}px)` }, { opacity:1, offset:.38 }, { opacity:1, transform:'none' }], ms || 460, Math.min(k++, 7) * (paso === undefined ? 22 : paso)); };
const duBloques = () => document.querySelectorAll('.du-neg > :not(img), .du-buscar, .du-tipos, .du-cancela, .du-mia, .du-sec > .du-tit, .du-fila > *, .du-dos > *');
function duEntraInicio(){
  if(duCalma()) return;
  duDeLado(duBloques());
  duAnima(document.querySelector('.du-neg > img'), [{ transform:`translateX(${duLado * 60}px) rotate(${duLado * 7}deg) scale(.86)` }, { transform:'none' }], 900, 60, DU_VIVO);      /* lo 3D llega un poquito después: da profundidad */
}
/* La orilla de abajo (donde va la dirección de Safari). Safari solo se entera del color nuevo si la pieza es NUEVA */
function duPiso(){
  const v = document.getElementById('duAbajo'); if(v) v.remove();
  const n = document.createElement('div'); n.id = 'duAbajo'; document.body.appendChild(n); return n;
}
function duEntra(primera, de){
  if(duCalma()) return;
  const w = document.getElementById('view'), nav = document.getElementById('vpCelNav');
  if(primera){                                                    /* al abrir: la app aparece y se acomoda, como en iOS */
    duAnima(document.querySelector('.app'), [{ opacity:0 }, { opacity:1 }], 260, 0, 'ease-out');
    [...(currentView === 'inicio' ? duBloques() : w.children)].slice(0, 6).forEach((n, k) => duAnima(n, [{ opacity:0, transform:'scale(.93)' }, { opacity:1, offset:.4 }, { opacity:1, transform:'none' }], 640, k * 45));
    return duAnima(nav, [{ opacity:0, transform:'translateY(30px) scale(.94)' }, { opacity:1, offset:.4 }, { opacity:1, transform:'none' }], 700, 160, DU_VIVO);
  }
  if(DU_PEST[de] && DU_PEST[currentView]){                       /* Resumen <-> Historial: la pastilla se desliza y lo de abajo entra de lado */
    const c = document.querySelector('#view > .du-pest'), a = currentView === 'history' ? 0 : 100;
    duAnima(c.querySelector('i'), [{ transform:`translateX(${a}%)` }, { transform:`translateX(${100 - a}%)` }], 480, 0, DU_VIVO);
    return duDeLado([...c.parentElement.children].filter(h => h !== c));
  }
  if(currentView === 'inicio') return duEntraInicio();
  duDeLado(document.querySelectorAll('.app > .topbar .vp-topname, #duAcc'), 0, 0);
  duDeLado([...(w.children.length === 1 ? w.firstElementChild.children : w.children)].flatMap(n => n.matches('.du-par, .du-prods, .du-pasos') ? [...n.children] : n));
}
/* Quita lo negro de la carga (du-carga-pre, en index.html) cuando la pantalla YA está lista: así nunca se ve otra antes */
function duCargaFin(){
  const c = document.documentElement.classList;
  if(!c.contains('du-carga')) return true;
  const acceso = document.body.classList.contains('auth-open');
  if(c.contains('vp-cargando') || window.__duEspera || !(acceso || (AUTH.isLogged() && document.getElementById('view').firstElementChild))) return false;
  c.remove('du-carga'); duPiso();                              /* negro hasta la dirección mientras carga; luego del color de la sección */
  if(!acceso && duEsVista()) duEntra(true);
  return true;
}
function duCargaEspera(){ if(!duCargaFin()) setTimeout(duCargaEspera, 50); }

function duTipo(k){
  if(k === du.tipo) return;
  const q = t => DU_TIPOS.findIndex(x => x[0] === t), a = document.querySelector('.du'), y = a ? a.scrollTop : 0, f = document.querySelector('.du-tipos'), tope = f ? f.offsetTop - 80 : 0;
  duLado = q(k) > q(du.tipo) ? 1 : -1; du.tipo = k; vibrate(6); render();
  document.querySelector('.du').scrollTop = Math.min(y, tope); duPega();
  if(!duCalma()) duDeLado(document.querySelectorAll('.du-sec > .du-tit, .du-fila > *, .du-dos > *'));
}
/* Al deslizar, el buscador se queda pegado arriba: la zona de la hora pasa de negro a blanco */
function duPega(){
  const d = document.querySelector('.du'); if(!d) return;
  const si = d.scrollTop > d.querySelector('.du-neg').offsetHeight - 44; if(si === !!d._pega) return;
  d._pega = si; d.classList.toggle('pega', si); duArriba(si ? '#FFFFFF' : '#0B0B0C');
}
document.addEventListener('scroll', e => { if(e.target.classList && e.target.classList.contains('du')) duPega(); }, { capture:true, passive:true });
/* La orilla de arriba (detrás de la hora). Safari solo se entera del color nuevo si la pieza es NUEVA */
function duArriba(color){
  const v = document.getElementById('duArriba'); if(v){ if(v._c === color) return; v.remove(); }
  const m = document.querySelector('meta[name="theme-color"]'); if(m) m.content = color;
  const n = document.createElement('div'); n.id = 'duArriba'; n._c = color; n.style.background = color; document.body.appendChild(n);
}

/* ---------- Un diseño por dentro ---------- */
function duAbrir(id, desde){
  const d = duDiseno(id); if(!d || du.abierto) return;
  const p = document.createElement('div');
  p.className = 'du-fs'; p.id = 'duFs'; p.setAttribute('role', 'dialog'); p.setAttribute('aria-modal', 'true'); p.setAttribute('aria-label', d.name);
p.innerHTML = `<div class="du-fs-in">
    <div class="du-fs-top"><button type="button" class="du-atras" onclick="duCerrar()" aria-label="Regresar">${DU_IC.atras}</button></div>
    <div class="du-portada du-c-${d.tipo}"></div>
    <div class="du-ficha">${du3d(d.tipo)}<h1>${escapeHtml(d.name)}</h1><small>${DU_TIPOS.find(t => t[0] === d.tipo)[2]}</small></div>
    <button type="button" class="du-usar" onclick="duUsar('${d.id}')">Usar</button>
    <p class="du-desc">${escapeHtml(d.desc)}</p>
    <h2>Vista previa</h2>
    <div class="du-fotos" role="group" aria-label="Fotos del diseño">${`<div class="du-tel du-c-${d.tipo}"></div>`.repeat(3)}</div>
    <div class="du-term"><b>Términos y condiciones</b><p>Al usar este diseño cambia cómo ven tus clientes tu Tienda digital. Tus productos y precios no se modifican.</p></div>
    <div class="du-marca"><b>DUET</b><span>UI/UX</span></div>
  </div>`;
  document.body.appendChild(p); du.abierto = p;
  document.body.classList.add('du-fs-on');
  if(!window.VendoNative) try{ history.pushState(Object.assign({}, history.state, { duFs:1 }), ''); }catch(e){}
  /* Sale de la foto que tocaron, y al cerrar regresa a ella */
  p._de = desde && desde.querySelector('.du-foto');
  if(p.animate && !duCalma()){
    p.style.transformOrigin = '0 0'; p.style.borderRadius = '40px';
    p.animate([{ opacity:0, transform:duHacia(p) }, { opacity:1, offset:.22 }, { opacity:1, transform:'none' }], { duration:640, easing:duResorte(.86, .44, 640) }).onfinish = () => { p.style.borderRadius = ''; };
    const f = document.querySelector('.du'); if(f) duAnima(f, [{ transform:'none' }, { transform:'scale(.95)' }], 420);
  }
  p.querySelector('.du-atras').focus({ preventScroll:true });
}
function duHacia(p){
  const r = p._de && p._de.isConnected && p._de.getBoundingClientRect(); if(!r || !r.width) return `translate(${innerWidth * .04}px, ${innerHeight * .04}px) scale(.92)`;
  return `translate(${r.left}px, ${r.top}px) scale(${r.width / innerWidth})`;
}
function duCerrar(yaSalio){
  const p = du.abierto; if(!p) return;
  if(!yaSalio && !window.VendoNative && history.state && history.state.duFs){ history.back(); return; }   /* popstate la cierra */
  if(yaSalio === true && history.state && history.state.duFs) try{ const s = Object.assign({}, history.state); delete s.duFs; history.replaceState(s, ''); }catch(e){}
  du.abierto = null; p.removeAttribute('id');
  document.body.classList.remove('du-fs-on');
  if(!p.animate || duCalma()){ p.remove(); return; }
  p.style.pointerEvents = 'none'; p.style.borderRadius = '40px';
  const f = document.querySelector('.du'); if(f) duAnima(f, [{ transform:'scale(.95)' }, { transform:'none' }], 460);
  p.animate([{ opacity:1, transform:'none' }, { opacity:1, offset:.45 }, { opacity:0, transform:duHacia(p) }], { duration:340, easing:'cubic-bezier(.32,.72,0,1)', fill:'forwards' }).onfinish = () => p.remove();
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
    du.cambia = false; du.tipo = 'todos';
    if(!c.active) return goTo('pasos');
    render(); toast('Diseño elegido');
  });
}

/* ---------- La lupa: abre las secciones ---------- */
function duSecLista(){
  return [['menu', 'Tienda digital'], ['sale', 'Venta libre'], ['products', 'Productos'], ['stripefin', 'Stripe'], ['stats', 'Estadísticas'], ['history', 'Historial'], ['account', 'Perfil']]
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
  if(p.animate && !duCalma()) { p.style.transformOrigin = 'calc(100% - 44px) 44px'; p.animate([{ opacity:0, transform:'scale(.9)' }, { opacity:1, offset:.4 }, { opacity:1, transform:'none' }], { duration:460, easing:DU_SUAVE }); };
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
  else if(pg._espera && s){ pg._espera = false; if(!duCalma()) duAnima(s, [{ opacity:0, transform:'scale(.95)' }, { opacity:1, offset:.4 }, { opacity:1, transform:'none' }], 600, 0); }
}

/* Botones de la derecha en lo negro de arriba: en Tienda digital, compartir y la configuración */
function duBarra(){
  const c = document.querySelector('.topbar .topbar-right'); if(!c) return;
  let d = document.getElementById('duAcc'); if(!d){ d = document.createElement('div'); d.id = 'duAcc'; c.appendChild(d); }
  const x = currentView === 'menu' && mdCfg().active ? `<button type="button" class="du-red" onclick="mdShareLink()" aria-label="Compartir tu Tienda digital">${icon('share')}</button><button type="button" class="du-red" onclick="mdSetCfgVisible(true)" aria-label="Configuración de la Tienda digital">${icon('gear')}</button>` : currentView === 'stripefin' && document.getElementById('stfPage') ? `<button type="button" class="du-red" onclick="stFin.giro = true; stFinCargar()" aria-label="Actualizar">${icon('refresh')}</button>` : '';
  if(d._x !== x){ d._x = x; d.innerHTML = x; }
}

/* ---------- Hojas a pantalla completa ----------
   Entran desde la derecha y se van hacia la derecha, como en iOS (la entrada está en vendo-duet.css). Las de media pantalla suben y bajan. */
window.duSalHoja = (nodo, card, ghost) => {
  if(!document.documentElement.classList.contains('du-app') || card.classList.contains('modal-card')) return false;
  const media = card.classList.contains('vp-media'), ms = media ? 260 : 340, ease = 'cubic-bezier(.32,.72,0,1)';
  nodo.animate([{ opacity:1 }, { opacity:0 }], { duration:ms, easing:'ease-out', fill:'forwards', pseudoElement:'::before' });
  card.animate([{ transform:'none' }, { transform:media ? 'translateY(100%)' : 'translateX(100%)' }], { duration:ms, easing:ease, fill:'forwards' });
  setTimeout(() => { if(nodo.parentNode === ghost) nodo.remove(); }, ms + 40);
  return true;
};

/* ---------- Después de dibujar ---------- */
(function(){
  const r0 = window.render, mq = matchMedia('(max-width:699px)');
  let vista = null, fechas = '', puesto = null;
  const pinta = (app, ini) => {                                   /* los colores de la hora y la dirección */
    const d = document.querySelector('.du'); if(app){ duArriba(ini && !(d && d._pega) ? '#0B0B0C' : '#FFFFFF'); if(ini) duPega(); }
    if(puesto === app) return; puesto = app;
    if(app) duPiso(); else ['duAbajo', 'duArriba'].forEach(x => { const v = document.getElementById(x); if(v) v.remove(); });
    if(!app){ const m = document.querySelector('meta[name="theme-color"]'); if(m) m.content = '#FFFFFF'; }
  };
  window.render = render = function(){
    const x = r0.apply(this, arguments);
    const cl = document.body.classList, app = vpCasa() === 'inicio' && DU_VISTAS.includes(currentView) && !cl.contains('dm-mode') && !cl.contains('auth-open');
    const h = document.documentElement, si = app && currentView === 'inicio';
    try{
      h.classList.toggle('du-ini', si); h.classList.toggle('du-app', app);
      pinta(app, si);
      if(app) duBarra();
      if(!si){ du.cambia = false; du.tipo = 'todos'; }
      if(app && currentView === 'stripefin') duStripe();
      /* Historial: al elegir otras fechas, todas las ventas entran JUNTAS de izquierda a derecha, rápido y sin esperar */
      const f1 = historyFilters.period + historyFilters.from + historyFilters.to;
      if(app && vista === 'history' && currentView === 'history' && f1 !== fechas && !duCalma()){ duLado = -1; duDeLado(document.querySelectorAll('.period-bar, #historyList'), 300, 0); }
      fechas = f1;
      if(vista !== currentView){ duLado = (DU_ORDEN[currentView] || 0) < (DU_ORDEN[vista] || 0) ? 1 : -1; const de1 = vista; vista = currentView; if(app && !h.classList.contains('du-carga')) duEntra(false, de1); }
    }catch(e){ console.error('[inicio]', e); }
    return x;
  };
  /* Si la pantalla cambia de celular a tablet (o al revés), cada quien su pantalla principal */
  const cambia = () => { if(currentView === 'inicio' && !mq.matches) goTo('sale'); };
  mq.addEventListener ? mq.addEventListener('change', cambia) : mq.addListener(cambia);
  /* Primera pantalla */
  if(currentView === 'sale') currentView = vpCasa();
  duCargaEspera();
  /* Al volver a la app: saludo y ganancia al día */
  document.addEventListener('visibilitychange', () => { if(!document.hidden && currentView === 'inicio' && !document.body.classList.contains('auth-open')) render(); });
})();
