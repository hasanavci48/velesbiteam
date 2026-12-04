/* VELESBITEAM servis çalışanı — sürümü değiştirmek eski önbelleği temizler */
var CACHE='velesbiteam-v4';
var CORE=['./','./index.html','./manifest.json','./events.json','./icon-192.png','./icon-512.png','./icon-maskable-512.png'];
self.addEventListener('install',function(e){
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(function(c){
    return Promise.all(CORE.map(function(u){return c.add(u).catch(function(){})}));
  }));
});
self.addEventListener('activate',function(e){
  e.waitUntil(caches.keys().then(function(ks){
    return Promise.all(ks.filter(function(k){return k!==CACHE}).map(function(k){return caches.delete(k)}));
  }).then(function(){return self.clients.claim()}));
});
self.addEventListener('fetch',function(e){
  var r=e.request;
  if(r.method!=='GET')return;
  var u=new URL(r.url);
  if(u.origin!==location.origin)return;
  if(r.mode==='navigate'){
    /* sayfa: önce ağ (hep güncel), çevrimdışıysa önbellek */
    e.respondWith(fetch(r).then(function(res){
      var cp=res.clone();caches.open(CACHE).then(function(c){c.put('./index.html',cp)});return res;
    }).catch(function(){return caches.match('./index.html').then(function(m){return m||caches.match('./')})}));
    return;
  }
  if(u.pathname.slice(-12)==='/events.json'){
    /* etkinlik verisi: önce ağ (hep güncel), çevrimdışıysa son önbellek */
    e.respondWith(fetch(r).then(function(res){
      if(res&&res.ok){var cp=res.clone();caches.open(CACHE).then(function(c){c.put('./events.json',cp)})}return res;
    }).catch(function(){return caches.match('./events.json')}));
    return;
  }
  /* diğer dosyalar: önbellekten hızlı ver, arkada güncelle */
  e.respondWith(caches.match(r).then(function(m){
    var net=fetch(r).then(function(res){
      if(res&&res.ok){var cp=res.clone();caches.open(CACHE).then(function(c){c.put(r,cp)})}return res;
    }).catch(function(){return m});
    return m||net;
  }));
});
