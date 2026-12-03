// Guarda la guía para poder leerla sin conexión.
// Las páginas se piden primero a la red, así que una actualización se ve en cuanto hay cobertura.
const CACHE = 'ingenieria-de-control-v1-tip32-nota1-est13';
const CORE = ["./notacion.html", "./", "./anim-manim.js", "./anim-temas.js", "./asig-nav.js", "./bode.html", "./calculadora.html", "./consultar.html", "./diseno.html", "./empezar.html", "./entrena.html", "./assets/julio2026/fig1_esquema.png", "./assets/julio2026/fig2_polar.png", "./assets/julio2026/fig3_bode.png", "./assets/julio2026/fig4_adelanto.png", "./assets/julio2026/fig5_c1.png", "./assets/julio2026/fig6_c2.png", "./Resolucion-Examen-Control-Julio-2026.pdf", "./examenes.html", "./lo-que-cae.html", "./entrena-examen.html", "./practicas-examen.html", "./repaso.html", "./examen-rapido.html", "./chuleta.html", "./frecuencia.html", "./guia-completa.html", "./index.html", "./estilos.html", "./indice.js?v=6", "./piel-temas.css?v=13", "./manifest.webmanifest", "./maqueta.html", "./margenes.html", "./nyquist.html", "./pid.html", "./tema-1.html", "./tema-2.html", "./tema-3.html", "./tema-4.html", "./piel.css?v=4", "./piel.js?v=13","./sugerencias.js?v=3", "./problemas.html", "./recorrido.html", "./recursos.html", "./simulacro.html", "https://cdnjs.cloudflare.com/ajax/libs/mathjax/3.2.2/es5/tex-svg.js"];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE)
    .then(c => Promise.all(CORE.map(u => c.add(new Request(u, {mode: u.startsWith('http') ? 'no-cors' : 'same-origin'})).catch(() => {}))))
    .then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('message', e => { if (e.data === 'saltar') self.skipWaiting(); });
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.protocol !== 'http:' && url.protocol !== 'https:') return;
  const esPagina = req.mode === 'navigate' || url.pathname.endsWith('.html') || url.pathname.endsWith('/');
  if (esPagina) {
    e.respondWith(fetch(req)
      .then(r => { const cp = r.clone(); caches.open(CACHE).then(c => c.put(req, cp)); return r; })
      .catch(() => caches.match(req, {ignoreSearch: true}).then(h => h || caches.match('./index.html'))));
    return;
  }
  e.respondWith(caches.match(req).then(hit => {
    const red = fetch(req).then(r => {
      if (r && (r.ok || r.type === 'opaque')) { const cp = r.clone(); caches.open(CACHE).then(c => c.put(req, cp)); }
      return r;
    }).catch(() => hit);
    return hit || red;
  }));
});
