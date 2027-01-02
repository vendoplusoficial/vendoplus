/* EatShop · configuración de la Tienda digital, datos del menú y pedidos recibidos (solo celular). Va DESPUÉS de vendo-duet.js */
/* ================= Negocio, en celular ================= */
Object.assign(VP_TOPNAMES, { wajustes:'Configuración', datosmenu:'Datos del menú', pedweb:'Pedido', pedhoy:'Pedidos de hoy' });
/* ---------- Configuración de la Tienda digital (la ruedita): arriba las mismas preguntas, abajo el diseño ---------- */
function wbAjustes(){ if(currentView === 'wajustes') return render(); duEmpuja('du-entra', () => { goTo('wajustes'); window.scrollTo(0, 0); }); }
function wbLink(){ du.domDe = 'wajustes'; duEmpuja('du-entra', () => goTo('dominio')); }
EXTRA_VIEWS.wajustes = () => {
  const c = mdCfg(), b = bizData(), w = mdWhatsapp(), puede = can('gestionarProductos'), f = (n, v, ir, falta) => `<button type="button" ${puede ? `onclick="${ir}"` : 'disabled'}><b>${n}</b><i${falta ? ' class="falta"' : ''}>${escapeHtml(v)}</i>${icon('chevronRight')}</button>`;
  return `<section class="du-cta du-wb du-wb-a"><h3>Tu negocio</h3><div class="du-ng-c du-cbr-q">${f('Nombre', (b.name || '').trim() || 'Falta', 'duNegNombre()', !(b.name || '').trim())}${f('WhatsApp', w ? mdWhatsappLabel() : 'Falta', 'duNegTel()', !w)}${f('Link', c.id || 'Se crea solo', 'wbLink()')}</div>
    <h3>Pedidos</h3><div class="du-ng-c du-cbr-q">${f('Datos del menú', dmFalta() ? 'Falta' : 'Servicio y pagos', 'dmDatosAbre()', dmFalta())}</div>
    ${c.active && puede ? `<div class="du-ng-c du-us-g">${duCfSw('Recibir pedidos', 'Apágalo para pausarlos sin quitar tu menú.', !c.paused, 'mdSetPaused(!this.checked)')}</div>` : ''}
    <h3>Diseño</h3><div class="du-ng-c du-cbr-q">${DU_YA.some(d => d.id === c.du) ? f('Editar mi diseño', duDiseno(c.du).name, `duAbrir('${c.du}')`) : ''}${f('Elegir diseño', '', "goTo('inicio')")}</div>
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
    <div class="pw-a">${b(o.notifiedAt ? 'Avisar otra vez por WhatsApp' : 'Avisar por WhatsApp', `mdiNotify('${id}')`)}${sale && canSeeSale(sale) ? b('Ver ticket', `duTicketImg(DB.getSales().find(s => s.id === '${escapeHtml(sale.id)}')).then(t => duVeFoto(t.u))`) : ''}${o.status === 'confirmado' && can('cancelarVentas') ? b('Cancelar pedido', `mdiCancelOrder('${id}')`, 'r') : ''}${['rechazado', 'cancelado'].includes(o.status) && isOwner() ? b('Eliminar', `mdiDelete('${id}')`, 'r') : ''}</div></section>`;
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
  const a = { wajustes:'menu', datosmenu:du.dmDe || 'menu', pedweb:du.pwDe || 'menu', pedhoy:'menu' }[currentView]; duEmpuja('du-sale', () => goTo(a));
};
