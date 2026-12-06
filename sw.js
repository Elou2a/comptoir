// Comptoir hors ligne : tout est mis en cache à la première ouverture, puis servi sans réseau.
const CACHE = 'comptoir-mxbp81m5'
const FICHIERS = ["./","./assets/index-S5-U-CmN.css","./assets/index-YAhmwOpN.js","./assets/dist-CriNzk9k.js","./manifest.webmanifest","./icones/icone-180.png","./icones/icone-192.png","./icones/icone-512.png","./icones/icone-1024.png"]
self.addEventListener('install', (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FICHIERS.map((f) => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())) })
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((l) => Promise.all(l.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()))
})
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then((r) => r || fetch(e.request).then((n) => {
    if (n.ok && new URL(e.request.url).origin === location.origin) { const k = n.clone(); caches.open(CACHE).then((c) => c.put(e.request, k)) }
    return n
  }).catch(() => caches.match('./'))))
})
