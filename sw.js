// 회사 소개 앱(2026-12-08): 휴대폰 크롬 [앱 설치]용.
// 열 때마다 서버에 새 판이 있는지 꼭 물어봄(cache:'no-cache') → 고친 판이 바로 나옴(깃허브 10분 캐시를 건너뜀). 인터넷이 끊기면 받아 둔 판.
const C = 'cheonjeong-intro-v2';
self.addEventListener('install', e => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== C).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith(fetch(e.request.url, { cache: 'no-cache', credentials: 'same-origin' })
    .then(r => { if (r.ok) { const c = r.clone(); caches.open(C).then(x => x.put(e.request, c)); } return r; })
    .catch(() => caches.match(e.request)));
});
