/* =========================================================
   EatShop · copia de la app en el aparato

   CELULAR (28 dic 2026, lo pidió el usuario: con datos o mal internet tardaba mucho): abre AL INSTANTE con la copia guardada y la
   versión nueva se baja por detrás. Solo reemplaza a la copia cuando ya bajó COMPLETA (la página y su código), así nunca queda a medias;
   entonces se le avisa a la app ('nueva') y ella se recarga cuando no se está usando (duNueva en vendo-duet.js).
   PC y tablet: como siempre, todo del servidor; la copia solo si no hay internet.

   Supabase, Stripe y todo lo que no es de vendoplusoficial.com pasa directo: nunca se guarda ni se toca (menos las fotos de productos).
========================================================= */
const CACHE = 'vp-app-v2';            /* no cambiar: cambiarlo borra la copia */
const CEL = /Android.+Mobile|iPhone|iPod/i.test(self.navigator.userAgent);
const BASE = ['./', './vendor/supabase-2.119.0.js',
  './img/auth-carta.webp?v=1',
  './img/auth-clave.webp?v=1',
  './img/auth-codigo.webp?v=1',
  './img/auth-fondo-h.webp?v=1',
  './img/auth-fondo-v.webp?v=1',
  './img/inicio-fondo-h.webp?v=1',
  './img/inicio-fondo-v.webp?v=1',
  './img/auth-login.webp?v=1',
  './img/auth-nip.webp?v=1',
  './img/auth-usuarios.webp?v=1',
  './img/bolsa-pedido.webp?v=1',
  './img/fundador.jpg?v=1',
  './img/mercadopago.webp?v=1',
  './img/promo-menu-h.webp?v=4',
  './img/promo-menu-v.webp?v=4',
  './img/stripe-conectar.webp?v=4',
  './img/stripe-menu.webp?v=2',
  './img/stripe-saldo.webp?v=1',
  './img/stripe-nfc.webp?v=1',
  './img/premium-corona.webp?v=1',
  './img/premium-corona-icono.webp?v=1',
  './img/premium-menu.webp?v=2',
  './img/premium-escaner.webp?v=1',
  './img/premium-stats.webp?v=1',
  './img/premium-usuarios.webp?v=1',
  './img/menu-digital-intro.webp?v=1'
];

self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil((async () => {
    const c = await caches.open(CACHE);
    /* Celular: la página se guarda SOLO cuando ya bajó todo su código (revisa). Antes se guardaba primero la página: con mala señal quedaba a medias y la app se quedaba en blanco */
    if (CEL) { await revisa(self.registration.scope); return; }
    await Promise.all(BASE.map(u => c.add(u).catch(() => {})));
    /* La página guardada trae consigo sus archivos desde el primer momento */
    const pag = await c.match('./');
    if (pag) await guardarLoQuePide(c, pag);
  })());
});

self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    const ks = await caches.keys();
    await Promise.all(ks.filter(k => k.indexOf('vp-app-') === 0 && k !== CACHE).map(k => caches.delete(k)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || req.headers.has('range')) return;
  let url;
  try { url = new URL(req.url); } catch (x) { return; }
  /* Fotos de productos en la nube (Supabase Storage, bucket "fotos"): su nombre es la
     huella de la foto, nunca cambian. Se guardan en el aparato y se sirven de la copia,
     así se ven aunque no haya internet (celular, tablet y PC). */
  if (/\/storage\/v1\/object\/public\/fotos\//.test(url.pathname) && /supabase\.co$/.test(url.hostname)) {
    e.respondWith(fotoNube(req));
    return;
  }
  if (url.origin !== self.location.origin) return;
  /* duet/ = el inicio de sesión. Celular: también abre con su copia; sus letras y dibujos, de la copia (lo que no lleva ?v= se revisa por detrás) */
  if (url.pathname.indexOf('/duet/') >= 0) {
    if (/\.woff2$/.test(url.pathname) || (url.searchParams.has('v') && (CEL || /\.webp$/.test(url.pathname)))) e.respondWith(primeroCopia(req));
    else if (/\.webp$/.test(url.pathname)) e.respondWith(copiaYRevisa(e, req));
    else if (CEL && req.mode === 'navigate') e.respondWith(paginaCel(e, req));
    return;
  }
  /* Los diseños de muestra (menus/dNN.html) van en un cuadro: del servidor, y la copia sin internet. No son la app: no avisan 'nueva' */
  if (url.pathname.indexOf('/menus/') >= 0 && /\.html$/.test(url.pathname)) { e.respondWith(redOCopia(req)); return; }
  if (req.mode === 'navigate') { e.respondWith(pagina(e, req)); return; }
  /* Fotos, librería fija y el código publicado en app/<huella>.js: nunca cambian
     (si cambia el contenido, cambia el nombre), así que la copia primero */
  if (url.pathname.indexOf('/vendor/') >= 0 || url.pathname.indexOf('/app/') >= 0 || /\.(png|svg|ico|webp|jpe?g|gif|woff2?)$/i.test(url.pathname)) {
    e.respondWith(primeroCopia(req));
    return;
  }
  /* Celular: el código con ?v= no cambia (si cambia, cambia el número): la copia primero */
  if (CEL && url.searchParams.has('v') && /\.(js|css)$/i.test(url.pathname)) { e.respondWith(primeroCopia(req)); return; }
  /* Código de la app: del servidor; la copia solo si no hay internet */
  if (/\.(js|css|json|webmanifest)$/i.test(url.pathname)) e.respondWith(redOCopia(req));
});

