/* Lingo Party — service worker: lưu toàn bộ game vào bộ nhớ đệm để cài lên
   màn hình chính và chơi offline sau lần tải đầu tiên.
   Mỗi lần sửa bất kỳ file nào của game, hãy tăng VERSION để người chơi nhận bản mới. */
const VERSION = 'lingo-party-v7';
const ASSETS = [
  './index.html',
  './styles.css',
  './data.js',
  './rules.js',
  './app.js',
  './manifest.webmanifest',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png',
  './icons/icon-180.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(VERSION)
      // cache: 'reload' để bỏ qua bộ nhớ đệm HTTP của trình duyệt: bản mới luôn
      // tải tươi toàn bộ tệp, không bị lẫn tệp cũ cùng tên.
      .then((cache) => cache.addAll(ASSETS.map((url) => new Request(url, { cache: 'reload' }))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys
          .filter((key) => key.indexOf('lingo-party-') === 0 && key !== VERSION)
          .map((key) => caches.delete(key))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  // Trang chính: ưu tiên mạng để nhận bản mới, mất mạng thì mở bản đã lưu.
  if (req.mode === 'navigate') {
    event.respondWith(
      // cache: 'no-cache' để trình duyệt hỏi lại máy chủ (ETag) thay vì dùng
      // bản HTML lưu tạm; khi máy chủ có bản mới thì nhận ngay.
      fetch(req, { cache: 'no-cache' })
        .then((res) => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(VERSION).then((cache) => cache.put('./index.html', copy));
          }
          return res;
        })
        .catch(() => caches.match('./index.html'))
    );
    return;
  }

  // Tài nguyên tĩnh: lấy từ bộ nhớ đệm trước (bản trong cache luôn là bản tươi
  // của đúng VERSION này), thiếu thì tải và lưu lại.
  event.respondWith(
    caches.match(req).then((cached) => {
      if (cached) return cached;
      return fetch(req).then((res) => {
        if (res && res.ok && res.type === 'basic') {
          const copy = res.clone();
          caches.open(VERSION).then((cache) => cache.put(req, copy));
        }
        return res;
      });
    })
  );
});
