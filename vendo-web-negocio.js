/* EatShop · configurar y editar un diseño de menú, y pedidos recibidos (solo celular). Va DESPUÉS de vendo-duet.js. Ver vendo-web.js */
/* ================= Negocio, en celular ================= */
Object.assign(VP_TOPNAMES, { wconfig:'Configura tu menú', weditor:'Diseñar', wedita:'Editar', wajustes:'Configuración', datosmenu:'Datos del menú', pedweb:'Pedido', pedhoy:'Pedidos de hoy' });
/* Miniaturas: lo que se ve en Inicio y en la pantalla del diseño (con el nombre del diseño, sin los datos del negocio) */
const wbMuestra = pl => Object.assign(wbCtx(false), { nombre:pl.n, logo:'', dir:'', tel:'' });
window.wbMini = function(id, desde){ const pl = wbPl(id); if(!pl) return ''; const d = wbDatos({}, id), x = wbMuestra(pl); return `<span class="wb-mini" aria-hidden="true" inert style="--wc:${d.c}">${d.secs.slice(desde || 0, (desde || 0) + 3).map(q => wbSec(pl.cl, q, x)).join('')}</span>`; };
/* Una "foto" con la forma de un celular completo, que cabe entera en la pantalla */
function wbMide(menos){ const w = Math.round(Math.max(150, Math.min(innerWidth * .6, (innerHeight - (menos || 330)) / 2.05))); return `--w:${w}px; --e:${(w / 393).toFixed(4)}`; }
/* El carrito, la entrega y el pago DE VERDAD (los mismos que ve el cliente), con un pedido de ejemplo */
function wbHoja(id, k, edita){
  const pl = wbPl(id), c = wbDatos(mdCfg(), id).c, pal = mdPalette(c), a = [dm.cart, dm.co, mdOrdersBlocked], l = DB.getProducts().filter(p => p.active).sort((x, y) => !!y.image - !!x.image).slice(0, 2);
  let h = ''; wbEd = { id, edita };
  try{
    dm.cart = (l.length ? l : [{ id:'', price:120 }]).map((p, i) => { const z = hasSizes(p) ? p.sizes[0] : null; return { productId:p.id, sizeId:z ? z.id : 'x', sizeLabel:z ? z.label : '', qty:i ? 1 : 2, price:(z || p).price }; }); window.mdOrdersBlocked = mdOrdersBlocked = () => false;
    dm.co = Object.assign({ svc:'llevar', pay:mdCfg().payments.cash !== false ? 'efectivo' : 'transferencia', loc:null, ref:'', name:'', geoTried:true }, du.wbCo, { step:k === 'pago' ? 2 : 1 });
    h = (k === 'carrito' ? `<div class="wbx-ej">${cgCartHTML()}</div>` : '') + `<div class="dm-sheet">${k === 'carrito' ? dmCartHTML() : dmConfirmHTML()}</div>`;
  }catch(e){ console.warn('[diseño]', e); }finally{ [dm.cart, dm.co] = a; window.mdOrdersBlocked = mdOrdersBlocked = a[2]; wbEd = null; }
  h = h.replace(/ on(click|input)="[^"]*"/g, '');      /* es una muestra: aquí nada pide ni cobra */
  h = h.replace(/<button([^>]*class="(?:btn|cg-cart)[^>]*)>([\s\S]*?)<\/button>/g, '<div$1>$2</div>');      /* dentro de un botón no se puede escribir */
  return `<div class="dmx wbx wbx-${pl.cl} du-wb-h" style="--wc:${c}; --dm-main:${pal.main}; --dm-soft:${pal.soft}; --dm-ink:${pal.ink}; --dm-rgb:${pal.rgb}; --dm-on:${pal.on}">${h}</div>`;
}
const wbTel = (h, f, n) => `<${f ? `div role="button" tabindex="0" onclick="${f}" aria-label="Editar ${n}"` : 'div'} class="du-tel-c"><div class="du-tel"><div class="du-tel-i" inert>${h}</div></div>${n ? `<b>${n}</b>` : ''}</div>`;
/* Quitar el diseño elegido. Con la tienda activa el menú se apaga: sin diseño no hay nada que enseñar */
function wbQuita(){
  if(!requirePerm('gestionarProductos', 'No tienes permiso para cambiar la Tienda digital')) return; const c = mdCfg(), d = duDiseno(c.du);
  const va = () => { const x = mdCfg(); x.du = ''; x.active = false; mdSaveCfg(x); render(); toast('Diseño quitado', { subtitle:'Puedes elegir otro cuando quieras' }); };
  if(!c.active) return va(); askConfirm({ title:`¿Quitar ${d ? d.name : 'tu diseño'}?`, text:'Tu menú dejará de verse hasta que elijas otro diseño y lo actives.', ok:'Quitar', danger:true, icon:icon('tienda') }, va);
}

/* ---------- Elegir un diseño: SOLO pregunta lo que falta (lo que ya se puso no se repite). Mismo diseño que Configura tus cobros ---------- */
let wbC = null;
const wbProds = () => duSucFuera(() => DB.getProducts().filter(p => p.active && !p.demo).length);
const wbDir = () => { const x = duSucs().l.find(y => y.id === '1') || {}; return (x.d || bizData().address || '').trim(); };
function wbFalta(){
  const c = mdCfg(), e = c.delivery, p = c.payments;
  return [!wbProds() && 'productos', (!(bizData().name || '').trim() || !mdWhatsapp()) && 'negocio', (e.on === null || !mdValidLatLng(e.lat, e.lng) || !wbDir()) && 'entrega', (p.transfer === null || p.transfer && !mdClabeOk(p.clabe)) && 'pago'].filter(Boolean);
}
function wbEmpieza(id, l, solo){
  const c = mdCfg(), w = mdWhatsapp() || { country:(currentUser() || {}).country || 'MX', number:'' }, e = c.delivery, p = c.payments;
  VP_TOPNAMES.wconfig = solo ? 'Configuración' : 'Configura tu menú';
  wbC = { id, l, solo:!!solo, paso:1, mal:null, d:{ nombre:(bizData().name || '').trim(), lada:w.country, tel:w.number, entrega:e.on === null ? '' : e.on === false ? 'tienda' : e.ghost ? 'casa' : 'ambos', efectivo:p.cash !== false, transfer:p.transfer === true, clabe:p.clabe || '', titular:p.holder || '' } };
}
function wbAbre(id){
  if(!wbPl(id)) return toast('Este diseño todavía no se puede usar');
  if(!requirePerm('gestionarProductos', 'No tienes permiso para cambiar la Tienda digital')) return;
  du.wbDe = currentView === 'diseno' ? 'diseno' : currentView; if(du.wbDe === 'diseno') du.dis = id; du.wbId = id; const l = wbFalta();
  if(l.length){ wbEmpieza(id, l); return duEmpuja('du-entra', () => { goTo('wconfig'); window.scrollTo(0, 0); }); }
  wbDisena();
}
/* Diseñar es su propio apartado, ya no un paso */
function wbDisena(){ const c = mdCfg(); if(!c.active && c.du !== du.wbId){ c.du = du.wbId; mdSaveCfg(c); } du.wbH = []; duEmpuja('du-entra', () => { goTo('weditor'); window.scrollTo(0, 0); }); }
function wbRevisa(){
  const d = wbC.d, k = wbC.l[wbC.paso - 1], c = countryOf(d.lada);
  if(k === 'productos') return wbProds() ? null : ['productos', 'Agrega al menos un producto para seguir'];
  if(k === 'negocio') return !d.nombre.trim() ? ['nombre', 'Escribe el nombre de tu negocio'] : d.tel.replace(/\D/g, '').length !== c.digits ? ['tel', `El número lleva ${c.digits} dígitos`] : null;
  if(k === 'entrega'){ const e = mdCfg().delivery; return !d.entrega ? ['entrega', 'Elige cómo entregas tus pedidos'] : !mdValidLatLng(e.lat, e.lng) || !wbDir() ? ['dir', 'Marca dónde está tu negocio'] : null; }
  if(k === 'pago') return d.transfer && !mdClabeOk(d.clabe) ? ['clabe', d.clabe.replace(/\D/g, '').length === 18 ? 'Revisa tu CLABE: algún número no coincide' : 'La CLABE lleva 18 números'] : !d.efectivo && !d.transfer && !stMenuOn() ? ['pago', 'Elige al menos una forma de pago'] : null;
  return null;
}
/* Deja guardado lo de este paso en los datos de siempre: lo demás de la app lo ve igual */
function wbGuarda(k){
  const d = wbC.d, c = mdCfg();
  if(k === 'negocio'){ if(d.nombre.trim() !== (bizData().name || '')) updateUser({ business:Object.assign({}, bizData(), { name:d.nombre.trim() }) }); c.whatsapp = { country:d.lada, number:d.tel.replace(/\D/g, '') }; }
  if(k === 'entrega') Object.assign(c.delivery, { on:d.entrega !== 'tienda', ghost:d.entrega === 'casa' });
  if(k === 'pago') Object.assign(c.payments, { cash:d.efectivo, transfer:d.transfer }, d.transfer ? { clabe:d.clabe.replace(/\D/g, ''), holder:d.titular.trim() } : {});
  mdSaveCfg(c); if(k === 'negocio') paintChrome();
}
function wbVa(n, mal){
  const dir = Math.sign(n - wbC.paso), an = dir && !duCalma(), viejo = an && duCbFoto('.du-cbr-p'); wbC.paso = n; wbC.mal = mal || null; if(document.activeElement && document.activeElement.blur) document.activeElement.blur(); duFrena(); render(); window.scrollTo(0, 0);
  if(an){ const p = document.querySelector('.du-cbr-p'); duCbSaca(viejo, [{ opacity:1, transform:'none' }, { opacity:0, offset:.75 }, { opacity:0, transform:`translateX(${dir * -56}px)` }], 260); if(p) [...p.children].forEach((x, k) => x.animate([{ opacity:0, transform:`translateX(${dir * 64}px)` }, { opacity:1, transform:'none' }], { duration:560, delay:90 + k * 50, easing:'cubic-bezier(.32,.72,0,1)', fill:'backwards' })); }
  if(mal) duCbEnsena();
}
function wbSigue(){
  const K = wbC.l, k = K[wbC.paso - 1], mal = wbRevisa(); if(mal) return wbVa(wbC.paso, mal);
  wbGuarda(k); if(wbC.solo){ toast('Guardado'); return vpRegresar(); } if(wbC.paso < K.length) return wbVa(wbC.paso + 1);
  if(wbPl(wbC.id)) return wbDisena(); wbActiva();
}
/* Lo ÚNICO que se paga: poner el menú a la vista. Sin Premium abre Contratar y al terminar se activa sola (duPagoFin) */
function wbActiva(){
  if(!wbPl(du.wbId)) return goTo('inicio');
  const l = wbFalta(); if(l.length){ wbEmpieza(du.wbId, l); return duEmpuja('du-entra', () => { goTo('wconfig'); window.scrollTo(0, 0); }); }
  const c = mdCfg(), antes = c.du; c.du = du.wbId; mdSaveCfg(c);
  if(c.active){ if(antes !== c.du) toast('Diseño en uso', { subtitle:'Tus clientes ya lo ven así' }); return duEmpuja('du-sale', () => goTo('menu')); }
  if(window.VPPremium && !VPPremium.activo()) return duPlanAbre('menu'); duActivar();
}
function wbPon(e){
  const i = e.target, k = i.dataset.k; if(!k) return; const d = wbC.d;
  if(k === 'tel'){ const c = countryOf(d.lada), l = c.dial.replace(/\D/g, ''); let v = i.value.replace(/\D/g, ''); if(v.length > c.digits && v.startsWith(l)) v = v.slice(l.length); v = v.slice(0, c.digits); if(v !== i.value) i.value = v; }
  if(k === 'clabe'){ const v = i.value.replace(/\D/g, '').slice(0, 18); if(v !== i.value) i.value = v; const b = document.getElementById('wbBan'); if(b) b.textContent = mdBankOf(v) || ''; }
  d[k] = i.value; if(k === 'lada') return render();
  if(wbC.mal){ wbC.mal = null; const x = document.querySelector('.du-cbr-e'); if(x) x.remove(); } const b = document.querySelector('.du-cbr-z .du-cbr-b'); if(b) b.classList.toggle('gris', !!wbRevisa());
}
function wbElige(k, v){ wbC.d[k] = v; wbC.mal = null; render(); const x = k === 'transfer' && v && !duCalma() && document.querySelector('.du-cbr-d'); if(x) x.animate([{ opacity:0, transform:'translateY(-8px)' }, { opacity:1, transform:'none' }], { duration:260, easing:DU_SUA }); }
EXTRA_VIEWS.wconfig = () => {
  if(!wbC){ setTimeout(() => { if(currentView === 'wconfig') vpRegresar(); }); return '<section class="du-cta"></section>'; } const d = wbC.d, N = wbC.l.length, n = Math.min(wbC.paso, N), k = wbC.l[n - 1], mal = x => wbC.mal && wbC.mal[0] === x ? `<p class="du-cbr-e" role="alert">${escapeHtml(wbC.mal[1])}</p>` : '';
  const caja = (t, q, atr, antes) => `<label class="du-cp du-cf"><span>${t}</span><div>${antes || ''}<input data-k="${q}" placeholder=" " ${atr} value="${escapeHtml(d[q] || '')}"></div></label>${mal(q)}`;
  const op = (q, v, a, b) => `<button type="button" role="radio" aria-checked="${d[q] === v}" onclick="wbElige('${q}','${v}')"><i></i><span class="t"><b>${a}</b><small>${b}</small></span></button>`;
  const sw = (q, a, b) => duCfSw(a, b, d[q], `wbElige('${q}', this.checked)`);
  const lada = `<span class="du-ng-l"><em>${countryOf(d.lada).dial}</em>${icon('chevronDown')}<select data-k="lada" aria-label="País">${COUNTRIES.map(c => `<option value="${c.code}"${c.code === d.lada ? ' selected' : ''}>${escapeHtml(c.name)} (${c.dial})</option>`).join('')}</select></span>`, dir = wbDir(), hayP = mdValidLatLng(mdCfg().delivery.lat, mdCfg().delivery.lng);
  const [t, s, h] = {
    productos:() => { const c = wbProds(); return ['Agrega tus productos', 'Tu menú necesita al menos uno. Los demás los agregas cuando quieras.', `<div class="du-ng-c du-wb-0"><img src="duet/comida/v_productos_s.webp" alt="" decoding="sync">${c ? `<b>${c === 1 ? '1 producto listo' : c + ' productos listos'}</b>` : ''}<button type="button" class="du-cbr-b" onclick="openProductForm()">+ Agregar producto</button></div>${mal('productos')}`]; },
    negocio:() => ['Tu negocio', 'Es lo primero que ven tus clientes.', `<div class="du-cc">${caja('Nombre del negocio', 'nombre', 'type="text" maxlength="60" autocomplete="organization" autocapitalize="words"')}${caja('WhatsApp de pedidos', 'tel', 'type="tel" inputmode="numeric" autocomplete="tel-national" maxlength="16"', lada)}</div>`],
    entrega:() => ['Cómo entregas', 'Tus clientes solo verán lo que elijas.', `<div class="du-ng-c du-us-g" role="radiogroup" aria-label="Cómo entregas">${op('entrega', 'tienda', 'Pasan por su pedido', 'Lo recogen en tu negocio.')}${op('entrega', 'ambos', 'Recoger y a domicilio', 'El cliente elige.')}${op('entrega', 'casa', 'Solo a domicilio', 'No tienes local para recibir clientes.')}</div>${mal('entrega')}<div class="du-ng-c du-cbr-q"><button type="button" onclick="duNegMapa('1')"><b>${escapeHtml(dir && hayP ? dir : 'Dirección')}</b><i>${dir && hayP ? 'Cambiar' : 'Marcar en el mapa'}</i></button></div>${mal('dir')}<p class="du-cbr-m">Desde ahí se calcula el costo de envío.</p>`],
    pago:() => ['Cómo te pagan', 'Puedes cambiarlo después.', `<div class="du-ng-c du-us-g">${sw('efectivo', 'Efectivo', 'Al recoger o al recibir.')}${sw('transfer', 'Transferencia', 'A tu cuenta, con tu CLABE.')}${d.transfer ? `<div class="du-cbr-d du-wb-tr"><div class="du-cbr-c">${caja('CLABE', 'clabe', 'type="tel" inputmode="numeric" maxlength="24" autocomplete="off"').replace(mal('clabe'), '')}<em id="wbBan">${escapeHtml(mdBankOf(d.clabe) || '')}</em></div>${mal('clabe')}${caja('A nombre de quién', 'titular', 'type="text" maxlength="60" autocomplete="off" autocapitalize="words"')}</div>` : ''}</div>${mal('pago')}<p class="du-cbr-m">${stMenuOn() ? 'Los pagos con tarjeta ya están activados.' : 'Para cobrar con tarjeta, activa Stripe en Finanzas. También lo puedes hacer después.'}</p>`]
  }[k]();
  return `<section class="du-cta du-cbr du-wb-n0">${wbC.solo || N < 2 ? '' : `<div class="du-cbr-a"><span>Paso ${n} de ${N}</span><div role="progressbar" aria-valuemin="1" aria-valuemax="${N}" aria-valuenow="${n}"><i style="transform:scaleX(${n / N})"></i></div></div>`}
    <div class="du-cbr-p"><h2>${t}</h2><p>${s}</p><div oninput="wbPon(event)">${h}</div></div>
    <div class="du-cbr-z">${n > 1 ? `<button type="button" class="at" onclick="wbVa(wbC.paso - 1)">${DU_IC.atras}Atrás</button>` : '<span></span>'}<button type="button" class="du-cbr-b${wbRevisa() ? ' gris' : ''}" onclick="wbSigue()">${wbC.solo ? 'Guardar' : n < N ? 'Siguiente' : 'Continuar'}</button></div></section>`;
};

/* ---------- Diseñar: el color y las pantallas del menú; se toca una y se abre el editor ---------- */
const wbHoy = () => { const id = wbPl(du.wbId) ? du.wbId : wbPl(mdCfg().du) ? mdCfg().du : Object.keys(WB_PLANTILLAS)[0]; du.wbId = id; return id; };
const WB_VER = [['menu', 'Menú'], ['carrito', 'Carrito'], ['entrega', 'Entrega'], ['pago', 'Pago']];
EXTRA_VIEWS.weditor = () => {
  const id = wbHoy(); if(!wbPl(id)){ setTimeout(() => { if(currentView === 'weditor') vpRegresar(); }); return '<section class="du-cta"></section>'; }
  const c = mdCfg(), d = wbDatos(c, id), pl = wbPl(id), uso = c.active && c.du === id, x = wbCtx(false);
  return `<section class="du-cta du-wb du-wb-d"><h3>Color</h3><div class="du-wb-cl" role="radiogroup" aria-label="Color">${pl.cols.map(([k, m]) => `<button type="button" role="radio" aria-checked="${d.c === k}" aria-label="${m}" onclick="wbColor('${k}')"><i style="background:${k}">${d.c === k ? DU_PIC.si : ''}</i><small>${m}</small></button>`).join('')}</div>
    <h3>Toca una pantalla para cambiarla</h3><div class="du-fotos" style="${wbMide(440)}">${WB_VER.map(([k, n]) => wbTel(k === 'menu' ? `<div style="--wc:${d.c}">${d.secs.filter(q => !q.off).slice(0, 4).map(q => wbSec(pl.cl, q, x)).join('')}</div>` : wbHoja(id, k), `wbEdita('${k}')`, n)).join('')}</div>
    <div class="du-cbr-z du-wb-z"><button type="button" class="at" onclick="wbDatosAbre()">Configuración</button>${uso ? '' : `<button type="button" class="du-cbr-b" onclick="wbActiva()">${c.active ? 'Usar este diseño' : 'Activar mi menú'}</button>`}</div>
    ${uso ? '' : '<p class="du-cbr-m du-wb-le">Al publicar, tú respondes por tus precios, fotos, ingredientes y alérgenos. <a data-hoja="t" href="legal.html?doc=t">Términos y condiciones</a></p>'}</section>`;
};
function wbColor(k){ wbCambia(w => { w.c = k; }); }
function wbDatosAbre(){ if(du.wbDe === 'wajustes') return vpRegresar(); wbAjustes(); }
/* Un cambio: apunta cómo estaba (para la flechita de deshacer) y guarda */
function wbCambia(f, sinPintar){
  const id = wbHoy(), c = mdCfg(); c.web = c.web || {}; const antes = c.web[id] ? JSON.stringify(c.web[id]) : ''; const w = c.web[id] = antes ? JSON.parse(antes) : { c:wbDatos(c, id).c, s:{} }; w.s = w.s || {}; w.ok = true; f(w); if(JSON.stringify(w) === antes) return;
  if(!mdSaveCfg(c)){ toast('No cabe en este celular', { subtitle:'Prueba con una foto más ligera' }); return; }
  du.wbH = (du.wbH || []).concat([[id, antes]]).slice(-20); sinPintar ? duBarra() : render();
}
const wbHay = () => (du.wbH || []).some(x => x[0] === du.wbId);
function wbDeshace(){
  const h = du.wbH || []; let i = h.length - 1; while(i >= 0 && h[i][0] !== du.wbId) i--; if(i < 0) return; const [id, antes] = h.splice(i, 1)[0], c = mdCfg(); if(document.activeElement && document.activeElement.isContentEditable){ du.wbNo = true; document.activeElement.blur(); du.wbNo = false; }
  c.web = c.web || {}; if(antes) c.web[id] = JSON.parse(antes); else delete c.web[id]; mdSaveCfg(c); render();
}
const wbPonS = (s, k, v, sin) => wbCambia(w => { const r = w.s[s] = Object.assign({}, w.s[s]); if(v === null) delete r[k]; else r[k] = v; }, sin);
/* ---------- Editor: ES la vista previa. Lápiz = tocar un texto lo escribe ahí mismo y tocar una foto la cambia; ojito = como lo ve el cliente ---------- */
function wbEdita(k){ du.wbK = k; du.wbVe = false; duEmpuja('du-entra', () => { goTo('wedita'); window.scrollTo(0, 0); }); }
function wbModo(){ if(document.activeElement && document.activeElement.isContentEditable) document.activeElement.blur(); du.wbVe = !du.wbVe; render(); duBarra(); }
function wbPestana(k){ if(document.activeElement && document.activeElement.isContentEditable) document.activeElement.blur(); du.wbK = k; render(); window.scrollTo(0, 0); }
EXTRA_VIEWS.wedita = () => {
  const id = wbHoy(), k = du.wbK || 'menu', E = !du.wbVe; VP_TOPNAMES.wedita = E ? 'Editar' : 'Ver';
  return `<section class="du-wb-e${E ? ' ed' : ''}"><div class="du-wb-ta" role="tablist">${WB_VER.map(([q, n]) => `<button type="button" role="tab" aria-selected="${q === k}" onclick="wbPestana('${q}')">${n}</button>`).join('')}</div>
    <div class="du-wb-ver" onclick="wbToca(event)" onfocusin="wbEntra(event)" onfocusout="wbDeja(event)" onkeydown="if(event.key==='Enter'){event.preventDefault();event.target.blur()}" onbeforeinput="wbTope(event)">${k === 'menu' ? wbTodo(mdCfg(), id, Object.assign(wbCtx(false), { todo:true, edita:E })) : wbHoja(id, k, E)}</div><input type="file" id="wbF" accept="image/*" hidden onchange="wbFotoLee(this)"></section>`;
};
let wbAntes = '';
const wbLimpio = e => e.textContent.replace(/\s+/g, ' ').trim();
function wbEntra(e){ const x = e.target.closest('[data-wk]'); if(x) wbAntes = wbLimpio(x); }
function wbTope(e){ const x = e.target.closest && e.target.closest('[data-wk]'); if(!x || !e.data || !/^insert/.test(e.inputType)) return; const s = String(getSelection() || ''); if(x.textContent.length - s.length + e.data.length > WB_MAX[x.dataset.wk]) e.preventDefault(); }
function wbDeja(e){
  const x = e.target.closest('[data-wk]'); if(!x || du.wbNo) return; const v = wbLimpio(x).slice(0, WB_MAX[x.dataset.wk]), { ws, wk } = x.dataset; if(v === wbAntes){ x.textContent = v; return; }
  const q = wbPl(wbHoy()).secs.concat(WB_HOJAS).find(z => z.id === ws); if(!v && (q.fija || WB_HOJAS.includes(q)) && wk !== 'x'){ x.textContent = wbAntes; return toast('Escribe algo ahí'); }
  x.textContent = v; wbPonS(ws, wk, v, true);
}
function wbToca(e){
  const t = e.target, b = t.closest('button[data-wf], button[data-wo], button[data-wv]'); e.preventDefault();
  if(b){ const d = b.dataset; if(d.wf) return wbFoto(e, d.wf); return wbPonS(d.wo || d.wv, 'off', d.wo ? true : null); }
  const o = t.closest('.dm-opt'); if(o){ du.wbCo = Object.assign({}, du.wbCo, o.dataset.svc ? { svc:o.dataset.svc } : { pay:o.dataset.pay }); return render(); }
  if(du.wbVe || t.closest('[data-wk]')) return;
  if(t.closest('.wb-p, .dm-line, .wb-p-f')) return toast('Tus productos se cambian en Productos'); if(t.closest('[data-wn]')) return toast('Se cambia en Configuración', { subtitle:'Nombre, dirección y WhatsApp de tu negocio' });
  const f = t.closest('.wb'); if(f && (t.closest('.wb-v, .wb-f, img'))){ const c = f.querySelector('button[data-wf]'); if(c) wbFoto(e, c.dataset.wf); }
}
function wbFoto(e, s){ du.wbS = s; const q = wbDatos(mdCfg(), wbHoy()).secs.find(z => z.id === s), pide = () => document.getElementById('wbF').click(); if(q.muestra) return pide(); duMenu(e, [{ n:'Cambiar foto', ic:DU_IC_FOTO, ir:pide }, { n:'Quitar mi foto', ic:icon('trash'), rojo:true, ir:() => wbPonS(s, 'f', null) }]); }
function wbFotoLee(f){
  const a = f.files && f.files[0], s = du.wbS; f.value = ''; if(!a) return; const u = URL.createObjectURL(a), im = new Image(); im.onerror = () => { URL.revokeObjectURL(u); toast('No se pudo abrir esa foto'); };
  im.onload = () => { const k = Math.min(1, 1000 / Math.min(im.width, im.height), 1500 / Math.max(im.width, im.height)), c = document.createElement('canvas'); c.width = Math.round(im.width * k); c.height = Math.round(im.height * k); const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); x.drawImage(im, 0, 0, c.width, c.height); URL.revokeObjectURL(u); wbPonS(s, 'f', c.toDataURL('image/jpeg', .76)); }; im.src = u;
}

/* ---------- Configuración de la Tienda digital (la ruedita): arriba las mismas preguntas, abajo el diseño ---------- */
function wbAjustes(){ if(currentView === 'wajustes') return render(); du.ajDe = currentView === 'weditor' ? 'weditor' : 'menu'; duEmpuja('du-entra', () => { goTo('wajustes'); window.scrollTo(0, 0); }); }
function wbSolo(k){ if(k === 'link'){ du.domDe = 'wajustes'; return duEmpuja('du-entra', () => goTo('dominio')); } wbEmpieza(mdCfg().du, [k], true); duEmpuja('du-entra', () => { goTo('wconfig'); window.scrollTo(0, 0); }); }
function wbDisenoAbre(){ if(du.ajDe === 'weditor') return vpRegresar(); const id = mdCfg().du; if(!duDiseno(id)) return goTo('inicio'); if(!wbPl(id)) return duAbrir(id); du.wbDe = 'wajustes'; du.wbId = id; duEmpuja('du-entra', () => { goTo('weditor'); window.scrollTo(0, 0); }); }
EXTRA_VIEWS.wajustes = () => {
  const c = mdCfg(), b = bizData(), w = mdWhatsapp(), d = duDiseno(c.du), puede = can('gestionarProductos'), f = (n, v, ir, falta) => `<button type="button" ${puede ? `onclick="${ir}"` : 'disabled'}><b>${n}</b><i${falta ? ' class="falta"' : ''}>${escapeHtml(v)}</i>${icon('chevronRight')}</button>`;
  return `<section class="du-cta du-wb du-wb-a"><h3>Tu negocio</h3><div class="du-ng-c du-cbr-q">${f('Nombre', (b.name || '').trim() || 'Falta', "wbSolo('negocio')", !(b.name || '').trim())}${f('WhatsApp', w ? mdWhatsappLabel() : 'Falta', "wbSolo('negocio')", !w)}${f('Link', c.id || 'Se crea solo', "wbSolo('link')")}</div>
    <h3>Pedidos</h3><div class="du-ng-c du-cbr-q">${f('Datos del menú', dmFalta() ? 'Falta' : 'Servicio y pagos', 'dmDatosAbre()', dmFalta())}</div>
    ${c.active && puede ? `<div class="du-ng-c du-us-g">${duCfSw('Recibir pedidos', 'Apágalo para pausarlos sin quitar tu menú.', !c.paused, 'mdSetPaused(!this.checked)')}</div>` : ''}
    <h3>Diseño</h3><div class="du-ng-c du-cbr-q">${wbPl(c.du) ? '' : f('Color', mdColorName(c.color), 'mdOpenColorForm()') + ((c.banner || {}).img ? f('Banner y redes', 'Puesto', 'mdOpenBannerForm()') : '')}${f(wbPl(c.du) ? 'Editar diseño' : d ? 'Tu diseño' : 'Elegir diseño', d ? d.name : '', 'wbDisenoAbre()')}</div>
    ${c.active && puede ? '<button type="button" class="du-wb-off" onclick="mdDeactivate()">Desactivar mi tienda</button>' : ''}</section>`;
};

/* ---------- Datos del menú (31 dic, lo pidió el usuario): su propio paso en Prepara tu tienda (después de Información) y, ya activa, SOLO en la ruedita ----------
   Servicio, a domicilio, pagos y horario (SIN tiempos de entrega: los quitó, cada platillo tarda distinto). SIN botón: cada cosa se guarda sola al moverla. Nombre, teléfono y dirección NO van (ya están en Información de tu tienda).
   Usa los datos de siempre (delivery, payments, hours) y los nuevos de mdCleanMenu. */
const dmFalta = () => { const c = mdCfg(), p = c.payments; return c.delivery.on === null || p.cash === false && !(p.transfer && mdClabeOk(p.clabe)) && !stMenuOn() || !!p.transfer && !mdClabeOk(p.clabe); };
/* Lo que se lee en su paso ya listo: "A domicilio y recoger · Efectivo, Tarjeta" */
function dmResumen(){
  const c = mdCfg(), d = c.delivery, p = c.payments; return [d.on ? d.ghost ? 'A domicilio' : 'A domicilio y recoger' : 'Paso a recoger', [p.cash !== false && 'Efectivo', p.transfer && 'Transferencia', stMenuOn() && 'Tarjeta'].filter(Boolean).join(', ')].join(' · ');
}
function dmDatosAbre(){
  if(!requirePerm('gestionarProductos', 'No tienes permiso para cambiar el menú')) return;
  du.dmDe = currentView === 'wajustes' ? 'wajustes' : 'menu'; duEmpuja('du-entra', () => { goTo('datosmenu'); window.scrollTo(0, 0); });
}
/* k = lo que se acaba de abrir: baja suave en lugar de aparecer de golpe */
function dmPon(f, k){
  const c = mdCfg(); if(f(c) === false){ document.querySelectorAll('.du-dm input[type=checkbox]').forEach(i => { i.checked = i.defaultChecked; }); return; }      /* no se pudo: el interruptor regresa */
  mdSaveCfg(c); render(); const x = k && !duCalma() && document.querySelector(`[data-dm="${k}"]`);
  if(x) x.animate([{ opacity:0, transform:'translateY(-8px)' }, { opacity:1, transform:'none' }], { duration:260, easing:DU_SUA });
}
function dmServicio(k, v){
  dmPon(c => {
    if(k === 'mesa'){ c.menu.mesa = v; return; } const d = c.delivery, casa = k === 'casa' ? v : d.on === true, rec = k === 'rec' ? v : d.on === false || d.on === true && !d.ghost;
    if(!casa && !rec){ toast('Deja al menos uno prendido', { subtitle:'A domicilio o Paso a recoger' }); return false; } d.on = casa; d.ghost = casa && !rec;
  }, k === 'casa' && v ? 'casa' : '');
}
function dmPago(k, v){
  dmPon(c => {
    const p = c.payments, q = { cash:p.cash !== false, transfer:p.transfer === true, card:stMenuOn(), [k]:v };
    if(!q.cash && !q.transfer && !q.card){ toast('Deja al menos una forma de pago'); return false; } p[k] = v;
  }, v && k !== 'cash' ? k : '');
}
/* − y +: los km (cada km lleva su precio en delivery.rates) */
function dmKm(n){
  dmPon(c => { const l = c.delivery.rates, u = l[l.length - 1], fijo = l.every(x => x === l[0]); if(n > 0 && l.length < 60) l.push(fijo ? u : Math.min(10000, u + 5)); if(n < 0 && l.length > 1) l.pop(); c.menu.km = l.length; });
}
const dmPeso = n => '$' + (Number.isInteger(n) ? n : n.toFixed(2)).toLocaleString('en-US');
function dmEnvio(){
  const l = mdCfg().delivery.rates, fijo = l.every(x => x === l[0]);
  const m = duPedHoja('Costo de envío', `<div class="du-cks du-dm-e"><label class="du-ck"><input type="checkbox" data-k="dist"${fijo ? '' : ' checked'}><i>${duTr('<path d="m6.500 12.500 3.700 3.700 7.300-8"/>')}</i><span>Cobrar según la distancia</span></label></div><div data-e="f">${duPedCaja('Costo de envío', 'fijo', fijo ? l[0] : '', DU_NUM.replace('placeholder="0"', 'placeholder="0.00"'), { antes:'<i>$</i>' })}</div>
    <div data-e="d" class="du-dm-k">${l.map((x, i) => duPedCaja('Hasta ' + (i + 1) + ' km', 'k' + i, x, DU_NUM.replace('placeholder="0"', 'placeholder="0.00"'), { antes:'<i>$</i>' })).join('')}<p class="du-cn">Se mide en línea recta desde tu negocio.</p></div>`, I => {
    const mal = v => v.trim() === '' || !(Number(v) >= 0 && Number(v) <= 10000), v = I('dist').checked ? l.map((x, i) => I('k' + i).value) : l.map(() => I('fijo').value);
    if(v.some(mal)){ toast('Escribe un precio en cada casilla', { subtitle:'Si es gratis, pon 0' }); return false; } const c = mdCfg(); c.delivery.rates = v.map(x => round2(Number(x))); mdSaveCfg(c); render();
  }); if(!m) return;
  m.pinta = () => { const d = m.I('dist').checked; m.querySelector('[data-e=f]').hidden = d; m.querySelector('[data-e=d]').hidden = !d; }; m.pinta();
}
function dmMinimo(){
  const v = mdCfg().menu.minimo; duPedHoja('Pedido mínimo', duPedCaja('Pedido mínimo a domicilio', 'v', v || '', DU_NUM.replace('placeholder="0"', 'placeholder="0.00"'), { antes:'<i>$</i>' }) + '<p class="du-cn">Vacío = sin mínimo. No cuenta el envío.</p>', I => {
    const n = round2(Number(I('v').value) || 0); if(n < 0 || n > 100000){ toast('Revisa la cantidad'); return false; } const c = mdCfg(); c.menu.minimo = n; mdSaveCfg(c); render();
  });
}
function dmCuenta(){
  const p = mdCfg().payments, banco = v => mdBankOf(v) || '';
  const m = duPedHoja('Tu CLABE', `<div class="du-cc"><div class="du-dm-b">${duPedCaja('CLABE', 'clabe', p.clabe, 'type="text" inputmode="numeric" maxlength="24" autocomplete="off"')}<em></em></div>${duPedCaja('A nombre de quién', 'de', escapeHtml(p.holder || ''), 'type="text" maxlength="60" autocomplete="off" autocapitalize="words"')}</div><p class="du-cn">Tus clientes la ven al elegir Transferencia.</p>`, I => {
    const n = I('clabe').value.replace(/\D/g, ''); if(!mdClabeOk(n)){ toast(n.length === 18 ? 'Revisa tu CLABE' : 'La CLABE lleva 18 números', n.length === 18 ? { subtitle:'Algún número no coincide' } : {}); return false; }
    const c = mdCfg(); Object.assign(c.payments, { transfer:true, clabe:n, holder:I('de').value.trim() }); mdSaveCfg(c); render();
  }); if(!m) return;
  m.pinta = () => { const i = m.I('clabe'), v = i.value.replace(/\D/g, '').slice(0, 18); if(v !== i.value) i.value = v; m.querySelector('.du-dm-b em').textContent = banco(v); }; m.pinta();
}
/* Tarjeta: al prenderla se abre abajo su cuadro (como la CLABE) y de ahí se va a Finanzas. Sin Stripe enlazado NO se guarda como forma de pago (du.dmTar, solo para enseñar el cuadro) */
function dmTarjeta(v){ if(stLinked()) return dmPago('card', v); du.dmTar = v; dmPon(() => {}, v ? 'card' : ''); }
function dmFinanzas(){ duEmpuja('du-entra', () => { du.deFin = 'datosmenu'; goTo('stripefin'); window.scrollTo(0, 0); }); }
/* Horario: 'always' = todo el día; con días = 'custom'. El de negocio (PC) se enseña con sus días */
const dmDias = c => (c.hours.days || bizHours() || hrsDefault()).map(x => Object.assign({}, x)), dmConHoras = c => c.hours.mode === 'custom' && !!c.hours.days || c.hours.mode === 'business' && !!bizHours();
function dmHora(k){ dmPon(c => { c.hours = k === 'siempre' ? { mode:'always', days:c.hours.days, esp:c.hours.esp } : { mode:'custom', days:dmDias(c), esp:c.hours.esp }; }); if(k === 'horas') dmHorario(); }
/* Los días y sus horas van en su HOJA (X, o jalarla hacia abajo), no desplegados en la sección (lo pidió el usuario). Se guarda solo.
   Abajo, "Días especiales": fechas libres o con otras horas (hours.esp), que se eligen con el calendario de Estadísticas */
const dmFecha = k => { const [y, m, d] = k.split('-'); return new Date(+y, m - 1, +d); }, dmFechaTxt = (k, c) => dmFecha(k).toLocaleDateString('es-MX', c ? { day:'numeric', month:'short' } : { weekday:'long', day:'numeric', month:'long' }).replace('.', '').replace(',', '').replace(/^./, x => x.toUpperCase());
const dmEspVivos = c => (c.hours.esp || []).filter(x => (x.b || x.a) >= dayKey(new Date())).sort((x, y) => x.a < y.a ? -1 : 1);
function dmHorario(){
  const fila = (q, n, nom, y, x) => `<div data-${q}="${n}"><div class="l">${x ? `<button type="button" class="q" aria-label="Quitar ${nom}"><i></i></button>` : ''}<label><b>${nom}${x ? `<small>${y.open ? 'Con otras horas' : 'Día libre'}</small>` : ''}</b><span class="switch"><input type="checkbox" ${y.open ? 'checked' : ''} aria-label="Abrir ${nom}"><span class="track"></span></span></label></div><p${y.open ? '' : ' hidden'}><label><input type="time" data-k="from" value="${y.from}" aria-label="Abre: ${nom}"></label><span>a</span><label><input type="time" data-k="to" value="${y.to}" aria-label="Cierra: ${nom}"></label></p></div>`;
  const especiales = () => { const l = dmEspVivos(mdCfg()); return (l.length ? `<div class="du-hor-c">${l.map((y, n) => fila('e', n, y.b ? dmFechaTxt(y.a, 1) + ' al ' + dmFechaTxt(y.b, 1) : dmFechaTxt(y.a), y, 1)).join('')}</div>` : '') + `<button type="button" class="du-hor-m">${icon('plus')}Agregar día</button>`; };
  const guarda = f => { const c = mdCfg(), h = { mode:'custom', days:dmDias(c), esp:dmEspVivos(c) }; if(f(h) === false) return false; c.hours = h; mdSaveCfg(c); return true; };
  const d = dmDias(mdCfg()), m = duHoja('Horario', `<div class="du-hj-l"><div class="du-hj-m"><div class="du-hor-p" role="tablist"><i></i><button type="button" role="tab" aria-selected="true">Horario</button><button type="button" role="tab" aria-selected="false">Días libres</button></div><div class="du-hor-1"><div class="du-hor-c">${HRS_ORDER.map(n => fila('n', n, HRS_DAYS[n], d[n])).join('')}</div></div><div class="du-hor-2" hidden><p class="du-hor-t">Agrega los días que no abres, o en que abres a otra hora.</p><div class="du-hor-e">${especiales()}</div></div></div></div>`, () => true); if(!m) return;
  m.classList.add('du-hor'); m.jala = true; const cierra = m.cierra, caja = m.querySelector('.du-hor-e'), pinta = () => { caja.innerHTML = especiales(); }; m.cierra = () => { const a = m.querySelector(':focus'); if(a) a.blur(); cierra(); render(); };
  /* Horario | Días libres: cada uno es su pantalla; lo blanco se recorre y lo de abajo entra de su lado */
  const pes = [...m.querySelectorAll('.du-hor-p button')], pan = [m.querySelector('.du-hor-1'), m.querySelector('.du-hor-2')], lis = m.querySelector('.du-hj-l');
  pes.forEach((b, i) => { b.onclick = () => { if(b.getAttribute('aria-selected') === 'true') return; const f = m.querySelector(':focus'); if(f) f.blur(); pes.forEach((q, j) => q.setAttribute('aria-selected', j === i)); pan.forEach((q, j) => { q.hidden = j !== i; }); b.parentNode.classList.toggle('dos', i === 1); lis.scrollTop = 0; if(!duCalma()) pan[i].animate([{ opacity:0, transform:`translateX(${i ? 28 : -28}px)` }, { opacity:1, transform:'none' }], { duration:280, easing:DU_SUA }); }; });
  const entra = e => { if(e && !duCalma()) e.animate([{ opacity:0, transform:'translateY(-8px)' }, { opacity:1, transform:'none' }], { duration:260, easing:DU_SUA }); };
  m.addEventListener('change', e => {
    const i = e.target, f = i.closest('[data-n], [data-e]'); if(!f) return; const x = f.dataset.e !== undefined, n = +(x ? f.dataset.e : f.dataset.n), k = i.dataset.k;
    const si = guarda(h => { const y = (x ? h.esp : h.days)[n]; if(!y) return false; if(k && !i.value){ i.value = y[k]; return false; } y[k || 'open'] = k ? i.value : i.checked; if(!h.days.some(q => q.open)){ i.checked = true; toast('Deja abierto al menos un día'); return false; } });
    if(!si || k) return; const p = f.querySelector('p'); p.hidden = !i.checked; if(x) f.querySelector('small').textContent = i.checked ? 'Con otras horas' : 'Día libre'; if(i.checked) entra(p);
  });
  caja.addEventListener('click', e => {
    const q = e.target.closest('.q'); if(q){ const f = q.closest('[data-e]'), n = +f.dataset.e; guarda(h => { h.esp.splice(n, 1); }); pinta(); return; }
    if(e.target.closest('.du-hor-m')) duEsCal('rango', x => {
      guarda(h => { h.esp = h.esp.filter(y => y.a !== x.from).concat({ a:x.from, b:x.to || '', open:false, from:'09:00', to:'15:00' }); }); pinta();
      const n = dmEspVivos(mdCfg()).findIndex(y => y.a === x.from), f = caja.querySelector(`[data-e="${n}"]`); if(f){ entra(f); f.scrollIntoView({ block:'nearest', behavior:duCalma() ? 'auto' : 'smooth' }); }
    }, { titulo:'¿Qué día?', a:'', b:'', desde:dayKey(new Date()), fin:'Solo ese día' });
  });
}
EXTRA_VIEWS.datosmenu = () => {
  if(!can('gestionarProductos')) return duCuentaHTML();
  const c = mdCfg(), d = c.delivery, p = c.payments, x = c.menu, casa = d.on === true, rec = d.on === false || casa && !d.ghost, horas = dmConHoras(c), l = d.rates, st = stCfg(), tar = stLinked() ? p.card === true : !!du.dmTar;
  const ir = (n, v, f, falta) => `<button type="button" onclick="${f}"><span class="t"><b>${n}</b></span><em${falta ? ' class="falta"' : ''}>${escapeHtml(v)}</em>${icon('chevronRight')}</button>`;
  const km = `<div class="du-dm-s"><b>Hasta dónde llevas</b><span><button type="button" onclick="dmKm(-1)" aria-label="Menos distancia">−</button><i>${l.length} km</i><button type="button" onclick="dmKm(1)" aria-label="Más distancia">+</button></span></div>`;
  const op = (k, si, a, b) => `<button type="button" role="radio" aria-checked="${si}" onclick="dmHora('${k}')"><i></i><span class="t"><b>${a}</b><small>${b}</small></span></button>`;
  const envio = l.every(y => y === l[0]) ? l[0] ? dmPeso(l[0]) : 'Gratis' : 'De ' + dmPeso(Math.min(...l)) + ' a ' + dmPeso(Math.max(...l));
  return `<section class="du-cta du-wb du-wb-a du-dm"><h3>Tipo de servicio</h3><div class="du-ng-c du-us-g">${duCfSw('A domicilio', 'Se lo llevas a tu cliente.', casa, "dmServicio('casa', this.checked)")}${duCfSw('Paso a recoger', 'Tu cliente pasa por su pedido.', rec, "dmServicio('rec', this.checked)")}${duCfSw('Comer aquí', 'Con el QR de cada mesa.', x.mesa, "dmServicio('mesa', this.checked)")}</div>${d.on === null ? '<p class="du-dm-n falta">Elige A domicilio, Paso a recoger o los dos.</p>' : ''}
    ${casa ? `<div data-dm="casa"><h3>A domicilio</h3><div class="du-ng-c du-us-g">${ir('Costo de envío', envio, 'dmEnvio()')}${km}${ir('Pedido mínimo', x.minimo ? dmPeso(x.minimo) : 'Sin mínimo', 'dmMinimo()')}</div></div>` : ''}
    <h3>Tipos de pago</h3><div class="du-ng-c du-us-g">${duCfSw('Efectivo', 'Al recoger o al recibir.', p.cash !== false, "dmPago('cash', this.checked)")}${duCfSw('Transferencia', 'A tu cuenta, con tu CLABE.', p.transfer === true, "dmPago('transfer', this.checked)")}${p.transfer ? `<div class="du-dm-t" data-dm="transfer"><button type="button" class="du-ng-b${p.clabe ? ' si' : ''}" onclick="dmCuenta()"><span>CLABE</span>${p.clabe ? `<b>${escapeHtml(p.clabe)}</b>` : ''}</button><button type="button" class="du-ng-b${p.holder ? ' si' : ''}" onclick="dmCuenta()"><span>A nombre de quién</span>${p.holder ? `<b>${escapeHtml(p.holder)}</b>` : ''}</button>${mdClabeOk(p.clabe) ? '' : '<p class="du-dm-n falta">Falta tu CLABE para poder recibir transferencias.</p>'}</div>` : ''}
      ${duCfSw('Tarjeta', 'Débito y crédito.', tar, "dmTarjeta(this.checked)")}${tar ? `<div class="du-dm-t" data-dm="card"><button type="button" class="du-ng-b si du-dm-f" onclick="dmFinanzas()"><span>Cobra con tarjeta en tu menú con Stripe</span><b>${stLinked() ? 'Ver en Finanzas' : st.on && st.rev ? 'En revisión' : 'Activar en Finanzas'}</b>${icon('chevronRight')}</button></div>` : ''}</div>
    <h3>Horario</h3><div class="du-ng-c du-us-g" role="radiogroup" aria-label="Horario">${op('siempre', !horas, 'Todo el día', 'Recibes pedidos a cualquier hora.')}<button type="button" role="radio" aria-checked="${horas}" onclick="${horas ? 'dmHorario()' : "dmHora('horas')"}"><i></i><span class="t"><b>Con horario</b><small>${horas ? escapeHtml(hrsSummary(dmDias(c))) + (n => n ? ` · ${n} ${n === 1 ? 'día especial' : 'días especiales'}` : '')(dmEspVivos(c).length) : 'Elige tus días y tus horas.'}</small></span>${icon('chevronRight')}</button></div></section>`;
};

/* ---------- Pedidos recibidos, con el diseño de la app (PC sigue con mdi*) ---------- */
const pwCel = () => vpCasa() === 'inicio', pwEti = o => { const s = mdiStage(o); return `<em class="pw-e ${s.id}">${s.label}</em>`; };
const pwHora = o => o.receivedAt || o.createdAt, pwOrden = (a, b) => new Date(pwHora(b)) - new Date(pwHora(a));
const pwFila = o => `<button type="button" class="du-ng-c pw-f" onclick="mdiOpen('${escapeHtml(o.id)}')"><span class="a"><b>${escapeHtml((o.customer || {}).name || 'Cliente sin nombre')}</b><strong>${formatMoney(mdiOrderTotal(o))}</strong></span><span class="m">${mdiItemsText(o) || 'Sin productos'}</span><span class="z">${pwEti(o)}<small>${escapeHtml([mdiIsDelivery(o) ? 'A domicilio' : 'Recoge', duSucNom(o), mdiAgo(pwHora(o))].filter(Boolean).join(' · '))}</small></span></button>`;
{ const antes = mdiSectionHTML; window.mdiSectionHTML = mdiSectionHTML = function(){
  if(!pwCel()) return antes.apply(this, arguments); mdiMigrate(); try{ MdiCloud.soon(); }catch(e){}
  const l = MDI.all().slice().sort(pwOrden), a = l.filter(o => ['nuevo', 'pendiente'].includes(mdiStage(o).id)), hoy = l.filter(o => isSameDay(new Date(pwHora(o)), new Date())).length;
  return `${typeof mdiCloudStatusHTML === 'function' ? mdiCloudStatusHTML() : ''}<section class="du-cta du-ng pw" id="mdiSection"><header><h2>${a.length ? `${a.length} por cobrar` : 'Sin pedidos pendientes'}</h2>${l.length ? `<button type="button" onclick="mdiOpenToday()">Hoy${hoy ? ' · ' + hoy : ''}</button>` : ''}</header>${a.length ? a.map(pwFila).join('') : '<p class="pw-0">Cuando un cliente pida desde tu menú, aparecerá aquí.</p>'}</section>`;
}; }
EXTRA_VIEWS.pedhoy = () => {
  const l = MDI.all().filter(o => isSameDay(new Date(pwHora(o)), new Date())).sort(pwOrden), c = l.filter(mdiIsPaid), v = c.reduce((a, o) => a + mdiOrderTotal(o), 0);
  return `<section class="du-cta du-ng pw"><div class="du-ng-c pw-r"><span>Cobrado hoy</span><b>${formatMoney(v)}</b><small>${l.length} ${l.length === 1 ? 'pedido' : 'pedidos'} · ${c.length} ${c.length === 1 ? 'cobrado' : 'cobrados'}</small></div>${l.length ? l.map(pwFila).join('') : '<p class="pw-0">Hoy todavía no hay pedidos.</p>'}</section>`;
};
{ const antes = mdiOpenToday; window.mdiOpenToday = mdiOpenToday = function(){ if(!pwCel()) return antes.apply(this, arguments); if(currentView !== 'pedhoy') duEmpuja('du-entra', () => { goTo('pedhoy'); window.scrollTo(0, 0); }); }; }
function pwDetalle(o){
  const c = o.customer || {}, del = mdiIsDelivery(o), loc = del && c.loc, sale = o.saleId ? DB.getSales().find(s => s.id === o.saleId) : null, t = mdTotals(o.lines || [], o), fee = mdiDeliveryFee(o), id = escapeHtml(o.id), pm = c.payment ? paymentOf(c.payment) : null, sv = c.service ? MD_SERVICES[c.service] : null, r = (a, b, k) => `<div class="${k || ''}"><span>${a}</span><b>${b}</b></div>`;
  const pend = o.status === 'confirmado' && !mdiIsPaid(o), b = (n, f, k) => `<button type="button" class="pw-b ${k || ''}" onclick="${f}">${n}</button>`;
  return `<section class="du-cta du-ng pw pw-d"><h1><span>${escapeHtml(c.name || 'Cliente sin nombre')}</span>${pwEti(o)}</h1><p class="pw-s">${escapeHtml([formatDateTime(o.createdAt), duSucNom(o)].filter(Boolean).join(' · '))}</p>
    ${pend ? mdiCobroHTML(o) : ''}
    ${o.status === 'cancelado' ? `<p class="pw-n">${sale ? 'La venta también quedó cancelada en tu Historial.' : 'Ya no cuenta en tus ventas.'}</p>` : o.status === 'rechazado' ? `<p class="pw-n">${escapeHtml(o.rejectReason || 'Sin motivo')}</p>` : ''}
    <h3>Pedido</h3><div class="du-ng-c pw-l">${(o.lines || []).map(l => { const p = l.productId ? findProduct(l.productId) : null; return `<div><span class="f">${p && p.image ? `<img src="${vpThumb(p.image)}" alt="" decoding="async">` : icon('plate')}</span><span class="t"><b>${vpNom(mdiLineLabel(l))}</b><small>${escapeHtml(mdiQtyText(l))}${l.note ? ' · ' + escapeHtml(l.note) : ''}${p ? '' : ' · Ya no está en tu menú'}</small></span><strong>${formatMoney(l.price * l.qty)}</strong></div>`; }).join('')}</div>
    <div class="du-ng-c pw-t">${t.promoDisc > 0 ? r('Descuento', '−' + formatMoney(t.promoDisc)) : ''}${t.promoDisc > 0 || del ? r('Subtotal', formatMoney(t.subtotal)) : ''}${showsTax(t.tax) ? r(ivaLabel(t.tax), formatMoney(t.iva)) : ''}${del ? r('Envío', mdiHasFee(o) ? fee ? formatMoney(fee) : 'Gratis' : 'Por definir') : ''}${r('Total', formatMoney(round2(t.total + fee)), 'g')}</div>
    <h3>Entrega</h3><div class="du-ng-c pw-t">${r('Tipo', sv ? sv.label : del ? 'A domicilio' : 'Recoge')}${pm ? r('Pago', pm.name) : ''}${loc && loc.ref ? r('Referencia', escapeHtml(loc.ref)) : ''}</div>
    ${loc ? `<div class="pw-m" data-morph-keep="mapa-${id}"><div class="md-map mdi-map" id="mdiMap">${mdMapPH()}</div></div><div class="pw-2">${b('Abrir en Maps', `mdiOpenMaps('${id}')`)}${b('Compartir', `mdiShareLoc('${id}')`)}</div>` : del ? '<p class="pw-n">El cliente no mandó su ubicación. Pídesela por WhatsApp.</p>' : ''}
    <div class="pw-a">${b(o.notifiedAt ? 'Avisar otra vez por WhatsApp' : 'Avisar por WhatsApp', `mdiNotify('${id}')`)}${sale && canSeeSale(sale) ? b('Ver ticket', `showTicket(DB.getSales().find(s => s.id === '${escapeHtml(sale.id)}'))`) : ''}${o.status === 'confirmado' && can('cancelarVentas') ? b('Cancelar pedido', `mdiCancelOrder('${id}')`, 'r') : ''}${['rechazado', 'cancelado'].includes(o.status) && isOwner() ? b('Eliminar', `mdiDelete('${id}')`, 'r') : ''}</div></section>`;
}
EXTRA_VIEWS.pedweb = () => { const o = MDI.get(du.pw); if(!o){ setTimeout(() => { if(currentView === 'pedweb') vpRegresar(); }); return '<section class="du-cta"></section>'; } return duSucEn(o.suc, () => pwDetalle(o)); };
function pwMapa(o){ const e = document.getElementById('mdiMap'); if(e && currentView === 'pedweb' && !e.dataset.ya){ e.dataset.ya = 1; mdiMountMap(o); } }
{ const antes = mdiOpen; window.mdiOpen = mdiOpen = function(id, sigue){
  const o = MDI.get(id); if(!pwCel() || !o || o.status === 'nuevo') return antes.apply(this, arguments);
  if(sigue && currentView !== 'pedweb') return; if(mdiUI.id !== id) mdiUI = { id, compare:false, text:'', result:null }; if(document.querySelector('#modal-layer .modal-sheet')) closeModal();
  const ya = currentView === 'pedweb', va = () => { du.pw = id; VP_TOPNAMES.pedweb = 'Pedido ' + o.code; }; if(ya){ va(); render(); return pwMapa(o); }
  du.pwDe = currentView === 'pedhoy' ? 'pedhoy' : 'menu'; duEmpuja('du-entra', () => { va(); goTo('pedweb'); window.scrollTo(0, 0); }); setTimeout(() => pwMapa(o), 620);
}; }
{ const antes = mdiClose; window.mdiClose = mdiClose = function(){ if(!pwCel() || currentView !== 'pedweb') return antes.apply(this, arguments); closeModal(); vpRegresar(); }; }
{ const antes = goTo; window.goTo = goTo = function(){ const de = currentView, r = antes.apply(this, arguments); if(de === 'pedweb' && currentView !== 'pedweb') mdiUI = { id:null, compare:false, text:'', result:null }; return r; }; }
/* "<": un paso atrás */
window.wbRegresa = function(){
  const v = currentView, a = { wconfig:wbC && wbC.solo ? 'wajustes' : du.wbDe || 'inicio', weditor:du.wbDe || 'inicio', wedita:'weditor', wajustes:du.ajDe || 'menu', datosmenu:du.dmDe || 'menu', pedweb:du.pwDe || 'menu', pedhoy:'menu' }[v]; duEmpuja('du-sale', () => goTo(a));
};
