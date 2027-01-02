/* Los menús que pasan en el acceso (duet/) y en el banner de "Prepara tu tienda": fotos de los diseños HECHOS A MANO de menus/dNN.html, tal como se ven por dentro (los del creador se veían muy de IA, lo dijo el usuario el 2 ene).
   Escribe duet/menus/m0.webp … m8.webp.  Uso (desde la raíz):  node marca/creador/pasarela.js   · Si cambian, sube su ?v= en duet/index.html y en duPasosHTML (vendo-duet.js) */
const http = require('http'), fs = require('fs'), path = require('path'), { chromium } = require('playwright');
const R = path.resolve(__dirname, '../..'), T = { '.html':'text/html', '.js':'text/javascript', '.css':'text/css', '.woff2':'font/woff2', '.webp':'image/webp' }, W = 393, H = 760;
const L = [['01', 0], ['06', 0], ['10', 0], ['07', 0], ['08', 0], ['11', 0], ['05', 250], ['28', 0], ['01', 560]];      /* [diseño, qué tan abajo] */
http.createServer((q, s) => { try{ const f = path.join(R, decodeURIComponent(q.url.split('?')[0])); s.writeHead(200, { 'content-type':T[path.extname(f)] || 'application/octet-stream' }); s.end(fs.readFileSync(f)); }catch(e){ s.writeHead(404); s.end(); } }).listen(0, '127.0.0.1', async function(){
  const u = `http://127.0.0.1:${this.address().port}/`, sal = path.join(R, 'duet/menus'); fs.mkdirSync(sal, { recursive:true });
  const b = await chromium.launch(), c = await b.newContext({ viewport:{ width:W, height:H }, hasTouch:true, isMobile:true, reducedMotion:'reduce' });
  await Promise.all([0, 1, 2].map(async h => { for(let i = h; i < L.length; i += 3){ const p = await c.newPage(); p.on('pageerror', e => console.log('ERR', e.message)); await p.goto(u + `menus/d${L[i][0]}.html`); await p.waitForTimeout(1500);
    await p.evaluate(y => { if(y) for(const e of document.querySelectorAll('*')) if(e.scrollHeight > e.clientHeight + 100 && /auto|scroll/.test(getComputedStyle(e).overflowY)) e.scrollTop = y; }, L[i][1]); await p.waitForTimeout(500);
    const png = (await p.screenshot()).toString('base64'), web = await p.evaluate(async x => { const m = new Image(); m.src = 'data:image/png;base64,' + x; await m.decode(); const k = document.createElement('canvas'); k.width = 360; k.height = 696; const g = k.getContext('2d'); g.imageSmoothingQuality = 'high'; g.drawImage(m, 0, 0, 360, 696); return k.toDataURL('image/webp', .76).split(',')[1]; }, png);
    const B = Buffer.from(web, 'base64'); fs.writeFileSync(path.join(sal, `m${i}.webp`), B); console.log(i, L[i][0], Math.round(B.length / 1024) + ' KB'); await p.close();
  } })); await b.close(); process.exit();
});
