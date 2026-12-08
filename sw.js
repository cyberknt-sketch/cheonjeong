// 회사 소개 앱(2026-12-08): 휴대폰 크롬 [앱 설치]용. 늘 새 판을 받고, 인터넷이 끊기면 받아 둔 판을 보여 준다
const C = 'cheonjeong-intro-v1';
self.addEventListener('install', e => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(r => { const c = r.clone(); caches.open(C).then(x => x.put(e.request, c)); return r; })
    .catch(() => caches.match(e.request)));
});