/* Con datos es normal que una descarga se corte: se insiste antes de darse por vencido */
async function baja(req, op) {
  for (let i = 0; ; i++) {
    try { return await fetch(req, op); } catch (x) { if (i >= 3) throw x; await new Promise(ok => setTimeout(ok, [300, 900, 2000][i])); }
  }
}
const IGUAL = { ignoreVary: true };
const sirve = r => r && r.ok && r.type === 'basic' && !r.redirected;

/* Guarda los archivos con versión que pide la página (para cuando no haya internet) */
async function guardarLoQuePide(cache, resp) {
  try {
    const html = await resp.text();
    const urls = new Set();
    const re = /["'(]((?!https?:|\/\/|data:)[^"'()\s<>]+\?v=[^"'()\s<>]+)["')]/g;
    let m;
    while ((m = re.exec(html))) urls.add(new URL(m[1], self.registration.scope).href);
    await Promise.all([...urls].map(async u => {
      if (await cache.match(u)) return;
      try { const r = await fetch(u); if (sirve(r)) await cache.put(u, r); } catch (x) {}
    }));
    /* Los app/<huella>.js que la página ya no pide (de versiones pasadas) se borran */
    for (const k of await cache.keys()) {
      if (new URL(k.url).pathname.indexOf('/app/') >= 0 && !urls.has(k.url)) await cache.delete(k);
    }
  } catch (x) {}
}

