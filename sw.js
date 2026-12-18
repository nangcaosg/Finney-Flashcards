// Finney Flashcards service worker — offline-first app shell + assets.
const VERSION = "finney-v28";
const SHELL_CACHE = `${VERSION}-shell`;
const RUNTIME_CACHE = `${VERSION}-runtime`;

// Core files needed to render the app offline.
const SHELL_ASSETS = [
  "./",
  "./index.html",
  "./privacy.html",
  "./manifest.webmanifest",
  "./vendor/confetti.browser.min.js",
  "./assets/css/fonts.css",
  "./assets/css/tailwind.min.css",
  "./assets/css/phone.css",
  "./assets/fonts/baloo-2-latin-600-normal.woff2",
  "./assets/fonts/baloo-2-latin-700-normal.woff2",
  "./assets/fonts/baloo-2-latin-800-normal.woff2",
  "./assets/fonts/baloo-2-vietnamese-600-normal.woff2",
  "./assets/fonts/baloo-2-vietnamese-700-normal.woff2",
  "./assets/fonts/baloo-2-vietnamese-800-normal.woff2",
  "./assets/fonts/nunito-latin-600-normal.woff2",
  "./assets/fonts/nunito-latin-700-normal.woff2",
  "./assets/fonts/nunito-latin-800-normal.woff2",
  "./assets/fonts/nunito-latin-900-normal.woff2",
  "./assets/fonts/nunito-vietnamese-600-normal.woff2",
  "./assets/fonts/nunito-vietnamese-700-normal.woff2",
  "./assets/fonts/nunito-vietnamese-800-normal.woff2",
  "./assets/fonts/nunito-vietnamese-900-normal.woff2"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(SHELL_CACHE).then((cache) =>
      // addAll fails whole install if one URL fails (e.g. CDN offline);
      // cache each individually so a single miss doesn't block offline support.
      Promise.all(
        SHELL_ASSETS.map((url) =>
          cache.add(url).catch(() => {})
        )
      )
    )
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((k) => k.startsWith("finney-") && !k.startsWith(VERSION))
          .map((k) => caches.delete(k))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;

  const url = new URL(req.url);
  // Video và yêu cầu Range (iPad Safari): để trình duyệt tự tải, không cache.
  if (req.headers.has("range") || url.pathname.endsWith(".mp4")) return;
  const sameOrigin = url.origin === self.location.origin;

  // Navigation requests: serve cached index.html when offline.
  if (req.mode === "navigate") {
    event.respondWith(
      fetch(req).catch(() => caches.match("./index.html"))
    );
    return;
  }

  // Stale-while-revalidate for same-origin assets (images/audio/scripts).
  if (sameOrigin) {
    event.respondWith(
      caches.match(req).then((cached) => {
        const network = fetch(req)
          .then((res) => {
            if (res && res.status === 200) {
              const copy = res.clone();
              caches.open(RUNTIME_CACHE).then((c) => c.put(req, copy)).catch(() => {});
            }
            return res;
          })
          .catch(() => cached);
        return cached || network;
      })
    );
    return;
  }

  // Cross-origin (CDN scripts/fonts): cache-first, fall back to network.
  event.respondWith(
    caches.match(req).then((cached) => cached || fetch(req).then((res) => {
      if (res && res.status === 200) {
        const copy = res.clone();
        caches.open(RUNTIME_CACHE).then((c) => c.put(req, copy)).catch(() => {});
      }
      return res;
    }).catch(() => cached))
  );
});
