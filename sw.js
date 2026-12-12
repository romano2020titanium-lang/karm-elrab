var CACHE = 'karm-elrab-v45';
var ASSETS = ['./','index.html','app.html','styles.css','data.js','views.js','i18n.js','main.js','manifest.webmanifest','1-app-icon-192.png','2-app-icon-512.png','3-app-icon-maskable-512.png'];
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
    return Promise.all(keys.filter(function(k){ return k !== CACHE; }).map(function(k){ return caches.delete(k); }));
  }).then(function(){ return self.clients.claim(); }));
});
self.addEventListener('fetch', function(e){
  if(e.request.method !== 'GET') return;
  var isDoc = e.request.mode === 'navigate';
  if(isDoc){
    e.respondWith(fetch(e.request).then(function(res){
      var copy = res.clone();
      var req = e.request;
      caches.open(CACHE).then(function(c){ c.put(req, copy); }).catch(function(){});
      return res;
    }).catch(function(){
      return caches.match(e.request).then(function(hit){
        return hit || caches.match('index.html');
      });
    }));
    return;
  }
  e.respondWith(caches.match(e.request).then(function(hit){
    if(hit) return hit;
    return fetch(e.request).then(function(res){
      var copy = res.clone();
      caches.open(CACHE).then(function(c){ c.put(e.request, copy); }).catch(function(){});
      return res;
    });
  }));
});
