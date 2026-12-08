// Copia de plantilla-sitio/src/contador.js adaptada a Next.js (cambios de página sin recarga + window.contador).
// Contador de visitas y clics, sin cookies. Funciona en cualquier sitio (plantilla o hecho a mano):
// <script src="/contador.js" data-sitio="nombre-cliente" data-url="https://contador.ejemplo.workers.dev" defer></script>
// Para no contar tus propias visitas: abrí el sitio una vez con ?no-contar (se recuerda en ese navegador).
(() => {
  const yo = document.currentScript;
  const sitio = yo?.dataset.sitio;
  const url = yo?.dataset.url;
  if (!sitio || !url) return;
  const guardar = (tipo, k, v) => { try { tipo.setItem(k, v); } catch {} };
  const leer = (tipo, k) => { try { return tipo.getItem(k); } catch { return null; } };
  if (location.search.includes('no-contar')) guardar(localStorage, 'no-contar', '1');
  if (leer(localStorage, 'no-contar') || navigator.webdriver || /localhost|127\.0\.0\.1/.test(location.hostname)) return;

  const enviar = (tipo, detalle = '') => {
    const datos = JSON.stringify({
      s: sitio, t: tipo, p: location.pathname, d: detalle.slice(0, 120),
      r: document.referrer && !document.referrer.includes(location.hostname) ? new URL(document.referrer).hostname : '',
      u: new URLSearchParams(location.search).get('utm_source') || '',
      m: matchMedia('(max-width: 800px)').matches ? 'celular' : 'compu',
    });
    // sendBeacon sigue aunque la persona se vaya a WhatsApp; text/plain evita el pedido previo de CORS.
    if (!navigator.sendBeacon?.(url + '/e', new Blob([datos], { type: 'text/plain' }))) {
      fetch(url + '/e', { method: 'POST', body: datos, keepalive: true }).catch(() => {});
    }
  };

  // Visita: la primera página de la sesión cuenta como visita nueva, el resto como páginas vistas.
  const nueva = !leer(sessionStorage, 'contada');
  guardar(sessionStorage, 'contada', '1');
  enviar(nueva ? 'visita' : 'pagina');

  // Next.js cambia de página sin recargar: contamos cada cambio de ruta como página vista.
  let ruta = location.pathname;
  const cambio = () => { if (location.pathname !== ruta) { ruta = location.pathname; enviar('pagina'); } };
  for (const m of ['pushState', 'replaceState']) {
    const orig = history[m];
    history[m] = function (...args) { const r = orig.apply(this, args); setTimeout(cambio, 0); return r; };
  }
  addEventListener('popstate', cambio);
  // Para acciones que no son links (por ejemplo el formulario que abre WhatsApp).
  window.contador = (tipo, det = '') => enviar(tipo, det);

  // Qué acción es cada link. Un botón puede forzarla con data-accion="...".
  const accion = a => {
    if (a.dataset.accion) return a.dataset.accion;
    const h = a.getAttribute('href') || '';
    if (/wa\.me|api\.whatsapp|whatsapp:/.test(h)) return 'whatsapp';
    if (h.startsWith('tel:')) return 'llamar';
    if (h.startsWith('mailto:')) return 'email';
    if (/google\.[^/]+\/maps|maps\.google|maps\.app\.goo|goo\.gl\/maps|waze\.com/.test(h)) return 'como-llegar';
    if (/turnos\.html|calendly\.com|booking\.com|airbnb\.|reserv/.test(h)) return 'reservar';
    if (/instagram\.com|facebook\.com|tiktok\.com/.test(h)) return 'redes';
    return null;
  };
  // Detalle: qué producto o servicio estaba mirando (la tarjeta del catálogo o la sección).
  const detalle = a => {
    const tarjeta = a.closest('.cat-card, [data-producto]');
    if (tarjeta) return tarjeta.dataset.producto || tarjeta.querySelector('h2, h3')?.textContent.trim() || tarjeta.id;
    if (a.closest('.wa-float')) return 'botón flotante';
    if (a.closest('.nav, .nav-mobile, header')) return 'menú';
    if (a.closest('.hero, .hero-ctas, .info-bar')) return 'portada';
    if (a.closest('footer')) return 'pie';
    return '';
  };
  document.addEventListener('click', e => {
    const a = e.target.closest?.('a[href]');
    const tipo = a && accion(a);
    if (tipo) enviar(tipo, detalle(a));
  }, true);
})();
