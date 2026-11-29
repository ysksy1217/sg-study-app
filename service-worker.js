const CACHE_NAME = 'gencert-pwa-v22';
const ASSETS_TO_CACHE = [
  './',
  './index.html',
  './manifest.json',
  './icon-192.png',
  './icon-512.png',
  './sounds/question.mp3',
  './sounds/correct.mp3',
  './sounds/incorrect.mp3'
];

// インストール処理（アセットのキャッシュ）
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(ASSETS_TO_CACHE);
    }).then(() => self.skipWaiting())
  );
});

// アクティベート処理（自アプリの旧キャッシュのみを安全に削除）
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cacheName) => {
          // 'gencert-pwa-' で始まる自アプリの古いキャッシュだけを安全に削除
          if (cacheName.startsWith('gencert-pwa-') && cacheName !== CACHE_NAME) {
            return caches.delete(cacheName);
          }
        })
      );
    }).then(() => self.clients.claim())
  );
});

// フェッチ処理（キャッシュファースト、ネットワークフォールバック）
self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then((response) => {
      return response || fetch(event.request);
    })
  );
});