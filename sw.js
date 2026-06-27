// Barter Pro - Service Worker
// Estrategia: network-first para o app (sempre busca a versao nova online e,
// se estiver offline, usa o cache). NAO intercepta dominios externos
// (Firebase, gstatic, cdnjs), evitando o problema de "atualizacao travada".
// Para forcar atualizacao depois de alterar o app, suba o numero da versao abaixo.

const VERSION = 'barter-pro-v1';
const APP_SHELL = ['./', './index.html', './manifest.json'];

self.addEventListener('install', (e) => {
  self.skipWaiting();
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(APP_SHELL).catch(() => {})));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  // Só cuida de requisicoes GET do MESMO dominio (a propria pagina/manifest).
  // Tudo que for externo (Firebase, gstatic, cdnjs) passa direto pela rede.
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;

  e.respondWith(
    fetch(req)
      .then((resp) => {
        const copy = resp.clone();
        caches.open(VERSION).then((c) => c.put(req, copy).catch(() => {}));
        return resp;
      })
      .catch(() => caches.match(req).then((r) => r || caches.match('./index.html')))
  );
});
