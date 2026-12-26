/* Términos y Aviso de Privacidad como en la app Shop (video del usuario, 26 dic 2026): suben desde abajo encima de donde estabas y con la X se
   van hacia abajo. Por dentro es legal.html. Se usa en el acceso (duet/) y en Cuenta. La X y Atrás la cierran. */
(function(){
  'use strict';
  const RAIZ = new URL('.', document.currentScript.src).href;
  const css = document.createElement('style');
  css.textContent = `.vp-hoja{ position:fixed; inset:0; z-index:100000; box-sizing:border-box; padding-top:env(safe-area-inset-top); background:#F7F7F7; transform:translateY(100%); transition:transform .5s cubic-bezier(.32,.72,0,1); }
  .vp-hoja.ve{ transform:none; } .vp-hoja.va{ transition-duration:.42s; } .vp-hoja iframe{ display:block; width:100%; height:100%; border:0; background:#F7F7F7; }
  @media (prefers-reduced-motion:reduce){ .vp-hoja{ transition:none; } }`;
  document.head.appendChild(css);
  let hoja = null, antes = null;
  function quita(){
    const h = hoja; if(!h) return; hoja = null;
    h.classList.remove('ve'); h.classList.add('va');
    setTimeout(() => h.remove(), 460);
    if(antes && antes.focus) try{ antes.focus({ preventScroll:true }); }catch(e){}
  }
  window.vpHojaAbrir = function(doc, pais){
    if(hoja) return;
    antes = document.activeElement; if(antes && antes.blur) antes.blur();
    const h = hoja = document.createElement('div');
    h.className = 'vp-hoja'; h.setAttribute('role', 'dialog'); h.setAttribute('aria-modal', 'true'); h.setAttribute('aria-label', 'Términos y privacidad');
    h.innerHTML = `<iframe title="Términos y privacidad" src="${RAIZ}legal.html?hoja=1&doc=${doc === 'p' ? 'p' : 't'}&pais=${encodeURIComponent(pais || 'MX')}"></iframe>`;
    document.body.appendChild(h);
    void h.offsetWidth; h.classList.add('ve');
    try{ history.pushState(Object.assign({}, history.state, { vpHoja:1 }), ''); }catch(e){}
  };
  window.vpHojaCerrar = function(){ if(!hoja) return; if(history.state && history.state.vpHoja) history.back(); else quita(); };
  /* Atrás con la hoja abierta solo la cierra a ella (por eso este archivo se carga antes que los demás que escuchan popstate) */
  window.addEventListener('popstate', e => { if(hoja){ e.stopImmediatePropagation(); quita(); } }, true);
  document.addEventListener('keydown', e => { if(e.key === 'Escape' && hoja) vpHojaCerrar(); });
  document.addEventListener('click', e => {
    const a = e.target.closest && e.target.closest('a[data-hoja]'); if(!a) return;
    e.preventDefault(); vpHojaAbrir(a.dataset.hoja);
  });
})();
