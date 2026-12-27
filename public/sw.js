// FACEtetica – работа без интернет.
// Страниците: първо мрежата, при липса – запазеното копие.
// Next.js файловете (с хеш в името): от кеша.
// Гласове, модели за камерата, WASM, икони: от кеша, обновяват се във фона.
const CACHE = 'fy-v1';
const PRECACHE = ['/', '/usloviya', '/poveritelnost', '/voice/index.json', '/icons/icon-192.png'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(PRECACHE)).catch(() => {}));
  self.skipWaiting();
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())
  );
});

async function networkFirst(req) {
  const c = await caches.open(CACHE);
  try {
    const res = await fetch(req);
    if (res.ok) c.put(req, res.clone());
    return res;
  } catch {
    return (await c.match(req, { ignoreSearch: true })) || (await c.match('/')) || Response.error();
  }
}

async function cacheFirst(req) {
  const c = await caches.open(CACHE);
  const hit = await c.match(req);
  if (hit) return hit;
  const res = await fetch(req);
  if (res.ok) c.put(req, res.clone());
  return res;
}

async function staleWhileRevalidate(req) {
  const c = await caches.open(CACHE);
  const hit = await c.match(req);
  const fresh = fetch(req).then((res) => { if (res.ok) c.put(req, res.clone()); return res; }).catch(() => hit);
  return hit || fresh;
}

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return; // моделите от Google (резервен вариант) – без намеса
  if (req.headers.has('range')) return; // аудио/видео на части – оставяме на браузъра
  if (req.mode === 'navigate') { e.respondWith(networkFirst(req)); return; }
  if (url.pathname.startsWith('/_next/static/')) { e.respondWith(cacheFirst(req)); return; }
  if (/^\/(voice|models|mediapipe|icons)\//.test(url.pathname) || url.pathname === '/manifest.webmanifest') {
    e.respondWith(staleWhileRevalidate(req));
  }
});
