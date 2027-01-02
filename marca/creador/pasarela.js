/* Los menús que pasan en el acceso (duet/) y en "Prepara tu tienda": esqueletos del creador con nombres, descripciones y colores INVENTADOS, solo de muestra (en Elige un esqueleto siguen sin nombres).
   Escribe duet/menus/p0.webp … p8.webp.  Uso (desde la raíz):  node marca/creador/pasarela.js   · Si cambian, sube su ?v= en duet/index.html y en duMues (vendo-duet.js) */
const http = require('http'), fs = require('fs'), path = require('path'), { chromium } = require('playwright');
const R = path.resolve(__dirname, '../..'), T = { '.html':'text/html', '.js':'text/javascript', '.css':'text/css', '.woff2':'font/woff2', '.webp':'image/webp' }, W = 393, H = 760;
/* [esqueleto, nombre, subtítulo, juego de platillos, letra de títulos, colores] */
const L = [
  [2, 'Doble Norte', 'Hamburguesas al carbón', 'ham', 'Anton', { fo:'#16130f', tx:'#fff6e6', pr:'#ffb52e', gr:'#b9ae9d', li:'#3a332a', ac:'#ffb52e' }],
  [5, 'Kumo', 'Sushi y ramen', 'sus', 'Figtree', { fo:'#ffffff', tx:'#1a1a1c', pr:'#c8402f', gr:'#6c6c72', li:'#ececef', ac:'#c8402f' }],
  [9, 'Café Nube', '', 'caf', 'Figtree', { fo:'#f6ece0', tx:'#3b2417', pr:'#3b2417', gr:'#8a6f5d', li:'#e2d2c0', ac:'#3b2417' }],
  [3, 'Doña Brasa', 'Tacos y antojitos', 'mex', 'Anton', { fo:'#f7c83b', tx:'#2a1608', pr:'#2a1608', gr:'#6b4a1c', li:'#dca922', ac:'#c2301c' }],
  [1, 'dulce tarde', '', 'ig', 0, 0],
  [6, 'Casa Olivo', 'Cocina de temporada', 'res', 'Figtree', { fo:'#22301f', tx:'#f4f1e4', pr:'#f4f1e4', gr:'#b6bfa9', li:'#3c4c37', ac:'#d9c27a' }],
  [11, 'La Ñam', 'Lo más pedido', 'ham', 'Anton', { fo:'#d8342a', tx:'#ffffff', pr:'#ffe08a', gr:'#ffd6d0', li:'#e8655c', ac:'#ffe08a' }],
  [12, 'Mesa Clara', '', 'no', 'Figtree', 0],
  [10, 'El Comalito', 'Antojitos de la casa', 'mex', 'Figtree', { fo:'#d5ecec', tx:'#0f3d47', pr:'#0f3d47', gr:'#4d7780', li:'#b5d7d8', ac:'#0f3d47' }]
];
http.createServer((q, s) => { try{ const f = path.join(R, decodeURIComponent(q.url.split('?')[0])); let b = fs.readFileSync(f);
  if(/crea-ej\.js$/.test(f)) b = String(b).replace(/for\(const k in EJ\)\{const q=EJ\[k\],C=.*/, '');          /* aquí SÍ con nombres */
  if(/menus\/crea\.js$/.test(f)) b = String(b).replace("window.MUEST=()=>deMuestra()?'Título':''", "window.MUEST=()=>window.NM||''");
  s.writeHead(200, { 'content-type':T[path.extname(f)] || 'application/octet-stream' }); s.end(b); }catch(e){ s.writeHead(404); s.end(); } }).listen(0, '127.0.0.1', async function(){
  const u = `http://127.0.0.1:${this.address().port}/`, src = fs.readFileSync(path.join(R, 'vendo-crea.js'), 'utf8'), EQ = src.slice(src.indexOf('const czEq = '), src.indexOf('/* dónde va cada pieza de su portada')), sal = path.join(R, 'duet/menus'); fs.mkdirSync(sal, { recursive:true });
  const b = await chromium.launch(), c = await b.newContext({ viewport:{ width:W, height:H }, deviceScaleFactor:1, hasTouch:true, isMobile:true, reducedMotion:'reduce' });
  await Promise.all([0, 1, 2].map(async h => { const p = await c.newPage(); p.on('pageerror', e => console.log('ERR', e.message)); await p.goto(u + 'menus/crea.html'); await p.waitForFunction(() => window.CR && CR.listo);
    await p.evaluate(x => { window.EQ = (0, eval)('(()=>{const czC=o=>o===undefined?o:JSON.parse(JSON.stringify(o));' + x + ';return czEq})()'); }, EQ);
    for(let i = h; i < L.length; i += 3){
      await p.evaluate(async ([e, n, sub, ej, ti, col]) => { window.NM = n; MENU.neg({}); let d = EQ[e].d(); d.g.ej = ej; if(ti) d.g.ti = ti; if(col) d.g.c = col; d = JSON.parse(JSON.stringify(d).replace(/"Subtítulo"/g, JSON.stringify(sub || ' ')).replace(/"Título"/g, JSON.stringify(n))); await CR.abre(d); await CR.pon(d); cap().sc.scrollTop = 0; }, L[i]); await p.waitForTimeout(300);
      await p.evaluate(async () => { await document.fonts.ready; await Promise.all([...document.images].map(m => m.decode().catch(() => {}))); const w = document.createTreeWalker(document.body, 4); while(w.nextNode()) if(w.currentNode.data.trim() === 'Subtítulo') w.currentNode.data = 'Abierto hasta las 10:00 pm'; });
      const png = (await p.screenshot()).toString('base64'), web = await p.evaluate(async x => { const m = new Image(); m.src = 'data:image/png;base64,' + x; await m.decode(); const k = document.createElement('canvas'); k.width = 360; k.height = Math.round(360 * m.height / m.width); const g = k.getContext('2d'); g.imageSmoothingQuality = 'high'; g.drawImage(m, 0, 0, k.width, k.height); return k.toDataURL('image/webp', .74).split(',')[1]; }, png);
      const B = Buffer.from(web, 'base64'); fs.writeFileSync(path.join(sal, `p${i}.webp`), B); console.log(i, L[i][1], Math.round(B.length / 1024) + ' KB');
    } })); await b.close(); process.exit();
});
