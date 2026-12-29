/* EatShop · Diseños de menú (30 dic 2026)
   1) WB_PLANTILLAS: cada diseño con sus secciones (foto, título, texto, botón). wbSec() pinta una; la usan igual el cliente, la vista previa y las miniaturas.
   2) vendo-web-negocio.js, celular del negocio: pasos para configurarlo (vista wconfig, como Configura tus cobros), Diseñar (weditor), editor sobre la vista previa (wedita), configuración (wajustes) y pedidos recibidos (pedweb / pedhoy).
   Son diseños de PRUEBA que pidió el usuario: el acomodo se inspira en páginas de restaurantes, SIN sus marcas, fotos ni textos.
   Lo editado va en mdCfg().web = { [diseño]: { c:color, s:{ [sección]:{ f, t, x, b, off } } } }: solo lo que cambió; lo demás sale de aquí. */
const WB_PLANTILLAS = {
  restaurantes1:{ n:'Salón', cl:'salon', desc:'Elegante, con fotos grandes y mucho espacio. Para restaurantes y cenas.', cols:[['#1E2440', 'Azul noche'], ['#5A1F2B', 'Vino'], ['#1F3A2E', 'Verde'], ['#1A1A1A', 'Negro']], secs:[
    { id:'portada', n:'Portada', k:'hero', fija:1, f:'salon1', t:'Una mesa para cada ocasión', b:'Ver el menú' },
    { id:'hola', n:'Bienvenida', k:'hola', t:'Bienvenidos a', x:'Platillos preparados con calma, para compartir y disfrutar. Haz tu pedido desde aquí y nosotros nos encargamos de lo demás.' },
    { id:'cocina', n:'Nuestra cocina', k:'foto', f:'salon2', t:'Nuestra cocina', x:'Ingredientes frescos y recetas de la casa.', b:'Ver platillos' },
    { id:'favoritos', n:'Destacados', k:'prods', t:'Sugerencias de la casa' },
    { id:'bebidas', n:'Bebidas', k:'lado', f:'salon3', t:'Para acompañar', x:'Bebidas para cada platillo. Pregunta por las del día.', b:'Ver bebidas' },
    { id:'menu', n:'Menú', k:'menu', fija:1, t:'El menú' },
    { id:'lugar', n:'El lugar', k:'foto', f:'salon4', t:'El lugar', x:'Ven a conocernos o pide desde tu casa.' },
    { id:'visita', n:'Contacto', k:'visita', t:'Visítanos' }] },
  restaurantes2:{ n:'Brasa', cl:'brasa', desc:'Letras grandes y colores fuertes. Para hamburguesas, pollo y comida rápida.', cols:[['#D9281C', 'Rojo'], ['#1F7A3D', 'Verde'], ['#E07A00', 'Naranja'], ['#161616', 'Negro']], secs:[
    { id:'portada', n:'Portada', k:'hero', fija:1, f:'brasa1', t:'Hecho al momento, como te gusta', x:'Pide en línea en unos minutos.', b:'Ordena ahora' },
    { id:'cinta', n:'Aviso', k:'cinta', t:'Pide desde tu celular y sin filas' },
    { id:'favoritos', n:'Destacados', k:'prods', t:'Los favoritos' },
    { id:'promo', n:'Promoción', k:'lado', f:'brasa2', t:'Hazlo combo', x:'Agrega papas y bebida a tu pedido.', b:'Armar mi pedido' },
    { id:'menu', n:'Menú', k:'menu', fija:1, t:'Nuestro menú' },
    { id:'nosotros', n:'Nosotros', k:'lado', f:'brasa3', t:'Aquí se come rico', x:'Un lugar para venir con amigos, con la familia o con mucha hambre.' },
    { id:'visita', n:'Contacto', k:'visita', t:'Encuéntranos' }] }
};
/* Lo que se puede escribir del carrito, la entrega y el pago (iguales en todos; el diseño lo pone .wbx-<cl>) */
const WB_HOJAS = [{ id:'carrito', n:'Carrito', fija:1, t:'Tu pedido', b:'Continuar' }, { id:'entrega', n:'Entrega', fija:1, t:'Datos del pedido', x:'Tipo de servicio', b:'Continuar' }, { id:'pago', n:'Pago', fija:1, t:'Método de pago', b:'Enviar pedido' }];
const wbPl = id => Object.prototype.hasOwnProperty.call(WB_PLANTILLAS, id) ? WB_PLANTILLAS[id] : null;
const WB_MAX = { t:60, x:240, b:24 };
/* Solo pasa lo permitido: textos con tope, fotos incrustadas o https y colores de la plantilla */
function wbLimpia(web){
  const o = {}; if(!web || typeof web !== 'object') return o;
  Object.keys(WB_PLANTILLAS).forEach(id => {
    const w = web[id]; if(!w || typeof w !== 'object') return; const pl = WB_PLANTILLAS[id], s = {};
    pl.secs.concat(WB_HOJAS).forEach(q => {
      const v = w.s && w.s[q.id]; if(!v || typeof v !== 'object') return; const r = {};
      ['t', 'x', 'b'].forEach(k => { if(typeof v[k] === 'string' && q[k] !== undefined) r[k] = v[k].slice(0, WB_MAX[k]); });
      if(q.f && typeof v.f === 'string' && /^(data:image\/(jpeg|png|webp);base64,|https:\/\/)/.test(v.f)) r.f = v.f; if(v.off === true && !q.fija) r.off = true;
      if(Object.keys(r).length) s[q.id] = r;
    });
    o[id] = { c:pl.cols.some(c => c[0] === w.c) ? w.c : pl.cols[0][0], s, ok:w.ok === true };
  });
  return o;
}
function wbDatos(cfg, id){
  const pl = wbPl(id), w = (cfg && cfg.web && cfg.web[id]) || {}, s = w.s || {};
  return { c:pl.cols.some(c => c[0] === w.c) ? w.c : pl.cols[0][0], hojas:WB_HOJAS.map(q => Object.assign({}, q, s[q.id])), secs:pl.secs.map(q => { const v = s[q.id] || {}; return Object.assign({}, q, v, { muestra:!!q.f && !v.f, f:q.f ? v.f || `img/web/${q.f}.webp?v=1` : '' }); }) };
}
function wbCtx(vivo){
  const b = ((typeof currentUser === 'function' ? currentUser() : null) || {}).business || {}, l = DB.getProducts().filter(p => p.active);
  return { vivo, nombre:(b.name || '').trim() || 'Tu negocio', logo:b.logo || '', dir:(b.address || '').trim(), prods:l, favs:l.filter(p => p.image).concat(l.filter(p => !p.image)).slice(0, 6), tel:mdWhatsappDigits() };
}
/* Texto que el negocio puede cambiar dentro del carrito y el pago. wbEd = se está pintando en el editor */
let wbEd = null;
function wbT(sec, k, def){
  const c = mdCfg(), id = wbEd ? wbEd.id : c.du; if(!wbPl(id)) return escapeHtml(def); const w = ((((c.web || {})[id] || {}).s || {})[sec] || {})[k], v = typeof w === 'string' && w ? w : def;
  return wbEd && wbEd.edita ? `<span${wbK(sec, k)}>${escapeHtml(v)}</span>` : escapeHtml(v);
}
const wbK = (sec, k) => ` data-ws="${sec}" data-wk="${k}" contenteditable="plaintext-only" enterkeyhint="done" spellcheck="false"`;
const wbImg = (src, alt) => `<img src="${escapeHtml(src)}" alt="${escapeHtml(alt || '')}" loading="lazy" decoding="async">`;
const wbPrecio = p => hasSizes(p) ? 'Desde ' + formatMoney(Math.min(...p.sizes.map(s => s.price))) : formatMoney(p.price);
function wbProd(p, vivo){ const e = vivo ? 'button' : 'span'; return `<${e} class="wb-p" ${vivo ? `type="button" onclick="dmOpenProduct('${escapeHtml(p.id)}')"` : ''}><span class="wb-p-f">${p.image ? wbImg(vivo || typeof vpThumb !== 'function' ? p.image : vpThumb(p.image)) : icon('plate')}</span><b>${vpNom(p.name)}</b><i>${wbPrecio(p)}</i></${e}>`; }
/* Una sección. Todo mide en em y el em sale del ancho de su caja: por eso la misma sirve para el cliente, el editor y la miniatura */
function wbSec(cl, q, x){
  const h = v => escapeHtml(v || ''), E = x.edita, k = (c, v, t) => E || v ? `<${c}${E ? wbK(q.id, t) : ''}>${h(v)}</${c}>` : '', T = c => k(c, q.t, 't'), tx = q.x !== undefined ? k('p', q.x, 'x') : '';
  const bt = q.b === undefined || !E && !q.b ? '' : x.vivo ? `<button type="button" class="wb-b" onclick="wbAlMenu()">${h(q.b)}</button>` : `<span class="wb-b"${E ? wbK(q.id, 'b') : ''}>${h(q.b)}</span>`;
  if(E && q.off) return `<div class="wb-x"><b>${q.n}</b><button type="button" data-wv="${q.id}">Mostrar</button></div>`;
  const ch = E ? `<div class="wb-ch">${q.f ? `<button type="button" data-wf="${q.id}">${icon('camera')}Cambiar foto</button>` : ''}${q.fija ? '' : `<button type="button" data-wo="${q.id}">Ocultar</button>`}</div>` : '', caja = d => `<section class="wb wb-${cl}"><div class="wb-s wb-${q.k}">${d}</div>${ch}</section>`;
  if(q.k === 'hero') return caja(`${wbImg(q.f)}<div class="wb-v"></div><header>${x.logo ? wbImg(x.logo) : ''}<b data-wn>${h(x.nombre)}</b></header><div class="wb-c">${T('h1')}${tx}${bt}</div>`);
  if(q.k === 'cinta') return E || q.t ? caja(T('p')) : '';
  if(q.k === 'hola') return caja(`<h2>${T('em')}<span data-wn>${h(x.nombre)}</span></h2><u></u>${tx}`);
  if(q.k === 'foto') return caja(`${wbImg(q.f)}<div class="wb-v"></div><div class="wb-c">${T('h2')}<u></u>${tx}${bt}</div>`);
  if(q.k === 'lado') return caja(`<div class="wb-f">${wbImg(q.f)}</div><div class="wb-c">${T('h2')}${tx}${bt}</div>`);
  if(q.k === 'prods') return x.favs.length ? caja(`${T('h2')}<div class="wb-l">${x.favs.map(p => wbProd(p, x.vivo)).join('')}</div>`) : x.vivo ? '' : caja(`${T('h2')}<p class="wb-0">Aquí salen tus productos</p>`);
  if(q.k === 'menu') return caja(`${T('h2')}${x.vivo ? '' : x.prods.length ? `<div class="wb-g">${x.prods.slice(0, x.todo ? 40 : 4).map(p => wbProd(p)).join('')}</div>` : '<p class="wb-0">Aquí sale todo tu menú</p>'}`);
  return caja(`${T('h2')}<b data-wn>${h(x.nombre)}</b>${x.dir ? `<p data-wn>${h(x.dir)}</p>` : ''}${x.tel ? x.vivo ? `<a class="wb-b" href="https://wa.me/${h(x.tel)}" target="_blank" rel="noopener">Escríbenos por WhatsApp</a>` : '<span class="wb-b" data-wn>Escríbenos por WhatsApp</span>' : ''}`);
}
const wbTodo = (cfg, id, x) => { const d = wbDatos(cfg, id), cl = wbPl(id).cl; return `<div style="--wc:${d.c}">${d.secs.filter(q => x.edita || !q.off).map(q => wbSec(cl, q, x)).join('')}</div>`; };
/* ---------- En el celular del CLIENTE: la tienda de siempre (índice, buscador, producto, carrito y pago) con las secciones del diseño alrededor ---------- */
function wbAlMenu(){ const h = document.getElementById('cgHead'); if(h) window.scrollTo({ top:window.scrollY + h.getBoundingClientRect().bottom - 6, behavior:prefersLessMotion() ? 'auto' : 'smooth' }); }
function wbCliente(d, root){
  const id = d.cfg.du, pl = wbPl(id); ['wb-cli', 'wb-cli-salon', 'wb-cli-brasa'].forEach(c => root.classList.remove(c)); if(!pl) return;
  const w = wbDatos(d.cfg, id), x = wbCtx(true), i = w.secs.findIndex(q => q.k === 'menu'), pon = l => l.filter(q => !q.off).map(q => wbSec(pl.cl, q, x)).join('');
  root.classList.add('wb-cli', 'wb-cli-' + pl.cl); root.style.setProperty('--wc', w.c);
  ['dmCartbar', 'dmLayer', 'dmGhost'].forEach(k => { const e = document.getElementById(k); if(e){ e.classList.add('wbx', 'wbx-' + pl.cl); e.style.setProperty('--wc', w.c); } });      /* su canasta, carrito y pago */ dmApplyColor(w.c);
  const cab = document.getElementById('cgHead'), suc = cab.querySelector('.dm-suc'); cab.className = 'cg-head'; cab.innerHTML = pon(w.secs.slice(0, i + 1)); if(suc) cab.appendChild(suc);
  const m = root.querySelector('.cg-marca'); if(m) m.insertAdjacentHTML('beforebegin', `<div class="wb-pie">${pon(w.secs.slice(i + 1))}</div>`);
}
/* La canasta de cada diseño (el botón que sale al agregar algo) */
function wbCanasta(){
  const pl = wbPl(wbEd ? wbEd.id : mdCfg().du); if(!pl) return ''; const n = dmUnits(), t = formatMoney(mdTotals(dm.cart).total);
  return `<button type="button" class="wbx-c" onclick="dmOpenSheet('cart')" aria-label="Ver pedido">${pl.cl === 'salon' ? `<span>Ver pedido</span><i>${n}</i><b>${t}</b>` : `<i>${n}</i><span>Ver mi pedido</span><b>${t}</b>`}</button>`;
}
