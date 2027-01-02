/* Portadas de los esqueletos: una foto de CADA documento de czEq (vendo-crea.js) tal como se ve por dentro, para que la portada y el diseño siempre sean iguales.
   Escribe menus/t/e0.webp, e1.webp… y, en vendo-crea.js, CZ_TR: en dónde va cada pieza (en % de la imagen), que son las que vuelan en "Armando tu esqueleto".
   Uso (desde la raíz):  node marca/creador/esqueletos.js   · Si cambian, sube el ?v= de czPo en vendo-crea.js */
const http = require('http'), fs = require('fs'), path = require('path'), { chromium } = require('playwright');
const R = path.resolve(__dirname, '../..'), T = { '.html':'text/html', '.js':'text/javascript', '.css':'text/css', '.woff2':'font/woff2', '.webp':'image/webp' };
const NOM = ['Sobremesa', 'domingo.brunch', 'La Esquina', 'Ay Chihuahua', 'Aurelia', 'Hanami', 'Aurelia', 'Café Lunar', 'Hanami', 'Café Lunar', 'Ay Chihuahua', 'La Esquina', 'Sobremesa'], W = 393, H = 700;
http.createServer((q, s) => { try{ const f = path.join(R, decodeURIComponent(q.url.split('?')[0])); s.writeHead(200, { 'content-type':T[path.extname(f)] || 'application/octet-stream' }); s.end(fs.readFileSync(f)); }catch(e){ s.writeHead(404); s.end(); } }).listen(0, '127.0.0.1', async function(){
  const u = `http://127.0.0.1:${this.address().port}/`, V = path.join(R, 'vendo-crea.js'), src = fs.readFileSync(V, 'utf8'), EQ = src.slice(src.indexOf('const czEq = '), src.indexOf('/* dónde va cada pieza de su portada'));
  const b = await chromium.launch(), c = await b.newContext({ viewport:{ width:W, height:H }, deviceScaleFactor:1.3, hasTouch:true, isMobile:true, reducedMotion:'reduce' }), p = await c.newPage(), TR = []; p.on('pageerror', e => console.log('ERR', e.message));
  await p.goto(u + 'menus/crea.html'); await p.waitForFunction(() => window.CR && CR.listo);
  await p.evaluate(x => { window.EQ = (0, eval)('(()=>{const czC=o=>o===undefined?o:JSON.parse(JSON.stringify(o));' + x + ';return czEq})()'); }, EQ);
  for(let i = 0; i < await p.evaluate(() => EQ.length); i++){
    await p.evaluate(async ([i, n]) => { MENU.neg({ nombre:n }); await CR.pon(EQ[i].d()); cap().sc.scrollTop = 0; }, [i, NOM[i] || 'Sobremesa']); await p.waitForTimeout(250);
    await p.evaluate(async () => { await document.fonts.ready; await Promise.all([...document.images].map(m => m.decode().catch(() => {}))); });
    TR.push(await p.evaluate(([W, H]) => { const o = [], s = cap().sc, v = new Set(); s.querySelectorAll('.ce, .ck, .cti > *, .cbu, .pub .ca, .pub .pfo, .pub .pac, .pub .ptx, .ct:not(.pub)').forEach(e => { if(e.matches('.ce') && e.querySelector('.cbu')) return; const r = e.getBoundingClientRect(), x = Math.max(0, r.left - 1), y = Math.max(0, r.top - 1), x2 = Math.min(W, r.right + 1), y2 = Math.min(H, r.bottom + 1); if(x2 - x < 6 || y2 - y < 6) return; const q = [x / W * 100, y / H * 100, (x2 - x) / W * 100, (y2 - y) / H * 100].map(n => Math.round(n * 10) / 10), k = q.join(); if(!v.has(k)){ v.add(k); o.push(q); } }); return o.slice(0, 20); }, [W, H]));
    const png = (await p.screenshot()).toString('base64'), w = await c.newPage(), web = await w.evaluate(async x => { const m = new Image(); m.src = 'data:image/png;base64,' + x; await m.decode(); const k = document.createElement('canvas'); k.width = m.width; k.height = m.height; k.getContext('2d').drawImage(m, 0, 0); return k.toDataURL('image/webp', .74).split(',')[1]; }, png); await w.close();
    const B = Buffer.from(web, 'base64'); fs.writeFileSync(path.join(R, `menus/t/e${i}.webp`), B); console.log(i, NOM[i], TR[i].length, 'piezas', Math.round(B.length / 1024) + ' KB');
  }
  fs.writeFileSync(V, src.replace(/\/\*TR\*\/[\s\S]*?\/\*FIN\*\//, () => '/*TR*/' + JSON.stringify(TR) + '/*FIN*/')); await b.close(); process.exit();
});
