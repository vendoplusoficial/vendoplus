/* Portadas de los esqueletos: una foto de CADA documento de czEq (vendo-crea.js) tal como se ve por dentro, para que la portada y el diseño siempre sean iguales.
   Escribe menus/t/e0.webp, e1.webp… y, en vendo-crea.js, CZ_TR: en dónde va cada pieza (en % de la imagen), que son las que vuelan en "Armando tu esqueleto".
   Uso (desde la raíz):  node marca/creador/esqueletos.js   · Si cambian, sube el ?v= de czPo en vendo-crea.js */
const http = require('http'), fs = require('fs'), path = require('path'), { chromium } = require('playwright');
const R = path.resolve(__dirname, '../..'), T = { '.html':'text/html', '.js':'text/javascript', '.css':'text/css', '.woff2':'font/woff2', '.webp':'image/webp' };
const W = 393, H = 700;
/* en la portada NO hay letras ni iconos, solo las fotos: cada renglón es una barra (negra lo fuerte, gris lo demás, blanca sobre foto) y cada icono un cuadrito (lo pidió el usuario) */
const BARRAS = () => {
  const B = [], sc = cap().el || document.querySelector('#app'), lum = c => { const m = (c.match(/[\d.]+/g) || [0, 0, 0]).map(Number); return m[3] === 0 ? null : (m[0] * .3 + m[1] * .59 + m[2] * .11); }, fondo = e => { for(; e && e.nodeType === 1; e = e.parentElement){ const l = lum(getComputedStyle(e).backgroundColor); if(l !== null) return l; } return 255; };
  const w = document.createTreeWalker(sc, NodeFilter.SHOW_TEXT); let t;
  while(t = w.nextNode()){ if(!t.data.trim()) continue; const e = t.parentElement, cs = getComputedStyle(e), z = parseFloat(cs.fontSize), r = document.createRange(); r.selectNodeContents(t); const l = lum(cs.color), bt = e.closest('button'), osc = bt && fondo(e) < 90; for(const q of r.getClientRects()) if(q.width > 3) B.push([e, q.left, q.top + q.height / 2 - z * .28, q.width, z * .56, osc ? null : l > 200 ? '#fff' : l < 60 && +cs.fontWeight >= 500 ? '#242424' : '#d3d3d8', 99]); }
  sc.querySelectorAll('input').forEach(e => { const q = e.getBoundingClientRect(); B.push([e, q.left + 4, q.top + q.height / 2 - 5, 74, 10, '#d3d3d8', 99]); e.style.opacity = 0; });
  sc.querySelectorAll('.ef').forEach(e => { const q = e.getBoundingClientRect(); if(q.width < 40){ B.push([e, q.left + 2, q.top + 2, q.width - 4, q.height - 4, '#d3d3d8', 5]); e.style.opacity = 0; } });
  sc.querySelectorAll('svg').forEach(e => { if(e.closest('.ef, .el')) return; const q = e.getBoundingClientRect(), b = Math.min(q.width, q.height) * .8; if(b > 3 && fondo(e.parentElement) > 90) B.push([e, q.left + (q.width - b) / 2, q.top + (q.height - b) / 2, b, b, '#d3d3d8', 5]); });
  const o = document.createElement('style'); o.id = 'zba'; o.textContent = '#app *{color:transparent!important;text-shadow:none!important}#app .ce:not(.el) svg, #app :not(.ce) > svg{opacity:0!important}'; document.head.append(o);
  const ca = document.createElement('div'); ca.id = 'zbb'; ca.style.cssText = 'position:fixed;inset:0;z-index:999;pointer-events:none'; const fijo = (e, x, y) => { const a = document.elementFromPoint(x, y); return !a || a === e || e.contains(a) || a.contains(e); };
  for(const [e, x, y, an, al, c, r] of B){ if(!c || y > innerHeight || x > innerWidth || !fijo(e, Math.min(innerWidth - 2, x + an / 2), Math.min(innerHeight - 2, y + al / 2))) continue; const i = document.createElement('i'); i.style.cssText = `position:absolute;left:${x}px;top:${y}px;width:${an}px;height:${al}px;background:${c};border-radius:${r}px`; ca.append(i); }
  document.body.append(ca);
};
http.createServer((q, s) => { try{ const f = path.join(R, decodeURIComponent(q.url.split('?')[0])); s.writeHead(200, { 'content-type':T[path.extname(f)] || 'application/octet-stream' }); s.end(fs.readFileSync(f)); }catch(e){ s.writeHead(404); s.end(); } }).listen(0, '127.0.0.1', async function(){
  const u = `http://127.0.0.1:${this.address().port}/`, V = path.join(R, 'vendo-crea.js'), src = fs.readFileSync(V, 'utf8'), EQ = src.slice(src.indexOf('const czEq = '), src.indexOf('/* dónde va cada pieza de su portada'));
  const b = await chromium.launch(), c = await b.newContext({ viewport:{ width:W, height:H }, deviceScaleFactor:1.3, hasTouch:true, isMobile:true, reducedMotion:'reduce' }), p = await c.newPage(), TR = []; p.on('pageerror', e => console.log('ERR', e.message));
  await p.goto(u + 'menus/crea.html'); await p.waitForFunction(() => window.CR && CR.listo);
  await p.evaluate(x => { window.EQ = (0, eval)('(()=>{const czC=o=>o===undefined?o:JSON.parse(JSON.stringify(o));' + x + ';return czEq})()'); }, EQ);
  for(let i = 0; i < await p.evaluate(() => EQ.length); i++){
    await p.evaluate(async i => { MENU.neg({}); await CR.pon(EQ[i].d()); cap().sc.scrollTop = 0; }, i); await p.waitForTimeout(250);
    await p.evaluate(async () => { await document.fonts.ready; await Promise.all([...document.images].map(m => m.decode().catch(() => {}))); });
    TR.push(await p.evaluate(([W, H]) => { const o = [], s = cap().sc, v = new Set(); s.querySelectorAll('.ce, .ck, .ckf, .cti > *, .cbu, .pub .ca, .pub .pfo, .pub .pac, .pub .ptx, .ct:not(.pub)').forEach(e => { if(e.matches('.ce') && e.querySelector('.cbu')) return; const r = e.getBoundingClientRect(), x = Math.max(0, r.left - 1), y = Math.max(0, r.top - 1), x2 = Math.min(W, r.right + 1), y2 = Math.min(H, r.bottom + 1); if(x2 - x < 6 || y2 - y < 6) return; const q = [x / W * 100, y / H * 100, (x2 - x) / W * 100, (y2 - y) / H * 100].map(n => Math.round(n * 10) / 10), k = q.join(); if(!v.has(k)){ v.add(k); o.push(q); } }); return o.slice(0, 20); }, [W, H]));
    await p.evaluate(BARRAS);
    const png = (await p.screenshot()).toString('base64'), w = await c.newPage(), web = await w.evaluate(async x => { const m = new Image(); m.src = 'data:image/png;base64,' + x; await m.decode(); const k = document.createElement('canvas'); k.width = m.width; k.height = m.height; k.getContext('2d').drawImage(m, 0, 0); return k.toDataURL('image/webp', .74).split(',')[1]; }, png); await w.close(); await p.evaluate(() => { document.getElementById('zba').remove(); document.getElementById('zbb').remove(); });
    const B = Buffer.from(web, 'base64'); fs.writeFileSync(path.join(R, `menus/t/e${i}.webp`), B); console.log(i, TR[i].length, 'piezas', Math.round(B.length / 1024) + ' KB');
  }
  fs.writeFileSync(V, src.replace(/\/\*TR\*\/[\s\S]*?\/\*FIN\*\//, () => '/*TR*/' + JSON.stringify(TR) + '/*FIN*/')); await b.close(); process.exit();
});
