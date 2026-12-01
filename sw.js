// 最小 Service Worker：讓手機認得這是可安裝的 App；不做快取，永遠載入最新版。
self.addEventListener('install',function(){self.skipWaiting()});
self.addEventListener('activate',function(e){e.waitUntil(self.clients.claim())});
self.addEventListener('fetch',function(){});