/* Celular: baja el código que pide esa página (las imágenes no: esas se piden al verlas). false = algo no bajó */
async function codigoDe(cache, html, base) {
  const urls = new Set(), re = /["'(]((?!https?:|\/\/|data:)[^"'()\s<>]+\.(?:js|css)\?v=[^"'()\s<>]+)["')]/g;
  let m;
  while ((m = re.exec(html))) urls.add(new URL(m[1], base || self.registration.scope).href);
  const lib = html.match(/vendor\/[\w.-]+\.js/); if (lib) urls.add(new URL(lib[0], self.registration.scope).href);      /* la librería va sin ?v= */
  const bien = await Promise.all([...urls].map(async u => {
    if (await cache.match(u, IGUAL)) return true;
    try { const r = await baja(u); if (!sirve(r)) return false; await cache.put(u, r); return true; } catch (x) { return false; }
  }));
  return bien.every(Boolean) && urls;
}
/* ¿Hay versión nueva? El navegador solo pregunta si cambió (no gasta datos si está igual). Se guarda hasta que está completa */
const revisando = {};
function revisa(clave) {
  return revisando[clave] || (revisando[clave] = (async () => {
    try {
      const cache = await caches.open(CACHE), r = await baja(clave, { cache: 'no-cache' });
      if (!sirve(r)) return false;
      const html = await r.clone().text(), vieja = await cache.match(clave, IGUAL);
      if (vieja && await vieja.text() === html) return false;
      const urls = await codigoDe(cache, html, clave);
      if (!urls) return false;
      await cache.put(clave, r);
      /* fuera lo de versiones pasadas */
      if (new URL(clave).pathname === new URL(self.registration.scope).pathname) for (const k of await cache.keys()) {
        const u = new URL(k.url);
        if ((/\.(js|css)$/.test(u.pathname) && !/\/(vendor|duet|menus)\//.test(u.pathname) && !urls.has(k.url)) || (u.search && u.origin + u.pathname === clave)) await cache.delete(k);
      }
      else for (const k of await cache.keys()) { const u = new URL(k.url); if (/\/duet\/[^/]+\.(js|css)$/.test(u.pathname) && /\/duet\/$/.test(clave) && !urls.has(k.url)) await cache.delete(k); }
      return !!vieja;
    } catch (x) { return false; }
  })().finally(() => { delete revisando[clave]; }));
}
self.addEventListener('message', e => {
  if (e.data === 'revisa') e.waitUntil(revisa(self.registration.scope).then(() => { if (e.ports[0]) e.ports[0].postMessage('ya'); }));
});

async function paginaCel(e, req) {
  const u = new URL(req.url), clave = u.origin + u.pathname, cache = await caches.open(CACHE), copia = await cache.match(clave, IGUAL);
  if (copia) {
    e.waitUntil(revisa(clave).then(async hay => {
      if (hay) (await self.clients.matchAll({ type: 'window' })).forEach(c => c.postMessage('nueva'));
    }));
    return copia;
  }
  try {
    const r = await baja(clave, { cache: 'no-cache' });      /* la de ahorita: una guardada de hace minutos pide código que ya no existe */
    if (sirve(r)) { const otra = r.clone(); e.waitUntil((async () => { const g = otra.clone(); if (await codigoDe(cache, await otra.text(), clave)) await cache.put(clave, g); })().catch(() => {})); }
    return r;
  } catch (err) {
    return (await cache.match(self.registration.scope)) || Promise.reject(err);
  }
}

async function pagina(e, req) {
  if (CEL) return paginaCel(e, req);
  const cache = await caches.open(CACHE);
  try {
    const r = await fetch(req);
    if (sirve(r)) {
      cache.put(req, r.clone()).catch(() => {});
      e.waitUntil(guardarLoQuePide(cache, r.clone()));
    }
    return r;
  } catch (err) {
    return (await cache.match(req)) || (await cache.match(req, { ignoreSearch:true })) || (await cache.match('./')) || Promise.reject(err);
  }
}

async function redOCopia(req) {
  const cache = await caches.open(CACHE);
  try {
    const r = await fetch(req);
    if (sirve(r)) cache.put(req, r.clone()).catch(() => {});
    return r;
  } catch (err) {
    return (await cache.match(req)) || (await cache.match(req, { ignoreSearch:true })) || Promise.reject(err);
  }
}

async function primeroCopia(req) {
  const cache = await caches.open(CACHE);
  const copia = await cache.match(req, IGUAL);
  if (copia) return copia;
  const r = await baja(req);
  if (sirve(r)) cache.put(req, r.clone()).catch(() => {});
  return r;
}
async function copiaYRevisa(e, req) {
  const cache = await caches.open(CACHE), copia = await cache.match(req, IGUAL);
  const nueva = baja(req, copia ? { cache: 'no-cache' } : undefined).then(r => { if (sirve(r)) return cache.put(req, r.clone()).then(() => r, () => r); return r; });
  if (!copia) return nueva;
  e.waitUntil(nueva.catch(() => {})); return copia;
}

/* Fotos de la nube: copia primero; si no está, se baja (con CORS, para que no quede
   "opaca" y no ocupe de más) y se guarda en su propia caja "vp-fotos-v1". */
const FOTOS = 'vp-fotos-v1';
async function fotoNube(req) {
  const cache = await caches.open(FOTOS);
  const copia = await cache.match(req.url);
  if (copia) return copia;
  try {
    const r = await fetch(req.url, { mode: 'cors', credentials: 'omit' });
    if (r && r.ok) cache.put(req.url, r.clone()).catch(() => {});
    return r;
  } catch (err) {
    return fetch(req);
  }
}

/* Tocar la notificación de un pedido regresa a la app abierta */
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(l => (l[0] ? l[0].focus() : self.clients.openWindow('./'))));
});
