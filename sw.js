const cacheName = "morning-routine-v3";
const files = [
  "./", "./index.html", "./style.css", "./sunrise.svg", "./app.js", "./moves.js",
  "./routine.js", "./manifest.webmanifest", "./icons/apple-touch-icon.png",
  "./icons/sun-192.png", "./icons/sun-512.png", "./icons/maskable-512.png",
  "./themes/mallsoft.svg", "./themes/synthwave.svg", "./themes/gators.svg",
];
const shell = new Set(files.map(file => new URL(file, self.registration.scope).href));

self.addEventListener("install", event => {
  event.waitUntil((async () => {
    const cache = await caches.open(cacheName);
    await cache.addAll(files.map(file => new Request(file, { cache: "reload" })));
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", event => {
  event.waitUntil(Promise.all([
    self.clients.claim(), caches.delete("morning-routine-v1"), caches.delete("morning-routine-v2"),
  ]));
});

self.addEventListener("fetch", event => {
  const url = new URL(event.request.url);
  url.search = "";
  if (event.request.method !== "GET" || !shell.has(url.href)) return;

  // Read changes from Pages when online. The same saved files also serve ?speed=10.
  event.respondWith((async () => {
    const cache = await caches.open(cacheName);
    let response;
    try {
      response = await fetch(event.request);
    } catch (error) {
      const saved = await cache.match(url.href);
      if (saved) return saved;
      throw error;
    }
    if (response.ok) {
      event.waitUntil(cache.put(url.href, response.clone()));
    }
    return response;
  })());
});
