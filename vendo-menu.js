/* EatShop · EL MENÚ DE VERDAD: une los diseños (menus/d28.html, d11.html y los del creador, crea.html) con los productos, los precios y los pedidos del negocio.
   · El negocio elige con duUsa(id) ("Usar este diseño"). vmPublica() arma lo que viaja con el menú publicado: el diseño y lo que se le cambió.
   · El cliente ve el diseño en un cuadro del tamaño de su pantalla. El cuadro NO manda nada: pregunta aquí (VIVO, en menus/m.js) y aquí se cobra, se revisa y se envía.
   Los precios los vuelve a calcular el servidor (submit_menu_order). Nada de lo que llega publicado entra al cuadro sin limpiar (vmLimpio). */
const VM_PLANT = { m28:'28', m11:'11' };
const vmCreado = id => typeof czDis === 'function' ? czDis(id) : null;
const vmHay = id => !!VM_PLANT[id] || /^cr_\w+$/.test(id || '') && !!vmCreado(id);
/* solo texto: sin < > ni comillas dobles, así nada se puede leer como código aunque alguien publique algo raro */
const vmLimpio = x => typeof x === 'string' ? x.replace(/</g, '‹').replace(/>/g, '›').replace(/"/g, '”') : Array.isArray(x) ? x.map(vmLimpio) : x && typeof x === 'object' ? Object.fromEntries(Object.entries(x).filter(([k]) => k !== '__proto__').map(([k, v]) => [k, vmLimpio(v)])) : x;

/* ---------- lo que se publica ---------- */
function vmPublica(cfg){
  const id = cfg.du; if(!vmHay(id)) return null;
  const c = VM_PLANT[id] ? null : vmCreado(id), g = duSucs(), s = g.l.find(x => x.id === g.on) || {}, n = cfg.delivery.ghost === true ? {} : { dir:String(s.d || (bizData().address || '')).trim().slice(0, 200), ...duDiPin() };
  return { id, ...(c ? { d:c.d } : { e:duMenTodo()[id] || null }), n };
}

/* ---------- lo que ve el cliente ---------- */
const vm = { f:null, k:'', map:new Map(), env:null };
const vmDis = d => d.cfg.dis || (DMR.on ? null : vmPublica(d.cfg));
const vmW = () => { try{ return vm.f && vm.f.isConnected ? vm.f.contentWindow : null; }catch(e){ return null; } };
const vmClave = (p, z) => (p.id + (z ? '--' + z.id : '')).replace(/[^\w.-]/g, '_');
function vmProds(d){
  vm.map = new Map(); const L = [];
  fdProds(d).list.forEach(({ p, c }) => {
    const u = productUnit(p), paso = productStep(p), img = duDiSrc(p.image), no = stockInfo(p), o = { k:c.name, d:[no.control && no.stock <= 0 ? 'Agotado' : '', p.description || ''].filter(Boolean).join(' · '), img };
    (hasSizes(p) ? p.sizes : [null]).forEach(z => {
      const id = vmClave(p, z), step = z ? 1 : paso; if(vm.map.has(id)) return;
      vm.map.set(id, { p, z, step }); L.push({ ...o, id, n:z ? `${p.name} (${z.label})` : step === 1 && u.id === 'pieza' ? p.name : `${p.name} (${fmtQty(step, u.id)})`, p:round2((z ? z.price : p.price) * step) });
    });
  });
  return L;
}
/* renglones del cuadro → renglones del pedido, con el precio del catálogo */
const vmLineas = l => l.map(x => { const r = vm.map.get(x.id); return r ? { productId:r.p.id, sizeId:r.z ? r.z.id : null, sizeLabel:r.z ? r.z.label : null, unit:r.z ? 'pieza' : productUnit(r.p).id, qty:r3(x.q * r.step), price:round2(r.z ? r.z.price : r.p.price), note:String(x.n || '').slice(0, 160) } : null; }).filter(Boolean);
const vmFee = (cfg, pos) => { const q = pos && mdDeliveryQuote(cfg.delivery, { lat:+pos[0], lng:+pos[1] }); return q || null; };
const vmCierre = cfg => cfg.paused ? 'Por ahora no estamos recibiendo pedidos' : mdClosedNow(cfg) ? 'Estamos cerrados' + (n => n ? '. Recibimos pedidos de nuevo ' + n : ' en este momento')(hrsNextOpen(mdMenuHours(cfg))) : '';
const vmEnLinea = () => { const s = mdCfg().payments.st; return !!(s && s.on); };
const vmCo = () => { const co = dmCoState(); if(!co.code) co.code = mdiNewCode(); return co; };
function vmVivo(){
  return {
    cta(l, srv, pos){
      const cfg = mdCfg(), t = mdTotals(vmLineas(l)), q = srv === 'casa' ? vmFee(cfg, pos) : null, envio = q && !promoEnvio(t.list) ? q.fee : 0;
      return { lista:t.list, desc:t.promoDisc, imp:t.tax && t.tax.mode === 'agregar' ? t.iva : 0, envio, total:round2(t.total + envio) };
    },
    servicios(){ const d = mdCfg().delivery; return d.on === true ? d.ghost ? ['casa'] : ['casa', 'rec'] : ['rec']; },
    pagos(){ const p = mdCfg().payments, l = []; if(p.cash !== false) l.push('efe'); if(p.card === true) l.push('tar'); if(p.transfer === true && mdClabeOk(p.clabe)) l.push('tra'); return l.length ? l : ['efe']; },
    enLinea:vmEnLinea,
    /* ¿alcanza? (se acabó o quedan pocas) */
    cabe(l, id, n){
      const r = vm.map.get(id); if(!r) return 'Este producto ya no está disponible'; const s = stockInfo(r.p); if(!s.control) return '';
      const usa = vmLineas(l).filter(x => x.productId === r.p.id).reduce((a, x) => a + lineStockUse(r.p, x), 0), mas = lineStockUse(r.p, { sizeId:r.z && r.z.id, qty:n * r.step });
      return s.stock <= 0 ? 'Se acabó ' + r.p.name : usa + mas > s.stock + .0001 ? 'Solo quedan ' + fmtNum(s.stock) + ' de ' + r.p.name : '';
    },
    llega(pos){ const cfg = mdCfg(), q = vmFee(cfg, pos), m = mdCleanMenu(cfg.menu).km || cfg.delivery.rates.length; return !q ? 'No pudimos calcular el envío a esa ubicación' : q.km > m ? `Por ahora llevamos hasta ${fmtNum(m)} km. Elige otra ubicación` + (cfg.delivery.ghost ? '' : ' o pasa a recoger') : ''; },
    falta(l, srv){
      const cfg = mdCfg(), no = vmCierre(cfg), m = mdCleanMenu(cfg.menu).minimo; if(no) return no;
      const t = mdTotals(vmLineas(l)).list; return srv === 'casa' && t < m ? `El pedido mínimo a domicilio es de ${formatMoney(m)}` : '';
    },
    desde(){ const cfg = mdCfg(), r = cfg.delivery.rates, a = Math.min(...r); return !a && r.every(x => !x) ? 'Gratis' : (r.every(x => x === a) ? '+' : 'Desde ') + formatMoney(a).replace(/\.00$/, ''); },
    centro(){ const d = mdCfg().delivery, p = mdValidLatLng(d.lat, d.lng); return p ? [p.lat, p.lng] : null; },
    tra(){ const p = mdCfg().payments; return { clabe:p.clabe, txt:mdClabeFmt(p.clabe), banco:mdBankOf(p.clabe), a:p.holder || '', con:vmCo().code }; },
    nombre:() => dmCoState().name || '',
    suc:() => DMR.on && DMR.suc ? DMR.suc.n : '',
    cambiaSuc:dmSucCambia,
    envia:vmEnvia,
    wa(){ const o = vm.env && vm.env.o, t = mdWhatsappDigits(); if(!o) return; if(!t) return dmToast('El negocio no tiene WhatsApp'); const u = 'https://wa.me/' + t + '?text=' + encodeURIComponent(o.waText); if(!window.open(u, '_blank')) location.href = u; }
  };
}
/* Manda el pedido. Si falló el internet y lo vuelve a intentar IGUAL, va con el mismo número: el servidor no lo duplica */
async function vmEnvia(x){
  const cfg = mdCfg(), co = vmCo(), nom = x.nom.slice(0, 60), casa = x.srv === 'casa', pay = { efe:'efectivo', tar:'tarjeta', tra:'transferencia' }[x.pay], L = vmLineas(x.lineas);
  if(!cfg.active || cfg.id !== dm.id) return { error:'Este menú ya no está disponible' }; const no = vmCierre(cfg); if(no) return { error:no };
  if(!L.length || L.length !== x.lineas.length) return { error:'Un producto de tu pedido ya no está disponible' };
  const q = casa ? vmFee(cfg, x.pos) : null; if(casa && !q) return { error:'Elige en el mapa dónde te lo llevamos' };
  co.name = nom; try{ localStorage.setItem('mesa_dm_name', nom); }catch(e){}
  const sig = JSON.stringify([x, q && q.fee]); let o = vm.env && !vm.env.ok && vm.env.sig === sig ? vm.env.o : null;
  if(!o){
    o = mdiBuildFromCart(L, nom, { service:casa ? 'domicilio' : 'llevar', payment:pay, cashWith:x.pay === 'efe' ? x.con : null, loc:casa ? { lat:+x.pos[0], lng:+x.pos[1], ref:[x.dir, x.ref].filter(Boolean).join('. ').slice(0, 200) } : null });
    if(q){ o.deliveryQuote = q.fee; o.deliveryFee = promoEnvio(mdTotals(L).list) ? 0 : q.fee; o.autoDelivery = true; }
    if(x.pay === 'tra') o.code = co.code; o.conError = true; o.waText = mdiMessage(o); vm.env = { sig, o, ok:false };
  }
  if(x.pay === 'tar' && vmEnLinea()){ vmJunta(); await dmSendAndPay(o); return {}; }      /* el pago de siempre, en su página; si falla, ahí mismo avisa */
  let ok = false; try{ ok = await Promise.race([mdiCloudSend(o), new Promise(r => setTimeout(r, 20000, false))]); }catch(e){ return { error:e instanceof TypeError ? 'Revisa tu internet e inténtalo otra vez' : e.message || 'No pudimos enviar tu pedido. Inténtalo otra vez' }; }
  if(!ok) return { error:'No pudimos enviar tu pedido. Revisa tu internet e inténtalo otra vez' };
  vm.env.ok = true; dm.cart = []; dm.co = null; dmCoState().name = nom; setTimeout(dmCartSave, 60); return { no:o.code };
}
/* lo que lleva el cliente se guarda solo en su celular (dmCartSave), por si recarga o regresa del pago */
function vmJunta(){
  const W = vmW(), M = W && W.MENU; if(!M || !vm.ok) return; const s = M.estado(); if(s.listo){ dm.cart = []; return; }
  dm.cart = vmLineas(s.lineas); const co = dmCoState(); co.svc = s.srv === 'casa' ? 'domicilio' : s.srv ? 'llevar' : null; co.name = s.t.nom; co.vt = s.t;
}
const vmRepone = () => dm.cart.map(l => { const r = [...vm.map].find(([, r]) => r.p.id === l.productId && (r.z ? r.z.id : null) === (l.sizeId || null)); return r && { id:r[0], q:Math.round(l.qty / r[1].step) || 1, n:l.note }; }).filter(Boolean);
async function vmListo(f){
  const W = f.contentWindow, M = W && W.MENU, x = vm.dis; if(f !== vm.f) return; if(!M) return setTimeout(() => { if(f.isConnected && !f._otra){ f._otra = 1; f.src = f.src; } }, 2000);
  if(!M.listo && !x.d) return void(M.alListo = () => vmListo(f)); const d = dmData(), nom = vmLimpio((d.b.name || '').trim());
  const cat = vmProds(d); if(x.d) await W.CR.abre(vmLimpio(x.d)); if(cat.length) await M.productos(cat, nom); M.tel = mdWhatsappDigits() || ''; M.neg(vmLimpio({ ...(x.n || {}), nombre:nom, logo:duDiSrc(d.b.logo), hor:duDiHor(), hoy:duDiHoyAbre(), sucs:[] }));
  M.vivo(vmVivo()); if(x.e) await M.ver(vmLimpio(x.e)); M.piso = c => { document.body.style.background = c; }; if(f !== vm.f) return;
  const co = dm.co || {}; M.repone(vmRepone(), { nom:co.name || '', ...(co.vt ? { dir:co.vt.dir, ref:co.vt.ref, pos:co.vt.pos } : {}) }, co.svc === 'domicilio' ? 'casa' : co.svc ? 'rec' : ''); M.mira && M.mira(); vm.ok = true; f.classList.add('ya');
  if(vm.abre){ vm.abre = false; if(dm.cart.length) M.carrito(); }
}
function vmRender(d, x){
  const root = document.getElementById('dmRoot'), k = JSON.stringify(x), no = vmCierre(d.cfg), nota = DMR.note, nom = (d.b.name || '').trim() || 'Nuestro menú';
  document.body.classList.add('dm-cat', 'vm-on'); document.title = nom + ' · Menú'; const meta = document.querySelector('meta[name="theme-color"]'); if(meta) meta.content = '#FFFFFF';
  const av = `${nota ? `<p><b>${escapeHtml(nota.t)}</b> ${escapeHtml(nota.s)}</p>` : ''}${no ? `<p>${escapeHtml(no)}.</p>` : ''}`;
  if(vm.f && vm.f.isConnected && vm.k === k){      /* cambió un precio, un producto o el horario: el menú sigue como está */
    root.querySelector('.vm-av').innerHTML = av; if(!vm.ok) return; const M = vmW().MENU; M.vivo(vmVivo()); const l = vmProds(d); if(l.length) M.productos(l, vmLimpio(nom), true); return;
  }
  vmJunta(); vm.ok = false; vm.k = k; vm.dis = x; root.innerHTML = `<div class="vm"><div class="vm-av" role="status">${av}</div><iframe title="${escapeHtml(nom)}"></iframe></div>`;
  const f = vm.f = root.querySelector('iframe'); f.onload = () => vmListo(f); f.src = 'menus/' + (x.d ? 'crea' : 'd' + VM_PLANT[x.id]) + '.html?v=b9697ca';
}
/* la página del cliente: con diseño elegido se ve el diseño; sin él, la base blanca de siempre */
{ const antes = cgRender; cgRender = function(d){ const x = vmDis(d); if(x && (x.d && /^cr_\w+$/.test(x.id) || VM_PLANT[x.id]) && d.prods.length) return vmRender(d, x); if(document.body.classList.contains('vm-on')){ vmJunta(); vm.f = null; vm.k = ''; document.body.classList.remove('vm-on'); document.body.style.background = ''; } return antes.apply(this, arguments); }; }
{ const antes = dmCartSave; dmCartSave = function(){ try{ vmJunta(); }catch(e){} return antes.apply(this, arguments); }; }
{ const antes = dmOpenSheet; dmOpenSheet = function(q){ if(document.body.classList.contains('vm-on')){ if(q !== 'cart') return; if(vm.ok) vmW().MENU.carrito(); else vm.abre = true; return; } return antes.apply(this, arguments); }; }
{ const antes = dmRenderCartbar; dmRenderCartbar = function(){ if(!document.body.classList.contains('vm-on')) return antes.apply(this, arguments); const b = document.getElementById('dmCartbar'); if(b){ b.innerHTML = ''; b.classList.remove('show'); } }; }

/* ---------- el negocio elige su diseño ---------- */
function duUsa(id){
  if(!vmHay(id)) return; if(!requirePerm('gestionarProductos', 'No tienes permiso para cambiar el diseño')) return;
  const c = mdCfg(), ya = c.du === id; c.du = id; mdSaveCfg(c);
  if(c.active){ MenuPub.schedule(200); if(!ya) toast('Tus clientes ya ven este diseño'); return duUsaPinta(); }
  if(duTiendaLista()) return duActivar();
  goTo('menu'); window.scrollTo(0, 0); toast('Diseño elegido', { subtitle:'Termina los pasos para activar tu tienda' });
}
function duUsaPinta(){ const z = document.querySelector('.du-di-z'); if(z) z.innerHTML = duUsaB(du.dis); if(currentView === 'inicio') render(); if(typeof czTapa === 'function' && currentView === 'creador') czTapa(); }
const duUsaB = id => { const c = mdCfg(), si = c.du === id; return `<button type="button"${si && c.active ? '' : ' class="si"'} onclick="duUsa('${id}')"${si && c.active ? ' disabled' : ''}>${si ? c.active ? 'Tus clientes ven este diseño' : 'Activar mi tienda' : 'Usar este diseño'}</button>`; };
