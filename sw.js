var CACHE = 'karm-elrab-v75';
var VERSION = '145';
var ASSETS = ['./','index.html','app.html','demo.html','mailbox-live.js?v=2','styles.css?v='+VERSION,'data.js?v='+VERSION,'views.js?v='+VERSION,'i18n.js?v='+VERSION,'app2.js?v=2','main.js?v='+VERSION,'amiri-ar-400.woff2','amiri-ar-700.woff2','manifest.webmanifest','1-app-icon-192.png','2-app-icon-512.png','3-app-icon-maskable-512.png'];
self.addEventListener('install', function(e){
  e.waitUntil(caches.open(CACHE).then(function(c){
    return Promise.all(ASSETS.map(function(u){
      return fetch(new Request(u, {cache:'reload'})).then(function(res){
        if(res && res.ok) return c.put(u, res);
      }).catch(function(){});
    }));
  }).then(function(){ return self.skipWaiting(); }));
});
self.addEventListener('activate', function(e){
  e.waitUntil(caches.keys().then(function(keys){
    return Promise.all(keys.filter(function(k){ return /^karm-elrab-v[0-9]+$/.test(k) && k !== CACHE; }).map(function(k){ return caches.delete(k); }));
  }).then(function(){ return self.clients.claim(); }));
});
self.addEventListener('fetch', function(e){
  var url = new URL(e.request.url);
  if(e.request.method !== 'GET' || e.request.headers.has('Authorization') || url.origin !== self.location.origin || !url.href.startsWith(self.registration.scope)) return;
  var rel = url.href.slice(self.registration.scope.length);
  var asset = rel.split('?')[0];
  if(ASSETS.indexOf(asset) < 0 && ASSETS.indexOf(rel) < 0 && asset!=='') return;
  var isDoc = e.request.mode === 'navigate';
  if(isDoc){
    e.respondWith(fetch(e.request).then(function(res){
      var copy = res.clone();
      var req = e.request;
      caches.open(CACHE).then(function(c){ c.put(req, copy); }).catch(function(){});
      return res;
    }).catch(function(){
      return caches.match(e.request).then(function(hit){
        return hit || caches.match(asset === 'app.html' || asset === 'demo.html' ? asset : 'index.html');
      });
    }));
    return;
  }
  e.respondWith(fetch(e.request).then(function(res){
    if(res && res.ok){
      var copy = res.clone();
      caches.open(CACHE).then(function(c){ c.put(e.request, copy); }).catch(function(){});
    }
    return res;
  }).catch(function(){
    return caches.match(e.request);
  }));
});
