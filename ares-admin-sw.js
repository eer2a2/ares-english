// Ares English service worker (v106)
// 1) Yönetici bildirimleri (push) — aşağıda, değişmedi.
// 2) Çevrimdışı kullanım: önce internetten yükler (her zaman en güncel sürüm), internet yoksa
//    son indirilen kopyayı gösterir. Böylece güncellemeler eskisi gibi hemen gelir.
const ARES_CACHE='ares-offline-v106';
const ARES_PRECACHE=["./", "./index.html", "./ares-app.js", "./assets/ares-data.js", "./assets/ares.css", "./speaking.html", "./assets/ses.js", "./assets/okuyucu.js", "./assets/seviye.js", "./assets/sahneler.js", "./assets/hayat.js", "./assets/grup.js", "./assets/parca.js", "./assets/bagla.js", "./assets/kelimeler.js", "./assets/kelime.js", "./assets/program.js", "./assets/dersler.js", "./assets/hub.js", "./assets/gramer.js", "./assets/zamanlar.js", "./assets/fiiller.js", "./assets/hatirlatma.js", "./sentence-builder.html", "./ace-exams.html", "./ace-full-exams.html", "./ace-level-exams.html", "./ace-exams-archive.html", "./manifest.webmanifest", "./manifest-v60.webmanifest", "./icon-192.png", "./icon-512.png", "./apple-touch-icon.png", "./assets/img/0ac6867265.jpg", "./assets/img/24d8300df5.jpg", "./assets/img/3a04574577.jpg", "./assets/img/3fc05ee2c5.jpg", "./assets/img/458d208b09.jpg", "./assets/img/52e4dbd61c.jpg", "./assets/img/7569895cdb.jpg", "./assets/img/8db2b8048b.jpg", "./assets/img/90d99c0267.jpg", "./assets/img/a6617ea070.jpg", "./assets/img/cd6938d7ca.jpg", "./assets/img/ff89e4916f.jpg"];
self.addEventListener('install', event => {
  event.waitUntil(caches.open(ARES_CACHE).then(c => Promise.all(ARES_PRECACHE.map(u => c.add(u).catch(()=>null)))).then(()=>self.skipWaiting()));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k!==ARES_CACHE).map(k => caches.delete(k)))).then(()=>self.clients.claim()));
});
function aresCacheable(url){
  if(url.origin===self.location.origin) return !/\/(ares-admin\.html)$/.test(url.pathname);
  return /(^|\.)(cdn\.jsdelivr\.net|fonts\.googleapis\.com|fonts\.gstatic\.com)$/.test(url.hostname);
}
self.addEventListener('fetch', event => {
  const req=event.request;
  if(req.method!=='GET') return;
  const url=new URL(req.url);
  if(!aresCacheable(url)) return;
  if(/\.mp4$/.test(url.pathname)) return;  // rehber videosu çevrimdışı saklanmaz
  event.respondWith((async () => {
    try{
      const res=await fetch(req);
      if(res && (res.ok || res.type==='opaque')){ const copy=res.clone(); caches.open(ARES_CACHE).then(c=>c.put(req, copy)).catch(()=>{}); }
      return res;
    }catch(err){
      const hit=await caches.match(req) || await caches.match(req,{ignoreSearch:true});
      if(hit) return hit;
      if(req.mode==='navigate'){ const home=await caches.match('./index.html',{ignoreSearch:true}); if(home) return home; }
      throw err;
    }
  })());
});

self.addEventListener('push', event => {
  let data = {};
  try { data = event.data ? event.data.json() : {}; } catch (_) {
    data = { body: event.data ? event.data.text() : 'Yeni erişim talebi var.' };
  }
  // v76: günlük çalışma hatırlatması kendi etiketini ve adresini gönderir; diğerleri yönetici erişim bildirimidir
  const title = data.title || 'Ares English';
  event.waitUntil(self.registration.showNotification(title, {
    body: data.body || 'Yeni erişim talebi var.',
    tag: data.tag || 'ares-access-request',
    renotify: true,
    icon: data.icon || './icon-192.png',
    badge: './icon-192.png',
    data: { url: data.url || './ares-admin.html' }
  }));
});
self.addEventListener('notificationclick', event => {
  event.notification.close();
  const target = new URL((event.notification.data && event.notification.data.url) || './ares-admin.html', self.location.href).href;
  event.waitUntil((async () => {
    const all = await clients.matchAll({type:'window', includeUncontrolled:true});
    for (const c of all) {
      if ('focus' in c) {
        await c.focus();
        if ('navigate' in c) await c.navigate(target);
        return;
      }
    }
    if (clients.openWindow) return clients.openWindow(target);
  })());
});

