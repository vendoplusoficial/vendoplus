/* EatShop · configurar y editar un diseño de menú, y pedidos recibidos (solo celular). Va DESPUÉS de vendo-duet.js. Ver vendo-web.js */
/* ================= Negocio, en celular ================= */
Object.assign(VP_TOPNAMES, { wconfig:'Configura tu menú', weditor:'Tu menú', wparte:'Sección', wver:'Vista previa', pedweb:'Pedido', pedhoy:'Pedidos de hoy' });
/* Miniaturas: lo que se ve en Inicio y en la pantalla del diseño */
window.wbMini = function(id, desde){ const pl = wbPl(id); if(!pl) return ''; const d = wbDatos({}, id), x = Object.assign(wbCtx(false), { nombre:pl.n, logo:'', dir:'', tel:'' }); return `<span class="wb-mini" aria-hidden="true" inert style="--wc:${d.c}">${d.secs.slice(desde || 0, (desde || 0) + 3).map(q => wbSec(pl.cl, q, x)).join('')}</span>`; };

/* ---------- Pasos (mismo diseño que Configura tus cobros). Cada Siguiente ya deja guardado ese dato ---------- */
let wbC = null;
const wbProds = () => duSucFuera(() => DB.getProducts().filter(p => p.active && !p.demo).length);
const wbPasos = () => ['productos', 'negocio', 'entrega', 'pago', 'link', 'estilo'].filter(k => k === 'productos' ? wbC.sinP : k === 'estilo' ? wbPl(wbC.id) : true);
function wbEmpieza(id, de){
  const c = mdCfg(), w = mdWhatsapp() || { country:(currentUser() || {}).country || 'MX', number:'' }, e = c.delivery, p = c.payments, pl = wbPl(id);
  wbC = { id, paso:1, mal:null, sinP:!wbProds(), d:{ nombre:(bizData().name || '').trim(), lada:w.country, tel:w.number, entrega:e.on === null ? '' : e.on === false ? 'tienda' : e.ghost ? 'casa' : 'ambos', efectivo:p.cash !== false, transfer:p.transfer === true, clabe:p.clabe || '', titular:p.holder || '', link:c.id || '', color:pl ? wbDatos(c, id).c : '' } };
  du.wbId = id; if(de) du.wbDe = de;
}
function wbAbre(id, otra){
  if(!requirePerm('gestionarProductos', 'No tienes permiso para cambiar la Tienda digital')) return;
  const de = ['weditor', 'wparte'].includes(currentView) ? '' : currentView === 'menu' ? 'menu' : 'diseno'; if(de === 'diseno') du.dis = id;
  const w = mdCfg().web, ya = !otra && wbPl(id) && w && w[id] && w[id].ok && wbProds(); du.wbId = id; du.wbYa = !!otra; if(de) du.wbDe = de; if(!ya) wbEmpieza(id, de);
  duEmpuja('du-entra', () => { goTo(ya ? 'weditor' : 'wconfig'); window.scrollTo(0, 0); });
}
function wbRevisa(){
  const d = wbC.d, k = wbPasos()[wbC.paso - 1], c = countryOf(d.lada);
  if(k === 'productos') return wbProds() ? null : ['productos', 'Agrega al menos un producto para seguir'];
  if(k === 'negocio') return !d.nombre.trim() ? ['nombre', 'Escribe el nombre de tu negocio'] : d.tel.replace(/\D/g, '').length !== c.digits ? ['tel', `El número lleva ${c.digits} dígitos`] : null;
  if(k === 'entrega'){ const e = mdCfg().delivery; return !d.entrega ? ['entrega', 'Elige cómo entregas tus pedidos'] : !mdValidLatLng(e.lat, e.lng) || !wbDir() ? ['dir', 'Marca dónde está tu negocio'] : null; }
  if(k === 'pago') return d.transfer && !mdClabeOk(d.clabe) ? ['clabe', d.clabe.replace(/\D/g, '').length === 18 ? 'Revisa tu CLABE: algún número no coincide' : 'La CLABE lleva 18 números'] : !d.efectivo && !d.transfer && !stMenuOn() ? ['pago', 'Elige al menos una forma de pago'] : null;
  if(k === 'link') return d.link.replace(/-+$/, '').length < 4 ? ['link', 'Escribe al menos 4 letras'] : null;
  return null;
}
const wbDir = () => { const x = duSucs().l.find(y => y.id === '1') || {}; return (x.d || bizData().address || '').trim(); };
/* Deja guardado lo de este paso en los datos de siempre: lo demás de la app lo ve igual */
function wbGuarda(k){
  const d = wbC.d, c = mdCfg();
  if(k === 'negocio'){ if(d.nombre.trim() !== (bizData().name || '')) updateUser({ business:Object.assign({}, bizData(), { name:d.nombre.trim() }) }); c.whatsapp = { country:d.lada, number:d.tel.replace(/\D/g, '') }; }
  if(k === 'entrega') Object.assign(c.delivery, { on:d.entrega !== 'tienda', ghost:d.entrega === 'casa' });
  if(k === 'pago') Object.assign(c.payments, { cash:d.efectivo, transfer:d.transfer }, d.transfer ? { clabe:d.clabe.replace(/\D/g, ''), holder:d.titular.trim() } : {});
  if(k === 'link') c.id = d.link.replace(/-+$/, '');
  if(k === 'estilo'){ c.web = c.web || {}; c.web[wbC.id] = Object.assign({}, c.web[wbC.id], { c:d.color, ok:true }); }
  mdSaveCfg(c); if(k === 'negocio') paintChrome();
}
function wbVa(n, mal){
  const dir = Math.sign(n - wbC.paso), an = dir && !duCalma(), viejo = an && duCbFoto('.du-cbr-p'); wbC.paso = n; wbC.mal = mal || null; if(document.activeElement && document.activeElement.blur) document.activeElement.blur(); duFrena(); render(); window.scrollTo(0, 0);
  if(an){ const p = document.querySelector('.du-cbr-p'); duCbSaca(viejo, [{ opacity:1, transform:'none' }, { opacity:0, offset:.75 }, { opacity:0, transform:`translateX(${dir * -56}px)` }], 260); if(p) [...p.children].forEach((x, k) => x.animate([{ opacity:0, transform:`translateX(${dir * 64}px)` }, { opacity:1, transform:'none' }], { duration:560, delay:90 + k * 50, easing:'cubic-bezier(.32,.72,0,1)', fill:'backwards' })); }
  if(mal) duCbEnsena();
}
async function wbSigue(){
  if(wbC.ocupado) return; const K = wbPasos(), k = K[wbC.paso - 1], mal = wbRevisa(); if(mal) return wbVa(wbC.paso, mal);
  if(k === 'link'){
    const v = wbC.d.link.replace(/-+$/, ''), yo = wbC;
    if(v !== mdCfg().id){
      yo.ocupado = true; const b = document.querySelector('.du-cbr-z .du-cbr-b'); if(b) b.textContent = 'Revisando…'; let r; try{ r = await dmrFetch(v); }catch(e){ r = { status:'error' }; } yo.ocupado = false; if(wbC !== yo || currentView !== 'wconfig') return;
      if(r.status === 'ok') return wbVa(yo.paso, ['link', 'Ese link ya lo usa otra tienda. Prueba con otro.']); if(r.status === 'error') return wbVa(yo.paso, ['link', 'No se pudo revisar. Checa tu internet e inténtalo otra vez.']);
    }
  }
  wbGuarda(k); if(wbC.paso < K.length) return wbVa(wbC.paso + 1);
  if(wbPl(wbC.id)) return duEmpuja('du-entra', () => { goTo('weditor'); window.scrollTo(0, 0); }); wbActiva();
}
/* Lo ÚNICO que se paga: poner el menú a la vista. Sin Premium abre Contratar y al terminar se activa sola (duPagoFin) */
function wbActiva(){
  if(!wbProds()) return toast('Primero agrega un producto', { subtitle:'Tu menú necesita al menos uno' });
  const c = mdCfg(), antes = c.du; c.du = du.wbId; c.design = 'clasico'; if(c.payments.transfer === null) c.payments.transfer = false; mdSaveCfg(c);
  if(c.active){ if(antes !== c.du) toast('Diseño en uso', { subtitle:'Tus clientes ya lo ven así' }); return duEmpuja('du-sale', () => goTo('menu')); }
  if(window.VPPremium && !VPPremium.activo()) return duPlanAbre('menu'); duActivar();
}
function wbPon(e){
  const i = e.target, k = i.dataset.k; if(!k) return; const d = wbC.d;
  if(k === 'link'){ const v = duDomLimpia(i.value); if(v !== i.value) i.value = v; } if(k === 'tel'){ const c = countryOf(d.lada), l = c.dial.replace(/\D/g, ''); let v = i.value.replace(/\D/g, ''); if(v.length > c.digits && v.startsWith(l)) v = v.slice(l.length); v = v.slice(0, c.digits); if(v !== i.value) i.value = v; }
  if(k === 'clabe'){ const v = i.value.replace(/\D/g, '').slice(0, 18); if(v !== i.value) i.value = v; const b = document.getElementById('wbBan'); if(b) b.textContent = mdBankOf(v) || ''; }
  d[k] = i.value; if(k === 'lada') return render(); if(k === 'link'){ const x = document.querySelector('.du-dom b'); if(x) x.textContent = i.value.replace(/-+$/, '') || 'tu-link'; }
  if(wbC.mal){ wbC.mal = null; const x = document.querySelector('.du-cbr-e'); if(x) x.remove(); } const b = document.querySelector('.du-cbr-z .du-cbr-b'); if(b) b.classList.toggle('gris', !!wbRevisa());
}
function wbElige(k, v){ wbC.d[k] = v; wbC.mal = null; render(); if(k === 'transfer' && v && !duCalma()){ const x = document.querySelector('.du-wb-tr'); if(x) x.animate([{ opacity:0, transform:'translateY(-8px)' }, { opacity:1, transform:'none' }], { duration:260, easing:DU_SUA }); } }
EXTRA_VIEWS.wconfig = () => {
  if(!wbC) wbEmpieza(du.wbId || mdCfg().du || 'restaurantes1'); const d = wbC.d, K = wbPasos(), N = K.length, n = Math.min(wbC.paso, N), k = K[n - 1], mal = x => wbC.mal && wbC.mal[0] === x ? `<p class="du-cbr-e" role="alert">${escapeHtml(wbC.mal[1])}</p>` : '';
  const caja = (t, q, atr, antes) => `<label class="du-cp du-cf"><span>${t}</span><div>${antes || ''}<input data-k="${q}" placeholder=" " ${atr} value="${escapeHtml(d[q] || '')}"></div></label>${mal(q)}`;
  const op = (q, v, a, b) => `<button type="button" role="radio" aria-checked="${d[q] === v}" onclick="wbElige('${q}','${v}')"><i></i><span class="t"><b>${a}</b><small>${b}</small></span></button>`;
  const sw = (q, a, b) => duCfSw(a, b, d[q], `wbElige('${q}', this.checked)`);
  const lada = `<span class="du-ng-l"><em>${countryOf(d.lada).dial}</em>${icon('chevronDown')}<select data-k="lada" aria-label="País">${COUNTRIES.map(c => `<option value="${c.code}"${c.code === d.lada ? ' selected' : ''}>${escapeHtml(c.name)} (${c.dial})</option>`).join('')}</select></span>`, dir = wbDir(), hayP = mdValidLatLng(mdCfg().delivery.lat, mdCfg().delivery.lng);
  const [t, s, h] = {
    productos:() => { const c = wbProds(); return ['Agrega tus productos', 'Tu menú necesita al menos uno para poder activarse. Los demás los agregas cuando quieras.', `<div class="du-ng-c du-wb-0"><img src="duet/comida/v_productos_s.webp" alt="" decoding="sync">${c ? `<b>${c === 1 ? '1 producto listo' : c + ' productos listos'}</b>` : ''}<button type="button" class="du-cbr-b" onclick="openProductForm()">+ Agregar producto</button></div>${mal('productos')}`]; },
    negocio:() => ['Tu negocio', 'Es lo primero que ven tus clientes.', `<div class="du-cc">${caja('Nombre del negocio', 'nombre', 'type="text" maxlength="60" autocomplete="organization" autocapitalize="words"')}${caja('WhatsApp de pedidos', 'tel', 'type="tel" inputmode="numeric" autocomplete="tel-national" maxlength="16"', lada)}</div><p class="du-cbr-m">A ese número te escriben tus clientes. Debe tener WhatsApp.</p>`],
    entrega:() => ['Cómo entregas', 'Tus clientes solo verán lo que elijas.', `<div class="du-ng-c du-us-g" role="radiogroup" aria-label="Cómo entregas">${op('entrega', 'tienda', 'Pasan por su pedido', 'Lo recogen en tu negocio.')}${op('entrega', 'ambos', 'Recoger y a domicilio', 'El cliente elige.')}${op('entrega', 'casa', 'Solo a domicilio', 'No tienes local para recibir clientes.')}</div>${mal('entrega')}<div class="du-ng-c du-cbr-q"><button type="button" onclick="duNegMapa('1')"><b>${escapeHtml(dir && hayP ? dir : 'Dirección')}</b><i>${dir && hayP ? 'Cambiar' : 'Marcar en el mapa'}</i></button></div>${mal('dir')}<p class="du-cbr-m">Desde ahí se calcula el costo de envío.</p>`],
    pago:() => ['Cómo te pagan', 'Puedes cambiarlo después.', `<div class="du-ng-c du-us-g">${sw('efectivo', 'Efectivo', 'Al recoger o al recibir.')}${sw('transfer', 'Transferencia', 'A tu cuenta, con tu CLABE.')}</div>${d.transfer ? `<div class="du-cc du-wb-tr"><div class="du-cbr-c">${caja('CLABE', 'clabe', 'type="tel" inputmode="numeric" maxlength="24" autocomplete="off"').replace(mal('clabe'), '')}<em id="wbBan">${escapeHtml(mdBankOf(d.clabe) || '')}</em></div>${mal('clabe')}${caja('A nombre de quién', 'titular', 'type="text" maxlength="60" autocomplete="off" autocapitalize="words"')}</div>` : ''}${mal('pago')}<p class="du-cbr-m">${stMenuOn() ? 'Los pagos con tarjeta ya están activados.' : 'Para cobrar con tarjeta, activa Stripe en Finanzas. También lo puedes hacer después.'}</p>`],
    link:() => ['El link de tu menú', 'Es el que vas a compartir con tus clientes.', `<div class="du-cc">${caja('Escribe tu link', 'link', 'type="search" name="buscar-link" maxlength="40" autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false"')}</div><p class="du-cbr-m"><span class="du-dom">${escapeHtml(mdLink({ id:'' }).replace(/^https?:\/\//, ''))}<b>${escapeHtml(d.link.replace(/-+$/, '') || 'tu-link')}</b></span>${mdCfg().active && mdCfg().id ? '<br>Si lo cambias, el link que ya compartiste deja de funcionar.' : ''}</p>`],
    estilo:() => { const pl = wbPl(wbC.id), S = wbDatos(mdCfg(), wbC.id).secs, ve = (pl.cl === 'salon' ? ['hola', 'visita'] : ['cinta', 'promo']).map(k => wbSec(pl.cl, S.find(z => z.id === k), wbCtx(false))).join(''); return ['Elige tu color', 'Se usa en los botones y los fondos.', `<div class="du-wb-cl" role="radiogroup" aria-label="Color">${pl.cols.map(([c, m]) => `<button type="button" role="radio" aria-checked="${d.color === c}" aria-label="${m}" onclick="wbElige('color','${c}')"><i style="background:${c}">${d.color === c ? DU_PIC.si : ''}</i><small>${m}</small></button>`).join('')}</div><div class="du-wb-m" inert style="--wc:${d.color}">${ve}</div>`]; }
  }[k]();
  return `<section class="du-cta du-cbr"><div class="du-cbr-a"><span>Paso ${n} de ${N}</span><div role="progressbar" aria-valuemin="1" aria-valuemax="${N}" aria-valuenow="${n}"><i style="transform:scaleX(${n / N})"></i></div></div>
    <div class="du-cbr-p"><h2>${t}</h2><p>${s}</p><div oninput="wbPon(event)">${h}</div></div>
    <div class="du-cbr-z">${n > 1 ? `<button type="button" class="at" onclick="wbVa(wbC.paso - 1)">${DU_IC.atras}Atrás</button>` : '<span></span>'}<button type="button" class="du-cbr-b${wbRevisa() ? ' gris' : ''}" onclick="wbSigue()">${n < N ? 'Siguiente' : wbPl(wbC.id) ? 'Editar mi menú' : mdCfg().active ? 'Usar' : 'Activar'}</button></div></section>`;
};

