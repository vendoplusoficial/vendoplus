/* EatShop · Diseños de menú (30 dic 2026)
   1) WB_PLANTILLAS: cada diseño con sus secciones (foto, título, texto, botón). wbSec() pinta una; la usan igual el cliente, la vista previa y las miniaturas.
   2) vendo-web-negocio.js, celular del negocio: pasos para configurarlo (vista wconfig, como Configura tus cobros), editor por secciones (weditor / wparte / wver) y pedidos recibidos (pedweb / pedhoy).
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
const wbPl = id => Object.prototype.hasOwnProperty.call(WB_PLANTILLAS, id) ? WB_PLANTILLAS[id] : null;
const WB_MAX = { t:60, x:240, b:24 };
/* Solo pasa lo permitido: textos con tope, fotos incrustadas o https y colores de la plantilla */
function wbLimpia(web){
  const o = {}; if(!web || typeof web !== 'object') return o;
  Object.keys(WB_PLANTILLAS).forEach(id => {
    const w = web[id]; if(!w || typeof w !== 'object') return; const pl = WB_PLANTILLAS[id], s = {};
    pl.secs.forEach(q => {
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
  return { c:pl.cols.some(c => c[0] === w.c) ? w.c : pl.cols[0][0], secs:pl.secs.map(q => { const v = s[q.id] || {}; return Object.assign({}, q, v, { muestra:!!q.f && !v.f, f:q.f ? v.f || `img/web/${q.f}.webp?v=1` : '' }); }) };
}
function wbCtx(vivo){
  const b = ((typeof currentUser === 'function' ? currentUser() : null) || {}).business || {}, l = DB.getProducts().filter(p => p.active);
  return { vivo, nombre:(b.name || '').trim() || 'Tu negocio', logo:b.logo || '', dir:(b.address || '').trim(), prods:l, favs:l.filter(p => p.image).concat(l.filter(p => !p.image)).slice(0, 6), tel:mdWhatsappDigits() };
}
const wbImg = (src, alt) => `<img src="${escapeHtml(src)}" alt="${escapeHtml(alt || '')}" loading="lazy" decoding="async">`;
const wbPrecio = p => hasSizes(p) ? 'Desde ' + formatMoney(Math.min(...p.sizes.map(s => s.price))) : formatMoney(p.price);
function wbProd(p, vivo){ const e = vivo ? 'button' : 'span'; return `<${e} class="wb-p" ${vivo ? `type="button" onclick="dmOpenProduct('${escapeHtml(p.id)}')"` : ''}><span class="wb-p-f">${p.image ? wbImg(vivo || typeof vpThumb !== 'function' ? p.image : vpThumb(p.image)) : icon('plate')}</span><b>${vpNom(p.name)}</b><i>${wbPrecio(p)}</i></${e}>`; }
/* Una sección. Todo mide en em y el em sale del ancho de su caja: por eso la misma sirve para el cliente, el editor y la miniatura */
function wbSec(cl, q, x){
  const h = v => escapeHtml(v || ''), bt = q.b ? x.vivo ? `<button type="button" class="wb-b" onclick="wbAlMenu()">${h(q.b)}</button>` : `<span class="wb-b">${h(q.b)}</span>` : '', tx = q.x ? `<p>${h(q.x)}</p>` : '', caja = (c, d) => `<section class="wb wb-${cl}"><div class="wb-s wb-${q.k} ${c}">${d}</div></section>`;
  if(q.k === 'hero') return caja('', `${wbImg(q.f)}<div class="wb-v"></div><header>${x.logo ? wbImg(x.logo) : ''}<b>${h(x.nombre)}</b></header><div class="wb-c"><h1>${h(q.t)}</h1>${tx}${bt}</div>`);
  if(q.k === 'cinta') return q.t ? caja('', `<p>${h(q.t)}</p>`) : '';
  if(q.k === 'hola') return caja('', `<h2><em>${h(q.t)}</em>${h(x.nombre)}</h2><u></u>${tx}`);
  if(q.k === 'foto') return caja('', `${wbImg(q.f)}<div class="wb-v"></div><div class="wb-c"><h2>${h(q.t)}</h2><u></u>${tx}${bt}</div>`);
  if(q.k === 'lado') return caja('', `<div class="wb-f">${wbImg(q.f)}</div><div class="wb-c"><h2>${h(q.t)}</h2>${tx}${bt}</div>`);
  if(q.k === 'prods') return x.favs.length ? caja('', `<h2>${h(q.t)}</h2><div class="wb-l">${x.favs.map(p => wbProd(p, x.vivo)).join('')}</div>`) : x.vivo ? '' : caja('', `<h2>${h(q.t)}</h2><p class="wb-0">Aquí salen tus productos</p>`);
  if(q.k === 'menu') return caja('', `<h2>${h(q.t)}</h2>${x.vivo ? '' : x.prods.length ? `<div class="wb-g">${x.prods.slice(0, x.todo ? 40 : 4).map(p => wbProd(p)).join('')}</div>` : '<p class="wb-0">Aquí sale todo tu menú</p>'}`);
  return caja('', `<h2>${h(q.t)}</h2><b>${h(x.nombre)}</b>${x.dir ? `<p>${h(x.dir)}</p>` : ''}${x.tel ? x.vivo ? `<a class="wb-b" href="https://wa.me/${h(x.tel)}" target="_blank" rel="noopener">Escríbenos por WhatsApp</a>` : '<span class="wb-b">Escríbenos por WhatsApp</span>' : ''}`);
}
const wbTodo = (cfg, id, x) => { const d = wbDatos(cfg, id), cl = wbPl(id).cl; return `<div style="--wc:${d.c}">${d.secs.filter(q => !q.off).map(q => wbSec(cl, q, x)).join('')}</div>`; };
/* ---------- En el celular del CLIENTE: la tienda de siempre (índice, buscador, producto, carrito y pago) con las secciones del diseño alrededor ---------- */
function wbAlMenu(){ const h = document.getElementById('cgHead'); if(h) window.scrollTo({ top:window.scrollY + h.getBoundingClientRect().bottom - 6, behavior:prefersLessMotion() ? 'auto' : 'smooth' }); }
function wbCliente(d, root){
  const id = d.cfg.du, pl = wbPl(id); ['wb-cli', 'wb-cli-salon', 'wb-cli-brasa'].forEach(c => root.classList.remove(c)); if(!pl) return;
  const w = wbDatos(d.cfg, id), x = wbCtx(true), i = w.secs.findIndex(q => q.k === 'menu'), pon = l => l.filter(q => !q.off).map(q => wbSec(pl.cl, q, x)).join('');
  root.classList.add('wb-cli', 'wb-cli-' + pl.cl); root.style.setProperty('--wc', w.c); dmApplyColor(w.c);
  const cab = document.getElementById('cgHead'), suc = cab.querySelector('.dm-suc'); cab.className = 'cg-head'; cab.innerHTML = pon(w.secs.slice(0, i + 1)); if(suc) cab.appendChild(suc);
  const m = root.querySelector('.cg-marca'); if(m) m.insertAdjacentHTML('beforebegin', `<div class="wb-pie">${pon(w.secs.slice(i + 1))}</div>`);
}

