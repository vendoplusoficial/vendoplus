/* Términos y Aviso de Privacidad como en la app Shop (video del usuario, 26 dic 2026): suben desde abajo encima de donde estabas y con la X se
   van hacia abajo. Por dentro es legal.html. Se usa en el acceso (duet/) y en Cuenta. La X y Atrás la cierran.
   Sus estilos van en vendo-hoja.css: duet/ tiene un candado (Content-Security-Policy) que no deja ponerlos desde aquí, y sin "frame-src 'self'" ahí la hoja sale vacía. */
(function(){
  'use strict';
  const RAIZ = new URL('.', document.currentScript.src).href;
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
    const d = doc === 'p' ? 'p' : 't', f = document.createElement('iframe'); f.title = d === 'p' ? 'Aviso de Privacidad' : 'Términos y Condiciones'; f.src = `${RAIZ}legal.html?hoja=1&doc=${d}&pais=${encodeURIComponent(pais || 'MX')}`;
    /* Safari a veces vuelve a poner en la ventana la página que tuvo la vez pasada (pedías Privacidad y salía Términos): al cargar se revisa y se corrige */
    f.onload = () => { try{ if(new URLSearchParams(f.contentWindow.location.search).get('doc') !== d) f.contentWindow.vpLegalDoc(d); }catch(e){} };
    h.appendChild(f); document.body.appendChild(h);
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
