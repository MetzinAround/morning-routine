const cacheName = "morning-routine-v1";
const files = [
  "./", "./index.html", "./style.css", "./sunrise.svg", "./app.js", "./moves.js",
  "./routine.js", "./manifest.webmanifest", "./icons/apple-touch-icon.png",
  "./icons/sun-192.png", "./icons/sun-512.png", "./icons/maskable-512.png",
];
const shell = new Set(files.map(file => new URL(file, self.registration.scope).href));

self.addEventListener("install", event => {
  event.waitUntil(caches.open(cacheName).then(cache => cache.addAll(files)));
});

self.addEventListener("activate", event => {
  event.waitUntil(self.clients.claim());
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