/* ---------- Editor: cada sección como se ve, se toca y se cambia. Todo se guarda solo ---------- */
const wbHoy = () => { const id = wbPl(du.wbId) ? du.wbId : wbPl(mdCfg().du) ? mdCfg().du : 'restaurantes1'; du.wbId = id; return id; };
EXTRA_VIEWS.weditor = () => {
  const id = wbHoy(), c = mdCfg(), d = wbDatos(c, id), cl = wbPl(id).cl, x = wbCtx(false), uso = c.active && c.du === id;
  return `<section class="du-cta du-wb"><p class="du-wb-t">Toca una parte para cambiar su foto o sus textos. ${uso ? 'Tus clientes ven los cambios al momento.' : 'Se guarda solo.'}</p>
    ${d.secs.map(q => `<div class="du-wb-s${q.off ? ' off' : ''}" role="button" tabindex="0" onclick="wbParte('${q.id}')" onkeydown="if(event.key==='Enter')wbParte('${q.id}')" aria-label="Editar ${q.n}"><div class="du-wb-n"><b>${q.n}</b>${q.off ? '<span>Oculta</span>' : q.muestra ? '<span>Foto de muestra</span>' : ''}<i>${icon('edit')}</i></div><div class="du-wb-m" inert style="--wc:${d.c}">${wbSec(cl, q, x)}</div></div>`).join('')}
    <div class="du-cbr-z du-wb-z"><button type="button" class="at" onclick="wbAbre('${id}', true)">Cambiar datos</button>${uso ? '' : `<button type="button" class="du-cbr-b" onclick="wbActiva()">${c.active ? 'Usar este diseño' : 'Activar mi menú'}</button>`}</div></section>`;
};
function wbParte(s){ du.wbS = s; VP_TOPNAMES.wparte = (wbPl(wbHoy()).secs.find(q => q.id === s) || {}).n || 'Sección'; duEmpuja('du-entra', () => { goTo('wparte'); window.scrollTo(0, 0); }); }
function wbPonS(k, v){ const id = wbHoy(), c = mdCfg(), w = c.web = c.web || {}, y = w[id] = Object.assign({ c:wbDatos(c, id).c, s:{} }, w[id]); y.s = Object.assign({}, y.s); const r = y.s[du.wbS] = Object.assign({}, y.s[du.wbS]); if(v === null) delete r[k]; else r[k] = v; if(!mdSaveCfg(c)) toast('No cabe en este celular', { subtitle:'Prueba con una foto más ligera' }); render(); }
EXTRA_VIEWS.wparte = () => {
  const id = wbHoy(), d = wbDatos(mdCfg(), id), q = d.secs.find(z => z.id === du.wbS) || d.secs[0], fila = (n, v, f) => `<button type="button" onclick="${f}"><b>${n}</b><i>${escapeHtml(v || 'Agregar')}</i></button>`;
  const l = [q.f && fila('Foto', q.muestra ? 'De muestra' : 'Tu foto', 'wbFoto(event)'), q.t !== undefined && fila('Título', q.t, "wbTexto('t')"), q.x !== undefined && fila('Texto', q.x, "wbTexto('x')"), q.b !== undefined && fila('Botón', q.b, "wbTexto('b')")].filter(Boolean).join('');
  const nota = q.k === 'prods' ? 'Aquí salen tus primeros productos, empezando por los que tienen foto.' : q.k === 'menu' ? 'Aquí salen todos tus productos. Se cambian en Productos.' : q.k === 'visita' ? 'Tu nombre, dirección y WhatsApp salen de Información de tu tienda.' : '';
  return `<section class="du-cta du-wb"><div class="du-wb-m du-wb-g${['hero', 'foto', 'lado'].includes(q.k) ? ' ch' : ''}" inert style="--wc:${d.c}">${wbSec(wbPl(id).cl, q, wbCtx(false))}</div><div class="du-ng-c du-cbr-q">${l}</div>${nota ? `<p class="du-wb-t">${nota}</p>` : ''}
    ${q.fija ? '' : `<div class="du-ng-c du-us-g du-wb-v">${duCfSw('Mostrar esta parte', '', !q.off, "wbPonS('off', this.checked ? null : true)")}</div>`}<input type="file" id="wbF" accept="image/*" hidden onchange="wbFotoLee(this)"></section>`;
};
function wbTexto(k){
  const q = wbDatos(mdCfg(), wbHoy()).secs.find(z => z.id === du.wbS), n = { t:'Título', x:'Texto', b:'Botón' }[k];
  if(k === 'x'){ const m = duHojaNota(q.x, WB_MAX.x, v => wbPonS('x', v)), h = m && m.querySelector('header h2, header b'); if(h) h.textContent = 'Texto'; return; }
  duHojaDato({ titulo:n, label:n, valor:q[k], atr:`maxlength="${WB_MAX[k]}" autocomplete="off" autocapitalize="sentences"`, guarda(i){ const v = i.value.trim(); if(!v && k === 't' && q.fija){ toast('Escribe un título'); return false; } wbPonS(k, v); } });
}
function wbFoto(e){ const q = wbDatos(mdCfg(), wbHoy()).secs.find(z => z.id === du.wbS), pide = () => document.getElementById('wbF').click(); if(q.muestra) return pide(); duMenu(e, [{ n:'Cambiar foto', ic:DU_IC_FOTO, ir:pide }, { n:'Quitar mi foto', ic:icon('trash'), rojo:true, ir:() => wbPonS('f', null) }]); }
function wbFotoLee(f){
  const a = f.files && f.files[0], s = du.wbS; f.value = ''; if(!a) return; const u = URL.createObjectURL(a), im = new Image(); im.onerror = () => { URL.revokeObjectURL(u); toast('No se pudo abrir esa foto'); };
  im.onload = () => { const k = Math.min(1, 1000 / Math.min(im.width, im.height), 1500 / Math.max(im.width, im.height)), c = document.createElement('canvas'); c.width = Math.round(im.width * k); c.height = Math.round(im.height * k); const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); x.drawImage(im, 0, 0, c.width, c.height); URL.revokeObjectURL(u); du.wbS = s; wbPonS('f', c.toDataURL('image/jpeg', .76)); }; im.src = u;
}
EXTRA_VIEWS.wver = () => { const id = wbHoy(); return `<section class="du-wb-ver" inert>${wbTodo(mdCfg(), id, Object.assign(wbCtx(false), { todo:true }))}</section>`; };
function wbVer(){ duEmpuja('du-entra', () => { goTo('wver'); window.scrollTo(0, 0); }); }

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
  const a = { wconfig:du.wbYa ? 'weditor' : du.wbDe || 'inicio', weditor:du.wbDe || 'inicio', wparte:'weditor', wver:'weditor', pedweb:du.pwDe || 'menu', pedhoy:'menu' }[currentView]; duEmpuja('du-sale', () => goTo(a));
};
