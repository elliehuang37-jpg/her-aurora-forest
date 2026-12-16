/* Her Aurora service worker — generated */
const CACHE = 'her-aurora-shell-2db5691937';
const SHELL = ["./","./assets/index-CgL4aLfh.js","./assets/index-DJ1_jwWn.css","./index.html","./manifest.webmanifest","./generated/lineup-v2.webp","./generated/lumi.webp","./generated/momo.webp","./generated/nono.webp","./generated/coco.webp","./generated/icon-192.png","./generated/icon-512.png","./generated/icon-maskable-512.png","./generated/apple-touch-icon.png"];
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL)));
});
self.addEventListener('message', (e) => {
  if (e.data === 'SKIP_WAITING') self.skipWaiting();
});
self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith('her-aurora-shell-') && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});
self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return; // 不攔截跨網域（例如 AI 代理）
  if (req.mode === 'navigate') {
    // 網路優先，離線時回到快取外殼
    e.respondWith(fetch(req).catch(() => caches.match('./index.html', { ignoreVary: true })));
    return;
  }
  e.respondWith(caches.match(req, { ignoreVary: true, ignoreSearch: true }).then((hit) => hit || fetch(req)));
});
