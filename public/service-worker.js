const BUILD_ID = '__VITIS_BUILD_ID__';
const CACHE_NAME = `vitis-assets-${BUILD_ID}`;

self.addEventListener('install', (event) => {
  event.waitUntil(self.skipWaiting());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const oldVitisCaches = (await caches.keys()).filter((key) => key.startsWith('vitis-') && key !== CACHE_NAME);
    await Promise.all(oldVitisCaches.map((key) => caches.delete(key)));
    await self.clients.claim();

    const scope = self.registration.scope;
    const windows = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    await Promise.all(windows
      .filter((client) => client.url.startsWith(scope))
      .map((client) => client.navigate(client.url).catch(() => null)));
  })());
});

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) return;

  const url = new URL(request.url);
  const isHashedBuildAsset = url.pathname.includes('/_astro/') && /\.[\w-]{8,}\.[a-z\d]+$/i.test(url.pathname);

  if (isHashedBuildAsset) {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE_NAME);
      const cached = await cache.match(request);
      if (cached) return cached;

      const response = await fetch(request, { cache: 'no-store' });
      if (response.ok) await cache.put(request, response.clone());
      return response;
    })());
    return;
  }

  event.respondWith(fetch(request, { cache: 'no-store' }).catch(() => {
    if (request.mode !== 'navigate') throw new Error('VITIS requires a network connection for the latest version.');

    return new Response(
      '<!doctype html><html lang="it"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>VITIS non aggiornata</title><body style="font:16px system-ui;max-width:38rem;margin:12vh auto;padding:1.5rem;color:#263b30"><h1>Connessione necessaria</h1><p>Per evitare di mostrarti una versione non aggiornata, VITIS richiede una connessione. Riconnettiti e ricarica la pagina.</p></body></html>',
      { status: 503, headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' } }
    );
  }));
});
