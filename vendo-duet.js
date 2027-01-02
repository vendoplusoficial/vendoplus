/* =========================================================
   EatShop · DISEÑOS — solo celular. Índice "Para ti | Favoritos". En Para ti: Crear diseño y Mis diseños (vendo-crea.js).
   Clásico y Estilo redes sociales YA NO salen aquí (4 ene 2027, lo pidió el usuario): son los dos primeros esqueletos del creador.
========================================================= */
/* Los colores salen de la captura y del video de Shop que mandó el usuario; en los claros la letra va oscura */
/* ESCONDIDAS (1 ene, lo pidió el usuario), NO borradas: sus menús siguen en menus/. Para regresar una, quítala de aquí; si dice "elimínalos", se borran con sus archivos */
const DU_OCULTAS = ['sencillos', 'redes', 'tacos', 'cafe', 'elegante', 'sushi', 'postres', 'sano'];
/* las dos plantillas que ahora son esqueletos: ya no se ofrecen, pero quien las tiene puestas las sigue viendo y editando (Configuración → Editar mi diseño) */
const DU_YA = [{ id:'m28', m:'28', tipo:'sencillos', name:'Clásico' }, { id:'m11', m:'11', tipo:'redes', name:'Estilo redes sociales' }];
const DU_TIPOS = [['sencillos', 'Clásico'], ['tacos', 'Comida callejera'], ['redes', 'Estilo redes sociales'], ['elegante', 'Elegantes'], ['sushi', 'Sushi y comida asiática'], ['cafe', 'Cafeterías y desayunos'], ['postres', 'Postres y panaderías'], ['sano', 'Saludable y fresco']].map(([id, n]) => ({ id, n })).filter(t => !DU_OCULTAS.includes(t.id));      /* el orden lo dio el usuario. Títulos AMPLIOS y sin descripción abajo (la quitó) */
const DU_IC = {
  persona:'<svg viewBox="0 0 40 40" fill="#fff" aria-hidden="true"><circle cx="20" cy="15.500" r="6"/><path d="M8.500 31.500c1.800-5.200 6.200-8 11.500-8s9.700 2.800 11.500 8A16.500 16.500 0 0 1 20 36.500a16.500 16.500 0 0 1-11.500-5Z"/></svg>',
  perfil:'<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="12" cy="7.600" r="4.300"/><path d="M12 13.700c4.300 0 7.600 2.300 8.200 5.700a1.400 1.400 0 0 1-1.400 1.600H5.200a1.400 1.400 0 0 1-1.400-1.600c.6-3.400 3.900-5.700 8.200-5.700Z"/></svg>',
  campana:'<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.500a6.600 6.600 0 0 1 6.600 6.600v3.300c0 .7.200 1.300.6 1.900l.9 1.400a1.400 1.400 0 0 1-1.200 2.100H5.100a1.400 1.400 0 0 1-1.200-2.100l.9-1.400c.4-.6.6-1.200.6-1.900V9.100A6.600 6.600 0 0 1 12 2.500Z"/><path d="M8.700 19.200h6.600a3.400 3.400 0 0 1-6.600 0Z"/></svg>',
  puntos:'<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="4.500" cy="12" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="19.500" cy="12" r="2"/></svg>',
  corazon:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.300" stroke-linejoin="round" aria-hidden="true"><path d="M12 20.300C6.300 16.400 3.200 13 3.200 9.200A4.900 4.900 0 0 1 8.100 4.200c1.700 0 3.100.9 3.900 2.300.8-1.400 2.200-2.300 3.900-2.300a4.900 4.900 0 0 1 4.900 5c0 3.800-3.100 7.200-8.800 11.100Z"/></svg>',
  guardar:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.900" stroke-linejoin="round" aria-hidden="true"><path d="M6.500 3.800h11a1.500 1.500 0 0 1 1.500 1.500v15l-7-4.600-7 4.600v-15a1.500 1.500 0 0 1 1.500-1.500Z"/></svg>',
  lupa:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="11" cy="11" r="6.5"/><path d="m16 16 4 4"/></svg>',
  atras:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="m14.500 5.500-6.500 6.500 6.500 6.500"/></svg>',
  ir:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12h15.500M13 5.500l6.500 6.500-6.500 6.500"/></svg>'
};
/* producto sin foto: blanco con el icono de foto (Phosphor) */
const DU_SINF = '<svg viewBox="0 0 256 256" fill="currentColor" aria-hidden="true"><path d="M216,40H40A16,16,0,0,0,24,56V200a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A16,16,0,0,0,216,40Zm0,16V158.75l-26.07-26.06a16,16,0,0,0-22.63,0l-20,20-44-44a16,16,0,0,0-22.62,0L40,149.37V56ZM40,172l52-52,80,80H40Zm176,28H194.63l-36-36,20-20L216,181.38V200ZM144,100a12,12,0,1,1,12,12A12,12,0,0,1,144,100Z"/></svg>';
/* Los 8 de muestra, uno por sección (30 dic; el usuario quitó Tianguis, Rótulo, Cartel de lucha, Periódico, Arma tu burger, Vitrina, Parrilla, Kiosko, Heladería, Cubeta, Alitas, Arma tu bowl, Horno, Swipe, Videos, Pizza rápida, Barra de café, Tablero, Playlist y Omakase): cada uno es una página propia, menus/dNN.html,
   con sus portadas en menus/t. Aquí se ven con platillos de prueba; en la página del cliente, con los del negocio (vendo-menu.js) */
const DU_MUESTRAS = { sencillos:['28 Sobremesa'], tacos:['01 Calle Brava'], postres:['10 dulce lío'], cafe:['08 Café Lunar'], sushi:['06 Hanami'],
  elegante:['05 Aurelia'], sano:['07 Brota'], redes:['11 domingo.brunch'] };
const DU_DISENOS = DU_TIPOS.flatMap(t => DU_MUESTRAS[t.id].map(x => ({ id:'m' + x.slice(0, 2), m:x.slice(0, 2), tipo:t.id, name:x.slice(3), desc:'' })));
/* La portada: ancha, alta o de celular; el CSS enseña la que va con la forma del cuadro y solo esa se baja */
const duPortada = d => ['a', 'b', 's', 'v', 't'].map(k => `<img class="du-po-${k}" src="menus/t/${d.m}_${k}.webp?v=${({ '01':4, '28':5, '11':12, '05':6, '06':2, '10':3, '07':2, '08':2 })[d.m] || 1}" alt="" loading="lazy" decoding="async">`).join('');

const du = { ind:'para', pag:0, abierto:null };
const duDiseno = id => DU_DISENOS.find(d => d.id === id) || DU_YA.find(d => d.id === id) || (c => c ? { id, name:c.n } : null)(/^cr_/.test(id || '') && czDis(id));      /* también los que hizo él en el creador */
const duCalma = () => { try{ return prefersLessMotion(); }catch(e){ return false; } };

/* SOLO estas llevan el diseño de Duet (26 dic 2026, lo pidió el usuario): las de la barra y lo que se abre desde ellas
   (horario = renglón de Perfil; portada = Stripe / Tienda digital sin Premium). Las demás siguen con el diseño viejo y SIN
   acceso en celular hasta que el usuario diga cómo van. */
const DU_WB = ['wajustes', 'datosmenu', 'pedweb', 'pedhoy'];      /* vendo-web-negocio.js */
const DU_VISTAS = ['inicio', 'mas', 'history', 'pedido', 'categorias', 'escaner', 'seccion', 'diseno', ...DU_WB, 'stripefin', 'menu', 'portada', 'products', 'stats', 'account', 'datos', 'privacidad', 'idioma', 'impresora', 'alertas', 'clave', 'negocio', 'cliente', 'usuarios', 'usuario', 'facturacion', 'plan', 'pago', 'dominios', 'dominio', 'cobros', 'avisos', 'horario', 'sale', 'customers', 'promos', 'activa'];

/* ---------- Pantalla de Inicio ---------- */
/* Lo guardado es de cada cuenta (clave mesa_…: se sube a su nube y se borra al salir): { s:[secciones], d:[diseños] } */
const DU_GUARDA = 'mesa_du_guardado';
function duGuardado(){ try{ const g = JSON.parse(localStorage.getItem(DU_GUARDA) || '{}'); return { s:Array.isArray(g.s) ? g.s : [], d:Array.isArray(g.d) ? g.d : [] }; }catch(e){ return { s:[], d:[] }; } }
function duGuarda(k, id){
  const g = duGuardado(), i = g[k].indexOf(id), si = i < 0;
  if(si) g[k].push(id); else g[k].splice(i, 1);
  try{ localStorage.setItem(DU_GUARDA, JSON.stringify(g)); }catch(e){}
  document.querySelectorAll(`.du-cora[data-id="${id}"]`).forEach(b => b.setAttribute('aria-pressed', si));
  if(currentView === 'inicio') render();
  return si;
}
/* Una pantalla de menú (vacía por ahora) con su nombre y su corazón */
function duPant(d, g){
  return `<article class="du-pant"><button type="button" class="du-foto" onclick="duAbrir('${d.id}', this)" aria-label="${escapeHtml(d.name)}">${duPortada(d)}</button>
    <button type="button" class="du-cora" data-id="${d.id}" aria-pressed="${g.d.includes(d.id)}" aria-label="Guardar ${escapeHtml(d.name)}" onclick="duGuarda('d', '${d.id}')">${DU_IC.corazon}</button></article>`;
}
const duDe = t => DU_DISENOS.filter(d => d.tipo === t.id);
/* Arriba uno ancho como banner y abajo los demás en otras formas (lo pidió el usuario, para que no se vea todo de 2 en 2):
   g0 = dos altos (el cuarto sale en Ver todo) · g1 = uno alto y dos encimados · g2 = tres angostos */
function duSeccion(t, g){
  const l = duDe(t), n = l.length;      /* con 1 o 2 van acostados (a lo ancho) y no hay nada más que ver */
  return `<section class="du-card"><header><h2>${t.n}</h2><button type="button" class="du-pts" onclick="duPuntos(event, '${t.id}')" aria-label="Opciones de ${t.n}">${DU_IC.puntos}</button></header>
    <div class="du-geo ${n === 1 ? 'gu' : n === 2 ? 'gd' : 'g' + (n < 4 ? 0 : 2)}">${l.slice(0, 4).map(d => duPant(d, g)).join('')}</div>
    ${n > 2 ? `<button type="button" class="du-todo" onclick="duVer('${t.id}')"><span>Ver todo</span><i>${DU_IC.ir}</i></button>` : ''}</section>`;
}
/* Como el video de Shop que mandó el usuario: una sección a la vez, completa; la siguiente solo se asoma detrás de la barra y la que
   se va hacia arriba se desvanece debajo del encabezado. Es el deslizamiento PROPIO del celular (scroll-snap en vendo-duet.css), no uno
   hecho con JavaScript: con ahorro de batería el iPhone deja lo de JavaScript a 30 cuadros y el suyo no. No lo regreses a touchmove. */
/* Las dos últimas secciones son UNA sola parada (1 ene, lo pidió: la última quedaba sola arriba, con todo blanco abajo) */
const duJuntas = l => l.length < 3 ? l : [...l.slice(0, -2), l.slice(-2).join('')];
const duPaginas = l => `<div class="du-riel">${l.map(x => `<div class="du-pag">${x}</div>`).join('')}</div>`;
/* Favoritos (antes se llamaba Guardado): cuadro con su corazón y abajo la sección y el nombre. También los de Mis diseños */
const duCora = (id, n) => `<button type="button" class="du-cora" data-id="${id}" aria-pressed="${duGuardado().d.includes(id)}" aria-label="Favorito: ${escapeHtml(n)}" onclick="duGuarda('d', '${id}')">${DU_IC.corazon}</button>`;
const duGuardaMio = d => `<article class="du-pant du-gd du-gm"><div><button type="button" class="du-foto" onclick="czAbrir('${d.id}')" aria-label="Editar ${escapeHtml(d.n)}"><span class="cz-ta" data-cz="${d.id}"></span></button>${duCora(d.id, d.n)}</div><span>Mis diseños</span><b>${escapeHtml(d.n)}</b></article>`;
const duGuardaDis = d => `<article class="du-pant du-gd"><div><button type="button" class="du-foto" onclick="duAbrir('${d.id}', this)" aria-label="${escapeHtml(d.name)}">${duPortada(d)}</button><button type="button" class="du-cora" data-id="${d.id}" aria-pressed="true" aria-label="Quitar ${escapeHtml(d.name)} de Favoritos" onclick="duGuarda('d', '${d.id}')">${DU_IC.corazon}</button></div>
  <span>${escapeHtml((DU_TIPOS.find(t => t.id === d.tipo) || {}).n || '')}</span><b>${escapeHtml(d.name)}</b></article>`;
function duGuardadoHTML(g){
  const s = DU_TIPOS.filter(t => g.s.includes(t.id)), d = DU_DISENOS.filter(x => g.d.includes(x.id)), mio = can('gestionarProductos') ? czTodos().filter(x => g.d.includes(x.id)) : [];
  if(!s.length && !d.length && !mio.length) return `<div class="du-nada">
    <h2>Aún no tienes favoritos</h2><p>Toca el corazón de cualquier diseño y aquí lo encuentras</p><button type="button" onclick="duIndice('para')">Ver diseños</button></div>`;
  return duPaginas((d.length || mio.length ? [`<div class="du-libre"><div class="du-dos du-suelto">${d.map(duGuardaDis).join('')}${mio.map(duGuardaMio).join('')}</div></div>`] : []).concat(s.map(t => duSeccion(t, g))));
}
function renderInicio(){
  const g = duGuardado(), ind = (k, n) => `<button type="button" aria-pressed="${du.ind === k}" onclick="duIndice('${k}')">${n}</button>`;
  return `<section class="du">
    <header class="du-arriba">
      <h1 class="du-top">Diseños</h1>
      <nav class="du-ind" aria-label="Índice">${ind('para', 'Para ti')}${ind('guardado', 'Favoritos')}</nav>
    </header>
    <div class="du-lista">${du.ind === 'para' ? duPaginas(duJuntas([...czInicio(), ...DU_TIPOS.map(t => duSeccion(t, g))])) : duGuardadoHTML(g)}</div>
  </section>`;
}
EXTRA_VIEWS.inicio = renderInicio;
/* Arriba de la Tienda digital, que es la pantalla principal: perfil | buscar | campana (va en el encabezado de siempre, duBarra) */
const duMiFoto = () => { const me = multiUser() ? activeUser() : null, f = me ? userPhoto(me) : (currentUser() || {}).photo; return f ? `<img src="${escapeHtml(f)}" alt="">` : DU_IC.persona; };
const duArribaTi = () => `<div class="du-tt"><button type="button" class="du-yo" onclick="duCuenta()" aria-label="Tu cuenta">${duMiFoto()}</button><button type="button" class="du-buscar" onclick="duBuscar()">${DU_IC.lupa}<span>Buscar</span></button><button type="button" class="du-camp" id="duCamp" onclick="duCampana(event)" aria-label="Notificaciones">${DU_IC.campana}${window.vpNotifHay && vpNotifHay() ? '<i></i>' : ''}</button></div>`;
function duIndice(k){
  if(k === du.ind) return duPagina(0);
  /* Para ti está a la izquierda y Favoritos a la derecha: la lista de antes se va hacia un lado y la nueva entra por el otro */
  const l = document.querySelector('.du-lista'), Y = l.scrollTop, v = duCalma() ? null : l.cloneNode(true), d = k === 'para' ? -1 : 1;
  du.ind = k; du.pag = 0; du.mueve = false; render(); duPagina(0, true); document.querySelector('.du')._pinta(); if(!v) return;
  const n = document.querySelector('.du-lista'), caja = n.parentNode, op = { duration:420, easing:'cubic-bezier(.32,.72,0,1)' }; caja.querySelectorAll('.du-lista.va').forEach(x => x.remove());
  v.classList.add('va'); v.setAttribute('aria-hidden', 'true'); caja.appendChild(v); v.scrollTop = Y; caja.classList.add('cambia');
  n.animate([{ transform:`translateX(${d * 100}%)`, opacity:.4 }, { transform:'none', opacity:1 }], op); const a = v.animate([{ transform:'none', opacity:1 }, { transform:`translateX(${-d * 100}%)`, opacity:.4 }], Object.assign({ fill:'forwards' }, op));
  const fin = () => { v.remove(); if(!caja.querySelector('.du-lista.va')) caja.classList.remove('cambia'); }; a.onfinish = fin; setTimeout(fin, 600);
}
const duPags = l => [...l.querySelectorAll('.du-pag')], duTope = (l, p) => p.offsetTop - parseFloat(getComputedStyle(l).scrollPaddingTop);
function duPagina(n, yaMismo){
  du.va = null;
  const l = document.querySelector('.du-lista'), p = duPags(l); if(!p.length) return;
  du.pag = du.fija = Math.max(0, Math.min(n, p.length - 1));
  du.meta = yaMismo ? null : du.pag;
  const ya = yaMismo || duCalma();
  l.scrollTo({ top:duTope(l, p[du.pag]), behavior:ya ? 'instant' : 'smooth' }); if(!ya && l._espera) l._espera(300);
}
const DU_IOS = /iP(hone|od|ad)/.test(navigator.userAgent); if(DU_IOS) document.documentElement.classList.add('du-ios');
/* Android: con impulso lo lleva TODO el celular con su imán (scroll-snap), sin cortarle el vuelo ni apagarle el deslizamiento (eso lo hacía tardar en agarrar y trabarse).
   El código solo la lleva cuando se suelta SIN impulso. No cambies scroll-snap ni overflow con el dedo puesto: Chrome la acomoda en ese momento y brinca */
/* La sección que se va sube haciéndose chiquita (30 dic, lo pidió): lo hace SOLO el navegador con el deslizamiento (animation-timeline, .du-pag en el CSS), sin escribir nada desde aquí. Donde no existe, solo se desvanece */
const DU_SOLO = !!(window.CSS && CSS.supports && CSS.supports('animation-timeline: view()') && CSS.supports('animation-range: exit-crossing 0% exit-crossing 100%'));
/* Lo único con JavaScript: cuál va, el desvanecido de la que se va (solo opacity) y que CUALQUIER jaloncito (14px) pase a la de al lado, una a la vez */
function duDesliza(caja){
  if(caja._du) return; caja._du = true;
  const l = caja.querySelector('.du-lista'); let pide = 0, g = null, med = null;
  /* Las medidas se guardan: tomarlas en cada cuadro trababa los Android */
  const mide = () => { const p = duPags(l); if(!med || med.p.length !== p.length || med.p[0] !== p[0]) med = { p, t:p.map(x => duTope(l, x)), h:p.map(x => x.offsetHeight + 16), a:l.clientHeight }; return med; };
  const pinta = () => {
    pide = 0; const { p, t:T, h:H, a } = mide(), y = l.scrollTop; let n = 0;
    p.forEach((x, i) => { const t = T[i], h = H[i]; if(!i || t - y <= y - T[i - 1]) n = i;      /* la de arriba más cercana: no todas miden igual */
      if(DU_SOLO) return; const o = Math.max(0, Math.min(1, (t + h - y) / Math.min(h, a * .7))).toFixed(2); if(x.style.opacity !== String(+o)) x.style.opacity = +o; });
    du.pag = n;
  };
  caja._pinta = pinta;
  /* du.va = { y, baja, a }: dónde se soltó, hacia dónde y a cuál va. Solo se corrige si al detenerse quedó AL REVÉS de como se jaló;
     si avanzó hacia ese lado NO se toca (corregir de más era lo que "de la nada" regresaba o mandaba a otra sección). */
  let quieto = 0; du.mueve = false; du.meta = du.va = null;
  const espera = ms => { clearTimeout(quieto); quieto = setTimeout(para, ms); };
  /* iPhone: SIN imán (scroll-snap) nunca (html.du-ios). Safari lo peleaba con lo de aquí: al subir y luego bajar, o al detenerla a media animación, a veces ganaba él y la regresaba.
     Ahora manda un solo dueño: al soltar se decide a cuál va (du.va.a), se le lleva con el deslizamiento animado del celular y, si algo la desvía, se le vuelve a llevar a ESA */
  /* rumbo: hacia dónde fue el último jalón. Al detenerla cuenta ESE, no lo que se mueva la lista al acomodarse sola */
  let veces = 0, lejos = 0, rumbo = { d:0, t:0 };
  l._espera = ms => espera(ms);
  /* Con mucho vuelo la lista se PASA de la sección a la que iba. Si el dedo la DETIENE nunca se regresa: va a la que sigue hacia donde iba. Si se soltó (solto) y se pasó poco (un tercio), sí se queda en la suya: una a la vez.
     Regresarla a la de antes era el "se detiene pero luego sube" */
  const delante = (y, baja, a, solto) => {
    const p = duPags(l), t = p.map(x => duTope(l, x)), poco = p.map(x => solto ? Math.max(Math.min(l.clientHeight, x.offsetHeight) * .35, Math.min(130, x.offsetHeight * .55)) : Math.min(l.clientHeight, x.offsetHeight) * .04), n = t.length - 1; let k = baja ? t.findIndex((x, i) => x > y - poco[i]) : n - [...t].reverse().findIndex((x, i) => x < y + poco[n - i]);      /* un tercio de CADA sección: las de un diseño miden menos */ if(k < 0 || k > n) k = baja ? n : 0;
    return a == null ? k : baja ? Math.max(a, k) : Math.min(a, k);
  };
  const para = () => {
    if(!l.isConnected || g) return; if(du.va) du.va.a = delante(l.scrollTop, du.va.baja, du.va.a, true);
    if(veces < 9){      /* 5 de camino y otras para que nunca quede a medias */
      const p = duPags(l), v = du.va, x = v ? p[v.a] : p.reduce((m, q) => Math.abs(duTope(l, q) - l.scrollTop) < Math.abs(duTope(l, m) - l.scrollTop) ? q : m, p[0]);
      if(x && !x.querySelector('.du-libre') && Math.abs(l.scrollTop - duTope(l, x)) > 3 && !(x === p[p.length - 1] && l.scrollTop >= l.scrollHeight - l.clientHeight - 2)){ veces++; duPagina(p.indexOf(x)); du.va = v; return; }
    }
    du.mueve = false; du.meta = null; pinta();
    const v = du.va; du.va = null;
    if(v && (v.baja ? l.scrollTop < v.y - 4 : l.scrollTop > v.y + 4)) return duPagina(v.a);
    du.fija = du.pag;
    if(du.debe){ du.debe = false; render(); }        /* lo que se quiso redibujar mientras se movía */
  };
  let alto = l.clientHeight, ay = l.scrollTop, va = 0, ult = 0;      /* va: hacia dónde se viene moviendo (1 baja, -1 sube) */
  l.addEventListener('scroll', () => { if(l.clientHeight !== alto && !g && !du.mueve) return; const y = l.scrollTop; if(y !== ay) va = y > ay ? 1 : -1; ay = y; ult = Date.now(); du.mueve = true; if(DU_IOS && du.va && !g){ const x = duPags(l)[du.va.a], T = x ? duTope(l, x) : y, d = Math.abs(y - T); if(d <= 2 || (du.va.baja ? y > T : y < T)) du.va.ya = true;      /* llegó o ya la pasó */
    if(d <= 2) lejos = d; else if(du.va.ya && (du.va.pin = (du.va.pin || 0) + 1) < 60){ l.scrollTo({ top:T, behavior:'instant' }); lejos = 0; }      /* ahí se queda, con el vuelo que traiga: un jalón = UNA sección, sin pasarse y sin regresar */
    else if(lejos && d > lejos + 8 && veces < 5){ const v = du.va, k = delante(y, v.baja, v.a, true); v.a = k; veces++; lejos = 0; duPagina(k); du.va = v; } else lejos = d; } if(!pide) pide = requestAnimationFrame(pinta); espera(160); }, { passive:true });
  l.addEventListener('touchstart', e => { veces = 0; lejos = 0; med = null; g = e.touches.length > 1 ? null : { y:e.touches[0].clientY, u:e.touches[0].clientY, t:e.timeStamp, v:0, vivo:du.mueve && Date.now() - ult < 70, quieta:!du.mueve && du.meta == null, llego:du.va && du.va.ya ? du.va.a : null, n:du.pag, meta:du.meta, va:du.mueve ? (Date.now() - rumbo.t < 2500 ? rumbo.d : va) : 0 }; du.va = null; }, { passive:true });
  l.addEventListener('touchmove', e => { if(!g) return; const y = e.touches[0].clientY; g.lej = g.s ? g.s > 0 ? Math.max(g.lej, y) : Math.min(g.lej, y) : y; if(!g.s && Math.abs(y - g.y) > 10) g.s = y > g.y ? 1 : -1; else if(g.s && (g.lej - y) * g.s > 14){ g.y = g.lej; g.s = -g.s; g.lej = y; g.quieta = false; g.meta = null; g.giro = true; }      /* cambió de rumbo sin soltar: cuenta desde ahí */
    const dt = e.timeStamp - g.t; if(dt > 0){ g.v = (y - g.u) / dt; g.u = y; g.t = e.timeStamp; } }, { passive:true });
  l.addEventListener('touchcancel', () => { g = null; espera(160); }, { passive:true });
  /* El toque que solo la DETUVO no abre el diseño que quedó debajo */
  let freno = 0; l.addEventListener('touchstart', () => { freno = 0; }, { passive:true, capture:true }); l.addEventListener('click', e => { if(freno && Date.now() - freno < 500){ freno = 0; e.preventDefault(); e.stopPropagation(); } }, true);
  l.addEventListener('touchend', e => {
    const a = g; g = null; if(du.mueve) espera(160);
    if(!a) return;
    /* Si iba con vuelo, a veces Safari no manda los movimientos del dedo: entonces cuenta DÓNDE se levantó. Nunca lo que se movió la lista: al acomodarse sola parecía un jalón al revés y la subía */
    const p = duPags(l), fin = e.changedTouches[0] ? e.changedTouches[0].clientY : a.u, d = (Math.abs(a.u - a.y) < 14 ? fin : a.u) - a.y, baja = d < 0;
    /* Iba con vuelo y el dedo solo la DETUVO: sigue hacia donde iba. Si se deja sola, el celular la acomoda en la más cercana y se regresaba a la de arriba */
    if(Math.abs(d) < 14 && a.vivo) freno = Date.now();
    if(Math.abs(d) < 14 && a.llego != null && p[a.llego]){ duPagina(a.llego); du.va = { y:l.scrollTop, baja:a.va > 0, a:a.llego, ya:true }; return; }      /* ya había llegado: ahí se queda */
    if(Math.abs(d) < 14 && a.va && p.length && !p.some(x => x.querySelector('.du-libre'))){
      const y = l.scrollTop, t = p.map(x => duTope(l, x)), baja = a.va > 0, m = delante(y, baja, a.meta);
      duPagina(m); du.va = { y:baja ? Math.min(y, t[m]) : Math.max(y, t[m]), baja, a:m }; return;
    }
    if(Math.abs(d) < 14 || !p.length || p[a.n].querySelector('.du-libre')){ espera(DU_IOS ? 60 : 200); return; }      /* la movió tantito: regresa a su lugar */
    /* A cuál va: quieta = la de al lado; si ya iba a una, la que sigue de esa; si venía con vuelo, la primera que queda hacia donde se jaló */
    let solo = !DU_IOS && Math.abs(d) > 36 && e.timeStamp - a.t < 60 && Math.abs(a.v) > .08 && a.v < 0 === baja;      /* Android con impulso: la lleva el celular */
    let m = a.n + (baja ? 1 : -1);
    if(!a.quieta){
      const y = l.scrollTop, t = p.map(x => duTope(l, x)); m = baja ? t.findIndex(x => x > y + 2) : t.filter(x => x < y - 2).length - 1; if(m < 0) m = baja ? p.length - 1 : 0;
      if(a.meta != null && (baja ? a.meta >= m : a.meta <= m)){ const otra = a.meta + (baja ? 1 : -1); if(p[otra]){ m = otra; solo = false; } }      /* dos jalones seguidos = dos secciones */
    }
    m = Math.max(0, Math.min(p.length - 1, m)); rumbo = { d:baja ? 1 : -1, t:Date.now() };
    if(a.quieta && m === a.n) return;
    const y = l.scrollTop; lejos = 0; if(!solo) duPagina(m); else { du.meta = m; espera(300); }      /* Android con impulso: ya va solo; para() revisa que haya llegado */
    du.va = { y, baja, a:m };
  }, { passive:true });
  /* Si cambia el alto (la dirección de Safari se encoge), se queda en la misma sección */
  if(window.ResizeObserver) new ResizeObserver(() => { med = null;
    alto = l.clientHeight; if(!l.isConnected || g || du.mueve) return;
    if(Date.now() - ult < 600 && !DU_IOS){ pinta(); du.fija = du.pag; }      /* se acaba de mover: la de ahora, no la de antes */
    const x = duPags(l)[du.fija]; if(x && !x.querySelector('.du-libre')) duPagina(du.fija, true);
  }).observe(l);
  caja.querySelector('.du-arriba').addEventListener('touchmove', e => e.preventDefault(), { passive:false });
  du.fija = du.pag; if(du.pag) duPagina(du.pag, true);
  pinta();
}
/* Celular lento (Android con poca memoria) o iPhone con ahorro de batería (dibuja a 30 cuadros): sin vidrio, que es lo que más cuesta */
/* Con ahorro de batería cambia un poco el diseño (sin vidrio): el cambio NUNCA se hace con la sección a la vista (se veía temblar), se guarda para la próxima vez que se cambie de sección o se abra la app */
let duLentoSig = null;
const duLentoYa = () => { if(duLentoSig !== null){ document.documentElement.classList.toggle('du-lento', duLentoSig); duLentoSig = null; } };
function duLentoPon(si){ const h = document.documentElement; try{ localStorage.setItem('vp_lento', si ? '1' : '0'); }catch(_){} duLentoSig = h.classList.contains('du-lento') === si ? null : si; }
try{ if(/Android/.test(navigator.userAgent) || localStorage.getItem('vp_lento') === '1') document.documentElement.classList.add('du-lento'); }catch(_){}
function duMide(){
  const n = navigator, h = document.documentElement;
  if(/Android/.test(n.userAgent)) return;      /* Android va siempre sin vidrio (abajo) */
  let ant = 0; const t = [];
  const paso = a => { if(document.hidden) return; if(ant) t.push(a - ant); ant = a; if(t.length < 24) return void requestAnimationFrame(paso); t.sort((x, y) => x - y); duLentoPon(t[12] > 24); };
  requestAnimationFrame(paso);
}
setTimeout(duMide, 1800);
/* La letra del producto se baja desde antes: si cambia ya abierto, las letras brincan */
setTimeout(() => { if(vpCasa() === 'inicio' && !document.body.classList.contains('dm-mode')) document.fonts.load('500 16px Instrument').catch(() => {}); }, 1500);
let duMideT = 0;      /* también al cambiar de sección: el ahorro de batería se prende con la app abierta */
function duMideOtra(){ duLentoYa(); if(Date.now() - duMideT < 8000) return; duMideT = Date.now(); setTimeout(duMide, 700); }
document.addEventListener('visibilitychange', () => { if(document.hidden) duLentoYa(); else setTimeout(duMide, 600); });
/* iPhone: en Inicio la página mide más que la pantalla para que el color llegue detrás de la dirección (html.du-hondo); si se mueve, regresa */
/* Con el dedo puesto (o con el vuelo) Safari no hace caso y se quedaba movida, con "Buscar" debajo de la hora: se insiste al soltar y poco después */
let duDedo = false, duSubeT = [];
function duSube(){
  const c = document.documentElement.classList, v = window.visualViewport; if(duDedo || !c.contains('du-hondo') || !c.contains('du-ini')) return;
  if(window.pageYOffset > 0) window.scrollTo(0, 0); else if(v && v.scale === 1 && v.offsetTop > 1 && !/INPUT|TEXTAREA/.test((document.activeElement || {}).tagName)){ window.scrollTo(0, 1); window.scrollTo(0, 0); }
}
function duSubeYa(){ duSubeT.forEach(clearTimeout); duSube(); duSubeT = [120, 350, 800].map(t => setTimeout(duSube, t)); }
window.addEventListener('scroll', duSubeYa, { passive:true }); window.addEventListener('pageshow', duSubeYa); if(window.visualViewport) visualViewport.addEventListener('resize', duSubeYa);
document.addEventListener('touchstart', () => { duDedo = true; }, { passive:true, capture:true });
['touchend', 'touchcancel'].forEach(k => document.addEventListener(k, e => { duDedo = e.touches.length > 0; if(!duDedo) duSubeYa(); }, { passive:true, capture:true }));
document.addEventListener('visibilitychange', () => { if(!document.hidden){ duDedo = false; duSubeYa(); } });
/* Notificaciones: pantalla completa como la de Shop (captura del usuario, 26 dic 2026), sin botón; entra y sale como Cuenta */
function duCampana(){ du.deAvisos = currentView === 'account' ? 'account' : 'menu'; duEmpuja('du-entra', () => goTo('avisos')); }
function duAvisosHTML(){
  const l = vpNotifLista();
  return l.length ? `<section class="du-avs"><div class="du-filas">${l.map((a, i) => `<button type="button" class="du-b-fila" onclick="duSucPrin(); vpNotifLista()[${i}].ir()"><span><b>${escapeHtml(a.t)}</b><small>${escapeHtml(a.s)}</small></span>${icon('chevronRight')}</button>`).join('')}</div></section>`
    : `<section class="du-avs du-avs-cero"><h2>Aún no hay nada que ver</h2><p>Aquí recibirás avisos de tus pedidos y de los productos que se estén acabando.</p></section>`;
}
EXTRA_VIEWS.avisos = duAvisosHTML;
VP_TOPNAMES.avisos = 'Notificaciones';

/* Los 3 puntitos: SOLO guardar y compartir la sección (lo pidió así) */
function duPuntos(e, id){
  const t = DU_TIPOS.find(x => x.id === id), el = e.currentTarget, r = el.getBoundingClientRect(), m = document.createElement('div');
  m.className = 'du-menu';
  m.innerHTML = `<div role="menu" style="top:${Math.min(r.top - 4, innerHeight - 130)}px;right:${innerWidth - r.right}px">
    <button type="button" role="menuitem">${DU_IC.guardar}${duGuardado().s.includes(id) ? 'Quitar de favoritos' : 'Agregar a favoritos'}</button>
    <button type="button" role="menuitem">${icon('share')}Compartir sección</button></div>`;
  const [a, b] = m.querySelectorAll('button');
  a.onclick = () => toast(duGuarda('s', id) ? 'Agregada a Favoritos' : 'Quitada de Favoritos');
  b.onclick = () => duComparte(t);
  duMenuSale(m, r, el);
}
function duComparte(t){
  const url = 'https://vendoplusoficial.com/?seccion=' + t.id, texto = `Mira los menús de ${t.n} en EatShop`;
  if(navigator.share) return navigator.share({ title:t.n, text:texto, url }).catch(() => {});
  try{ navigator.clipboard.writeText(url).then(() => toast('Link copiado'), () => toast('No se pudo copiar el link')); }catch(e){ toast('No se pudo copiar el link'); }
}
/* Ver todo = SUBSECCIÓN blanca (vista `seccion`, lo pidió el usuario): entra de lado y la página se desliza normal, así en iPhone se ve por detrás de la dirección.
   Antes era un cuadro fijo con el color de la sección y Safari le ponía una franja blanca abajo. */
const duFsClase = () => document.body.classList.toggle('du-fs-on', !!du.busca);
function duVer(id){
  if(!DU_TIPOS.some(x => x.id === id)) return;
  du.sec = id; if(currentView === 'seccion'){ render(); return window.scrollTo(0, 0); } duEmpuja('du-entra', () => goTo('seccion'));
}
function duVerHTML(){ const t = DU_TIPOS.find(x => x.id === du.sec), g = duGuardado(); if(!t){ setTimeout(() => { if(currentView === 'seccion') goTo('inicio'); }, 0); return ''; } VP_TOPNAMES.seccion = t.n; return `<section class="du-ver"><div class="du-geo gv">${duDe(t).map(d => duPant(d, g)).join('')}</div></section>`; }
VP_TOPNAMES.seccion = 'Diseños'; EXTRA_VIEWS.seccion = duVerHTML;

/* ---------- Las 3 rayitas: menú a pantalla completa como el de Shopify, en BLANCO (captura del usuario, 26 dic 2026) ----------
   SOLO lo que no está en la barra de abajo ni en otro lado (lo pidió el usuario); la barra con Sucursales se queda a la vista, sin X ni flechitas que despliegan. */
const duL = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
/* Dibujados para EatShop (los de antes se parecían mucho a los de Shopify) */
const DU_MIC = {
  pedidos:duL('<path d="M6 8.200h12l1 10.100a2 2 0 0 1-2 2.200H7a2 2 0 0 1-2-2.200zM8.800 11V7a3.200 3.200 0 0 1 6.400 0v4"/>'),
  productos:duL('<path d="M5.500 3.500v5a2.500 2.500 0 0 0 5 0v-5M8 3.500v17M17.700 20.500v-6.800h-3V8.300c0-2.800 1.300-4.800 3-4.800z"/>'),
  historial:duL('<path d="M6 3.500h12v17l-2.400-1.700-1.800 1.700-1.800-1.700-1.800 1.700-1.800-1.700L6 20.500zM9.300 8.200h5.400M9.300 12.200h5.400"/>'),
  clientes:duL('<circle cx="9" cy="8" r="3.300"/><path d="M3.200 19.500c0-3.300 2.500-5.400 5.800-5.400s5.800 2.100 5.800 5.400M15.700 5a3.300 3.300 0 0 1 0 6M17.500 14.500c2 .7 3.300 2.500 3.300 5"/>'),
  descuentos:duL('<path d="M12.800 3.500H19A1.500 1.500 0 0 1 20.500 5v6.200a2 2 0 0 1-.6 1.400L12.700 19.900a2 2 0 0 1-2.800 0l-5.800-5.800a2 2 0 0 1 0-2.800l7.300-7.200a2 2 0 0 1 1.400-.6z"/><circle cx="16.200" cy="7.800" r="1.100"/>'),
  finanzas:duL('<path d="M17 8V6.300A1.800 1.800 0 0 0 15.200 4.500H6.300A2.300 2.300 0 0 0 4 6.800v10.400a2.300 2.300 0 0 0 2.300 2.300h11.400a2.300 2.300 0 0 0 2.300-2.300v-6.900A2.300 2.300 0 0 0 17.700 8H6.300A2 2 0 0 1 4 6.500M20 12h-3.500a1.900 1.900 0 0 0 0 3.800H20"/>'),
  informes:duL('<path d="M4 4v13.500A2.500 2.500 0 0 0 6.500 20H20.500M8 15l3.600-4.200 3.100 2.500 5-6.300"/>'),
  usuarios:duL('<rect x="5" y="3.500" width="14" height="17" rx="3"/><circle cx="12" cy="10.500" r="2.300"/><path d="M8.300 17c.5-1.700 1.900-2.600 3.700-2.600s3.200.9 3.700 2.600M10.500 6.200h3"/>'),
  facturacion:duL('<rect x="3" y="5.500" width="18" height="13" rx="3"/><path d="M3 10h18M7 14.700h3.500"/>'),
  dominios:duL('<circle cx="12" cy="12" r="8.700"/><path d="M3.300 12h17.400M12 3.300c2.500 2.500 3.700 5.400 3.700 8.700s-1.200 6.200-3.700 8.700c-2.500-2.500-3.700-5.400-3.700-8.700S9.500 5.800 12 3.300z"/>'),
  negocio:duL('<path d="M4.500 11.500v6.700a2.300 2.300 0 0 0 2.300 2.300h10.400a2.300 2.300 0 0 0 2.300-2.300v-6.700M3 8.300 4.700 3.500h14.600L21 8.300a2.250 2.250 0 0 1-4.500 0 2.250 2.250 0 0 1-4.500 0 2.250 2.250 0 0 1-4.500 0 2.250 2.250 0 0 1-4.500 0zM9.700 20.500v-5h4.600v5"/>')
};
function duPedidoNuevo(){ if(duSoloRapida()) cart = []; if(!cart.length){ customItems = {}; checkout = newCheckout(); } du.dePed = currentView; duEmpuja('du-entra', () => goTo('sale')); }
function renderMas(){
  const dueno = isOwner(), fila = (k, n, ir) => `<li data-k="${k}"><button type="button" class="du-mz-ir" onclick="${ir}">${DU_MIC[k]}<b>${n}</b></button></li>`;
  /* Escanear y Crear pedido solo salen mientras no tengan otra entrada: con productos está en sus 3 puntitos y con la tienda activa está el + */
  return `<section class="du-mz"><ul>
    ${mdCfg().active ? '' : fila('pedidos', 'Crear pedido', 'duPedidoNuevo()')}
    ${can('gestionarProductos') && typeof vpIaAbrir === 'function' && !DB.getProducts().length ? fila('productos', 'Escanear con IA', 'vpIaAbrir()') : ''}
    ${fila('historial', 'Historial de pedidos', 'duHistorial()')}
    ${fila('clientes', 'Clientes', 'duClientes()')}
    ${dueno ? fila('descuentos', 'Descuentos', "duSub('promos')") + fila('finanzas', 'Finanzas', "duEmpuja('du-entra', stAbrir)") : ''}
    ${fila('informes', 'Informes y estadísticas', "duSub('stats')")}
    ${dueno ? fila('negocio', 'Información de negocio', 'openBusinessForm()') + fila('usuarios', 'Personal', "duSub('usuarios')") + fila('facturacion', 'Facturación', "duSub('facturacion')") + fila('dominios', 'Dominios', "duSub('dominios')") : multiUser() ? fila('usuarios', 'Personal', "duSub('usuarios')") : ''}</ul></section>`;
}
/* Entrada de TODAS las secciones, IGUAL a la del video que mandó el usuario (30 dic, medida cuadro por cuadro): la sección sube COMPLETA y pareja desde 26px mientras aparece, medio segundo,
   arranca rápido y termina suave. Lo de arriba y la barra no se mueven. También las vacías y la lista de Productos van en UNA pieza (2 ene): con los textos o los renglones cada uno por su lado se veía que temblaba.
   Mientras sube no se vuelve a dibujar sola (llegó algo de la nube): espera a que termine (du.entra).
   (La de pieza por pieza que hubo antes se veía mal y la quitó.) Lo que lleva algo `fixed` adentro se abre en sus partes: si se mueve junto, en iPhone se despega. Lo que entra DE LADO (duEmpuja) y el Atrás del celular no la llevan. */
function duEntraSec(){
  const v = document.getElementById('view'); if(!v || duCalma()) return; const L = [], fijas = [...v.querySelectorAll('*')].filter(e => getComputedStyle(e).position === 'fixed');
  const junta = e => { if(!fijas.some(f => f !== e && e.contains(f))) return L.push(e); [...e.children].forEach(junta); };
  const lista = v.querySelector('.du-lista'); if(lista) L.push(lista); else [...v.children].forEach(junta); du.entra = performance.now() + 460;
  L.forEach(e => e.animate([{ opacity:0, transform:'translateY(26px)' }, { opacity:1, transform:'none' }], { duration:440, easing:'cubic-bezier(.2,.85,.3,1)', fill:'backwards' }));
}
EXTRA_VIEWS.mas = renderMas;
if(matchMedia('(max-width:699px)').matches) VP_TOPNAMES.promos = 'Descuentos';

/* ---------- Cuenta: como la de Shop (video del usuario, 26 dic 2026) ----------
   Entra completa desde la derecha encima de donde estabas (que se recorre un poco y se oscurece) y al regresar se va a la derecha; la barra de abajo
   no se mueve. Lo hace el navegador con View Transitions (sin capas propias: no da el brinquito del zoom). Sin soporte o con "menos movimiento", de golpe. */
/* iPhone: la foto que toma View Transitions no trae lo de detrás de la dirección y esa parte aparecía hasta el final.
   Aquí se mueven dos copias normales de la página (la de antes y la nueva), que sí se pintan hasta abajo. */
/* Un <iframe> copiado vuelve a CARGAR el menú: en iPhone se veía empezar, quitarse y volver a salir. En la copia va una foto quieta de lo que se está viendo
   (el mismo HTML y estilos, sin código); si algo falla, su cuadro queda en blanco */
function duSinMarco(v){
  const c = v.cloneNode(true), f = v.querySelector('.du-di-v > iframe'); c.querySelectorAll('.cz-ta').forEach(x => czTarjeta(x)); c.querySelectorAll('.cz-v > iframe').forEach(x => x.remove()); if(!f) return c;
  const h = document.createElement('div'); h.className = 'du-di-ft'; c.querySelector('.du-di-v > iframe').replaceWith(h); try{ duFotoMenu(f, h); }catch(e){ console.warn(e); } return c;
}
function duFotoMenu(f, h){
  const d = f.contentDocument, w = f.contentWindow; if(!w.MENU || !w.MENU.listo || !f.parentNode.classList.contains('ya')) return; const W = f.clientWidth / 100, A = f.clientHeight / 100, app = d.getElementById('app');
  const css = [...d.styleSheets].flatMap(h => [...h.cssRules]).filter(x => x.type !== 5).map(x => x.cssText).join('\n').replace(/(^|[\s,{}>])(?::root|html)(?=[\s,{.:>])/gm, '$1.zH').replace(/(^|[\s,{}>])body(?=[\s,{.:>])/gm, '$1.zB').replace(/(-?[\d.]+)[sld]?v([wh])\b/g, (x, n, l) => (n * (l === 'w' ? W : A)).toFixed(2) + 'px');
  const z = document.importNode(app, true), O = [app, ...app.querySelectorAll('*')], C = [z, ...z.querySelectorAll('*')], baja = [];
  O.forEach((o, i) => { if(o.scrollTop || o.scrollLeft) baja.push([C[i], o.scrollTop, o.scrollLeft]); if(o.tagName === 'IMG'){ C[i].src = o.src; C[i].decoding = 'sync'; } }); [...z.children].slice(0, -1).forEach(x => x.remove());
  const s = h.attachShadow({ mode:'open' }), e = document.createElement('style'), H = document.createElement('div'), B = document.createElement('div'); e.textContent = css; H.className = 'zH zya'; B.className = 'zB'; H.style.cssText = B.style.cssText = 'position:absolute;inset:0;width:auto;height:auto'; B.appendChild(z); H.appendChild(B); s.append(e, H); h._baja = () => baja.forEach(([x, t, l]) => { x.scrollTop = t; x.scrollLeft = l; });
}
/* Las letras del menú que se está viendo, para que su foto salga igual */
const duLetras = new Set();
function duLetrasPon(f){ try{ [...f.contentDocument.styleSheets].flatMap(h => [...h.cssRules]).filter(x => x.type === 5).forEach(x => { const g = k => x.style.getPropertyValue(k), u = (g('src').match(/l\/[\w.-]+\.woff2/) || [])[0], k = g('font-family') + g('font-weight') + g('font-style') + u; if(!u || duLetras.has(k)) return; duLetras.add(k);
  new FontFace(g('font-family').replace(/["']/g, ''), `url(menus/${u})`, { weight:g('font-weight') || 'normal', style:g('font-style') || 'normal', stretch:g('font-stretch') || 'normal' }).load().then(y => document.fonts.add(y), () => {}); }); }catch(e){} }
/* Las fotos de la copia van listas desde el primer cuadro (30 dic, «parpadea el de atrás»): con loading="lazy" o decoding="async" la copia las volvía a pedir y salían en blanco un instante.
   Las que no se ven se quedan sin pedir, y las tarjetas que se achican al deslizar se dejan escritas como iban */
function duLamFotos(v, v2){
  const a = [...v2.querySelectorAll('img')], alto = innerHeight + 200;
  [...v.querySelectorAll('img')].forEach((x, i) => { const r = x.getBoundingClientRect(), y = a[i]; if(!y) return; if(!r.width || r.bottom < -200 || r.top > alto) return; [x, y].forEach(q => { q.decoding = 'sync'; if(q.loading === 'lazy') q.loading = 'eager'; }); });
  const t = [...v2.querySelectorAll('.du-pag > .du-card')]; [...v.querySelectorAll('.du-pag > .du-card')].forEach((x, i) => { const c = getComputedStyle(x), q = t[i]; if(!q) return; const m = c.transform, o = c.opacity; q.style.animation = 'none'; q.style.transform = m; q.style.opacity = o; });
}
function duLamina(){
  const app = document.querySelector('.app'), l = document.createElement('div'), zo = x => parseFloat(getComputedStyle(x).zoom) || 1, Y = window.pageYOffset;
  const barra = app.querySelector(':scope > .topbar'), v = document.getElementById('view'), cs = getComputedStyle(v), v2 = duSinMarco(v), nav = document.getElementById('vpCelNav'), y = Y / zo(barra), yv = Y / zo(v);
  duLamFotos(v, v2); v2.style.setProperty('zoom', cs.zoom, 'important'); v2.style.setProperty('--z', cs.getPropertyValue('--z'));      /* cada sección con su tamaño */
  l.className = 'app du-lamina-h'; l.style.setProperty('height', innerHeight + 240 + 'px', 'important');
  if((c => c.display !== 'none' && c.visibility !== 'hidden')(getComputedStyle(barra))){
    const b2 = barra.cloneNode(true), de = [barra, ...barra.querySelectorAll('*')], a = [b2, ...b2.querySelectorAll('*')];
    /* lo que depende de la sección se deja escrito, porque al cambiar ya no aplica */
    de.forEach((x, i) => { const c = getComputedStyle(x); ['display', 'visibility', 'position', 'left', 'transform', 'font-size', 'font-weight', 'letter-spacing', 'background', 'border-radius', 'overflow'].forEach(k => a[i].style.setProperty(k, c.getPropertyValue(k), 'important')); });
    b2.style.setProperty('background', '#fff', 'important'); b2.style.setProperty('z-index', '3', 'important');      /* blanco liso, como el de verdad: sin esto lo deslizado se veía encimado con el título */
    b2.style.setProperty('position', 'relative', 'important'); b2.style.setProperty('top', y + 'px', 'important'); l.appendChild(b2);
  }
  ['padding-top', 'padding-right', 'padding-bottom', 'padding-left', 'margin-top', 'max-width'].forEach(k => v2.style.setProperty(k, cs.getPropertyValue(k), 'important'));
  const fija = l.firstElementChild && getComputedStyle(barra).position === 'fixed'; if(fija) l.firstElementChild.style.setProperty('position', 'absolute', 'important');      /* fija: el hueco ya lo deja #view */
  l.appendChild(v2); if(fija){ l.firstElementChild.style.setProperty('top', '0px', 'important'); v2.style.setProperty('margin-top', -yv + 'px', 'important'); } else l.firstElementChild.style.setProperty('margin-top', -y + 'px', 'important');
  /* hacia una pantalla SIN barra (un diseño): la barra se va con lo de atrás; antes desaparecía de golpe */
  if(document.documentElement.classList.contains('du-nb') && getComputedStyle(nav).visibility !== 'hidden' && nav.offsetWidth){ const n = nav.cloneNode(true), q = nav.getBoundingClientRect(), k = (a, b) => n.style.setProperty(a, b, 'important'); k('position', 'absolute'); k('top', q.top + 'px'); k('left', q.left + 'px'); k('width', q.width / zo(nav) + 'px'); k('right', 'auto'); k('bottom', 'auto'); k('margin', '0'); k('visibility', 'visible'); k('transform', 'none'); k('translate', 'none'); k('view-transition-name', 'none'); l.appendChild(n); }
  l.querySelectorAll('[style*="scale"]').forEach(x => { x.style.scale = ''; x.style.opacity = ''; });      /* el botón que se acaba de tocar, sin hundir */
  const de = [...v.querySelectorAll('*')], a = [...v2.querySelectorAll('*')], sc = de.map((x, i) => [a[i], x.scrollTop, x.scrollLeft]).filter(x => x[1] || x[2]);
  l._sube = () => { sc.forEach(x => { x[0].scrollTop = x[1]; x[0].scrollLeft = x[2]; }); l.querySelectorAll('.du-di-ft').forEach(h => h._baja && h._baja()); };
  return l;
}
function duEmpujaIos(clase, cambia){
  const h = document.documentElement, app = document.querySelector('.app'), caja = document.createElement('div'), entra = clase === 'du-entra', vert = h.classList.contains('du-vert'), k = h.classList.contains('du-rev') ? -1 : 1, nb = du.sinBarra || ['diseno', 'creador'].includes(currentView), op = { duration:500, easing:'cubic-bezier(.32,.72,0,1)', fill:'both' };
  let antes, nueva;
  h.classList.toggle('du-nb', !!nb); try{ antes = duLamina(); cambia(); nueva = duLamina(); }catch(e){ console.warn(e); h.classList.remove('du-nb'); h.classList.remove('du-rev'); if(!antes) cambia(); return; }
  h.classList.add('du-vt', clase); caja.className = 'du-lamina'; caja.setAttribute('aria-hidden', 'true');
  caja.style.top = window.pageYOffset + 'px';      /* al regresar a media lista: la copia va donde se está viendo, no hasta arriba de la página (salía partida) */
  caja.append(...(entra ? [antes, nueva] : [nueva, antes])); app.insertBefore(caja, document.getElementById('vpCelNav')); antes._sube(); nueva._sube();
  const fuera = { transform:vert ? `translateY(${innerHeight + 160}px)` : `translateX(${k * 100}%)` }, lado = vert ? { transform:'none', opacity:1 } : { transform:`translateX(${k * -30}%)`, opacity:.86 }, bien = { transform:'none', opacity:1 };
  (entra ? antes : nueva).animate(entra ? [bien, lado] : [lado, bien], op);
  const a = (entra ? nueva : antes).animate(entra ? [fuera, { transform:'none' }] : [{ transform:'none' }, fuera], op);
  /* Al regresar de una pantalla larga ya bajada, la página nueva es más corta y Safari puede dejarla (o seguir llevándola) abajo un momento: la copia sigue a la página y la página regresa a donde iba. Si se vuelve a tocar, ya no se mete */
  const meta = window.pageYOffset; let ya = false, toco = false; const alTocar = () => { toco = true; }, cuida = () => { const y = window.pageYOffset; caja.style.top = y + 'px'; if(!toco && Math.abs(y - meta) > 1) window.scrollTo(0, meta); };
  window.addEventListener('scroll', cuida, { passive:true }); document.addEventListener('touchstart', alTocar, { passive:true, capture:true });
  const fin = () => { if(ya) return; cuida(); ya = true; caja.remove(); h.classList.remove('du-vt', clase, 'du-nb', 'du-vert', 'du-rev'); setTimeout(() => { if(!toco && Math.abs(window.pageYOffset - meta) > 1) window.scrollTo(0, meta); window.removeEventListener('scroll', cuida); document.removeEventListener('touchstart', alTocar, true); }, 250); };
  a.onfinish = fin; setTimeout(fin, 900);
}
/* Si la página venía deslizándose con vuelo al cambiar de pantalla, ese vuelo SEGUÍA en la nueva y la bajaba sola (lo reportó el usuario).
   Se corta (sin poder deslizarse dos cuadros) y se cuida un momento que se quede donde la dejó el código; en cuanto se vuelve a tocar, ya no se mete */
let duFrenaQuita = null, duMovio = 0; window.addEventListener('scroll', () => { duMovio = Date.now(); }, { passive:true });
function duFrena(){
  if(vpCasa() !== 'inicio' || (Date.now() - duMovio > 250 && !duFrenaQuita)) return; if(duFrenaQuita) duFrenaQuita();      /* quieta: no hay nada que frenar, y sostenerla la hacía temblar */
  const h = document.documentElement; let meta = null; h.style.setProperty('overflow-y', 'hidden', 'important');
  const suelta = () => h.style.removeProperty('overflow-y'), cuida = () => { if(meta !== null && Math.abs(window.pageYOffset - meta) > 1) window.scrollTo(0, meta); };
  const quita = duFrenaQuita = () => { if(duFrenaQuita !== quita) return; duFrenaQuita = null; clearTimeout(t); suelta(); window.removeEventListener('scroll', cuida); ['touchstart', 'wheel', 'keydown', 'focusin'].forEach(k => window.removeEventListener(k, quita, true)); };
  const t = setTimeout(quita, 900);
  Promise.resolve().then(() => { meta = window.pageYOffset; });      /* después de que el código la regresó a donde iba (Categorías, un pedido, un cliente) */
  requestAnimationFrame(() => requestAnimationFrame(() => { if(duFrenaQuita === quita) suelta(); }));
  window.addEventListener('scroll', cuida, { passive:true }); ['touchstart', 'wheel', 'keydown', 'focusin'].forEach(k => window.addEventListener(k, quita, { capture:true, passive:true }));
}
/* Tocar en la barra la sección donde ya se está: NO se dibuja otra vez (parpadeaban las imágenes); solo regresa arriba */
document.getElementById('vpCelNav').addEventListener('click', e => {
  const b = e.target.closest('.vp-cn[data-view]'); if(!b || b.dataset.view !== currentView || vpCasa() !== 'inicio' || duPf || document.querySelector('#modal-layer .modal-sheet')) return;
  e.preventDefault(); e.stopPropagation(); vpPopsClose(); if(currentView === 'inicio') duPagina(0); else window.scrollTo({ top:0, behavior:duCalma() ? 'instant' : 'smooth' });
}, true);
{ const antes = goTo; window.goTo = goTo = function(a){ const v = currentView; if(a !== 'stripefin' && a !== 'cobros') du.deFin = null; if(a === 'inicio' && v !== 'inicio' && !du.lado){ du.pag = 0; du.ind = 'para'; }      /* Diseños por la barra: SIEMPRE empieza en Para ti, en la primera sección (Sencillos) */
  const r = antes.apply(this, arguments); if(currentView !== v){ if(!du.lado && du.ys) delete du.ys[currentView]; duFrena(); } return r; }; }      /* por la barra siempre empieza arriba */
try{ if(vpCasa() === 'inicio' && !/^#menu/.test(location.hash)) history.scrollRestoration = 'manual'; }catch(e){}      /* si no, con el Atrás del celular el navegador la mandaba hasta arriba */
/* Al regresar, la pantalla queda en la posición en la que se dejó (lo pidió el usuario): du.ys. du.prof = qué tan adentro va cada una, para el Atrás del celular */
function duEmpuja(clase, cambio, sinLado){      /* sinLado: la pantalla trae su propia entrada · du.vert = true: sube desde abajo y se va hacia abajo (Crear diseño) · du.rev = true: al revés, entra desde la IZQUIERDA y se va por ahí (Perfil, al revés que Notificaciones) */
  const vert = du.vert, rev = du.rev; du.vert = du.rev = false; const h = document.documentElement, cambia = () => {
    const de = currentView, y = window.pageYOffset; du.ys = du.ys || {}; du.prof = du.prof || {}; du.sale = clase === 'du-sale'; du.lado = true; try{ cambio(); }finally{ du.sale = du.lado = false; } if(currentView === de) return;
    if(clase === 'du-entra'){
      du.ys[de] = y; const n = du.prof[currentView] = de === vpInicia() ? 1 : (du.prof[de] || 1) + 1, st = history.state || {};
      /* si antes se fue más adentro y se salió por la barra, la entrada que quedó era más honda y el Atrás del celular no hacía nada: se empareja */
      if(n > 1 && !window.VendoNative && !st.stf && !st.stp && (st.vpSec || 0) !== n) try{ if(st.vpSec > n) history.replaceState({ vpSec:n - 1 }, ''); history.pushState({ vpSec:n }, ''); }catch(e){}
    }else{ window.scrollTo(0, du.ys[currentView] || 0); delete du.ys[currentView]; }      /* solo sirve para ESE regreso */
  };
  if(window.event && window.event.type === 'popstate') return cambia();      /* Atrás del celular: sin animación, Safari ya pone la suya */
  if(sinLado || duCalma() || h.classList.contains('du-vt') || !h.classList.contains('du-app')) return cambia();
  h.classList.toggle('du-rev', !!rev); if(h.classList.contains('du-hondo')){ h.classList.toggle('du-vert', !!vert); return duEmpujaIos(clase, cambia); }
  if(!document.startViewTransition){ h.classList.remove('du-rev'); return cambia(); } h.classList.toggle('du-vert', !!vert);
  h.classList.add('du-vt', clase); h.classList.toggle('du-nb', !!(du.sinBarra || ['diseno', 'creador'].includes(currentView)));
  const fin = () => h.classList.remove('du-vt', clase, 'du-nb', 'du-vert', 'du-rev');
  try{ const t = document.startViewTransition(cambia); t.ready.catch(() => {}); t.finished.then(fin, fin); }catch(e){ fin(); cambia(); }
}
function duCuenta(){ du.volver = currentView === 'mas' ? 'mas' : 'menu'; du.rev = true; duEmpuja('du-entra', () => goTo('account')); }
{ const antes = window.vpRegresar;
  window.vpRegresar = function(){
    /* El "<" y el Atrás del celular regresan UN paso: a la pantalla de donde se entró */
    if(currentView === 'creador' && vpCasa() === 'inicio') return czAtras();
    if(!['account', 'avisos', 'sale', 'history', 'pedido', 'categorias', 'escaner', 'seccion', 'diseno', ...DU_WB, ...DU_DE_MAS, ...DU_SUBS].includes(currentView) || vpCasa() !== 'inicio') return antes.apply(this, arguments);
    if(currentView === 'escaner') return vpIaRegresa(); if(DU_WB.includes(currentView)) return wbRegresa();
    if(DU_DE_MAS.includes(currentView)) return duEmpuja('du-sale', () => goTo(currentView === 'stripefin' && du.deFin || 'mas'));
    if(currentView === 'seccion') return duEmpuja('du-sale', () => goTo('inicio')); if(currentView === 'diseno') return duEmpuja('du-sale', () => goTo(du.disDe || 'inicio'));
    if(currentView === 'categorias'){ duSelFin(true); return duEmpuja('du-sale', () => { goTo(du.deCat || 'products'); if(du.catY) window.scrollTo(0, du.catY); }); }
    if(currentView === 'pedido') return duEmpuja('du-sale', duVentaSale);
    if(currentView === 'history') return duEmpuja('du-sale', () => goTo('mas'));
    if(currentView === 'clave') duClaveCero();
    if(currentView === 'negocio') return duNegSale();
    if(currentView === 'sale'){ const a = du.dePed === 'mas' ? 'mas' : 'menu'; du.dePed = null; return duEmpuja('du-sale', () => goTo(a)); }
    if(currentView === 'cliente') return duCliSale();
    if(currentView === 'cobros') return duCb && duCb.ocupado ? undefined : duCb && duCb.modo === 'listo' ? duCbFin() : duCbSale();      /* "<" saca de la sección (lo pidió el usuario); el paso anterior es el botón Atrás de abajo */
    if(currentView === 'plan') return duEmpuja('du-sale', () => goTo(du.planDe || 'mas')); if(currentView === 'pago') return duPagoSale();
    if(DU_MSUBS.includes(currentView)) return duEmpuja('du-sale', () => goTo(currentView === 'usuario' ? 'usuarios' : currentView === 'dominio' ? du.domDe || 'dominios' : 'mas'));
    const a = currentView === 'impresora' && du.impDe ? du.impDe : DU_SUBS.includes(currentView) ? 'account' : currentView === 'avisos' ? du.deAvisos || 'menu' : du.volver || 'menu'; du.rev = currentView === 'account'; duEmpuja('du-sale', () => goTo(a));
  }; }
const duR = (d, x) => `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" d="${d}"/>${x || ''}</svg>`;
const DU_CIC = {
  negocio:duR('M4.700 3h14.600l1.900 5.200a2.900 2.900 0 0 1-1.200 3.400V19.500a1.500 1.500 0 0 1-1.500 1.500h-13A1.500 1.500 0 0 1 4 19.500v-7.900a2.900 2.900 0 0 1-1.200-3.400zM9.800 21h4.400v-4.600a2.200 2.200 0 0 0-4.400 0z'),
  horario:duR('M12 2.500a9.500 9.500 0 1 1 0 19 9.500 9.500 0 0 1 0-19zm-1.100 4.300v5.700l4 2.400 1.100-1.900-2.900-1.700V6.800z'),
  cobro:duR('M4.500 4.500h15A2.500 2.500 0 0 1 22 7v1.500H2V7a2.500 2.500 0 0 1 2.500-2.500zM2 11h20v6a2.500 2.500 0 0 1-2.500 2.500h-15A2.500 2.500 0 0 1 2 17zm3.500 3.800v1.800h5v-1.800z'),
  impresion:duR('M7 2.500h10V7H7zM4.500 8.500h15A2.500 2.500 0 0 1 22 11v5a2 2 0 0 1-2 2h-1.500v-4h-13v4H4a2 2 0 0 1-2-2v-5a2.500 2.500 0 0 1 2.500-2.500zM7 15.500h10v6H7z'),
  premium:duR('M12 2.300l2.900 6.100 6.700.8-4.900 4.600 1.300 6.600L12 17.100l-6 3.300 1.300-6.600L2.400 9.200l6.700-.8z'),
  seguridad:duR('M7 9V7.200a5 5 0 0 1 10 0V9h.500A2.500 2.500 0 0 1 20 11.500v7a2.500 2.500 0 0 1-2.500 2.500h-11A2.500 2.500 0 0 1 4 18.500v-7A2.500 2.500 0 0 1 6.500 9zm2.200 0h5.600V7.200a2.800 2.800 0 0 0-5.600 0zM12 12.700a1.700 1.700 0 0 0-1 3.100V18h2v-2.200a1.700 1.700 0 0 0-1-3.100z'),
  notif:DU_IC.campana,
  clave:duR('M12 2.300l7.300 2.600a1.500 1.500 0 0 1 1 1.400V11.500c0 4.900-3.300 8.400-8.300 10.200-5-1.800-8.300-5.300-8.300-10.200V6.300a1.500 1.500 0 0 1 1-1.400zM16.700 9.700l-1.600-1.600-4.200 4.200-1.900-1.900-1.600 1.600 3.500 3.500z'),
  idioma:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.600 2.500 3.900 5.500 3.900 9s-1.300 6.500-3.900 9c-2.600-2.500-3.900-5.500-3.900-9S9.400 5.500 12 3z"/></svg>',
  ayuda:duR('M11 3h2a8.500 8.500 0 0 1 0 17H4.300a1.300 1.300 0 0 1-1.200-1.800l.8-1.900A8.500 8.500 0 0 1 11 3zM12 6.500c-1.900 0-3.200 1.100-3.400 2.800l2 .3c.1-.8.6-1.200 1.400-1.200s1.300.4 1.300 1.100c0 .6-.3.900-1 1.400-.9.600-1.300 1.200-1.300 2.300v.3h2v-.2c0-.6.2-.9 1-1.400.9-.6 1.400-1.300 1.400-2.400 0-1.800-1.400-3-3.400-3zM12 14.500a1.200 1.200 0 1 0 0 2.400 1.200 1.200 0 0 0 0-2.400z'),
  salir:duR('M5 3h7.500v2.300H6v13.400h6.500V21H5a1.500 1.500 0 0 1-1.500-1.500v-15A1.500 1.500 0 0 1 5 3zm11 4.300L20.700 12 16 16.700l-1.600-1.600 1.900-1.950H9.500v-2.300h6.800L14.400 8.900z')
};
function duCuentaHTML(){
  const u = currentUser() || newUser('MX', ''), me = multiUser() ? activeUser() : null, dueno = isOwner();
  const foto = me ? userPhoto(me) : u.photo, nombre = me ? me.name : displayName();
  const quien = me && !dueno ? nombre : accountEmail(u) || nombre;
  /* Ayuda (openFeedback) la quitó por mientras. Otras configuraciones son de CADA celular (duCel) */
  const filas = [dueno && ['clave', 'Contraseña', 'duClave()'], ['datos', 'Datos y privacidad', "duSub('privacidad')"]].filter(Boolean);
  const imp = printerMain(), cel = duCel();
  return `<section class="du-cta">
    ${(q => dueno ? `<button type="button" class="du-cta-yo" onclick="duEmpuja('du-entra', () => goTo('datos'))" aria-label="Tus datos">${q}${icon('chevronRight')}</button>` : `<div class="du-cta-yo">${q}</div>`)(
      `<span class="du-cta-foto">${foto ? `<img src="${foto}" alt="">` : escapeHtml((quien || 'U')[0].toUpperCase())}</span><b>${escapeHtml(quien)}</b>`)}
    <h3>Datos de la cuenta</h3>
    <div class="du-cta-lista">${duFilas(filas)}</div>
    <h3>Otras configuraciones</h3><p>Solo cambian en este celular</p>
    <div class="du-cta-lista">${duFilas([['impresora', 'Impresora', "duSub('impresora')", imp ? imp.name : ''], ['alertas', 'Avisos de pedidos', "duSub('alertas')", cel.voz ? 'Con voz' : 'Sin voz']])}
      ${'wakeLock' in navigator ? `<label>${DU_CIC.pantalla}<span>Pantalla siempre encendida</span><span class="switch"><input type="checkbox" ${cel.despierta ? 'checked' : ''} onchange="duCelPon('despierta', this.checked); duDespierta()"><span class="track"></span></span></label>` : ''}
      ${duFilas([['idioma', 'Idioma', "duSub('idioma')", 'Español'], ['actualiza', 'Actualizar la app', 'duActualiza()']])}</div>
    <button type="button" class="du-cta-salir" onclick="${dueno ? 'confirmLogout()' : 'switchUser()'}">${DU_CIC.salir}${dueno ? 'Cerrar sesión' : 'Salir'}</button>
    <p class="du-cta-pie"><a data-hoja="t" href="legal.html?doc=t">Términos y condiciones</a><a data-hoja="p" href="legal.html?doc=p">Aviso de privacidad</a></p>
  </section>`;
}
DU_CIC.datos = DU_CIC.seguridad;
const duFilas = l => l.map(([k, n, ir, v]) => `<button type="button" onclick="${ir}">${DU_CIC[k] || ''}<span>${n}</span>${v ? `<em>${escapeHtml(v)}</em>` : ''}${icon('chevronRight')}</button>`).join('');
Object.assign(DU_CIC, {
  impresora:duR('M7 3h10v4.200H7zM5 8.500h14a2.500 2.500 0 0 1 2.500 2.500v5a1.500 1.500 0 0 1-1.500 1.500h-2V14H6v3.500H4A1.500 1.500 0 0 1 2.500 16v-5A2.500 2.500 0 0 1 5 8.500zM8 15.800h8V21H8z'),
  alertas:duR('M12 2.500a6.300 6.300 0 0 1 6.300 6.300v3.700l1.600 2.900a1.100 1.100 0 0 1-1 1.600H5.100a1.100 1.100 0 0 1-1-1.600l1.600-2.900V8.800A6.300 6.300 0 0 1 12 2.500zM9.300 18.700h5.400a2.700 2.700 0 0 1-5.400 0z'),
  pantalla:duR('M12 6.800a5.200 5.200 0 1 1 0 10.400 5.200 5.200 0 0 1 0-10.400zM11 1.800h2v3h-2zM11 19.200h2v3h-2zM1.800 11h3v2h-3zM19.200 11h3v2h-3zM4.100 5.500l1.400-1.400 2.100 2.100-1.400 1.400zM16.400 17.800l1.400-1.400 2.100 2.100-1.400 1.400zM4.100 18.500l2.100-2.100 1.400 1.400-2.100 2.100zM16.400 6.200l2.100-2.100 1.400 1.400-2.100 2.100z'),
  actualiza:duR('M12 3.500a8.500 8.500 0 0 1 6.300 2.800V3.500h2.200v6.800h-6.800V8.100h3.200A6.300 6.300 0 0 0 5.900 10.500l-2.100-.6A8.500 8.500 0 0 1 12 3.500zM3.500 13.700h6.800v2.200H7.100a6.300 6.300 0 0 0 11-2.400l2.100.6A8.500 8.500 0 0 1 5.700 17.700v2.800H3.500z')
});
/* ---------- Otras configuraciones (28 dic): son de CADA celular, por eso van en `vp_este_cel` y NUNCA en una clave mesa_ (se subiría a la nube) ----------
   voz / veces: "Pedido entrante"; despierta: que no se apague la pantalla; imprime: ticket solo al cobrar */
function duCel(){ let g = {}; try{ g = JSON.parse(localStorage.getItem('vp_este_cel') || '{}') || {}; }catch(e){} return Object.assign({ voz:true, veces:4, despierta:false, imprime:false }, g); }
function duCelPon(k, v){ const g = duCel(); g[k] = v; try{ localStorage.setItem('vp_este_cel', JSON.stringify(g)); }catch(e){} }
let duVela = null;
async function duDespierta(){
  const si = duCel().despierta && vpCasa() === 'inicio' && !document.hidden && 'wakeLock' in navigator;
  if(!si){ if(duVela && !document.hidden){ const v = duVela; duVela = null; v.release().catch(() => {}); } return; }
  if(duVela && !duVela.released) return;
  try{ duVela = await navigator.wakeLock.request('screen'); if(!duCel().despierta) duDespierta(); }catch(e){}      /* con poca batería el celular puede negarlo; al volver a la app se intenta otra vez */
}
document.addEventListener('visibilitychange', duDespierta); setTimeout(duDespierta, 2500);
async function duActualiza(){
  if(navigator.onLine === false) return toast('Necesitas internet para actualizar');
  duVistaPon.ya = false; try{ sessionStorage.removeItem('du_vista'); }catch(e){} duEspera(true); try{ await Promise.race([Promise.all([Cloud.flush(), duRato()]), new Promise(r => setTimeout(r, 6000))]); }catch(e){}
  vpReparar();      /* al terminar abre en Inicio (lo pidió el usuario) */
}
/* iPhone no deja hablar sin que antes se toque la pantalla: con el primer toque se prepara la voz */
document.addEventListener('click', () => { try{ if(duCel().voz && mdCfg().active && window.speechSynthesis && AUTH.isLogged()){ const u = new SpeechSynthesisUtterance(' '); u.volume = 0; speechSynthesis.speak(u); } }catch(e){} }, { once:true, passive:true });
ICONS.volumen = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9.500h3.500L12 5.500v13l-4.500-4H4zM15.500 9a4.200 4.200 0 0 1 0 6M18 6.500a7.800 7.800 0 0 1 0 11"/></svg>';
const duCfSeg = (n, l, v, ir) => `<div class="du-cf-s"><b>${n}</b><div>${l.map(([k, t]) => `<button type="button" aria-pressed="${k === v}" onclick="${ir}('${k}')">${t}</button>`).join('')}</div></div>`;
const duCfSw = (n, s, v, ir) => `<label><span class="t"><b>${n}</b>${s ? `<small>${s}</small>` : ''}</span><span class="switch"><input type="checkbox" ${v ? 'checked' : ''} onchange="${ir}"><span class="track"></span></span></label>`;
const duCfFila = (n, s, ir, ic, no) => `<button type="button" onclick="${ir}" ${no ? 'disabled' : ''}><span class="t"><b>${n}</b>${s ? `<small>${s}</small>` : ''}</span>${icon(ic || 'chevronRight')}</button>`;
EXTRA_VIEWS.alertas = () => {
  const c = duCel(), N = window.Notification, per = N ? N.permission : '';
  return `<section class="du-cta du-ng du-fa"><h3>Cuando llega un pedido</h3><div class="du-ng-c du-us-g">${duCfSw('Avisar con voz', 'Dice “Pedido entrante” con la app abierta', c.voz, "duCelPon('voz', this.checked); render()")}
      ${c.voz ? duCfSeg('Cuántas veces lo dice', [['1', '1'], ['2', '2'], ['4', '4']], String(c.veces), 'duVeces') + duCfFila('Probar', 'Sube el volumen de tu celular', 'duVozProba()', 'volumen') : ''}</div>
    ${N ? `<h3>Con otra app abierta</h3><div class="du-ng-c du-us-g">${per === 'granted' ? '<div class="du-cf-n"><b>Notificaciones activadas</b><small>Te avisan mientras no cierres la app</small></div>' : per === 'denied' ? '<div class="du-cf-n"><b>Notificaciones bloqueadas</b><small>Actívalas en los ajustes de tu navegador, en los permisos de esta página</small></div>' : duCfFila('Activar notificaciones', 'Te avisan mientras no cierres la app', 'duNotifPide()')}</div>` : ''}</section>`;
};
function duVeces(n){ duCelPon('veces', Number(n)); render(); }
function duVozProba(){ if(!window.speechSynthesis && !(window.VendoApp && VendoApp.native)) return toast('Tu celular no tiene voz disponible'); mdiSpeak._t = 0; mdiSpeak('Pedido entrante'); }
function duNotifPide(){ try{ Promise.resolve(Notification.requestPermission()).then(() => { if(currentView === 'alertas') render(); }); }catch(e){} }
/* Impresora: usa el mismo motor de siempre (printer…); lo que se puede conectar depende del celular */
EXTRA_VIEWS.impresora = () => {
  const m = printerMain(), env = printerEnv(), st = printerStateInfo(), p = printPrefs(), cfg = printerPrefs(), va = printerRT.state === 'connecting', usa = !!m && printerUsable(m);
  const bus = [(env.native || env.webBT) && duCfFila('Buscar por Bluetooth', 'Préndela y acércala a tu celular', "duImpBusca('bt')", 'bluetooth'), !env.native && env.webSerial && duCfFila('Bluetooth clásico', 'Si no aparece en la de arriba', "duImpBusca('clasico')", 'bluetooth'), !env.native && env.webUSB && duCfFila('Buscar por cable USB', '', "duImpBusca('usb')", 'usb'), printerRawBTOK() && duCfFila('Usar la app RawBT', 'Gratis en Google Play, sirve con casi todas', "duImpBusca('rawbt')", 'mobile')].filter(Boolean);
  return `<section class="du-cta du-ng du-fa"><h3>Tu impresora</h3>
    ${m ? `<div class="du-ng-c du-pe-t"><div class="du-fa-p"><b>${escapeHtml(m.name)}</b><em class="${st.cls === 'on' ? 'du-sus-e' : 'du-us-e'}">${usa ? st.txt : 'No disponible'}</em></div></div>
      ${printerRT.error && st.cls !== 'on' ? `<p class="du-cn">${escapeHtml(printerRT.error)}</p>` : ''}
      <div class="du-ng-c du-us-g">${m.conn === 'rawbt' ? '' : st.cls === 'on' ? duCfFila('Desconectar', '', 'printerDisconnect()', 'close') : duCfFila(va ? 'Conectando…' : 'Conectar', '', 'printerConnect({ gesture:true })', 'bluetooth', va || !usa)}${duCfFila('Imprimir una prueba', '', 'printerTestPrint()', 'print', va || !usa)}${duCfFila('Quitar impresora', '', 'duImpQuita()', 'trash')}</div>`
    : bus.length ? `<div class="du-ng-c du-us-g">${bus.join('')}</div>`
    : `<div class="du-ng-c du-us-g"><div class="du-cf-n"><b>${env.iOS ? 'Tu iPhone imprime con AirPrint' : 'Este navegador no conecta impresoras'}</b><small>${env.iOS ? 'Toca Imprimir en cualquier pedido y elige tu impresora, o guárdalo en PDF. El iPhone no deja que una página se conecte a impresoras de tickets por Bluetooth.' : 'Abre la app en Chrome para conectar una por Bluetooth. Mientras, puedes imprimir con las que ya reconozca tu celular.'}</small></div></div>`}
    <h3>Ticket</h3><div class="du-ng-c du-us-g">${duCfSeg('Tamaño del papel', [['58', '58 mm'], ['80', '80 mm'], ['hoja', 'Hoja']], p.preset, 'duImpPapel')}${duCfSeg('Copias', [['1', '1'], ['2', '2'], ['3', '3']], String(p.copies || 1), 'duImpCopias')}
      ${duCfFila('Mensaje al final', escapeHtml(p.footer || 'Sin mensaje'), 'duImpMensaje()')}
      ${m ? duCfSw('Imprimir automáticamente', 'El ticket sale en cuanto cobras un pedido', duCel().imprime, "duCelPon('imprime', this.checked)") + duCfSw('Cortar el papel', 'Si tu impresora trae cortador', cfg.cut, "setPrinterPref('cut', this.checked)") : ''}</div></section>`;
};
function duImpPrefs(o){ savePrintPrefs(Object.assign(printPrefs(), o)); if(currentView === 'impresora') render(); }
function duImpPapel(k){ const x = PRINT_PRESETS[k]; duImpPrefs({ preset:k, widthMm:x.width, fontSize:x.size }); }
function duImpCopias(n){ duImpPrefs({ copies:Number(n) }); }
function duImpMensaje(){ duHojaDato({ titulo:'Mensaje al final', label:'Mensaje', valor:printPrefs().footer || '', atr:'maxlength="60" autocomplete="off"', guarda(i){ duImpPrefs({ footer:i.value.trim() }); } }); }
/* Tiene que ir en el mismo toque: el navegador solo deja buscar así */
function duImpBusca(k){ const g = printerPrefs(); g.conn = k === 'clasico' ? 'bt' : k; savePrinterPrefs(g); return k === 'clasico' ? printerScanSerial('bt') : k === 'usb' ? printerScanUSB() : printerScan(); }
function duImpQuita(){ const m = printerMain(); if(m) duAlerta('Quitar impresora', 'Vas a tener que buscarla otra vez para imprimir.', 'Quitar', () => printerForget(m.id)); }
{ const antes = printerRefresh; window.printerRefresh = printerRefresh = function(){ antes.apply(this, arguments); if(currentView === 'impresora' && !document.querySelector('.du-hj, .du-al')) render(); }; }
/* ---------- Lo de adentro de Cuenta (capturas de Shop, 26 dic 2026): pantallas sencillas, sin tarjetas, con la barra abajo y la misma entrada de lado ---------- */
/* Todo lo que se abre desde las 3 rayitas y no está en la barra lleva "<" y regresa a las 3 rayitas (lo pidió el usuario) */
const DU_DE_MAS = ['promos', 'stats', 'stripefin', 'portada'];
const DU_MSUBS = ['usuarios', 'usuario', 'facturacion', 'plan', 'pago', 'dominios', 'dominio', 'cobros', 'customers', 'cliente'], DU_SUBS = ['datos', 'privacidad', 'idioma', 'impresora', 'alertas', 'clave', 'negocio', ...DU_MSUBS];      /* DU_MSUBS: las de las 3 rayitas */
Object.assign(VP_TOPNAMES, { privacidad:'Datos y privacidad', idioma:'Idioma', impresora:'Impresora', alertas:'Avisos de pedidos', clave:'Contraseña', negocio:'Información de tu tienda' });
const duSub = v => { du.impDe = ''; duEmpuja('du-entra', () => goTo(v)); };
const duSbFila = (n, ir, ic) => `<button type="button" class="du-sb-f" onclick="${ir}"><span>${n}</span>${icon(ic || 'chevronRight')}</button>`;
EXTRA_VIEWS.privacidad = () => `<section class="du-cta du-sb"><h3>Uso de tus datos</h3>
  <p>Usamos tu información para que funcionen tu cuenta, tu menú y tus pedidos.</p><p>No vendemos tus datos ni los usamos para publicidad de terceros.</p>
  ${duSbFila('Política de privacidad', "vpHojaAbrir('p')")}${isOwner() ? duSbFila('Eliminar cuenta', 'duBorraCuenta()') : ''}</section>`;
EXTRA_VIEWS.idioma = () => `<section class="du-cta du-sb">${duSbFila('Español', "duAtrasSub()", 'check')}<p>Por ahora la app solo está en español.</p></section>`;
/* Contraseña: usa el mismo código y las mismas casillas (cpSend, cpConfirm, #cpCode, #cpPw) de "Cambiar contraseña" */
function duClave(){
  if(!requireOwner('Solo el Dueño puede cambiar la contraseña de la cuenta')) return;
  if(!(Cloud.ready && Cloud.uid)) return Cloud.fail('Necesitas internet para cambiar tu contraseña');
  duClaveCero(); duSub('clave');
}
function duClaveCero(){ clearInterval(pwChangeTimer); pwChange = { step:1, verified:false, resendIn:0 }; }
EXTRA_VIEWS.clave = () => {
  const c = `<b>${escapeHtml(ownerRecoveryEmail())}</b>`;
  if(pwChange.step === 1) return `<section class="du-cta du-sb"><h3>Cambia tu contraseña</h3><p>Para confirmar que eres tú, te mandamos un código a ${c}.</p><button type="button" class="du-sb-b" id="cpBtn" onclick="cpSend()">Enviar código</button></section>`;
  return `<section class="du-cta du-sb"><h3>Escribe el código</h3><p>Lo mandamos a ${c}. Si no lo ves, busca en Spam.</p>
    ${pwChange.verified ? '' : `<input id="cpCode" type="tel" inputmode="numeric" autocomplete="one-time-code" maxlength="${AUTH_CODE_LEN}" placeholder="Código de ${AUTH_CODE_LEN} dígitos" aria-label="Código">`}
    <input id="cpPw" type="password" autocomplete="new-password" placeholder="Contraseña nueva (mínimo 8)" aria-label="Contraseña nueva" onkeydown="if(event.key==='Enter'){ event.preventDefault(); cpConfirm(); }">
    ${pwChange.verified ? '' : `<p class="otp-help" id="cpResend">${pwChangeResendHTML()}</p>`}<button type="button" class="du-sb-b" id="cpBtn" onclick="cpConfirm()">Cambiar contraseña</button></section>`;
};
{ const antes = renderChangePassword; window.renderChangePassword = renderChangePassword = function(){ return currentView === 'clave' ? render() : antes.apply(this, arguments); };
  const listo = cpConfirm; window.cpConfirm = cpConfirm = async function(){ const era = pwChange, r = await listo.apply(this, arguments); if(currentView === 'clave' && pwChange !== era) duAtrasSub(); return r; }; }
function duAtrasSub(){ duEmpuja('du-sale', () => goTo('account')); }
/* Pantalla blanca con las bolitas moradas (#duCarga) al salir o eliminar la cuenta: mínimo segundo y medio (lo pidió el usuario) */
const duEspera = on => { const c = document.getElementById('duCarga'); document.documentElement.classList.toggle('du-espera', on); if(on) duTapa(c); else c.removeAttribute('style'); }, duRato = () => new Promise(ok => setTimeout(ok, 1500));
async function duSaleYa(){
  duEspera(true); await duRato();
  try{ await doLogout(); }
  finally{ if(document.querySelector('#confirm-layer .modal-overlay') || !document.documentElement.classList.contains('du-carga')) duEspera(false); }      /* pregunta algo o no se va a la bienvenida */
}
/* Eliminar cuenta (captura de Shop): la borra en el momento la función vp-borrar-cuenta de Supabase (solo la de quien inició sesión; también cancela Premium) */
async function duBorraCuenta(){
  if(!requireOwner('Solo el Dueño puede eliminar la cuenta') || document.documentElement.classList.contains('du-espera')) return;
  duEspera(true); await duRato();      /* bolitas al entrar y al salir de esta pantalla (lo pidió el usuario) */
  openModal(`<header class="du-bo"><h2>Eliminar tu cuenta</h2><button type="button" class="sheet-close" onclick="duBorraSale()" aria-label="Cerrar">${icon('close')}</button></header>
    <div class="du-cta du-bo-c"><p>Una vez eliminada, se borra la información de tu negocio, como:</p>
    <ul><li>Tu correo y tu teléfono</li><li>Tu menú, con sus fotos y precios</li><li>Historial de pedidos y ventas</li><li>Tus clientes</li><li>Tu tienda digital y su link</li></ul>
    <p>Si pagas Premium, también se cancela.</p>
    <p class="no">Esta acción no se puede deshacer.</p><button type="button" class="du-sb-b rojo" id="duBoBtn" onclick="duBorraPide()">Eliminar cuenta</button></div>`, { dismissible:true, sheetClass:'du-bo-h' });
  window.scrollTo(0, 0); duEspera(false);
}
async function duBorraSale(){ duEspera(true); await duRato(); closeModal(); window.scrollTo(0, 0); duEspera(false); }
function duBorraPide(){
  if(!(Cloud.ready && Cloud.uid && Cloud.sb)) return Cloud.fail('Necesitas internet para eliminar tu cuenta');
  duAlerta('¿Eliminar tu cuenta?', `Se borra para siempre la cuenta ${escapeHtml(accountEmail() || '')} con todo tu negocio. No hay forma de recuperarla.`, 'Eliminar cuenta', duBorraYa);
}
async function duBorraYa(){
  const b = document.getElementById('duBoBtn'), ov = document.getElementById('modalOverlay'), x = document.querySelector('.du-bo .sheet-close'); if(!b || b.disabled) return;
  const suelta = () => { b.disabled = false; b.textContent = 'Eliminar cuenta'; if(ov) delete ov.dataset.lock; if(x) x.style.display = ''; };
  b.disabled = true; b.textContent = 'Eliminando…'; if(ov) ov.dataset.lock = '1'; if(x) x.style.display = 'none'; duEspera(true); const rato = duRato();
  let r; try{ r = await Cloud.sb.functions.invoke('vp-borrar-cuenta', { body:{ confirmar:'ELIMINAR' } }); }catch(e){ r = { error:e }; } await rato;
  if(r.error || !(r.data && r.data.ok)){
    let m = ''; try{ m = (await r.error.context.json()).message; }catch(e){}
    duEspera(false); suelta(); return Cloud.fail('No se eliminó tu cuenta', m || 'Revisa tu internet e inténtalo otra vez.');
  }
  /* Ya no existe: se limpia este aparato sin intentar subir nada */
  try{ await Cloud.sb.auth.signOut({ scope:'local' }); }catch(e){}
  Cloud.uid = null; Cloud.sub = null; Cloud.email = '';
  try{ Cloud.wipeLocal(); }catch(e){ console.warn(e); }
  Object.keys(localStorage).filter(k => /^(mesa_|sb-|vp_suc_on)/.test(k)).forEach(k => localStorage.removeItem(k));
  try{ await caches.delete('vp-fotos-v1'); }catch(e){}
  duEspera(false);
  const c = document.querySelector('.du-bo-c'), h = document.querySelector('.du-bo h2'); if(!c) return duBorraFin();
  h.textContent = 'Tu cuenta se eliminó'; c.innerHTML = '<p>Borramos tu cuenta y la información de tu negocio. Gracias por usar EatShop.</p><button type="button" class="du-sb-b" onclick="duBorraFin()">Listo</button>';
}
function duBorraFin(){ localStorage.removeItem('mesa_meta'); location.replace('./'); }
{ const antes = confirmLogout; window.confirmLogout = confirmLogout = function(){
  if(vpCasa() !== 'inicio') return antes.apply(this, arguments);
  duAlerta('¿Cerrar sesión?', 'Tendrás que ingresar tu correo y tu contraseña para volver a entrar. Tu menú y tus pedidos se quedan guardados.', 'Cerrar sesión', duSaleYa);
}; }
/* Aviso como el de Shop (captura del usuario): cuadro de vidrio en medio, lo que se va a hacer en rojo y Cancelar */
function duAlerta(titulo, texto, boton, luego, no2, si2, bien2){
  if(document.querySelector('.du-al')) return;
  const m = document.createElement('div'), foco = document.activeElement, calma = duCalma(); m.className = 'du-al';
  m.innerHTML = `<div role="alertdialog" aria-modal="true" aria-labelledby="duAlT" aria-describedby="duAlP"><h2 id="duAlT">${titulo}</h2><p id="duAlP">${texto}</p>
    <button type="button"${bien2 ? '' : ' class="rojo"'}>${boton}</button><button type="button">${no2 || 'Cancelar'}</button></div>`;
  /* iPhone: lo oscuro es parte de la página, para que también se vea detrás de la dirección (igual que en Sucursales) */
  if(document.documentElement.classList.contains('du-hondo')) m.style.height = Math.max(document.documentElement.scrollHeight, window.pageYOffset + innerHeight + 240) + 'px';
  document.body.appendChild(m);
  const c = m.firstElementChild, [si, no] = m.querySelectorAll('button'), chico = calma ? { opacity:0 } : { opacity:0, transform:'scale(.94)' }, bien = calma ? { opacity:1 } : { opacity:1, transform:'none' };
  m.animate([{ backgroundColor:'rgba(0,0,0,0)' }, { backgroundColor:'rgba(0,0,0,.2)' }], { duration:200 }); c.animate([chico, bien], { duration:240, easing:'cubic-bezier(.32,.72,0,1)' }); no.focus({ preventScroll:true });
  let ya = false;
  const cierra = luego => {
    if(ya) return; ya = true; document.removeEventListener('keydown', tecla); m.style.pointerEvents = 'none';
    const fin = () => { if(!m.isConnected) return; m.remove(); if(luego) return luego(); if(si2) si2(); if(foco && foco.isConnected) foco.focus({ preventScroll:true }); };
    m.animate([{ backgroundColor:'rgba(0,0,0,.2)' }, { backgroundColor:'rgba(0,0,0,0)' }], { duration:150, fill:'forwards' }); c.animate([bien, chico], { duration:150, fill:'forwards' }).onfinish = fin; setTimeout(fin, 260);
  };
  const tecla = e => { if(e.key === 'Escape') cierra(); else if(e.key === 'Tab'){ e.preventDefault(); (document.activeElement === no ? si : no).focus(); } }; document.addEventListener('keydown', tecla);
  m.addEventListener('touchmove', e => e.preventDefault(), { passive:false });
  m.addEventListener('click', e => { if(!c.contains(e.target)) cierra(); }); si.onclick = () => cierra(luego); no.onclick = () => cierra();
}
/* Los avisos de confirmar de siempre (askConfirm) salen en celular con este mismo cuadro; los que llevan algo que llenar siguen con el suyo */
{ const viejo = askConfirm; window.askConfirm = askConfirm = function(o, si, no){
  if(vpCasa() !== 'inicio' || document.body.classList.contains('dm-mode') || !o || o.extraHTML || o.validate || o.hideCancel) return viejo.apply(this, arguments);
  document.querySelectorAll('.du-al').forEach(x => x.remove()); duAlerta(o.title || '¿Seguro?', o.text || '', o.ok || 'Aceptar', () => si && si(), o.cancel, no, !o.danger);
}; }
/* Ver una foto POR ENCIMA de la pantalla (Productos detectados): crece en medio con lo de atrás oscurecido. Tocar la foto la acerca para leerla; la X, tocar afuera o Atrás la cierran */
function duVeFoto(src){
  if(!src || document.querySelector('.du-al')) return;
  const m = document.createElement('div'), foco = document.activeElement, calma = duCalma(); m.className = 'du-al du-vf';
  m.innerHTML = `<div role="dialog" aria-modal="true" aria-label="Tu foto"><section><img alt="Tu foto. Tócala para acercarla"></section><button type="button" aria-label="Cerrar">${icon('close')}</button></div>`;
  if(document.documentElement.classList.contains('du-hondo')) m.style.height = Math.max(document.documentElement.scrollHeight, window.pageYOffset + innerHeight + 240) + 'px';
  const c = m.firstElementChild, s = c.firstElementChild, img = s.firstElementChild, x = c.lastElementChild; img.src = src; document.body.appendChild(m);
  const chico = calma ? { opacity:0 } : { opacity:0, transform:'scale(.9)' }, bien = calma ? { opacity:1 } : { opacity:1, transform:'none' };
  m.animate([{ backgroundColor:'rgba(0,0,0,0)' }, { backgroundColor:'rgba(0,0,0,.42)' }], { duration:220 }); c.animate([chico, bien], { duration:280, easing:'cubic-bezier(.32,.72,0,1)' }); x.focus({ preventScroll:true });
  let ya = false;
  const cierra = () => {
    if(ya) return; ya = true; document.removeEventListener('keydown', tecla); window.removeEventListener('popstate', cierra); m.style.pointerEvents = 'none';
    const fin = () => { if(!m.isConnected) return; m.remove(); if(foco && foco.isConnected) foco.focus({ preventScroll:true }); };
    m.animate([{ backgroundColor:'rgba(0,0,0,.42)' }, { backgroundColor:'rgba(0,0,0,0)' }], { duration:170, fill:'forwards' }); c.animate([bien, chico], { duration:170, fill:'forwards' }).onfinish = fin; setTimeout(fin, 280);
  };
  const tecla = e => { if(e.key === 'Escape') cierra(); else if(e.key === 'Tab') e.preventDefault(); }; document.addEventListener('keydown', tecla); window.addEventListener('popstate', cierra);
  /* sin acercar no se mueve nada; acercada, se desliza solo la foto */
  m.addEventListener('touchmove', e => { if(!s.classList.contains('cerca') || !s.contains(e.target)) e.preventDefault(); }, { passive:false });
  img.onclick = e => {
    if(s.classList.contains('cerca')){ s.classList.remove('cerca'); s.style.cssText = ''; return; }
    const r = img.getBoundingClientRect(), fx = (e.clientX - r.left) / r.width, fy = (e.clientY - r.top) / r.height, b = s.getBoundingClientRect(), k = b.width / s.offsetWidth;
    s.style.width = s.offsetWidth + 'px'; s.style.height = s.offsetHeight + 'px'; s.classList.add('cerca'); s.scrollLeft = s.scrollWidth * fx - (e.clientX - b.left) / k; s.scrollTop = s.scrollHeight * fy - (e.clientY - b.top) / k;
  };
  m.addEventListener('click', e => { if(e.target !== img) cierra(); });
}
/* ---------- Tus datos (captura del usuario, 26 dic 2026): se abre desde la tarjeta del correo ----------
   Se guarda SOLO, sin botón. El teléfono es privado (u.telefono): NO va en u.phone porque ese se publica como WhatsApp de la tienda. Sin sexo ni tallas (los quitó). */
function duNombre(u){
  const n = (u.name || '').trim(), a = (u.first || '').trim(), b = (u.last || '').trim();
  return `${a} ${b}`.trim() === n ? [a, b] : [n, ''];      /* si lo cambiaron en PC manda el nombre completo */
}
const duFecha = f => /^\d{4}-\d\d-\d\d$/.test(f || '') ? f.split('-').reverse().join('/') : '';
function duDatosHTML(){
  if(!isOwner()) return duCuentaHTML();
  const u = currentUser() || newUser('MX', ''), [a, b] = duNombre(u), correo = accountEmail(u), hoy = new Date().toLocaleDateString('en-CA');
  const casilla = (id, n, v, mas) => `<label class="du-dt-f"><span>${n}</span><input id="${id}" value="${escapeHtml(v)}" placeholder="Agregar ${n.toLowerCase()}" onchange="duDatosGuarda(this)" ${mas}></label>`;
  return `<section class="du-cta du-dt">
    <div class="du-dt-foto"><button type="button" id="avatarBox" onclick="duFoto(event)" aria-label="Cambiar foto">${u.photo ? `<img src="${u.photo}" alt="">` : DU_IC.persona}</button><button type="button" class="du-dt-lapiz" onclick="duFoto(event)" aria-label="Editar foto">${icon('edit')}</button>
      <input id="avatarInput" type="file" accept="image/*" hidden onchange="onAvatarSelected(this)"></div>
    ${mdCfg().active ? '<button type="button" class="du-dt-ver" onclick="window.open(mdLink(), \'_blank\')">Ver mi tienda</button>' : ''}
    <div class="du-cta-lista">
      ${casilla('dtNom', 'Nombre', a, 'type="text" autocomplete="given-name" autocapitalize="words" maxlength="40" enterkeyhint="done"')}
      ${casilla('dtApe', 'Apellido', b, 'type="text" autocomplete="family-name" autocapitalize="words" maxlength="40" enterkeyhint="done"')}
      <div class="du-dt-f"><span>Correo</span><em>${escapeHtml(correo || 'Sin correo')}</em>${DU_CIC.seguridad}</div>
      ${casilla('dtTel', 'Teléfono', u.telefono || '', 'type="tel" inputmode="tel" autocomplete="tel" maxlength="18" enterkeyhint="done"')}
      <label class="du-dt-f"><span>Cumpleaños</span><em class="${u.cumple ? '' : 'vacio'}">${duFecha(u.cumple) || 'DD/MM/AAAA'}</em><input id="dtCum" class="du-dt-fecha" type="date" min="1900-01-01" max="${hoy}" value="${escapeHtml(u.cumple || '')}" autocomplete="bday" onchange="duDatosGuarda(this)"></label>
    </div></section>`;
}
EXTRA_VIEWS.datos = duDatosHTML;
function duDatosGuarda(c){
  const u = currentUser(); if(!u || !isOwner()) return;
  const v = c.value.trim();
  if(c.id === 'dtTel'){
    const n = v.replace(/\D/g, ''); if(n && (n.length < 8 || n.length > 15)){ toast('Revisa el número: le faltan o le sobran dígitos'); return; }
    return updateUser({ telefono:v });
  }
  if(c.id === 'dtCum'){ if(v && (v > c.max || v < c.min)){ toast('Revisa la fecha'); c.value = u.cumple || ''; return; } updateUser({ cumple:v }); const e = c.previousElementSibling; e.textContent = duFecha(v) || 'DD/MM/AAAA'; e.classList.toggle('vacio', !v); return; }
  const a = document.getElementById('dtNom'), b = document.getElementById('dtApe'), f = a.value.trim(), l = b.value.trim();
  if(f.length < 2){ if(c === a){ toast('Escribe tu nombre'); a.value = duNombre(u)[0]; } return; }
  updateUser({ first:f, last:l, name:`${f} ${l}`.trim() }); syncOwnerName(); paintChrome();
}
function duFoto(e){
  const pide = () => document.getElementById('avatarInput').click(), r = e.currentTarget.getBoundingClientRect();
  if(!(currentUser() || {}).photo) return pide();
  const m = document.createElement('div'); m.className = 'du-menu';
  m.innerHTML = `<div role="menu" style="top:${r.bottom + 6}px;left:50%;transform:translateX(-50%)"><button type="button" role="menuitem">${icon('camera')}Cambiar foto</button><button type="button" role="menuitem">${icon('trash')}Quitar foto</button></div>`;
  const [a, b] = m.querySelectorAll('button'); a.onclick = pide; b.onclick = () => duFotoLista(null);
  m.addEventListener('click', () => m.remove()); document.body.appendChild(m);
}
/* La llama onAvatarSelected (index.html) cuando la foto ya está recortada */
function duFotoLista(f){ if(currentView !== 'datos') return; updateUser({ photo:f }); paintChrome(); render(); }
{ const antes = renderAccount; window.renderAccount = renderAccount = function(){ return vpCasa() === 'inicio' ? duCuentaHTML() : antes(); }; }
/* ---------- Sucursales (captura del usuario, 26 dic 2026) ----------
   El pin de la barra abre un cuadro blanco que CRECE desde ese botón (abajo a la derecha). De abajo hacia arriba: Sucursal 1 (y las demás), Agregar, Editar.
   Se guardan en mesa_sucursales = { on, l:[{ id, n, d }] }; la 1 es la tienda principal y su dirección es la del negocio.
   POR AHORA todas comparten menú y pedidos: falta que el usuario diga si cada una lleva los suyos. */
const DU_SUC = 'mesa_sucursales';
function duSucs(){
  let g = {}; try{ g = JSON.parse(localStorage.getItem(DU_SUC) || '{}') || {}; }catch(e){}
  const l = Array.isArray(g.l) ? g.l.filter(x => x && x.id) : [], b = (currentUser() || {}).business || {};
  if(!l.some(x => x.id === '1')) l.unshift({ id:'1', n:'Sucursal 1' });
  l.find(x => x.id === '1').d = (b.address || '').trim();
  /* La elegida es de CADA celular (no se sube): así dos celulares pueden estar en sucursales distintas */
  let on = '1'; try{ on = localStorage.getItem('vp_suc_on') || '1'; }catch(e){}
  return { on:l.some(x => x.id === on) ? on : '1', l };
}
function duSucsPon(g){
  const de = duSucs().on;
  try{ localStorage.setItem('vp_suc_on', g.on); const l = JSON.stringify({ l:g.l }); if(localStorage.getItem(DU_SUC) !== l) localStorage.setItem(DU_SUC, l); }catch(e){}
  if(g.on !== de){ productsSearch = ''; cart = []; checkout = newCheckout(); }      /* lo que llevaba era del menú de la otra */
  if(['products', 'sale', 'negocio'].includes(currentView)) render();
}
/* ---- El menú de cada sucursal (lo pidió el usuario) ----
   Una sucursal nueva empieza con una COPIA del menú de la principal y luego cada una cambia el suyo. La principal sigue en las claves
   de siempre; las demás en mesa_products__<id>, mesa_categories__<id> y mesa_inv_moves__<id>. SOLO la sección Productos del celular lee
   y guarda la elegida: la PC, el link de la tienda, los pedidos y los cobros usan SIEMPRE la principal (duSucFuera). */
const DU_SUC_K = ['mesa_products', 'mesa_categories', 'mesa_inv_moves'];
let duSucForz = '';
/* Todo lo que corra dentro de f usa el menú de esa sucursal (si ya no existe, el de la principal) */
function duSucEn(id, f){ const antes = duSucForz; duSucForz = id && id !== '1' && duSucHay(id) ? id : '1'; try{ return f(); }finally{ duSucForz = antes; } }
function duSucFuera(f){ return duSucEn('1', f); }
function duSucHay(id){ try{ return localStorage.getItem('mesa_products__' + id) !== null; }catch(e){ return false; } }
function duSucCopia(id){
  return duSucFuera(() => {
    DU_SUC_K.slice(0, 2).forEach(k => Store.set(k + '__' + id, Store.list(k)));
    if(duSucHay(id) && localStorage.getItem('mesa_categories__' + id) !== null) return true;
    duSucBorra(id); return false;
  });
}
function duSucBorra(id){ DU_SUC_K.forEach(k => Store.remove(k + '__' + id)); }
function duSucPrin(){ const g = duSucs(); if(g.on !== '1'){ g.on = '1'; duSucsPon(g); } }
function duSucCaja(){ if(currentView !== 'sale' || !matchMedia('(max-width:699px)').matches) return ''; const on = duSucs().on; return on !== '1' && duSucHay(on) ? on : ''; }
function duSucKey(k){
  if(DU_SUC_K.indexOf(k) < 0 || DMR.on) return k;
  let id = duSucForz;
  if(!id && currentView === 'products' && matchMedia('(max-width:699px)').matches) id = duSucs().on;
  if(!id && checkout && checkout.menuOrderId){ const o = MDI.get(checkout.menuOrderId); id = (o && o.suc) || '1'; }     /* se está cobrando un pedido de esa sucursal */
  if(!id) id = duSucCaja();                                                                                    /* Crear pedido: la elegida */
  return id && id !== '1' && duSucHay(id) ? k + '__' + id : k;
}
const duSucFoto = mdPublicSnapshot;     /* sin envolver: publica el menú de la sucursal en turno */
{ const lee = Store.peek, pon = Store.set, cambia = Store._changed;
  Store.peek = function(k, f){ return lee.call(this, duSucKey(k), f); };
  Store.set = function(k, v){ return pon.call(this, duSucKey(k), v); };
  Store._changed = function(k){ cambia.call(this, k); if(k === DU_SUC || /^mesa_(products|categories)__/.test(k)) MenuPub.schedule(); };
  const envuelve = (l, de) => l.forEach(n => {
    const antes = window[n]; if(typeof antes !== 'function') return console.warn('Sucursales: falta', n);
    window[n] = function(){ return duSucEn(de.apply(this, arguments), () => antes.apply(this, arguments)); };
  });
  envuelve(['initDB', 'mdPublicSnapshot', 'mdiReceive'], () => '1');
  /* Un pedido usa SIEMPRE el menú de su sucursal: precios, existencias y cambios */
  const suya = x => { const o = x && typeof x === 'object' ? x : MDI.get(x); return (o && o.suc) || '1'; };
  envuelve(['mdiDetailHTML', 'mdiMissing', 'mdiItemsText', 'mdiEditLine', 'mdiStepLine', 'mdiUseCatalogPrice', 'mdiRestore', 'mdiConfirm', 'mdiCharge', 'mdiChargeNow', 'mdiCancelOrder', 'mdiCancelOrderNow', 'mdiNotify'], suya);
  envuelve(['mdiRenderLineEditor', 'mdiLeProduct', 'mdiLeSize', 'mdiSaveLine'], () => mdiLe ? suya(mdiLe.id) : '1');
  envuelve(['confirmarCobro'], () => checkout.menuOrderId ? suya(checkout.menuOrderId) : duSucCaja());
  const nube = mdiFromCloud;
  mdiFromCloud = function(row){
    const suc = String((row && row.menu_id) || '').split('_')[1] || '';      /* id del menú = <link>_<sucursal> */
    if(!suc) return duSucFuera(() => nube(row));
    /* Si su menú todavía no baja a este aparato, se respetan los precios que ya puso el servidor */
    const antes = duSucForz; duSucForz = duSucHay(suc) ? suc : '1';
    const lee2 = findProduct; if(duSucForz === '1') findProduct = () => undefined;
    let o; try{ o = nube(row); }finally{ findProduct = lee2; duSucForz = antes; }
    if(o){ o.suc = suc; const x = duSucs().l.find(y => y.id === suc); if(x) o.sucN = x.n; }
    return o;
  };
}
/* De qué sucursal es un pedido (vacío si solo hay una) */
function duSucNom(o){
  const l = duSucs().l, x = l.find(y => y.id === ((o && o.suc) || '1')), n = o && o.suc ? (x ? x.n : o.sucN || '') : l.length > 1 ? x.n : '';
  return o && o.suc && !n ? 'Otra sucursal' : n && !/^sucursal/i.test(n) ? 'Sucursal ' + n : n;
}

/* ---- UN SOLO LINK para todas (lo pidió el usuario): el cliente elige la sucursal al abrirlo ----
   La principal se publica en el link de siempre (public_menus.id = cfg.id) con la lista `sucs`; cada una de las demás en su propia
   fila `<cfg.id>_<sucursal>`, que abre esa misma página. Así el servidor valida y cobra con los precios de esa sucursal sin cambiarlo. */
function duSucFilas(base){
  const cfg = mdCfg(), l = duSucs().l.filter(x => x.id === '1' || x.d && duSucHay(x.id)); if(l.length < 2) return [{ id:cfg.id, data:base }];
  const fila = id => id === '1' ? cfg.id : cfg.id + '_' + id, dir = x => cfg.delivery.ghost === true ? '' : String(x.d || '').slice(0, 160);
  base.sucs = l.map(x => ({ f:fila(x.id), n:String(x.n).slice(0, 40), d:dir(x) })); base.suc = { id:'1', n:base.sucs.find(x => x.f === cfg.id).n };
  return [{ id:cfg.id, data:base }].concat(l.filter(x => x.id !== '1').map(x => {
    const m = duSucEn(x.id, duSucFoto); m.raiz = cfg.id; m.suc = { id:x.id, n:String(x.n).slice(0, 40) }; return { id:fila(x.id), data:m };
  }));
}
/* Página del cliente: pregunta la sucursal y regresa { row, id } de la elegida */
async function dmSucEntra(r, id){
  const l = r.row.data && Array.isArray(r.row.data.sucs) ? r.row.data.sucs : []; if(l.length < 2) return { r, id };
  const k = 'vp_suc_' + id; let f = ''; try{ f = sessionStorage.getItem(k) || ''; }catch(e){}
  if(!l.some(x => x.f === f)){ f = await dmSucElige(r.row.data, l); try{ sessionStorage.setItem(k, f); }catch(e){} }
  if(f === id) return { r, id };
  dmrBootScreen('loading');
  let x = await dmrFetch(f); if(x.status === 'error') x = await dmrUntilLoaded(f);
  dmrBootScreen(null);
  if(x.status !== 'ok') try{ sessionStorage.removeItem(k); }catch(e){}
  return { r:x, id:f };
}
function dmSucElige(d, l){
  return new Promise(listo => {
    const m = document.createElement('main'), b = d.biz || {}; m.className = 'dm-suc-el';
    m.innerHTML = `<section>${b.logo ? `<img src="${escapeHtml(b.logo)}" alt="">` : ''}<p>${escapeHtml(b.name || 'Nuestro menú')}</p><h1>¿En qué sucursal quieres pedir?</h1>
      ${l.map((x, i) => `<button type="button" data-i="${i}"><i>${icon('pin')}</i><span><b>${escapeHtml(x.n)}</b>${x.d ? `<small>${escapeHtml(x.d)}</small>` : ''}</span>${ICONS.chevronRight}</button>`).join('')}</section>`;
    m.addEventListener('click', e => { const t = e.target.closest('button'); if(t){ m.remove(); window.scrollTo(0, 0); listo(l[t.dataset.i].f); } });
    document.title = (b.name || 'Nuestro menú') + ' · Tienda digital'; document.body.appendChild(m);
  });
}
function dmSucCambia(){
  const raiz = DMR.raiz || dm.id; dmCartSave(); try{ sessionStorage.removeItem('vp_suc_' + raiz); }catch(e){}
  history.replaceState(history.state, '', '#menu/' + encodeURIComponent(raiz)); location.reload();
}
function duSucursales(){
  if(document.querySelector('.du-suc')) return;
  const g = duSucs(), pin = document.querySelector('#vpCelNav .vp-cn-suc').getBoundingClientRect(), m = document.createElement('div');
  m.className = 'du-suc';
  const menu = g => `
    <button type="button" role="menuitem" data-k="editar">${icon('edit')}<b>Editar sucursal</b></button>
    <button type="button" role="menuitem" data-k="nueva">${DU_PIC.mas}<b>Agregar sucursal</b></button>
    <div class="du-suc-l">${g.l.slice().reverse().map(x => `<button type="button" role="menuitemradio" aria-checked="${x.id === g.on}" data-id="${escapeHtml(x.id)}"><i>${escapeHtml(duSiglas(x.n))}</i><span><b>${escapeHtml(x.n)}</b>${duSucDir(x)}</span>${x.id === g.on ? duSucEti : ''}</button>`).join('')}</div>`;
  /* Editar (captura de Shopify): en el MISMO cuadro. Puntitos para arrastrar, nombre, el círculo con − y Listo */
  const PUNTOS = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="9" cy="6" r="1.700"/><circle cx="15" cy="6" r="1.700"/><circle cx="9" cy="12" r="1.700"/><circle cx="15" cy="12" r="1.700"/><circle cx="9" cy="18" r="1.700"/><circle cx="15" cy="18" r="1.700"/></svg>', MENOS = duTr('<circle cx="12" cy="12" r="9.500"/><path d="M7.800 12h8.400"/>');
  const cambio = g => `<div class="du-suc-l">${g.l.slice().reverse().map(x => `<div class="du-ct${x.id === g.on ? ' on' : ''}" data-id="${escapeHtml(x.id)}">${g.l.length > 1 ? `<button type="button" class="du-ct-g" ontouchstart="event.preventDefault()" aria-label="Arrastrar ${escapeHtml(x.n)} para cambiar el orden">${PUNTOS}</button>` : ''}<button type="button" class="du-suc-n"><i>${escapeHtml(duSiglas(x.n))}</i><span><b>${escapeHtml(x.n)}</b>${duSucDir(x)}</span></button>${x.id === '1' ? '' : `<button type="button" class="du-sus-x" aria-label="Eliminar ${escapeHtml(x.n)}">${MENOS}</button>`}</div>`).join('')}</div><button type="button" class="du-suc-ok" data-listo="1">Listo</button>`;
  m.innerHTML = `<div role="menu" aria-label="Sucursales" style="bottom:${Math.round(innerHeight - pin.top + 12)}px">${menu(g)}</div>`;
  /* iPhone: lo oscuro es parte de la página (no fijo), así también se ve detrás de la dirección */
  if(document.documentElement.classList.contains('du-hondo')) m.style.height = Math.max(document.documentElement.scrollHeight, window.pageYOffset + innerHeight + 240) + 'px';
  document.body.appendChild(m);
  const c = m.firstElementChild, calma = duCalma(), l = m.querySelector('.du-suc-l'), el = m.querySelector('[aria-checked="true"]');
  l.scrollTop = el.offsetTop - l.clientHeight + el.offsetHeight + 6;
  const regresa = calma ? null : duGota(c, pin);
  m.animate([{ backgroundColor:'rgba(0,0,0,0)' }, { backgroundColor:'rgba(0,0,0,.5)' }], { duration:260, easing:'ease-out' });
  if(calma) c.animate([{ opacity:0 }, { opacity:1 }], { duration:160 });
  /* Pasa de la lista a editar y de regreso: el cuadro cambia de alto y lo de adentro aparece */
  const edita = (si, quieto) => {
    const de = c.offsetHeight, y = quieto ? c.querySelector('.du-suc-l').scrollTop : 0, g = duSucs(); m.classList.add('fijo'); c.innerHTML = si ? cambio(g) : menu(g); c.setAttribute('role', si ? 'group' : 'menu'); c.querySelector('.du-suc-l').scrollTop = y; const a = c.offsetHeight; if(calma) return;
    if(de !== a) c.animate([{ height:de + 'px', overflow:'hidden' }, { height:a + 'px', overflow:'hidden' }], { duration:300, easing:'cubic-bezier(.32,.72,0,1)' });
    if(!quieto) [...c.children].forEach(x => x.animate([{ opacity:0, transform:'translateY(8px)' }, { opacity:1, transform:'none' }], { duration:260, easing:'cubic-bezier(.32,.72,0,1)' }));
  };
  c.addEventListener('pointerdown', e => { const b = e.target.closest('.du-ct-g'); if(b) duCtArrastra(e, b.parentNode, ids => { const g = duSucs(); g.l.sort((x, z) => ids.indexOf(z.id) - ids.indexOf(x.id)); duSucsPon(g); }, b, c.querySelector('.du-suc-l')); });
  let ya = false;
  const cierra = luego => {
    if(ya) return; ya = true; document.removeEventListener('keydown', esc); m.style.pointerEvents = 'none';
    m.animate([{ backgroundColor:'rgba(0,0,0,.5)' }, { backgroundColor:'rgba(0,0,0,0)' }], { duration:200, fill:'forwards' });
    const fin = () => { if(!m.isConnected) return; m.remove(); if(luego) luego(); };
    if(!calma) return void setTimeout(fin, regresa()); c.animate([{ opacity:1 }, { opacity:0 }], { duration:160, fill:'forwards' }).onfinish = fin; setTimeout(fin, 240);
  };
  const esc = e => { if(e.key === 'Escape' && !document.querySelector('.du-al, .du-hj')) cierra(); }; document.addEventListener('keydown', esc);
  m.addEventListener('touchmove', e => { if(!e.target.closest('.du-suc-l')) e.preventDefault(); }, { passive:false });
  m.addEventListener('click', e => {
    const b = e.target.closest('button'); if(!b) return void (c.contains(e.target) || cierra());
    if(b.dataset.k === 'nueva') return cierra(() => duSucLista()); if(b.dataset.k === 'editar') return edita(true); if(b.matches('.du-ct-g')) return;
    if(b.dataset.listo) return edita(false); if(b.matches('.du-sus-x')) return duSucQuita(b.parentNode, () => edita(true, true)); if(b.closest('.du-ct')) return duSucNombre(b.closest('.du-ct').dataset.id, () => edita(true, true));
    duSucEntra(b.dataset.id); cierra();
  });
}
/* Agregar sucursal (captura de Shopify "Agregar tienda", 27 dic): hoja con Listo, la lista y un +. El + la crea EN EL MOMENTO, sin pedir nada: la dirección se pone en
   Información de tu tienda y, mientras falte, Tienda digital la enseña como paso pendiente y los clientes no la ven (lo pidió el usuario). Tocar una la elige (etiqueta Elegido); el nombre se cambia en Editar */
const duSiglas = n => { const p = String(n).trim().split(/\s+/); return (p[0][0] + (p.length > 1 ? p[p.length - 1][0] : (p[0][1] || ''))).toUpperCase(); };
const duSucEti = '<em class="du-sus-e">Elegido</em>', duSucDir = s => s.d ? `<small>${escapeHtml(s.d)}</small>` : '';
/* Cambia de sucursal; dice si de verdad cambió */
function duSucVa(id){ const g = duSucs(); if(g.on === id || !g.l.some(x => x.id === id)) return false; g.on = id; if(id !== '1' && !duSucHay(id)) duSucCopia(id); duSucsPon(g); return true; }
/* "Entrando a Sucursal 2" (lo pidió el usuario): pantalla blanca con las bolitas moradas, segundo y medio, cada vez que se cambia o se crea una.
   Lleva sus propias bolitas (duBolas): las de #duCarga a veces no arrancaban en iPhone. Al terminar, la app entra (duArranca) */
let duEntrando = false;
function duSucEntra(id, nueva){
  const x = duSucs().l.find(y => y.id === id); if(!x || duSucs().on === id) return Promise.resolve(false);
  return duCubre(nueva ? 'Creando y entrando a' : 'Entrando a', x.n, () => { duSucVa(id); if(['negocio', 'menu'].includes(currentView)) render(); });
}
/* La misma pantalla para cambiar de sucursal y de usuario. haz() = el cambio, ya con todo tapado */
async function duCubre(dice, quien, haz){
  if(duEntrando) return false; duEntrando = true; const t = document.createElement('div'), calma = duCalma(), op = { duration:160, easing:'ease-out' }; t.className = 'du-entrando' + (quien ? '' : ' neg'); t.setAttribute('role', 'status');
  t.innerHTML = `<div><i></i><span>${escapeHtml(dice)}</span><b>${escapeHtml(quien)}</b></div>`; duTapa(t); document.body.appendChild(t); duBolas(t.querySelector('i')); t.addEventListener('touchmove', e => e.preventDefault(), { passive:false });
  if(!calma) t.animate([{ opacity:0 }, { opacity:1 }], op);
  try{
    const rato = duRato(); await new Promise(ok => setTimeout(ok, 180));      /* el cambio se hace ya tapado */
    haz(); window.scrollTo(0, 0); duTapa(t); await rato;
    if(!calma){ t.firstElementChild.animate([{ opacity:1, transform:'none' }, { opacity:0, transform:'scale(.94)' }], { duration:150, easing:'ease-out', fill:'forwards' }); await new Promise(ok => setTimeout(ok, 140)); }      /* primero se va el letrero */
  }finally{
    if(calma) t.remove(); else{ duArranca(); t.style.pointerEvents = 'none'; const fin = () => t.remove(); t.animate([{ opacity:1 }, { opacity:0 }], { duration:240, easing:'ease-out', fill:'forwards' }).onfinish = fin; setTimeout(fin, 320); }
    duEntrando = false;
  }
  return true;
}
/* Tapa TODO: en iPhone lo fijo no llega detrás de la dirección (se veía la app abajo), así que es parte de la página, más alto que la pantalla. --y es la mitad de lo que se ve */
function duTapa(t){
  const y = window.pageYOffset, hondo = document.documentElement.classList.contains('du-hondo'); t.style.position = hondo ? 'absolute' : 'fixed'; t.style.top = (hondo ? y : 0) - 300 + 'px'; t.style.bottom = hondo ? 'auto' : '-300px';
  t.style.height = hondo ? Math.max(document.documentElement.scrollHeight - y, innerHeight + 240) + 300 + 'px' : 'auto'; t.style.setProperty('--y', 300 + innerHeight / 2 + 'px');
}
/* Lo FIJO (la barra, el pie de las 3 rayitas) crece en su lugar y NO sube desde abajo: si toca la orilla un instante, Safari la deja pintada de blanco.
   La app entra: el encabezado solo aparece (sin moverse), la barra crece y lo de en medio sube y aparece, todo junto. Un transform en algo que lleva cosas fijas adentro las movería de lugar: ahí se anima lo de adentro */
function duArranca(){
  const v = document.getElementById('view'), op = { duration:480, easing:'cubic-bezier(.22,1,.36,1)', fill:'backwards' }, va = (e, y) => e && e.animate([{ opacity:0, transform:y ? `translateY(${y}px)` : 'scale(.86)' }, { opacity:1, transform:'none' }], op);
  { const b = document.querySelector('.app > .topbar'); if(b) b.animate([{ opacity:0 }, { opacity:1 }], op); } va(document.getElementById('vpCelNav'), 0); if(!v) return;
  const fijas = [...v.querySelectorAll('*')].filter(e => getComputedStyle(e).position === 'fixed');
  const entra = (e, n) => { const r = e.getBoundingClientRect(); if(!r.width || r.top > innerHeight) return; if(n < 5 && fijas.some(f => f !== e && e.contains(f))) return [...e.children].forEach(h => entra(h, n + 1)); va(e, fijas.includes(e) && r.bottom > innerHeight / 2 ? 0 : 30); }; [...v.children].forEach(e => entra(e, 0));
}
/* Falta la dirección de la sucursal ELEGIDA (solo esa: Información enseña su dirección y nada más). Tocar el paso abre Información directo, sin cambiar de sucursal ni pantalla de carga (lo pidió el usuario) */
function duSucFaltan(){ const g = duSucs(); return g.l.filter(x => x.id === g.on && !x.d && (x.id !== '1' || g.l.length > 1)); }
function duSucLista(){
  const m = duHoja('Agregar sucursal', '<div class="du-hj-l"><div class="du-hj-m"></div></div>', () => {}, true); if(!m) return; m.classList.add('du-sus');
  const x = m.querySelector('header .x'), l = m.querySelector('.du-hj-m'), b = document.createElement('button'); x.textContent = 'Listo'; x.removeAttribute('aria-label');
  { const g = duSucs(); l.innerHTML = g.l.map(s => `<div class="du-ct" data-id="${escapeHtml(s.id)}"><button type="button" class="du-hj-o"><i class="du-sus-s">${escapeHtml(duSiglas(s.n))}</i><span><b>${escapeHtml(s.n)}</b>${duSucDir(s)}</span>${s.id === g.on ? duSucEti : ''}</button></div>`).join(''); }
  const entra = (id, nueva) => { duSucEntra(id, nueva); setTimeout(() => m.cierra(), 180); };
  l.addEventListener('click', e => { const f = e.target.closest('.du-ct'); if(f) f.dataset.id === duSucs().on ? m.cierra() : entra(f.dataset.id); });
  b.type = 'button'; b.className = 'mas'; b.setAttribute('aria-label', 'Agregar sucursal'); b.innerHTML = DU_PIC.mas; m.querySelector('header').appendChild(b); 
  b.onclick = () => {
    if(duEntrando) return; const g = duSucs(), id = 's' + Date.now().toString(36); let k = g.l.length + 1; while(g.l.some(y => y.n === 'Sucursal ' + k)) k++;
    if(!duSucCopia(id)) return toast('No se pudo copiar el menú', { subtitle:'Tu celular se quedó sin espacio' });
    g.l.push({ id, n:'Sucursal ' + k, d:'' }); duSucsPon(g); entra(id, true);      /* se crea y se entra a ella */
  };
}
function duSucNombre(id, listo){
  const x = duSucs().l.find(y => y.id === id); if(!x) return;
  duHojaDato({ titulo:'Nombre de la sucursal', label:'Nombre de la sucursal', valor:x.n, atr:'maxlength="40" autocomplete="off" autocapitalize="words"', nota:'Tus clientes lo ven al elegir sucursal',
    guarda(i){
      const n = i.value.trim(), g = duSucs(), y = g.l.find(z => z.id === id); if(!y) return; if(!n){ toast('Escribe el nombre de la sucursal'); return false; }
      if(g.l.some(z => z.id !== id && z.n.toLowerCase() === n.toLowerCase())){ toast('Ya tienes una sucursal con ese nombre'); return false; }
      y.n = n; duSucsPon(g); if(['negocio', 'menu'].includes(currentView)) render(); listo();
    } });
}
function duSucQuita(f, listo){
  const id = f.dataset.id, x = duSucs().l.find(y => y.id === id); if(!x || id === '1') return;
  if(MDI.all().some(o => o.suc === id && (o.status === 'nuevo' || o.status === 'confirmado') && !o.saleId)) return toast('Esta sucursal tiene pedidos por cobrar', { subtitle:'Cóbralos o cancélalos antes de eliminarla' });
  duAlerta(`¿Eliminar ${escapeHtml(x.n)}?`, 'Se borra su menú. El de tus otras sucursales y tus pedidos no cambian.', 'Eliminar', () => duSeVa([f], () => {
    const g = duSucs(); g.l = g.l.filter(y => y.id !== id); if(g.on === id) g.on = '1'; duSucsPon(g); duSucBorra(id); if(['negocio', 'menu'].includes(currentView)) render(); listo(); toast('Sucursal eliminada');
  }));
}

/* ---------- Tienda digital: pasos, vacío y botón + (26 dic, lo pidió el usuario con capturas de Shopify) ----------
   Sin configurar: 4 pasos con su círculo: productos, información, datos del menú y diseño (el link NO es un paso: lo pidió el 31 dic; se crea solo al activar, mdActivate, y se cambia en Dominios), SIN dibujos en los pasos. Arriba un banner AZUL con dos menús asomándose (duet/menus) y abajo los 4 pasos, cada uno en su tarjeta con su círculo a un lado. El círculo del paso que sigue se llena y su barrita corre hacia abajo,
   desaparece y vuelve a correr, hasta que se completa. Todo con transform / opacity. */
function duPasosEstado(){
  const c = mdCfg(), b = (currentUser() || {}).business || {}, d = duDiseno(c.du), n = duSucFuera(() => DB.getProducts().filter(p => p.active && !p.demo).length), nom = (b.name || '').trim(), g = duSucs(), suc = g.l.find(x => x.id === g.on) || {};
  /* Información queda lista SOLO con todo: nombre, teléfono y la dirección de la sucursal elegida; mientras, dice qué falta (lo pidió el usuario) */
  const sin = [!nom && 'el nombre', !mdWhatsapp() && 'el teléfono', !(suc.d || '').trim() && (g.l.length > 1 ? 'la dirección de ' + suc.n : 'la dirección')].filter(Boolean);
  return [
    { k:'productos', t:'Agrega productos', s:n ? (n === 1 ? '1 producto en tu menú' : n + ' productos en tu menú') : 'Llena tu menú con tus platillos', ok:n > 0, ir:"duSucPrin(); goTo('products')" },
    { k:'nombre', t:'Información de tu tienda', s:sin.length === 3 ? 'Nombre, teléfono y dirección' : sin.length ? 'Falta ' + sin.join(' y ') : nom, ok:!sin.length, ir:'openBusinessForm()' },
    { k:'datos', t:'Datos del menú', s:dmFalta() ? c.delivery.on === null ? 'Cómo entregas, cómo te pagan y tu horario' : 'Falta completar tus pagos' : dmResumen(), ok:!dmFalta(), ir:'dmDatosAbre()' },
    { k:'diseno', t:'Diseña tu tienda', s:d ? c.active ? d.name : 'Falta activar ' + d.name : 'Elige cómo se verá tu menú', ok:!!d && c.active, ir:d ? `duAbrir('${d.id}')` : "goTo('inicio')" }
  ];
}
/* el aro que se va llenando en el paso que sigue: UNA sola línea (antes eran dos mitades y se veía la unión) */
const DU_ARO = '<svg class="va" viewBox="0 0 34 34"><circle cx="17" cy="17" r="15.5" pathLength="100"/></svg>';
function duPasosHTML(){
  const l = duPasosEstado(), sigue = l.findIndex(x => !x.ok);
  return `<section class="du-pas du-pas-4"><header><div><h2>Prepara tu tienda</h2><p>${l.filter(x => x.ok).length} de ${l.length} pasos listos</p><span aria-hidden="true">${l.map(x => `<i${x.ok ? ' class="ok"' : ''}></i>`).join('')}</span></div>${['m1', 'm0'].map(n => `<img src="duet/menus/${n}.webp?v=1" alt="" width="360" height="696" decoding="sync">`).join('')}</header>
    <ol>${l.map((x, i) => duPasoLi(x, i, i === sigue, false, !x.ok && i > sigue)).join('')}</ol></section>`;
}
/* cerrado: van UNO POR UNO, no se puede brincar al que sigue sin terminar el anterior (lo pidió el usuario) */
function duPasoCerrado(){ const l = duPasosEstado(), i = l.findIndex(x => !x.ok); toast('Primero termina el paso ' + (i + 1), { subtitle:l[i].t }); }
function duPasoLi(x, i, va, solo, cerrado){
  return `<li class="${x.ok ? 'ok' : va ? 'va' : cerrado ? 'no' : ''}" data-paso="${x.k}"><i class="du-aro" aria-hidden="true">${DU_ARO}<b>${x.ok ? DU_PIC.si : solo ? '!' : i + 1}</b></i>${i < 3 && !solo ? '<i class="du-hilo" aria-hidden="true"></i>' : ''}
      <button type="button" onclick="${cerrado ? 'duPasoCerrado()' : x.ir}"${cerrado ? ' aria-disabled="true"' : ''} aria-label="${solo ? '' : `Paso ${i + 1}: `}${x.t}. ${x.ok ? 'Listo' : 'Pendiente'}"><span><b>${x.t}</b><small>${escapeHtml(x.s)}</small></span></button></li>`;
}
function duTiendaHTML(){
  const hay = MDI.all(), curso = hay.some(o => ['nuevo', 'pendiente'].includes(mdiStage(o).id));
  if(!mdCfg().active) return duPasosHTML() + (curso ? mdiSectionHTML() : '');
  const alto = `<header class="du-tt-b"><h2>Tienda digital</h2><button type="button" onclick="mdShareLink()" aria-label="Compartir tu Tienda digital">${icon('share')}</button><button type="button" onclick="mdSetCfgVisible(true)" aria-label="Configuración de la Tienda digital">${icon('gear')}</button><button type="button" onclick="duPedidoNuevo()" aria-label="Crear pedido">${DU_PIC.mas}</button></header>`;
  /* Ya activa y con una sucursal sin dirección: el paso vuelve a salir pendiente arriba de los pedidos */
  const falta = alto + (duSucFaltan().length ? `<section class="du-pas du-pas-1"><ol>${duPasoLi(duPasosEstado().find(x => x.k === 'nombre'), 0, true, true)}</ol></section>` : '');
  if(hay.length) return falta + mdiSectionHTML();
  mdiMigrate(); try{ MdiCloud.soon(); }catch(e){}
  return `${falta}${typeof mdiCloudStatusHTML === 'function' ? mdiCloudStatusHTML() : ''}<section class="du-prs du-pr-cero du-ti-cero"><h2>Recibe tu primer pedido</h2><p>Comparte el link de tu tienda y aquí te llegarán los pedidos de tus clientes</p>
    <button type="button" class="btn primary block" onclick="mdShareLink()">Compartir mi tienda</button></section>`;
}
/* El + de arriba abre DIRECTO Crear pedido y sale SOLO con la tienda activa: preparándola no hay ningún botón arriba (lo pidió el usuario). Venta rápida (un monto) se queda programada pero sin acceso */
function duSoloRapida(){ return cart.length > 0 && cart.every(l => l.rapida); }      /* una venta rápida que no se cobró */
/* "Dominio" = el nombre que lleva su link (public_menus.id, único entre todas las tiendas). Nunca con "_": separa a las sucursales */
const duDomLimpia = t => String(t || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+/, '').slice(0, 30);
async function duDominioGuarda(v, m){
  const ok = m.querySelector('header .ok'); if(ok.disabled) return; if(v.length < 4) return toast('Escribe al menos 4 letras');
  if(v !== mdCfg().id){
    ok.disabled = true; ok.textContent = 'Revisando…'; const r = await dmrFetch(v); if(!m.isConnected) return; ok.disabled = false; ok.textContent = 'Guardar';
    if(r.status === 'ok') return toast('Ese nombre ya lo usa otra tienda', { subtitle:'Prueba con otro' });
    if(r.status === 'error') return toast('No se pudo revisar', { subtitle:'Revisa tu internet e inténtalo otra vez' });
  }
  const c = mdCfg(); c.id = v; mdSaveCfg(c); m.cierra(); render(); toast('Dominio guardado');
}
function duActivar(){
  const c = mdCfg();
  if(c.payments.transfer === null){ c.payments.transfer = false; mdSaveCfg(c); }      /* empieza sin transferencia; se cambia en la ruedita */
  mdActivate();                                                 /* sin Premium abre su portada (vendo-premium.js) */
  if(mdCfg().active && currentView !== 'activa') goTo('menu');
}

/* ---------- Historial de pedidos (captura de Shopify, sin pastillas, filtros, + ni "…"): "<" y el nombre en medio como Cuenta, buscador con las 2 flechitas (ordenar)
   y los pedidos por día. Ya no vive en Estadísticas. Se buscan todas las fechas; también se puede escribir la fecha ("24 dic") ---------- */
const DU_ORD = { nuevo:'Más recientes', viejo:'Más antiguos', mayor:'Mayor total', menor:'Menor total' };
const DU_FLE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 19.500V5M3.700 9.200 8 4.900l4.300 4.300M16 4.500V19M11.700 14.800l4.300 4.300 4.300-4.300"/></svg>';
function duHistorial(){ duEmpuja('du-entra', () => goTo('history')); }
function duHistOrden(e){ duMenu(e, Object.keys(DU_ORD).map(k => ({ n:DU_ORD[k], si:du.ord === k, ir:() => { du.ord = k; renderHistoryList(); window.scrollTo(0, 0); } }))); }
const duDia = f => { const d = new Date(f), h = new Date(), n = Math.round((new Date(h.getFullYear(), h.getMonth(), h.getDate()) - new Date(d.getFullYear(), d.getMonth(), d.getDate())) / 864e5); return n === 0 ? 'Hoy' : n === 1 ? 'Ayer' : `${d.getDate()} de ${d.toLocaleDateString('es-MX', { month:'long' })}${d.getFullYear() === h.getFullYear() ? '' : ' de ' + d.getFullYear()}`; };
function duHistFila(x){
  const a = x.__abono, f = new Date(x.date), dinero = ['mayor', 'menor'].includes(du.ord), dia = duDia(x.date); let t = '';
  if(!dinero && dia !== du.hDia){ du.hDia = dia; t = `<h3>${dia}</h3>`; }
  const ret = !a && saleIsReturn(x), it = a ? [] : (x.items || []).filter(i => i.name !== 'Envío a domicilio'), n = it.reduce((q, i) => q + (i.unit === 'kg' ? 1 : Math.abs(+i.qty || 0)), 0);
  const eti = (a || x).cancelled ? 'Cancelado' : ret ? 'Devolución' : !a && (x.paymentMethod === 'credito' || x.credit > 0) ? 'Fiado' : '';
  const datos = [dinero ? dia.replace(/ de (.{3})\w*/, ' $1').replace(' de ', ' ') : f.toLocaleTimeString('es-MX', { hour:'numeric', minute:'2-digit' }), a ? a.customerName : `${fmtQty(n)} ${n === 1 ? 'artículo' : 'artículos'}`, a ? paymentOf(a.method).name : !x.simple || x.origin === 'menu' ? serviceOf(x.serviceType).name : ''].filter(Boolean);
  return `${t}<button type="button" class="du-hi-f${(a || x).cancelled ? ' no' : ''}" onclick="${a ? `openPaymentDetail('${a.id}', false, true)` : `openSaleDetail('${x.id}')`}"><span class="du-hi-t"><span><b>${a ? 'Abono' : ret && x.folio ? escapeHtml(x.folio) : orderNumberLabel(x.number)}</b><b>${formatMoney(a ? a.amount : x.total)}</b></span>${eti ? `<em>${eti}</em>` : ''}<small>${datos.map(d => `<i>${escapeHtml(d)}</i>`).join('')}</small></span></button>`;
}
{ const cel = () => vpCasa() === 'inicio' && currentView === 'history';
  const s0 = window.renderHistoryShell, l0 = window.renderHistoryList, f0 = window.renderSaleRow;
  window.renderSaleRow = renderSaleRow = function(x){ return cel() ? duHistFila(x) : f0.apply(this, arguments); };
  window.renderHistoryShell = renderHistoryShell = function(){
    if(!cel()) return s0.apply(this, arguments);
    return `<section class="du-prs du-hi"><div class="du-pr-fijo"><div class="du-pr-busca"><span>${DU_IC.lupa}</span><input type="search" id="historySearch" placeholder="Buscar" aria-label="Buscar pedidos" autocomplete="off" enterkeyhint="search" value="${escapeHtml(historyFilters.search)}" oninput="onHistorySearch(this.value); duProdSube()"><button type="button" class="du-hi-o" onclick="duHistOrden(event)" aria-label="Ordenar">${DU_FLE}</button></div></div>
      <div id="historyList"></div><div class="du-hi-b" aria-hidden="true"></div></section>`;
  };
  window.renderHistoryList = renderHistoryList = function(){
    if(!cel()) return l0.apply(this, arguments);
    const c = document.getElementById('historyList'); if(!c) return;
    const q = historyFilters.search.trim(), w = saleNorm(q).split(/\s+/), enFecha = x => { const d = new Date(x.date), t = saleNorm(`${duDia(x.date)} ${d.getDate()} ${d.toLocaleDateString('es-MX', { month:'long', year:'numeric' })}`); return w.every(p => t.split(/\s+/).some(y => /^\d+$/.test(p) ? y === p : y.startsWith(p))); };
    const todos = visibleSales().concat(histAbonos()), l = todos.filter(x => (x.__abono ? histAbonoMatch(x) : matchesHistoryFilters(x)) || (q && enFecha(x)));
    const v = x => x.__abono ? +x.__abono.amount || 0 : +x.total || 0, k = du.ord, t = x => +new Date(x.date); l.sort(k === 'viejo' ? (a, b) => t(a) - t(b) : k === 'mayor' ? (a, b) => v(b) - v(a) || t(b) - t(a) : k === 'menor' ? (a, b) => v(a) - v(b) || t(b) - t(a) : (a, b) => t(b) - t(a));
    du.hDia = '';
    c.innerHTML = l.length ? histFirstPage(l) : `<div class="empty-state"><div class="empty-title">${q ? 'Sin resultados' : 'Aún no hay pedidos'}</div><div class="empty-text">${q ? `No hay pedidos que coincidan con “${escapeHtml(q)}”.` : 'Los pedidos que cobres aparecerán aquí.'}</div></div>`;
    histWatchMore();
  };
}
du.ord = 'nuevo';

/* ---------- Un pedido del Historial (captura de Shopify): arriba "<" y la pastilla Imprimir | Compartir; número, estado y fecha; el ticket EN IMAGEN (la misma que se comparte) y Cancelar ---------- */
VP_TOPNAMES.pedido = ' ';
const duVentaDe = id => DB.getSales().find(s => s.id === id);
/* La imagen se dibuja antes de entrar, para que ya venga puesta en la animación */
async function duTicketImg(s){
  const k = JSON.stringify([s.id, s.cancelled, (s.returns || []).length]); if(du.tk && du.tk.k === k) return du.tk;
  const b = await tkRenderImage(Object.assign(ticketImageSpec(s), { limpio:true })), i = new Image(), u = i.src = URL.createObjectURL(b); try{ await i.decode(); }catch(e){}
  if(du.tk) URL.revokeObjectURL(du.tk.u); return du.tk = { k, id:s.id, u, w:i.naturalWidth, h:i.naturalHeight };
}
function duVentaHTML(){
  const s = duVentaDe(du.venta); if(!s){ setTimeout(() => { if(currentView === 'pedido') duVentaSale(); }); return '<section class="du-ve"></section>'; }
  const ret = saleIsReturn(s), f = new Date(s.date), tk = du.tk && du.tk.id === s.id ? du.tk : null, cancela = !ret && !s.cancelled && can('cancelarVentas') && !(s.returns || []).length;
  const eti = s.cancelled ? 'Cancelado' : ret ? 'Devolución' : s.paymentMethod === 'credito' || s.credit > 0 ? 'Fiado' : 'Pagado';
  const datos = [`${f.toLocaleDateString('es-MX', { day:'numeric', month:'short', year:'numeric' })} a las ${f.toLocaleTimeString('es-MX', { hour:'numeric', minute:'2-digit' })}`, s.origin === 'menu' ? 'Tienda digital' : s.simple ? '' : serviceOf(s.serviceType).name].filter(Boolean).join(' • ');
  if(!(tk && tk.k === JSON.stringify([s.id, s.cancelled, (s.returns || []).length]))) duTicketImg(s).then(t => { const i = document.querySelector('.du-ve-t img'); if(i && du.venta === t.id){ i.width = t.w; i.height = t.h; i.src = t.u; i.hidden = false; } }).catch(() => { const c = document.querySelector('.du-ve-t'); if(c) c.innerHTML = ticketHTML(s); });
  return `<section class="du-ve"><h1><span>${ret && s.folio ? escapeHtml(s.folio) : orderNumberLabel(s.number)}</span><em>${eti}</em></h1><p>${escapeHtml(datos)}</p>
    <div class="du-ve-t"><img alt="${escapeHtml(ticketPlainText(s).replace(/\*/g, ''))}" decoding="sync" ${tk ? `src="${tk.u}" width="${tk.w}" height="${tk.h}"` : 'hidden'}></div>
    ${cancela ? `<button type="button" onclick="duVentaPregunta(() => cancelSale('${s.id}'))">Cancelar pedido</button>` : ''}${s.cancelled && isOwner() ? `<button type="button" onclick="duVentaPregunta(() => deleteSale('${s.id}'))">Eliminar del historial</button>` : ''}</section>`;
}
EXTRA_VIEWS.pedido = duVentaHTML;
/* Las mismas funciones de siempre para cancelar / eliminar, pero preguntan con el cuadro nuevo (duAlerta) */
function duVentaPregunta(hazlo){
  const antes = window.askConfirm;
  window.askConfirm = askConfirm = (o, si) => {
    const alInv = /cnRestock/.test(o.extraHTML || ''); let m = null;
    duAlerta(o.title.replace('la venta #', 'el pedido #').replace('esta venta', 'este pedido'), o.text.replace('como cancelada', 'como cancelado') + (alInv ? `<label class="du-ck"><input type="checkbox" id="cnRestock" checked><i>${DU_PIC.si}</i><span>Regresar los productos al inventario</span></label>` : ''), o.ok.replace('venta', 'pedido'), () => si(m), 'Volver'); m = document.querySelector('.du-al');
  };
  try{ hazlo(); }finally{ window.askConfirm = askConfirm = antes; }
}
/* Regresa al Historial justo a donde iba */
function duVentaSale(){ goTo('history'); while(histPending.length && document.documentElement.scrollHeight < du.hY + innerHeight + 200) histAppendMore(); window.scrollTo(0, du.hY || 0); }
{ const antes = window.openSaleDetail;
  window.openSaleDetail = openSaleDetail = function(id){
    const s = duVentaDe(id); if(vpCasa() !== 'inicio' || currentView !== 'history' || document.querySelector('#modal-layer .modal-sheet') || !s || !canSeeSale(s)) return antes.apply(this, arguments);
    if(du.ventaVa) return; du.ventaVa = true; let ya = false; du.hY = window.pageYOffset;
    const entra = () => { if(ya) return; ya = true; du.ventaVa = false; if(currentView !== 'history') return; du.venta = id; lastTicketSale = s; duEmpuja('du-entra', () => goTo('pedido')); };
    duTicketImg(s).then(entra, entra); setTimeout(entra, 450);
  };
}

const DU_SUAVE = 'cubic-bezier(.22,1,.36,1)';
/* Las secciones y subsecciones cambian DE GOLPE, sin animación (29 dic, lo pidió el usuario; antes todo entraba de lado).
   Solo las ventas del Historial entran de izquierda a derecha al elegir otras fechas. */
/* La orilla de abajo (donde va la dirección de Safari). Safari solo se entera del color nuevo si la pieza es NUEVA */
function duPiso(){
  const v = document.getElementById('duAbajo'); if(v) v.remove();
  const n = document.createElement('div'); n.id = 'duAbajo'; document.body.appendChild(n); return n;
}
/* Quita lo morado de la carga (du-carga-pre, en index.html) cuando la pantalla YA está lista: así nunca se ve otra antes */
/* La pantalla se enseña hasta que ya está la letra (máx. 1.2 s): si no, salía con la del celular, más ancha, y luego se hacía chica */
let duLetra = vpCasa() !== 'inicio' || !document.fonts; if(!duLetra){ const ya = () => { duLetra = true; }; Promise.all([400, 600].map(n => document.fonts.load(n + ' 16px Instrument'))).then(ya, ya); setTimeout(ya, 1200); }
/* AL RECARGAR se queda en la sección donde estaba y a la misma altura (30 dic, lo pidió). Es de esta pestaña (sessionStorage): al cerrarla o al iniciar sesión se abre en su tienda, como siempre */
const DU_VK = ['sec', 'dis', 'disDe', 'deNeg', 'deCat', 'deIa', 'cli', 'deCli', 'us', 'venta', 'domDe', 'planK', 'planDe', 'deCob', 'pw', 'pwDe', 'ind', 'pag', 'volver', 'dmDe', 'impDe', 'dmTar', 'deFin', 'deAvisos', 'prof', 'ys'];
function duVistaGuarda(){
  if(!AUTH.isLogged()) try{ return sessionStorage.removeItem('du_vista'); }catch(e){ return; }
  if(!duVistaPon.ya || vpCasa() !== 'inicio' || document.body.classList.contains('auth-open') || document.body.classList.contains('dm-mode')) return;
  const d = {}; DU_VK.forEach(k => { if(du[k] !== undefined && du[k] !== null) d[k] = du[k]; }); try{ sessionStorage.setItem('du_vista', JSON.stringify({ v:currentView, d, y:Math.round(window.pageYOffset) })); }catch(e){}
}
function duVistaPon(){
  let x = null, v = null; try{ x = JSON.parse(sessionStorage.getItem('du_vista') || 'null'); v = sessionStorage.getItem('du_vuelve'); ['du_vista', 'du_vuelve'].forEach(k => sessionStorage.removeItem(k)); }catch(e){}
  if(currentView !== vpInicia() || /^#\w/.test(location.hash) || /[?&](pago|seccion|stripe)=/.test(location.search)) return; if(!x || (v && x.v !== v)) return void (DU_NUEVA.includes(v) && goTo(v));      /* du_vuelve: se actualizó sola (duNueva) */
  /* Las que se llenan paso por paso regresan a la pantalla de donde se abren */
  v = { pago:'plan', portada:'menu', horario:'account' }[x.v] || x.v; Object.assign(du, x.d); if(v === currentView || !DU_VISTAS.includes(v)) return void window.scrollTo(0, x.y || 0);
  if(v === 'diseno') du.di = duDiNuevo(); du.lado = true; try{ goTo(v); }finally{ du.lado = false; } if(x.d.prof) du.prof = x.d.prof; if(x.d.ys) du.ys = x.d.ys; if(x.y && currentView !== 'inicio'){ window.scrollTo(0, x.y); requestAnimationFrame(() => window.scrollTo(0, x.y)); }
}
window.addEventListener('pagehide', duVistaGuarda); document.addEventListener('visibilitychange', () => { if(document.hidden) duVistaGuarda(); });
function duCargaFin(){
  const c = document.documentElement.classList;
  if(!c.contains('du-carga')) return true;
  const acceso = document.body.classList.contains('auth-open');
  if(c.contains('vp-cargando') || !duLetra || window.__duEspera || !(acceso || (AUTH.isLogged() && document.getElementById('view').firstElementChild))) return false;
  if(!acceso) duVistaPon(); duVistaPon.ya = true;
  c.remove('du-carga'); try{ sessionStorage.removeItem('vp_intento'); }catch(e){} { const p = document.querySelectorAll('#duCarga > :is(p, button)'); p.forEach(x => x.remove()); } if(!acceso) duEntraSec(); duPiso();                              /* negro hasta la dirección mientras carga; luego del color de la sección */
  return true;
}
/* Link de una sección compartida (?seccion=…): se abre al terminar de cargar, también si primero tuvo que iniciar sesión */
try{ const x = new URLSearchParams(location.search).get('seccion'); if(x){ sessionStorage.setItem('du_sec', x); history.replaceState(history.state, '', location.pathname + location.hash); } }catch(e){}
function duCargaEspera(){
  if(!duCargaFin()) return void setTimeout(duCargaEspera, 50);
  try{ const x = sessionStorage.getItem('du_sec'); if(x && AUTH.isLogged() && currentView === vpInicia()){ sessionStorage.removeItem('du_sec'); duVer(x); } }catch(e){}
}

/* ---------- Un diseño por dentro ----------
   Es una SUBSECCIÓN normal (vista `diseno`): entra de lado como las demás y la página se desliza, así en iPhone se ve por detrás de la dirección.
   Se probó con un círculo azul y creciendo desde el celular que se tocaba (cuadro fijo: Safari le ponía una franja blanca abajo) y no le gustaron */
const duDiNuevo = () => ({ ed:false, mios:false, mesa:false, full:false, ok:false, h:['{}'], i:0, sel:null, junta:'' });
function duAbrir(id){
  const d = duDiseno(id); if(!d || currentView === 'diseno') return; if(!d.m) return czAbrir(id);
  du.dis = id; du.di = duDiNuevo(); du.disDe = ['seccion', 'menu', 'wajustes'].includes(currentView) ? currentView : 'inicio'; du.sinBarra = true; duEmpuja('du-entra', () => { goTo('diseno'); window.scrollTo(0, 0); }); du.sinBarra = false;
  const s = du.di; setTimeout(() => { const w = du.di === s && document.querySelector('#view .du-di-v:not(.ya) > .du-di-w'); if(w) duBolas(w); }, 1300);      /* con mal internet: las bolitas mientras llega */
}
VP_TOPNAMES.diseno = 'Diseño';
/* Video del usuario: el diseño completo se desliza DENTRO de su cuadro (esquinas RECTAS, sin orillas redondas) y abajo el botón a lo ancho, siempre quieto. "Usar este diseño" (duUsa, vendo-menu.js) */
EXTRA_VIEWS.diseno = () => {
  const d = duDiseno(du.dis) || DU_YA[0]; VP_TOPNAMES.diseno = d.name;
  return `<section class="du-di" data-morph-keep="di-${d.id}"><div class="du-di-b"></div><div class="du-di-e" hidden></div><aside class="du-di-l" aria-label="Opciones para editar"></aside><div class="du-di-v" role="region" aria-label="${escapeHtml(d.name)}"><iframe src="menus/d${d.m}.html?v=6967c22" title="${escapeHtml(d.name)}" onload="duDiListo(this)"></iframe><div class="du-di-w" aria-hidden="true"></div></div><div class="du-di-z">${duUsaB(d.id)}</div></section>`;
};

/* ---------- PANTALLA COMPLETA de un diseño (30 dic, lo pidió el usuario) ----------
   Arriba a la izquierda OJO (ver) | LÁPIZ (editar). Con el lápiz se toca un texto, una foto o un color y se cambia ahí mismo; flechas para retroceder y avanzar.
   A la derecha: productos de prueba o los suyos, y verlo como link (a domicilio / recoger) o como QR de mesa (comer aquí).
   El menú va en su cuadro (menus/dNN.html) y se maneja con window.MENU (menus/m.js). Lo editado se guarda por diseño en mesa_du_menus: { m01:{ t:{texto:nuevo}, i:{foto:nueva}, c:{color:nuevo} } }.
   Nada va `fixed` y el cuadro NO se vuelve a crear al entrar o salir, para no perder lo que se estaba viendo */
const DU_MEN = 'mesa_du_menus';
const DU_DIC = { pant:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 3H5a2 2 0 0 0-2 2v3M21 8V5a2 2 0 0 0-2-2h-3M3 16v3a2 2 0 0 0 2 2h3M16 21h3a2 2 0 0 0 2-2v-3"/></svg>',
  ret:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 14 4 9l5-5"/><path d="M4 9h10.500a5.500 5.500 0 0 1 0 11H11"/></svg>',
  ava:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 14 5-5-5-5"/><path d="M20 9H9.500a5.500 5.500 0 0 0 0 11H13"/></svg>',
  x:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg>',
  ab:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>',
  asa:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round" aria-hidden="true"><path d="M5 9h14M5 15h14"/></svg>',
  si:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>' };
/* la foto de la portada cambió de nombre (2 ene): la que el negocio ya había puesto ahí se queda */
function duMenTodo(){ try{ const g = JSON.parse(localStorage.getItem(DU_MEN) || '{}'); if(!g || typeof g !== 'object' || Array.isArray(g)) return {}; [['m28', 'f/mesa2', 'f/mar'], ['m11', 'f/b7', 'f/macr']].forEach(([m, de, a]) => { const i = g[m] && g[m].i; if(i && i[de] !== undefined){ if(i[a] === undefined) i[a] = i[de]; delete i[de]; } }); return g; }catch(e){ return {}; } }
const duDiCaja = () => document.querySelector('.du-di-v');
const duDiM = () => { try{ const f = duDiCaja().querySelector('iframe'), M = f.contentWindow.MENU; return M && M.listo ? M : null; }catch(e){ return null; } };
/* Lo que el negocio ya puso en EatShop: su horario (Datos del menú) y el alfiler de su dirección */
function duDiHor(){
  const c = mdCfg(), k = x => x.open ? x.from + x.to : 'x', L = []; if(!dmConHoras(c)) L.push(['Todos los días', 'Abierto']);
  else{ const d = dmDias(c); HRS_ORDER.forEach(n => { const g = L[L.length - 1]; if(g && g.k === k(d[n])){ g.b = n; g.n++; } else L.push({ k:k(d[n]), a:n, b:n, n:1, t:d[n].open ? hrsRange(d[n]) : 'Cerrado' }); }); L.forEach((g, i) => { L[i] = [g.n === 7 ? 'Todos los días' : g.n === 1 ? HRS_DAYS[g.a] : HRS_DAYS[g.a] + (g.n === 2 ? ' y ' : ' a ') + HRS_DAYS[g.b].toLowerCase(), g.t]; }); }
  return L.concat(dmEspVivos(c).slice(0, 3).map(y => [y.b ? dmFechaTxt(y.a, 1) + ' al ' + dmFechaTxt(y.b, 1) : dmFechaTxt(y.a), y.open ? hrsRange(y) : 'Cerrado']));
}
function duDiHoyAbre(){ const c = mdCfg(), k = dayKey(new Date()), e = dmEspVivos(c).find(y => k >= y.a && k <= (y.b || y.a)), x = e || (dmConHoras(c) ? dmDias(c)[new Date().getDay()] : null); return !x ? 'Abierto todos los días' : !x.open ? 'Hoy está cerrado' : x.from === x.to ? 'Hoy abierto 24 horas' : 'Hoy abierto de ' + hrsFmt(x.from) + ' a ' + hrsFmt(x.to); }
function duDiPin(){ const b = bizData().ubicacion || {}, d = mdCfg().delivery || {}, p = mdValidLatLng(b.lat, b.lng) || mdValidLatLng(d.lat, d.lng); return p ? { lat:p.lat, lng:p.lng } : {}; }
function duDiListo(f){
  const s = du.di, id = du.dis, v = f.parentNode, quita = () => { if(document.documentElement.classList.contains('du-vt')) return setTimeout(quita, 40); v.classList.add('ya'); }; let M = null;      /* aparece suave cuando la pantalla ya llegó; sin portada antes (se veía una cosa, se quitaba y salía otra) */ try{ M = f.contentWindow.MENU; }catch(e){} if(!s) return;
  if(!M) return setTimeout(quita, 300);
  const va = () => {
    if(du.di !== s) return; const g = duMenTodo()[id]; M.tel = mdWhatsapp() || ''; M.neg({ dir:(bizData().address || '').trim(), nombre:(bizData().name || '').trim(), logo:duDiSrc(bizData().logo), hor:duDiHor(), hoy:duDiHoyAbre(), sucs:duSucs().l.map(x => ({ n:x.n, d:(x.d || '').trim() })), ...duDiPin() }); M.fija(s.full); M.tecla = () => { if(du.di === s && window.scrollY) window.scrollTo({ top:0, behavior:duCalma() ? 'auto' : 'smooth' }); }; M.toca = duDiToca; M.fuera = () => { if(du.di !== s || !s.ed || !s.sel) return false; duDiFin(); return true; }; M.cambio = () => { if(du.di !== s || !s.ed) return; s.sel = null; duDiPinta(); }; M.piso = c => { const x = document.querySelector('.du-di'); if(x) x.style.setProperty('--piso', c); duDiTono(); };
    const sale = () => { if(du.di !== s) return; s.ok = true; M.mira(); quita(); duDiPinta(); }; if(g){ s.h = [JSON.stringify(g)]; s.i = 0; M.ver(g).then(sale, sale); } else sale(); if(document.documentElement.classList.contains('du-hondo')) duLetrasPon(f); };
  if(M.listo) va(); else{ M.alListo = va; setTimeout(quita, 9000); }
}
function duDiPinta(solo){
  const s = du.di, b = document.querySelector('.du-di-b'), e = document.querySelector('.du-di-e'); if(!s || !b || !e) return; const puede = can('gestionarProductos');
  const x = `${puede ? `<div class="du-di-m" role="group" aria-label="Ver o editar"><button type="button" aria-pressed="${!s.ed}" onclick="duDiModo(false)" aria-label="Ver">${icon('eye')}</button><button type="button" aria-pressed="${s.ed}" onclick="duDiModo(true)" aria-label="Editar">${icon('edit')}</button></div>` : ''}${s.ed ? `<div class="du-di-u"><button type="button" onclick="duDiVa(-1)" ${s.i ? '' : 'disabled'} aria-label="Retroceder un cambio">${DU_DIC.ret}</button><button type="button" onclick="duDiVa(1)" ${s.i < s.h.length - 1 ? '' : 'disabled'} aria-label="Avanzar un cambio">${DU_DIC.ava}</button></div>` : ''}<span></span><button type="button" class="du-di-q" onclick="duDiQue(event)" aria-label="Qué productos y cómo se ve">${s.mios ? 'Míos' : 'Prueba'}${DU_DIC.ab}</button><button type="button" class="du-di-x" onclick="duDiSale()" aria-label="Salir de pantalla completa">${DU_DIC.x}</button>`;
  if(b._x !== x){ b._x = x; b.innerHTML = x; }
  if(solo) return; const z = s.sel, t = s.ed && z && z.t === 't', k = t ? z.k : '';
  /* El texto se escribe ARRIBA, encima de los botones: nada se recorre y en iPhone el teclado no mueve la página. Con el mismo texto no se vuelve a hacer (se cerraría el teclado) */
  if(e._k !== k){ e._k = k; e.hidden = !t; e.innerHTML = t ? `<form onsubmit="duDiFin();return false"><input type="search" id="duDiT" value="${escapeHtml(z.v)}" maxlength="180" enterkeyhint="done" autocomplete="off" aria-label="Texto" oninput="duDiEscribe(this.value)">${z.z || z.q ? `<button type="button" class="du-di-tb" onclick="duDiTira()" aria-label="Eliminar este texto">${DU_DII.borra}</button>` : ''}<button type="submit" class="du-di-ok" aria-label="Listo">${DU_DIC.si}</button></form>` : ''; }
  duDiLado();
}

/* ---------- El lápiz: el menú se hace chico y lo blanco queda ARRIBA y a la DERECHA con todo lo que se puede cambiar (30 dic, lo pidió el usuario) ----------
   s.p = qué enseña el panel: '' (las opciones) · mas (secciones) · banner · texto · letras · colores · letra (la de un solo texto). Al tocar algo del menú (s.sel) salen sus opciones.
   El menú NO se vuelve a acomodar: su cuadro mide lo mismo de ancho que siempre y solo se achica con `scale` (duDiMide). Cada cambio es un paso de s.h, así las flechas lo deshacen */
const DU_DIP = d => `<svg viewBox="0 0 256 256" fill="currentColor" aria-hidden="true"><path d="${d}"/></svg>`;
const DU_DII = {
  banner:DU_DIP('M216,40H40A16,16,0,0,0,24,56V200a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A16,16,0,0,0,216,40Zm0,16V158.75l-26.07-26.06a16,16,0,0,0-22.63,0l-20,20-44-44a16,16,0,0,0-22.62,0L40,149.37V56ZM40,172l52-52,80,80H40Zm176,28H194.63l-36-36,20-20L216,181.38V200ZM144,100a12,12,0,1,1,12,12A12,12,0,0,1,144,100Z'),
  texto:DU_DIP('M208,56V88a8,8,0,0,1-16,0V64H136V192h24a8,8,0,0,1,0,16H96a8,8,0,0,1,0-16h24V64H64V88a8,8,0,0,1-16,0V56a8,8,0,0,1,8-8H200A8,8,0,0,1,208,56Z'),
  letras:DU_DIP('M87.24,52.59a8,8,0,0,0-14.48,0l-64,136a8,8,0,1,0,14.48,6.81L39.9,160h80.2l16.66,35.4a8,8,0,1,0,14.48-6.81ZM47.43,144,80,74.79,112.57,144ZM200,96c-12.76,0-22.73,3.47-29.63,10.32a8,8,0,0,0,11.26,11.36c3.8-3.77,10-5.68,18.37-5.68,13.23,0,24,9,24,20v3.22A42.76,42.76,0,0,0,200,128c-22.06,0-40,16.15-40,36s17.94,36,40,36a42.73,42.73,0,0,0,24-7.25,8,8,0,0,0,16-.75V132C240,112.15,222.06,96,200,96Zm0,88c-13.23,0-24-9-24-20s10.77-20,24-20,24,9,24,20S213.23,184,200,184Z'),
  colores:DU_DIP('M200.77,53.89A103.27,103.27,0,0,0,128,24h-1.07A104,104,0,0,0,24,128c0,43,26.58,79.06,69.36,94.17A32,32,0,0,0,136,192a16,16,0,0,1,16-16h46.21a31.81,31.81,0,0,0,31.2-24.88,104.43,104.43,0,0,0,2.59-24A103.28,103.28,0,0,0,200.77,53.89Zm13,93.71A15.89,15.89,0,0,1,198.21,160H152a32,32,0,0,0-32,32,16,16,0,0,1-21.31,15.07C62.49,194.3,40,164,40,128a88,88,0,0,1,87.09-88h.9a88.35,88.35,0,0,1,88,87.25A88.86,88.86,0,0,1,213.81,147.6ZM140,76a12,12,0,1,1-12-12A12,12,0,0,1,140,76ZM96,100A12,12,0,1,1,84,88,12,12,0,0,1,96,100Zm0,56a12,12,0,1,1-12-12A12,12,0,0,1,96,156Zm88-56a12,12,0,1,1-12-12A12,12,0,0,1,184,100Z'),
  borra:DU_DIP('M216,48H176V40a24,24,0,0,0-24-24H104A24,24,0,0,0,80,40v8H40a8,8,0,0,0,0,16h8V208a16,16,0,0,0,16,16H192a16,16,0,0,0,16-16V64h8a8,8,0,0,0,0-16ZM96,40a8,8,0,0,1,8-8h48a8,8,0,0,1,8,8v8H96Zm96,168H64V64H192ZM112,104v64a8,8,0,0,1-16,0V104a8,8,0,0,1,16,0Zm48,0v64a8,8,0,0,1-16,0V104a8,8,0,0,1,16,0Z'),
  sube:DU_DIP('M205.66,117.66a8,8,0,0,1-11.32,0L136,59.31V216a8,8,0,0,1-16,0V59.31L61.66,117.66a8,8,0,0,1-11.32-11.32l72-72a8,8,0,0,1,11.32,0l72,72A8,8,0,0,1,205.66,117.66Z'),
  baja:DU_DIP('M205.66,149.66l-72,72a8,8,0,0,1-11.32,0l-72-72a8,8,0,0,1,11.32-11.32L120,196.69V40a8,8,0,0,1,16,0V196.69l58.34-58.35a8,8,0,0,1,11.32,11.32Z'),
  izq:DU_DIP('M32,64a8,8,0,0,1,8-8H216a8,8,0,0,1,0,16H40A8,8,0,0,1,32,64Zm8,48H168a8,8,0,0,0,0-16H40a8,8,0,0,0,0,16Zm176,24H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Zm-48,40H40a8,8,0,0,0,0,16H168a8,8,0,0,0,0-16Z'),
  der:DU_DIP('M32,64a8,8,0,0,1,8-8H216a8,8,0,0,1,0,16H40A8,8,0,0,1,32,64ZM216,96H88a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Zm0,40H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Zm0,40H88a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Z'),
  medio:DU_DIP('M32,64a8,8,0,0,1,8-8H216a8,8,0,0,1,0,16H40A8,8,0,0,1,32,64ZM64,96a8,8,0,0,0,0,16H192a8,8,0,0,0,0-16Zm152,40H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Zm-24,40H64a8,8,0,0,0,0,16H192a8,8,0,0,0,0-16Z'),
  se1:DU_DIP('M239.18,97.26A16.38,16.38,0,0,0,224.92,86l-59-4.76L143.14,26.15a16.36,16.36,0,0,0-30.27,0L90.11,81.23,31.08,86a16.46,16.46,0,0,0-9.37,28.86l45,38.83L53,211.75a16.38,16.38,0,0,0,24.5,17.82L128,198.49l50.53,31.08A16.4,16.4,0,0,0,203,211.75l-13.76-58.07,45-38.83A16.43,16.43,0,0,0,239.18,97.26Zm-15.34,5.47-48.7,42a8,8,0,0,0-2.56,7.91l14.88,62.8a.37.37,0,0,1-.17.48c-.18.14-.23.11-.38,0l-54.72-33.65a8,8,0,0,0-8.38,0L69.09,215.94c-.15.09-.19.12-.38,0a.37.37,0,0,1-.17-.48l14.88-62.8a8,8,0,0,0-2.56-7.91l-48.7-42c-.12-.1-.23-.19-.13-.5s.18-.27.33-.29l63.92-5.16A8,8,0,0,0,103,91.86l24.62-59.61c.08-.17.11-.25.35-.25s.27.08.35.25L153,91.86a8,8,0,0,0,6.75,4.92l63.92,5.16c.15,0,.24,0,.33.29S224,102.63,223.84,102.73Z'),
  se2:DU_DIP('M216,40H72A16,16,0,0,0,56,56V72H40A16,16,0,0,0,24,88V200a16,16,0,0,0,16,16H184a16,16,0,0,0,16-16V184h16a16,16,0,0,0,16-16V56A16,16,0,0,0,216,40ZM72,56H216v62.75l-10.07-10.06a16,16,0,0,0-22.63,0l-20,20-44-44a16,16,0,0,0-22.62,0L72,109.37ZM184,200H40V88H56v80a16,16,0,0,0,16,16H184Zm32-32H72V132l36-36,49.66,49.66a8,8,0,0,0,11.31,0L194.63,120,216,141.38V168ZM160,84a12,12,0,1,1,12,12A12,12,0,0,1,160,84Z'),
  se3:DU_DIP('M117.25,157.92a60,60,0,1,0-66.5,0A95.83,95.83,0,0,0,3.53,195.63a8,8,0,1,0,13.4,8.74,80,80,0,0,1,134.14,0,8,8,0,0,0,13.4-8.74A95.83,95.83,0,0,0,117.25,157.92ZM40,108a44,44,0,1,1,44,44A44.05,44.05,0,0,1,40,108Zm210.14,98.7a8,8,0,0,1-11.07-2.33A79.83,79.83,0,0,0,172,168a8,8,0,0,1,0-16,44,44,0,1,0-16.34-84.87,8,8,0,1,1-5.94-14.85,60,60,0,0,1,55.53,105.64,95.83,95.83,0,0,1,47.22,37.71A8,8,0,0,1,250.14,206.7Z'),
  se4:DU_DIP('M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm64-88a8,8,0,0,1-8,8H128a8,8,0,0,1-8-8V72a8,8,0,0,1,16,0v48h48A8,8,0,0,1,192,128Z'),
  se5:DU_DIP('M128,64a40,40,0,1,0,40,40A40,40,0,0,0,128,64Zm0,64a24,24,0,1,1,24-24A24,24,0,0,1,128,128Zm0-112a88.1,88.1,0,0,0-88,88c0,31.4,14.51,64.68,42,96.25a254.19,254.19,0,0,0,41.45,38.3,8,8,0,0,0,9.18,0A254.19,254.19,0,0,0,174,200.25c27.45-31.57,42-64.85,42-96.25A88.1,88.1,0,0,0,128,16Zm0,206c-16.53-13-72-60.75-72-118a72,72,0,0,1,144,0C200,161.23,144.53,209,128,222Z'),
  se6:DU_DIP('M128,24a104,104,0,0,0,0,208c21.51,0,44.1-6.48,60.43-17.33a8,8,0,0,0-8.86-13.33C166,210.38,146.21,216,128,216a88,88,0,1,1,88-88c0,26.45-10.88,32-20,32s-20-5.55-20-32V88a8,8,0,0,0-16,0v4.26a48,48,0,1,0,5.93,65.1c6,12,16.35,18.64,30.07,18.64,22.54,0,36-17.94,36-48A104.11,104.11,0,0,0,128,24Zm0,136a32,32,0,1,1,32-32A32,32,0,0,1,128,160Z'),
  ojo:DU_DIP('M247.31,124.76c-.35-.79-8.82-19.58-27.65-38.41C194.57,61.26,162.88,48,128,48S61.43,61.26,36.34,86.35C17.51,105.18,9,124,8.69,124.76a8,8,0,0,0,0,6.5c.35.79,8.82,19.57,27.65,38.4C61.43,194.74,93.12,208,128,208s66.57-13.26,91.66-38.34c18.83-18.83,27.3-37.61,27.65-38.4A8,8,0,0,0,247.31,124.76ZM128,192c-30.78,0-57.67-11.19-79.93-33.25A133.47,133.47,0,0,1,25,128,133.33,133.33,0,0,1,48.07,97.25C70.33,75.19,97.22,64,128,64s57.67,11.19,79.93,33.25A133.46,133.46,0,0,1,231.05,128C223.84,141.46,192.43,192,128,192Zm0-112a48,48,0,1,0,48,48A48.05,48.05,0,0,0,128,80Zm0,80a32,32,0,1,1,32-32A32,32,0,0,1,128,160Z'), noojo:DU_DIP('M53.92,34.62A8,8,0,1,0,42.08,45.38L61.32,66.55C25,88.84,9.38,123.2,8.69,124.76a8,8,0,0,0,0,6.5c.35.79,8.82,19.57,27.65,38.4C61.43,194.74,93.12,208,128,208a127.11,127.11,0,0,0,52.07-10.83l22,24.21a8,8,0,1,0,11.84-10.76Zm47.33,75.84,41.67,45.85a32,32,0,0,1-41.67-45.85ZM128,192c-30.78,0-57.67-11.19-79.93-33.25A133.16,133.16,0,0,1,25,128c4.69-8.79,19.66-33.39,47.35-49.38l18,19.75a48,48,0,0,0,63.66,70l14.73,16.2A112,112,0,0,1,128,192Zm6-95.43a8,8,0,0,1,3-15.72,48.16,48.16,0,0,1,38.77,42.64,8,8,0,0,1-7.22,8.71,6.39,6.39,0,0,1-.75,0,8,8,0,0,1-8-7.26A32.09,32.09,0,0,0,134,96.57Zm113.28,34.69c-.42.94-10.55,23.37-33.36,43.8a8,8,0,1,1-10.67-11.92A132.77,132.77,0,0,0,231.05,128a133.15,133.15,0,0,0-23.12-30.77C185.67,75.19,158.78,64,128,64a118.37,118.37,0,0,0-19.36,1.57A8,8,0,1,1,106,49.79,134,134,0,0,1,128,48c34.88,0,66.57,13.26,91.66,38.35,18.83,18.83,27.3,37.62,27.65,38.41A8,8,0,0,1,247.31,131.26Z'),
  mas:DU_DIP('M224,128a8,8,0,0,1-8,8H136v80a8,8,0,0,1-16,0V136H40a8,8,0,0,1,0-16h80V40a8,8,0,0,1,16,0v80h80A8,8,0,0,1,224,128Z') };
const duDiB = (t, f, k, mas) => `<button type="button" class="${k || 'du-di-bt'}" onclick="${f}" ${mas || ''}>${t}</button>`;
const duDiCab = (t, f) => `<button type="button" class="du-di-a" onclick="${f}" aria-label="Regresar"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 6-6 6 6 6"/></svg><span>${t}</span></button>`;
const duDiOp = (k, n, f) => duDiB(DU_DII[k] + `<span>${n}</span>`, f, 'du-di-o');
/* renglón de colores: el de siempre, los del diseño y uno a su gusto */
function duDiCols(v, M, fn = 'duDiTinta', ti = 'Color'){
  const rgb = x => [1, 3, 5].map(i => parseInt(x.slice(i, i + 2), 16)), L = M.paleta().map(c => (duDiHoy().c || {})[c.k] || c.v).concat('#ffffff', '#111111').map(x => x.toLowerCase()).reduce((l, x) => l.some(y => rgb(y).reduce((n, q, i) => n + Math.abs(q - rgb(x)[i]), 0) < 48) ? l : l.concat(x), []).slice(0, 6), otro = v && !L.includes(v.toLowerCase());
  return `<h4>${ti}</h4><div class="du-di-cs"><button type="button" class="no" aria-pressed="${!v}" onclick="${fn}('')" aria-label="El de siempre"></button>${L.map(c => `<button type="button" style="background:${c}" aria-pressed="${!!v && v.toLowerCase() === c}" onclick="${fn}('${c}')" aria-label="Color ${c}"></button>`).join('')}<label class="mas ${otro ? 'si' : ''}"><i style="${otro ? 'background:' + v : ''}"></i><input type="color" value="${v || '#2b90ff'}" aria-label="Otro color" oninput="this.previousElementSibling.style.background=this.value;${fn}(this.value, true)" onchange="duDiLado()"></label></div>`;
}
const DU_DI_SUB = ['letra', 'estilo', 'foto', 'bfondo'];      /* paneles de lo que está elegido: se cierran con él */
const duDiHoy = () => JSON.parse(du.di.h[du.di.i]);
function duDiLetras(v, f, M){
  return `<div class="du-di-ls">${duDiB('<b>Menú</b><small>La del diseño</small>', `${f}('')`, 'du-di-lt', `aria-pressed="${!v}"`)}${M.letras.map(l => duDiB(`<b style="font-family:'ZL ${l.n}'">Menú</b><small>${l.n}</small>`, `${f}('${l.n}')`, 'du-di-lt', `aria-pressed="${v === l.n}"`)).join('')}</div>`;
}
function duDiCaras(M){ if(duDiCaras.ya) return; duDiCaras.ya = true; M.letras.forEach(l => new FontFace('ZL ' + l.n, `url(menus/l/${l.f}.woff2)`).load().then(x => document.fonts.add(x), () => { duDiCaras.ya = false; })); }
/* izquierda, en medio o derecha: lo llevan TODOS, los textos del diseño y lo agregado */
const duDiAcomodo = (al, f) => `<h4>Acomodo</h4><div class="du-di-pr tr">${[['i', 'izq', 'A la izquierda'], ['c', 'medio', 'En medio'], ['d', 'der', 'A la derecha']].map(([k, g, n]) => duDiB(DU_DII[g], `${f}({ a:'${k}' })`, '', `aria-pressed="${al === k}" aria-label="${n}"`)).join('')}</div>`;
/* lo que se tocó: sus opciones */
function duDiElegido(z, a, M){
  const b = z.z && (a.b || []).find(q => q.i === z.z), T = b ? M.tipos[b.t] : null, st = (a.s || {})[z.k] || {}; const RED = { ig:'Instagram', fb:'Facebook', tt:'TikTok' }; let x = duDiCab(z.t === 't' && b && RED[z.k.split('.')[1]] ? RED[z.k.split('.')[1]] : z.t === 't' ? 'Texto' : z.t === 'i' ? 'Foto' : z.t === 'p' ? (z.k === 'logo' ? 'Foto de perfil' : z.k === 'cat' ? 'Categoría' : 'Platillo') : T ? T.n : '', 'duDiFin()');
  const T0 = b && b.t || '', cosa = /^ba/.test(T0) ? 'banner' : /^te/.test(T0) ? T.n.toLowerCase() : 'sección', ti = a.t || {}, im = a.i || {}, fuera = k => ti[k] !== undefined && !ti[k].trim(), red = /\.(ig|fb|tt)$/.test(z.k);
  const sube = (k, t, c) => `<label class="du-di-bt ${c || ''}">${t}<input type="file" accept="image/*" onchange="duDiFoto(this, '${k}')"></label>`, quitaF = k => duDiB('Quitar foto', `duDiQuita('i', '${k}')`);
  const foto = k => sube(k, 'Cambiar foto', 'si') + duDiB('Ajustar foto', `du.di.ft='${k}';duDiP('foto')`) + (b || im[k] ? quitaF(k) : '');
  if(z.t === 'p' && z.k === 'logo') return x + '<p>Es la foto de tu tienda</p>' + duDiB('Cambiarla', 'duDiSale();openBusinessForm()');
  if(z.t === 'p') return x + `<p>${z.k === 'cat' ? (du.di.mios ? 'Las categorías se editan en Productos' : 'Aquí van tus categorías') : du.di.mios ? 'Los platillos se editan en Productos' : 'Es un platillo de prueba'}</p>` + duDiB(du.di.mios ? 'Ir a Productos' : 'Ver los míos', du.di.mios ? "duDiSale();goTo('products')" : 'duDiMios(true)');
  if(z.t === 't' && red) x += duDiMedida(b);
  else if(z.t === 't'){
    const n = +st.z || 0; x += `<h4>Tamaño</h4><div class="du-di-pr">${duDiB('A', 'duDiEstilo({ z:-1 })', 'ch', `${n <= -5 ? 'disabled' : ''} aria-label="Más chico"`)}${duDiB('A', 'duDiEstilo({ z:1 })', 'gr', `${n >= 8 ? 'disabled' : ''} aria-label="Más grande"`)}</div>${duDiCols(st.c, M)}<h4>Letra</h4>${duDiB(st.f || 'Cambiar', "duDiP('letra')", 'du-di-bt', st.f ? `style="font-family:'ZL ${st.f}'"` : '')}${duDiB('Estilo y efectos', "duDiP('estilo')")}`;
    if(!b && (st.a || M.cabe())) x += duDiAcomodo(st.a || M.donde(), 'duDiEstilo');
    if(M.boton()) x += duDiB('Abrir', 'duDiAbreBoton()'); if(!b && ((a.t || {})[z.k] !== undefined || (a.s || {})[z.k])) x += duDiB('Como estaba', 'duDiDeja()');
  }
  if(z.t === 'i') x += foto(z.k); if(z.t === 'b' && T){
    const q = '§' + b.i + '.', fs = ['f', 'f1', 'f2'].slice(0, T.fo), falta = fs.find(k => im[q + k] === '-');
    if(T.fo === 1 && !falta) x += foto(q + 'f'); if(T.fo === 3 && fs.some(k => im[q + k] !== '-')) x += '<p>Toca una foto para cambiarla o quitarla</p>'; if(falta) x += sube(q + falta, DU_DII.mas + 'Agregar foto', 'si');
    if(b.t === 'se4') x += `<p>Es el horario que pusiste en Datos del menú</p>${duDiB('Cambiar horario', "duDiSale();goTo('datosmenu')", 'du-di-bt si')}`;
    if(b.t === 'se5' && !duDiPin().lat) x += `<p>Para que salga el mapa, pon tu dirección</p>${duDiB('Poner dirección', "duDiSale();goTo('negocio')", 'du-di-bt si')}`;
    if(T.re){ x += duDiMedida(b); Object.entries(RED).filter(([k]) => fuera(q + k)).forEach(([k, n]) => { x += duDiB(DU_DII.mas + n, `duDiPon('t', '${q + k}', null);duDiPinta()`); }); }
    T.pa.filter(([k]) => fuera(q + k)).forEach(([k, n]) => { x += duDiB(DU_DII.mas + n, `duDiPon('t', '${q + k}', null);duDiPinta()`); });
  } if(z.t === 'b' && T && T.co) x += duDiCols(b.k, M); if(z.t === 'b' && /^(te|se)/.test(T0)) x += duDiB('Fondo y espacio', "duDiP('bfondo')");
  if(!b && z.pa) x += duDiB(DU_DII.borra + 'Eliminar ' + escapeHtml(z.pa.n.toLowerCase()), `duDiParte('${z.pa.k}')`, 'du-di-bt va');
  if(b){
    const [s, j] = M.puede(b.i), al = b.a || T.a;
    x += duDiAcomodo(al, 'duDiBloque') + `<h4>Lugar</h4><div class="du-di-pr">${duDiB(DU_DII.sube, 'duDiMueve(-1)', '', `${s ? '' : 'disabled'} aria-label="Subir"`)}${duDiB(DU_DII.baja, 'duDiMueve(1)', '', `${j ? '' : 'disabled'} aria-label="Bajar"`)}</div>${duDiB(DU_DII.borra + 'Eliminar ' + cosa, 'duDiBorra()', 'du-di-bt va')}`;
  }
  return x;
}
function duDiLado(){
  const s = du.di, l = document.querySelector('.du-di-l'), M = duDiM(); if(!l || !s || !s.ed || !M) return; const a = duDiHoy(), z = s.sel, p = s.p || '', L = M.lista(); let x;
  const solo = `<p>Eso va en la pantalla de tu menú</p>${duDiB('Ir al menú', 'duDiMenu()', 'du-di-bt si')}`, cab = (t, f) => duDiCab(t, f || "duDiP('')");
  if(z && p === 'letra') x = cab('Letra') + duDiLetras(((a.s || {})[z.k] || {}).f, 'duDiLetra1', M);
  else if(z && p === 'estilo') x = cab('Estilo') + duDiEfHTML((a.s || {})[z.k] || {}, M);
  else if(z && p === 'foto') x = cab('Foto') + duDiFotoHTML((a.s || {})[s.ft] || {}, (a.i || {})[s.ft]);
  else if(z && p === 'bfondo') x = cab('Fondo') + duDiFonHTML((a.b || []).find(q => q.i === z.z) || {}, M);
  else if(z) x = duDiElegido(z, a, M);
  else if(p === 'mas') x = cab('Agregar') + (!L.ok ? solo : ['se1', 'se2', 'se3', 'se4', 'se5', 'se6'].filter(k => !L.sin.includes(k)).map(k => duDiOp(k, M.tipos[k].n, `duDiMas('${k}')`)).join('') + (y => y ? '<h4>Lo que quitaste</h4>' + y : '')(L.L.filter(q => q.x).map(q => duDiB(DU_DII.mas + escapeHtml(q.n), `duDiOculta('${q.k}')`)).join('') + Object.keys(a.t || {}).filter(k => k[0] !== '§' && !a.t[k].trim()).map(k => duDiB(DU_DII.mas + `<span class="c">${escapeHtml(k)}</span>`, 'duDiRegresa(this)', 'du-di-bt', `data-k="${escapeHtml(k)}"`)).join('')));
  else if(p === 'banner') x = cab('Banner') + (!L.ok ? solo : [['ba1', 'Con foto', '<i style="background-image:linear-gradient(#0000 20%,#000b),url(menus/f/mar.webp)"><b>Tu banner</b></i>'], ['ba2', 'De color', '<i class="k"><b>Tu<br>banner</b><u style="background-image:url(menus/f/pizm.webp)"></u></i>'], ['ba3', 'Completo', '<i class="c" style="background-image:linear-gradient(#0006,#0006),url(menus/f/tarf.webp)"><b>Tu banner</b></i>']].map(([k, n, h]) => duDiB(h, `duDiMas('${k}')`, 'du-di-mi', `aria-label="Agregar banner ${n.toLowerCase()}"`)).join(''));
  else if(p === 'texto') x = cab('Texto') + (!L.ok ? solo : [['te1', '<b style="font-size:23px">Título</b>'], ['te2', '<b style="font-size:17px">Subtítulo</b>'], ['te3', '<span style="font-size:14.5px">Párrafo</span>'], ['te4', '<em>Botón</em>']].map(([k, h]) => duDiB(h, `duDiMas('${k}')`, 'du-di-tx', `aria-label="Agregar ${M.tipos[k].n}"`)).join(''));
  else if(p === 'letras'){ const q = s.lt || 't'; x = cab('Letras') + `<div class="du-di-sg">${duDiB('Títulos', "du.di.lt='t';duDiLado()", '', `aria-pressed="${q === 't'}"`)}${duDiB('Textos', "du.di.lt='p';duDiLado()", '', `aria-pressed="${q === 'p'}"`)}</div>` + duDiLetras((a.f || {})[q], 'duDiLetra', M); }
  else if(p === 'colores') x = cab('Colores') + M.paleta().map(c => { const v = (a.c || {})[c.k] || c.v; return `<label class="du-di-k"><i style="background:${v}"></i><span>${c.n}</span><input type="color" value="${v}" aria-label="${c.n}" oninput="this.parentNode.firstChild.style.background=this.value;duDiPon('c', '${c.k}', this.value, true)" onchange="duDiLado()"></label>`; }).join('') + (Object.keys(a.c || {}).length ? duDiB('Restablecer', 'duDiCambia(a => { a.c = {}; });duDiLado()') : '');
  else x = [['mas', 'Agregar'], ['banner', 'Banner'], ['texto', 'Texto'], ['letras', 'Letras'], ['colores', 'Colores']].map(([k, n]) => duDiOp(k, n, `duDiP('${k}')`)).join('') + duDiB('Restablecer', 'duDiCero()', 'du-di-ce', duDiTiene(a) ? '' : 'disabled');
  if(l._x === x) return; l._x = x; const y = l.scrollTop, k = [p, z && z.t + z.k, L.v].join(); l.innerHTML = x; l.scrollTop = l._k === k ? y : 0; if(l._k !== undefined && l._k !== k && !duCalma()) [...l.children].forEach(e => e.animate([{ opacity:0, transform:'translateX(14px)' }, { opacity:1, transform:'none' }], { duration:200, easing:'cubic-bezier(.22,1,.36,1)' })); l._k = k;
}
function duDiP(p){ const s = du.di, M = duDiM(); if(!M) return; s.p = p; if(p === 'letras' || p === 'letra') duDiCaras(M); duDiLado(); }
/* Un cambio: se le hace a una copia y queda como un paso más. junto = sigue siendo el mismo (escribir, escoger un color) */
function duDiCambia(f, junto){
  const s = du.di, a = duDiHoy(); f(a); const j = JSON.stringify(a); if(j === s.h[s.i]) return false;
  if(junto && s.junta === junto && s.i) s.h.splice(s.i, 99, j); else{ s.h = s.h.slice(0, s.i + 1).concat(j).slice(-40); s.i = s.h.length - 1; } s.junta = junto || ''; duDiAplica(); return true;
}
/* Restablecer: el diseño como nuevo, siempre preguntando antes. Queda como un cambio más: la flecha lo regresa */
const duDiTiene = a => Object.values(a).some(x => x && Object.keys(x).length);
function duDiCero(){ duAlerta('¿Restablecer el menú?', 'Se quita todo lo que le cambiaste a este diseño: textos, fotos, colores, letras y secciones. Tus productos no se tocan.', 'Restablecer', () => { const s = du.di; if(!s || !s.ed) return; s.sel = null; s.p = ''; s.antes = null; const M = duDiM(); if(M) M.limpia(); duDiCambia(a => { Object.keys(a).forEach(k => { a[k] = Array.isArray(a[k]) ? [] : {}; }); }); duDiPinta(); toast('Tu menú quedó como nuevo'); }); }
function duDiPon(g, k, v, junto){ duDiCambia(a => { a[g] = a[g] || {}; if(v == null) delete a[g][k]; else a[g][k] = v; }, junto ? g + k : ''); }
function duDiEstilo(q, junto){ const s = du.di, k = s.sel && s.sel.k; if(!k) return; duDiCambia(a => { a.s = a.s || {}; const o = Object.assign({}, a.s[k]); if(q.z) o.z = Math.max(-5, Math.min(8, (+o.z || 0) + q.z)); if('c' in q) o.c = q.c; if('f' in q) o.f = q.f; if('a' in q) o.a = q.a; ['b', 'i', 'm', 'u', 'k', 'e', 'q', 'w'].forEach(i => { if(i in q) o[i] = q[i]; }); Object.keys(o).forEach(i => { if(!o[i]) delete o[i]; }); if(Object.keys(o).length) a.s[k] = o; else delete a.s[k]; }, junto ? 's' + k : ''); if(!junto) duDiLado(); }
/* Tamaño de los iconos de las redes, hasta arriba del panel y en una sola fila: se arrastra la bolita o se escribe el número */
const duDiMedida = b => { const n = +b.z || 54; return `<h4>Tamaño</h4><div class="du-di-me"><input type="range" class="du-di-ra" min="28" max="80" step="1" value="${n}" aria-label="Tamaño de los iconos" oninput="this.nextElementSibling.value=this.value;duDiBloque({ z:+this.value }, true)" onchange="duDiLado()"><input type="text" inputmode="numeric" maxlength="2" enterkeyhint="done" value="${n}" aria-label="Escribe el tamaño" onfocus="this.select()" onkeydown="if(event.key==='Enter')this.blur()" onchange="this.value=Math.max(28, Math.min(80, parseInt(this.value) || 54));duDiBloque({ z:+this.value })"></div>`; };
function duDiBloque(q, junto){ const id = du.di.sel && du.di.sel.z; duDiCambia(a => { const b = (a.b || []).find(x => x.i === id); if(b) Object.entries(q).forEach(([k, v]) => { if(v) b[k] = v; else delete b[k]; }); }, junto ? 'b' + id : ''); if(!junto) duDiLado(); }
/* Estilo de un texto: formato, espacio entre letras y efectos (q = su color, w = el segundo del degradado) */
const duDiRan = (t, v, a, b, f) => `<h4>${t}</h4><div class="du-di-me"><input type="range" class="du-di-ra" min="${a}" max="${b}" step="1" value="${v}" aria-label="${t}" oninput="${f.replace('%', '+this.value')}"></div>`;
const DU_DI_EF = [['', 'Ninguno', ''], ['som', 'Sombra', 'text-shadow:0 2px 4px #2b90ff'], ['eco', 'Eco', 'text-shadow:1.5px 1.5px 0 #2b90ff, 3px 3px 0 #2b90ff66'], ['con', 'Contorno', '-webkit-text-stroke:3px #2b90ff;paint-order:stroke fill;color:#fff'], ['neo', 'Neón', 'text-shadow:0 0 2px #2b90ff, 0 0 7px #2b90ff, 0 0 12px #2b90ff'], ['res', 'Resalte', 'background:#2b90ff;color:#fff;padding:0 5px;border-radius:4px'], ['deg', 'Degradado', 'background:linear-gradient(90deg, #2b90ff, #ff3d8b);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent']];
function duDiEfHTML(t, M){
  return `<h4>Formato</h4><div class="du-di-pr">${[['b', '<b>N</b>', 'Negrita'], ['i', '<em>K</em>', 'Cursiva'], ['m', 'TT', 'Mayúsculas'], ['u', '<u>S</u>', 'Subrayado']].map(([k, h, n]) => duDiB(h, `duDiEstilo({ ${k}:${t[k] ? 0 : 1} })`, '', `aria-pressed="${!!t[k]}" aria-label="${n}"`)).join('')}</div>${duDiRan('Entre letras', +t.k || 0, -6, 30, 'duDiEstilo({ k:% }, true)')}<h4>Efecto</h4><div class="du-di-pr ef">${DU_DI_EF.map(([k, n, c]) => duDiB(`<b style="${c}">Aa</b><small>${n}</small>`, `duDiEstilo({ e:'${k}' })`, '', `aria-pressed="${(t.e || '') === k}"`)).join('')}</div>${t.e ? duDiCols(t.q || '#2b90ff', M, 'duDiEfQ', t.e === 'deg' ? 'Empieza en' : 'Color del efecto') : ''}${t.e === 'deg' ? duDiCols(t.w || '#ff3d8b', M, 'duDiEfW', 'Termina en') : ''}`;
}
function duDiEfQ(c, junto){ duDiEstilo({ q:c }, junto); } function duDiEfW(c, junto){ duDiEstilo({ w:c }, junto); }
/* Una foto: filtros, esquinas, acercar y mover. Su llave es la de la foto (du.di.ft) y va en los mismos estilos */
const DU_DI_FI = [['', 'Normal', ''], ['vivo', 'Vivo', 'saturate(1.45) contrast(1.06)'], ['calido', 'Cálido', 'sepia(.28) saturate(1.35) hue-rotate(-8deg)'], ['frio', 'Frío', 'saturate(1.05) hue-rotate(12deg) brightness(1.04)'], ['suave', 'Suave', 'contrast(.88) brightness(1.08) saturate(.9)'], ['retro', 'Retro', 'sepia(.45) contrast(.95) brightness(1.04)'], ['bn', 'B y N', 'grayscale(1) contrast(1.08)'], ['oscuro', 'Oscuro', 'brightness(.62) contrast(1.05)']];
function duDiFotoHTML(t, src){
  let u = ''; try{ const e = [...duDiCaja().querySelector('iframe').contentDocument.querySelectorAll('img[data-b]')].find(x => x.dataset.b === du.di.ft); u = e ? e.currentSrc || e.src : ''; }catch(e){}
  return `<h4>Filtro</h4><div class="du-di-pr fi">${DU_DI_FI.map(([k, n, c]) => duDiB(`<img src="${escapeHtml(u)}" alt="" style="${c ? 'filter:' + c : ''}"><small>${n}</small>`, `duDiFotoE({ pf:'${k}' })`, '', `aria-pressed="${(t.pf || '') === k}"`)).join('')}</div>${duDiRan('Esquinas', +t.pr || 0, 0, 50, 'duDiFotoE({ pr:% }, true)')}${duDiRan('Acercar', +t.pz || 100, 100, 300, 'duDiFotoE({ pz:% }, true)')}${duDiRan('De lado', t.px === undefined ? 50 : +t.px, 0, 100, 'duDiFotoE({ px:% }, true)')}${duDiRan('De alto', t.py === undefined ? 50 : +t.py, 0, 100, 'duDiFotoE({ py:% }, true)')}${Object.keys(t).length ? duDiB('Como estaba', 'duDiFotoE(null)') : ''}`;
}
function duDiFotoE(q, junto){ const k = du.di.ft; duDiCambia(a => { a.s = a.s || {}; const o = q ? Object.assign({}, a.s[k], q) : {}; if(!o.pf) delete o.pf; if(!o.pr) delete o.pr; if(o.pz === 100) delete o.pz; ['px', 'py'].forEach(i => { if(o[i] === 50) delete o[i]; }); if(Object.keys(o).length) a.s[k] = o; else delete a.s[k]; }, junto ? 'p' + k + Object.keys(q)[0] : ''); if(!junto) duDiLado(); }
/* Fondo de algo agregado: un color o un degradado de dos, y el espacio de arriba y abajo */
const duDiFonHTML = (b, M) => duDiCols(b.g, M, 'duDiFonG', 'Fondo') + (b.g ? duDiCols(b.h, M, 'duDiFonH', 'Degradado hacia') : '') + duDiRan('Espacio', +b.e || 0, 0, 90, 'duDiBloque({ e:% }, true)');
function duDiFonG(c, junto){ duDiBloque(c ? { g:c } : { g:'', h:'' }, junto); } function duDiFonH(c, junto){ duDiBloque({ h:c }, junto); }
function duDiTinta(c, junto){ if(du.di.sel.t === 't') duDiEstilo({ c }, junto); else duDiBloque({ k:c }, junto); }
function duDiLetra1(f){ duDiEstilo({ f }); }
function duDiLetra(f){ const q = du.di.lt || 't'; duDiCambia(a => { a.f = a.f || {}; if(f) a.f[q] = f; else delete a.f[q]; }); duDiLado(); }
function duDiDeja(){ const k = du.di.sel.k; duDiCambia(a => { if(a.t) delete a.t[k]; if(a.s) delete a.s[k]; }); const s = du.di; s.sel = null; const M = duDiM(); if(M) M.limpia(); duDiPinta(); }
/* Agregar: cae en el hueco que se está viendo (o después de lo que está elegido), se baja hasta ahí y quedan sus opciones a la mano */
function duDiMas(t){
  const s = du.di, M = duDiM(); if(!M || !M.lista().ok) return; const h = M.hueco(), n = 1 + Math.max(0, ...s.h.join().match(/"i":"b(\d+)"/g)?.map(x => +x.replace(/\D/g, '')) || [0]), id = 'b' + n;
  s.antes = { id, pos:M.pos() }; duDiCambia(a => { a.b = (a.b || []).concat({ i:id, t, v:h.v, d:h.d }); }); duDiElige(id); try{ navigator.vibrate && navigator.vibrate(8); }catch(e){}
}
function duDiElige(id){ const s = du.di, M = duDiM(); if(!M) return; s.p = ''; s.junta = ''; s.sel = { t:'b', k:'§' + id, v:'', z:id }; M.elige('§' + id); M.va(id); duDiPinta(); }
function duDiOculta(k){ const M = duDiM(), v = M.lista().v + ':' + k; duDiCambia(a => { a.x = a.x || {}; if(a.x[v]) delete a.x[v]; else a.x[v] = 1; }); duDiLado(); M.va(k); }
function duDiMueve(n){ const id = du.di.sel.z, M = duDiM(), b = M.mueve(id, n); if(!b) return; duDiCambia(a => { a.b = b; }); M.va(id); duDiLado(); }
function duDiBorra(){
  const s = du.di, id = s.sel.z, M = duDiM(), q = '§' + id + '.', t = ((duDiHoy().b || []).find(b => b.i === id) || {}).t || ''; duDiCambia(a => { a.b = (a.b || []).filter(b => b.i !== id); ['t', 'i', 's'].forEach(g => { for(const k in a[g] || {}) if(k.startsWith(q)) delete a[g][k]; }); });
  /* regresa a la lista de donde salió y, si lo acababa de agregar, a donde estaba el menú */
  s.sel = null; s.p = /^ba/.test(t) ? 'banner' : /^te/.test(t) ? 'texto' : 'mas'; if(M) M.limpia(); duDiPinta(); if(M && s.antes && s.antes.id === id) M.regresa(s.antes.pos); s.antes = null;
}
/* Quitar SOLO un texto, una foto o una red de lo agregado; lo demás se queda y sus opciones siguen a la vista */
function duDiQuita(g, k){
  const s = du.di, M = duDiM(), z = s.sel && s.sel.z, c = document.getElementById('duDiT'), v = g === 'i' ? '-' : '\u00a0'; if(c) c.blur(); if(!z) return duDiPon(g, k, null), duDiPinta();
  s.junta = ''; const a = duDiHoy(); (a[g] = a[g] || {})[k] = v; if(duDiHueco(a, z)) return duDiBorra();
  s.p = ''; s.sel = { t:'b', k:'§' + z, v:'', z }; M.elige('§' + z); duDiPon(g, k, v); duDiPinta();
}
/* ¿a este agregado ya no le queda nada? */
function duDiHueco(a, id){
  const b = (a.b || []).find(x => x.i === id), T = b && duDiM().tipos[b.t]; if(!T || /^se[145]$/.test(b.t)) return false; const q = '§' + id + '.', no = k => (a.t || {})[q + k] !== undefined && !a.t[q + k].trim();
  if(T.re) return ['ig', 'fb', 'tt'].every(no);      /* sin ninguna red, el puro título no sirve: se va toda la sección */
  return (T.pa.length ? T.pa.map(p => p[0]) : ['a']).every(no) && ['f', 'f1', 'f2'].slice(0, T.fo).every(k => (a.i || {})[q + k] === '-');
}
/* Borraron todas las letras de un texto: se queda quitado (menos los de un botón, que regresan) y si era lo último, se va completo */
function duDiVacio(){
  const z = du.di.sel, a = duDiHoy(), v = z && z.t === 't' ? (a.t || {})[z.k] : undefined; if(v === undefined || v.trim()) return;
  if(!z.z){ if(!z.q) duDiPon('t', z.k, null, true); else duDiAplica(); } else if(duDiHueco(a, z.z)) duDiCambia(x => { x.b = x.b.filter(b => b.i !== z.z); }, true);
}
/* el botecito junto a donde se escribe */
function duDiTira(){
  const s = du.di, z = s.sel, M = duDiM(), c = document.getElementById('duDiT'); if(!z) return; if(z.z) return duDiQuita('t', z.k);
  if(c) c.blur(); s.sel = null; s.junta = ''; if(DU_DI_SUB.includes(s.p)) s.p = ''; M.limpia(); duDiPon('t', z.k, '\u00a0'); duDiPinta();
}
function duDiRegresa(b){ duDiPon('t', b.dataset.k, null); duDiLado(); }
/* una parte del diseño (portada, título…); se regresa en Agregar */
function duDiParte(k){ const s = du.di, c = document.getElementById('duDiT'); if(c) c.blur(); s.sel = null; s.p = ''; duDiM().limpia(); duDiOculta(k); duDiPinta(); }
function duDiMenu(){ const M = duDiM(); if(M) M.menu(); }
function duDiAbreBoton(){ const s = du.di, M = duDiM(); if(!M) return; const c = document.getElementById('duDiT'); if(c) c.blur(); s.sel = null; M.abre(); duDiPinta(); }
/* Lo que se tocó adentro del menú (con el lápiz). de = en qué agregado está */
function duDiToca(t, k, v, de){
  const s = du.di; if(!s || !s.ed) return; s.junta = ''; s.p = ''; duDiVacio(); s.sel = { t, k, v:typeof v === 'string' ? v : '', z:de || (t === 'b' ? k.slice(1) : ''), q:!de && duDiM().quita(), pa:de ? null : duDiM().parte() }; duDiPinta(); const c = document.getElementById('duDiT'); if(c && t === 't'){ c.focus({ preventScroll:true }); try{ c.setSelectionRange(c.value.length, c.value.length); }catch(e){} }
}
function duDiAplica(){ const M = duDiM(), s = du.di; if(M) M.ver(JSON.parse(s.h[s.i])); duDiPinta(true); clearTimeout(du.diT); du.diT = setTimeout(duDiGuarda, 500); }
function duDiGuarda(){
  clearTimeout(du.diT); const s = du.di; if(!s || !s.ok) return; const g = duMenTodo(), a = JSON.parse(s.h[s.i]), hay = Object.values(a).some(x => x && Object.keys(x).length); if(hay) g[du.dis] = a; else delete g[du.dis]; const j = JSON.stringify(g);
  if(j !== (localStorage.getItem(DU_MEN) || '{}')) try{ localStorage.setItem(DU_MEN, j); }catch(e){ toast('Ya no cabe en tu celular: quita una foto de otro diseño'); }
}
function duDiEscribe(v){ const k = du.di.sel.k; duDiPon('t', k, v.trim() ? v : /\.(ig|fb|tt)$/.test(k) ? null : '\u00a0', true); }
function duDiFin(){ const s = du.di, c = document.getElementById('duDiT'); if(c) c.blur(); duDiVacio(); s.sel = null; s.junta = ''; if(DU_DI_SUB.includes(s.p)) s.p = ''; const M = duDiM(); if(M) M.limpia(); duDiPinta(); }
/* también tocando lo blanco de arriba o del panel (no un botón, una casilla ni un texto) */
document.addEventListener('click', e => { const s = du.di; if(s && s.ed && s.sel && e.target.matches && e.target.matches('.du-di-l, .du-di-b, .du-di-e, .du-di-e form')) duDiFin(); });
function duDiVa(n){ const s = du.di; if(!s.h[s.i + n]) return; s.i += n; s.sel = null; s.junta = ''; if(DU_DI_SUB.includes(s.p)) s.p = ''; const M = duDiM(); if(M) M.limpia(); duDiAplica(); duDiPinta(); }
/* El menú se achica hacia arriba a la izquierda y lo blanco entra por la derecha; al salir, al revés. Solo se mueve con transform: adentro nada se vuelve a acomodar mientras tanto */
function duDiAncho(){ return Math.round(Math.max(106, Math.min(142, innerWidth * .32))); }
function duDiMide(){
  const s = du.di, v = duDiCaja(), f = v && v.querySelector('iframe'), d = v && v.closest('.du-di'); if(!f || !s) return; const W = innerWidth, pw = duDiAncho(), k = (W - pw) / W;
  if(!s.full || !s.ed){ f.style.width = f.style.height = f.style.transform = ''; return; } if(document.activeElement && document.activeElement.id === 'duDiT' && f.style.height) return;      /* escribiendo no se mueve nada */
  d.style.setProperty('--pw', pw + 'px'); f.style.width = W + 'px'; f.style.height = Math.round(v.clientHeight / k) + 'px'; f.style.transform = `scale(${k})`;
}
window.addEventListener('resize', () => { if(du.di && du.di.full && du.di.ed) duDiMide(); });
if(window.visualViewport) visualViewport.addEventListener('resize', () => { const l = du.di && du.di.ed && document.querySelector('.du-di-l'); if(l) l.style.bottom = Math.max(0, innerHeight - visualViewport.height - visualViewport.offsetTop) + 'px'; });
function duDiModo(ed, ya){
  const s = du.di, M = duDiM(), h = document.documentElement; if(!M || s.ed === ed) return; if(s.sel) duDiFin(); if(s.fin) s.fin();
  const f = duDiCaja().querySelector('iframe'), l = document.querySelector('.du-di-l'), k = (innerWidth - duDiAncho()) / innerWidth, calma = ya || duCalma(), o = { duration:380, easing:'cubic-bezier(.32,.72,0,1)', fill:'both' };
  s.ed = ed; if(ed) s.p = ''; M.editar(ed); if(!ed) duDiGuarda();
  if(ed){ l._x = l._k = undefined; h.classList.add('du-di-ed'); duDiMide(); }
  duDiPinta(); const listo = () => { if(!s.ed){ h.classList.remove('du-di-ed'); l.innerHTML = ''; l._x = l._k = undefined; l.style.bottom = ''; duDiMide(); } duDiTono(); };
  if(calma) return listo();
  const A = [f.animate([{ transform:`scale(${ed ? 1 : k})` }, { transform:`scale(${ed ? k : 1})` }], o), l.animate([{ transform:ed ? 'translateX(100%)' : 'none' }, { transform:ed ? 'none' : 'translateX(100%)' }], o)];
  { const H = duDiCaja().clientHeight, a = ed ? 1 : k, b = ed ? k : 1; try{ A.push(...M.baja([...Array(13)].map((_, i) => H / (a + (b - a) * i / 12) - H / k), o)); }catch(e){} }      /* la barra de abajo del menú se queda a la vista todo el camino */
  const fin = s.fin = () => { if(s.fin !== fin) return; s.fin = null; listo(); A.forEach(x => x.cancel()); }; A[0].onfinish = fin; setTimeout(fin, 900);
}
function duDiFoto(f, k){
  const a = f.files && f.files[0]; f.value = ''; if(!a || !k) return; const u = URL.createObjectURL(a), im = new Image(); im.onerror = () => { URL.revokeObjectURL(u); toast('No se pudo abrir esa foto'); };
  im.onload = () => { const z = Math.min(1, 900 / Math.max(im.width, im.height)), c = document.createElement('canvas'); c.width = Math.round(im.width * z); c.height = Math.round(im.height * z); const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); x.drawImage(im, 0, 0, c.width, c.height); URL.revokeObjectURL(u); duDiPon('i', k, c.toDataURL('image/jpeg', .72)); duDiPinta(); }; im.src = u;
}
/* Prueba | Míos: con sus productos activos y el nombre de su negocio */
const duDiFotos = new Map(), duDiSrc = x => { if(!x || !/^data:/.test(x)) return x || ''; if(!duDiFotos.has(x)) duDiFotos.set(x, vpBlobUrl(x)); return duDiFotos.get(x); };
function duDiMios(si){
  const s = du.di, M = duDiM(); if(!M || s.mios === si) return; const cs = DB.getCategories(), l = !si ? null : DB.getProducts().filter(p => p.active !== false && !p.archived && !p.demo).map(p => ({ id:p.id, n:p.name || '', p:Number(p.price) || ((p.sizes || [])[0] || {}).price || 0, d:p.description || '', k:((cs.find(c => c.id === p.category) || {}).name || 'Menú'), img:duDiSrc(p.image) }));
  if(si && !l.length) return toast('Todavía no tienes productos activos'); if(s.sel) duDiFin(); s.mios = si; M.productos(l, (bizData().name || '').trim()); duDiPinta();
}
function duDiMesa(si){ const s = du.di, M = duDiM(); if(!M || s.mesa === si) return; s.mesa = si; M.mesa(si ? 4 : 0); }
function duDiQue(e){
  const s = du.di; duMenu(e, [{ n:'Productos de prueba', si:!s.mios, ir:() => { duDiMios(false); } }, { n:'Mis productos', si:s.mios, ir:() => { duDiMios(true); } },
    { n:'Link: a domicilio o recoger', si:!s.mesa, ir:() => { duDiMesa(false); } }, { n:'QR de mesa: comer aquí', si:s.mesa, ir:() => { duDiMesa(true); } }], 'du-di-menu');
}
/* Entrar y salir: el cuadro crece desde donde está y regresa ahí */
/* La franja de los botones y lo de detrás de la hora toman el color de arriba del menú, y lo de abajo el de abajo: así llega de orilla a orilla, sin blanco (lo pidió el usuario) */
function duDiTono(){
  const h = document.documentElement; try{ const f = duDiCaja().querySelector('iframe'), w = f.contentWindow; if(w.CLARO){ h.style.setProperty('--techo', '#fff'); h.style.setProperty('--piso', document.querySelector('.du-di').style.getPropertyValue('--piso') || '#fff'); return; } let e = w.document.elementFromPoint(w.innerWidth / 2, 4), c = ''; for(; e; e = e.parentElement){ c = w.getComputedStyle(e).backgroundColor; if(c && !/, 0\)$|transparent/.test(c)) break; c = ''; } h.style.setProperty('--techo', c || '#fff'); h.style.setProperty('--piso', document.querySelector('.du-di').style.getPropertyValue('--piso') || '#fff'); }catch(e){}
}
function duDiPant(si){
  const s = du.di, v = duDiCaja(), h = document.documentElement; if(!s || !v || s.full === si) return; const a = v.getBoundingClientRect(); if(!si && s.ed) duDiModo(false, true); if(s.fin) s.fin();
  if(si && !window.VendoNative) try{ history.pushState(Object.assign({}, history.state, { duFs:1, duPant:1 }), ''); }catch(e){}
  s.full = si; duDiFija(si); if(si) duDiTono(); h.classList.toggle('du-di-on', si); window.scrollTo(0, 0); duDiPinta(); if(duCalma()) return; const b = v.getBoundingClientRect(), o = { duration:360, easing:'cubic-bezier(.32,.72,0,1)' };
  v.animate([{ transformOrigin:'0 0', transform:`translate(${a.left - b.left}px, ${a.top - b.top}px) scale(${a.width / b.width}, ${a.height / b.height})` }, { transformOrigin:'0 0', transform:'none' }], o);
  if(si) document.querySelector('.du-di-b').animate([{ transform:'translateY(-100%)' }, { transform:'none' }], o);
}
/* En pantalla completa la página de atrás NO se desliza (en iPhone, con el lápiz, el dedo del lado izquierdo la bajaba): solo la lista de la derecha y los menús chicos. Adentro del menú lo hace M.fija */
const duDiFr = { y:0, x:0, l:null, a:e => { const t = e.touches[0]; duDiFr.y = t.clientY; duDiFr.x = t.clientX; let q = e.target; for(; q && q !== document.body; q = q.parentElement) if(q.scrollHeight > q.clientHeight + 1 && /auto|scroll/.test(getComputedStyle(q).overflowY)) break; duDiFr.l = q && q !== document.body ? q : null; } };
function duDiFrena(e){ if(!e.cancelable || e.touches.length > 1 || e.target.closest('input[type=range]')) return; const l = duDiFr.l, d = e.touches[0].clientY - duDiFr.y; if(l && Math.abs(e.touches[0].clientX - duDiFr.x) > Math.abs(d)) return; if(!l || (d > 0 && l.scrollTop <= 0) || (d < 0 && l.scrollTop + l.clientHeight >= l.scrollHeight - 1)) e.preventDefault(); }
const duDiArriba = () => { if(du.di && du.di.full && window.scrollY && !/^(INPUT|TEXTAREA|IFRAME)$/.test((document.activeElement || {}).tagName || '')) window.scrollTo(0, 0); };
function duDiFija(si){ const f = si ? 'addEventListener' : 'removeEventListener'; document[f]('touchstart', duDiFr.a, { passive:true }); document[f]('touchmove', duDiFrena, { passive:false }); window[f]('scroll', duDiArriba, { passive:true }); const M = duDiM(); if(M) M.fija(si); }
function duDiSale(){ const s = du.di; duDiGuarda(); if(!window.VendoNative && history.state && history.state.duPant){ s.sale = true; history.back(); setTimeout(() => { s.sale = false; }, 600); } duDiPant(false); }
/* En captura: así el Atrás del celular cierra esto y no llega al que regresa a la pantalla principal */
window.addEventListener('popstate', e => {
  const f = du.luego; du.luego = null;
  if(du.di && du.di.full){ e.stopImmediatePropagation(); duDiPant(false); return; } if(du.di && !(history.state || {}).duPant && du.di.sale){ e.stopImmediatePropagation(); du.di.sale = false; return; }
  if(du.busca){ e.stopImmediatePropagation(); duBuscaCierra(true); if(f) f(); return; }
}, true);
/* Cierra y luego hace algo (abrir otra sección), sin dejar una entrada de más en el historial: si no, Atrás pedía dos toques */
function duSal(cierra, luego){
  if(!window.VendoNative && history.state && history.state.duFs){ du.luego = luego; history.back(); }
  else{ cierra(true); luego(); }
}

function duAtras(){ if(currentView === 'creador' && czCierraAlgo()) return true; if(du.di && du.di.full){ duDiSale(); return true; } if(du.busca){ duBuscaCierra(true); return true; } return false; }      /* la llama vendo-app.js */

/* ---------- La lupa: abre las secciones ---------- */
function duSecLista(){
  return [['menu', 'Tienda digital'], ['products', 'Productos'], ['sucursales', 'Sucursales'], ['stripefin', 'Finanzas'], ['stats', 'Estadísticas'], ['history', 'Historial de pedidos'], ['account', 'Perfil']]
    .filter(x => (x[0] !== 'stripefin' || isOwner()) && (x[0] !== 'sucursales' || can('sucursales')) && (x[0] !== 'products' || can('gestionarProductos'))).map(([v, n]) => ({ v, n }));
}
function duBuscar(){
  if(du.busca) return;
  const p = document.createElement('div');
  p.className = 'du-fs du-busca'; p.setAttribute('role', 'dialog'); p.setAttribute('aria-modal', 'true'); p.setAttribute('aria-label', 'Buscar');
  p.innerHTML = `<div class="du-b-top"><button type="button" class="du-atras" onclick="duBuscaCierra()" aria-label="Regresar">${DU_IC.atras}</button>
    <label>${DU_IC.lupa}<input type="search" placeholder="Buscar" autocomplete="off" enterkeyhint="search" oninput="duBuscaPinta(this.value)" onkeydown="if(event.key==='Enter')this.blur()"></label></div><div class="du-b-res"></div>`;
  document.body.appendChild(p); du.busca = p; duFsClase();
  if(!window.VendoNative) try{ history.pushState(Object.assign({}, history.state, { duFs:1 }), ''); }catch(e){}
  duBuscaPinta('');
  p.querySelector('.du-b-res').addEventListener('touchmove', () => { const i = p.querySelector('input'); if(document.activeElement === i) i.blur(); }, { passive:true });
  p.querySelector('input').focus({ preventScroll:true });
}
function duBuscaPinta(q){
  const w = mdiNorm(q || '').split(' ').filter(Boolean), si = t => { const n = mdiNorm(t); return w.every(x => n.includes(x)); };
  const fila = (v, tit) => `<button type="button" class="du-b-fila" data-acc="${v}"><span><b>${escapeHtml(tit)}</b></span>${icon('chevronRight')}</button>`;
  const secs = duSecLista().filter(x => si(x.n)).map(x => fila(x.v, x.n));
  const g = (t, l) => l.length ? `<h2>${t}</h2>${l.join('')}` : '';
  const r = du.busca.querySelector('.du-b-res');
  const men = [...(can('gestionarProductos') ? [['crear', 'Crear diseño'], ...czTodos().map(d => ['dis:' + d.id, d.n])] : []), ...DU_TIPOS.map(t => ['ver:' + t.id, t.n]), ...(w.length ? DU_DISENOS.map(d => ['dis:' + d.id, d.name]) : [])].filter(x => si(x[1])).map(x => fila(...x));
  r.innerHTML = g('Menús', men) + g('Tu negocio', secs) || `<p class="du-b-nada">No encontramos “${escapeHtml(q)}”</p>`;
  r.scrollTop = 0;
  r.onclick = e => {
    const b = e.target.closest('[data-acc]'); if(!b) return;
    duSal(duBuscaCierra, () => { const [k, id] = b.dataset.acc.split(':'); if(k === 'ver') duVer(id); else if(k === 'dis') setTimeout(() => duAbrir(id)); else if(k === 'crear') setTimeout(() => czAbrir()); else if(b.dataset.acc === 'stripefin') stAbrir(); else if(b.dataset.acc === 'sucursales') duSucursales(); else goTo(b.dataset.acc); });
  };
}
function duBuscaCierra(yaSalio){
  const p = du.busca; if(!p) return;
  if(!yaSalio && !window.VendoNative && history.state && history.state.duFs){ history.back(); return; }
  if(yaSalio && history.state && history.state.duFs) try{ const s = Object.assign({}, history.state); delete s.duFs; history.replaceState(s, ''); }catch(e){}
  du.busca = null; duFsClase();
  p.remove();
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
  /* Celular lento o con ahorro de batería: las mismas bolitas, movidas por el navegador (solo transform) y no cuadro por cuadro, para que no brinquen */
  if(document.documentElement.classList.contains('du-lento')){
    caja.innerHTML = '<u class="du-bl"><u></u><u></u></u>'; const [g, c] = caja.firstElementChild.children, G = [], C = [];
    for(let i = 0; i <= 36; i++){ const x = -30 * Math.cos(i / 18 * Math.PI), k = Math.max(0, 1 - Math.abs(x) / 21), s = k * k * (3 - 2 * k); G.push({ transform:`scale(${((10.4 + 3.6 * s) / 14).toFixed(4)})` }); C.push({ transform:`translateX(${(x / 13.2 * 100).toFixed(2)}%) scale(${((6.6 - .8 * s) / 6.6).toFixed(4)})` }); }
    g.animate(G, { duration:1080, iterations:Infinity }); c.animate(C, { duration:1080, iterations:Infinity }); return;
  }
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
/* Finanzas se abre al instante; mientras llega el dinero van las bolitas (duFinHTML) y se vuelve a pedir cada vez que se entra */
function duStripe(){
  const b = document.querySelector('.du-fin .du-bolas'); if(b && !b.firstElementChild) duBolas(b); duFinSale(!!duFinEs('.du-bolas'));
  if(!stLinked() && stCfg().on && Date.now() - (duStripe.t || 0) > 20000){ duStripe.t = Date.now(); stSyncStatus(true).then(j => { if(j && j.cambio && currentView === 'stripefin') render(); }); }
  if(stCfg().rev && !stLinked()){ clearTimeout(duStripe.r); duStripe.r = setTimeout(() => { if(currentView === 'stripefin' && !document.hidden) duStripe(); }, 25000); }      /* mientras lo revisan se pregunta solo */      /* ¿ya la aprobaron? */
  if(!stLinked() || stFin.cargando || Date.now() - (duStripe.t || 0) < 4000 && (stFin.data || stFin.err)) return;
  duStripe.t = Date.now(); stFinCargar();
}

/* ---------- Productos: como los de Shopify (captura del usuario, 26 dic 2026) ----------
   Blanca y sin tarjetas. Arriba el (+) agrega y los 3 puntitos llevan Categorías y Escanear. El buscador se queda fijo al bajar. Tocar el renglón edita; el puntito cambia su estado:
   activo = se vende · borrador = apagado (p.active false) · archivado = apagado y guardado aparte (p.archived), al final de su categoría. */
const DU_PIC = {
  toque:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9.200"/><path d="M8.300 10.200a5.200 5.200 0 0 1 0 3.600M11.200 8.800a8.200 8.200 0 0 1 0 6.400M14.100 7.500a11.300 11.300 0 0 1 0 9"/></svg>',
  charola:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7.300 4h9.400a2.500 2.500 0 0 1 2.400 1.900L21 13.500V17a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3v-3.500l1.900-7.600A2.500 2.500 0 0 1 7.300 4Z"/><path d="M3.200 13.500h4.600l1.200 2.200h6l1.200-2.200h4.600"/></svg>',
  mas:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9.200"/><path d="M12 8v8M8 12h8"/></svg>',
  si:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.400" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12.500 4.600 4.600L19 7.500"/></svg>'
};
const DU_EST = { activo:'Activo', borrador:'Desactivado', archivado:'Archivado' };
const duPr = {};
const duEstado = p => p.active ? 'activo' : p.archived ? 'archivado' : 'borrador';
const duPrecio = p => hasSizes(p) ? Math.min.apply(null, p.sizes.map(s => s.price)) : Number(p.price) || 0;
/* Las 2 flechitas del buscador, como en Historial y Clientes: ordena dentro de cada categoría */
const DU_PORD = { menu:'Orden del menú', nuevo:'Más recientes', nombre:'Nombre (A a Z)', menor:'Menor precio', mayor:'Mayor precio' };
const DU_PORDF = { nuevo:(a, b) => String(b.createdAt || '').localeCompare(String(a.createdAt || '')), nombre:(a, b) => String(a.name).localeCompare(String(b.name), 'es', { numeric:true, sensitivity:'base' }), menor:(a, b) => duPrecio(a) - duPrecio(b), mayor:(a, b) => duPrecio(b) - duPrecio(a) };
function duProdOrden(e){ duMenu(e, Object.keys(DU_PORD).map(k => ({ n:DU_PORD[k], si:(duPr.ord || 'menu') === k, ir:() => { duPr.ord = k; render(); duProdSube(); } }))); }
function duProductosHTML(){
  vpQuitarEjemplos();
  const todos = DB.getProducts(), cats = DB.getCategories(), edita = can('gestionarProductos'), q = productsSearch.trim();
  /* Lista dividida por categoría con su título (regresó el 28 dic, para saber hasta dónde se mueve cada uno); SIN pastillas arriba. Dentro de cada una: el orden del menú o el de las flechitas, y al final los archivados */
  const suya = p => cats.some(c => c.id === p.category) ? p.category : '-', l = todos.filter(p => !q || saleMatches(p, q)), partes = cats.map(c => [c.id, c.name]).concat([['-', 'Sin categoría']])
    .map(([id, n]) => ({ id, n, l:l.filter(p => suya(p) === id).sort((a, b) => (duEstado(a) === 'archivado') - (duEstado(b) === 'archivado') || (DU_PORDF[duPr.ord] ? DU_PORDF[duPr.ord](a, b) : 0)) })).filter(x => x.l.length);
  /* grupo = categoría + si está archivado; con otro orden, buscando o si va solo en su categoría no hay a dónde moverlo */
  const grupo = p => suya(p) + (duEstado(p) === 'archivado' ? '|a' : ''), van = {}; l.forEach(p => { van[grupo(p)] = (van[grupo(p)] || 0) + 1; }); const mueve = edita && !q && !DU_PORDF[duPr.ord];
  const fila = p => {
    const s = stockInfo(p), e = duEstado(p);
    const dentro = `<span class="du-pr-foto">${p.image ? `<img src="${vpThumb(p.image)}" alt="" ${vpImgA(vpThumb(p.image))}>` : DU_SINF}</span>
      <span class="du-pr-txt"><b>${vpNom(p.name)}</b><small>${hasSizes(p) ? 'Desde ' : ''}${formatMoney(duPrecio(p))}${p.soldOut ? ' · <i class="out"><b>Se acabó</b></i>' : s.control ? ` · <i class="${s.level}"><b>${fmtStock(p, s.stock)}</b> disponibles</i>` : ''}</small></span>`;
    return `<div class="prod-row du-pr" data-pid="${p.id}" data-g="${escapeHtml(grupo(p))}">${edita ? `<button type="button" class="du-pr-ir" ontouchmove="duLevaSigue(event)" onclick="openProductForm('${p.id}')">${dentro}</button><button type="button" class="du-pr-pt ${e}" onclick="duProdEstado(event, '${p.id}')" aria-label="${DU_EST[e]}. Cambiar estado de ${escapeHtml(p.name)}"><em>${DU_EST[e]}</em></button>${mueve && van[grupo(p)] > 1 ? `<button type="button" class="du-ct-g" ontouchstart="event.preventDefault()" onpointerdown="duProdMueve(event)" aria-label="Arrastrar ${escapeHtml(p.name)} para cambiar el orden">${duTr('<path d="M5 9h14M5 15h14"/>')}</button>` : ''}`
      : `<div class="du-pr-ir">${dentro}</div><span class="du-pr-pt ${e}" ><em>${DU_EST[e]}</em></span>`}</div>`;
  };
  /* Todavía sin productos: como la de Shopify (captura del usuario), sin buscador ni categorías */
  if(!todos.length) return `<section class="du-prs du-pr-cero du-pr-nada"><h2>${edita ? 'Agrega tu primer producto' : 'Todavía no hay productos'}</h2>${edita ? `<p>Sube tus productos con foto y precio, y empieza a recibir pedidos</p><button type="button" class="du-pr-negro" onclick="openProductForm()">${duTr('<path d="M12 5v14M5 12h14"/>')}Agregar producto</button>` : ''}</section>`;
  const sg = duSucs(), suc = sg.l.length > 1 ? 'Buscar en ' + sg.l.find(x => x.id === sg.on).n : 'Buscar';   /* dice de qué sucursal es este menú */
  const nada = `<div class="empty-state"><div class="empty-title">Sin resultados</div><div class="empty-text">No hay productos que coincidan con “${escapeHtml(q)}”.</div></div>`;
  return `<section class="du-prs"><div class="du-pr-fijo">
    <div class="du-pr-busca"><span>${DU_IC.lupa}</span><input type="search" id="productsSearch" placeholder="${escapeHtml(suc)}" aria-label="Buscar productos" autocomplete="off" enterkeyhint="search" value="${escapeHtml(productsSearch)}" oninput="onProductsSearch(this.value); duProdSube()"><button type="button" class="du-hi-o" onclick="duProdOrden(event)" aria-label="Ordenar">${DU_FLE}</button></div></div>
    <div class="du-pr-l">${l.length ? partes.map(x => (cats.length ? `<h3 data-g="${escapeHtml(x.id)}">${escapeHtml(x.n)}</h3>` : '') + x.l.map(fila).join('')).join('') : nada}</div></section>`;
}
function duProdSube(){ if(window.pageYOffset > 0){ window.scrollTo(0, 0); duFrena(); } }
/* Menú chico que sale junto a lo que se tocó: filas = [{ n, ic, si, rojo, ir }] */
function duMenu(e, filas, clase){
  /* El menú queda ENCIMA del botón (es el botón el que se estira, video de Shopify); si lo tocado es ancho o va abajo, junto a él */
  const t = e.currentTarget, chico = t instanceof Element && t.getBoundingClientRect().width <= 64, el = chico ? t.closest('.du-pr-ac') || t : null, r = (el || t).getBoundingClientRect(), m = document.createElement('div'), alto = Math.min(filas.length * 48 + 12, innerHeight * .6);
  m.className = 'du-menu' + (clase ? ' ' + clase : '');
  m.innerHTML = `<div role="menu" style="max-height:60vh;overflow-y:auto;top:${Math.max(12, Math.min(el ? r.top - 4 : r.bottom + 8, innerHeight - alto - 100))}px;right:${Math.min(innerWidth - 236, Math.max(14, innerWidth - r.right))}px">${filas.map(f => `<button type="button" role="menuitem"${f.rojo ? ' class="rojo"' : ''}>${f.ic || ''}<span>${escapeHtml(f.n)}</span>${f.si ? DU_PIC.si : ''}</button>`).join('')}</div>`;
  m.querySelectorAll('button').forEach((b, i) => b.onclick = filas[i].ir);
  duMenuSale(m, r, el);
}
/* GOTA (video de Shopify que mandó el usuario, medido cuadro por cuadro): el botón se estira como gota de agua, se vuelve el menú y al cerrar se recoge otra vez en el botón.
   Cada orilla va con su propio resorte (la de abajo primero, la de la izquierda al final). Es UNA sola forma: la redondez se corrige en cada cuadro para que no se deforme al estirarse (es chiquita: no pesa; en celulares lentos no se corrige) */
const duResorte = (t, amort, giro) => { const w = giro * Math.sqrt(1 - amort * amort); return t >= 1 ? 1 : 1 - Math.exp(-amort * giro * t) * (Math.cos(w * t) + amort * giro / w * Math.sin(w * t)); };
function duGota(c, b, el){
  const q = c.getBoundingClientRect(), g = document.createElement('div'), ancho = b.width > 64 && !el, ini = ancho ? { left:b.right - 46, right:b.right, top:b.top + b.height / 2 - 23, bottom:b.top + b.height / 2 + 23 } : { left:b.left, right:b.right, top:b.top, bottom:b.bottom };
  g.className = 'du-gota'; g.innerHTML = '<i></i>'; g.style.cssText = `position:${getComputedStyle(c).position};left:${q.left}px;top:${q.top}px;width:${q.width}px;height:${q.height}px`; const f = g.firstChild, rf = parseFloat(getComputedStyle(c).borderRadius) || 20, lento = document.documentElement.classList.contains('du-lento'); f.style.borderRadius = rf + 'px';
  c.parentNode.insertBefore(g, c); c.classList.add('du-gota-c');
  /* cuadros del recorrido: dónde va la gota y qué tan redonda (cierra: de menú a botón) */
  const corre = (de, a, v, ms, cierra) => {
    const T = [], B = [];
    for(let i = 0; i <= 24; i++){
      const t = i / 24, p = k => de[k] + (a[k] - de[k]) * v[k](t), l = p('left'), u = p('top'), an = Math.max(6, p('right') - l), al = Math.max(6, p('bottom') - u), x = an / q.width, y = al / q.height;
      const k = cierra ? Math.min(1, t * 2.2) : 1 - Math.min(1, Math.max(0, t - .12) / .62), R = rf + (Math.min(an, al) / 2 - rf) * k * k * (3 - 2 * k);
      T.push({ transform:`translate(${(l - q.left).toFixed(2)}px,${(u - q.top).toFixed(2)}px) scale(${x.toFixed(4)},${y.toFixed(4)})` }); B.push({ borderRadius:`${(R / x).toFixed(1)}px / ${(R / y).toFixed(1)}px` });
    }
    g.animate(T, { duration:ms, fill:'both' }); if(!lento) f.animate(B, { duration:ms, fill:'both' });
  };
  const turbio = lento ? {} : { filter:'blur(5px)' }, claro = lento ? {} : { filter:'blur(0)' }, ox = (ini.left + ini.right) / 2 - q.left, oy = (ini.top + ini.bottom) / 2 - q.top;
  c.style.transformOrigin = `${ox}px ${oy}px`; let quita = null;
  corre(ini, q, { bottom:t => duResorte(t, .72, 11), right:t => duResorte(t, .8, 10), left:t => duResorte(t, .84, 8.500), top:t => duResorte(t, .9, 9) }, 460); if(lento || !el) f.animate([{ opacity:0 }, { opacity:1 }], { duration:90 });
  c.animate([{ opacity:0, transform:'scale(.72)', ...turbio }, { opacity:1, transform:'none', ...claro }], { duration:270, delay:q.height > 170 ? 150 : 90, easing:'cubic-bezier(.23,1,.32,1)', fill:'backwards' });
  if(el) quita = el.animate([{ opacity:1, transform:'none' }, { opacity:0, transform:'scale(.8)' }], { duration:110, fill:'forwards' });
  /* Regreso: lo de adentro se borra, la gota se junta en el botón y el botón brinca tantito al recibirla */
  return () => {
    const e = { easing:'ease-out', fill:'forwards' };
    c.animate([{ opacity:getComputedStyle(c).opacity, transform:'none', ...claro }, { opacity:0, transform:'scale(.74)', ...turbio }], { duration:80, ...e });
    corre(q, ini, { bottom:t => duResorte(t, .95, 6.500), right:t => duResorte(t, .95, 9), left:t => duResorte(t, .92, 9.500), top:t => duResorte(t, .95, 9) }, 290, true);
    f.animate([{ opacity:1 }, { opacity:1, offset:.7 }, { opacity:el && !lento ? 1 : 0 }], { duration:290, fill:'forwards' });
    if(quita){ quita.cancel(); el.animate([{ opacity:0, transform:'scale(.7)' }, { opacity:0, transform:'scale(.7)', offset:.34 }, { opacity:1, transform:'scale(1.07)', offset:.66 }, { opacity:1, transform:'scale(.985)', offset:.84 }, { opacity:1, transform:'none' }], { duration:520, easing:'ease-out' }); }
    return 290;
  };
}
function duMenuSale(m, b, el){
  document.querySelectorAll('.du-menu').forEach(x => x.remove()); document.body.appendChild(m);
  const c = m.firstElementChild, calma = duCalma(), regresa = calma ? null : duGota(c, b, el); if(calma) c.animate([{ opacity:0 }, { opacity:1 }], { duration:160 });
  m.addEventListener('click', () => { m.style.pointerEvents = 'none'; const fin = () => m.remove(); if(!calma) return void setTimeout(fin, regresa()); c.animate([{ opacity:1 }, { opacity:0 }], { duration:120, fill:'forwards' }).onfinish = fin; setTimeout(fin, 200); }, { once:true });
}
function duProdMas(e){ duMenu(e, [{ n:'Categorías', ic:icon('tag'), ir:() => openCategoryManager() }].concat(typeof vpIaAbrir === 'function' ? [{ n:'Escanear con IA', ic:icon('camera'), ir:() => vpIaAbrir() }] : [])); }
function duProdEstado(e, id){
  const p = DB.getProducts().find(x => x.id === id); if(!p) return;
  const pon = k => () => {
    if(!requirePerm('gestionarProductos', 'No tienes permiso para administrar productos')) return;
    const l = DB.getProducts(), x = l.find(y => y.id === id); if(!x) return;
    x.active = k === 'activo'; if(k === 'archivado') x.archived = true; else delete x.archived;
    DB.saveProducts(l); render(); toast({ activo:'Producto activo', borrador:'Producto desactivado: no se vende', archivado:'Producto archivado' }[k]);
  };
  const punto = k => `<i class="du-pr-pt ${k}"></i>`;
  duMenu(e, ['activo', 'borrador', 'archivado'].map(k => ({ n:DU_EST[k], ic:punto(k), si:duEstado(p) === k, ir:pon(k) }))
    .concat([{ n:p.soldOut ? 'Ya hay otra vez' : 'Marcar: se acabó', ic:p.soldOut ? DU_PIC.si : icon('close'), ir:() => { duAcaboPon(id, !p.soldOut); render(); } }], llevaStock(p) && !p.soldOut ? [{ n:'Existencias', ic:icon('boxes'), ir:() => openStockForm(id) }] : [], [{ n:'Eliminar', ic:icon('trash'), rojo:true, ir:() => duBorraProd(id) }]));
}
/* Lo que se elimina se va hacia un lado y se desvanece antes de quitarse */
function duSeVa(els, fin){
  els = els.filter(Boolean); if(!els.length || duCalma()) return fin();
  const an = [];
  els.forEach(x => { x.style.pointerEvents = 'none'; an.push(x.animate([{ opacity:1, transform:'none' }, { opacity:0, transform:'translateX(-28px)' }], { duration:190, easing:'cubic-bezier(.4,0,.6,1)', fill:'forwards' })); });
  /* morphHTML reusa el renglón para el producto que sigue: si la animación se queda, ese sale invisible */
  setTimeout(() => { fin(); an.forEach(a => a.cancel()); els.forEach(x => { x.style.pointerEvents = ''; }); }, 200);
}
function duBorraProd(...ids){
  if(!requirePerm('gestionarProductos', 'No tienes permiso para administrar productos')) return;
  const l = DB.getProducts().filter(x => ids.includes(x.id)), uno = l.length === 1; if(!l.length) return;
  duAlerta(uno ? '¿Eliminar este producto?' : `¿Eliminar ${l.length} productos?`, `${uno ? `“${escapeHtml(l[0].name)}” se quita` : 'Se quitan'} de tu menú. Las ventas donde aparece${uno ? '' : 'n'} se quedan en tu historial.`, 'Eliminar', () => {
    duSelFin();
    duSeVa([...document.querySelectorAll('.du-pr[data-pid]')].filter(x => ids.includes(x.dataset.pid)), () => {
      DB.saveProducts(DB.getProducts().filter(x => !ids.includes(x.id))); cart = cart.filter(c => !ids.includes(c.productId)); cartLinkCheck(); dismissDemoHint(); toast(uno ? 'Producto eliminado' : l.length + ' productos eliminados'); render();
    });
  });
}
function duBorraCat(ids, listo){
  if(!requirePerm('gestionarProductos', 'No tienes permiso para administrar productos')) return;
  const l = DB.getCategories().filter(x => ids.includes(x.id)), uno = l.length === 1, n = DB.getProducts().filter(p => ids.includes(p.category)).length; if(!l.length) return;
  duAlerta(uno ? '¿Eliminar esta categoría?' : `¿Eliminar ${l.length} categorías?`, `${uno ? `“${escapeHtml(l[0].name)}” ` : ''}${n ? `${uno ? 'tiene' : 'Tienen'} ${n} producto${n === 1 ? '' : 's'}. No se ${n === 1 ? 'borra: pasa' : 'borran: pasan'} a “Sin categoría”.` : uno ? 'no tiene productos.' : 'No tienen productos.'}`, 'Eliminar', () => {
    duSelFin(); DB.saveCategories(DB.getCategories().filter(x => !ids.includes(x.id)));
    if(n){ const q = DB.getProducts(); q.forEach(p => { if(ids.includes(p.category)) p.category = UNCATEGORIZED.id; }); DB.saveProducts(q); }
    if(ids.includes(saleCategoryFilter)) saleCategoryFilter = 'todos'; toast(uno ? 'Categoría eliminada' : l.length + ' categorías eliminadas'); if(listo) listo(); else render();
  });
}
/* ---------- Dejar presionado = SELECCIONAR (captura de Shopify, lo pidió el usuario) ----------
   Palomita azul en lo elegido, tocar otros los suma o los quita, y barra blanca arriba de la de secciones: cuántos van (tocarlo cancela), Eliminar y "…" (Seleccionar todos).
   duSel = { cat: true si son categorías, ids, hoja: la hoja donde va (Categoría / Categorías) o null si es en Productos }. Las palomitas se ponen después de cada dibujo (duSelPinta) */
let duSel = null;
const DU_IC_QUITA = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="m9 9 6 6M15 9l-6 6"/></svg>';
const duSelId = el => el.dataset.pid || el.dataset.cat || el.dataset.c || '';
const duSelEls = () => duSel.hoja ? [...duSel.hoja.querySelectorAll('.du-hj-o[data-cat]')] : [...document.querySelectorAll(duSel.cat ? '.du-ct .du-hj-o[data-cat]' : '.du-pr[data-pid]')].filter(x => !['', '-'].includes(duSelId(x)));
function duSelToca(id){ duSel.ids.has(id) ? duSel.ids.delete(id) : duSel.ids.add(id); duSelPinta(); }
function duSelInicia(el){
  const hoja = el.closest('.du-hj, .du-cv'), cat = !el.dataset.pid, id = duSelId(el);
  if(duSel && duSel.cat === cat && duSel.hoja === hoja) return duSelToca(id);
  duSelFin(true); duSel = { cat, hoja, ids:new Set([id]) }; if(document.activeElement && document.activeElement.id === 'productsSearch') document.activeElement.blur();
  const b = document.createElement('div'); b.className = 'du-slb'; b.setAttribute('role', 'toolbar');
  b.innerHTML = `<button type="button" aria-label="Cancelar la selección">${DU_IC_QUITA}<b aria-live="polite"></b></button><button type="button" class="rojo">Eliminar</button><button type="button" aria-label="Más opciones">${DU_IC.puntos}</button>`;
  const [x, del, mas] = b.children; x.onclick = () => duSelFin();
  del.onclick = () => { const ids = [...duSel.ids], h = duSel.hoja; if(!duSel.cat) return duBorraProd(...ids); const bs = h ? duSelEls().filter(e => ids.includes(duSelId(e))) : null; duBorraCat(ids, bs && (() => h.classList.contains('du-cv') ? duSeVa(bs.map(e => e.parentNode), () => render()) : bs.forEach(e => e._borrada()))); };
  mas.onclick = () => { const r = mas.getBoundingClientRect(); duMenu({ currentTarget:{ getBoundingClientRect:() => ({ top:r.top, bottom:r.top - 86, left:r.left, right:r.right, width:r.width, height:r.height }) } }, [{ n:'Seleccionar todos', ic:DU_PIC.si, ir:() => { if(duSel){ duSelEls().forEach(e => duSel.ids.add(duSelId(e))); duSelPinta(); } } }], hoja ? 'du-vid' : ''); };
  (hoja && hoja.querySelector('.du-hj-v') || document.body).appendChild(b); duSel.barra = b; duSelPinta(true);
  if(!duCalma()) b.animate([{ opacity:0, transform:'translateY(26px)' }, { opacity:1, transform:'none' }], { duration:260, easing:'cubic-bezier(.32,.72,0,1)' });
}
/* La palomita crece escribiendo `scale` cuadro por cuadro: con el.animate Safari pasa a otra capa lo que va después (el nombre) y sus letras salían dobles */
function duBrota(i, de){
  if(duCalma()) return; let t0 = 0; i.style.scale = de;
  const f = t => { if(!t0) t0 = t - 16; const k = Math.min(1, (t - t0) / 190); i.style.scale = k < 1 ? de + (1 - de) * (1 - (1 - k) * (1 - k)) : ''; if(k < 1 && i.isConnected) requestAnimationFrame(f); }; requestAnimationFrame(f);
}
function duSelPinta(entra){
  if(!duSel) return;
  if(duSel.hoja ? !duSel.hoja.isConnected || duSel.hoja.style.pointerEvents === 'none' : currentView !== 'products' || document.querySelector('#modal-layer .modal-sheet')) return duSelFin(true);
  const hay = new Set((duSel.cat ? DB.getCategories() : DB.getProducts()).map(x => x.id)); duSel.ids.forEach(x => { if(!hay.has(x)) duSel.ids.delete(x); }); if(!duSel.ids.size) return duSelFin();
  duSelEls().forEach(e => {
    let i = e.querySelector(':scope > .du-sl'); const si = duSel.ids.has(duSelId(e)), nuevo = !i; if(nuevo){ i = document.createElement('i'); i.className = 'du-sl'; i.innerHTML = DU_PIC.si; e.prepend(i); }
    if(entra === true) duBrota(i, .5); else if(!nuevo && si && !i.classList.contains('si')) duBrota(i, .7);
    i.classList.toggle('si', si); e.classList.toggle('du-si', si);
  });
  (duSel.hoja || document.documentElement).classList.add('du-elige'); duSel.barra.querySelector('b').textContent = duSel.ids.size;
}
function duSelFin(ya){
  if(!duSel) return; const s = duSel, b = s.barra; duSelEls().forEach(e => { const i = e.querySelector(':scope > .du-sl'); if(i) i.remove(); e.classList.remove('du-si'); }); duSel = null;
  (s.hoja || document.documentElement).classList.remove('du-elige'); b.style.pointerEvents = 'none'; const fin = () => b.remove(); if(ya || duCalma()) return fin();
  b.animate([{ opacity:1, transform:'none' }, { opacity:0, transform:'translateY(26px)' }], { duration:170, easing:'ease-in', fill:'forwards' }).onfinish = fin; setTimeout(fin, 260);
}
/* Mientras se elige, tocar un renglón lo suma o lo quita en lugar de abrirlo */
document.addEventListener('click', e => {
  if(!duSel || !e.target.closest) return; const el = duSelEls().find(x => x.contains(e.target));
  if(e.target.closest('.du-ct-g')){ e.preventDefault(); e.stopPropagation(); }
  else if(el){ e.preventDefault(); e.stopPropagation(); duSelToca(duSelId(el)); }
  else if(e.target.closest(duSel.hoja ? '.du-hj-o.mas' : '#duAcc, #vpCelNav button')) duSelFin();
  else if(duSel.cat && !duSel.hoja && e.target.closest('.du-pr')){ e.preventDefault(); e.stopPropagation(); }
}, true);
{
  const CUAL = '.du-pr[data-pid], .du-hj-o[data-cat]'; let t = 0, x0 = 0, y0 = 0, hecho = false;
  /* Aquí NO va ninguna animación: el iPhone movía una copia del renglón y dejaba las letras DOBLES (dos veces lo reportó el usuario). Lo que se siente al presionar lo hace PRESIONAR, sin mover letras */
  const suelta = () => { clearTimeout(t); t = 0; duLeva = null; };
  document.addEventListener('touchstart', e => {
    suelta(); hecho = false; const el = e.touches.length === 1 && e.target.closest && e.target.closest(CUAL); if(!el || e.target.closest('button.du-pr-pt, .du-ct-g') || !can('gestionarProductos')) return;
    const cat = el.dataset.cat || el.dataset.c; if(!el.dataset.pid && (!cat || cat === '-')) return;
    x0 = e.touches[0].clientX; y0 = e.touches[0].clientY;
    t = setTimeout(() => {
      suelta(); if(!el.isConnected || document.querySelector('.du-al')) return; hecho = true; document.addEventListener('touchend', frena, { passive:false }); document.dispatchEvent(new Event('du-suelta')); try{ navigator.vibrate && navigator.vibrate(12); }catch(_){}
      duSelInicia(el); const asa = duSel && (el.closest('.du-cv .du-ct') || el.closest('.du-pr') || el).querySelector('.du-ct-g'); duLeva = asa && !asa.closest('.du-suc') ? { asa, y:y0 } : null;
    }, 430);
  }, { passive:true });
  document.addEventListener('touchmove', e => { if(t && (Math.abs(e.touches[0].clientX - x0) > 8 || Math.abs(e.touches[0].clientY - y0) > 8)) suelta(); }, { passive:true });
  /* Nada de escuchar touchend sin `passive` todo el tiempo: Android esperaba al código para soltar el vuelo en TODAS las pantallas. Se pone solo cuando ya se seleccionó */
  const frena = e => { document.removeEventListener('touchend', frena); if(hecho){ hecho = false; if(e.cancelable) e.preventDefault(); } };
  document.addEventListener('touchend', suelta, { passive:true });      /* al soltar no abre el producto ni cambia de categoría */
  document.addEventListener('touchcancel', () => { suelta(); hecho = false; }); window.addEventListener('scroll', () => { if(t) suelta(); }, { passive:true });
  document.addEventListener('contextmenu', e => { if(e.target.closest && e.target.closest(CUAL + ', .du-ct-g')) e.preventDefault(); });
}
{ const antes = window.renderProducts, f = function(){ return vpCasa() === 'inicio' ? duProductosHTML() : antes.apply(this, arguments); }; f.__vpIa = true; window.renderProducts = renderProducts = f; }

/* Botones de la derecha, arriba: en Tienda digital, compartir y la configuración */
function duBarra(){
  const c = document.querySelector('.topbar .topbar-right'); if(!c) return;
  let d = document.getElementById('duAcc'); if(!d){ d = document.createElement('div'); d.id = 'duAcc'; c.appendChild(d); }
  const x = currentView === 'menu' ? duArribaTi()
    : currentView === 'products' && can('gestionarProductos') && DB.getProducts().length ? `<div class="du-pr-ac"><button type="button" onclick="openProductForm()" aria-label="Agregar producto">${DU_PIC.mas}</button><button type="button" onclick="duProdMas(event)" aria-label="Más opciones">${DU_IC.puntos}</button></div>`
    : currentView === 'pedido' ? `<div class="du-pr-ac"><button type="button" onclick="duImprimir(du.venta)" aria-label="Imprimir ticket">${DU_IMP}</button><button type="button" onclick="sendTicketWhatsApp(du.venta)" aria-label="Compartir ticket">${icon('share')}</button></div>`
    : currentView === 'customers' && DB.getCustomers().length ? `<button type="button" class="du-red" onclick="openCustomerForm()" aria-label="Agregar cliente">${DU_PIC.mas}</button>`
    : currentView === 'promos' && isOwner() && promosList().length ? `<button type="button" class="du-red" onclick="duDesTipos()" aria-label="Crear descuento">${DU_PIC.mas}</button>`
    : currentView === 'usuarios' && isOwner() && (ownerUser() || {}).pin ? `<button type="button" class="du-red" onclick="duUsNuevo()" aria-label="Agregar personal">${DU_PIC.mas}</button>`
    : currentView === 'stripefin' && stLinked() ? `<button type="button" class="du-red" onclick="duFinMas(event)" aria-label="${stMenuOn() ? 'Apagar o desconectar los pagos con tarjeta' : 'Activar los pagos con tarjeta'}">${stMenuOn() ? duTr('<path d="M5 12h14"/>') : duTr('<path d="M12 5v14M5 12h14"/>')}</button>`
    : currentView === 'cliente' ? `<button type="button" class="du-red" onclick="duCliMas(event)" aria-label="Opciones del cliente">${DU_IC.puntos}</button>`
    : currentView === 'facturacion' && isOwner() && window.VPPremium && VPPremium.activo() && (duConPlay() || du.fact && du.fact.hay && du.factDe === (window.Cloud || Cloud).uid) ? `<button type="button" class="du-red" onclick="duFactMas(event)" aria-label="Opciones de tu plan">${DU_IC.puntos}</button>`
    : currentView === 'seccion' ? `<button type="button" class="du-red" onclick="duPuntos(event, du.sec)" aria-label="Opciones de la sección">${DU_IC.puntos}</button>`
    : currentView === 'diseno' ? `<div class="du-pr-ac"><button type="button" onclick="duDiPant(true)" aria-label="Ver en pantalla completa">${DU_DIC.pant}</button><button type="button" class="du-cora" data-id="${escapeHtml(du.dis || '')}" aria-pressed="${duGuardado().d.includes(du.dis)}" onclick="duGuarda('d', du.dis)" aria-label="Guardar diseño">${DU_IC.corazon}</button></div>`
    : currentView === 'account' ? `<button type="button" class="du-red du-campana" id="duCamp" onclick="duCampana(event)" aria-label="Notificaciones">${DU_IC.campana}${window.vpNotifHay && vpNotifHay() ? '<i></i>' : ''}</button>` : '';
  if(d._x !== x){ d._x = x; d.innerHTML = x; }
}

/* ---------- Después de dibujar: colores de arriba y de abajo ---------- */
(function(){
  const r0 = window.render; let vista = null, fondo = '', negro = '';
  window.render = render = function(){
    if(du.lleva && vista === currentView){ du.debeL = true; return; } du.lleva = false;      /* a medio arrastrar no se redibuja (llegó algo de otro aparato) */
    if(currentView === 'inicio' && vista === 'inicio' && du.mueve && document.querySelector('.du')){ du.debe = true; return; }
    if(vista === currentView && performance.now() < (du.entra || 0) && !/^(click|touch|pointer|key|input|change|submit|popstate)/.test((window.event || {}).type || '')){ clearTimeout(du.entraT); du.entraT = setTimeout(() => render(), du.entra - performance.now() + 20); return; }
    if(vista !== currentView){ duMideOtra(); document.querySelectorAll('.du-hj').forEach(x => x.cierra && x.cierra()); }      /* si se cambia de sección (Atrás del celular), la hoja no se queda encima */
    const x = r0.apply(this, arguments); duSelPinta();
    const cl = document.body.classList, app = vpCasa() === 'inicio' && DU_VISTAS.includes(currentView) && !cl.contains('dm-mode') && !cl.contains('auth-open');
    const h = document.documentElement, si = app && currentView === 'inicio';
    try{
      h.classList.toggle('du-ini', si); if(vista === 'diseno' && currentView !== 'diseno'){ h.classList.remove('du-di-on', 'du-di-ed'); if(du.di){ duDiGuarda(); du.di.full = false; } [h, document.body, document.getElementById('view')].forEach(x => { if(x && x.scrollLeft) x.scrollLeft = 0; }); }
      czVista(app && currentView === 'creador');
      /* iPhone: en todas las secciones la página es un documento normal, para que se vea detrás de la dirección */
      if(h.classList.contains('du-hondo') !== (app && h.classList.contains('vp-ios-safari'))){ h.classList.toggle('du-hondo'); if(window.vpIosSync) vpIosSync(); }
      if(si && vista !== 'inicio') duSubeYa();
      if(si){ const d = document.querySelector('.du'); duDesliza(d); d._pinta(); }
      const blanca = si || ['products', 'sale', 'mas'].includes(currentView), orilla = !app ? '' : blanca ? '#FFFFFF' : '#FFFFFF';
      if(negro !== orilla){
        negro = orilla; h.classList.toggle('du-app', app);
        /* Detrás de la hora: blanco en Inicio, también blanco en las demás secciones, blanco en lo demás. El elemento se cambia por otro para que Safari lo note */
        const o = document.getElementById('duOrilla'); if(o) o.remove();
        if(app){ const n = document.createElement('div'); n.id = 'duOrilla'; document.body.appendChild(n); }
        const m = document.querySelector('meta[name="theme-color"]'); if(m) m.content = orilla || '#FFFFFF';
      }
      const f = !app ? '' : blanca ? '#FFFFFF' : '#FFFFFF';
      if(fondo !== f){                                            /* también se cambia la pieza, para que Safari lo note */
        fondo = f; h.style.setProperty('--du-f', f || '#FFFFFF');
        const piso = duPiso(); if(!f) piso.remove();
      }
      if(app && vista && currentView !== vista && !du.lado && !h.classList.contains('du-carga') && !(window.event && window.event.type === 'popstate')) duEntraSec();
      if(app) duBarra();
      if(app && currentView === 'stripefin') duStripe();
      vista = currentView;
    }catch(e){ console.error('[inicio]', e); }
    return x;
  };
  /* Si la pantalla cambia de celular a tablet (o al revés), cada quien su pantalla principal */
  const mq = matchMedia('(max-width:699px)');
  const cambia = () => { if(currentView === 'inicio' && !mq.matches) goTo('sale'); };
  mq.addEventListener ? mq.addEventListener('change', cambia) : mq.addListener(cambia);
  /* Primera pantalla */
  if(currentView === 'sale') currentView = vpInicia();
  duCargaEspera();
  /* Al volver a la app: la campana al día */
  document.addEventListener('visibilitychange', () => { if(!document.hidden && currentView === 'inicio' && !document.body.classList.contains('auth-open')) render(); });
})();

/* ---------- Agregar / editar producto en celular, como la app de Shopify (capturas del usuario, 26 dic 2026) ----------
   La página ES el formulario (no una ventana fija encima): así en iPhone se ve detrás de la dirección.
   El formulario de siempre queda escondido en .du-pf-viejo y ESE es el que se guarda: lo que aquí no sale
   (tamaños, extras, combo, mayoreo, código…) se conserva tal cual al editar. */
let duPf = null;
const duPfE = id => document.getElementById(id);
function duPfTam(){ return duPfE('pfSizesOn').checked ? [...document.querySelectorAll('#pfSizeRows .size-row')] : null; }
function duPfPinta(){
  if(!duPf || !duPfE('duPfEst')) return;
  const e = duPfE('duPfEst'), d = duPfE('pfDesc').value.trim(), sel = duPfE('pfCategory'), c = sel.value && sel.selectedOptions[0], t = duPfTam(), f = duPfE('duPfFoto');
  e.textContent = duPf.activo ? 'Activo' : 'Desactivado'; e.classList.toggle('no', !duPf.activo);
  if(duPf.foto !== productFormImage){ duPf.foto = productFormImage; f.innerHTML = productFormImage ? `<img src="${vpThumb(productFormImage)}" alt="">` : `${DU_IC_FOTO}<span>Agregar foto</span>`; f.setAttribute('aria-label', productFormImage ? 'Cambiar foto' : 'Agregar foto'); }
  const nm = duPfE('pfName').value.trim(); duPfE('duPfNom').textContent = nm || 'Nombre'; duPfE('duPfNom').classList.toggle('si', !!nm);
  duPfE('duPfDesc').textContent = d || 'Agregar descripción'; duPfE('duPfDesc').classList.toggle('si', !!d);
  duPfE('duPfCat').textContent = c ? c.textContent : 'Seleccionar categoría';
  const pr = t ? t.map(x => parseFloat(x.querySelector('.pf-size-price').value)).filter(x => x >= 0) : [parseFloat(duPfE('pfPrice').value) || 0];
  const hay = pr.some(x => x > 0); duPfE('duPfPre').textContent = hay ? (t ? 'Desde ' : '') + formatMoney(Math.min.apply(null, pr)) : 'Precio'; duPfE('duPfPre').classList.toggle('si', hay);
  const n = duPfE('duPfCant'), v = duPfE('pfStockOn').checked ? duPfE('pfStock').value : ''; if(document.activeElement !== n) n.value = v;
  duPfE('duPfOk').disabled = !duPfE('pfName').value.trim() || !(duPf.nuevo || duPf.toco);
}
/* Hay cambios solo si algo quedó distinto a como estaba: si se regresa a lo de antes, no hay nada que guardar ni que preguntar */
function duPfFirma(){
  const v = k => duPfE(k).value.trim(), n = k => v(k) === '' ? '' : Number(v(k)), x = duPf.x, t = duPfTam();
  return JSON.stringify([v('pfName'), v('pfDesc'), v('pfCategory'), t ? t.map(f => Number(f.querySelector('.pf-size-price').value)) : [n('pfPrice'), n('pfCost')], duPfE('pfStockOn').checked ? n('pfStock') : '', duPf.activo, productFormImage || '', x.tax ?? null, x.uprice ? [Number(x.uprice.qty), x.uprice.unit] : 0, x.descHtml || '']);
}
/* Acomodo propio (28 dic, lo dio el usuario): foto a la izquierda y a su lado Nombre y Precio; abajo Descripción, Categoría e Inventario. Todo se escribe en su hoja completa */
function duPfNombre(){ const i = duPfE('pfName'); duHojaDato({ titulo:'Nombre', label:'Nombre del producto', valor:i.value, atr:'maxlength="80" autocomplete="off" autocapitalize="sentences"', guarda(c){ const n = c.value.trim(); if(!n){ toast('Escribe el nombre'); return false; } i.value = n; duPfToco(); } }); }
function duPfFotoToca(e){
  const pide = () => duPfE('pfPhotoInput').click(); if(!productFormImage) return pide();
  duMenu(e, [{ n:'Cambiar foto', ic:DU_IC_FOTO, ir:pide }, { n:'Quitar foto', ic:icon('trash'), rojo:true, ir:() => { removeProductPhoto(); duPfToco(); } }]);
}
function duPfToco(){ duPf.toco = duPfFirma() !== duPf.firma; duPfPinta(); }
const DU_PF_IC = {
  mas:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9.500"/><path d="M12 7.800v8.400M7.800 12h8.400"/></svg>',
  foto:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><path d="m3.500 15.500 4-4 5 5 2.500-2.500 5 4.500"/><circle cx="14.800" cy="8.600" r="1.200" fill="currentColor"/></svg>',
  fl:'<svg class="fl" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 5 7 7-7 7"/></svg>'
};
{ const antes = openProductForm; window.openProductForm = openProductForm = function(id){
  /* iPhone se desliza en pedacitos de pixel: con la página en un número entero, el formulario no se recorre ese pedacito al terminar de entrar */
  if(vpCasa() === 'inicio' && window.pageYOffset % 1) window.scrollTo(0, Math.round(window.pageYOffset));
  const y = Math.round(window.pageYOffset), sola = !document.querySelector('#modal-layer .modal-overlay'); antes.apply(this, arguments);
  const sh = document.querySelector('#modal-layer .modal-sheet'), viejo = duPfE('pfName') && document.createElement('div');
  if(!viejo || vpCasa() !== 'inicio') return;
  const p = id ? DB.getProducts().find(x => x.id === id) : null;
  viejo.className = 'du-pf-viejo'; viejo.hidden = true; viejo.append(...sh.childNodes);
  sh.className = 'modal-sheet du-pf'; duPf = { id:id || '', nuevo:!p, activo:p ? !!p.active : true, x:{ tax:p ? p.tax : null, uprice:p ? p.uprice : null, descHtml:p ? p.descHtml : null }, toco:false, foto:0, y };
  sh.innerHTML = `<header class="du-pf-top"><button type="button" onclick="duPfSale()" ${currentView === 'mas' ? `aria-label="Regresar">${DU_IC.atras}` : `aria-label="Cerrar">${icon('close')}`}</button><h2 class="vz-sr">${p ? 'Editar producto' : 'Agregar producto'}</h2><button type="button" id="duPfOk" onclick="duPfGuarda()">Guardar</button></header>
    <button type="button" class="du-pf-c du-pf-est" onclick="duPfEstado()"><b>Estado del producto</b><em id="duPfEst"></em>${DU_PF_IC.fl}</button>
    <div class="du-pf-dos"><button type="button" class="du-pf-foto" id="duPfFoto" onclick="duPfFotoToca(event)"></button><div class="du-pf-c">
      <button type="button" class="du-pf-f" onclick="duPfNombre()" aria-label="Nombre"><span id="duPfNom"></span>${DU_PF_IC.fl}</button>
      <button type="button" class="du-pf-f" onclick="duPfPrecio()" aria-label="Precio"><span id="duPfPre"></span>${DU_PF_IC.fl}</button></div></div>
    <button type="button" class="du-pf-c du-pf-f du-pf-de" onclick="duPfDescribe()">${DU_PF_IC.mas}<span id="duPfDesc"></span>${DU_PF_IC.fl}</button>
    <h3>Categoría</h3><button type="button" class="du-pf-c du-pf-f" onclick="duPfCategoria()">${DU_PF_IC.mas}<span id="duPfCat"></span>${DU_PF_IC.fl}</button>
    <h3>Inventario</h3><div class="du-pf-c du-pf-inv"><span id="duPfDis">Disponibles</span><button type="button" onclick="duPfSuma(-1)" aria-label="Quitar uno">${icon('minus')}</button><span class="du-pf-n"><input id="duPfCant" type="number" inputmode="numeric" min="0" step="any" placeholder="Sin límite" aria-labelledby="duPfDis"></span><button type="button" onclick="duPfSuma(1)" aria-label="Agregar uno">${icon('plus')}</button></div>`;
  sh.appendChild(viejo);
  duPfE('duPfCant').oninput = e => duPfCantidad(e.target.value);
  new MutationObserver(() => { if(duPf && duPf.foto !== productFormImage) duPfToco(); }).observe(duPfE('pfPhotoBox'), { childList:true });      /* ya se leyó la foto elegida */
  duPf.firma = duPfFirma(); duPfPinta(); duPfEntra(sh.parentNode, y, sola); duPfTecla(sh); const fija = () => { if(!document.documentElement.classList.contains('du-pf-va')) sh.classList.add('fija'); }; sh.addEventListener('touchmove', fija, { passive:true, capture:true });      /* al final: mide la pantalla, y antes de du-pf-va eso recorría la lista */
}; }
/* Entra de lado, desde la derecha, como Cuenta, y al cerrar se va a la derecha (subiendo desde abajo se veía gris atrás y no le gustó al usuario): blanca y SIN sombra. Mientras se mueve va flotando (html.du-pf-va); al llegar, la página ya es el formulario */
function duPfEntra(ov, y, sola){
  const h = document.documentElement, fin = () => { if(!h.classList.contains('du-pf-va') || !ov.isConnected) return; h.classList.remove('du-pf-va'); ov.style.top = ''; window.scrollTo(0, 0); };
  if(!sola || duCalma()) return window.scrollTo(0, 0);
  h.classList.add('du-pf-va'); if(h.classList.contains('du-hondo')) ov.style.top = y / (ov.currentCSSZoom || 1) + 'px';
  /* Se mueve la hoja DENTRO de su caja, que la recorta: si se saliera de la pantalla, el celular haría la página más ancha */
  ov.querySelector('.du-pf').animate([{ transform:'translateX(100%)' }, { transform:'translateX(0)' }], { duration:420, easing:'cubic-bezier(.32,.72,0,1)' }).onfinish = fin; setTimeout(fin, 580);
}
/* Dónde quedará algo que todavía se está moviendo: sin contar lo que le falta a la animación */
const duCorrido = x => { const t = x ? getComputedStyle(x).transform : 'none'; return t === 'none' ? 0 : new DOMMatrixReadOnly(t).m42; };
/* Alto del teclado: el último que se vio en este celular, para acomodar bien ANTES de que abra */
let duTecAlto = Number(localStorage.getItem('vp_tec_alto')) || 0;
const duTecVio = h => { if(h > 90 && Math.abs(h - duTecAlto) > 2){ duTecAlto = h; try{ localStorage.setItem('vp_tec_alto', h); }catch(_){} } };
/* Abre el teclado con una casilla invisible que ya está arriba, y pasa a la de verdad cuando terminó de deslizarse. Si se enfoca en movimiento, el iPhone brinca de golpe y deja la rayita de escribir en otro lado (video del usuario) */
/* La hoja es algo que se desliza y en reposo está hasta abajo (scrollTop = S): sin sumarlo, la casilla invisible quedaba arriba, fuera de la pantalla, y Safari se iba a buscarla (Descripción "se va muy pa arriba" y sin teclado) */
const duFocoY = (m, y) => y + (m.classList.contains('nat') ? m.scrollTop : 0) + 'px';
function duPuente(i, donde, top, luego){
  const f = document.createElement('input'); f.className = 'du-foco'; f.type = i.type; f.inputMode = i.inputMode; f.tabIndex = -1; f.setAttribute('aria-hidden', 'true'); f.style.top = duFocoY(donde, top); donde.appendChild(f); f.focus({ preventScroll:true });
  let n = 0; const c = i.closest('.du-pf-c');
  const pasa = () => { if(c && c.getAnimations().length && n++ < 12) return setTimeout(pasa, 40); if(document.activeElement === f){ const v = f.value; luego(); if(v) document.execCommand('insertText', false, v); } f.remove(); };
  setTimeout(pasa, 370);
}
/* Teclado en Nombre y Disponibles: la PÁGINA no se mueve (así Safari no se lleva la X y Guardar ni deja blanco abajo); lo de adentro se desliza hasta dejar la casilla a la vista y al cerrar el teclado regresa igual de suave */
function duPfTecla(sh){
  const vv = window.visualViewport, lleno = vv ? vv.height : innerHeight, ins = [duPfE('duPfCant')], vis = () => vv ? vv.height : innerHeight, puente = () => document.activeElement && document.activeElement.classList.contains('du-foco'), enfoco = () => ins.includes(document.activeElement) || puente();
  let y = null, k = 0, ty = 0, t0 = 0, tq = 0, antes = '', meta = null;
  const partes = () => [...sh.children].filter(x => !x.matches('.du-pf-top, .du-pf-viejo, .du-foco'));
  const mueve = (a, ya) => {
    if(Math.abs(a - k) < 1) return; k = a;
    partes().forEach(x => { const de = duCorrido(x); x.style.transform = k ? `translateY(${-k}px)` : ''; if(!ya && !duCalma()) x.animate([{ transform:`translateY(${de}px)` }, { transform:`translateY(${-k}px)` }], { duration:360, easing:'cubic-bezier(.32,.72,0,1)' }); });
  };
  const acomoda = i => {
    const v = vis(), real = lleno - v > 90, tope = (real ? v : duTecAlto ? lleno - duTecAlto : lleno * .46) - 22, c = i.closest('.du-pf-c'); if(real) duTecVio(lleno - v);
    if(y === null) y = window.pageYOffset; mueve(Math.max(0, Math.round(i.getBoundingClientRect().bottom - duCorrido(c) - (window.pageYOffset - y) * -1 - tope)));
  };
  const suelta = ya => { if(y === null) return; const a = y; y = null; mueve(0, ya); if(Math.abs(window.pageYOffset - a) > 1) window.scrollTo(0, a); };
  sh._suelta = () => { if(enfoco()) document.activeElement.blur(); suelta(true); };
  /* Si Safari de todos modos empuja la página, regresa */
  const cuida = () => { if(!sh.isConnected) return window.removeEventListener('scroll', cuida); if(window.pageYOffset > 0 && !document.documentElement.classList.contains('du-pf-va')) sh.classList.add('fija'); if(y === null) return; clearTimeout(tq); tq = setTimeout(() => { if(y !== null && Math.abs(window.pageYOffset - y) > 1) window.scrollTo(0, y); }, 60); };
  window.addEventListener('scroll', cuida, { passive:true });
  sh.addEventListener('touchstart', e => { ty = e.touches[0].clientY; t0 = e.timeStamp; }, { passive:true });
  sh.addEventListener('touchmove', e => { if(enfoco() && e.cancelable && !(ins.includes(e.target) && e.timeStamp - t0 > 350)) e.preventDefault(); }, { passive:false });
  const pon = i => { i.focus({ preventScroll:true }); i.select(); };
  sh.addEventListener('touchend', e => {
    if(Math.abs(e.changedTouches[0].clientY - ty) > 8) return; const i = ins.find(x => x === e.target);
    if(i && i !== document.activeElement){ e.preventDefault(); if(puente()) return; const va = k; meta = i; acomoda(i); if(Math.abs(k - va) < 1 || duCalma()) pon(i); else duPuente(i, sh, window.pageYOffset + 110, () => pon(i)); }
    else if(!i && enfoco() && !e.target.closest('button')) document.activeElement.blur();      /* tocar fuera lo cierra */
  });
  sh.addEventListener('focusin', e => { if(!ins.includes(e.target)) return; antes = ins[0].value; acomoda(e.target); });
  sh.addEventListener('focusout', e => { if(e.target === ins[0] && ins[0].value !== antes) duPfRueda(antes, ins[0].value, 1); setTimeout(() => { if(!enfoco()) suelta(); }, 0); });
  if(vv) vv.addEventListener('resize', () => { if(sh.isConnected && y !== null && lleno - vis() > 90 && enfoco()) acomoda(puente() ? meta : document.activeElement); });
}
function duPfBaja(sh, sy, y){
  const hondo = document.documentElement.classList.contains('du-hondo'), g = document.createElement('div'); g.className = 'du-pf-gh'; g.inert = true;
  if(hondo) g.style.cssText = `position:absolute;top:${y}px;height:${innerHeight + 240}px`;
  sh.style.setProperty('margin-top', -sy + 'px', 'important'); g.appendChild(sh); sh.querySelector('.du-pf-top').style.top = sy + 'px'; document.body.appendChild(g);
  const fin = () => g.remove(); sh.animate([{ transform:'translateX(0)' }, { transform:'translateX(100%)' }], { duration:380, easing:'cubic-bezier(.32,.72,0,1)', fill:'forwards' }).onfinish = fin; setTimeout(fin, 520);
}
function duPfCantidad(v){ const on = v !== ''; duPfE('pfStockOn').checked = on; duPfE('pfStock').value = on ? Math.max(0, Number(v) || 0) : ''; duPfToco(); }
/* Vacío = "Sin límite" (no se lleva la cuenta). Bajar de 0 lo regresa a "Sin límite" */
function duPfSuma(d){ const n = duPfE('duPfCant'), va = n.value; duPfSumaYa(d); duPfRueda(va, n.value, d); }
/* El número nuevo sube desde abajo y el de antes se va por arriba (al quitar, al revés) */
function duPfRueda(va, viene, d){
  const c = duPfE('duPfCant').parentNode; if(va === viene || duCalma()) return; c.querySelectorAll('b').forEach(x => x.remove()); c.classList.add('va');
  const pon = (v, k) => { const b = document.createElement('b'); b.setAttribute('aria-hidden', 'true'); b.textContent = v === '' ? 'Sin límite' : v; if(v === '') b.style.cssText = 'font-size:15.300px;font-weight:500;color:var(--du-g)'; c.appendChild(b); return b.animate(k, { duration:320, easing:'cubic-bezier(.22,1,.36,1)', fill:'both' }); };
  const s = d > 0 ? 1 : -1; pon(va, [{ transform:'none', opacity:1 }, { transform:`translateY(${-90 * s}%)`, opacity:0 }]);
  const a = pon(viene, [{ transform:`translateY(${90 * s}%) scale(.8)`, opacity:0 }, { transform:'none', opacity:1 }]), fin = () => { if(a.effect.target.isConnected){ c.querySelectorAll('b').forEach(x => x.remove()); c.classList.remove('va'); } }; a.onfinish = fin; setTimeout(fin, 460);
}
function duPfSumaYa(d){ const n = duPfE('duPfCant'), v = n.value === '' ? (d > 0 ? 1 : '') : Number(n.value) + d; n.value = v === '' || v < 0 ? '' : r3(v); duPfCantidad(n.value); }
function duPfGuarda(){
  if(!duPf || duPfE('duPfOk').disabled) return;
  const t = duPfTam(), id = duPf.id, activo = duPf.activo, mas = duPf.x;
  if(!t && duPfE('pfPrice').value === '') return duPfPrecio();
  /* El estado se guarda junto con lo demás */
  const g = DB.saveProducts;
  DB.saveProducts = function(l){ const x = id ? l.find(y => y.id === id) : l[l.length - 1]; if(x){ x.active = activo; if(activo) delete x.archived; Object.keys(mas).forEach(k => { if(mas[k] == null) delete x[k]; else x[k] = mas[k]; }); } return g.apply(this, arguments); };
  try{ vpSaveProduct(id); }finally{ DB.saveProducts = g; }
  if(!duPf && currentView === 'mas') goTo('products');      /* se agregó desde las 3 rayitas: se ve en su lista */
}
function duPfSale(luego){
  const fin = () => { closeModal(); if(luego) luego(); };
  if(duPf && duPf.toco) duAlerta('¿Descartar los cambios?', 'Lo que escribiste en este producto no se va a guardar.', 'Descartar', fin); else fin();
}
{ const antes = closeModal; window.closeModal = closeModal = function(){
  const sh = duPf && document.querySelector('#modal-layer .du-pf'), y = sh ? duPf.y : null, h = document.documentElement;
  if(sh){
    const va = h.classList.contains('du-pf-va'), sy = va ? 0 : window.pageYOffset; h.classList.remove('du-pf-va');
    if(!duCalma()){ sh.querySelector('.du-pf-viejo').remove(); duPfBaja(sh, sy, y); }
  }
  antes.apply(this, arguments);
  if(y !== null){ duPf = null; document.querySelectorAll('.du-hj').forEach(h => h.remove()); window.scrollTo(0, y); }
}; }
/* La barra de abajo se queda a la vista: si se toca, primero pregunta por lo que falta guardar */
document.getElementById('vpCelNav').addEventListener('click', e => {
  const b = e.target.closest('button'); if(!b || !duPf || !document.querySelector('#modal-layer .du-pf')) return;
  e.preventDefault(); e.stopPropagation(); duPfSale(() => b.click());
}, true);

/* Hoja de vidrio que sube desde abajo (captura del usuario) */
/* alta = función de Guardar: hoja que llena la pantalla, como las de Shopify. La X se vuelve "Cancelar | Guardar" cuando algo cambió (m.toco) */
function duHoja(titulo, html, alta, encima){
  if(document.querySelector('.du-hj') && !encima) return;
  const pf = document.querySelector('#modal-layer .du-pf'); if(pf && pf._suelta) pf._suelta();
  const m = document.createElement('div'), calma = duCalma(), vv = window.visualViewport; m.className = 'du-hj' + (alta ? ' alta' : ''); const yIni = window.pageYOffset;
  m.innerHTML = `<div role="dialog" aria-modal="true" aria-label="${titulo}">${alta ? `<div class="du-hj-v"><i></i><header><button type="button" class="x" aria-label="Cerrar">${icon('close')}</button><h2>${titulo}</h2><button type="button" class="ok" hidden>Guardar</button></header>${html}</div>` : `<i></i><h2>${titulo}</h2>${html}`}</div>`;
  const hondo = document.documentElement.classList.contains('du-hondo'), alto = Math.max(document.documentElement.scrollHeight, window.pageYOffset + innerHeight + 240);
  if(hondo) m.style.height = alto + 'px';
  document.body.appendChild(m);
  const c = m.firstElementChild; if(!encima) duSelFin(true);
  /* DESLIZAMIENTO PROPIO DEL CELULAR (28 dic; el iPhone con ahorro de batería baja a la mitad todo lo que se mueve con JavaScript y al jalarla se sentía trabada):
     la hoja entera (m) es algo que se desliza. En reposo está hasta abajo (S) y jalar hacia abajo es deslizar normal, a 60 cuadros. `translate` en c y tapa solo la baja esos S px.
     Con algo escrito sin guardar se apaga (overflow hidden) y la mueve `arrastra`, con resistencia y sin cerrarse */
  const S = Math.round(Math.max(innerHeight, vv ? vv.height : 0)) + (hondo ? 160 : 40), pila = document.createElement('u'); pila.className = 'du-hj-z'; pila.style.top = S + 'px'; m.appendChild(pila); m.classList.add('nat'); c.style.translate = `0 ${S}px`; m.scrollTop = S;
  const nat = () => m.classList.contains('nat'), baja = () => Math.max(0, S - m.scrollTop);
  /* Blanco detrás de la orilla de arriba: por el huequito y las esquinas se asomaba cortado lo del producto ("Multimedia") */
  let tapa = null; if(alta){ tapa = document.createElement('i'); tapa.className = 'du-hj-w'; if(hondo) tapa.style.top = yIni - 160 + 'px'; tapa.style.translate = `0 ${S}px`;      /* más arriba: Safari enseña lo de la página detrás de la hora */
    m.insertBefore(tapa, c); if(!calma) tapa.animate([{ opacity:0 }, { opacity:0, offset:.6 }, { opacity:1 }], { duration:340 }); }

  const abajo = calma ? { opacity:0 } : { transform:`translateY(calc(100% + ${hondo ? 260 : 20}px))` }, bien = calma ? { opacity:1 } : { transform:'translateY(0)' };
  if(!alta) m.animate([{ backgroundColor:'rgba(0,0,0,0)' }, { backgroundColor:'rgba(0,0,0,.2)' }], { duration:240 }); c.animate([abajo, bien], { duration:340, easing:'cubic-bezier(.32,.72,0,1)' });
  /* Con el teclado abierto la hoja queda justo arriba de él */
  let lleno = 0, tq = 0, cae = 0;      /* cae: el teclado se está yendo (Safari avisa hasta que terminó; si se le espera, la barra baja tarde) */
  /* iPhone: al abrir el teclado Safari empuja la página. La hoja NO la persigue (eso era lo que temblaba): se queda donde está y, ya que se calma, la página regresa a su lugar */
  const quieto = () => { clearTimeout(tq); tq = setTimeout(() => { if(m.isConnected && !ya && window.pageYOffset !== yIni) window.scrollTo(0, yIni); }, 90); };
  /* Lo de adentro cambia de lugar sin brincar: se mide antes y después, y se desliza la diferencia */
  const suave = f => {
    const l = m.querySelector('.du-hj-l'), x = l.firstElementChild, a = x.getBoundingClientRect().top; f(l); const d = a - x.getBoundingClientRect().top;
    if(Math.abs(d) > 1 && !calma) x.animate([{ transform:`translateY(${d}px)` }, { transform:'none' }], { duration:300, easing:'cubic-bezier(.32,.72,0,1)' });
  };
  const sinTecla = () => { setTimeout(() => { if(m.isConnected && !ya && !m.querySelector('.du-hj-v').contains(document.activeElement) && !document.activeElement.classList.contains('du-foco')){ cae = Date.now() + 650; mide(); suave(l => { l.classList.remove('sitio'); l.scrollTop = 0; }); } }, 0); [300, 700].forEach(t => setTimeout(() => { if(m.isConnected && !ya) mide(); }, t)); };      /* al quitar el teclado, regresa a donde empezó */
  const mide = () => sube();
  const sube = () => {
    if(alta){
      const vis = Date.now() < cae ? lleno : vv ? vv.height : innerHeight, arr = hondo ? yIni : vv ? vv.offsetTop : 0, l = m.querySelector('.du-hj-l'), a = document.activeElement; lleno = Math.max(lleno, vis); const tecla = lleno - vis > 90, lista = m.querySelector('.du-hj-m');
      c.style.top = `calc(env(safe-area-inset-top) + ${arr + 5}px)`; if(hondo) c.style.height = alto - arr - 5 + 'px';
      /* Precio NO se encoge con el teclado: lo de adentro sigue por detrás de la dirección y las flechitas (encogerlo dejaba una franja blanca); solo gana lo justo para bajar hasta la última opción */
      c.firstElementChild.style.height = `calc(${lista ? lleno + (hondo ? 90 : 0) - 5 : vis - 5}px - env(safe-area-inset-top))`;
      if(lista) lista.style.paddingBottom = tecla ? lleno - vis + (hondo ? 90 : 0) + 20 + 'px' : ''; m.classList.toggle('tecla', tecla); if(tecla && Date.now() > cae) duTecVio(lleno - vis); if(tecla && l.classList.contains('sitio')) suave(() => l.classList.remove('sitio'));      /* ya con el teclado, solo se baja hasta donde hay algo */
      if(l.contains(a) && a.tagName === 'INPUT'){ const r = a.closest('label').getBoundingClientRect(), fin = (hondo ? yIni - window.pageYOffset : vv ? vv.offsetTop : 0) + vis - 12, ini = m.querySelector('header').getBoundingClientRect().bottom + 8, k = duCorrido(lista), d = r.bottom - k > fin ? r.bottom - k - fin : r.top - k < ini ? r.top - k - ini : 0; if(d) suave(() => { l.scrollTop += d; }); }
      return;
    }
    /* iPhone: la hoja es parte de la página, NO fija: si algo fijo toca la orilla (también al ir subiendo), Safari pinta de blanco la zona de la dirección */
    if(hondo){ c.style.bottom = alto - (vv ? vv.pageTop + vv.height : window.pageYOffset + innerHeight) + 12 + 'px'; return; }
    const t = vv ? innerHeight - vv.height - vv.offsetTop : 0; c.style.marginBottom = t > 90 ? t + 'px' : '';
  }; sube(); const alMover = alta && hondo ? quieto : sube, alCambiar = alta ? () => { mide(); if(hondo) quieto(); } : sube;
  if(vv){ vv.addEventListener('resize', alCambiar); vv.addEventListener('scroll', alMover); } if(alta && hondo) window.addEventListener('scroll', quieto, { passive:true });
  let ya = false;
  m.cierra = () => {
    if(ya) return; ya = true; const yN = nat() ? baja() : 0; m.classList.remove('nat'); if(duSel && duSel.hoja === m) duSelFin(true); document.removeEventListener('keydown', esc, true); if(vv){ vv.removeEventListener('resize', alCambiar); vv.removeEventListener('scroll', alMover); } window.removeEventListener('scroll', quieto); clearTimeout(tq); m.style.pointerEvents = 'none'; if(m.contains(document.activeElement)) document.activeElement.blur();
    if(tapa) tapa.remove(); else m.animate([{ backgroundColor:'rgba(0,0,0,.2)' }, { backgroundColor:'rgba(0,0,0,0)' }], { duration:200, fill:'forwards' });
    if(alta && hondo && window.pageYOffset !== yIni) window.scrollTo(0, yIni);
    const fin = () => m.remove(), dedo = dy > 0 || yN > 0; c.animate([dedo ? { transform:`translateY(${dy}px)` } : bien, abajo], { duration:dedo ? 260 : 200, easing:dedo ? 'cubic-bezier(.32,.72,0,1)' : 'cubic-bezier(.4,0,1,1)', fill:'forwards' }).onfinish = fin; setTimeout(fin, 320);
  };
  let sucia = false;
  /* Tocar afuera o jalarla: si ya se escribió algo, primero pregunta */
  const quita = () => sucia ? duAlerta('¿Descartar los cambios?', 'Lo que cambiaste aquí no se va a guardar.', 'Descartar', () => m.cierra()) : m.cierra();
  if(alta){
    const x = m.querySelector('header .x'), ok = m.querySelector('header .ok');
    x.onclick = () => m.cierra(); ok.onclick = () => { if(alta() !== false) m.cierra(); };
    /* Si lo que se cambió vuelve a quedar como estaba, regresa la X y se quita Guardar */
    m.toco = () => {
      const si = !m.estado || m.estado() !== m.estado0; if(si === sucia) return; sucia = si; m.classList.toggle('nat', !si); m.scrollTop = S; const de = x.offsetWidth, op = getComputedStyle(ok).opacity, vio = !ok.hidden; [x, ok].forEach(b => b.getAnimations().forEach(a => a.cancel()));
      if(si){ x.textContent = 'Cancelar'; x.removeAttribute('aria-label'); } else { x.innerHTML = m.atras ? DU_IC.atras : icon('close'); x.setAttribute('aria-label', m.atras ? 'Regresar' : 'Cerrar'); }
      ok.style.pointerEvents = si ? '' : 'none'; if(si) ok.hidden = false; if(calma){ ok.hidden = !si; return; }
      /* La X se estira hasta ser Cancelar y Guardar crece desde su orilla; al regresar se recogen igual */
      const t = { duration:si ? 300 : 220, easing:'cubic-bezier(.32,.72,0,1)' }, chico = { opacity:0, transform:'scale(.7)' }, bien = { opacity:1, transform:'none' };
      x.animate([{ width:de + 'px', color:'transparent' }, { color:'transparent', offset:.3 }, { width:x.offsetWidth + 'px', color:'#0B0B0C' }], t);
      ok.animate(si ? [vio ? { opacity:op } : chico, bien] : [{ opacity:op, transform:'none' }, chico], t).onfinish = () => { ok.hidden = !sucia; };
    };
    m.addEventListener('focusin', () => { cae = 0; setTimeout(sube, 60); }); m.addEventListener('focusout', sinTecla);
    /* Las casillas las enfoca la app y no Safari, que al tocarlas las subía y luego regresaban; la que quedaría debajo del teclado se acomoda ANTES de abrirlo */
    let ty = 0; m.addEventListener('touchstart', e => { ty = e.touches[0].clientY; }, { passive:true });
    m.addEventListener('touchend', e => {
      const f = e.target.closest('.du-cp'), i = f && f.querySelector('input'); if(!i || i === document.activeElement || Math.abs(e.changedTouches[0].clientY - ty) > 8) return;
      const l = m.querySelector('.du-hj-l'), tope = (m.classList.contains('tecla') ? (vv ? vv.height : innerHeight) : duTecAlto ? lleno - duTecAlto : lleno * .46) - 12, de = f.getBoundingClientRect().bottom - tope;
      e.preventDefault(); if(de > 0){ if(!m.classList.contains('tecla')) l.classList.add('sitio'); suave(() => { l.scrollTop += de; }); if(!calma) return duPuente(i, m, (hondo ? yIni : 0) + 110, () => i.focus({ preventScroll:true })); } i.focus({ preventScroll:true });
    });
  }
  const esc = e => { if(e.key === 'Escape' && !document.querySelector('.du-al') && [...document.querySelectorAll('.du-hj')].pop() === m){ e.stopPropagation(); quita(); } }; document.addEventListener('keydown', esc, true);
  /* Se cierra tocando afuera o jalándola hacia abajo; lo de atrás no se mueve */
  /* La hoja va pegada al dedo, SIN transition: Safari la reinicia desde cero en cada movimiento y la hoja vibraba entre dos lugares (medido en el video del usuario) */
  const arrastra = d => { dy = d; if(alta) c.style.boxShadow = d > 0 ? '0 -1px 14px rgba(0,0,0,.055)' : ''; c.style.transform = `translate3d(0,${d.toFixed(1)}px,0)`; if(tapa) tapa.style.opacity = Math.max(0, 1 - d / 40).toFixed(2); };
  let y0 = null, dy = 0, yT = 0, tT = 0, fijo = null, vel = 0, uY = 0, uT = 0;
  /* Jalando con el deslizamiento propio: aquí solo se mira por dónde va (lo blanco de arriba, el teclado y si ya se cierra) */
  let toca = false, sv = 0, sy = 0, st = 0;
  const suelta = () => { const d = baja(); if(!nat() || ya || !d) return; if(d > 80 || d > 24 && sv > .35) m.cierra(); else if(m.enfoca) m.enfoca(); };      /* si no, el celular la regresa solo (scroll-snap) */
  m.addEventListener('scroll', e => {
    if(e.target !== m || !nat() || ya) return; const d = baja(), t = performance.now(), a = document.activeElement; if(t > st) sv = (d - sy) / (t - st); sy = d; st = t;
    if(toca && d > 6 && m.contains(a) && a !== document.body) a.blur(); if(tapa) tapa.style.opacity = d ? Math.max(0, 1 - d / 40).toFixed(2) : ''; if(alta) c.style.boxShadow = d > 0 ? '0 -1px 14px rgba(0,0,0,.055)' : '';
    if(!toca && d > S * .4) m.cierra();
  }, { passive:true });
  m.addEventListener('touchstart', e => { toca = true; sv = 0; sy = baja(); st = performance.now(); }, { passive:true });
  m.addEventListener('touchend', e => { if(e.touches.length) return; toca = false; if(performance.now() - st > 90) sv = 0; suelta(); }, { passive:true }); m.addEventListener('touchcancel', () => { toca = false; }, { passive:true });
  m.addEventListener('touchstart', e => { yT = uY = e.touches[0].clientY; tT = uT = e.timeStamp; fijo = null; vel = 0; const l = e.target.closest('.du-hj-l'); y0 = l && (alta && !m.jala || l.scrollTop > 0) ? null : e.touches[0].clientY; dy = 0; }, { passive:true });
  m.addEventListener('touchmove', e => {
    if(nat()){
      const l = e.target.closest('.du-hj-l'); if(!l) return;      /* de la rayita y el título: la desliza el celular */
      /* lo de adentro que ya cabe no jala la hoja (solo los pagos, m.jala, y las hojas chicas) */
      if(alta && !m.jala && !m.fija && l.scrollHeight <= l.clientHeight + 1 && e.cancelable) e.preventDefault(); if(m.jala || !alta) return;
    }
    /* De la rayita gris y el título se jala la hoja: se va con el dedo, el teclado se cierra al empezar, y al soltar se cierra o regresa */
    if(alta && !e.target.closest('.du-hj-l')){
      const t = e.touches[0].clientY, a = document.activeElement; if(e.cancelable) e.preventDefault(); if(e.timeStamp > uT){ vel = (t - uY) / (e.timeStamp - uT); uY = t; uT = e.timeStamp; }
      /* Con algo escrito sin guardar solo baja un poco, con resistencia, y no se cierra (lo pidió el usuario) */
      const d = Math.max(0, t - yT - 6); if(d && !sucia && m.contains(a) && a !== document.body) a.blur(); arrastra(sucia ? 76 * (1 - Math.exp(-d / 150)) : d); return;
    }
    /* Descripción (lo pidió el usuario): ni se desliza, ni se jala, ni se quita el teclado. Solo se mueve el texto si ya no cabe; y presionado sigue moviendo el cursor */
    if(m.fija){
      const l = e.target.closest('.du-hj-l'); if(fijo === null && Math.abs(e.touches[0].clientY - yT) > 4) fijo = e.timeStamp - tT > 350;
      if(!(l && (fijo || l.scrollHeight > l.clientHeight + 2)) && e.cancelable) e.preventDefault(); return;
    }
    /* Con el teclado abierto, jalar hacia abajo lo quita (si se dejó presionado es para mover el cursor: no) */
    if(alta && m.classList.contains('tecla')){
      const b = e.touches[0].clientY - yT, a = document.activeElement; if(fijo === null && Math.abs(b) > 6) fijo = e.timeStamp - tT > 350;
      if(b > 24 && fijo === false && a && m.contains(a)) a.blur();
      return;
    }
    const l = e.target.closest('.du-hj-l'), d = y0 === null ? 0 : e.touches[0].clientY - y0; if(l && alta){ if(!m.jala || y0 === null || d <= 0 && !dy) return; if(e.timeStamp > uT){ vel = (e.touches[0].clientY - uY) / (e.timeStamp - uT); uY = e.touches[0].clientY; uT = e.timeStamp; } } else if(l && l.scrollHeight > l.clientHeight && d <= 0) return; if(e.cancelable) e.preventDefault(); arrastra(Math.max(0, d)); }, { passive:false });
  m.addEventListener('touchend', () => {
    if(!dy) return; const va = !sucia && (dy > 80 || dy > 24 && vel > .5); 
    if(va) m.cierra();
    else {
      c.style.transform = ''; if(tapa){ tapa.animate([{ opacity:tapa.style.opacity }, { opacity:1 }], { duration:260 }); tapa.style.opacity = ''; } c.animate([{ transform:`translateY(${dy}px)` }, { transform:'translateY(0)' }], { duration:260, easing:'cubic-bezier(.32,.72,0,1)' });
      if(m.enfoca && !sucia) m.enfoca();
    }
    dy = 0;
  });
  m.addEventListener('click', e => { if(e.target === m) quita(); });
  return m;
}
const duHojaOp = (n, d, si) => `<button type="button" class="du-hj-o" role="radio" aria-checked="${si}"><span><b>${n}</b>${d ? `<small>${d}</small>` : ''}</span>${si ? DU_PIC.si : ''}</button>`;
function duPfEstado(){
  const m = duHoja('Estado del producto', duHojaOp('Activo', 'Tus clientes lo ven y lo pueden pedir en tu tienda digital', duPf.activo) + duHojaOp('Desactivado', 'No aparece en tu tienda digital, pero no se borra', !duPf.activo));
  if(m) m.querySelectorAll('.du-hj-o').forEach((b, i) => b.onclick = () => { duPf.activo = !i; duPfToco(); m.cierra(); });
}
const duTr = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const DU_SUBE = duTr('<path d="m7 9 5-5 5 5M7 15l5 5 5-5"/>');
/* Lista de vidrio que sale del botón tocado, siempre dentro de lo que deja ver el teclado, y sin quitar el cursor de donde va */
function duLista(b, ops, elige, arriba){
  const r = b.getBoundingClientRect(), vv = window.visualViewport, y0 = (vv ? vv.offsetTop : 0) + 14, vis = (vv ? vv.height : innerHeight) - 28, n = Math.max(0, ops.findIndex(o => o.si)), alto = Math.min(ops.length * 46.4 + 14, vis * .82), m = document.createElement('div');
  const top = Math.max(y0, Math.min(arriba ? r.top - 10 - alto : r.top + r.height / 2 - (n + .5) * 46.4 - 7, y0 + vis - alto)), ancho = Math.min(255, innerWidth - 28);
  m.className = 'du-menu du-vid'; m.innerHTML = `<div role="menu" style="top:${top}px;left:${Math.max(14, Math.min(arriba ? r.left - 8 : r.right - ancho, innerWidth - ancho - 14))}px;width:${ancho}px;max-height:${alto}px">${ops.map(o => `<button type="button" role="menuitemradio" aria-checked="${!!o.si}"><i>${o.si ? DU_PIC.si : ''}</i>${o.ic || ''}<span>${o.n}</span></button>`).join('')}</div>`;
  m.addEventListener('mousedown', e => e.preventDefault());
  m.querySelectorAll('button').forEach((x, i) => x.onclick = () => elige(ops[i], i));
  duMenuSale(m, r); m.querySelector('[role="menu"]').scrollTop = Math.max(0, (n + .5) * 46.4 - alto / 2);
}
/* ---------- Descripción: SOLO texto (el usuario quitó Párrafo, B, I, U, color y todo lo de formato) ---------- */
function duPfDescribe(){
  const o = duPfE('pfDesc'), MAX = 500; let rango = null;
  const m = duHoja('Descripción', `<div class="du-hj-l"><div class="du-rt" contenteditable="true" role="textbox" aria-multiline="true" aria-label="Descripción">${o.value.trim() ? o.value.trim().split('\n').map(x => `<p>${escapeHtml(x) || '<br>'}</p>`).join('') : '<p><br></p>'}</div></div>`, () => {
    const x = vpRicoTexto(t.innerHTML); if(x.length > MAX){ toast('La descripción es muy larga', { subtitle:`Puede llevar hasta ${MAX} letras` }); return false; }
    o.value = x; duPf.x.descHtml = null; duPfToco();
  }); if(!m) return;
  const t = m.querySelector('.du-rt');
  const pinta = () => { if(!m.isConnected) return document.removeEventListener('selectionchange', pinta); const s = getSelection(); if(s.rangeCount && t.contains(s.anchorNode)) rango = s.getRangeAt(0).cloneRange(); };
  document.addEventListener('selectionchange', pinta); try{ document.execCommand('defaultParagraphSeparator', false, 'p'); }catch(_){}
  /* Tampoco con el menú del iPhone ni con el teclado (negritas, cursiva…) */
  t.addEventListener('beforeinput', e => { if(/^format/.test(e.inputType) || (/^insert(Text|LineBreak|Paragraph)$/.test(e.inputType) && t.textContent.length >= MAX && getSelection().isCollapsed)) e.preventDefault(); });
  t.addEventListener('paste', e => { e.preventDefault(); document.execCommand('insertText', false, (e.clipboardData.getData('text/plain') || '').slice(0, Math.max(0, MAX - t.textContent.length))); });
  t.addEventListener('drop', e => e.preventDefault());
  t.oninput = () => m.toco();
  /* Tocar lo blanco de abajo también pone el cursor */
  m.querySelector('.du-hj-l').addEventListener('click', e => { if(e.target === e.currentTarget) t.focus({ preventScroll:true }); });
  m.fija = true;
  m.estado = () => vpRicoTexto(t.innerHTML); m.estado0 = m.estado();
  /* La palomita de Safari sí lo quita y no deja reabrirlo solo: con tocar cualquier parte regresa, con el cursor donde iba */
  m.addEventListener('touchend', e => {
    if(document.activeElement === t || e.target.closest('button, .du-rt') || !e.target.closest('.du-hj-l')) return;
    e.preventDefault(); m.enfoca();
  });
  m.enfoca = () => { t.focus({ preventScroll:true }); if(rango){ const s = getSelection(); s.removeAllRanges(); s.addRange(rango); } };
  const pon = x => { t.focus({ preventScroll:true }); const s = getSelection(); s.selectAllChildren(t); s.collapseToEnd(); if(x){ document.execCommand('insertText', false, x); m.toco(); } pinta(); };
  if(!document.documentElement.classList.contains('du-hondo') || duCalma()) return pon();
  /* iPhone: si se enfoca mientras la hoja viene subiendo, Safari mueve la página buscándola (temblaba). El teclado se abre con una casilla invisible que ya está en su lugar y luego pasa a la descripción */
  const f = document.createElement('input'); f.className = 'du-foco'; f.tabIndex = -1; f.setAttribute('aria-hidden', 'true'); f.style.top = duFocoY(m, window.pageYOffset + 110); m.appendChild(f); f.focus({ preventScroll:true });
  setTimeout(() => { if(m.isConnected && document.activeElement === f) pon(f.value); f.remove(); }, 380);
}
/* ---------- Precio (captura de Shopify; sin "Medida base" ni precio de comparación, los quitó el usuario) ---------- */
function duPfPrecio(){
  const tam = duPfTam(), x = duPf.x, costo = can('verGanancias');
  const caja = (n, k, v, nota) => `<label class="du-cp"><span>${n}</span><div><i>$</i><input type="number" inputmode="decimal" min="0" step="any" data-k="${k}" value="${v == null ? '' : escapeHtml(String(v))}"></div></label>${nota ? `<p class="du-cn" data-n="${k}">${nota}</p>` : ''}`;
  const marca = (n, k, si, mas) => `<label class="du-ck"><input type="checkbox" data-k="${k}"${si ? ' checked' : ''}><i>${duTr('<path d="m6.500 12.500 3.700 3.700 7.300-8"/>')}</i><span>${n}</span>${mas || ''}</label>`;
  let u = x.uprice && VP_MEDIDAS[x.uprice.unit] ? x.uprice.unit : 'g';
  const impuesto = taxRateDe({ tax:x.tax }) > 0;
  const m = duHoja('Precio', `<div class="du-hj-l"><div class="du-hj-m">${tam ? tam.map((f, i) => caja(escapeHtml(f.querySelector('.pf-size-label').value || 'Tamaño'), 't' + i, f.querySelector('.pf-size-price').value)).join('')
      : caja('Precio', 'precio', duPfE('pfPrice').value) + (costo ? caja('Costo por producto', 'costo', duPfE('pfCost').value, 'Los clientes no verán esto') : '')}
    <div class="du-cks">${marca('Cobrar impuesto sobre las ventas', 'iva', impuesto)}${tam ? '' : marca('Mostrar precio unitario', 'uni', !!x.uprice, '<em>--</em>')}</div>
    ${tam ? '' : `<div class="du-cu"><label class="du-cp"><span>Medida total del producto</span><div><input type="number" inputmode="decimal" min="0" step="any" data-k="medida" placeholder="0" value="${x.uprice ? escapeHtml(String(x.uprice.qty)) : ''}"></div></label><button type="button" aria-label="Unidad de medida"><b>${u}</b>${DU_SUBE}</button></div>`}</div></div>`, () => {
    const n = k => I(k).value === '' ? '' : Math.max(0, Number(I(k).value) || 0);
    if(tam) tam.forEach((f, i) => { f.querySelector('.pf-size-price').value = n('t' + i); });
    else {
      duPfE('pfPrice').value = n('precio'); if(costo) duPfE('pfCost').value = n('costo');
      x.uprice = I('uni').checked && n('medida') > 0 ? { qty:n('medida'), unit:u } : null;
    }
    if(I('iva').checked !== impuesto) x.tax = I('iva').checked === showsTax() ? null : I('iva').checked;
    duPfToco();
  }); if(!m) return;
  const I = k => m.querySelector(`[data-k="${k}"]`);
  const pinta = () => {
    if(tam) return;
    const p = Number(I('precio').value);
    const cu = m.querySelector('.du-cu'), si = I('uni').checked;
    if(cu.dataset.si !== String(si)){      /* la medida baja y aparece; al quitarla se recoge */
      const una = cu.dataset.si === undefined || duCalma(), k = [{ opacity:0, transform:'translateY(-18px) scale(.97)' }, { opacity:1, transform:'none' }]; cu.dataset.si = si; cu.getAnimations().forEach(a => a.cancel());
      if(si || una) cu.hidden = !si; if(!una) cu.animate(si ? k : k.reverse(), { duration:si ? 320 : 200, easing:'cubic-bezier(.32,.72,0,1)' }).onfinish = () => { cu.hidden = cu.dataset.si !== 'true'; };
    }
    m.querySelector('.du-ck em').textContent = I('uni').checked && vpPorMedida(p, Number(I('medida').value), u) || '--';
  };
  m.estado = () => JSON.stringify([...m.querySelectorAll('input')].filter(i => i.dataset.k !== 'medida').map(i => i.type === 'checkbox' ? i.checked : i.value === '' ? '' : Number(i.value)).concat(!tam && I('uni').checked && I('medida').value !== '' ? [Number(I('medida').value), u] : [])); m.estado0 = m.estado();
  m.querySelectorAll('input').forEach(i => i.oninput = () => { m.toco(); pinta(); });
  if(!tam) m.querySelector('.du-cu button').onclick = e => { const b = e.currentTarget; duLista(b, Object.keys(VP_MEDIDAS).map(k => ({ n:k, si:k === u })), o => { u = o.n; b.firstElementChild.textContent = u; m.toco(); pinta(); }); };
  pinta();
}
/* Pantalla completa como Precio y Descripción (lo pidió el usuario) */
function duPfCategoria(){
  const s = duPfE('pfCategory'), ops = [...s.options].filter(o => o.value);
  const m = duHoja('Categoría', `<div class="du-hj-l"><div class="du-hj-m"><button type="button" class="du-hj-o mas">${DU_PF_IC.mas}<span><b>Agregar categoría</b></span>${DU_PF_IC.fl}</button>${ops.map(o => duHojaOp(escapeHtml(o.textContent), '', o.value === s.value)).join('')}</div></div>`, () => {}); if(!m) return;
  const elige = v => { s.value = v; duPfToco(); m.cierra(); };
  m.querySelectorAll('.du-hj-o:not(.mas)').forEach((b, i) => {
    b.dataset.cat = ops[i].value; b.onclick = () => elige(ops[i].value);
    b._borrada = () => { const limpio = !duPf.toco; if(s.value === ops[i].value) s.value = ''; ops[i].remove(); if(limpio) duPf.firma = duPfFirma(); duPfToco(); duSeVa([b], () => b.remove()); render(); };
  });
  m.querySelector('.mas').onclick = () => duCatForm(null, (id, n, nueva) => { if(nueva) s.add(new Option(n, id)); elige(id); });
}
/* ---------- Categorías (3 puntitos de Productos y 3 rayitas): SUBSECCIÓN como las de Cuenta (vista `categorias`, lo pidió el usuario): "<", título en medio, entra de lado y sin la rayita gris ----------
   Tocar una cambia su nombre, dejarla presionada la selecciona y de las rayitas de la derecha se arrastra para cambiar el orden. */
/* Escanear con IA (vista `escaner`): lo que se ve lo arma vendo-escaner-ia.js (vpIaVista) según el paso; aquí va cómo entra, cambia de paso y sale */
VP_TOPNAMES.escaner = 'Escanear con IA';
EXTRA_VIEWS.escaner = () => { VP_TOPNAMES.escaner = window.vpIaPaso && vpIaPaso() === 'revision' ? 'Productos detectados' : 'Escanear con IA'; setTimeout(() => { const b = document.querySelector('.du-ia-bo'); if(b && !b.firstElementChild) duBolas(b); }); return `<section class="du-ia">${window.vpIaVista ? vpIaVista() : ''}</section>`; };
function duIaVa(p, otro){
  if(currentView !== 'escaner'){
    if(p !== 'inicio' && !du.iaAbre){ if(p !== 'carga') toast(p === 'revision' ? 'Tu menú ya está listo para revisar' : 'No se pudo leer la foto', { subtitle:'Entra a Escanear con IA para verlo' }); return; }      /* terminó de leer y ya estaba en otra sección */
    du.deIa = currentView === 'mas' ? 'mas' : 'products'; return duEmpuja('du-entra', () => goTo('escaner'));
  }
  const cambia = () => { render(); window.scrollTo(0, 0); }; if(!otro) return render(); if(p === 'revision' || p === 'error') duEmpuja('du-entra', cambia); else cambia();
}
function duIaSale(){ if(currentView !== 'escaner') return; duEmpuja('du-sale', () => goTo(du.deIa || 'products')); }
VP_TOPNAMES.categorias = 'Categorías';
function duCats(){
  if(!requirePerm('gestionarProductos', 'No tienes permiso para administrar productos') || currentView === 'categorias') return;
  du.deCat = currentView === 'mas' ? 'mas' : 'products'; du.catY = currentView === 'products' ? window.pageYOffset : 0; duEmpuja('du-entra', () => goTo('categorias'));
}
function duCatsHTML(){
  const l = DB.getCategories(), ps = DB.getProducts(), n = id => ps.filter(p => p.category === id).length, cuantos = x => x ? `${x} producto${x === 1 ? '' : 's'}` : 'Sin productos';
  return `<section class="du-cv"><button type="button" class="du-hj-o mas" onclick="duCatForm(null, () => render())">${DU_PF_IC.mas}<span><b>Agregar categoría</b></span>${DU_PF_IC.fl}</button>${l.map(c => `<div class="du-ct" data-id="${escapeHtml(c.id)}"><button type="button" class="du-hj-o" data-cat="${escapeHtml(c.id)}" ontouchmove="duLevaSigue(event)" onclick="duCatEdita(this.dataset.cat)"><span><b>${escapeHtml(c.name)}</b><small>${cuantos(n(c.id))}</small></span></button>${l.length > 1 ? `<button type="button" class="du-ct-g" ontouchstart="event.preventDefault()" onpointerdown="duCtArrastra(event, this.parentNode)" aria-label="Arrastrar ${escapeHtml(c.name)} para cambiar el orden">${duTr('<path d="M5 9h14M5 15h14"/>')}</button>` : ''}</div>`).join('')}</section>`;
}
EXTRA_VIEWS.categorias = duCatsHTML;
function duCatEdita(id){ const c = DB.getCategories().find(x => x.id === id); if(c) duCatForm(c, () => render()); }
/* Cambiar el orden: la que se arrastra va pegada al dedo y las demás le hacen lugar. `solo` = los renglones entre los que se puede mover (en Productos, los de su categoría).
   Las rayitas llevan ontouchstart con preventDefault A PROPÓSITO: en Android el navegador tomaba el dedo para deslizar la página y soltaba el renglón.
   Mientras se arrastra no se redibuja (du.lleva) y los que hacen lugar se mueven cuadro por cuadro, sin el.animate (en iPhone dejaba letras dobles) */
function duCtArrastra(e, f, guarda, asa, caja, solo){
  const lista = caja || { get scrollTop(){ return window.pageYOffset; }, set scrollTop(v){ window.scrollTo(0, v); }, getBoundingClientRect:() => ({ top:0, bottom:innerHeight - 40 }) };      /* se desliza la página */
  if(e.pointerType === 'mouse' && e.button || !e.isPrimary || du.lleva) return; e.preventDefault();
  const g = asa || e.currentTarget, filas = solo || [...f.parentNode.querySelectorAll('.du-ct')], tope = solo ? 170 : 110, de = filas.indexOf(f), alto = f.offsetHeight, y0 = e.clientY, s0 = lista.scrollTop, ease = 'cubic-bezier(.32,.72,0,1)'; let a = de, y = y0, raf = 0, ya = false;
  try{ g.setPointerCapture(e.pointerId); }catch(_){} f.classList.add('va'); du.lleva = true; try{ navigator.vibrate && navigator.vibrate(8); }catch(_){}
  const va = (x, k) => {
    cancelAnimationFrame(x._r); const v = x._y || 0, pon = q => { x._y = q; x.style.transform = q ? `translateY(${q.toFixed(1)}px)` : ''; }; if(duCalma()) return pon(k);
    if(!DU_IOS){ const h = new DOMMatrix(getComputedStyle(x).transform).m42; if(x._an) x._an.cancel(); pon(k); x._an = x.animate([{ transform:`translateY(${h}px)` }, { transform:`translateY(${k}px)` }], { duration:190, easing:'cubic-bezier(.22,1,.36,1)' }); return; } let t0 = 0;
    const paso = t => { if(!t0) t0 = t - 16; const n = Math.min(1, (t - t0) / 190); pon(v + (k - v) * (1 - Math.pow(1 - n, 3))); if(n < 1) x._r = requestAnimationFrame(paso); }; x._r = requestAnimationFrame(paso);
  };
  const mueve = () => {
    const d = Math.max(-de * alto - 12, Math.min((filas.length - 1 - de) * alto + 12, y - y0 + lista.scrollTop - s0)), n = Math.max(0, Math.min(filas.length - 1, Math.round(de + d / alto)));
    f._y = d; f.style.transform = `translateY(${d}px)`; if(n === a) return; a = n;
    filas.forEach((x, i) => { if(x === f) return; const k = i > de && i <= a ? -alto : i < de && i >= a ? alto : 0; if((x._k || 0) !== k){ x._k = k; va(x, k); } });
  };
  /* En las orillas la lista se desliza sola */
  const orilla = () => { if(ya) return; const r = lista.getBoundingClientRect(), fin = Math.min(r.bottom, innerHeight) - (duSel ? 160 : 90),      /* con la barra de elegidos empieza antes: si no, el renglón quedaba tapado */
    v = caja ? (y < r.top + 34 ? -5 : y > r.bottom - 34 ? 5 : 0) : y < r.top + tope ? -7 : y > fin ? 7 : 0; if(v && (v < 0 ? a > 0 : a < filas.length - 1)){ const s = lista.scrollTop; lista.scrollTop += v; if(lista.scrollTop !== s) mueve(); } raf = requestAnimationFrame(orilla); };
  const pm = x => { if(x.pointerId !== e.pointerId) return; y = x.clientY; mueve(); };
  const fin = x => {
    if(ya || x && x.pointerId !== e.pointerId) return; ya = true; cancelAnimationFrame(raf); ['pointermove', 'pointerup', 'pointercancel'].forEach(k => g.removeEventListener(k, k === 'pointermove' ? pm : fin));
    va(f, (a - de) * alto);
    setTimeout(() => {
      filas.forEach(q => { cancelAnimationFrame(q._r); q.style.transform = ''; q._k = q._y = 0; }); f.classList.remove('va'); if(solo){ f.parentNode.classList.remove('du-mu'); f.parentNode.querySelectorAll('.du-gr').forEach(q => q.classList.remove('du-gr')); } du.lleva = false; if(a === de){ if(du.debeL){ du.debeL = false; render(); } return; } du.debeL = false;
      const o = filas.filter(q => q !== f); o.splice(a, 0, f); const ids = o.map(q => q.dataset.id || q.dataset.pid), tras = filas[filas.length - 1].nextSibling; o.forEach(q => f.parentNode.insertBefore(q, tras)); if(guarda) return guarda(ids); const l = DB.getCategories(); DB.saveCategories(ids.map(id => l.find(c => c.id === id)).filter(Boolean).concat(l.filter(c => !ids.includes(c.id)))); render();
    }, duCalma() ? 0 : 210);
  };
  g.addEventListener('pointermove', pm); g.addEventListener('pointerup', fin); g.addEventListener('pointercancel', fin); raf = requestAnimationFrame(orilla); if(e.ahora){ y = e.ahora; mueve(); }
}
/* SIN levantar el dedo: se deja presionado y ya elegido se arrastra de una vez, desde cualquier parte del renglón. duLeva = lo que quedó listo para moverse.
   El ontouchmove va en el renglón (no en todo el documento, para que deslizar siga ligero): solo frena la página cuando ya se eligió uno */
let duLeva = null, duDedoId = null; document.addEventListener('pointerdown', e => { if(e.isPrimary) duDedoId = e.pointerId; }, { capture:true, passive:true });
function duLevaSigue(e){
  if(!duLeva && !du.lleva) return; if(e.cancelable) e.preventDefault(); if(!duLeva) return; const y = e.touches[0].clientY, x = duLeva; if(Math.abs(y - x.y) < 6 || !x.asa.isConnected) return;
  duLeva = null; const ev = { pointerType:'touch', isPrimary:true, pointerId:duDedoId, clientY:x.y, ahora:y, currentTarget:x.asa, preventDefault(){} }; if(x.asa.closest('.du-pr')) duProdMueve(ev); else duCtArrastra(ev, x.asa.closest('.du-ct'));
}
/* Productos: al dejar presionado salen las 2 rayitas y se mueve SOLO entre los de su categoría (los demás se aclaran). Se guarda en el orden del menú, el mismo que ven los clientes */
function duProdMueve(e){
  const f = e.currentTarget.closest('.du-pr'), p = DB.getProducts().find(x => x.id === f.dataset.pid); if(!p || !requirePerm('gestionarProductos', 'No tienes permiso para administrar productos')) return;
  const g = f.dataset.g, filas = [...f.parentNode.querySelectorAll('.du-pr')].filter(x => x.dataset.g === g); if(filas.length < 2) return; f.parentNode.classList.add('du-mu'); filas.concat([...f.parentNode.querySelectorAll('h3')].filter(x => x.dataset.g === g.split('|')[0])).forEach(x => x.classList.add('du-gr'));
  duCtArrastra(e, f, ids => { const l = DB.getProducts(), suyos = new Map(l.map(x => [x.id, x])), si = new Set(ids); let i = 0; DB.saveProducts(l.map(x => si.has(x.id) ? suyos.get(ids[i++]) : x)); render(); }, null, null, filas);
}
/* ---------- Crear pedido (capturas de Shopify, 27 dic 2026) ----------
   Usa el MISMO carrito (cart), cliente, descuento y cobro de siempre: solo cambia la pantalla. El envío es un renglón del carrito con envio:true, que se enseña en Pago.
   Sin "Enviar factura" (no existe en la app). En PC sigue renderSale */
const duPedEnvio = c => !!c && (c.envio === true || isCustomId(c.productId) && (customItems[c.productId] || {}).name === 'Envío a domicilio');
const DU_MENOS = duTr('<path d="M6 12h12"/>'), DU_SUMA = duTr('<path d="M12 6v12M6 12h12"/>');
function duPedidoHTML(){
  const t = computeTotals(), l = cart.map((c, i) => ({ c, i })).filter(x => !duPedEnvio(x.c)), env = round2(cart.filter(duPedEnvio).reduce((a, c) => a + cartLineBase(c) * c.qty, 0)), cl = checkout.customerId ? customerById(checkout.customerId) : null, hay = l.length > 0, esp = parkedCount(), desc = round2(t.lineDisc + t.orderDisc), d = checkout.discount;
  const fila = ({ c, i }) => {
    const p = findProduct(c.productId) || {}, n = escapeHtml(p.name || 'Producto') + (c.sizeLabel ? ` · ${escapeHtml(c.sizeLabel)}` : '');
    return `<div class="du-pe-l"><span class="du-pr-foto">${p.image ? `<img src="${vpThumb(p.image)}" alt="" ${vpImgA(vpThumb(p.image))}>` : DU_SINF}</span>
      <button type="button" class="du-pe-n" onclick="duPedNota(${i})" aria-label="Nota de ${n}"><b>${vpNom(p.name || 'Producto')}${c.sizeLabel ? ` · ${escapeHtml(c.sizeLabel)}` : ''}</b><small>${formatMoney(cartLineBase(c))}</small><small class="${c.note ? '' : 'va'}">${c.note ? escapeHtml(c.note) : 'Agregar nota'}</small></button>
      <div class="du-pe-c"><button type="button" onclick="duPedCant(${i}, -1)" aria-label="${c.qty <= 1 ? 'Quitar' : 'Uno menos'}">${c.qty <= 1 ? icon('trash') : DU_MENOS}</button><b>${fmtNum(c.qty)}</b><button type="button" onclick="duPedCant(${i}, 1)" aria-label="Uno más">${DU_SUMA}</button></div></div>`;
  };
  const pago = (n, v, liga, ir) => `<div class="du-pe-p"><div><span>${n}</span><i>${v}</i></div>${liga ? `<button type="button" onclick="${ir}"${hay ? '' : ' disabled'}>${liga}</button>` : ''}</div>`;
  return `<section class="du-cta du-ng du-pe">
    ${esp ? `<button type="button" class="du-pe-b" onclick="openParkedList()">Pedidos en espera (${esp})</button>` : ''}
    <h3>Productos</h3>
    <div class="du-ng-c">${l.map(fila).join('')}<button type="button" class="du-pe-b neg" onclick="duPedElige()">Agregar producto</button><button type="button" class="du-pe-b" onclick="duPedLibre()">Agregar artículo personalizado</button></div>
    <div class="du-ng-c du-pe-cl"><h3>Detalles de contacto</h3>${cl ? `<button type="button" class="du-ng-b si la" onclick="duPedCliente(event)"><span>${escapeHtml(cl.phone || 'Cliente')}</span><b>${escapeHtml(cl.name)}</b>${icon('edit')}</button>` : `<button type="button" class="du-pe-a" onclick="duPedCliente(event)">${DU_PF_IC.mas}<span>Agregar cliente</span></button>`}</div>
    <h3>Pago</h3>
    <div class="du-ng-c du-pe-t">${pago('Subtotal', formatMoney(round2(t.list - env)))}${t.promoDisc > 0 ? pago('Promoción', '−' + formatMoney(t.promoDisc)) : ''}
      ${can('hacerDescuentos') || d || desc > 0 ? pago('Descuento' + (d && d.type === 'pct' && t.orderDisc > 0 ? ` (${fmtPct(d.value)}%)` : ''), (desc > 0 ? '−' : '') + formatMoney(desc), d ? 'Cambiar descuento' : 'Agregar descuento', 'duPedDescuento()') : ''}
      ${pago('Envío', formatMoney(env), env || checkout.serviceType === 'domicilio' ? 'Cambiar envío' : 'Agregar envío o entrega', 'duPedEnvioHoja()')}${t.iva > 0 ? pago('IVA incluido', formatMoney(t.iva)) : ''}
      <div class="du-pe-p to"><div><span>Total</span><i>${formatMoney(t.total)}</i></div></div></div>
    <button type="button" class="du-pe-b mor co" onclick="openCartSheet('checkout')"${hay ? '' : ' disabled'}>${hay ? 'Cobrar ' + formatMoney(t.total) : 'Cobrar'}</button>
  </section>`;
}
{ const antes = renderSale; window.renderSale = renderSale = function(){ return vpCasa() === 'inicio' ? duPedidoHTML() : antes.apply(this, arguments); }; }
/* ¿Cabe uno más de lo que hay en existencia? */
function duPedCabe(p, extra){
  const s = p && stockInfo(p); if(!s || !s.control || cartStockUse(p.id) + extra <= s.stock + 1e-9) return true;
  toast(s.stock <= 0 ? 'Se acabó este producto' : 'Solo te quedan ' + fmtStock(p, s.stock), { subtitle:p.name }); return false;
}
function duPedCant(i, dir){
  const c = cart[i]; if(!c) return; const p = findProduct(c.productId), paso = c.sizeId || !p || !isFracProduct(p) ? 1 : productStep(p);
  if(dir > 0 && p && !duPedCabe(p, c.sizeId ? lineStockUse(p, { sizeId:c.sizeId, qty:1 }) : paso)) return;
  c.qty = r3(c.qty + dir * paso); if(c.qty < paso / 2) duPedQuita(c); render();
}
function duPedQuita(c){ cart = cart.filter(x => x !== c); cartLinkCheck(); if(isCustomId(c.productId) && !cart.some(x => x.productId === c.productId)) delete customItems[c.productId]; }
function duPedNota(i){
  const c = cart[i]; if(!c) return;
  duHojaNota(c.note, 200, v => { if(v) c.note = v; else delete c.note; render(); });
}
/* Casillas de estas hojas. mas = botones − y + a la derecha */
const duPedCaja = (n, k, v, atr, o) => { o = o || {}; const c = `<label class="du-cp"><span>${n}</span><div>${o.antes || ''}<input data-k="${k}" ${atr} value="${v == null ? '' : escapeHtml(String(v))}"></div></label>`; return o.mas ? `<div class="du-cu du-cm">${c}<button type="button" data-m="${k}" aria-label="Menos">${DU_MENOS}</button><button type="button" data-p="${k}" aria-label="Más">${DU_SUMA}</button></div>` : o.lado ? `<div class="du-cu">${c}${o.lado}</div>` : c; };
const DU_NUM = 'type="number" inputmode="decimal" min="0" step="any" placeholder="0"';
/* Hoja con varias casillas: guarda(I, m) → false = no cerrar */
function duPedHoja(titulo, html, guarda, foco, encima){
  const m = duHoja(titulo, `<div class="du-hj-l"><div class="du-hj-m du-pe-h">${html}</div></div>`, () => guarda(I, m), true, encima); if(!m) return;
  const I = k => m.querySelector(`[data-k="${k}"]`), ins = [...m.querySelectorAll('input')], mas = {};
  m.estado = () => JSON.stringify([ins.map(i => i.type === 'checkbox' ? i.checked : i.type === 'number' && i.value !== '' ? Number(i.value) : i.value.trim()), m.extra || '']); m.estado0 = m.estado();
  ins.forEach(i => i.oninput = () => { if(m.pinta) m.pinta(); m.toco(); });
  m.querySelectorAll('.du-cm button').forEach(b => b.onclick = e => { e.preventDefault(); const i = I(b.dataset.m || b.dataset.p), min = Number(i.dataset.min) || 0; i.value = r3(Math.max(min, (Number(i.value) || 0) + (b.dataset.p ? 1 : -1))); i.oninput(); });
  if(foco){ const f = I(foco), pon = () => { f.focus({ preventScroll:true }); }; if(!document.documentElement.classList.contains('du-hondo') || duCalma()) pon(); else duPuente(f, m, window.pageYOffset + 110, pon); }
  m.I = I; return m;
}
function duPedLibre(){
  const imp = taxRateDe({ tax:null }) > 0;
  duPedHoja('Agregar artículo personalizado', duPedCaja('Nombre del artículo', 'nom', '', 'type="text" maxlength="60" autocomplete="off" autocapitalize="sentences"') + duPedCaja('Precio', 'precio', '', DU_NUM.replace('placeholder="0"', 'placeholder="0.00"'), { antes:'<i>$</i>' }) + duPedCaja('Cantidad', 'cant', 1, DU_NUM + ' data-min="1"', { mas:true })
    + `<div class="du-cks"><label class="du-ck"><input type="checkbox" data-k="iva"${imp ? ' checked' : ''}><i>${duTr('<path d="m6.500 12.500 3.700 3.700 7.300-8"/>')}</i><span>El artículo está sujeto a impuestos</span></label></div>`, I => {
    const precio = round2(Number(I('precio').value) || 0), qty = r3(Number(I('cant').value) || 0);
    if(!(precio > 0)){ toast('Escribe el precio'); return false; } if(!(qty > 0)){ toast('Escribe la cantidad'); return false; }
    const id = '_libre_' + uid(''); customItems[id] = { name:I('nom').value.trim().slice(0, 60) || 'Artículo personalizado', price:precio }; if(I('iva').checked !== imp) customItems[id].tax = I('iva').checked;
    cart.push({ productId:id, qty }); render();
  });
}
function duPedDescuento(){
  if(!requirePerm('hacerDescuentos', 'No tienes permiso para hacer descuentos')) return;
  const d = checkout.discount || {}; let u = d.type === 'pct' ? '%' : '$';
  const m = duPedHoja('Descuento', duPedCaja('Descuento al pedido', 'v', d.value || '', DU_NUM, { lado:`<button type="button" aria-label="Tipo de descuento"><b>${u}</b>${DU_SUBE}</button>` }), I => {
    const v = round2(Number(I('v').value) || 0); if(u === '%' && v > 100){ toast('El descuento no puede pasar de 100%'); return false; }
    checkout.discount = v > 0 ? { type:u === '%' ? 'pct' : 'amt', value:v } : null; render();
  }, 'v'); if(!m) return; m.extra = u; m.estado0 = m.estado();
  m.querySelector('.du-cu button').onclick = e => { const b = e.currentTarget; duLista(b, [['$', 'Pesos ($)'], ['%', 'Porcentaje (%)']].map(([k, n]) => ({ n, k, si:k === u })), o => { u = m.extra = o.k; b.querySelector('b').textContent = u; m.toco(); }); };
}
function duPedEnvioHoja(){
  const c = cart.find(duPedEnvio), dom = checkout.serviceType === 'domicilio';
  duPedHoja('Envío', duPedCaja('Costo de envío', 'v', c ? cartLineBase(c) : '', DU_NUM.replace('placeholder="0"', 'placeholder="0.00"'), { antes:'<i>$</i>' }) + duPedCaja('Dirección o referencia', 'dir', dom ? checkout.table : '', 'type="text" maxlength="60" autocomplete="off" autocapitalize="sentences"'), I => {
    const v = round2(Number(I('v').value) || 0), dir = I('dir').value.trim(); cart.filter(duPedEnvio).forEach(duPedQuita);
    if(v > 0){ const id = '_libre_' + uid(''); customItems[id] = { name:'Envío a domicilio', price:v }; cart.push({ productId:id, qty:1, envio:true }); }
    if(v > 0 || dir){ checkout.serviceType = 'domicilio'; checkout.table = dir; } else if(dom){ checkout.serviceType = 'comer'; checkout.table = ''; } render();
  }, 'v');
}
/* Cliente: buscar uno o agregarlo nuevo */
function duPedCliente(e){
  if(checkout.customerId) return duMenu(e, [{ n:'Cambiar cliente', ic:icon('person'), ir:() => duPedClientes() }, { n:'Quitar cliente', ic:icon('trash'), rojo:true, ir:() => { checkout.customerId = null; if(checkout.paymentMethod === 'credito') checkout.paymentMethod = 'efectivo'; render(); } }]);
  duPedClientes();
}
function duPedClientes(){
  const m = duHoja('Seleccionar cliente', `${duPedBusca('Buscar')}<div class="du-hj-l"><div class="du-hj-m"></div></div>`, () => {}); if(!m) return; m.classList.add('du-sp'); duPedQuieta(m);
  const caja = m.querySelector('.du-hj-m'), b = m.querySelector('.du-sp-t input'), mas = document.createElement('button'), pon = id => { checkout.customerId = id; m.cierra(); render(); };
  mas.type = 'button'; mas.className = 'mas'; mas.setAttribute('aria-label', 'Crear cliente'); mas.innerHTML = DU_PIC.mas; mas.onclick = () => duClienteNuevo(b.value.trim(), pon); m.querySelector('header').appendChild(mas);
  const pinta = () => {
    const q = saleNorm(b.value).trim(), l = DB.getCustomers().filter(c => !q || saleNorm([c.name, c.phone].join(' ')).includes(q)).sort((x, y) => String(x.name).localeCompare(String(y.name))).slice(0, 80);
    caja.innerHTML = l.map(c => duHojaOp(escapeHtml(c.name), '', c.id === checkout.customerId)).join('') || `<p class="du-sp-n">${q ? 'No encontramos ese cliente' : 'Toca el + para crear tu primer cliente'}</p>`;
    caja.querySelectorAll('.du-hj-o').forEach((x, i) => x.onclick = () => pon(l[i].id));
  };
  b.oninput = pinta; pinta();
}
/* Crear cliente (captura de Shopify; lo dejó SOLO con nombre, apellido, teléfono, dirección y nota). listo(id) al guardar */
const duBandera = c => `<img src="img/banderas/${c.toLowerCase()}.svg" alt="" width="20" height="20">`;
/* c = el que se edita: mismas casillas; correo, RFC y límite que ya tuviera se conservan */
function duClienteNuevo(nombre, listo, c0){
  const mio = countryOf((currentUser() || {}).country).code, n0 = c0 ? c0.name.trim().split(/\s+/) : [], t0 = c0 ? String(c0.phone || '') : '', p0 = t0.startsWith('+') ? (COUNTRIES.find(c => t0.startsWith(c.dial + ' ')) || {}).code || mio : mio; let nota = c0 ? c0.notes || '' : '';
  const caja = (n, k, atr, v) => `<label class="du-cp du-cf"><span>${n}</span><div><input data-k="${k}" placeholder=" " ${atr} value="${escapeHtml(v || '')}"></div></label>`;
  const m = duPedHoja(c0 ? 'Información de contacto' : 'Crear cliente', `<div class="du-cc">${caja('Nombre', 'nom', 'type="text" maxlength="40" autocomplete="off" autocapitalize="words"', c0 ? n0[0] : nombre)}${caja('Apellido', 'ape', 'type="text" maxlength="40" autocomplete="off" autocapitalize="words"', n0.slice(1).join(' '))}
      <div class="du-cl"><div class="du-cp du-cl-p"><span></span>${DU_SUBE}<select aria-label="País">${COUNTRIES.map(c => `<option value="${c.code}"${c.code === p0 ? ' selected' : ''}>${escapeHtml(c.name)} (${c.dial})</option>`).join('')}</select></div>${caja('Teléfono', 'tel', 'type="tel" inputmode="numeric" autocomplete="off"', (t0.startsWith('+') ? t0.slice(countryOf(p0).dial.length) : t0).replace(/\D/g, ''))}</div>
      ${caja('Dirección', 'dir', 'type="text" maxlength="120" autocomplete="off" autocapitalize="words"', c0 ? c0.address : '')}</div>
    ${c0 ? '' : `<h3>Nota</h3><button type="button" class="du-cc du-cc-n">${DU_PF_IC.mas}<span>Agregar nota</span>${DU_PF_IC.fl}</button>`}`, I => {
    const n = [I('nom'), I('ape')].map(i => i.value.trim()).filter(Boolean).join(' '), l = DB.getCustomers(), c = countryOf(sel.value), t = I('tel').value.replace(/\D/g, '');
    if(I('nom').value.trim().length < 2){ toast('Escribe el nombre del cliente'); return false; } if(l.some(x => !(c0 && x.id === c0.id) && saleNorm(x.name) === saleNorm(n))){ toast('Ya tienes un cliente con ese nombre'); return false; }
    if(t && t.length !== c.digits){ toast(`El número de ${c.name} lleva ${c.digits} dígitos`); return false; }
    if(c0){ const y = l.find(z => z.id === c0.id); if(!y) return; Object.assign(y, { name:n, phone:t ? (c.code === mio ? '' : c.dial + ' ') + formatPhone(t, c.code) : '', address:I('dir').value.trim(), updatedAt:new Date().toISOString() }); DB.saveCustomers(l); toast('Cliente guardado'); return listo(y.id); }
    const f = new Date().toISOString(), x = { id:uid('c'), createdAt:f, createdBy:meName(), name:n, phone:t ? (c.code === mio ? '' : c.dial + ' ') + formatPhone(t, c.code) : '', email:'', rfc:'', address:I('dir').value.trim(), notes:nota, creditLimit:null, updatedAt:f };
    l.push(x); DB.saveCustomers(l); toast('Cliente agregado'); listo(x.id);
  }); if(!m) return;
  const x = m.querySelector('header .x'), sel = m.querySelector('select'), b = m.querySelector('.du-cc-n'), tel = m.I('tel'); if(['sale', 'mas'].includes(currentView)){ m.atras = true; x.innerHTML = DU_IC.atras; x.setAttribute('aria-label', 'Regresar'); }
  const pais = () => { const c = countryOf(sel.value); m.querySelector('.du-cl-p span').innerHTML = `${duBandera(c.code)}<b>${c.dial}</b>`; }; sel.onchange = () => { pais(); m.pinta(); m.toco(); }; pais();
  m.pinta = () => { const c = countryOf(sel.value), l = c.dial.replace(/\D/g, ''); let d = tel.value.replace(/\D/g, ''); if(d.length > c.digits && d.startsWith(l)) d = d.slice(l.length); d = d.slice(0, c.digits); if(d !== tel.value) tel.value = d; };
  if(b) b.onclick = () => duHojaNota(nota, 5000, v => { nota = m.extra = v; b.querySelector('span').textContent = nota || 'Agregar nota'; m.toco(); });
}
/* En Clientes también se crea así; editar sigue con el formulario de siempre */
{ const antes = openCustomerForm; window.openCustomerForm = openCustomerForm = function(id, de){
  if(vpCasa() !== 'inicio') return antes.apply(this, arguments);
  if(id) return duClienteNuevo('', () => render(), customerById(id));
  duClienteNuevo(de ? custPickerSearch || '' : '', x => { if(de === 'cart' || de === 'checkout') pickCustomer(x, de); else openCustomer(x); });
}; }
/* ---------- Clientes (capturas de Shopify, 27 dic 2026): lista con buscador y las 2 flechitas, y la página de cada uno: SOLO nombre, contacto y nota (lo pidió el usuario).
   Sin "Con deuda" ni saldos en celular. "<" regresa a las 3 rayitas ---------- */
Object.assign(VP_TOPNAMES, { cliente:' ' });
const DU_CORD = { nuevo:'Más recientes', nombre:'Nombre (A-Z)', total:'Más gastado', pedidos:'Más pedidos' }; du.cord = 'nuevo';
function duClientes(){ custSearch = ''; duEmpuja('du-entra', () => goTo('customers')); }
function duCliOrden(e){ duMenu(e, Object.keys(DU_CORD).map(k => ({ n:DU_CORD[k], si:du.cord === k, ir:() => { du.cord = k; duCliPinta(); window.scrollTo(0, 0); } }))); }
function duCliLista(){
  const q = saleNorm(custSearch).trim(), T = {}; DB.getSales().forEach(s => { if(!s.customerId || s.cancelled) return; const t = T[s.customerId] = T[s.customerId] || { n:0, v:0 }; t.v += Number(s.total) || 0; if(!saleIsReturn(s)) t.n++; });
  const t = c => T[c.id] || { n:0, v:0 }, nom = (a, b) => String(a.name).localeCompare(String(b.name)), k = du.cord;
  const l = DB.getCustomers().filter(c => !q || saleNorm([c.name, c.phone, c.address].join(' ')).includes(q) || /^[\d\s+()-]+$/.test(q) && /\d/.test(q) && String(c.phone || '').replace(/\D/g, '').includes(q.replace(/\D/g, '')))
    .sort((a, b) => k === 'nombre' ? nom(a, b) : k === 'total' ? t(b).v - t(a).v || nom(a, b) : k === 'pedidos' ? t(b).n - t(a).n || nom(a, b) : String(b.createdAt || '').localeCompare(String(a.createdAt || '')));
  return l.map(c => `<button type="button" class="du-hi-f" onclick="openCustomer('${escapeHtml(c.id)}')"><span class="du-hi-t"><span><b>${escapeHtml(c.name)}</b></span><small><i>${formatMoney(t(c).v)}</i><i>${t(c).n} ${t(c).n === 1 ? 'pedido' : 'pedidos'}</i></small></span></button>`).join('')
    || `<div class="empty-state"><div class="empty-title">Sin resultados</div><div class="empty-text">No hay clientes que coincidan con “${escapeHtml(custSearch.trim())}”.</div></div>`;
}
function duCliPinta(){ const l = document.getElementById('duCliL'); if(l) l.innerHTML = duCliLista(); }
{ const antes = EXTRA_VIEWS.customers; EXTRA_VIEWS.customers = function(){
  if(vpCasa() !== 'inicio') return antes.apply(this, arguments);
  if(!DB.getCustomers().length) return `<section class="du-cli-0"><h2>Haz que siempre regresen</h2><p>Guarda sus datos y lo que les gusta, para atenderlos como de casa</p><button type="button" onclick="openCustomerForm()">${duTr('<path d="M12 5v14M5 12h14"/>')}Crear cliente</button></section>`;
  return `<section class="du-prs du-hi du-cli"><div class="du-pr-fijo"><div class="du-pr-busca"><span>${DU_IC.lupa}</span><input type="search" placeholder="Buscar" aria-label="Buscar clientes" autocomplete="off" enterkeyhint="search" value="${escapeHtml(custSearch)}" oninput="custSearch = this.value; duCliPinta(); duProdSube()"><button type="button" class="du-hi-o" onclick="duCliOrden(event)" aria-label="Ordenar">${DU_FLE}</button></div></div>
    <div id="duCliL">${duCliLista()}</div><div class="du-hi-b" aria-hidden="true"></div></section>`;
}; }
{ const antes = openCustomer; window.openCustomer = openCustomer = function(id){
  if(vpCasa() !== 'inicio') return antes.apply(this, arguments); if(!customerById(id)) return;
  if(document.querySelector('#modal-layer .modal-sheet')) closeModal(); du.cli = id; if(currentView === 'cliente') return render();
  du.deCli = currentView; du.cliY = window.pageYOffset; duEmpuja('du-entra', () => goTo('cliente'));
}; }
function duCliSale(){ duEmpuja('du-sale', () => { goTo(du.deCli || 'mas'); if(du.deCli === 'customers') window.scrollTo(0, du.cliY || 0); }); }
EXTRA_VIEWS.cliente = () => {
  const c = customerById(du.cli); if(!c){ setTimeout(() => { if(currentView === 'cliente') duCliSale(); }); return '<section class="du-cli-p"></section>'; }
  const masB = (n, ir) => `<button type="button" class="du-cli-m" onclick="${ir}">${DU_PF_IC.mas}<span>${n}</span></button>`;
  return `<section class="du-cli-p"><h1>${escapeHtml(c.name)}</h1>${c.createdAt ? `<p>Desde ${new Date(c.createdAt).toLocaleDateString('es-MX', { day:'numeric', month:'short', year:'numeric' })}</p>` : ''}
    <h3>Información de contacto</h3>${c.phone || c.address ? `<button type="button" class="du-cli-m" onclick="openCustomerForm(du.cli)">${DU_MIC.clientes}<span>Ver información de contacto</span>${icon('chevronRight')}</button>` : masB('Agregar información de contacto', 'openCustomerForm(du.cli)')}
    <h3>Nota</h3>${c.notes ? `<button type="button" class="du-cli-c" onclick="duCliNota()" aria-label="Cambiar nota">${escapeHtml(c.notes)}</button>` : masB('Agregar nota', 'duCliNota()')}</section>`;
};
function duCliNota(){ const c = customerById(du.cli); if(c) duHojaNota(c.notes || '', 5000, v => { const l = DB.getCustomers(), x = l.find(y => y.id === c.id); if(!x) return; x.notes = v; x.updatedAt = new Date().toISOString(); DB.saveCustomers(l); render(); }); }
function duCliMas(e){ duMenu(e, [{ n:'Editar cliente', ic:icon('edit'), ir:() => openCustomerForm(du.cli) }].concat(isOwner() ? [{ n:'Eliminar cliente', ic:icon('trash'), rojo:true, ir:() => duVentaPregunta(() => deleteCustomer(du.cli)) }] : [])); }
const duPedBusca = (ph, mas) => `<div class="du-sp-t"><div class="du-pr-busca"><span>${DU_IC.lupa}</span><input type="search" placeholder="${ph}" aria-label="${ph}" autocomplete="off" enterkeyhint="search"></div>${mas || ''}</div>`;
/* El buscador y las categorías no jalan la hoja; se deslizan solos de lado */
function duPedQuieta(m){ const t = m.querySelector('.du-sp-t'); ['touchstart', 'touchmove'].forEach(k => t.addEventListener(k, e => e.stopPropagation(), { passive:true })); t.querySelector('input').onkeydown = e => { if(e.key === 'Enter') e.target.blur(); }; }
/* Seleccionar productos: buscador, categorías y lista con palomitas. Lo que ya va en el pedido sale elegido; al guardar se suman los nuevos y se quitan los que se desmarcaron. Cada tamaño es un renglón */
function duPedElige(){
  const cats = DB.getCategories(), suya = p => cats.some(c => c.id === p.category) ? p.category : '-', items = [];
  DB.getProducts().filter(p => p.active).forEach(p => { if(hasSizes(p)) p.sizes.forEach(z => items.push({ k:p.id + '|' + z.id, p, z, n:`${p.name} · ${z.label}`, v:z.price })); else items.push({ k:p.id, p, n:p.name, v:p.price }); });
  const de = c => c.sizeId ? c.productId + '|' + c.sizeId : c.productId, ya = new Set(cart.map(de).filter(k => items.some(x => x.k === k))), si = new Set(ya); let cat = '', solo = false;
  const gr = cats.filter(c => items.some(x => x.p.category === c.id)).map(c => [c.id, c.name]).concat(items.some(x => suya(x.p) === '-') ? [['-', 'Sin categoría']] : []);
  const m = duHoja('Seleccionar productos', `${duPedBusca('Buscar', `<nav class="du-pr-pest" aria-label="Categorías">${[['', 'Todos']].concat(gr).map(([id, n]) => `<button type="button" data-g="${escapeHtml(id)}" aria-pressed="${!id}">${escapeHtml(n)}</button>`).join('')}</nav>`)}<div class="du-hj-l"><div class="du-hj-m"></div></div>`, () => {
    cart = cart.filter(c => { const k = de(c); return !ya.has(k) || si.has(k); });
    items.forEach(x => { if(si.has(x.k) && !ya.has(x.k)) cart.push(x.z ? { productId:x.p.id, qty:1, sizeId:x.z.id, sizeLabel:x.z.label, unitPrice:x.z.price } : { productId:x.p.id, qty:1 }); }); cartLinkCheck(); render();
  }); if(!m) return; m.classList.add('du-sp'); duPedQuieta(m);
  const caja = m.querySelector('.du-hj-m'), l = m.querySelector('.du-hj-l'), b = m.querySelector('.du-sp-t input'), barra = document.createElement('div'); barra.className = 'du-slb'; barra.hidden = true;
  barra.innerHTML = `<button type="button" aria-label="Quitar todos">${DU_IC_QUITA}<b aria-live="polite"></b></button><button type="button">Ver seleccionados</button>`; m.querySelector('.du-hj-v').appendChild(barra); const [x, ver] = barra.children;
  m.estado = () => [...si].sort().join(); m.estado0 = m.estado();
  const cuenta = () => {
    const n = si.size, sale = n > 0; if(!sale && solo){ solo = false; pinta(); } barra.querySelector('b').textContent = n; ver.textContent = solo ? 'Ver todos' : 'Ver seleccionados';
    if(barra.hidden === sale){ barra.hidden = !sale; if(sale && !duCalma()) barra.animate([{ opacity:0, transform:'translateY(26px)' }, { opacity:1, transform:'none' }], { duration:260, easing:'cubic-bezier(.32,.72,0,1)' }); } m.toco();
  };
  const pinta = () => {
    const q = b.value.trim(), f = items.filter(i => solo ? si.has(i.k) : q ? saleMatches(i.p, q) : !cat || suya(i.p) === cat);
    caja.innerHTML = f.map(i => { const s = stockInfo(i.p); return `<button type="button" class="du-sp-i" role="checkbox" aria-checked="${si.has(i.k)}" data-k="${escapeHtml(i.k)}"><i class="du-sl${si.has(i.k) ? ' si' : ''}">${DU_PIC.si}</i><span class="du-pr-foto">${i.p.image ? `<img src="${vpThumb(i.p.image)}" alt="" ${vpImgA(vpThumb(i.p.image))}>` : DU_SINF}</span><span class="du-pr-txt"><b>${vpNom(i.n)}</b><small>${formatMoney(i.v)}${s.control ? ` · <i class="${s.level}">${fmtStock(i.p, s.stock)} disponibles</i>` : ''}</small></span></button>`; }).join('') || `<p class="du-sp-n">${items.length ? 'No hay productos aquí' : 'Todavía no tienes productos activos'}</p>`;
    m.querySelectorAll('.du-pr-pest button').forEach(g => g.setAttribute('aria-pressed', !solo && g.dataset.g === (q ? '' : cat)));
  };
  caja.onclick = e => {
    const f = e.target.closest('.du-sp-i'); if(!f) return; const i = items.find(z => z.k === f.dataset.k), s = stockInfo(i.p);
    if(!si.has(i.k) && !ya.has(i.k) && s.control && s.stock <= 0) return toast('Se acabó este producto', { subtitle:i.p.name });
    si.has(i.k) ? si.delete(i.k) : si.add(i.k); const v = si.has(i.k), c = f.firstElementChild; f.setAttribute('aria-checked', v); c.classList.toggle('si', v); if(v && !duCalma()) c.animate([{ transform:'scale(.7)' }, { transform:'none' }], { duration:180, easing:'ease-out' }); cuenta();
  };
  m.querySelectorAll('.du-pr-pest button').forEach(g => g.onclick = () => { cat = g.dataset.g; solo = false; l.scrollTop = 0; pinta(); cuenta(); });
  b.oninput = () => { solo = false; l.scrollTop = 0; pinta(); cuenta(); }; x.onclick = () => { si.clear(); pinta(); cuenta(); }; ver.onclick = () => { solo = !solo; l.scrollTop = 0; pinta(); cuenta(); };
  pinta(); cuenta();
}
/* ---------- Información de tu tienda (captura de Shopify, 27 dic 2026) ----------
   Foto, nombre, teléfono y la dirección de cada sucursal. Cada casilla se escribe en su hoja completa (duHojaDato), con el teclado listo y sin deslizarse.
   El teléfono ES el WhatsApp de los pedidos (mdCfg().whatsapp). El giro ya no se pide aquí, pero se conserva. */
{ const antes = openBusinessForm; window.openBusinessForm = openBusinessForm = function(){
  if(vpCasa() !== 'inicio' || !isOwner()) return antes.apply(this, arguments);
  du.negCfg = currentView === 'menu' && mdCfgSheetOn; if(currentView !== 'negocio') du.deNeg = currentView;
  if(du.negCfg){ mdCfgSheetOn = false; _mdCloseModalBase(); } else if(document.querySelector('#modal-layer .modal-sheet')) closeModal();
  duEmpuja('du-entra', () => goTo('negocio'));
}; }
function duNegSale(){ const cfg = du.negCfg; du.negCfg = false; duEmpuja('du-sale', () => { goTo(du.deNeg || 'mas'); if(cfg) wbAjustes(); }); }
const DU_IC_FOTO = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="3.2"/><circle cx="8.600" cy="9.300" r="1.700"/><path d="M3.500 17.500l4.700-4.400a1.600 1.600 0 0 1 2.200 0l2.300 2.200 2.600-2.700a1.600 1.600 0 0 1 2.300 0l3.200 3.300"/></svg>';
const DU_IC_TIENDA = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M5 4h14l2 5.200a2.900 2.900 0 0 1-2 2.900V19a1 1 0 0 1-1 1h-3.600v-4.600h-4.800V20H6a1 1 0 0 1-1-1v-6.900a2.900 2.900 0 0 1-2-2.900z"/></svg>';
const DU_IC_MIRA = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="6.500"/><path d="M12 2.500v3M12 18.500v3M2.500 12h3M18.500 12h3"/><circle cx="12" cy="12" r="2.200" fill="currentColor" stroke="none"/></svg>';
function duNegocioHTML(){
  if(!isOwner()) return duCuentaHTML();
  const b = bizData(), g = duSucs(), nom = (b.name || '').trim(), tel = mdWhatsappLabel();
  const caja = (ir, n, v, lapiz) => `<button type="button" class="du-ng-b${v ? ' si' : ''}${lapiz ? ' la' : ''}" onclick="${ir}"><span>${escapeHtml(n)}</span>${v ? `<b>${escapeHtml(v)}</b>` : ''}${lapiz ? icon('edit') : ''}</button>`;
  return `<section class="du-cta du-ng">
    <div class="du-dt-foto"><button type="button" class="du-ng-foto" onclick="duNegFoto(event)" aria-label="${b.logo ? 'Cambiar' : 'Agregar'} foto de tu tienda">${b.logo ? `<img src="${escapeHtml(b.logo)}" alt="">` : DU_IC_FOTO}</button><button type="button" class="du-dt-lapiz" onclick="duNegFoto(event)" aria-label="Editar foto de tu tienda">${icon('edit')}</button>
      <input id="duNegF" type="file" accept="image/*" hidden onchange="duNegFotoLee(this)"></div>
    <h3>Nombre de la tienda</h3>
    <div class="du-ng-c">${caja('duNegNombre()', 'Nombre de la tienda', nom)}<p>Se muestra en tu tienda digital</p></div>
    <h3>Detalles de contacto de la tienda</h3>
    <div class="du-ng-c">${caja('duNegTel()', 'Teléfono de la tienda', tel)}<p>A este número te llegan los pedidos por WhatsApp</p></div>
    <h3>Dirección de la sucursal</h3>
    <div class="du-ng-c">${g.l.filter(x => x.id === g.on).map(x => caja(`duNegDir('${escapeHtml(x.id)}', event)`, x.d ? x.n : 'Dirección de ' + x.n, x.d || '', !!x.d)).join('')}<p>${g.l.length > 1 ? 'Tus clientes la ven al elegir sucursal' : 'Se muestra en tus tickets'}</p></div>
  </section>`;
}
EXTRA_VIEWS.negocio = duNegocioHTML;
/* Una casilla en hoja completa. extra = más casillas; lee(i, m) regresa lo que se va a guardar (sirve para saber si cambió); guarda(i, m) → false = no cerrar */
function duHojaDato(o){
  const m = duHoja(o.titulo, `<div class="du-hj-l"><label class="du-cp"><span>${escapeHtml(o.label)}</span><div>${o.antes || ''}<input type="${o.tipo || 'text'}" ${o.atr || ''} enterkeyhint="done" value="${escapeHtml(o.valor || '')}"></div></label>${o.nota ? `<p class="du-cn">${o.nota}</p>` : ''}</div>`, () => o.guarda(i, m), true); if(!m) return;
  const i = m.querySelector('.du-cp input'); m.fija = true; m.estado = () => o.lee ? o.lee(i, m) : i.value.trim(); m.estado0 = m.estado();
  i.oninput = () => { if(o.limpia) o.limpia(i, m); m.toco(); };
  i.onkeydown = e => { if(e.key === 'Enter' && !e.isComposing){ e.preventDefault(); const k = m.querySelector('header .ok'); if(!k.hidden) k.click(); } };
  m.enfoca = () => { const yo = document.activeElement === i; i.focus({ preventScroll:true }); if(!yo) try{ i.setSelectionRange(i.value.length, i.value.length); }catch(e){} };
  m.addEventListener('touchend', e => { if(document.activeElement === i || e.target.closest('button, .du-cp') || !e.target.closest('.du-hj-l')) return; e.preventDefault(); m.enfoca(); });
  if(o.sinFoco) return m;      /* entra sin teclado: sale al tocar la casilla */
  if(!document.documentElement.classList.contains('du-hondo') || duCalma()) m.enfoca(); else duPuente(i, m, window.pageYOffset + 110, m.enfoca);
  return m;
}
/* Agregar nota (captura de Shopify): hoja en blanco para escribir y abajo cuántas letras van. guarda(texto) */
function duHojaNota(valor, max, guarda){
  const m = duHoja(valor ? 'Editar nota' : 'Agregar nota', `<div class="du-hj-l du-nt"><textarea maxlength="${max}" aria-label="Nota" autocapitalize="sentences">${escapeHtml(valor || '')}</textarea><p aria-hidden="true"></p></div>`, () => guarda(t.value.trim()), true); if(!m) return;
  const t = m.querySelector('textarea'), n = m.querySelector('.du-nt p'), mil = x => x.toLocaleString('en-US'), va = () => { n.textContent = mil(t.value.length) + '/' + mil(max); }; va();
  m.fija = true; m.estado = () => t.value.trim(); m.estado0 = m.estado(); t.oninput = () => { va(); m.toco(); };
  m.enfoca = () => { const yo = document.activeElement === t; t.focus({ preventScroll:true }); if(!yo) t.setSelectionRange(t.value.length, t.value.length); };
  m.addEventListener('touchend', e => { if(document.activeElement === t || !e.target.closest('.du-hj-l')) return; e.preventDefault(); m.enfoca(); });
  if(!document.documentElement.classList.contains('du-hondo') || duCalma()) m.enfoca(); else duPuente(t, m, window.pageYOffset + 110, m.enfoca);
  return m;
}
function duNegPon(x){ updateUser({ business:Object.assign({}, bizData(), x) }); paintChrome(); render(); }
function duNegNombre(){
  duHojaDato({ titulo:'Nombre de la tienda', label:'Nombre de la tienda', valor:bizData().name, atr:'maxlength="60" autocomplete="organization" autocapitalize="words"',
    guarda(i){ const n = i.value.trim(); if(!n){ toast('Escribe el nombre de tu tienda'); return false; } duNegPon({ name:n }); } });
}
function duNegTel(){
  const w = mdWhatsapp() || { country:(currentUser() || {}).country || 'MX', number:'' }, lada = c => countryOf(c).dial;
  const m = duHojaDato({ titulo:'Teléfono de la tienda', label:'Teléfono de la tienda', valor:w.number, tipo:'tel', atr:'inputmode="numeric" autocomplete="tel-national"',
    antes:`<span class="du-ng-l"><i>${lada(w.country)}</i>${icon('chevronDown')}<select aria-label="País">${COUNTRIES.map(c => `<option value="${c.code}"${c.code === w.country ? ' selected' : ''}>${escapeHtml(c.name)} (${c.dial})</option>`).join('')}</select></span>`,
    nota:'A este número te llegan los pedidos. Debe tener WhatsApp.',
    lee:(i, m) => m.querySelector('select').value + i.value, limpia:(i, m) => { const c = countryOf(m.querySelector('select').value), l = c.dial.replace(/\D/g, ''); let d = i.value.replace(/\D/g, ''); if(d.length > c.digits && d.startsWith(l)) d = d.slice(l.length); d = d.slice(0, c.digits); if(d !== i.value) i.value = d; },
    guarda(i, m){
      const country = m.querySelector('select').value, c = countryOf(country), number = i.value.replace(/\D/g, '');
      if(number.length !== c.digits){ toast(`El número de ${c.name} lleva ${c.digits} dígitos`); return false; }
      const f = mdCfg(); f.whatsapp = { country, number }; mdSaveCfg(f); render();
    } });
  if(!m) return; const s = m.querySelector('select'), i = m.querySelector('input');
  s.onchange = () => { m.querySelector('.du-ng-l i').textContent = lada(s.value); i.oninput(); };
}
/* Dirección: se elige arrastrando el mapa (duNegMapa). Ya puesta, el lápiz deja moverla en el mapa o corregirla a mano (número, local…) */
function duNegDir(id, e){
  const x = duSucs().l.find(y => y.id === id); if(!x) return;
  if(!x.d) return duNegMapa(id);
  duMenu(e, [{ n:'Mover en el mapa', ic:icon('pin'), ir:() => duNegMapa(id) }, { n:'Corregir a mano', ic:icon('edit'), ir:() => duNegMano(id) }]);
}
function duNegDirPon(id, d, p){
  const g = duSucs(), y = g.l.find(z => z.id === id); if(!y) return;
  y.d = d; if(p){ y.lat = p.lat; y.lng = p.lng; }
  if(id === '1'){
    updateUser({ business:Object.assign({}, bizData(), { address:d }, p ? { ubicacion:p } : {}) });
    if(p){ const c = mdCfg(); c.delivery.lat = p.lat; c.delivery.lng = p.lng; mdSaveCfg(c); }      /* de ahí se mide el envío: un solo lugar para la tienda */
  }
  duSucsPon(g); render();
}
function duNegMano(id){
  const x = duSucs().l.find(y => y.id === id); if(!x) return;
  duHojaDato({ titulo:'Dirección', label:'Dirección de ' + x.n, valor:x.d, atr:'maxlength="160" autocomplete="street-address" autocapitalize="words"', nota:'Calle, número, colonia y ciudad', guarda(i){ const v = i.value.trim(); if(!v && id !== '1'){ toast('Escribe la dirección', { subtitle:'Sin ella la sucursal no puede recibir pedidos' }); return false; } duNegDirPon(id, v); } });
}
/* Coordenadas → calle, colonia, ciudad y estado (OpenStreetMap). Sin nombre de calle regresa '' */
async function duCalle(p){
  const r = await conLimiteCloud(fetch(`https://nominatim.openstreetmap.org/reverse?format=jsonv2&zoom=18&lat=${p.lat}&lon=${p.lng}&accept-language=es`), 8000), d = r.ok ? await r.json() : null, a = d && d.address; if(!a) return '';
  return [...new Set([[a.road || a.pedestrian || a.street || a.footway, a.house_number].filter(Boolean).join(' '), a.suburb || a.neighbourhood || a.quarter, a.city || a.town || a.village || a.municipality, a.state].filter(Boolean))].join(', ').slice(0, 160);
}
async function duBuscaDir(t){
  try{ const r = await conLimiteCloud(fetch('https://nominatim.openstreetmap.org/search?format=jsonv2&limit=1&accept-language=es&q=' + encodeURIComponent(t)), 8000), d = r.ok ? await r.json() : []; return d[0] ? mdValidLatLng(+d[0].lat, +d[0].lon) : null; }catch(e){ return null; }
}
/* El pin se queda quieto en medio y lo que se arrastra es el mapa. Al soltar se escribe sola la dirección en la tarjeta de abajo */
function duNegMapa(id){
  const x = duSucs().l.find(y => y.id === id); if(!x) return;
  const b = bizData().ubicacion || {}, c0 = mdCfg().delivery, ini = mdValidLatLng(x.lat, x.lng) || (id === '1' ? mdValidLatLng(b.lat, b.lng) || mdValidLatLng(c0.lat, c0.lng) : null), clave = p => p ? p.lat.toFixed(5) + ',' + p.lng.toFixed(5) : '';
  let p = x.d ? ini : null, dir = p ? x.d : '', busca = false, n = 0, tq = 0, mapa = null;
  const m = duHoja('Dirección', `<div class="du-hj-l du-mp"><div class="du-mp-m"></div><div class="du-mp-p" aria-hidden="true"><i></i><b>${DU_IC_TIENDA}</b></div>
    <div class="du-mp-c"><button type="button" class="du-mp-y" aria-label="Usar mi ubicación">${DU_IC_MIRA}</button><div aria-live="polite"><span>Dirección de ${escapeHtml(x.n)}</span><b></b><small>Mapa © <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a></small></div></div></div>`, () => {
    if(!p) return false; if(busca){ toast('Espera, estamos buscando la calle'); return false; }
    duNegDirPon(id, dir || x.d || '', p); if(!dir) setTimeout(() => duNegMano(id), 380);
  }, true); if(!m) return;
  m.fija = true; m.estado = () => clave(p); m.estado0 = x.d ? clave(p) : '';
  const caja = m.querySelector('.du-mp-c'), t = caja.querySelector('b'), el = m.querySelector('.du-mp-m'), pin = m.querySelector('.du-mp-p'), yo = m.querySelector('.du-mp-y'), di = (s, suave) => { t.textContent = s; t.classList.toggle('va', !!suave); };
  di(dir || 'Cargando mapa…', !dir);
  const punto = () => { const a = el.getBoundingClientRect(), r = pin.getBoundingClientRect(); return [r.left - a.left, r.top - a.top]; };
  const ir = (q, z) => { mapa.invalidateSize(false); const w = mapa.project(q, z), a = mapa.getSize(), k = punto(); mapa.setView(mapa.unproject([w.x + a.x / 2 - k[0], w.y + a.y / 2 - k[1]], z), z, { animate:false }); };
  const pide = q => {
    const k = ++n; clearTimeout(tq); p = q; dir = ''; busca = true; di('Buscando la calle…', true); m.toco();
    tq = setTimeout(async () => { let d = ''; try{ d = await duCalle(q); }catch(e){} if(k !== n || !m.isConnected) return; busca = false; dir = d; di(d || 'No encontramos el nombre de la calle. Guarda y la escribes a mano.', !d); }, 500);
  };
  const aqui = async callado => {
    yo.classList.add('va'); const k = n;
    try{ const q = await mdGeolocate(); if(m.isConnected && mapa && (!callado || k === n)){ ir(q, 18); pide(q); } }
    catch(e){ if(m.isConnected && !callado) toast(mdGeoErr(e)); }
    yo.classList.remove('va');
  };
  yo.onclick = () => { if(mapa) aqui(false); };
  setTimeout(() => mdLoadLeaflet().then(async L => {
    if(!m.isConnected) return;
    mapa = L.map(el, { zoomControl:false, attributionControl:false, doubleClickZoom:false, minZoom:4 }); L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom:19 }).addTo(mapa);
    if(ini) ir(ini, 18); else ir([MD_MAP_START.lat, MD_MAP_START.lng], MD_MAP_START.zoom);
    let dedo = false; mapa.on('dragstart zoomstart', () => { dedo = true; n++; clearTimeout(tq); pin.classList.add('alto'); });
    mapa.on('moveend', () => {
      pin.classList.remove('alto'); if(!dedo) return; dedo = false;
      if(mapa.getZoom() < 14){ p = null; dir = ''; busca = false; di('Acércate con dos dedos hasta ver tu calle', true); m.toco(); return; }
      const q = mapa.containerPointToLatLng(punto()); pide({ lat:+q.lat.toFixed(6), lng:+q.lng.toFixed(6) });
    });
    if(p) return; di('Arrastra el mapa hasta que el pin quede en tu tienda', true); if(ini) return pide(ini);
    const k = n, q = x.d && await duBuscaDir(x.d); if(!m.isConnected || k !== n) return; if(q){ ir(q, 17); return pide(q); } aqui(true);
  }).catch(() => { if(m.isConnected){ di('No se pudo cargar el mapa. Revisa tu internet.', true); const h = document.createElement('button'); h.type = 'button'; h.className = 'du-mp-h'; h.textContent = 'Escribirla a mano'; h.onclick = () => { m.cierra(); setTimeout(() => duNegMano(id), 340); }; t.after(h); } }), 360);      /* cuando la hoja ya subió: cargarlo antes la trababa */
  const cierra = m.cierra; m.cierra = () => { n++; clearTimeout(tq); cierra(); setTimeout(() => { if(mapa){ mapa.remove(); mapa = null; } }, 330); };
}
function duNegFoto(e){
  const pide = () => document.getElementById('duNegF').click(); if(!bizData().logo) return pide();
  duMenu(e, [{ n:'Cambiar foto', ic:icon('camera'), ir:pide }, { n:'Quitar foto', ic:icon('trash'), rojo:true, ir:() => duNegPon({ logo:null }) }]);
}
/* Foto = llena el círculo. Logo (orilla transparente o blanca) = se ve completo, sin cortarlo */
function duNegFotoLee(f, listo){
  const a = f.files && f.files[0]; f.value = ''; if(!a) return; if(!a.type.startsWith('image/')) return toast('Selecciona un archivo de imagen');
  const u = URL.createObjectURL(a), im = new Image();
  im.onerror = () => { URL.revokeObjectURL(u); toast('No se pudo abrir esa foto'); };
  im.onload = () => {
    const T = 320, c = document.createElement('canvas'), x = c.getContext('2d', { willReadFrequently:true }); c.width = c.height = T;
    x.drawImage(im, 0, 0, T, T); const claro = [[2, 2], [T - 3, 2], [2, T - 3], [T - 3, T - 3]].every(([p, q]) => { const d = x.getImageData(p, q, 1, 1).data; return d[3] < 20 || d[0] > 244 && d[1] > 244 && d[2] > 244; });
    const k = Math[claro ? 'min' : 'max'](T / im.width, T / im.height), w = im.width * k, h = im.height * k;
    x.clearRect(0, 0, T, T); x.drawImage(im, (T - w) / 2, (T - h) / 2, w, h); URL.revokeObjectURL(u);
    const d = claro ? c.toDataURL('image/png') : c.toDataURL('image/jpeg', .88); listo ? listo(d) : duNegPon({ logo:d });
  };
  im.src = u;
}
{ const antes = openCategoryManager; window.openCategoryManager = openCategoryManager = function(){ return vpCasa() === 'inicio' ? duCats() : antes.apply(this, arguments); }; }
/* ---------- Usuarios, Facturación y Dominios (3 rayitas, 27 dic 2026, lo pidió el usuario con capturas de Shopify) ----------
   Usuarios regresó al celular: la lista, y cada quien en su página (foto, nombre, contraseña, cargo y permisos), que se guarda sola. Agregar es de Premium, como en PC */
Object.assign(VP_TOPNAMES, { usuario:'Personal', facturacion:'Facturación', plan:'Premium', pago:'Contratar', dominios:'Dominios', dominio:'Editar dominio', cobros:'Configura tus cobros' }); if(matchMedia('(max-width:699px)').matches) Object.assign(VP_TOPNAMES, { usuarios:'Personal', stripefin:'Finanzas' });
const duUsFoto = u => { const f = userPhoto(u); return f ? `<img src="${escapeHtml(f)}" alt="">` : icon('person'); };
{ const antes = EXTRA_VIEWS.usuarios; EXTRA_VIEWS.usuarios = function(){
  if(vpCasa() !== 'inicio') return antes.apply(this, arguments); if(!isOwner() && !multiUser()) return duCuentaHTML();
  const l = DB.getUsers(), yo = activeUser() || {}, dueno = isOwner();
  return `<section class="du-cta du-us">${l.map(u => { const id = escapeHtml(u.id), n = escapeHtml(u.name), on = u.id === yo.id; return `<div class="du-us-r"><button type="button" class="du-us-f" onclick="duUsCambia('${id}')" aria-label="${on ? n + (u.pin ? ', elegido' : ', poner contraseña') : 'Cambiar a ' + n}"><span class="du-us-a">${duUsFoto(u)}</span><span class="t"><b>${n}</b><small>${escapeHtml(duCargo(u))}</small></span>${dueno && !u.pin ? '<em class="du-us-e">Poner contraseña</em>' : on ? duSucEti : ''}</button>${dueno ? `<button type="button" class="du-us-l" onclick="duUsVe('${id}')" aria-label="Editar a ${n}">${icon('edit')}</button>` : ''}</div>`; }).join('')}</section>`;
}; }
{ const antes = pickUser; window.pickUser = pickUser = function(){ antes.apply(this, arguments); const i = vpCasa() === 'inicio' && document.getElementById('userPinInput'); if(i) i.focus({ preventScroll:true }); }; }      /* el teclado sale desde el mismo toque */
/* Tocar a alguien cambia de usuario ahí mismo, con la pantalla de las sucursales ("Cambiando de Alex a" Ana). El Dueño pasa directo;
   los demás escriben la contraseña de a quién van: si no, un empleado entraría como Dueño. NO quites esa pregunta */
function duUsCambia(id){
  const u = userById(id), yo = activeUser() || {}; if(!u || duEntrando) return; if(isOwner() && !u.pin) return duUsClave(id); if(u.id === yo.id) return;
  const va = () => duCubre(`Cambiando de ${userFirstName(yo) || yo.name || ''} a`, u.name, () => { setActiveUser(u.id); openUserSession(); markAppUnlocked(); openShiftFor(u); cart = []; checkout = newCheckout(); customItems = {}; paintChrome(); render(); });
  if(isOwner() || !u.pin) return va();
  let ya = false; const m = duPedHoja('Cambiar de persona', duClaveCaja('Contraseña de ' + escapeHtml(userFirstName(u) || u.name), 'c1') + '<p class="du-cn">¿La olvidaste? En Cuenta toca Salir y ahí elige “¿Olvidaste tu contraseña?”</p>', I => {
    const i = I('c1'); if(!i.value || ya) return false; ya = true;
    vpClaveVa(u, i.value).then(si => { if(!m.isConnected) return; if(!si){ i.value = ''; m.toco(); toast('Contraseña incorrecta'); return; } i.blur(); m.cierra(); setTimeout(va, 380); }).finally(() => ya = false); return false;
  }, 'c1');
  if(m) m.querySelector('header .ok').textContent = 'Entrar';
}
/* Contraseña completa (ya no NIP, lo pidió el usuario): mínimo 8 y se repite. Son type="text" con puntitos a propósito: con type="password" el celular ofrece guardarla encima de la de la cuenta */
const duClaveCaja = (n, k) => duPedCaja(n, k, '', VP_CLAVE_ATR, { lado:`<button type="button" class="du-ojo" onclick="duOjo(this)" aria-label="Ver contraseña">${duTr(OB_IC_OJO)}</button>` });
function duOjo(b){ const i = b.parentNode.querySelector('input'), ver = i.style.webkitTextSecurity !== 'none'; i.style.webkitTextSecurity = ver ? 'none' : 'disc'; b.innerHTML = duTr(ver ? OB_IC_OJO_NO : OB_IC_OJO); b.setAttribute('aria-label', ver ? 'Ocultar contraseña' : 'Ver contraseña'); }
function duUsClave(id){
  if(!requireOwner('Solo el Dueño puede modificar al personal')) return; const u = userById(id); if(!u) return; let ya = false;
  const m = duPedHoja(u.pin ? 'Cambiar contraseña' : 'Poner contraseña', duClaveCaja('Contraseña', 'c1') + duClaveCaja('Repite la contraseña', 'c2') + '<p class="du-cn">Mínimo 8 letras o números. Con ella entra a la app.</p>', I => {
    const a = I('c1').value; if(ya || vpClaveMal(a, I('c2').value)) return false; ya = true;
    vpClaveHace(a).then(h => { const l = DB.getUsers(), x = l.find(y => y.id === id); if(!x) return; x.pin = h; DB.saveUsers(l); paintChrome(); render(); m.cierra(); toast('Contraseña guardada'); }).catch(() => { ya = false; toast('No se pudo guardar la contraseña'); }); return false;
  });
}
function duUsVe(id){ du.us = id; duSub('usuario'); }
function duUsPon(x){
  const l = DB.getUsers(), u = l.find(y => y.id === du.us); if(!u || !requireOwner('Solo el Dueño puede modificar al personal')) return; Object.assign(u, x); DB.saveUsers(l);
  if(u.role === 'dueno' && ('name' in x || 'photo' in x)) updateUser({ name:u.name, photo:u.photo || null }); paintChrome(); render();
}
EXTRA_VIEWS.usuario = () => {
  const u = isOwner() && userById(du.us); if(!u) return isOwner() ? EXTRA_VIEWS.usuarios() : duCuentaHTML();
  const jefe = u.role === 'dueno', foto = userPhoto(u), ult = DB.getSales().filter(v => v.userId === u.id && !v.cancelled);
  const caja = (ir, n, v) => `<button type="button" class="du-ng-b${v ? ' si' : ''}" onclick="${ir}"><span>${n}</span>${v ? `<b>${escapeHtml(v)}</b>` : ''}</button>`;
  return `<section class="du-cta du-ng du-us-p"><div class="du-dt-foto"><button type="button" class="du-ng-foto" onclick="duUsFotoPide(event)" aria-label="${foto ? 'Cambiar' : 'Agregar'} foto">${duUsFoto(u)}</button><button type="button" class="du-dt-lapiz" onclick="duUsFotoPide(event)" aria-label="Editar foto">${icon('edit')}</button>
      <input id="duUsF" type="file" accept="image/*" hidden onchange="duNegFotoLee(this, d => duUsPon({ photo:d }))"></div>
    <h3>Datos</h3><div class="du-ng-c">${caja('duUsNombre()', 'Nombre', u.name)}${caja('duUsClave(du.us)', 'Contraseña', u.pin ? '••••••••' : '')}<p>Con ella entra a la app</p></div>
    ${jefe ? '' : `<h3>Cargo</h3><div class="du-ng-c">${duCargoFila(duCargo(u), 'duUsCargo(this)', 'duUsPermisos()')}</div>`}
    ${ult.length ? `<h3>Actividad</h3><div class="du-ng-c du-pe-t"><div class="du-pe-p"><div><i>Pedidos cobrados</i><span>${ult.length}</span></div></div><div class="du-pe-p"><div><i>Ha vendido</i><span>${formatMoney(ult.reduce((s, v) => s + (Number(v.total) || 0), 0))}</span></div></div></div>` : ''}
    ${jefe ? '' : '<button type="button" class="du-us-x" onclick="duUsBorra()">Eliminar del personal</button>'}</section>`;
};
function duUsFotoPide(e){
  const pide = () => document.getElementById('duUsF').click(); if(!userPhoto(userById(du.us))) return pide();
  duMenu(e, [{ n:'Cambiar foto', ic:icon('camera'), ir:pide }, { n:'Quitar foto', ic:icon('trash'), rojo:true, ir:() => duUsPon({ photo:null }) }]);
}
function duUsNombre(){ duHojaDato({ titulo:'Nombre', label:'Nombre', valor:userById(du.us).name, atr:'maxlength="40" autocomplete="off" autocapitalize="words"', guarda(i){ const n = i.value.trim(); if(n.length < 2){ toast('Escribe el nombre'); return false; } duUsPon({ name:n }); } }); }
/* SOLO dos cargos: Administrador y Personal (se hicieron ocho y pidió regresar a dos). Son los `role` de siempre: admin y empleado. Al cambiar de cargo se ponen sus permisos (defaultPerms) */
const DU_CARGOS = [{ id:'admin', n:'Administrador' }, { id:'empleado', n:'Personal' }];
function duCargo(u){ return (DU_CARGOS.find(x => x.id === u.role) || roleOf(u.role)).n || roleOf(u.role).name; }
/* La fila: a la izquierda el cargo, a la derecha el botón de permisos (solo el icono) */
const duCargoFila = (n, cargo, perm) => `<div class="du-cg"><button type="button" class="du-cg-c${n ? ' si' : ''}" onclick="${cargo}"><span>Cargo</span>${n ? `<b>${escapeHtml(n)}</b>` : ''}${duTr('<path d="m7 10 5 5 5-5"/>')}</button><button type="button" class="du-cg-p" onclick="${perm}" aria-label="Permisos">${duTr('<path d="M12 3 5 5.700v5.600c0 4.500 2.900 7.900 7 9.700 4.100-1.800 7-5.200 7-9.700V5.700L12 3Z"/><path d="m8.800 12 2.300 2.300 4.200-4.400"/>')}</button></div>`;
/* Con el teclado abierto primero se quita: la hoja nueva no debe subir mientras la pantalla se mueve */
function duSinTecla(f){ const a = document.activeElement; if(a && /INPUT|TEXTAREA/.test(a.tagName)){ a.blur(); setTimeout(f, 260); } else f(); }
/* El menú sale DESDE la casilla de cargo (la gota de los demás menús), no desde abajo (lo pidió el usuario) */
function duCargoElige(b, va, listo){ duSinTecla(() => duMenu({ currentTarget:b }, DU_CARGOS.map(c => ({ n:c.n, si:c.id === va, ir:() => { if(c.id !== va) listo(c); } })), 'du-cgm')); }
/* Con lo que empieza cada cargo. Personal: descuentos y cancelar pedidos (el cancelado se queda en el historial: SOLO el dueño lo borra, deleteSale). defaultPerms no se toca: la usan PC y los usuarios de antes */
const duPermsDe = r => Object.assign(defaultPerms(r), r === 'empleado' ? { hacerDescuentos:true, cancelarVentas:true } : {});
/* PERMISOS (rehecha el 27 dic: la lista de interruptores con explicación le pareció anticuada): tarjetas por tema, como Información de tu tienda; cada renglón con su icono y una palomita morada, y arriba "Todos" */
/* SOLO los que sirven en el celular. Fiado, devoluciones, cambiar precio y gastos ya no se usan aquí: no salen, pero lo guardado se conserva para PC */
const DU_PERM = [
  ['Ventas', [['verTodasVentas', 'Ver las ventas de todos', 'receipt'], ['hacerDescuentos', 'Hacer descuentos', 'tag'], ['cancelarVentas', 'Cancelar pedidos', 'close']]],
  ['Negocio', [['sucursales', 'Cambiar de sucursal', 'store2'], ['gestionarProductos', 'Administrar productos', 'box'], ['verGanancias', 'Ver ganancias y costos', 'chart']]]
];
function duPermisosElige(p, quien, listo){ duSinTecla(() => {
  if(document.querySelector('.du-cgh')) return;
  const ids = DU_PERM.flatMap(g => g[1].map(x => x[0])), fila = (k, n, ic) => `<label><i>${ic}</i><b>${n}</b><input type="checkbox" data-k="${k}"${k !== 'todos' && p[k] ? ' checked' : ''}><u>${DU_PIC.si}</u></label>`;
  const m = duPedHoja('Permisos', `<div class="du-pmh"><div class="du-pm-c">${fila('todos', '<span>Todos los permisos</span><small></small>', duTr('<path d="M12 3 5 5.700v5.600c0 4.500 2.900 7.900 7 9.700 4.100-1.800 7-5.200 7-9.700V5.700L12 3Z"/>'))}</div>${DU_PERM.map(g => `<h3>${g[0]}</h3><div class="du-pm-c">${g[1].map(x => fila(x[0], x[1], icon(x[2]))).join('')}</div>`).join('')}<p>${escapeHtml(quien)} siempre puede tomar pedidos, cobrar y ver sus propias ventas.</p></div>`,
    I => { listo(Object.assign({}, p, Object.fromEntries(ids.map(k => [k, I(k).checked])))); }); if(!m) return;
  m.classList.add('du-cgh'); const t = m.I('todos'), cuenta = () => { const n = ids.filter(k => m.I(k).checked).length; t.checked = n === ids.length; t.closest('label').querySelector('small').textContent = n === ids.length ? 'Puede hacer todo' : n ? `${n} de ${ids.length} activos` : 'Ninguno activo'; };
  m.pinta = cuenta; const f = t.oninput; t.oninput = () => { const si = t.checked; ids.forEach(k => { m.I(k).checked = si; }); f(); }; cuenta(); m.estado0 = m.estado();
}); }
function duUsCargo(b){ duCargoElige(b, userById(du.us).role, c => duUsPon({ role:c.id, cargo:undefined, perms:duPermsDe(c.id) })); }
function duUsPermisos(){ const u = userById(du.us); duPermisosElige(Object.assign(defaultPerms(u.role), u.perms || {}), userFirstName(u) || u.name, p => { duUsPon({ perms:p }); toast('Permisos guardados'); }); }
function duUsBorra(){
  const u = userById(du.us); if(!u || u.role === 'dueno') return;
  duAlerta(`¿Eliminar a ${escapeHtml(u.name)}?`, 'Ya no podrá entrar a la app. Los pedidos que cobró se quedan en tu historial.', 'Eliminar', () => {
    if(!requireOwner('Solo el Dueño puede eliminar personal')) return; const yo = activeUser(); DB.saveUsers(DB.getUsers().filter(x => x.id !== u.id)); if(yo) setActiveUser(yo.id); paintChrome(); duEmpuja('du-sale', () => goTo('usuarios')); toast('Se eliminó del personal');
  });
}
/* El dueño necesita su propia contraseña desde que hay alguien más: sin ella no sale el + (se pone tocando "Poner contraseña"). Entra SIN teclado (lo pidió el usuario). Abajo, el cargo y a su lado el botón de permisos (duCargoFila) */
function duUsNuevo(){
  if(!requireOwner('Solo el Dueño puede agregar personal')) return; const yo0 = ownerUser() || {}; if(!yo0.pin) return duUsClave(yo0.id); if(usersLimitReached()) return offerMoreUsers();
  let ya = false, cargo = DU_CARGOS[1], perms = duPermsDe('empleado'); const m = duPedHoja('Agregar personal', duPedCaja('Nombre', 'nom', '', 'type="text" maxlength="40" autocomplete="off" autocapitalize="words"') + duClaveCaja('Contraseña', 'c1') + duClaveCaja('Repite la contraseña', 'c2') + '<p class="du-cn">Mínimo 8 letras o números. Con ella entra a la app.</p><div class="du-cg-n"></div>', I => {
    const n = I('nom').value.trim(), a = I('c1').value; if(ya) return false; if(n.length < 2){ toast('Escribe el nombre'); return false; } if(vpClaveMal(a, I('c2').value)) return false; ya = true;
    vpClaveHace(a).then(h => {
      const l = DB.getUsers(), id = 'u' + Date.now(); l.push({ id, name:n, role:cargo.id, pin:h, phone:'', country:(currentUser() || {}).country || 'MX', perms, photo:null, createdAt:new Date().toISOString() }); DB.saveUsers(l);
      const yo = activeUser(); if(yo) setActiveUser(yo.id); openUserSession(); if(!currentShift()) openShiftFor(activeUser());      /* el dueño sigue adentro, sin que le pida su contraseña */
      paintChrome(); render(); m.cierra(); toast('Personal agregado');
    }).catch(() => { ya = false; toast('No se pudo guardar la contraseña'); }); return false;
  }); if(!m) return;
  const fila = () => { const q = m.querySelector('.du-cg-n'); q.innerHTML = duCargoFila(cargo.n, '', ''); q.querySelector('.du-cg-c').onclick = e => duCargoElige(e.currentTarget, cargo.id, c => { cargo = c; perms = duPermsDe(c.id); fila(); });
    q.querySelector('.du-cg-p').onclick = () => duPermisosElige(perms, m.I('nom').value.trim().split(' ')[0] || 'Esta persona', p => { perms = p; fila(); }); m.extra = cargo.id + JSON.stringify(perms); m.toco(); }; fila(); m.estado0 = m.estado(); m.toco();
}
/* ---------- Premium en celular (29 dic, lo pidió el usuario): TODO se prepara gratis y se paga al elegir el diseño o al tocar "Activar mi tienda". Sin comparar planes.
   Vista plan (qué incluye y Contratar) → vista pago (la tarjeta la pide Stripe; el motor es el de vendo-premium.js) → "Ya eres Premium". En la app de Android cobra Google Play.
   Semana gratis: ponen su tarjeta, hoy pagan $0 y a los 7 días se cobra sola (vp-suscripcion: SetupIntent y luego la suscripción con trial_period_days). PENDIENTE lo mismo en Google Play ---------- */
/* 7 = ya la da Stripe (tarjeta, $0 hoy). Nunca se anuncia a quien ya tuvo Premium o su semana, ni en la app de Android hasta que exista la oferta de Google Play: ahí se quita el `!window.PlayPay` */
const DU_PRUEBA = 7, duPrueba = () => { const s = (window.Cloud || Cloud).sub || {}; return !window.PlayPay && !s.paid_until && !s.vp_play_pagado_hasta ? DU_PRUEBA : 0; };
const duFinPrueba = () => new Date(Date.now() + DU_PRUEBA * 864e5).toLocaleDateString('es-MX', { day:'numeric', month:'long' });
function duPlanAbre(k){
  if(currentView === 'plan' || currentView === 'pago') return; du.planDe = { inicio:'menu', facturacion:'facturacion', diseno:'diseno' }[currentView] || (k === 'menu' ? 'menu' : currentView); du.planK = k || '';
  duEmpuja('du-entra', () => goTo('plan'));
}
function duPlanHTML(k){
  const P = window.VPPremium, precio = P ? P.precioTxt() : '', n = /MXN/.test(precio) ? 'MXN al mes' : 'al mes', c = mdCfg(), gr = duPrueba();
  const [t, d] = c.active ? ['Tu tienda está en pausa', 'Contrata Premium para que tus clientes vuelvan a ver tu menú y te hagan pedidos.'] : k === 'escaner' ? ['Escanea sin límite', 'Ya usaste tus escaneos gratis. Con Premium escaneas los que necesites.']
    : k === 'menu' ? ['Activa tu tienda', 'Contrata Premium para publicar tu menú y empezar a recibir pedidos.'] : ['EatShop Premium', 'Publica tu menú y recibe pedidos de tus clientes.'];
  return `<section class="du-cta du-cbr du-pla"><div class="du-pla-t"><i aria-hidden="true"><svg viewBox="96 97 320 320" fill="#fff"><path d="M116 222c0-68 58-110 140-110s140 42 140 110a14 14 0 0 1-14 14H130a14 14 0 0 1-14-14z"/><rect x="116" y="262" width="204" height="46" rx="23"/><path d="M130 334h252a14 14 0 0 1 14 14c0 32-26 54-58 54H174c-32 0-58-22-58-54a14 14 0 0 1 14-14z"/></svg></i><h2>${t}</h2><p>${d}</p></div>
    <div class="du-ng-c du-pla-c">${gr ? '<em class="du-sus-e">1 semana gratis</em>' : ''}<div><b>${escapeHtml(precio.replace(/\s*MXN\s*$/, ''))}</b><span>${n}</span></div><p>${gr ? `Hoy pagas $0. Tu primer cobro es el ${duFinPrueba()} y luego cada mes.` : 'Se cobra cada mes hasta que canceles.'}</p>
      <button type="button" class="du-cbr-b" id="payBtn" onclick="VPPremium.pagar()">${gr ? 'Empezar mi semana gratis' : 'Contratar'}</button></div>
    <div class="du-pla-z">${window.PlayPay ? '<button type="button" class="du-cbr-t" onclick="PlayPay.restore()">Ya pagué, restaurar compra</button>' : ''}<small>Cancela cuando quieras en Facturación.</small></div></section>`;
}
EXTRA_VIEWS.plan = () => window.VPPremium && VPPremium.activo() ? duPagoYa() : duPlanHTML(du.planK);
/* La pantalla de pago. Va con data-morph-keep: si algo redibuja la app, lo escrito en la tarjeta no se borra */
function duPagoAbre(){
  du.pagoN = (du.pagoN || 0) + 1; du.pagoOk = false; du.pagoGr = duPrueba() > 0; du.pagoNo = false;
  if(currentView === 'pago') return render(); du.pagoDe = currentView;
  duEmpuja('du-entra', () => { goTo('pago'); window.scrollTo(0, 0); });      /* de lado, como todas (la entrada propia no le gustó) */
}
/* Las casillas de la tarjeta (las pinta Stripe) aparecen suaves cuando ya están */
function duPagoLlega(){ const e = document.getElementById('vpPgEl'); if(e && !duCalma()) e.animate([{ opacity:0, transform:'translateY(10px)' }, { opacity:1, transform:'none' }], { duration:360, easing:DU_SUA }); }
/* El servidor dice si de verdad le toca la semana gratis; si no (ya la usó), la pantalla lo dice ANTES de pagar */
function duPagoPrueba(si){ if(du.pagoGr === si) return; du.pagoNo = du.pagoGr && !si; du.pagoGr = si; if(currentView === 'pago') render(); }
function duPagoSale(){ if(VPPremium.pagando()) return; if(du.pagoOk) return duPagoFin(); VPPremium.dejaPago(); duEmpuja('du-sale', () => goTo(du.pagoDe || 'plan')); }
function duPagoListo(){
  if(du.pagoOk && currentView === 'pago') return; du.pagoOk = true; vibrate([15, 60, 15]); if(currentView === 'pago') render(); else goTo('pago'); window.scrollTo(0, 0); duCbCelebra(); duConfeti(document.querySelector('#view .du-cbr-i'));
}
/* Al terminar: si ya está todo, la tienda se activa en ese momento; si falta algo, a Tienda digital, que dice qué */
function duPagoFin(){
  const pone = !mdCfg().active && duTiendaLista(); du.pagoOk = false; duCubre('', '', () => goTo('menu')).then(() => { if(pone && currentView === 'menu') duActivar(); });
}
const duTiendaLista = () => { const e = mdCfg().delivery; return duPasosEstado().every(x => x.ok || x.k === 'diseno') && !!duDiseno(mdCfg().du) && !!mdWhatsapp() && e.on !== null && !!mdValidLatLng(e.lat, e.lng); };      /* lo mismo que prende "Activar mi tienda" */
function duPagoYa(){
  const a = mdCfg().active, l = !a && duTiendaLista();
  return `<section class="du-cta du-cbr du-pla-ya" data-morph-keep="pago-ya"><div class="du-cbr-f"><div class="du-cbr-i"><svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m14.500 25 6.700 6.700L34 18.500"/></svg></div><h2>${du.pagoGr ? 'Empezó tu semana gratis' : 'Ya eres Premium'}</h2><p>${a ? 'Tu tienda ya está activa y lista para recibir pedidos.' : l ? 'Solo falta activar tu tienda para que tus clientes la vean.' : 'Termina de preparar tu tienda y actívala cuando quieras.'}</p></div>
    <div class="du-pla-z"><button type="button" class="du-cbr-b" onclick="duPagoFin()">${l ? 'Activar mi tienda' : 'Ir a mi tienda'}</button></div></section>`;
}
EXTRA_VIEWS.pago = () => {
  if(du.pagoOk || VPPremium.activo()) return duPagoYa(); if(!du.pagoN) return duPlanHTML(du.planK);
  const t = VPPremium.montoTxt(), gr = du.pagoGr, f = duFinPrueba();
  return `<section class="du-cta du-cbr du-pla-p" data-morph-keep="pago-${du.pagoN}-${gr}">${du.pagoNo ? '<p class="du-cbr-m">Ya usaste tu semana gratis, así que hoy se cobra el primer mes.</p>' : ''}<div class="du-ng-c du-pla-r"><div><span><b>EatShop Premium</b><small>${gr ? 'Desde el ' + f + ', cada mes' : 'Se renueva cada mes'}</small></span><b data-vp-pg-monto>${t}</b></div>${gr ? '<div><span>Semana gratis</span><em class="du-sus-e">7 días</em></div>' : ''}<div><span>Total hoy</span><strong>${gr ? '$0.00' : `<u data-vp-pg-monto>${t}</u>`} MXN</strong></div></div>
    <h3>Tu tarjeta</h3><div class="vp-pg-tarjeta"><div class="du-pla-e" aria-hidden="true"><i></i><i></i><i></i></div><div id="vpPgEl"></div></div><p class="du-cbr-e" id="vpPgError" role="alert" hidden></p>
    <p class="du-cbr-m">Se cobrarán <u data-vp-pg-monto>${t}</u> MXN cada mes${gr ? `, desde el ${f},` : ''} hasta que canceles en Facturación.</p>
    <div class="du-pla-z"><button type="button" class="du-cbr-b" id="vpPgBtn" onclick="VPPremium.pagoPagar()" disabled><span class="vp-pg-btn-txt">${gr ? 'Empezar gratis' : `Pagar ${t} MXN`}</span></button></div></section>`;
};
/* Pagando: el botón enseña las bolitas en blanco (lo llama botonPago de vendo-premium.js) */
function duPagoCarga(b, si){
  let o = b.querySelector('.du-cbr-o'); b.classList.toggle('carga', si); if(si && !o){ o = document.createElement('i'); o.className = 'du-cbr-o'; b.appendChild(o); duBolas(o); } else if(!si && o) o.remove();
}
EXTRA_VIEWS.facturacion = () => {
  if(!isOwner()) return duCuentaHTML();
  const P = window.VPPremium, s = (window.Cloud || Cloud).sub || {}, hasta = s.vp_play_pagado_hasta || s.paid_until; if(!P || !P.activo()) return duPlanHTML();      /* sin pagar: directo Premium y Contratar */
  duFactLee(); const e = du.fact, dia = x => new Date(x * 1000).toLocaleDateString('es-MX', { day:'numeric', month:'long', year:'numeric' });
  const fila = (a, b) => `<div class="du-pe-p"><div><i>${a}</i><span>${escapeHtml(b)}</span></div></div>`;
  return `<section class="du-cta du-ng du-fa"><h3>Tu plan</h3><div class="du-ng-c du-pe-t"><div class="du-fa-p"><b>Premium</b><em class="du-sus-e">Activo</em></div>
      ${fila('Precio', P.precioTxt() + ' al mes') + (e && e.hay ? fila(e.cancela ? 'Termina el' : e.prueba ? 'Primer cobro' : 'Próximo cobro', dia(e.hasta)) : hasta ? fila('Activo hasta', dia(new Date(hasta) / 1000)) : '') + fila('Se paga con', duConPlay() ? 'Google Play' : 'Tarjeta')}</div>${e && e.hay && e.cancela ? '<p class="du-fa-n">Ya cancelaste. No se te vuelve a cobrar y sigues con Premium hasta esa fecha.</p>' : ''}</section>`;
};
/* Cancelar Premium (30 dic, lo pidió el usuario): los 3 puntitos de Facturación. Con tarjeta se cancela aquí (vp-suscripcion: estado / cancelar / reanudar) y dura hasta el fin de lo pagado o de la semana gratis;
   lo comprado en Google Play solo lo puede cancelar Google: se abre su página de la suscripción */
const duConPlay = () => { const s = (window.Cloud || Cloud).sub || {}; return !!s.vp_play_pagado_hasta && new Date(s.vp_play_pagado_hasta) > new Date(); };
function duFactLee(){
  const c = window.Cloud || Cloud, uid = c.uid; if(duConPlay() || !uid || duFactLee.va || du.factDe === uid && Date.now() - duFactLee.t < 30000) return; duFactLee.va = true;
  VPPremium.suscripcion('estado').then(d => { du.fact = d && !d.error ? d : null; du.factDe = uid; duFactLee.t = Date.now(); }).catch(() => { du.fact = null; du.factDe = uid; duFactLee.t = Date.now(); }).finally(() => { duFactLee.va = false; if(currentView === 'facturacion') render(); });
}
function duFactMas(ev){
  if(duConPlay()) return duMenu(ev, [{ n:'Ver suscripción en Google Play', ir:() => { const u = 'https://play.google.com/store/account/subscriptions?sku=vendoplus_app_membresia&package=com.vendoplusoficial.vendoplus'; if(window.VA && VA.openExternal) VA.openExternal(u); else window.open(u, '_blank', 'noopener'); } }]);
  const e = du.fact; if(!e || !e.hay) return; const dia = new Date(e.hasta * 1000).toLocaleDateString('es-MX', { day:'numeric', month:'long' });
  duMenu(ev, [e.cancela ? { n:'Seguir con Premium', ir:() => duFactHaz('reanudar') } : { n:'Cancelar Premium', rojo:true, ir:() => duAlerta('¿Cancelar Premium?', `Sigues con Premium hasta el ${dia} y ya no se te cobra. Después, tus clientes dejan de ver tu menú.`, 'Cancelar Premium', () => duFactHaz('cancelar'), 'Ahora no') }]);
}
async function duFactHaz(que){
  if(duFactHaz.va) return; duFactHaz.va = true; let d = null; const uid = (window.Cloud || Cloud).uid; try{ d = await VPPremium.suscripcion(que); }catch(e){} duFactHaz.va = false;
  if(!d || d.error || !d.hay || d.cancela !== (que === 'cancelar')){ duFactLee.t = 0; if(currentView === 'facturacion') render(); return toast(que === 'cancelar' ? 'No se pudo cancelar' : 'No se pudo reactivar', { subtitle:'Revisa tu internet e inténtalo de nuevo' }); }
  du.fact = d; du.factDe = uid; duFactLee.t = Date.now(); if(currentView === 'facturacion') render(); toast(que === 'cancelar' ? 'Premium cancelado' : 'Sigues con Premium');
}

/* Dominios (29 dic, lo pidió el usuario): SOLO el nombre y su lapicito; el lapicito entra a "Editar dominio" (vista dominio): cambiar el link. Se puso comprar un dominio propio y lo quitó */
function duDomiToca(i){
  const v = duDomLimpia(i.value), b = document.querySelector('.du-domi-b'), si = v.replace(/-+$/, '') !== (mdCfg().id || '') && v.length > 0; if(i.value !== v) i.value = v;
  if(b.hidden === si){ b.hidden = !si; if(si && !duCalma()) b.animate([{ opacity:0, transform:'translateY(-6px)' }, { opacity:1, transform:'none' }], { duration:220, easing:'cubic-bezier(.32,.72,0,1)' }); }
}
function duDomiGuarda(){
  const b = document.querySelector('.du-domi-b'), i = document.querySelector('.du-domi input'); if(!b || b.hidden || !requirePerm('gestionarProductos', 'No tienes permiso para cambiar la Tienda digital')) return; const v = i.value.replace(/-+$/, '');
  const va = () => duDominioGuarda(v, { querySelector:() => b, get isConnected(){ return b.isConnected; }, cierra:() => setTimeout(() => { if(currentView === 'dominio') duEmpuja('du-sale', () => goTo(du.domDe || 'dominios')); }) }), c = mdCfg();
  if(c.active && c.id && v.length >= 4) duAlerta('¿Cambiar tu link?', 'El que ya compartiste va a dejar de funcionar.', 'Cambiar', va); else va();
}
EXTRA_VIEWS.dominios = () => {
  if(!isOwner()) return duCuentaHTML(); const c = mdCfg();
  return `<section class="du-cta du-ng du-fa"><button type="button" class="du-ng-c du-dmn" onclick="du.domDe='';duSub('dominio')" aria-label="Editar dominio"><b class="${c.id ? '' : 'no'}">${escapeHtml(c.id || 'Se crea solo al activar tu tienda')}</b><i>${icon('edit')}</i></button></section>`;
};
EXTRA_VIEWS.dominio = () => {
  if(!isOwner()) return duCuentaHTML(); const c = mdCfg();
  return `<section class="du-cta du-ng du-fa"><h3>Dominio de tu tienda</h3><div class="du-ng-c"><label class="du-cp du-domi"><span>${escapeHtml(mdLink({ id:'' }).replace(/^https?:\/\//, ''))}</span><div><input type="search" name="buscar-link" maxlength="40" autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false" enterkeyhint="done" aria-label="Dominio de tu tienda" placeholder="tu-link" value="${escapeHtml(c.id || '')}" oninput="duDomiToca(this)" onkeydown="if(event.key === 'Enter'){ this.blur(); duDomiGuarda(); }"></div></label><button type="button" class="du-pe-b neg du-domi-b" onclick="duDomiGuarda()" hidden>Guardar</button><p>Es la dirección que le mandas a tus clientes</p></div></section>`;
};
/* Nueva categoría / Editar categoría: se abre encima, con el teclado listo; no se desliza. c = la que se edita; listo(id, nombre, nueva) */
function duCatForm(c, listo){
  const m = duHoja(c ? 'Editar categoría' : 'Nueva categoría', `<div class="du-hj-l"><label class="du-cp"><span>Nombre de la categoría</span><div><input type="text" maxlength="40" autocomplete="off" enterkeyhint="done" value="${c ? escapeHtml(c.name) : ''}"></div></label></div>`, () => {
    const n = i.value.trim(); if(!n) return false;
    const l = DB.getCategories(), ya = l.find(x => x.name.trim().toLowerCase() === n.toLowerCase() && (!c || x.id !== c.id));
    if(ya && c){ toast('Ya tienes una categoría con ese nombre'); return false; }
    if(ya){ listo(ya.id, ya.name, false); return; }
    if(c){ const x = l.find(y => y.id === c.id); if(x) x.name = n; DB.saveCategories(l); listo(c.id, n, false); return; }
    const x = { id:'cat' + Date.now(), name:n, emoji:'', color:'#EFDDB8' }; l.push(x); DB.saveCategories(l); rememberProductCategory(x.id); listo(x.id, n, true);
  }, true); if(!m) return;
  const i = m.querySelector('input'); m.fija = true; m.estado = () => i.value.trim() || (c ? c.name : ''); m.estado0 = m.estado(); i.oninput = () => m.toco();
  i.onkeydown = e => { if(e.key === 'Enter' && !e.isComposing){ e.preventDefault(); if(i.value.trim()) m.querySelector('header .ok').click(); } };
  m.enfoca = () => { const yo = document.activeElement === i; i.focus({ preventScroll:true }); if(!yo) i.setSelectionRange(i.value.length, i.value.length); };
  m.addEventListener('touchend', e => { if(document.activeElement === i || e.target.closest('button, .du-cp') || !e.target.closest('.du-hj-l')) return; e.preventDefault(); m.enfoca(); });
  if(!document.documentElement.classList.contains('du-hondo') || duCalma()) return m.enfoca();
  duPuente(i, m, window.pageYOffset + 110, m.enfoca);
}

/* ===== Cobrar (celular, lo pidió el usuario): SOLO el total y el botón morado que se deja presionado. Nada de método de pago, servicio ni cambio:
   se guarda como efectivo, o con lo que traiga el pedido de la Tienda digital. Al cobrar: palomita en un círculo, confeti y el total; arriba a la derecha Imprimir y Compartir (se probó una impresora 3D y no la quiso) ===== */
const DU_COB_MS = 900;
/* En celular NUNCA se abre el carrito viejo: cobrar es duCobrar y el carrito es la pantalla Crear pedido */
{ const antes = openCartSheet; window.openCartSheet = openCartSheet = function(paso){ if(vpCasa() !== 'inicio') return antes.apply(this, arguments); if(paso === 'checkout' && cart.length) return duCobrar(); if(currentView === 'sale') render(); }; }
{ const antes = showTicket; window.showTicket = showTicket = function(v, o){ if(!(o && o.fromCheckout) || vpCasa() !== 'inicio') return antes.apply(this, arguments); duCobrado(v); }; }
function duCobrar(){
  if(document.querySelector('.du-co')) return; if(!checkout.menuOrderId && checkout.paymentMethod === 'efectivo') checkout.simple = true; if(document.querySelector('#modal-layer .modal-sheet')) closeModal();
  const m = duHoja('Cobrar', `<div class="du-hj-l du-co-c"><div class="du-co-t"><span>Total</span><b>${formatMoney(computeTotals().toPay)}</b></div><p>Mantén presionado para cobrar</p><button type="button" class="du-co-b"><i></i><span>Cobrar</span></button></div>`, () => {}, true); if(!m) return; m.classList.add('du-co'); m.fija = true;
  const b = m.querySelector('.du-co-b'), f = b.querySelector('i'), p = m.querySelector('.du-co-c p'); let a = null, hecho = false;
  const cobra = () => {
    if(hecho) return; hecho = true; const n = DB.getSales().length; confirmarCobro();
    if(DB.getSales().length === n){ hecho = false; suelta(); if(document.querySelector('#modal-layer .modal-sheet')) m.cierra(); }      /* no se pudo: ya salió el aviso */
  };
  const suelta = () => { if(!a || hecho) return; const k = a.effect.getComputedTiming().progress || 0; a.onfinish = null; a.cancel(); a = null; f.animate([{ transform:`scaleX(${k})` }, { transform:'scaleX(0)' }], { duration:180, easing:'ease-out' }); };
  b.addEventListener('pointerdown', e => { if(a || hecho || e.button > 0) return; try{ b.setPointerCapture(e.pointerId); }catch(_){} a = f.animate([{ transform:'scaleX(0)' }, { transform:'scaleX(1)' }], { duration:DU_COB_MS, fill:'forwards' }); a.onfinish = cobra; });
  b.addEventListener('pointerup', () => { if(a && !hecho && !duCalma()) p.animate([{ transform:'none' }, { transform:'scale(1.07)' }, { transform:'none' }], { duration:260, easing:'ease-out' }); suelta(); }); b.addEventListener('pointercancel', suelta);
  b.addEventListener('contextmenu', e => e.preventDefault()); b.addEventListener('click', e => { if(!e.detail) cobra(); });      /* con teclado o lector de pantalla no se puede dejar presionado */
}
const DU_IMP = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M7 8.500V5.500A2.500 2.500 0 0 1 9.500 3h5A2.500 2.500 0 0 1 17 5.500v3"/><path d="M7 17.500H5.500A2.500 2.500 0 0 1 3 15v-3.500a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3V15a2.500 2.500 0 0 1-2.500 2.500H17"/><rect x="7" y="13.500" width="10" height="7.500" rx="2"/></svg>';
function duCobrado(v){
  const m = document.querySelector('.du-co') || duHoja('Cobrado', '<div class="du-hj-l du-co-c"></div>', () => {}, true); if(!m) return; m.classList.add('du-co'); m.fija = true;
  if(duCel().imprime && printerMain() && printerReady()) setTimeout(() => printTicket(v.id), 900);
  const l = m.querySelector('.du-co-c'), cierra = m.cierra, avisa = stockAlert.slice(), calma = duCalma(), sua = 'cubic-bezier(.23,1,.32,1)'; let ya = false; m.querySelector('h2').textContent = orderNumberLabel(v.number);
  m.cierra = () => { if(ya) return; ya = true; stockAlert = []; if(currentView === 'sale') goTo('menu'); else if(currentView === 'menu') render(); cierra(); };
  const h = document.createElement('div'); h.className = 'du-co-h'; h.innerHTML = `<button type="button" aria-label="Imprimir ticket">${DU_IMP}</button><button type="button" aria-label="Compartir ticket">${icon('share')}</button>`; m.querySelector('header').appendChild(h);
  h.firstChild.onclick = () => duImprimir(v.id); h.lastChild.onclick = () => sendTicketWhatsApp(v.id);
  l.innerHTML = `<div class="du-ok" role="status"><div class="du-ok-c"><i></i><b><svg viewBox="0 0 48 48" fill="none" stroke="#fff" stroke-width="4.600" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path pathLength="1" d="m14.500 25 6.700 6.700L34 18.500"/></svg></b></div><span>Total cobrado</span><strong>${formatMoney(round2(v.total + (v.tip || 0)))}</strong></div><button type="button" class="du-co-l">Listo</button>`;
  l.querySelector('.du-co-l').onclick = () => m.cierra();
  const fin = () => { if(m.isConnected && avisa.length && userPrefs().notifStock !== false) toast(avisa.some(x => x.stock <= 0) ? 'Se acabó un producto' : 'Quedan pocos', { subtitle:avisa.map(x => x.name + (x.stock <= 0 ? ' (se acabó)' : ` (quedan ${x.txt || x.stock})`)).join(', '), duration:3200 }); };
  setTimeout(fin, 1900); if(calma) return;
  const Q = x => l.querySelector(x), c = Q('.du-ok-c');
  h.animate([{ opacity:0, transform:'scale(.9)' }, { opacity:1, transform:'none' }], { duration:280, delay:260, easing:sua, fill:'backwards' });
  c.querySelector('b').animate([{ opacity:0, transform:'scale(.55)' }, { opacity:1, transform:'scale(1.05)', offset:.62 }, { opacity:1, transform:'none' }], { duration:460, easing:'ease-out' });
  c.querySelector('i').animate([{ opacity:.34, transform:'scale(.9)' }, { opacity:0, transform:'scale(1.85)' }], { duration:900, delay:240, easing:sua, fill:'both' });
  c.querySelector('path').animate([{ strokeDashoffset:1 }, { strokeDashoffset:0 }], { duration:340, delay:250, easing:'cubic-bezier(.65,0,.35,1)', fill:'backwards' });
  [Q('span'), Q('strong'), Q('.du-co-l')].forEach((x, i) => x.animate([{ opacity:0, transform:'translateY(12px)' }, { opacity:1, transform:'none' }], { duration:360, delay:300 + i * 60, easing:sua, fill:'backwards' }));
  duConfeti(c);
}
/* CONFETI profesional (lo pidió el usuario: el que SALE DE EN MEDIO, nunca el que cae de arriba): estalla desde el círculo `c` en dos tiempos, se abre, gira y cae.
   Lo usan Cobrado, "Ya eres Premium" y "¡Felicidades!". Una sola vez, solo transform y opacidad (lo mueve el navegador) */
function duConfeti(c){
  if(!c || !c.isConnected || duCalma()) return; const p = c.parentElement, k = document.createElement('div'); k.className = 'du-cfi'; k.setAttribute('aria-hidden', 'true');
  if(getComputedStyle(p).position === 'static') p.style.position = 'relative'; k.style.left = c.offsetLeft + c.offsetWidth / 2 + 'px'; k.style.top = c.offsetTop + c.offsetHeight / 2 + 'px'; if(getComputedStyle(c).position === 'static') c.style.position = 'relative'; c.style.zIndex = 1; p.insertBefore(k, p.firstChild);
  const col = ['#2B90FF', '#7CBBFF', '#1168C9', '#16C15B', '#FFB930', '#FF6F91'], n = document.documentElement.classList.contains('du-lento') ? 34 : 64, R = Math.random, ancho = Math.min(innerWidth, 430);
  for(let i = 0; i < n; i++){
    const x = document.createElement('u'), dos = i % 3 === 0, a = Math.PI * 2 * (i * .618 % 1) + (R() - .5) * .25, d = (dos ? .16 : .24) * ancho + R() * .2 * ancho, dx = Math.cos(a) * d * 1.12, dy = Math.sin(a) * d - (dos ? 46 : 30), cae = 110 + R() * 170, g = (R() < .5 ? -1 : 1) * (220 + R() * 420), v = (R() < .5 ? -1 : 1) * (360 + R() * 540), t = i % 4;
    x.style.cssText = `background:${col[i % col.length]};width:${t === 1 ? 4 : t === 3 ? 6 : 8}px;height:${t === 1 ? 14 : t === 3 ? 6 : 10}px;border-radius:${t === 3 ? 9 : 2}px`; k.appendChild(x);
    x.animate([{ opacity:0, transform:'translate(0,0) scale(.3)', easing:'cubic-bezier(.1,.75,.25,1)' }, { opacity:1, offset:.05, transform:`translate(${dx * .25}px,${dy * .25}px) scale(1)`, easing:'cubic-bezier(.1,.75,.25,1)' }, { opacity:1, offset:.4, transform:`translate(${dx}px,${dy}px) rotate(${g * .5}deg) rotateX(${v * .5}deg)`, easing:'cubic-bezier(.45,0,.85,.6)' }, { opacity:1, offset:.8, transform:`translate(${dx * 1.09}px,${dy + cae * .62}px) rotate(${g * .85}deg) rotateX(${v * .85}deg)` }, { opacity:0, transform:`translate(${dx * 1.13}px,${dy + cae}px) rotate(${g}deg) rotateX(${v}deg)` }], { duration:1900 + R() * 700, delay:dos ? 330 : 190, fill:'both' });
  }
  setTimeout(() => k.remove(), 3200);
}
/* Tienda activada: solo la palomita, el confeti y el aviso; a los 2 segundos se quita sola y queda Tienda digital (lo pidió el usuario: sin botones ni link) */
{ const antes = mdOpenDone; mdOpenDone = window.mdOpenDone = function(){ if(vpCasa() !== 'inicio') return antes.apply(this, arguments); goTo('activa'); window.scrollTo(0, 0); duCbCelebra(); duConfeti(document.querySelector('#view .du-cbr-i')); }; }
VP_TOPNAMES.activa = 'Tienda digital';
function duActVa(){
  if(duActVa.t) return; duActVa.t = setTimeout(() => {
    duActVa.t = 0; if(currentView !== 'activa') return; if(document.hidden) return duActVa();
    const f = document.querySelector('#view .du-cbr-f'), fin = () => { if(currentView === 'activa'){ goTo('menu'); window.scrollTo(0, 0); } }; if(!f || duCalma()) return fin();
    f.animate([{ opacity:1, transform:'none' }, { opacity:0, transform:'translateY(-14px)' }], { duration:240, easing:'ease-out', fill:'forwards' }); setTimeout(fin, 230);
  }, 2300);
}
EXTRA_VIEWS.activa = () => {
  duActVa(); return `<section class="du-cta du-cbr du-act" data-morph-keep="activa"><div class="du-cbr-f"><div class="du-cbr-i"><svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m14.500 25 6.700 6.700L34 18.500"/></svg></div><h2>Tu tienda ya está activa</h2><p>Ya puedes compartir tu menú y recibir pedidos.</p></div></section>`;
};
/* ---------- Lo que en celular todavía abría una pantalla vieja (1 ene): ahora va en sus hojas. PC sigue con las suyas ---------- */
/* Existencias, desde el estado de un producto: solo cuántos hay */
{ const antes = openStockForm; window.openStockForm = openStockForm = function(id){
  const p = DB.getProducts().find(x => x.id === id); if(vpCasa() !== 'inicio' || !p) return antes.apply(this, arguments);
  if(!requirePerm('gestionarProductos', 'No tienes permiso para administrar productos')) return;
  const u = stockUnitShort(p); duHojaDato({ titulo:'Existencias', label:'Disponibles' + (u ? ' (' + u + ')' : ''), valor:String(stockInfo(p).stock), atr:'inputmode="decimal" maxlength="9" autocomplete="off"', nota:escapeHtml(p.name), guarda(i){
    const n = r3(parseFloat(i.value.replace(',', '.'))); if(!(n >= 0)){ toast('Escribe cuántos hay'); return false; }
    const l = DB.getProducts(), q = l.find(x => x.id === id); if(!q) return; q.stock = n; invContext({ type:'ajuste', note:'' }); DB.saveProducts(l); invContext(null); render();
  } });
}; }
/* Un abono del Historial (los que se registraron en la computadora) */
{ const antes = openPaymentDetail; window.openPaymentDetail = openPaymentDetail = function(id){
  const p = DB.getPayments().find(x => x.id === id); if(vpCasa() !== 'inicio' || !p) return antes.apply(this, arguments);
  const op = [['Imprimir', 'Comprobante del abono', () => printLinesDoc(paymentReceiptRows(p), 'Abono')], ['Enviar por WhatsApp', escapeHtml(p.customerName || ''), () => sendPaymentWhatsApp(id)], !p.cancelled && isOwner() && ['Cancelar abono', 'El dinero vuelve a quedar como deuda', () => cancelPayment(id)]].filter(Boolean);
  const h = duHoja('Abono de ' + formatMoney(p.amount), op.map(x => duHojaOp(x[0], x[1])).join('')); if(h) h.querySelectorAll('.du-hj-o').forEach((b, i) => { b.onclick = () => { h.cierra(); op[i][2](); }; });
}; }
/* Pedidos que se dejaron en espera */
{ const antes = openParkedList; window.openParkedList = openParkedList = function(){
  if(vpCasa() !== 'inicio') return antes.apply(this, arguments); const l = DB.getParked().slice().reverse(); if(!l.length) return;
  const h = duHoja('Pedidos en espera', l.map(p => duHojaOp(escapeHtml(p.name), `${p.units} ${p.units === 1 ? 'artículo' : 'artículos'} · ${formatMoney(p.total)} · ${mdiAgo(p.at)}`)).join(''));
  if(h) h.querySelectorAll('.du-hj-o').forEach((b, i) => { b.onclick = e => duMenu(e, [{ n:'Retomar', ic:DU_PIC.si, ir:() => { h.cierra(); resumeParked(l[i].id); } }, { n:'Eliminar', ic:icon('trash'), rojo:true, ir:() => { h.cierra(); deleteParked(l[i].id); } }], 'du-cgm'); });
}; }
/* Imprimir sin impresora conectada, o su configuración: abre Impresora (Cuenta) y "<" regresa a donde se estaba */
function duImpAbre(){ if(currentView === 'impresora') return; du.impDe = currentView; duEmpuja('du-entra', () => goTo('impresora')); }
{ const a = openQuickPrinter, b = openPrintSettings; window.openQuickPrinter = openQuickPrinter = function(){ return vpCasa() === 'inicio' ? duImpAbre() : a.apply(this, arguments); }; window.openPrintSettings = openPrintSettings = function(){ return vpCasa() === 'inicio' ? duImpAbre() : b.apply(this, arguments); }; }
/* Olvidé mi contraseña: una sola hoja para los 4 pasos (de quién, mandar el código, escribirlo y la nueva). Los id son los que usan nipSendCode, nipCheckCode y nipSaveNewPin */
let duOlv = null;
{ const antes = renderNipRecovery, cierra = closeNipRecovery;
  window.renderNipRecovery = renderNipRecovery = function(){
    if(vpCasa() !== 'inicio') return antes.apply(this, arguments);
    const u = userById(nipRecover.userId), c = ownerRecoveryEmail(), mail = `<b>${escapeHtml(maskEmail(c || ''))}</b>`, nom = `<b>${escapeHtml(u ? u.name : '')}</b>`, boton = (t, f, id) => `<button type="button" class="du-sb-b" id="${id}" onclick="${f}">${t}</button>`;
    const clave = (id, t) => `<label class="du-cp"><span>${t}</span><div><input id="${id}" ${VP_CLAVE_ATR}></div></label>`, l = DB.getUsers();
    const h = nipRecover.step === 1 ? '<p>¿De quién es la contraseña?</p>' + l.map(x => duHojaOp(escapeHtml(x.name), escapeHtml(duCargo(x)))).join('')
      : nipRecover.step === 2 ? !u || !c ? '<p>Esta cuenta todavía no tiene correo para mandar el código.</p>' : `<p>${u.role === 'dueno' ? `Te mandamos un código a ${mail} para confirmar que eres tú.` : `Le llega un código al Dueño, a ${mail}. Pídeselo para cambiar la contraseña de ${nom}.`}</p>${boton('Enviar código', 'nipSendCode()', 'nrSendBtn')}`
      : nipRecover.step === 3 ? `<p>Escribe el código que llegó a ${mail}. Si no lo ves, busca en Spam.</p><label class="du-cp"><span>Código de ${AUTH_CODE_LEN} dígitos</span><div><input id="nrCode" type="tel" inputmode="numeric" autocomplete="one-time-code" maxlength="${AUTH_CODE_LEN}" onkeydown="if(event.key==='Enter'){ event.preventDefault(); nipCheckCode(); }"></div></label>${boton('Verificar', 'nipCheckCode()', 'nrCheckBtn')}<p class="otp-help" id="nrResend">${nipResendHTML()}</p>`
      : `<p>Crea la contraseña nueva de ${nom}. Mínimo 8 letras o números.</p><div class="du-cc">${clave('nrPin1', 'Contraseña nueva')}${clave('nrPin2', 'Repite la contraseña')}</div>${boton('Guardar contraseña', 'nipSaveNewPin()', 'nrOk')}`;
    if(!duOlv || !duOlv.isConnected){
      duOlv = duHoja('Olvidé mi contraseña', '<div class="du-hj-l"><div class="du-hj-m du-cta du-olv"></div></div>', true, true); if(!duOlv) return; const fuera = duOlv.cierra, m = duOlv;
      m.cierra = () => { if(duOlv === m){ duOlv = null; clearInterval(nipResendTimer); nipRecover = { userId:null, code:'', step:1, resendIn:0 }; } fuera(); };
    }
    const caja = duOlv.querySelector('.du-olv'), ya = caja.firstChild; caja.innerHTML = h; if(ya && !duCalma()) caja.animate([{ opacity:0, transform:'translateX(28px)' }, { opacity:1, transform:'none' }], { duration:280, easing:DU_SUAVE });
    if(nipRecover.step === 1) caja.querySelectorAll('.du-hj-o').forEach((b, i) => { b.onclick = () => nipPickUser(l[i].id); });
  };
  window.closeNipRecovery = closeNipRecovery = function(){ if(!duOlv) return cierra.apply(this, arguments); duOlv.cierra(); };
  const guarda = nipSaveNewPin; window.nipSaveNewPin = nipSaveNewPin = async function(){ const m = duOlv; duOlv = null; const r = await guarda.apply(this, arguments); if(!m) return r; if(nipRecover.step === 4) duOlv = m; else m.cierra(); return r; };
}
function duImprimir(id){
  if(typeof printerReady === 'function' && printerReady()) return printTicket(id);
  const h = duHoja('Imprimir ticket', duHojaOp('Desde este celular', 'Elige una impresora que ya reconozca tu celular, o guárdalo en PDF') + duHojaOp('Impresora de tickets', 'Conecta una por Bluetooth o Wi-Fi'), false, true), o = h.querySelectorAll('.du-hj-o');
  o[0].onclick = () => { h.cierra(); printTicketBrowser(id); }; o[1].onclick = () => { h.cierra(); duImpAbre(); };
}

/* =====================================================================
   ESTADÍSTICAS en celular (28 dic, capturas de Shopify): un solo botón de fecha BLANCO ("Hoy") y tarjetas; TODAS las gráficas son CURVAS (nada de barras ni donas).
   Morado = lo elegido, morado claro punteado = el periodo de antes. Todo sale de las ventas de la cuenta (mesa_sales), que se juntan entre celulares (ver "Ventas entre celulares" en index.html). PC sigue con renderStats.
===================================================================== */
const DU_FE = [['today', 'Hoy'], ['yesterday', 'Ayer'], ['m30', 'Últimos 30 minutos'], ['h12', 'Últimas 12 horas'], ['d7', 'Últimos 7 días'], ['d30', 'Últimos 30 días'], ['d90', 'Últimos 90 días'], ['d365', 'Últimos 365 días'],
  ['week', 'Esta semana'], ['month', 'Este mes'], ['q', 'Este trimestre'], ['year', 'Este año'], ['lastweek', 'Semana pasada'], ['lastmonth', 'Mes pasado'], ['lastq', 'Trimestre pasado'], ['lastyear', 'Año pasado'], ['m12', 'Últimos 12 meses']];
{ const antes = periodRange; window.periodRange = periodRange = function(id, now){
  const n = now || new Date(), y = n.getFullYear(), m = n.getMonth(), q = m - m % 3, dia = k => new Date(y, m, n.getDate() + k), v = /^d(\d+)$/.exec(id);
  if(v) return [dia(1 - v[1]), dia(1)];
  if(id === 'm30') return [new Date(+n - 18e5), new Date(+n + 1)]; if(id === 'h12') return [new Date(+n - 432e5), new Date(+n + 1)];
  if(id === 'q') return [new Date(y, q, 1), new Date(y, q + 3, 1)]; if(id === 'lastq') return [new Date(y, q - 3, 1), new Date(y, q, 1)];
  if(id === 'lastyear') return [new Date(y - 1, 0, 1), new Date(y, 0, 1)]; if(id === 'm12') return [new Date(y, m - 11, 1), new Date(y, m + 1, 1)];
  return antes(id, now);
}; }
/* Fechas fijas: también con hora de inicio y de fin */
{ const antes = reportRange; window.reportRange = reportRange = function(){
  const r = antes(), s = reportState; if(vpCasa() !== 'inicio' || s.period !== 'custom' || !s.h1) return r;
  const [a, b] = s.h1.split(':'), [c, d] = s.h2.split(':'), f = new Date(+r[1] - 1); r[0].setHours(+a, +b, 0, 0); f.setHours(+c, +d + 1, 0, 0); return [r[0], f];
}; }
function duEsAntes(r, id){
  const mes = { month:1, lastmonth:1, q:3, lastq:3, year:12, lastyear:12, m12:12 }[id], l = r[1] - r[0], d = Math.round(l / 864e5);
  return r.map(x => { const n = new Date(x); if(mes) n.setMonth(n.getMonth() - mes); else if(d >= 1 && Math.abs(l - d * 864e5) < 72e5) n.setDate(n.getDate() - d); else n.setTime(+n - l); return n; });
}
/* Cada cuánto va un punto de la curva: 5 minutos, 1 hora, 1 día o 1 mes, según lo largo del periodo */
function duEsCortes(r){
  const h = (r[1] - r[0]) / 36e5, t = h <= 1 ? 'min' : h <= 49 ? 'hora' : h <= 2420 ? 'dia' : 'mes', l = []; let x = new Date(r[0]);
  while(x < r[1] && l.length < 600){ l.push(x); x = t === 'min' ? new Date(+x + 3e5) : t === 'hora' ? new Date(+x + 36e5) : t === 'dia' ? new Date(x.getFullYear(), x.getMonth(), x.getDate() + 1) : new Date(x.getFullYear(), x.getMonth() + 1, 1); }
  return { t, l };
}
function duEsCubos(ventas, l){
  const c = l.map(() => []); ventas.forEach(s => { const d = +new Date(s.date); let a = 0, b = l.length - 1; if(!l.length || d < +l[0]) return; while(a < b){ const m = (a + b + 1) >> 1; if(+l[m] <= d) a = m; else b = m - 1; } c[a].push(s); }); return c;
}
const duEsHora = d => d.toLocaleTimeString('es-MX', { hour:'numeric', minute:'2-digit', hour12:true }).replace(/[\s.\u00a0\u202f]+/g, ' ').replace('a m', 'am').replace('p m', 'pm').trim(), duEsDia = (d, y) => d.toLocaleDateString('es-MX', Object.assign({ day:'numeric', month:'short' }, y ? { year:'numeric' } : 0)).replace(/ de /g, ' ').replace(/\./g, '');
function duEsNom(r){ const f = new Date(+r[1] - 1); if(r[1] - r[0] < 828e5) return isSameDay(r[0], f) ? `${duEsDia(r[0])}, ${duEsHora(r[0])} a ${duEsHora(f)}` : `${duEsDia(r[0])} ${duEsHora(r[0])} a ${duEsDia(f)} ${duEsHora(f)}`; return isSameDay(r[0], f) ? duEsDia(f, 1) : `${duEsDia(r[0], r[0].getFullYear() !== f.getFullYear())} al ${duEsDia(f, 1)}`; }
const duEsEt = (d, t) => t === 'mes' ? d.toLocaleDateString('es-MX', { month:'short' }).replace('.', '') : t === 'dia' ? duEsDia(d) : t === 'min' ? duEsHora(d) : d.getMinutes() ? duEsHora(d) : (d.getHours() % 12 || 12) + (d.getHours() < 12 ? ' am' : ' pm');
/* Curva suave que pasa por todos los puntos y NUNCA se pasa de ellos (monótona): así no baja de cero ni inventa ventas */
function duEsCurva(p){
  const n = p.length; if(!n) return ''; const f = v => +v.toFixed(2); let s = `M${f(p[0][0])} ${f(p[0][1])}`; if(n < 2) return s;
  const h = [], d = [], m = []; for(let i = 0; i < n - 1; i++){ h[i] = p[i + 1][0] - p[i][0]; d[i] = (p[i + 1][1] - p[i][1]) / h[i]; }
  m[0] = d[0]; m[n - 1] = d[n - 2]; for(let i = 1; i < n - 1; i++) m[i] = d[i - 1] * d[i] <= 0 ? 0 : 3 * (h[i - 1] + h[i]) / ((2 * h[i] + h[i - 1]) / d[i - 1] + (h[i] + 2 * h[i - 1]) / d[i]);
  for(let i = 0; i < n - 1; i++) s += `C${f(p[i][0] + h[i] / 3)} ${f(p[i][1] + m[i] * h[i] / 3)} ${f(p[i + 1][0] - h[i] / 3)} ${f(p[i + 1][1] - m[i + 1] * h[i] / 3)} ${f(p[i + 1][0])} ${f(p[i + 1][1])}`; return s;
}
/* va: hasta qué punto ya pasó (lo que falta del día no se dibuja) */
function duEsMini(v, a, va){
  const n = v.length, W = 120, H = 38, top = Math.max(1e-9, ...v, ...(a || [])), min = Math.min(0, ...v, ...(a || [])), X = i => 4 + (n > 1 ? i / (n - 1) : 0) * (W - 8), Y = x => H - 5 - (x - min) / (top - min) * (H - 11), P = l => l.map((x, i) => [X(i), Y(x)]), c = P(v.slice(0, va + 1)), u = c[c.length - 1];
  return `<svg class="du-es-m" viewBox="0 0 ${W} ${H}" aria-hidden="true">${a ? `<path class="a" d="${duEsCurva(P(a))}"/>` : ''}<path class="v" d="${duEsCurva(c)}"/>${u ? `<circle cx="${u[0].toFixed(1)}" cy="${u[1].toFixed(1)}" r="3"/>` : ''}</svg>`;
}
const duEs = { g:{} };
function duEsGrande(k, v, a, va, et, fmt, eje, entero, nv, na){
  const n = v.length, W = 330, H = 196, x0 = 46, x1 = 322, y0 = 12, y1 = 164, mx = Math.max(...v, ...(a || [0]), 0), mn = Math.min(0, ...v, ...(a || [0]));
  let top = 10; if(mx > 0){ const e = Math.pow(10, Math.floor(Math.log10(mx))), f = mx / e; top = (f <= 1 ? 1 : f <= 2 ? 2 : f <= 4 ? 4 : f <= 6 ? 6 : f <= 8 ? 8 : 10) * e; } if(entero) top = Math.max(2, mx > 0 ? top : 10, Math.ceil(top / 2) * 2);
  const min = mn < 0 ? -top : 0, X = i => x0 + (n > 1 ? i / (n - 1) : 0) * (x1 - x0), Y = q => y1 - (q - min) / (top - min) * (y1 - y0), P = l => l.map((q, i) => [X(i), Y(q)]), c = P(v.slice(0, va + 1)), d = duEsCurva(c), u = c[c.length - 1];
  const m = Math.min(n, 5), ex = [...new Set([...Array(m)].map((_, i) => m > 1 ? Math.round(i * (n - 1) / (m - 1)) : 0))];
  duEs.g[k] = { v, a, va, et, fmt, nv, na, X, Y, W };
  return `<div class="du-es-g" data-g="${k}" onpointerdown="duEsToca(event,this)" onpointermove="duEsToca(event,this)"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Curva de ${nv || 'ventas por hora'}">
    ${[top, (top + min) / 2, min].map(q => `<line x1="${x0}" x2="${x1}" y1="${Y(q)}" y2="${Y(q)}"/><text x="${x0 - 9}" y="${Y(q) + 3.6}" text-anchor="end">${eje(q)}</text>`).join('')}
    ${ex.map((i, j) => `<text x="${X(i).toFixed(1)}" y="${H - 9}" text-anchor="${j === 0 && ex.length > 1 ? 'start' : j === ex.length - 1 && j ? 'end' : 'middle'}">${et[i]}</text>`).join('')}
    ${a ? `<path class="a" d="${duEsCurva(P(a))}"/>` : ''}${c.length > 1 ? `<path class="s" d="${d}L${u[0].toFixed(2)} ${Y(0)}L${x0} ${Y(0)}Z"/>` : ''}<path class="v" d="${d}"/>${u ? `<circle cx="${u[0].toFixed(1)}" cy="${u[1].toFixed(1)}" r="4"/>` : ''}
    <g class="t" hidden><line y1="${y0}" y2="${y1}"/><circle r="5"/></g></svg><p hidden></p></div>${a ? `<div class="du-es-l"><span><i></i>${nv}</span><span><i class="a"></i>${na}</span></div>` : ''}`;
}
/* Tocar o deslizar el dedo sobre la curva enseña cuánto fue en ese punto */
function duEsToca(e, c){
  const g = duEs.g[c.dataset.g], r = c.firstElementChild.getBoundingClientRect(); if(!g || !r.width || e.type === 'pointermove' && e.pointerType === 'mouse' && !e.buttons) return;
  const n = g.v.length, x = (e.clientX - r.left) / r.width * g.W, i = Math.max(0, Math.min(n - 1, Math.round((x - g.X(0)) / Math.max(1, g.X(n - 1) - g.X(0)) * (n - 1)))), hay = i <= g.va, t = c.querySelector('.t'), p = c.querySelector('p');
  t.removeAttribute('hidden'); const l = t.querySelector('line'), o = t.querySelector('circle'); l.setAttribute('x1', g.X(i)); l.setAttribute('x2', g.X(i)); o.style.display = hay ? '' : 'none'; if(hay){ o.setAttribute('cx', g.X(i)); o.setAttribute('cy', g.Y(g.v[i])); }
  p.hidden = false; p.innerHTML = `<small>${g.et[i]}</small>${hay ? `<b>${g.fmt(g.v[i])}</b>` : ''}${g.a && g.a[i] != null ? `<em>Antes ${g.fmt(g.a[i])}</em>` : ''}`; p.style.left = Math.max(0, Math.min(c.clientWidth - p.offsetWidth, g.X(i) / g.W * c.clientWidth - p.offsetWidth / 2)) + 'px';
}
function duEsHTML(){
  const id = reportState.period, r = reportRange(), ra = duEsAntes(r, id), ya = Math.min(+r[1], Date.now()), ca = duEsCortes(r), cb = duEsCortes(ra), n = ca.l.length, va = Math.max(0, ca.l.filter(x => +x <= ya).length - 1);
  const todas = visibleSales().filter(s => !s.cancelled), en = (a, b) => todas.filter(s => { const d = +new Date(s.date); return d >= a && d < b; }), V = en(+r[0], +r[1]), A = en(+ra[0], +ra[1]);
  const B = duEsCubos(V, ca.l), C = duEsCubos(A, cb.l), pads = f => { const x = C.map(f); while(x.length < n) x.push(0); return x.slice(0, n); };
  const ped = l => l.filter(s => !saleIsReturn(s)), suma = (l, f) => l.reduce((x, s) => x + (Number(f(s)) || 0), 0), bruto = l => suma(ped(l), s => s.listTotal != null ? s.listTotal : s.total + (s.discount || 0) - (saleTaxInfo(s).mode === 'agregar' ? s.iva || 0 : 0)), neto = l => suma(l, s => s.total), cuantos = l => ped(l).length, gana = l => computeProfit(l).profit;
  const $ = v => formatMoney(round2(v)), num = v => String(Math.round(v)), K = v => { const a = Math.abs(v); return (v < 0 ? '−' : '') + '$' + (a >= 1e6 ? +(a / 1e6).toFixed(1) + 'M' : a >= 1e4 ? +(a / 1e3).toFixed(1) + 'k' : a >= 10 || !a || a % 1 === 0 ? Math.round(a).toLocaleString('es-MX') : a.toFixed(1)); };
  const chica = (t, f, fmt, nota) => `<article class="du-es-c"><h3>${t}</h3><div><p><b>${fmt(f(V))}</b></p>${duEsMini(B.map(f), pads(f), va)}</div>${nota ? `<small>${nota}</small>` : ''}</article>`;
  const et = ca.l.map(x => duEsEt(x, ca.t)), nv = duEsNom(r), na = duEsNom(ra), grande = (k, t, f, fmt, eje, ent) => `<article class="du-es-c"><h3>${t}</h3><p><b>${fmt(f(V))}</b></p>${duEsGrande(k, B.map(f), pads(f), va, et, fmt, eje, ent, nv, na)}</article>`;
  const ver = can('verGanancias'), falta = ver && V.length && computeProfit(V).missing > 0, O = ped(V), dev = V.filter(saleIsReturn);
  const desc = suma(O, s => s.discount), ivaA = suma(O.filter(s => saleTaxInfo(s).mode === 'agregar'), s => s.iva), ivaI = suma(O.filter(s => saleTaxInfo(s).mode === 'incluido'), s => s.iva), prop = suma(O, s => s.tip), menos = v => (v > .004 ? '−' : '') + $(v);
  const ren = [['Ventas brutas', $(bruto(V))], ['Descuentos', menos(desc)], ['Devoluciones', menos(Math.abs(neto(dev)))]].concat(ivaA > .004 ? [['IVA', $(ivaA)]] : [], [['Ventas totales', $(neto(V)), 1]], ivaI > .004 ? [['IVA incluido', $(ivaI)]] : [], prop > .004 ? [['Propinas', $(prop)]] : []);
  /* Renglones con su propia curvita: lo más vendido */
  const lista = (t, junta, max) => {
    const m = {}; B.forEach((l, i) => l.forEach(s => junta(s, (k, nom, monto, c, pid) => { const x = m[k] = m[k] || { nom, tot:0, c:0, v:new Array(n).fill(0) }; x.p = [pid, s.suc]; x.tot += monto; x.c += c || 0; x.v[i] += monto; })));
    const l = Object.values(m).filter(x => x.tot > .004).sort((a, b) => b.tot - a.tot).slice(0, max);
    const foto = ([pid, suc]) => { const p = pid && duSucEn(suc, () => findProduct(pid)), u = p && p.image && vpThumb(p.image); return `<i class="du-pr-foto">${u ? `<img src="${u}" alt="" ${vpImgA(u)}>` : DU_SINF}</i>`; };      /* la foto sale del menú de la sucursal donde se vendió */
    return `<article class="du-es-c"><h3>${t}</h3>${l.length ? `<ul class="du-es-r">${l.map(x => `<li>${foto(x.p)}<span><b>${vpNom(x.nom)}</b>${x.c ? `<small>${x.c}</small>` : ''}</span>${duEsMini(x.v, null, va)}<strong>${$(x.tot)}</strong></li>`).join('')}</ul>` : '<p class="du-es-n">Aquí lo verás en cuanto tengas ventas en estas fechas.</p>'}</article>`;
  };
  const horas = new Array(24).fill(0); O.forEach(s => { horas[new Date(s.date).getHours()] += Number(s.total) || 0; }); const pico = horas.indexOf(Math.max(...horas)), hh = i => (i % 12 || 12) + (i < 12 ? ' am' : ' pm'), nom = id === 'custom' ? nv : (DU_FE.find(x => x[0] === id) || [0, 'Hoy'])[1];
  return `<section class="du-es"><button type="button" class="du-es-f" onclick="duEsFechas()" aria-haspopup="dialog">${icon('calendar')}<span>${escapeHtml(nom)}</span>${DU_PF_IC.fl}</button>
    ${grande('v', 'Ventas totales', neto, $, K)}
    ${grande('p', 'Pedidos en estas fechas', cuantos, num, num, true)}
    <article class="du-es-c"><h3>Desglose de ventas</h3><dl>${ren.map(x => `<div${x[2] ? ' class="t"' : ''}><dt>${x[0]}</dt><dd>${x[1]}</dd></div>`).join('')}</dl></article>
    ${chica('Ventas brutas', bruto, $)}${chica('Pedidos', cuantos, num)}${ver ? chica('Ganancia', gana, $, falta ? 'Hay productos vendidos sin costo; pónselo para que salga completa.' : '') : ''}
    ${ca.t === 'dia' || ca.t === 'mes' ? `<article class="du-es-c"><h3>A qué hora vendes más</h3><p><b>${O.length ? hh(pico) : '—'}</b></p>${duEsGrande('h', horas, null, 23, horas.map((_, i) => hh(i)), $, K)}</article>` : ''}
    ${lista('Lo más vendido', (s, pon) => (s.items || []).forEach(i => { if(!i.envio) pon((i.productId || i.name) + '|' + (i.sizeLabel || ''), i.name + (i.sizeLabel ? ` (${i.sizeLabel})` : ''), i.price * i.qty, Number(i.qty), i.productId); }), 6)}</section>`.replace(/<small>(\d+(?:\.\d+)?)<\/small>/g, (_, c) => `<small>${+(+c).toFixed(2)} vendido${+c === 1 ? '' : 's'}</small>`);
}
{ const antes = renderStats; window.renderStats = renderStats = function(){ return vpCasa() === 'inicio' ? duEsHTML() : antes.apply(this, arguments); }; }
function duEsPon(p){ reportState = Object.assign({ period:'today', from:'', to:'', h1:'', h2:'' }, p); render(); window.scrollTo(0, 0); const s = document.querySelector('.du-es'); if(s && !duCalma()) [...s.children].forEach((x, i) => { if(i) x.animate([{ opacity:0 }, { opacity:1 }], { duration:260, easing:'ease-out' }); }); }
/* Rango de fechas: hoja blanca con la lista; Fechas fijas y Período móvil abren su calendario encima */
function duEsFechas(){
  const f = (k, t, s) => `<button type="button" class="du-hj-o" data-k="${k}">${icon('calendar')}<span><b>${t}</b><small>${s}</small></span>${DU_PF_IC.fl}</button>`;
  const m = duHoja('Rango de fechas', `<div class="du-hj-l"><div class="du-hj-m">${f('rango', 'Fechas fijas', 'Del día que quieras al día que quieras')}${f('dia', 'Período móvil', 'Elige a qué día quieres ir')}${DU_FE.map(x => duHojaOp(x[1], '', reportState.period === x[0])).join('')}</div></div>`, () => {}); if(!m) return; m.classList.add('du-esf');
  m.querySelectorAll('.du-hj-o').forEach((b, i) => { b.onclick = () => b.dataset.k ? duEsCal(b.dataset.k, p => { m.cierra(); duEsPon(p); }) : (m.cierra(), duEsPon({ period:DU_FE[i - 2][0] })); });
}
/* o = { titulo, a, b, desde } → fechas de un descuento: hacia adelante, sin horas y con el fin opcional (luego({ from, to })) */
function duEsCal(modo, luego, o){
  if(document.querySelector('.du-al')) return;
  const m = document.createElement('div'), foco = document.activeElement, calma = duCalma(), hoy = new Date(), H = dayKey(hoy), rango = modo === 'rango', tit = o ? o.titulo : rango ? 'Fechas fijas' : 'Período móvil', fuera = k => o ? k < o.desde : k > H; m.className = 'du-al du-fc';
  let y = hoy.getFullYear(), me = hoy.getMonth(), a = o ? o.a : '', b = o ? o.b : '', puestas = [a, b].filter(Boolean); if(a){ y = +a.slice(0, 4); me = a.slice(5, 7) - 1; } const [y0, m0] = o ? [+o.desde.slice(0, 4), o.desde.slice(5, 7) - 1] : [0, 0];
  m.innerHTML = `<div role="dialog" aria-modal="true" aria-label="${tit}"><header><h2>${tit}</h2><button type="button" class="x" aria-label="Cerrar">${icon('close')}</button></header>
    ${rango ? `<div class="f"><span data-d="a"></span>${DU_PF_IC.fl}<span data-d="b"></span>${o ? '' : `<label><input type="time" value="00:00" aria-label="Hora de inicio"></label>${DU_PF_IC.fl}<label><input type="time" value="23:59" aria-label="Hora de fin"></label>`}</div>` : ''}
    <nav><button type="button" aria-label="Mes anterior">${DU_PF_IC.fl}</button><b aria-live="polite"></b><button type="button" aria-label="Mes siguiente">${DU_PF_IC.fl}</button></nav><div class="s">${['dom', 'lun', 'mar', 'mié', 'jue', 'vie', 'sáb'].map(d => `<i>${d}</i>`).join('')}</div><div class="d"></div><button type="button" class="ok" disabled>Aplicar</button></div>`;
  if(document.documentElement.classList.contains('du-hondo')) m.style.height = Math.max(document.documentElement.scrollHeight, window.pageYOffset + innerHeight + 240) + 'px';
  document.body.appendChild(m); const c = m.firstElementChild, ok = c.querySelector('.ok'), [ant, sig] = c.querySelectorAll('nav button'), hs = c.querySelectorAll('input'), fecha = k => { const [p, q, r] = k.split('-'); return new Date(+p, q - 1, +r); };
  const pinta = () => {
    const uno = new Date(y, me, 1), fin = new Date(y, me + 1, 0).getDate(); c.querySelector('nav b').textContent = uno.toLocaleDateString('es-MX', { month:'long', year:'numeric' }).replace(/^./, x => x.toUpperCase()); sig.disabled = !o && y === hoy.getFullYear() && me === hoy.getMonth(); ant.disabled = !!o && y === y0 && me === m0;
    let h = '<i></i>'.repeat(uno.getDay()); for(let d = 1; d <= fin; d++){ const k = dayKey(new Date(y, me, d)), e = k === a || k === b; h += `<button type="button" data-k="${k}" class="${e ? 'e ' : ''}${a && b && a !== b && k >= a && k <= b ? 'r ' : ''}${k === a && b && a !== b ? 'i ' : ''}${k === b && a !== b ? 'z ' : ''}${k === H ? 'h' : ''}"${fuera(k) ? ' disabled' : ''} aria-pressed="${e}"><span>${d}</span></button>`; } c.querySelector('.d').innerHTML = h;
    /* Discreto: la fecha elegida crece tantito, los días de en medio se pintan de la primera a la última, y la que se quita se aclara */
    const q = k => c.querySelector(`.d [data-k="${k}"] span`), ahora = [a, b].filter(Boolean), t0 = c.querySelector('.d'); t0.classList.toggle('va', !calma && !!(a && b) && puestas.join() !== ahora.join());
    if(t0.classList.contains('va')){ const l = t0.querySelectorAll('.r'); l.forEach((x, i) => x.style.setProperty('--t', Math.round(i * Math.min(16, 200 / l.length)) + 'ms')); }
    if(!calma){ ahora.filter(k => !puestas.includes(k)).forEach(k => q(k) && q(k).animate([{ transform:'scale(.72)', opacity:.3 }, { transform:'none', opacity:1 }], { duration:200, easing:'cubic-bezier(.23,1,.32,1)' })); puestas.filter(k => !ahora.includes(k)).forEach(k => q(k) && q(k).animate([{ backgroundColor:'#242424', color:'#fff' }, { backgroundColor:'rgba(36,36,36,0)', color:'#0B0B0C' }], { duration:160, easing:'ease-out' })); }
    puestas = ahora;
    if(rango){ const t = (k, n) => `${icon('calendar')}${k ? `<b>${duEsDia(fecha(k), 1)}</b>` : n}`; c.querySelector('[data-d=a]').innerHTML = t(a, 'Inicio'); c.querySelector('[data-d=b]').innerHTML = t(b, o ? o.fin || 'Sin fin' : 'Fin'); }
    ok.disabled = o ? !a : !(rango ? a && hs[0].value && hs[1].value && (b && a < b || hs[0].value < hs[1].value) : a);
  }; pinta();
  c.querySelector('.d').onclick = e => { const q = e.target.closest('button'); if(!q) return; const k = q.dataset.k; if(k === b) b = ''; else if(k === a){ a = b; b = ''; }      /* volver a tocarla la quita */
    else if(!rango) a = k; else if(!a || b) { a = k; b = ''; } else if(k < a){ b = a; a = k; } else b = k; pinta(); };
  ant.onclick = () => { if(--me < 0){ me = 11; y--; } pinta(); }; sig.onclick = () => { if(++me > 11){ me = 0; y++; } pinta(); }; hs.forEach(i => { i.oninput = pinta; });
  const chico = calma ? { opacity:0 } : { opacity:0, transform:'scale(.94)' }, bien = calma ? { opacity:1 } : { opacity:1, transform:'none' };
  m.animate([{ backgroundColor:'rgba(0,0,0,0)' }, { backgroundColor:'rgba(0,0,0,.2)' }], { duration:200 }); c.animate([chico, bien], { duration:240, easing:'cubic-bezier(.32,.72,0,1)' });
  let ya = false; const cierra = p => { if(ya) return; ya = true; document.removeEventListener('keydown', tecla, true); m.style.pointerEvents = 'none'; const fin = () => { if(!m.isConnected) return; m.remove(); if(p) luego(p); else if(foco && foco.isConnected) foco.focus({ preventScroll:true }); };
    m.animate([{ backgroundColor:'rgba(0,0,0,.2)' }, { backgroundColor:'rgba(0,0,0,0)' }], { duration:150, fill:'forwards' }); c.animate([bien, chico], { duration:150, fill:'forwards' }).onfinish = fin; setTimeout(fin, 260); };
  const tecla = e => { if(e.key === 'Escape'){ e.stopPropagation(); cierra(); } }; document.addEventListener('keydown', tecla, true); m.addEventListener('touchmove', e => e.preventDefault(), { passive:false });
  m.addEventListener('click', e => { if(!c.contains(e.target) && e.target.isConnected) cierra(); }); c.querySelector('.x').onclick = () => cierra();
  ok.onclick = () => cierra(o ? { from:a, to:b } : rango ? { period:'custom', from:a, to:b || a, h1:hs[0].value === '00:00' && hs[1].value === '23:59' ? '' : hs[0].value, h2:hs[1].value } : a === H ? { period:'today' } : { period:'custom', from:a, to:a });
}

/* ===== PRESIONAR (lo pidió el usuario: que se sienta aunque no vibre) =====
   TODO lo que se toca se hunde al poner el dedo y al soltar regresa con un rebotito. Va en la propiedad `scale` (no pisa el transform de nadie) y en un solo lugar:
   no pongas `:active` con transform en botones nuevos. Lo que abre una pantalla espera a que se vea el toque y luego entra (DU_LUEGO) */
{
  const CUAL = 'button, a[href], summary, [role="button"], label.du-ck, .acc-row, .sale-row, .prod-row, .mdi-card', NO = '.du-co-b, .cjx-hold, .du-ct-g, .vpk-k, .leaflet-container, [disabled], [aria-disabled="true"], #dmRoot *';
  const QUIETO = '.topbar, #vpCelNav, .du-menu, .du-suc, .du-al, .du-slb, header, .du-co-l';      /* aquí nunca se desliza: responde al instante */
  const LUEGO = '.du-mz button, .du-pr-ac [aria-label="Agregar producto"], #duAcc [aria-label="Crear pedido"], button.du-pr-ir, .du-pr-cero button, .du-cta:not(.du-ng) button, .du-hi-f';
  let p = null, ultimo = null, t = 0;
  const hondo = el => { const r = el.getBoundingClientRect(), l = Math.max(r.width, r.height); return 1 - Math.max(.024, Math.min(.14, 9.500 / Math.max(l, 1))); };
  /* iPhone: con el.animate Safari mueve una copia aparte y deja la original pintada debajo (letras DOBLES al dejar presionado, video del usuario).
     Por eso aquí, y solo aquí, se escribe `scale` cuadro por cuadro: es una pieza chica, menos de medio segundo y sin capa nueva. pasos = [[s, op, hasta ms], …] */
  const vivos = new WeakMap(), suave = k => 1 - (1 - k) * (1 - k);
  /* Inicio se desliza con scroll-snap: escribir `scale` ahí hace que Safari vuelva a acomodar la lista en la sección de ANTES (bajabas, subías y "de la nada" te regresaba abajo).
     Dentro de .du-lista va con el.animate, y lo que lleva letras solo se aclara (para que no salgan dobles) */
  const enLista = (el, pasos, queda) => {
    const T = pasos[pasos.length - 1][2], letras = !!el.textContent.trim(), a = el._an; el._an = el.animate(pasos.map(p => Object.assign({ opacity:p[1], offset:(p[2] || 0) / T, easing:'ease-out' }, letras ? {} : { scale:p[0] })), { duration:T, fill:queda ? 'forwards' : 'none' }); if(a) a.cancel();
  };
  /* Lo que se deja presionado para elegir (productos y categorías) no se achica: se aclara y solo se hunde su foto. Así no hay letras que se muevan ni salgan dobles en iPhone */
  const cual = el => el.matches('.du-pr-ir, .du-pr-pest button, .du-hj-o[data-cat]') ? el.querySelector('.du-pr-foto') : el, escala = el => { const h = cual(el); return h ? Number(getComputedStyle(h).scale) || 1 : 1; };
  /* Android (y todo lo que no es iPhone): sin el problema de las letras dobles, así que lo mueve el navegador y no se traba aunque el celular esté ocupado */
  const aire = (el, pasos, o, queda) => {
    const T = pasos[pasos.length - 1][2], h = cual(el), pon = (x, q) => { const a = x._an; x._an = x.animate(pasos.map((p, i) => Object.assign({ offset:(p[2] || 0) / T, easing:'ease-out' }, q(p))), { duration:T, fill:queda ? 'forwards' : 'none' }); if(a) a.cancel(); };
    if(!queda) el.style.opacity = o; pon(el, p => h === el ? { opacity:p[1], scale:String(p[0]) } : { opacity:p[1] }); if(h && h !== el) pon(h, p => ({ scale:String(p[0]) }));
  };
  const mueve = (el, pasos, o, queda) => {
    if(el.closest('.du-lista')) return enLista(el, pasos, queda); if(!DU_IOS) return aire(el, pasos, o, queda);
    cancelAnimationFrame(vivos.get(el)); let t0 = 0; const [s0, o0] = pasos[0], n = pasos.length;
    const h = cual(el), pon = (s, op) => { if(h) h.style.scale = s; el.style.opacity = op; }; pon(s0, o0);
    const cada = ahora => {
      if(!t0) t0 = ahora - 16; const d = ahora - t0; let i = 1; while(i < n - 1 && d > pasos[i][2]) i++;
      const a = pasos[i - 1], b = pasos[i], de = a[2] || 0, k = suave(Math.min(1, Math.max(0, (d - de) / (b[2] - de)))); pon(a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k);
      if(d < pasos[n - 1][2] && el.isConnected) return vivos.set(el, requestAnimationFrame(cada));
      vivos.delete(el); if(!queda){ if(h) h.style.scale = ''; el.style.opacity = o; }
    };
    vivos.set(el, requestAnimationFrame(cada));
  };
  const hunde = () => {
    clearTimeout(t); t = 0; if(!p || p.a) return; const el = p.el, sigue = vivos.has(el) || !!el._an && el._an.playState === 'running', e = getComputedStyle(el), calma = duCalma(); if(!sigue) el._o = el.style.opacity; p.a = true; p.op = Number(sigue ? el._op : e.opacity) || 1; el._op = p.op;
    mueve(el, [[calma ? 1 : escala(el), Number(e.opacity)], [calma ? 1 : p.s, p.op * .8, 110]], '', true);
  };
  const suelta = toco => {
    clearTimeout(t); t = 0; const x = p; p = null; if(!x) return; if(!x.a){ if(!toco) return; p = x; hunde(); p = null; }
    const e = getComputedStyle(x.el), s = escala(x.el), op = Number(e.opacity), o = x.op, d = 1 - x.s, fin = x.el._o || ''; if(!x.el.isConnected) return; if(toco) ultimo = { el:x.el, t:performance.now() };
    if(duCalma() || !toco) return mueve(x.el, [[s, op], [1, o, 150]], fin);
    mueve(x.el, [[s, op], [x.s, o * .8, 60], [1 + d * .42, o, 215], [1 - d * .12, o, 327], [1, o, 430]], fin);
  };
  document.addEventListener('pointerdown', e => {
    suelta(false); if(e.button > 0 || !e.isPrimary || vpCasa() !== 'inicio' || !e.target.closest || document.body.classList.contains('dm-mode')) return;
    const el = e.target.closest(CUAL); if(!el || el.matches(NO) || e.target.closest('input, textarea, select, .du-ct-g')) return;
    p = { el, s:hondo(cual(el) || el), x:e.clientX, y:e.clientY, a:null }; if(el.closest(QUIETO)) hunde(); else t = setTimeout(hunde, 45);
  }, { passive:true, capture:true });
  document.addEventListener('pointermove', e => { if(p && Math.hypot(e.clientX - p.x, e.clientY - p.y) > 10) suelta(false); }, { passive:true, capture:true });
  document.addEventListener('pointerup', () => suelta(true), { passive:true, capture:true });
  document.addEventListener('pointercancel', () => suelta(false), { passive:true, capture:true });
  document.addEventListener('du-suelta', () => suelta(false));      /* ya se seleccionó dejando presionado: el renglón regresa sin esperar a que levante el dedo */
  let pasa = null;
  document.addEventListener('click', e => {
    const u = ultimo; if(!e.isTrusted || e.defaultPrevented || !u || duSel || duCalma() || performance.now() - u.t > 400 || !u.el.contains(e.target) || !u.el.matches(LUEGO)) return;
    e.preventDefault(); e.stopImmediatePropagation(); if(pasa) return; pasa = setTimeout(() => { pasa = null; if(u.el.isConnected) u.el.click(); }, 130);
  }, true);
}

/* ---------- COBROS CON TARJETA: por pasos (5 a su nombre, 7 si es empresa) con el diseño de la app (28 dic, lo pidió el usuario) ----------
   Los datos van a la función stripe-negocio (action "datos"), que crea la cuenta YA LLENA; a Stripe solo se va a confirmar.
   Lo escrito y el paso se guardan SOLO en este celular (duCbGuarda, lo pidió el usuario el 28 dic) para seguir donde se quedó:
   nunca en mesa_… (se sube a la nube) ni en registros. Se borra al terminar en Stripe, al cerrar sesión y a los 7 días. */
const DU_CB_EST = { AGU:'Aguascalientes', BCN:'Baja California', BCS:'Baja California Sur', CAM:'Campeche', CHP:'Chiapas', CHH:'Chihuahua', CMX:'Ciudad de México', COA:'Coahuila', COL:'Colima', DUR:'Durango', MEX:'Estado de México', GUA:'Guanajuato', GRO:'Guerrero', HID:'Hidalgo', JAL:'Jalisco', MIC:'Michoacán', MOR:'Morelos', NAY:'Nayarit', NLE:'Nuevo León', OAX:'Oaxaca', PUE:'Puebla', QUE:'Querétaro', ROO:'Quintana Roo', SLP:'San Luis Potosí', SIN:'Sinaloa', SON:'Sonora', TAB:'Tabasco', TAM:'Tamaulipas', TLA:'Tlaxcala', VER:'Veracruz', YUC:'Yucatán', ZAC:'Zacatecas' };
const DU_CB_BAN = { '002':'Banamex', '012':'BBVA', '014':'Santander', '021':'HSBC', '030':'BanBajío', '036':'Inbursa', '042':'Mifel', '044':'Scotiabank', '058':'Banregio', '062':'Afirme', '072':'Banorte', '127':'Banco Azteca', '137':'BanCoppel', '638':'Nu', '722':'Mercado Pago' };
const DU_CB_MES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
const DU_CB_PUE = [['dueno', 'Dueño'], ['director', 'Director general'], ['admin', 'Administrador'], ['rep', 'Representante legal']];
const DU_CB_DE = { tipo:'tipo', empresa:'tipo', rfcEmpresa:'tipo', negocio:'negocio', cargo:'negocio', nombre:'datos', apellido:'datos', dia:'datos', rfc:'datos', correo:'datos', tel:'datos', puesto:'datos', calle:'dir', cp:'dir', ciudad:'dir', estado:'dir', e_calle:'empdir', e_cp:'empdir', e_ciudad:'empdir', e_estado:'empdir', parte:'duenos', clabe:'banco' };
const duCbPasos = () => duCb.d.tipo === 'individual' ? ['tipo', 'negocio', 'datos', 'dir', 'banco'] : ['tipo', 'negocio', 'datos', 'dir', 'empdir', 'duenos', 'banco'];
/* Como sale en el estado de cuenta de quien paga: Stripe pide de 5 a 22 letras, sin acentos */
const duCbCargo = n => { const c = String(n || '').normalize('NFD').replace(/[^A-Za-z0-9 .&-]/g, '').toUpperCase().trim(); return (c && c.length < 5 ? 'MENU ' + c : c).slice(0, 22).trim(); };
let duCb = null;
const DU_CB_K = 'vp_cobros_borrador', duCbQuien = () => String((typeof Cloud !== 'undefined' && Cloud.uid) || localStorage.getItem('mesa_cloud_uid') || (currentUser() || {}).id || '');
function duCbOlvida(){ try{ localStorage.removeItem(DU_CB_K); }catch(e){} }
function duCbGuarda(){ if(!duCb || duCb.modo !== 'pasos') return; try{ localStorage.setItem(DU_CB_K, JSON.stringify({ de:duCbQuien(), t:Date.now(), paso:duCb.paso, d:duCb.d, ed:duCb.ed || null, cargoYo:!!duCb.cargoYo })); }catch(e){} }
function duCbLee(){ let b = null; try{ b = JSON.parse(localStorage.getItem(DU_CB_K)); }catch(e){} if(b && !(Date.now() - b.t < 7 * 864e5)){ duCbOlvida(); b = null; } return b && b.d && b.de === duCbQuien() ? b : null; }
try{ const b = JSON.parse(localStorage.getItem(DU_CB_K)); if(b && !(Date.now() - b.t < 7 * 864e5)) duCbOlvida(); }catch(e){ duCbOlvida(); }
function duCbNuevo(){ const c = duCbVacio(), b = duCbLee(); if(b){ Object.assign(c.d, b.d); if(!Array.isArray(c.d.duenos)) c.d.duenos = []; c.cargoYo = b.cargoYo; c.ed = b.ed && b.ed.o ? b.ed : null; c.paso = Math.min(Math.max(1, +b.paso || 1), c.d.tipo === 'individual' ? 5 : 7); } return c; }
function duCbVacio(){ const u = currentUser() || {}, tel = String(u.telefono || u.phone || '').replace(/\D/g, '').slice(-10); return { modo:'pasos', paso:1, mal:null, malos:{}, ocupado:false, d:{ tipo:'individual', negocio:(bizData().name || '').slice(0, 80), cargo:duCbCargo(bizData().name), duenos:[], correo:u.email || '', tel:tel.length === 10 ? tel : '' } }; }
{ const antes = vpResetCuenta; window.vpResetCuenta = vpResetCuenta = function(){ duCb = null; duCbOlvida(); duCbPuenteFin(true); return antes.apply(this, arguments); }; }
/* En celular "Conectar con Stripe" abre los pasos (PC sigue yendo directo a Stripe) */
{ const antes = stConnect; window.stConnect = stConnect = function(btn){
  if(vpCasa() !== 'inicio') return antes.apply(this, arguments);
  if(!mpCanLink()){ toast('No tienes permiso para cambiar la Tienda digital'); return; } if(!Cloud.ready || !Cloud.uid){ toast('Entra a tu cuenta para configurar tus cobros'); return; }
  return duCobros();      /* sin bolitas en el botón: sale la pantalla completa de carga (lo pidió el usuario) */
}; }
function duCobros(otra){
  const s = stCfg(), de = currentView === 'cobros' ? du.deCob : currentView;
  if(s.on && s.rev){ if(currentView !== 'stripefin') duEmpuja('du-entra', () => { goTo('stripefin'); window.scrollTo(0, 0); }); return; }      /* Stripe lo está revisando: no hay nada que hacer ahí */
  if(s.on && s.datos && otra !== true) return duCbVa({ action:'start' });      /* ya los llenó: directo a Stripe */
  if(!duCb || duCb.modo !== 'pasos') duCb = duCbNuevo(); try{ closeModal(); }catch(e){}
  du.deCob = ['stripefin', 'menu', 'datosmenu'].includes(de) ? de : 'mas'; if(currentView === 'cobros') render(); else duCubre('', '', () => goTo('cobros'));      /* pantalla de carga de segundo y medio y luego los pasos entran */
  /* Un enlace de antes: ¿ya cobra o Stripe lo está revisando? Entonces no hay nada que llenar */
  if(s.on && otra !== true) Promise.all([stSyncStatus(true), new Promise(ok => setTimeout(ok, 260))]).then(([j]) => { if(currentView === 'cobros' && j && j.connected && duCb && !duCb.ocupado && duCb.paso === 1 && duCbModo(j) !== 'pasos') duCbLlega(j); });
}
/* Según cómo va la cuenta: ya cobra → "Ya puedes cobrar con tarjeta"; le falta confirmar o la están revisando → Finanzas lo dice (ya no hay pantallas aparte: las quitó el usuario) */
function duCbLlega(j){
  const m = duCbModo(j); if(m === 'listo' || m === 'revision') duCbOlvida(); if(m === 'listo'){ if(!duCb) duCb = duCbNuevo(); duCb.modo = 'listo'; const c = mdCfg(); if(c.payments.card !== true){ c.payments.card = true; mdSaveCfg(c); } if(currentView === 'cobros') render(); else goTo('cobros'); duCbListoVa(); if(!duCbPuente.t) duCbCelebra(); return true; }
  if(m === 'pasos'){ if(!duCb) duCb = duCbNuevo(); if(currentView !== 'cobros') goTo('cobros'); else render(); } else{ duCb = null; if(currentView !== 'stripefin') goTo('stripefin'); else render(); } window.scrollTo(0, 0); return false;
}
function duCbModo(j){ return !j ? 'falta' : j.ready ? 'listo' : j.details_submitted ? j.falta ? 'falta' : 'revision' : j.connected && (j.datos || j.unavailable && stCfg().datos) ? 'falta' : 'pasos'; }
function duCbSale(){ const a = du.deCob || 'mas'; duEmpuja('du-sale', () => goTo(a)); }
/* Escribiendo en Cobros la pantalla NO se mueve con el dedo (lo pidió el usuario; antes el dedo cerraba el teclado). Tocar fuera de las casillas lo cierra.
   Se escucha solo mientras hay una casilla activa, para que deslizar siga ligero. Presionado dentro de la casilla sigue moviendo el cursor */
{ let y0 = 0, t0 = 0, mov = false; const casilla = () => { const a = document.activeElement; return currentView === 'cobros' && a && a.matches('.du-cbr input') ? a : null;  }, op = { passive:false };
  const va = e => { const a = casilla(); if(!a) return; if(Math.abs(e.touches[0].clientY - y0) > 6) mov = true; if(!(e.target === a && e.timeStamp - t0 > 350) && e.cancelable) e.preventDefault(); }, pone = e => { y0 = e.touches[0].clientY; t0 = e.timeStamp; mov = false; };
  const suelta = e => { const a = casilla(); if(a && !mov && !e.target.closest('input, button, label, a, #vpCelNav')) a.blur(); };
  document.addEventListener('focusin', () => { if(!casilla()) return; document.addEventListener('touchstart', pone, { passive:true }); document.addEventListener('touchmove', va, op); document.addEventListener('touchend', suelta, { passive:true }); });
  document.addEventListener('focusout', () => setTimeout(() => { if(casilla()) return; document.removeEventListener('touchstart', pone); document.removeEventListener('touchmove', va, op); document.removeEventListener('touchend', suelta); }, 0)); }
function duCbAtras(){ if(duCb && duCb.ocupado) return; if(duCb && duCb.modo === 'listo') return duCbFin(); if(duCb && duCb.ed) return duCbPaso(duCb.paso, null, null, -1); if(duCb && duCb.modo === 'pasos' && duCb.paso > 1) return duCbPaso(duCb.paso - 1); duCbSale(); }
/* Validación aquí mismo, antes de mandar nada. Regresa [casilla, mensaje] o null */
function duCbClabe(c){ if(!/^\d{18}$/.test(c)) return false; const s = [...c.slice(0, 17)].reduce((a, n, i) => a + n * [3, 7, 1][i % 3] % 10, 0); return (10 - s % 10) % 10 === +c[17]; }
function duCbRevisa(n){
  const d = duCb.d, k = duCbPasos()[n - 1], ver = o => q => String(o[q] || '').trim(), v = ver(d), rfc = x => x.toUpperCase().replace(/[^A-ZÑ&0-9]/g, '');
  const persona = o => {
    const w = ver(o); if(w('nombre').length < 2) return ['nombre', 'Escribe el nombre']; if(w('apellido').length < 2) return ['apellido', 'Escribe los apellidos'];
    const a = +o.anio, m = +o.mes, x = +o.dia, f = new Date(a, m - 1, x); if(!(a > 1900) || f.getMonth() !== m - 1 || f.getDate() !== x) return ['dia', 'Revisa la fecha de nacimiento'];
    if(new Date(a + 18, m - 1, x) > new Date()) return ['dia', 'Tiene que ser mayor de edad']; if(!/^[A-ZÑ&]{4}\d{6}[A-Z0-9]{3}$/.test(rfc(w('rfc')))) return ['rfc', 'El RFC lleva 13 caracteres, con homoclave'];
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(w('correo')) ? null : ['correo', 'Revisa el correo'];
  };
  /* El número de la casa es opcional y la calle puede ser solo un número ("12") */
  const dir = (o, p) => { const w = ver(o); return !w(p + 'calle') ? [p + 'calle', 'Escribe la calle'] : !/^\d{5}$/.test(w(p + 'cp')) ? [p + 'cp', 'El código postal lleva 5 números'] : w(p + 'ciudad').length < 2 ? [p + 'ciudad', 'Escribe la ciudad o alcaldía'] : !DU_CB_EST[o[p + 'estado']] ? [p + 'estado', 'Elige el estado'] : null; };
  const otros = d.duenos.filter((x, i) => !duCb.ed || i !== duCb.ed.i).reduce((a, x) => a + +x.parte, 0);
  if(duCb.ed){ const o = duCb.ed.o, q = +o.parte; return persona(o) || (!(q >= 25 && q <= 100) ? ['parte', 'Solo se agregan dueños de 25% a 100%'] : q + otros + (+d.parte || 0) > 100 ? ['parte', 'Entre todos pasan de 100%'] : dir(o, '')); }
  if(k === 'tipo' && d.tipo !== 'individual'){ if(v('empresa').length < 2) return ['empresa', 'Escribe la razón social']; if(!/^[A-ZÑ&]{3}\d{6}[A-Z0-9]{3}$/.test(rfc(v('rfcEmpresa')))) return ['rfcEmpresa', 'El RFC de la empresa lleva 12 caracteres']; }
  if(k === 'negocio'){ if(v('negocio').length < 2) return ['negocio', 'Escribe el nombre de tu negocio']; if(v('cargo').length < 5 || !/[A-Za-z]/.test(v('cargo'))) return ['cargo', 'Lleva de 5 a 22 letras']; }
  if(k === 'datos') return persona(d) || (v('tel').replace(/\D/g, '').length !== 10 ? ['tel', 'El teléfono lleva 10 dígitos'] : d.tipo !== 'individual' && !d.puesto ? ['puesto', 'Elige tu puesto'] : null);
  if(k === 'dir') return dir(d, ''); if(k === 'empdir') return dir(d, 'e_');
  if(k === 'duenos') return !/^\d{1,3}$/.test(v('parte')) || +d.parte > 100 ? ['parte', 'Escribe tu parte, de 0 a 100'] : +d.parte + otros > 100 ? ['parte', 'Entre todos pasan de 100%'] : null;
  if(k === 'banco' && !duCbClabe(v('clabe').replace(/\D/g, ''))) return ['clabe', v('clabe').replace(/\D/g, '').length === 18 ? 'Esa CLABE no existe. Revisa los números' : 'La CLABE lleva 18 números'];
  return null;
}
/* Otro dueño de la empresa: se llena en la misma pantalla (duCb.ed) y regresa a la lista */
function duCbDueno(i){ duCbPaso(duCb.paso, null, { i, o:Object.assign({}, duCb.d.duenos[i] || {}) }, 1); }
function duCbDuenoQuita(){ duCb.d.duenos.splice(duCb.ed.i, 1); duCbPaso(duCb.paso, null, null, -1); }
function duCbPaso(n, mal, ed, lado){
  const dir = lado || Math.sign(n - duCb.paso), an = dir && !duCalma(), viejo = an && duCbFoto('.du-cbr-p'), at = an && duCbFoto('.du-cbr-z .at'), z0 = an && document.querySelector('.du-cbr-z')?.getBoundingClientRect().top; duCb.paso = n; duCb.ed = ed || null; duCb.mal = mal || null; duCbGuarda();
  if(document.activeElement && document.activeElement.blur) document.activeElement.blur(); duFrena(); render(); window.scrollTo(0, 0);
  if(an){
    /* El paso que se va se desliza y se desvanece; el nuevo llega desde el otro lado por partes (título, texto y tarjeta), y los botones se deslizan a su lugar en vez de brincar */
    const p = document.querySelector('.du-cbr-p'), a2 = document.querySelector('.du-cbr-z .at'), z = document.querySelector('.du-cbr-z'), suave = 'cubic-bezier(.32,.72,0,1)'; if(p){ duCbSaca(viejo, [{ opacity:1, transform:'none' }, { opacity:0, offset:.75 }, { opacity:0, transform:`translateX(${dir * -56}px)` }], 260); [...p.children].forEach((x, k) => x.animate([{ opacity:0, transform:`translateX(${dir * 64}px)` }, { opacity:1, transform:'none' }], { duration:560, delay:90 + k * 50, easing:suave, fill:'backwards' })); }
    if(z && z0){ const d = z0 - z.getBoundingClientRect().top; if(Math.abs(d) > 1) z.animate([{ transform:`translateY(${d}px)` }, { transform:'none' }], { duration:520, easing:suave }); }
    if(a2 && at && a2.textContent !== at.c.textContent){ duCbSaca(at, [{ opacity:1 }, { opacity:0 }], 140); a2.animate([{ opacity:0 }, { opacity:1 }], { duration:240, delay:110, easing:'ease-out', fill:'backwards' }); }
  }
  if(mal) duCbEnsena();
}
/* Animaciones de los pasos: solo transform y opacity (fluido con ahorro de batería). duCbFoto guarda cómo se veía algo antes de redibujar y duCbSaca lo despide encima */
const DU_SUA = 'cubic-bezier(.23,1,.32,1)';
function duCbFoto(q){
  const e = document.querySelector(q); if(!e) return null; const c = e.cloneNode(true), de = e.querySelectorAll('input'), a = c.querySelectorAll('input'); de.forEach((x, i) => { a[i].value = x.value; });
  c.querySelectorAll('[id]').forEach(x => x.removeAttribute('id')); c.querySelectorAll('[data-k]').forEach(x => x.removeAttribute('data-k')); return { c, r:e.getBoundingClientRect() };
}
function duCbSaca(f, cuadros, ms){
  const s = document.querySelector('.du-cbr'); if(!f || !s) return; const b = s.getBoundingClientRect(), c = f.c; c.classList.add('du-cbr-va'); c.setAttribute('aria-hidden', 'true'); c.inert = true;
  c.style.cssText = `left:${f.r.left - b.left}px; top:${f.r.top - b.top - window.pageYOffset}px; width:${f.r.width}px; height:${f.r.height}px`; s.appendChild(c); const fin = () => c.remove(); c.animate(cuadros, { duration:ms, easing:'ease-out', fill:'forwards' }).onfinish = fin; setTimeout(fin, ms + 80);
}
/* Falta algo: el aviso baja suave y la casilla se mueve tantito */
function duCbEnsena(){
  const e = document.querySelector('.du-cbr-e'), x = e && e.previousElementSibling; if(!e) return; x.scrollIntoView({ block:'center', behavior:duCalma() ? 'auto' : 'smooth' }); if(duCalma()) return;
  e.animate([{ opacity:0, transform:'translateY(-6px)' }, { opacity:1, transform:'none' }], { duration:240, easing:DU_SUA }); x.animate([0, -5, 4, -2, 0].map(v => ({ transform:`translateX(${v}px)` })), { duration:300, easing:'ease-out' });
}
/* Ya puedes cobrar / Te falta confirmar: el círculo crece, se dibuja lo de adentro y lo demás sube */
/* "Ya puedes cobrar con tarjeta" se quita sola y sigue a Finanzas (lo pidió el usuario: sin botón Listo). Cuenta desde que se ve: ni tapada por la transición ni con la app escondida */
function duCbListoVa(ms){ clearTimeout(duCbListoVa.t); duCbListoVa.t = setTimeout(() => { if(currentView !== 'cobros' || !duCb || duCb.modo !== 'listo') return; if(duCbPuente.t || document.hidden) return duCbListoVa(1600); const f = document.querySelector('.du-cbr-f'); if(!f || duCalma()) return duCbFin(); [...f.children].forEach((x, n) => x.animate([{ opacity:1, transform:'none' }, { opacity:0, transform:'translateY(-14px)' }], { duration:240, delay:n * 40, easing:'ease-out', fill:'forwards' })); setTimeout(() => { if(currentView === 'cobros' && duCb && duCb.modo === 'listo') duCbFin(); }, 330); }, ms || 2800); }
function duCbCelebra(){
  if(duCb && duCb.modo === 'listo') duCbListoVa();
  const f = document.querySelector('.du-cbr-f'); if(!f || duCalma()) return; const i = f.querySelector('.du-cbr-i'), t = f.querySelector('path');
  i.animate([{ opacity:0, transform:'scale(.7)' }, { opacity:1, transform:'none' }], { duration:480, easing:'cubic-bezier(.34,1.3,.64,1)' }); const l = t.getTotalLength(); t.animate([{ strokeDasharray:l + ' ' + l, strokeDashoffset:l }, { strokeDasharray:l + ' ' + l, strokeDashoffset:0 }], { duration:380, delay:200, easing:'cubic-bezier(.65,0,.35,1)', fill:'backwards' });
  [...f.children].slice(1).forEach((x, n) => x.animate([{ opacity:0, transform:'translateY(14px)' }, { opacity:1, transform:'none' }], { duration:420, delay:130 + n * 55, easing:DU_SUA, fill:'backwards' }));
}
function duCbSigue(){
  if(!duCb || duCb.ocupado) return; const mal = duCbRevisa(duCb.paso); if(mal){ duCb.mal = mal; render(); return duCbEnsena(); }
  if(duCb.ed){ const l = duCb.d.duenos; l[Math.min(duCb.ed.i, l.length)] = duCb.ed.o; return duCbPaso(duCb.paso, null, null, -1); }
  const N = duCbPasos().length; if(duCb.paso < N) return duCbPaso(duCb.paso + 1);
  for(let i = 1; i < N; i++){ const m = duCbRevisa(i); if(m) return duCbPaso(i, m); }
  const c = mdCfg(), d = Object.assign({}, duCb.d, { clabe:duCb.d.clabe.replace(/\D/g, ''), duenos:duCb.d.tipo === 'individual' ? [] : duCb.d.duenos, link:mdLinkIsLocal() ? '' : mdLink(c) });
  duCbVa({ action:'datos', datos:d, insiste:!!duCb.malos.si });
}
/* A Stripe, con la transición: el morado de la app pasa a Stripe. Si algo sale mal se regresa a la casilla */
async function duCbVa(cuerpo){
  if(!duCb) duCb = duCbNuevo(); if(duCb.ocupado) return; duCb.ocupado = true; duCbPuente('Tus datos van seguros', 'Te llevamos a Stripe'); const rato = duCbRato();
  try{
    const j = await stCall(ST_FN.negocio, cuerpo, true); if(!(j.connected && j.ready) && !j.url) throw new Error('Stripe no contestó. Inténtalo otra vez');
    await rato; if(!duCb) return; duCb.ocupado = false;
    if(j.connected && j.ready){ stSaveCfg(j); duCb = duCbNuevo(); duCbLlega(j); await duCbUne(); duCbPuenteFin(); return duCbCelebra(); }
    const lleno = cuerpo.action === 'datos' || stCfg().datos; stSaveCfg({ connected:true, ready:false, name:stCfg().name, datos:lleno, details_submitted:stCfg().rev || stCfg().mas, falta:stCfg().mas }); duCb = lleno ? null : duCbNuevo(); if(lleno && currentView !== 'stripefin') goTo('stripefin'); duCbPuente.fue = true;      /* lo escrito se queda en el celular hasta que termine en Stripe (duCbLlega) */
    await duCbUne();
    let w = null; if(window.VendoNative) try{ w = window.open(j.url, '_blank'); }catch(e){} if(!w) duCbIr(j.url);
  }catch(e){
    await rato; if(duCb) duCb.ocupado = false; duCbPuenteFin();
    if(e && e.code === 'dato' && DU_CB_DE[e.campo] && duCb){ const clave = e.campo; duCb.malos.si = !!duCb.malos[clave]; duCb.malos[clave] = true; duCb.modo = 'pasos'; return duCbPaso(Math.max(1, duCbPasos().indexOf(DU_CB_DE[clave]) + 1), [clave, e.message]); }
    toast('No se pudo abrir Stripe', { subtitle:String(e && e.message || '').slice(0, 120), duration:4200 });
  }
}
function duCbIr(url){ location.href = url; }
function duCbPuente(dice, quien){
  duCbPuenteFin(true); const t = document.createElement('div'); t.className = 'du-entrando du-pte'; t.setAttribute('role', 'status');
  t.innerHTML = `<div><div class="du-pte-l"><em>EatShop</em><i></i><em class="st">${STRIPE_LOGO}</em></div><b>${escapeHtml(quien)}</b><span>${escapeHtml(dice)}</span></div>`;
  duTapa(t); document.body.appendChild(t); duBolas(t.querySelector('i')); t.addEventListener('touchmove', e => e.preventDefault(), { passive:false }); duCbPuente.t = t; duCbPuente.fue = false; if(duCalma()) return;
  const sua = 'cubic-bezier(.23,1,.32,1)', [a, , b] = t.querySelector('.du-pte-l').children; t.animate([{ opacity:0 }, { opacity:1 }], { duration:200, easing:'ease-out' });
  a.animate([{ opacity:0, transform:'translateX(26px) scale(.94)' }, { opacity:1, transform:'none' }], { duration:460, easing:sua, fill:'backwards' }); b.animate([{ opacity:0, transform:'translateX(-26px) scale(.94)' }, { opacity:1, transform:'none' }], { duration:460, delay:140, easing:sua, fill:'backwards' });
  t.querySelectorAll('.du-pte > div > :is(b, span)').forEach((x, i) => x.animate([{ opacity:0, transform:'translateY(10px)' }, { opacity:1, transform:'none' }], { duration:380, delay:220 + i * 60, easing:sua, fill:'backwards' }));
}
const duCbRato = () => new Promise(ok => setTimeout(ok, 2400));      /* mínimo: "más de segundo y medio" */
/* Se conectan: las dos se acercan, las bolitas se guardan y la de la derecha late */
async function duCbUne(){
  const t = duCbPuente.t; if(!t || duCalma()) return; const [a, i, b] = t.querySelector('.du-pte-l').children, op = { duration:380, easing:'cubic-bezier(.65,0,.35,1)', fill:'forwards' };
  i.animate([{ opacity:1, transform:'none' }, { opacity:0, transform:'scale(.5)' }], { ...op, duration:240 }); a.animate([{ transform:'none' }, { transform:'translateX(48px)' }], op); b.animate([{ transform:'none' }, { transform:'translateX(-48px)', offset:.62 }, { transform:'translateX(-48px) scale(1.07)', offset:.82 }, { transform:'translateX(-48px)' }], { ...op, duration:560 }); await new Promise(ok => setTimeout(ok, 600));
}
function duCbPuenteFin(ya){ const t = duCbPuente.t; duCbPuente.t = null; duCbPuente.fue = false; if(!t) return; if(ya || duCalma()) return t.remove(); t.style.pointerEvents = 'none'; t.animate([{ opacity:1 }, { opacity:0 }], { duration:240, easing:'ease-out', fill:'forwards' }); setTimeout(() => t.remove(), 250); }
/* Regresó de Stripe. Con ?stripe=… (stBoot) la app abrió de nuevo; con Atrás o desde la app instalada la página seguía aquí */
async function duCobrosVuelve(){
  if(vpCasa() !== 'inicio' || duCobrosVuelve.va) return; duCobrosVuelve.va = true; duCbPuente('Un momento', 'Revisamos tu cuenta'); const rato = duCbRato(); let j = null, bien = false;
  try{
    du.deCob = du.deCob || 'mas'; if(!['stripefin', 'cobros'].includes(currentView)) goTo('stripefin'); window.scrollTo(0, 0); if(duCbPuente.t) duTapa(duCbPuente.t);
    for(let i = 0; i < 16 && !j; i++){ j = await stSyncStatus(true); if(!j) await new Promise(ok => setTimeout(ok, 600)); }
    await rato;
  }finally{ duCobrosVuelve.va = false; bien = duCbLlega(j || { connected:stCfg().on, datos:stCfg().datos, details_submitted:stCfg().rev || stCfg().mas, falta:stCfg().mas }); if(duCbPuente.t) duTapa(duCbPuente.t); await duCbUne(); duCbPuenteFin(); if(bien) duCbCelebra(); }
}
{ const mira = () => { if(!document.hidden && duCbPuente.t && duCbPuente.fue) duCobrosVuelve(); }; window.addEventListener('pageshow', e => { if(e.persisted) mira(); }); document.addEventListener('visibilitychange', () => setTimeout(mira, 400)); }
/* Al tocar, el botón se queda cargando (las 2 bolitas en blanco) un momento y luego sigue (lo pidió el usuario) */
/* Lo que se escribe se queda en duCb (si llega algo de la nube y se redibuja, no se pierde) */
function duCbPon(e){
  const i = e.target, k = i.dataset.k; if(!k || !duCb) return; let v = i.value; const b = k.replace('e_', '');
  if(b === 'cargo'){ v = v.normalize('NFD').replace(/[^A-Za-z0-9 .&-]/g, '').toUpperCase(); if(v !== i.value) i.value = v; duCb.cargoYo = true; }
  if(['dia', 'anio', 'cp', 'tel', 'clabe', 'parte'].includes(b)){ v = v.replace(/\D/g, ''); if(k === 'tel' && v.length > 10 && v.startsWith('52')) v = v.slice(2); v = v.slice(0, { dia:2, anio:4, cp:5, tel:10, clabe:18, parte:3 }[b]); if(v !== i.value) i.value = v; }
  (duCb.ed ? duCb.ed.o : duCb.d)[k] = v; if(k === 'negocio' && !duCb.cargoYo){ const x = document.querySelector('.du-cbr [data-k="cargo"]'); duCb.d.cargo = duCbCargo(v); if(x) x.value = duCb.d.cargo; }
  duCbGuarda();
  if(duCb.mal && duCb.mal[0] === k || k === 'mes' || k === 'anio'){ duCb.mal = null; const x = document.querySelector('.du-cbr-e'); if(x) x.remove(); }
  duCbGris(); if(k === 'clabe'){ const b = document.getElementById('duCbBan'); if(b) b.textContent = duCbBanco(); }
  if(i.tagName === 'SELECT'){ const t = i.parentNode.querySelector('b'); t.textContent = v ? i.selectedOptions[0].text : ''; i.closest('.du-cp').classList.toggle('vacio', !v); }
}
function duCbBanco(){ const c = String(duCb.d.clabe || ''); return c.length > 2 ? DU_CB_BAN[c.slice(0, 3)] || '' : ''; }
/* Siguiente va gris mientras falte algo y negro cuando ya está todo; en gris también se puede tocar: dice qué falta */
function duCbGris(){ const b = document.querySelector('.du-cbr-z .du-cbr-b'); if(b && duCb) b.classList.toggle('gris', !!duCbRevisa(duCb.paso)); }
/* Al elegir, las casillas se abren empujando suave lo de abajo y las de la otra opción se cierran al mismo tiempo */
function duCbTipo(t){
  if(duCb.d.tipo === t) return; const an = !duCalma(), v = an && document.querySelector('.du-cbr-d'), tras = v && [...document.querySelectorAll('.du-cbr [role="radio"]')].indexOf(v.previousElementSibling), f = v && duCbFoto('.du-cbr-d'); duCb.d.tipo = t; duCb.mal = null; duCbGuarda(); render(); if(!an) return;
  const op = { duration:320, easing:DU_SUA }, abre = (e, h, si) => { e.style.overflow = 'hidden'; e.style.boxSizing = 'border-box'; const a = [{ height:'0px', opacity:0, paddingBottom:'0px' }, { height:h + 'px', opacity:1, paddingBottom:getComputedStyle(e).paddingBottom }]; return e.animate(si ? a : a.reverse(), op); }, b = document.querySelectorAll('.du-cbr [role="radio"]'), n = document.querySelector('.du-cbr-d');
  if(n) abre(n, n.offsetHeight, true).onfinish = () => { n.style.overflow = ''; };
  if(f){ f.c.inert = true; b[tras].after(f.c); const q = () => f.c.remove(); abre(f.c, f.r.height, false).onfinish = q; setTimeout(q, 380); }
  const p = document.querySelector('.du-cbr [aria-checked="true"] i'); if(p) p.animate([{ transform:'scale(.7)' }, { transform:'none' }], { duration:300, easing:'cubic-bezier(.34,1.4,.64,1)' });
}
EXTRA_VIEWS.cobros = () => {
  if(!isOwner()) return duCuentaHTML(); if(!duCb) duCb = duCbNuevo(); const c = duCb, d = c.d, u = c.ed ? c.ed.o : d, K = duCbPasos(), N = K.length, sec = x => `<section class="du-cta du-cbr">${x}</section>`;
  if(c.modo !== 'pasos'){
    return sec(`<div class="du-cbr-f"><div class="du-cbr-i"><svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m14.500 25 6.700 6.700L34 18.500"/></svg></div><h2>Ya puedes cobrar con tarjeta</h2><p>Tus clientes ya pueden pagar así en tu menú, y el dinero llega directo a tu banco.</p></div>`);
  }
  const mal = k => c.mal && c.mal[0] === k ? `<p class="du-cbr-e" role="alert">${escapeHtml(c.mal[1])}</p>` : '';
  const caja = (n, k, atr) => `<label class="du-cp du-cf"><span>${n}</span><div><input data-k="${k}" placeholder=" " ${atr} value="${escapeHtml(u[k] || '')}"></div></label>${mal(k)}`;
  const elige = (n, k, l) => `<div class="du-cp du-cbr-s${u[k] ? '' : ' vacio'}"><span>${n}</span><div><b>${escapeHtml((l.find(x => x[0] === String(u[k] || '')) || ['', ''])[1])}</b></div>${DU_SUBE}<select data-k="${k}" aria-label="${n}"><option value=""></option>${l.map(x => `<option value="${x[0]}"${x[0] === String(u[k] || '') ? ' selected' : ''}>${escapeHtml(x[1])}</option>`).join('')}</select></div>`;
  const txt = (max, mas) => `type="text" maxlength="${max}" ${mas || 'autocomplete="off" autocapitalize="words"'}`, num = (max, mas) => `type="tel" inputmode="numeric" maxlength="${max}" ${mas || 'autocomplete="off"'}`, may = 'autocomplete="off" autocapitalize="characters" autocorrect="off" spellcheck="false"';
  const op = (t, a, b) => `<button type="button" role="radio" aria-checked="${d.tipo === t}" onclick="duCbTipo('${t}')"><i></i><span class="t"><b>${a}</b><small>${b}</small></span></button>${d.tipo === t && t !== 'individual' ? `<div class="du-cbr-d">${caja('Razón social', 'empresa', txt(100))}${caja('RFC de la empresa', 'rfcEmpresa', txt(12, may))}</div>` : ''}`, emp = d.tipo !== 'individual';
  const persona = `${caja('Nombre', 'nombre', txt(60, c.ed ? '' : 'autocomplete="given-name" autocapitalize="words"'))}${caja('Apellidos', 'apellido', txt(60, c.ed ? '' : 'autocomplete="family-name" autocapitalize="words"'))}
      <div class="du-cl du-cbr-n">${caja('Día', 'dia', num(2)).replace(mal('dia'), '')}${elige('Mes', 'mes', DU_CB_MES.map((m, i) => [String(i + 1), m]))}${caja('Año', 'anio', num(4))}</div>${mal('dia')}${caja('RFC', 'rfc', txt(13, may))}${caja('Correo', 'correo', `type="email" inputmode="email" maxlength="120" autocomplete="${c.ed ? 'off' : 'email'}" autocapitalize="none"`)}`;
  const dir = (p, auto) => `${caja('Calle', p + 'calle', txt(100, auto && 'autocomplete="address-line1" autocapitalize="words"'))}<div class="du-cl du-cbr-n2">${caja('Número', p + 'num', txt(20))}${caja('Interior', p + 'depto', txt(40))}</div>${caja('Código postal', p + 'cp', num(5, auto && 'autocomplete="postal-code"'))}${caja('Ciudad o alcaldía', p + 'ciudad', txt(60))}${elige('Estado', p + 'estado', Object.entries(DU_CB_EST))}${mal(p + 'estado')}`, sin = 'Si no tiene número, déjalo vacío.';
  const pasos = c.ed ? ['Otro dueño', 'Escribe sus datos como aparecen en su identificación.', `<div class="du-cc">${persona}${caja('Su parte de la empresa (%)', 'parte', num(3))}</div><h3>Dónde vive</h3><div class="du-cc">${dir('')}</div>${c.ed.i < d.duenos.length ? '<button type="button" class="du-cbr-x" onclick="duCbDuenoQuita()">Quitar dueño</button>' : ''}`] : {
    tipo:() => ['¿A nombre de quién está?', 'Así sabe Stripe a quién mandarle el dinero.', `<div class="du-ng-c du-us-g" role="radiogroup" aria-label="Tipo de negocio">${op('individual', 'A mi nombre', 'No tengo empresa registrada, soy persona física.')}${op('company', 'De una empresa', 'Es una persona moral, como una S.A. o S. de R.L.')}</div>`],
    negocio:() => ['Tu negocio', 'Así lo ven tus clientes cuando te pagan.', `<div class="du-cc">${caja('Nombre del negocio', 'negocio', txt(80))}${caja('En su estado de cuenta', 'cargo', txt(22, may))}</div><p class="du-cbr-m">El segundo es el que sale en el banco de tu cliente. Que se reconozca, para que no reclame el cobro.</p>`],
    datos:() => [emp ? 'Quién la representa' : 'Tus datos', 'Escríbelos como aparecen en tu identificación.', `<div class="du-cc">${persona}${caja('Teléfono', 'tel', num(16, 'autocomplete="tel-national"'))}${emp ? elige('Tu puesto', 'puesto', DU_CB_PUE) + mal('puesto') : ''}</div>`],
    dir:() => ['Dónde vives', `Tu dirección, no la de tu ${emp ? 'empresa' : 'negocio'}. ${sin}`, `<div class="du-cc">${dir('', true)}</div>`],
    empdir:() => ['Dirección de la empresa', `La dirección fiscal. ${sin}`, `<div class="du-cc">${dir('e_')}</div>`],
    duenos:() => ['Quiénes son los dueños', 'Stripe pide a los que tienen 25% o más. Si tú no tienes parte, escribe 0.', `<div class="du-cc">${caja('Tu parte de la empresa (%)', 'parte', num(3))}</div>${d.duenos.length ? `<div class="du-ng-c du-cbr-q">${d.duenos.map((x, i) => `<button type="button" onclick="duCbDueno(${i})"><b>${escapeHtml(x.nombre + ' ' + x.apellido)}</b><i>${escapeHtml(x.parte)}%</i></button>`).join('')}</div>` : ''}${d.duenos.length < 4 ? `<button type="button" class="du-cbr-u" onclick="duCbDueno(${d.duenos.length})">+ Agregar otro dueño</button>` : ''}`],
    banco:() => ['Dónde recibes tu dinero', `Una cuenta a ${emp ? 'nombre de la empresa' : 'tu nombre'}. Stripe deposita ahí tus ventas.`, `<div class="du-cc"><div class="du-cbr-c">${caja('CLABE', 'clabe', num(24)).replace(mal('clabe'), '')}<em id="duCbBan">${escapeHtml(duCbBanco())}</em></div>${mal('clabe')}</div><p class="du-cbr-m">Tus datos van a Stripe. Mientras terminas, se guardan solo en este celular. Al final Stripe te pide confirmar que eres tú y aceptar sus condiciones.</p>`]
  }[K[c.paso - 1]]();
  return sec(`<div class="du-cbr-a"><span>Paso ${c.paso} de ${N}</span><div role="progressbar" aria-valuemin="1" aria-valuemax="${N}" aria-valuenow="${c.paso}"><i style="transform:scaleX(${c.paso / N})"></i></div></div>
    <div class="du-cbr-p"><h2>${pasos[0]}</h2><p>${pasos[1]}</p><div oninput="duCbPon(event)">${pasos[2]}</div></div>
    <div class="du-cbr-z">${c.paso > 1 ? `<button type="button" class="at" onclick="duCbAtras()">${DU_IC.atras}Atrás</button>` : `<button type="button" class="at" onclick="duCbVa({ action:'start' })">Ya tengo Stripe</button>`}<button type="button" class="du-cbr-b${duCbRevisa(c.paso) ? ' gris' : ''}" onclick="duCbSigue()">${c.ed ? 'Guardar' : c.paso < N ? 'Siguiente' : 'Ir a Stripe'}</button></div><div class="du-cbr-w" aria-hidden="true"></div>`);
};
function duCbFin(){ clearTimeout(duCbListoVa.t); duCb = null; duEmpuja('du-sale', () => stAbrir()); }

/* ---------- FINANZAS en celular (28 dic, capturas de Shopify): saldo, lo que viene en espera y "Ver pagos"; sin activar, un cuadro con su texto y su botón. Sin 3 puntitos, impuestos ni actualizar ---------- */
const DU_FIN_R = duL('<circle cx="12" cy="12" r="8.700"/><path d="M12 7.300V12l3.100 2"/>');
window.duFinHTML = function(){
  const s = stCfg(), d = stFin.data, sec = x => `<section class="du-cta du-ng du-fin">${x}</section>`;
  if(!stLinked()){
    const b = t => `<button type="button" class="du-cbr-b" onclick="stConnect(this)">${t}</button>`;
    if(!(s.on && s.datos)) return sec(`<div class="du-ng-c du-fin-v"><h2>Agrega pagos con tarjeta con Stripe</h2><p>Tus clientes pagan su pedido desde tu menú y el dinero llega directo a tu banco.</p>${b('Activar pagos con Stripe')}</div>`);
    /* A medias: aquí mismo, con los 3 pasos (antes eran 2 pantallas aparte) */
    const paso = (e, n, t, p) => `<li class="${e}"><i class="du-aro" aria-hidden="true">${DU_ARO}<b>${e === 'ok' ? DU_PIC.si : n}</b></i>${n < 3 ? '<i class="du-hilo" aria-hidden="true"></i>' : ''}<span><b>${t}</b>${p ? `<small>${p}</small>` : ''}</span></li>`;
    return sec(`<div class="du-ng-c du-fin-v"><h2>${s.rev ? 'Ya casi puedes cobrar' : 'Falta un paso'}</h2><ol class="du-pas du-fin-p">${paso('ok', 1, 'Llenaste tus datos')}${s.rev ? paso('va', 2, 'Stripe los está revisando', 'Normalmente tarda poco. No tienes que hacer nada.') : s.mas ? paso('va', 2, 'Stripe te pide algo más', 'Complétalo para que pueda aprobarte.') : paso('va', 2, 'Confirma que eres tú', 'Se hace en Stripe y tarda unos minutos.')}${paso('', 3, 'Recibe pagos con tarjeta')}</ol>${s.rev ? '' : b('Continuar')}${s.rev || s.mas ? '' : '<button type="button" class="du-cbr-t" onclick="duCobros(true)">Volver a llenar mis datos</button>'}</div>`);
  }
  const man = d && d.schedule && d.schedule.interval === 'manual' && d.available >= 1;
  return sec(`<h3>Saldo de pagos</h3><div class="du-ng-c du-fin-s">${d ? `<p class="du-fin-t"><b>${formatMoney(d.available)}</b>${man ? '<button type="button" class="du-cbr-b du-fin-r" onclick="duRetira()">Retirar a mi banco</button>' : ''}</p><div><i>${DU_FIN_R}</i><span>${formatMoney(d.pending)} <em>en espera</em></span></div>${d.payouts_enabled === false ? '<p>Stripe todavía no puede depositarte: revisa si te pide algún dato.</p>' : ''}` : stFin.err ? `<p>${escapeHtml(stFin.err)}</p><button type="button" class="du-fin-l" onclick="stFinCargar()">Intentar otra vez</button>` : '<div class="du-bolas" role="status" aria-label="Cargando"></div>'}</div>
    ${d ? `<button type="button" class="du-fin-l" onclick="duPagos()">Ver pagos</button>` : ''}`);
};
/* Botón que se deja presionado (como Cobrar): se va llenando y al completarse hace(b). Con un toque corto, el letrero late */
function duPresiona(b, p, haz){
  const f = b.querySelector('i'); let a = null, hecho = false; const ya = () => { if(hecho) return; hecho = true; haz(b); };
  const suelta = () => { if(!a || hecho) return; const k = a.effect.getComputedTiming().progress || 0; a.onfinish = null; a.cancel(); a = null; f.animate([{ transform:`scaleX(${k})` }, { transform:'scaleX(0)' }], { duration:180, easing:'ease-out' }); };
  b.addEventListener('pointerdown', e => { if(a || hecho || e.button > 0) return; try{ b.setPointerCapture(e.pointerId); }catch(_){} a = f.animate([{ transform:'scaleX(0)' }, { transform:'scaleX(1)' }], { duration:DU_COB_MS, fill:'forwards' }); a.onfinish = ya; });
  b.addEventListener('pointerup', () => { if(a && !hecho && p && !duCalma()) p.animate([{ transform:'none' }, { transform:'scale(1.07)' }, { transform:'none' }], { duration:260, easing:'ease-out' }); suelta(); }); b.addEventListener('pointercancel', suelta);
  b.addEventListener('contextmenu', e => e.preventDefault()); b.addEventListener('click', e => { if(!e.detail) ya(); });      /* con teclado o lector de pantalla no se puede dejar presionado */
}
/* Retirar a mi banco (celular): cuánto, a qué banco y cuándo llega. "Retiro en camino" SOLO si Stripe lo confirmó; si no, se queda en la misma hoja y dice por qué. PC sigue con stFinRetirar */
function duRetira(){
  const d = stFin.data; if(!d || !(d.available >= 1)) return; const b = d.bank && d.bank.last4 ? `${d.bank.name || 'Banco'} terminada en ${d.bank.last4}` : 'Tu cuenta de banco', calma = duCalma();
  const m = duHoja('Retirar a mi banco', '<div class="du-hj-l du-co-c du-rt"></div>', () => {}, true); if(!m) return; const l = m.querySelector('.du-rt');
  /* Cada pantalla: lo de antes se desvanece y lo nuevo sube por partes */
  const pon = async (html, espera) => {
    if(l.children.length && !calma){ await Promise.all([...l.children].map(x => x.animate([{ opacity:1, transform:'none' }, { opacity:0, transform:'translateY(-10px)' }], { duration:170, easing:'ease-out', fill:'forwards' }).finished.catch(() => {}))); } l.innerHTML = html; if(calma) return;
    l.querySelectorAll('.du-co-t > *, dl, .du-rt-p, .du-rt-b, .du-ok > :not(.du-ok-c)').forEach((x, n) => x.animate([{ opacity:0, transform:'translateY(16px)' }, { opacity:1, transform:'none' }], { duration:440, delay:(espera || 0) + n * 60, easing:DU_SUA, fill:'backwards' }));
    const c = l.querySelector('.du-ok-c'); if(c){ c.animate([{ opacity:0, transform:'scale(.7)' }, { opacity:1, transform:'none' }], { duration:480, easing:'cubic-bezier(.34,1.3,.64,1)' }); c.querySelectorAll('path').forEach(p => p.animate([{ strokeDashoffset:1 }, { strokeDashoffset:0 }], { duration:380, delay:200, easing:'cubic-bezier(.65,0,.35,1)', fill:'backwards' })); }
  };
  const fin = (mal, dibujo, chico, grande, abajo) => `<div class="du-ok${mal ? ' mal' : ''}" role="status"><div class="du-ok-c"><b><svg viewBox="0 0 48 48" fill="none" stroke="#fff" stroke-width="4.600" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${dibujo.map(x => `<path pathLength="1" d="${x}"/>`).join('')}</svg></b></div>${chico ? `<span>${chico}</span>` : ''}<strong>${grande}</strong><small>${escapeHtml(abajo)}</small></div>`;
  const boton = t => `<p class="du-rt-p">Mantén presionado para retirar</p><button type="button" class="du-co-b du-rt-b"><i></i><span>${t}</span></button>`;
  const inicio = espera => pon(`<div class="du-co-t"><span>Vas a retirar</span><b>${formatMoney((stFin.data || d).available)}</b></div><dl><div><dt>A tu cuenta</dt><dd>${escapeHtml(b)}</dd></div><div><dt>Llega en</dt><dd>1 a 3 días hábiles</dd></div></dl>${boton('Retirar')}`, espera).then(() => duPresiona(l.querySelector('.du-rt-b'), l.querySelector('.du-rt-p'), manda));
  const manda = async k => {
    if(k.disabled) return; k.disabled = true; k.setAttribute('aria-label', 'Retirando'); k.innerHTML = '<i class="du-cbr-o"></i>'; duBolas(k.firstChild); const rato = new Promise(ok => setTimeout(ok, 1000)); let j = null, mal = '';
    try{ j = await stCall(ST_FN.negocio, { action:'retirar' }, true); }catch(x){ mal = String(x && x.message || 'Stripe no contestó').slice(0, 220); }
    if(!mal && !(j && j.ok && j.amount > 0 && !['failed', 'canceled'].includes(j.status))) mal = 'Stripe no hizo el retiro. Inténtalo más tarde';
    await rato; const duda = /tardó demasiado|conexión/i.test(mal);      /* se cortó: puede que sí haya salido */
    if(mal){
      if(duda) stFinCargar(); if(!m.isConnected) return toast('No se pudo retirar', { subtitle:mal, duration:6000 });
      await pon(fin(true, ['M16.500 16.500 31.500 31.500', 'M31.500 16.500 16.500 31.500'], '', duda ? 'No supimos si salió' : 'No se hizo el retiro', mal + (duda ? '. Revisa tu saldo antes de repetirlo.' : '. Tu dinero sigue en Stripe.')) + (duda ? '<button type="button" class="du-rt-b">Revisar mi saldo</button>' : boton('Intentar otra vez'))); const k2 = l.querySelector('.du-rt-b'); if(duda) k2.onclick = () => m.cierra(); else duPresiona(k2, l.querySelector('.du-rt-p'), manda); return;
    }
    const q = formatMoney(j.amount), cu = j.arrival_date ? 'Llega el ' + new Date(j.arrival_date * 1000).toLocaleDateString('es-MX', { day:'numeric', month:'long', timeZone:'UTC' }) : 'Va en camino a tu banco'; duStripe.t = Date.now(); stFinCargar();
    if(!m.isConnected) return toast('Retiro en camino', { subtitle:q + ' · ' + cu });
    await pon(fin(false, ['m14.500 25 6.700 6.700L34 18.500'], 'Retiro en camino', q, cu)); setTimeout(() => { if(m.isConnected) m.cierra(); }, 3200);
  };
  inicio(120);
}
/* Al terminar de cargar, el saldo sube contando y lo demás aparece detrás (lo pidió el usuario). Solo la primera vez que llega: al actualizarse no se repite */
const duFinEs = q => [...document.querySelectorAll(('.du-fin ' + q).trim())].find(x => !x.closest('.du-lamina'));      /* la de verdad, no la copia que se desliza al entrar */
function duFinSale(carga){
  const a = duFinSale.va; duFinSale.va = carga; if(carga) return;
  if(!a || !stFin.data || duCalma()) return; const v = duFinEs(''), z = document.querySelector('.du-lamina') ? 280 : 0, c = v && v.querySelector('.du-fin-s'); if(!c) return;
  /* Todo SALE de la carga: el saldo crece donde estaban las bolitas, y los botones bajan de atrás del cuadro (nada sube desde abajo: lo pidió el usuario) */
  [...c.children].forEach((x, i) => x.animate([{ opacity:0, transform:'scale(.86)' }, { opacity:1, transform:'none' }], { duration:460, delay:z + i * 70, easing:DU_SUA, fill:'backwards' }));
  let k = 0; const fin1 = c.offsetTop + c.offsetHeight; v.querySelectorAll('.du-fin-l, .du-fin-r').forEach(x => { if(!c.contains(x)) x.animate([{ opacity:0, transform:`translateY(${fin1 - x.offsetTop - x.offsetHeight}px) scale(.94)` }, { opacity:1, transform:'none' }], { duration:560, delay:z + 110 + 80 * k++, easing:DU_SUA, fill:'backwards' }); });
  const b = c.querySelector('b'), q = +stFin.data.available || 0, fin = b.textContent, t0 = performance.now() + z; if(!(q > 0)) return;
  const paso = t => { if(!b.isConnected || b.dataset.fin !== fin) return; const p = Math.max(0, Math.min(1, (t - t0) / 700)), e = 1 - Math.pow(1 - p, 3); b.textContent = p < 1 ? formatMoney(round2(q * e)) : fin; if(p < 1) requestAnimationFrame(paso); else delete b.dataset.fin; }; b.dataset.fin = fin; b.setAttribute('aria-label', fin); requestAnimationFrame(paso);
}
/* El círculo de arriba a la derecha: − con los pagos prendidos, + apagados (la tarjeta "Pagos con tarjeta activados" se quitó) */
function duFinMas(e){
  const on = stMenuOn(); duMenu(e, [{ n:on ? 'Apagar pagos con tarjeta' : 'Activar pagos con tarjeta', ir:() => stMenuSet(!on) }, { n:'Desconectar Stripe', rojo:true, ir:() => duAlerta('¿Desconectar Stripe?', 'Tus clientes ya no podrán pagar con tarjeta. Lo que ya cobraste no se toca y puedes volver a conectarlo cuando quieras.', 'Desconectar', async () => {
    try{ await stCall(ST_FN.negocio, { action:'unlink' }, true); stSaveCfg({ connected:false }); stFin.data = null; duPg = null; toast('Stripe desconectado'); render(); }catch(x){ toast('No se pudo desconectar', { subtitle:String(x.message || x).slice(0, 120) }); }
  }) }]);
}
/* Historial de pagos: hoja que se quita con la X o jalándola hacia abajo (lo pidió el usuario). Cada pago = SOLO el monto y la hora; tocarlo o dejarlo presionado = devolver el dinero. Se piden todos a Stripe, de 100 en 100 */
let duPg = null, duPgN = 60;
{ const antes = vpResetCuenta; window.vpResetCuenta = vpResetCuenta = function(){ duPg = null; duStripe.t = 0; return antes.apply(this, arguments); }; }
function duPagos(){
  duPgN = 60; const m = duHoja('Historial de pagos', '<div class="du-hj-l"><div class="du-hj-m" id="duPagosL" oncontextmenu="event.preventDefault()"></div></div>', () => true); if(!m) return;
  m.classList.add('du-pgs'); m.jala = true; duPagosPinta(); duPagosTrae();
}
async function duPagosTrae(){
  const yo = duPagosTrae.yo = {}; let l = [], desde = '';
  try{ for(let k = 0; k < 20; k++){ const j = await stCall(ST_FN.negocio, { action:'pagos', desde }, true); if(duPagosTrae.yo !== yo) return; l = l.concat(j.charges || []); duPg = { l, listo:!j.mas }; duPagosPinta(); if(!j.mas || !l.length) return; desde = l[l.length - 1].id; } duPg.listo = true; }
  catch(e){ if(duPagosTrae.yo !== yo) return; if(!duPg) duPg = { l:(stFin.data && stFin.data.charges) || [], listo:true }; duPagosPinta(); toast('No se pudieron cargar todos los pagos', { subtitle:String(e.message || e).slice(0, 120) }); }
}
const duPgNom = c => c.code ? 'Pedido ' + c.code : c.description || 'Pago con tarjeta', duPgQueda = c => c.status === 'succeeded' && !c.refunded && !c.disputed ? round2(c.amount - (c.refunded_amount || 0)) : 0;
const duPgEst = c => c.disputed ? 'En disputa' : c.refunded ? 'Devuelto' : c.refunded_amount > 0 ? 'Devolviste ' + formatMoney(c.refunded_amount) : c.status === 'pending' ? 'Procesando' : '';
function duPagosPinta(){
  const c = document.getElementById('duPagosL'); if(!c) return; if(!duPg){ if(!c.querySelector('.du-bolas')){ c.innerHTML = '<div class="du-bolas" role="status" aria-label="Cargando"></div>'; duBolas(c.firstChild); } return; }
  const de = x => new Date(x.created * 1000), l = duPg.l.filter(x => x.status !== 'failed').sort((a, b) => b.created - a.created), dias = []; l.slice(0, duPgN).forEach(x => { const f = duDia(de(x)), u = dias[dias.length - 1]; if(u && u[0] === f) u[1].push(x); else dias.push([f, [x]]); });
  c.innerHTML = dias.map(([f, g]) => `<h3>${f}</h3><div class="du-pg-c">${g.map(x => { const e = duPgEst(x), h = de(x).toLocaleTimeString('es-MX', { hour:'numeric', minute:'2-digit' }); return `<button type="button" class="du-pg-f${x.refunded ? ' no' : ''}" data-id="${escapeHtml(x.id)}"><span><b>${formatMoney(x.amount)}</b>${e ? `<small>${e}</small>` : ''}</span><i>${h}</i></button>`; }).join('')}</div>`).join('')
    + (l.length > duPgN ? '<div class="du-pgs-m"></div>' : '') || '<div class="empty-state"><div class="empty-title">Aún no hay pagos</div><div class="empty-text">Los pagos con tarjeta de tus clientes aparecerán aquí.</div></div>';
  const m = c.querySelector('.du-pgs-m'); if(m) new IntersectionObserver((v, o) => { if(v.some(y => y.isIntersecting)){ o.disconnect(); duPgN += 60; duPagosPinta(); } }, { root:c.parentElement, rootMargin:'600px' }).observe(m);
}
/* Tocar o dejar presionado un pago: el menú sale del renglón */
{ let t = 0, x = 0, y = 0, fue = 0; const fila = e => e.target.closest && e.target.closest('#duPagosL .du-pg-f'), abre = b => duPagoMenu(b);
  document.addEventListener('pointerdown', e => { clearTimeout(t); const b = fila(e); if(!b || !e.isPrimary) return; x = e.clientX; y = e.clientY; t = setTimeout(() => { fue = Date.now(); try{ navigator.vibrate && navigator.vibrate(10); }catch(z){} document.dispatchEvent(new Event('du-suelta')); abre(b); }, 450); }, { passive:true });
  document.addEventListener('pointermove', e => { if(Math.hypot(e.clientX - x, e.clientY - y) > 10) clearTimeout(t); }, { passive:true }); ['pointerup', 'pointercancel'].forEach(k => document.addEventListener(k, () => { clearTimeout(t); if(fue) fue = Date.now(); }, { passive:true }));
  document.addEventListener('click', e => { if(fue && Date.now() - fue < 500){ fue = 0; e.preventDefault(); e.stopPropagation(); return; } fue = 0; const b = fila(e); if(b) abre(b); }, true); }
function duPagoMenu(b){
  const c = duPg && duPg.l.find(z => z.id === b.dataset.id); if(!c || document.querySelector('.du-menu')) return; const q = duPgQueda(c);
  if(!(q > 0)) return toast(c.refunded ? 'Este pago ya se devolvió' : c.disputed ? 'Este pago está en disputa' : 'Este pago todavía no se puede devolver', c.disputed ? { subtitle:'El cliente lo reclamó a su banco. Se responde en Stripe' } : {});
  duMenu({ currentTarget:b }, [{ n:'Devolver ' + formatMoney(q), rojo:true, ir:() => duDevuelve(c, q) }, ...(q > 1 ? [{ n:'Devolver una parte', ir:() => duDevuelveParte(c, q) }] : [])], 'du-pg-m');
}
function duDevuelveParte(c, q){
  duHojaDato({ titulo:'Devolver una parte', label:`Cuánto devuelves, hasta ${formatMoney(q)}`, atr:'inputmode="decimal" autocomplete="off" maxlength="10" placeholder="0.00"', antes:'<i>$</i>', valor:'', limpia:i => { const v = i.value.replace(/[^\d.]/g, '').replace(/(\..*)\./g, '$1').replace(/(\.\d\d).+/, '$1'); if(v !== i.value) i.value = v; },
    guarda:i => { const v = round2(Number(i.value)); if(!(v >= 1) || v > q + .004){ toast('Escribe un monto entre $1 y ' + formatMoney(q)); return false; } setTimeout(() => duDevuelve(c, v), 380); } });
}
function duDevuelve(c, v){
  duAlerta(`¿Devolver ${formatMoney(v)}?`, `${escapeHtml(duPgNom(c))}. El dinero regresa a la tarjeta de tu cliente en 5 a 10 días. No se puede deshacer.`, 'Devolver', async () => {
    toast('Devolviendo el dinero…', { duration:1500 });
    try{ const j = await stCall(ST_FN.negocio, { action:'reembolsar', charge_id:c.id, amount:v < duPgQueda(c) ? v : '' }, true); c.refunded_amount = round2((c.refunded_amount || 0) + (j.amount || v)); c.refunded = c.refunded_amount >= c.amount - .004; duPagosPinta(); toast('Dinero devuelto', { subtitle:formatMoney(j.amount || v) + ' regresan a la tarjeta de tu cliente' }); duStripe.t = 0; }
    catch(e){ toast('No se pudo devolver', { subtitle:String(e.message || e).slice(0, 160), duration:5000 }); }
  });
}

/* LA APP SE ACTUALIZA SOLA: en el iPhone la página se queda abierta días y seguía con la versión de antes hasta cerrarla por completo. Al volver a ella, si ya hay una más nueva publicada
   y no se está haciendo nada (sin hojas, sin escribir, sin pedido a medias), se vuelve a cargar y regresa a la misma sección. Nunca en el link de los clientes */
const DU_NUEVA = ['inicio', 'mas', 'menu', 'products', 'stats', 'account', 'stripefin'];
/* El celular abre con su copia (sw.js) y la nueva se baja por detrás: aquí se espera a que ya esté completa */
function duBajaNueva(){
  const c = navigator.serviceWorker && navigator.serviceWorker.controller; if(!c) return Promise.resolve();
  return new Promise(ok => { const k = new MessageChannel(); k.port1.onmessage = () => ok(); setTimeout(ok, 45000); c.postMessage('revisa', [k.port2]); });
}
if(navigator.serviceWorker) navigator.serviceWorker.addEventListener('message', e => { if(e.data === 'nueva'){ duNueva.t = 0; duNueva.et = ''; setTimeout(duNueva, 900); } });
async function duNueva(){
  const libre = () => !document.hidden && navigator.onLine !== false && DU_NUEVA.includes(currentView) && !(typeof cart !== 'undefined' && cart.length) && !duSel && !document.querySelector('.du-hj, .du-al, .du-menu, .du-pte, #modal-layer .modal-overlay') && !/^(INPUT|TEXTAREA|SELECT)$/.test((document.activeElement || {}).tagName || '');
  if(vpCasa() !== 'inicio' || document.body.classList.contains('dm-mode') || !libre() || Date.now() - (duNueva.t || 0) < 60000) return; duNueva.t = Date.now();
  try{
    /* Primero solo se pregunta si cambió la página (no pesa); si cambió, se lee qué versión trae */
    const h = await fetch(location.pathname, { method:'HEAD', cache:'no-store' }), et = h.headers.get('etag') || h.headers.get('last-modified'); if(!h.ok || !et || et === duNueva.et) return;
    const ver = t => (t.match(/vendo-duet\.js\?v=(\d+)/) || [])[1], x = document.querySelector('script[src*="vendo-duet.js"]'), r = await fetch(location.pathname, { cache:'no-store' }), hay = ver(await r.text()), yo = ver(x ? x.src : ''); if(!r.ok) return; duNueva.et = et;
    if(!hay || !yo || +hay <= +yo || sessionStorage.getItem('du_nueva') === hay) return;
    if(Cloud.q && Cloud.q.size) await Cloud.flush(); await duBajaNueva(); if(!libre() || Cloud.q && Cloud.q.size) return;
    duNueva.et = ''; sessionStorage.setItem('du_nueva', hay); sessionStorage.setItem('du_vuelve', currentView); location.reload();
  }catch(e){}
}
document.addEventListener('visibilitychange', () => { if(!document.hidden) setTimeout(duNueva, 400); }); window.addEventListener('pageshow', e => { if(e.persisted) setTimeout(duNueva, 400); });

/* PANTALLA ACERCADA (2 ene, captura del usuario: todo se salía hacia la derecha y ni recargando se componía). En iPhone dos dedos acercan la página aunque diga maximum-scale=1, y Safari
   GUARDA ese acercamiento al recargar; solo una dirección nueva lo quita. Aquí: 1) no se deja acercar (también touch-action en vendo-duet.css y gesturestart en menus/m.js) y 2) si ya venía
   acercada, se abre sola derecha (?derecha=…, que se borra) y regresa a la misma sección. Los links de los clientes sí se pueden acercar. */
const duEsApp = () => vpCasa() === 'inicio' && !document.body.classList.contains('dm-mode');
document.addEventListener('gesturestart', e => { if(duEsApp()) e.preventDefault(); }, { passive:false });
function duDerecha(abriendo){
  const V = window.visualViewport, mal = () => duEsApp() && !document.hidden && V && V.scale > 1.02; if(!mal() || duDerecha.va) return; duDerecha.va = true;
  const m = document.querySelector('meta[name="viewport"]'), c = m.content; m.content = c.replace('maximum-scale=1', 'minimum-scale=1, maximum-scale=1, user-scalable=no');
  setTimeout(() => {
    m.content = c; duDerecha.va = false; if(!mal() || navigator.onLine === false) return; let t = 0; try{ t = +sessionStorage.getItem('du_derecha') || 0; }catch(e){}
    if(Date.now() - t < 20000 || /[?&](pago|seccion|stripe)=/.test(location.search) || /^#\w/.test(location.hash)) return;
    if(!abriendo && (!DU_NUEVA.includes(currentView) || (typeof cart !== 'undefined' && cart.length) || duSel || document.querySelector('.du-hj, .du-al, .du-menu, .du-pte, #modal-layer .modal-overlay') || /^(INPUT|TEXTAREA|SELECT)$/.test((document.activeElement || {}).tagName || ''))) return;
    try{ sessionStorage.setItem('du_derecha', Date.now()); }catch(e){ return; } location.replace(location.pathname + '?derecha=' + Date.now());
  }, 350);
}
if(/[?&]derecha=/.test(location.search)) try{ history.replaceState(history.state, '', location.pathname + location.hash); }catch(e){}
window.addEventListener('load', () => [60, 700, 1800].forEach(t => setTimeout(() => duDerecha(true), t))); window.addEventListener('pageshow', e => { if(e.persisted) setTimeout(duDerecha, 300); });
if(window.visualViewport) visualViewport.addEventListener('resize', () => { if(visualViewport.scale > 1.02){ clearTimeout(duDerecha.t); duDerecha.t = setTimeout(duDerecha, 400); } });
document.addEventListener('click', () => { if(window.visualViewport && visualViewport.scale > 1.02) setTimeout(duDerecha, 700); }, { passive:true });

/* ===== "Se acabó" (28 dic, lo pidió el usuario): lo que ve el Personal en lugar de Sucursales. Toca un producto y los clientes ya no lo pueden pedir (p.soldOut); al tocarlo otra vez, regresa. Se guarda al momento ===== */
function duAcaboPon(id, si){ const l = DB.getProducts(), p = l.find(x => x.id === id); if(!p) return; if(si) p.soldOut = true; else delete p.soldOut; DB.saveProducts(l); }
function duAcabo(){
  const m = duHoja('Se acabó', `${duPedBusca('Buscar')}<div class="du-hj-l"><div class="du-hj-m"></div></div>`, () => {}); if(!m) return; m.classList.add('du-sp', 'du-ac'); duPedQuieta(m); m.estado = () => ''; m.estado0 = '';
  const caja = m.querySelector('.du-hj-m'), b = m.querySelector('.du-sp-t input'), cats = DB.getCategories();
  const pinta = () => {
    const q = b.value.trim(), l = DB.getProducts().filter(p => p.active && (!q || saleMatches(p, q))), de = p => cats.some(c => c.id === p.category) ? p.category : '-';
    caja.innerHTML = '<p>Toca lo que se terminó. Tus clientes no lo podrán pedir hasta que lo vuelvas a tocar.</p>' + (cats.map(c => [c.id, c.name]).concat([['-', 'Sin categoría']]).map(([id, n]) => { const g = l.filter(p => de(p) === id); return g.length ? `<h3>${escapeHtml(n)}</h3>` + g.map(p => { const cero = !p.soldOut && stockInfo(p).level === 'out', no = p.soldOut || cero;
      return `<button type="button" class="du-sp-i${no ? ' no' : ''}" role="switch" aria-checked="${!no}" data-id="${escapeHtml(p.id)}"><span class="du-pr-foto">${p.image ? `<img src="${vpThumb(p.image)}" alt="" ${vpImgA(vpThumb(p.image))}>` : DU_SINF}</span><span class="du-pr-txt"><b>${vpNom(p.name)}</b></span><em>${p.soldOut ? 'Se acabó' : cero ? 'Sin existencias' : 'Sí hay'}</em></button>`; }).join('') : ''; }).join('') || `<p class="du-sp-n">${q ? 'No encontré ese producto' : 'Todavía no hay productos'}</p>`);
  };
  caja.onclick = e => {
    const f = e.target.closest('.du-sp-i'), p = f && DB.getProducts().find(x => x.id === f.dataset.id); if(!p) return;
    if(!p.soldOut && stockInfo(p).level === 'out') return toast('Ya está en cero', { subtitle:'Cambia sus existencias en Productos' });
    duAcaboPon(p.id, !p.soldOut); const y = m.querySelector('.du-hj-l').scrollTop; pinta(); m.querySelector('.du-hj-l').scrollTop = y; const t = caja.querySelector(`[data-id="${CSS.escape(p.id)}"] em`); if(t && !duCalma()) t.animate([{ transform:'scale(.8)', opacity:.4 }, { transform:'none', opacity:1 }], { duration:200, easing:'ease-out' }); renderBgKeepModal();
  };
  b.oninput = pinta; pinta();
}

/* ===== Descuentos en celular (28 dic, captura del usuario; PC sigue con Promociones). Se guardan en mesa_promos, con los mismos tipos de siempre: productos, tienda (%), 2x1, valor ($) y envio (gratis; el servidor lo aplica en vendo_promo_envio) ===== */
/* Iconos de Phosphor (phosphoricons.com, licencia MIT); el 2x1 va con sus letras. Textos propios: los de antes eran de Rappi */
const DU_DES = {
  productos:['Descuento en productos', 'En los platillos que elijas', '<svg style="color:#2B90FF" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true"><path d="M188,176l20-7.27V184a32,32,0,0,1-32,32H80a32,32,0,0,1-32-32V167.27L68,160l40,16,40-16Zm27.82-89.72C209.32,55.55,172.48,32,128,32S46.68,55.55,40.18,86.28A8,8,0,0,0,48.07,96H207.93A8,8,0,0,0,215.82,86.28Z" opacity="0.2"/><path d="M48.07,104H207.93a16,16,0,0,0,15.72-19.38C216.22,49.5,176,24,128,24S39.78,49.5,32.35,84.62A16,16,0,0,0,48.07,104ZM128,40c39.82,0,74.21,20.61,79.93,48H48.07L48,87.93C53.79,60.61,88.18,40,128,40ZM229.26,152.48l-41.13,15L151,152.57a8,8,0,0,0-5.94,0l-37,14.81L71,152.57a8,8,0,0,0-5.7-.09l-44,16a8,8,0,0,0,5.47,15L40,178.69V184a40,40,0,0,0,40,40h96a40,40,0,0,0,40-40v-9.67l18.73-6.81a8,8,0,1,0-5.47-15ZM200,184a24,24,0,0,1-24,24H80a24,24,0,0,1-24-24V172.88l11.87-4.32L105,183.43a8,8,0,0,0,5.94,0l37-14.81,37,14.81a8,8,0,0,0,5.7.09l9.27-3.37ZM16,128a8,8,0,0,1,8-8H232a8,8,0,0,1,0,16H24A8,8,0,0,1,16,128Z"/></svg>'],
  tienda:['Descuento en toda la tienda', 'En todo tu menú', '<svg style="color:#F2603C" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true"><path d="M224,96v16a32,32,0,0,1-64,0V96H96v16a32,32,0,0,1-64,0V96L46.34,45.8A8,8,0,0,1,54,40H202a8,8,0,0,1,7.69,5.8Z" opacity="0.2"/><path d="M231.69,93.81,217.35,43.6A16.07,16.07,0,0,0,202,32H54A16.07,16.07,0,0,0,38.65,43.6L24.31,93.81A7.94,7.94,0,0,0,24,96v16a40,40,0,0,0,16,32v72a8,8,0,0,0,8,8H208a8,8,0,0,0,8-8V144a40,40,0,0,0,16-32V96A7.94,7.94,0,0,0,231.69,93.81ZM54,48H202l11.42,40H42.61Zm98,56v8a24,24,0,0,1-48,0v-8ZM51.06,132.2A24,24,0,0,1,40,112v-8H88v8a24,24,0,0,1-35.12,21.26A7.88,7.88,0,0,0,51.06,132.2ZM200,208H56V151.2a40.57,40.57,0,0,0,8,.8,40,40,0,0,0,32-16,40,40,0,0,0,64,0,40,40,0,0,0,32,16,40.57,40.57,0,0,0,8-.8Zm16-96a24,24,0,0,1-11.07,20.2,8.08,8.08,0,0,0-1.8,1.05A24,24,0,0,1,168,112v-8h48Z"/></svg>'],
  '2x1':['2x1 & 3x2', 'Llevan más, pagan menos', '<b class="du-ds-l" style="color:#E5457B">2x1</b>'],
  valor:['Descuento en valor', 'Pesos menos en su pedido', '<svg style="color:#E59A00" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true"><path d="M240,132c0,19.88-35.82,36-80,36-19.6,0-37.56-3.17-51.47-8.44h0C146.76,156.85,176,142,176,124V96.72h0C212.52,100.06,240,114.58,240,132ZM176,84c0-19.88-35.82-36-80-36S16,64.12,16,84s35.82,36,80,36S176,103.88,176,84Z" opacity="0.2"/><path d="M184,89.57V84c0-25.08-37.83-44-88-44S8,58.92,8,84v40c0,20.89,26.25,37.49,64,42.46V172c0,25.08,37.83,44,88,44s88-18.92,88-44V132C248,111.3,222.58,94.68,184,89.57ZM232,132c0,13.22-30.79,28-72,28-3.73,0-7.43-.13-11.08-.37C170.49,151.77,184,139,184,124V105.74C213.87,110.19,232,122.27,232,132ZM72,150.25V126.46A183.74,183.74,0,0,0,96,128a183.74,183.74,0,0,0,24-1.54v23.79A163,163,0,0,1,96,152,163,163,0,0,1,72,150.25Zm96-40.32V124c0,8.39-12.41,17.4-32,22.87V123.5C148.91,120.37,159.84,115.71,168,109.93ZM96,56c41.21,0,72,14.78,72,28s-30.79,28-72,28S24,97.22,24,84,54.79,56,96,56ZM24,124V109.93c8.16,5.78,19.09,10.44,32,13.57v23.37C36.41,141.4,24,132.39,24,124Zm64,48v-4.17c2.63.1,5.29.17,8,.17,3.88,0,7.67-.13,11.39-.35A121.92,121.92,0,0,0,120,171.41v23.46C100.41,189.4,88,180.39,88,172Zm48,26.25V174.4a179.48,179.48,0,0,0,24,1.6,183.74,183.74,0,0,0,24-1.54v23.79a165.45,165.45,0,0,1-48,0Zm64-3.38V171.5c12.91-3.13,23.84-7.79,32-13.57V172C232,180.39,219.59,189.4,200,194.87Z"/></svg>'],
  envio:['Envío gratis', 'Tú pagas la entrega', '<svg style="color:#12A594" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true"><path d="M131,168H8a48,48,0,0,1,32-45.27V96h64Z" opacity="0.2"/><path d="M216,128a39.3,39.3,0,0,0-6.27.5L175.49,37.19A8,8,0,0,0,168,32H136a8,8,0,0,0,0,16h26.46l32.3,86.13a40.13,40.13,0,0,0-18,25.87H136.54l-25-66.81A8,8,0,0,0,104,88H24a8,8,0,0,0,0,16h8v13.39A56.12,56.12,0,0,0,0,168a8,8,0,0,0,8,8h8.8a40,40,0,0,0,78.4,0h81.6A40,40,0,1,0,216,128ZM56,192a24,24,0,0,1-22.62-16H78.62A24,24,0,0,1,56,192ZM16.81,160a40.07,40.07,0,0,1,25.86-29.73A8,8,0,0,0,48,122.73V104H98.46l21,56ZM216,192a24,24,0,0,1-15.43-42.36l7.94,21.17a8,8,0,0,0,15-5.62L215.55,144H216a24,24,0,0,1,0,48Z"/></svg>']
};
{ const antes = EXTRA_VIEWS.promos; EXTRA_VIEWS.promos = function(){
  if(vpCasa() !== 'inicio') return antes.apply(this, arguments); if(!isOwner()) return duCuentaHTML();
  const l = promosList().filter(p => p && PROMO_TIPOS[p.type]);
  if(!l.length) return `<section class="du-cli-0 du-ds-0"><h2>Crea tu primer descuento</h2><p>Crea promociones con ofertas y descuentos</p><button type="button" onclick="duDesTipos()">${duTr('<path d="M12 5v14M5 12h14"/>')}Crear descuento</button></section>`;
  const O = { activas:0, comenzar:1, inactivas:2 }, est = p => { const e = promoEstado(p); return e === 'activas' ? 'Activo' : e === 'comenzar' ? 'Por comenzar' : p.end && p.end < promoHoy() ? 'Terminó' : 'Apagado'; };
  return `<section class="du-cta du-ds"><div class="du-ng-c du-us-g">${l.slice().sort((a, b) => O[promoEstado(a)] - O[promoEstado(b)] || String(b.createdAt || '').localeCompare(String(a.createdAt || ''))).map(p => `<button type="button" onclick="duDesForma('${p.type}', '${escapeHtml(p.id)}')"><i class="du-ds-i">${DU_DES[p.type][2]}</i><span class="t"><b>${escapeHtml(String(p.name || '').trim() || DU_DES[p.type][0])}</b><small>${escapeHtml(promoDetalle(p))}</small>${p.end || promoEstado(p) === 'comenzar' ? `<small>${escapeHtml(p.end ? promoFechasTxt(p) : 'Empieza el ' + promoFecha(p.start))}</small>` : ''}</span><u class="${promoEstado(p) === 'activas' ? 'si' : ''}">${est(p)}</u></button>`).join('')}</div></section>`;
}; }
function duDesTipos(){
  const m = duHoja('¿Qué quieres ofrecer?', `<div class="du-hj-l"><div class="du-hj-m du-ds-t">${Object.keys(DU_DES).map(k => `<button type="button" data-k="${k}"><i class="du-ds-i">${DU_DES[k][2]}</i><span><b>${DU_DES[k][0]}</b><small>${DU_DES[k][1]}</small></span>${DU_PF_IC.fl}</button>`).join('')}</div></div>`, () => {}); if(!m) return;
  m.querySelectorAll('.du-ds-t button').forEach(b => b.onclick = () => duDesForma(b.dataset.k, '', m));
}
function duDesForma(k, id, tipos){
  const p = id ? promosList().find(x => x.id === id) : null, d = Object.assign({ type:k, mode:'2x1', value:'', min:'', productIds:[], start:promoHoy(), end:'', paused:false }, p ? JSON.parse(JSON.stringify(p)) : null), conProd = k === 'productos' || k === '2x1';
  const seg = (n, l, va) => `<div class="du-ds-s" role="radiogroup" aria-label="${n}">${l.map(([v, t]) => `<button type="button" role="radio" data-v="${v}" aria-checked="${v === va}">${t}</button>`).join('')}</div>`;
  const html = (k === '2x1' ? seg('Tipo', [['2x1', '2x1'], ['3x2', '3x2']], d.mode) : '')
    + (['productos', 'tienda', 'valor'].includes(k) ? duPedCaja('Descuento', 'val', d.value, DU_NUM, { antes:'<i data-s></i>' }) : '')
    + (conProd ? `<button type="button" class="du-ds-b" data-p><span>Productos</span><b></b>${DU_PF_IC.fl}</button>` : '')
    + (['tienda', 'valor', 'envio'].includes(k) ? duPedCaja('Compra mínima (opcional)', 'min', d.min, DU_NUM, { antes:'<i>$</i>' }) : '')
    + duPedCaja('Nombre (opcional)', 'nom', d.name, 'type="text" maxlength="40" autocomplete="off" autocapitalize="sentences"')
    + `<button type="button" class="du-ds-b" data-f><span>Fechas</span><b></b>${icon('calendar')}</button>`
    + (k === 'envio' ? `<p class="du-cn">Se aplica solo en los pedidos a domicilio de tu tienda digital.</p>` : '')
    + (p ? `<button type="button" class="du-ds-x">Eliminar descuento</button>` : '');
  const ex = () => JSON.stringify([d.type, d.mode, d.productIds, d.start, d.end]);
  const m = duPedHoja(p ? 'Editar descuento' : DU_DES[k][0], html, I => {
    const n = c => I(c) ? Math.max(0, Number(I(c).value) || 0) : 0, v = n('val'), pct = d.type === 'tienda' || d.type === 'productos', mal = t => { toast(t); return false; };
    if(I('val') && !v) return mal('Escribe el descuento'); if(pct && v > 100) return mal('No puede pasar de 100%'); if(conProd && !d.productIds.length) return mal('Elige al menos un producto');
    const l = promosList(), x = Object.assign({}, p || { id:uid('prm'), createdAt:new Date().toISOString() }, { type:d.type, mode:d.mode, productIds:d.productIds, value:I('val') ? v : '', min:n('min') || '', name:I('nom').value.trim(), start:d.start || promoHoy(), end:d.end || '', paused:false }), i = l.findIndex(y => y.id === x.id);
    if(i < 0) l.push(x); else l[i] = x; promosSave(l); if(tipos) tipos.cierra(); render(); toast(p ? 'Descuento guardado' : 'Descuento creado');
  }, '', true); if(!m) return;
  const pinta = () => { const s = m.querySelector('[data-s]'); if(s){ s.textContent = d.type === 'valor' ? '$' : '%'; } m.querySelector('[data-f] b').textContent = d.end ? `${promoFecha(d.start || promoHoy())} al ${promoFecha(d.end)}` : (d.start || '') <= promoHoy() ? 'Desde hoy' : 'Desde el ' + promoFecha(d.start); const b = m.querySelector('[data-p] b'), n = d.productIds.filter(z => findProduct(z)).length; if(b) b.textContent = n ? n + (n === 1 ? ' elegido' : ' elegidos') : 'Elegir'; m.querySelectorAll('.du-ds-s button').forEach(z => z.setAttribute('aria-checked', z.dataset.v === d.mode)); m.extra = ex(); };
  m.querySelectorAll('.du-ds-s button').forEach(z => z.onclick = () => { d.mode = z.dataset.v; pinta(); m.toco(); });
  m.querySelector('[data-f]').onclick = () => duSinTecla(() => { const hoy = promoHoy(), de = d.start && d.start < hoy ? d.start : hoy; duEsCal('rango', f => { d.start = f.from; d.end = f.to; pinta(); m.toco(); }, { titulo:'¿Qué días aplica?', a:d.start || hoy, b:d.end || '', desde:de }); });
  const b = m.querySelector('[data-p]'); if(b) b.onclick = () => duSinTecla(() => duDesProd(d.productIds, l => { d.productIds = l; pinta(); m.toco(); }));
  const x = m.querySelector('.du-ds-x'); if(x) x.onclick = () => duAlerta('¿Eliminar este descuento?', 'Tus clientes ya no lo verán.', 'Eliminar', () => { promosSave(promosList().filter(y => y.id !== id)); m.cierra(); render(); toast('Descuento eliminado'); });
  pinta(); m.estado0 = m.estado();
  /* Nuevo: "Crear descuento" arriba desde que entra (lo pidió el usuario); sin interruptor de activo ni Eliminar, eso solo al editar */
  if(!p){ m.classList.add('du-ds-n'); m.querySelector('header h2').textContent = { productos:'Productos', tienda:'Tienda', valor:'Valor' }[k] || DU_DES[k][0]; m.toco = () => {}; const o = m.querySelector('header .ok'); o.textContent = 'Crear descuento'; o.hidden = false; }
}
/* Los productos del descuento: misma lista con palomitas que en Crear pedido */
function duDesProd(va, listo){
  const items = DB.getProducts().filter(p => p.active || va.includes(p.id)), si = new Set(va.filter(z => items.some(p => p.id === z)));
  const m = duHoja('Productos', `${duPedBusca('Buscar')}<div class="du-hj-l"><div class="du-hj-m"></div></div>`, () => listo([...si]), true); if(!m) return; m.classList.add('du-sp'); duPedQuieta(m); m.estado = () => [...si].sort().join(); m.estado0 = m.estado();
  const caja = m.querySelector('.du-hj-m'), b = m.querySelector('.du-sp-t input');
  const pinta = () => { const q = b.value.trim(), l = items.filter(p => !q || saleMatches(p, q)); caja.innerHTML = l.map(p => `<button type="button" class="du-sp-i" role="checkbox" aria-checked="${si.has(p.id)}" data-id="${escapeHtml(p.id)}"><i class="du-sl${si.has(p.id) ? ' si' : ''}">${DU_PIC.si}</i><span class="du-pr-foto">${p.image ? `<img src="${vpThumb(p.image)}" alt="" ${vpImgA(vpThumb(p.image))}>` : DU_SINF}</span><span class="du-pr-txt"><b>${vpNom(p.name)}</b><small>${hasSizes(p) ? 'Desde ' : ''}${formatMoney(duPrecio(p))}</small></span></button>`).join('') || `<p class="du-sp-n">${items.length ? 'No encontré ese producto' : 'Todavía no tienes productos'}</p>`; };
  caja.onclick = e => { const f = e.target.closest('.du-sp-i'); if(!f) return; const z = f.dataset.id, v = !si.has(z), c = f.firstElementChild; v ? si.add(z) : si.delete(z); f.setAttribute('aria-checked', v); c.classList.toggle('si', v); if(v && !duCalma()) c.animate([{ transform:'scale(.7)' }, { transform:'none' }], { duration:180, easing:'ease-out' }); m.toco(); };
  b.oninput = pinta; pinta();
}

/* Las imágenes salen YA, no "cargando" (30 dic, lo reportó el usuario en iPhone): con la app abierta y quieta se hacen las miniaturas de sus productos, así al entrar ya están en el celular.
   Con el ahorro de datos del celular, no */
function duAdelanta(){
  if(vpCasa() !== 'inicio' || document.body.classList.contains('dm-mode') || !AUTH.isLogged() || (navigator.connection || {}).saveData) return; const prod = DB.getProducts();
  prod.forEach(p => { if(p.image) vpThumb(p.image); });
}
{ const listo = () => document.documentElement.classList.contains('du-carga') || !AUTH.isLogged() ? setTimeout(listo, 700) : setTimeout(() => { try{ duAdelanta(); }catch(e){} }, 900); if(document.readyState === 'complete') listo(); else window.addEventListener('load', listo); }
