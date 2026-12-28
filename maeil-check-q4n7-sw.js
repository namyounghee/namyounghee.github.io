/* 매일 체크 전용 도우미. 맡는 범위는 /maeil-check-q4n7.html 한 쪽뿐이에요. 인터넷이 끊겨도 열리게 화면만 넣어 둡니다. 기록은 다루지 않아요. */
var C='maeil-check-cache-1';
self.addEventListener('install',function(e){self.skipWaiting();});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(ks){return Promise.all(ks.filter(function(k){return k.indexOf('maeil-check-cache-')===0&&k!==C;}).map(function(k){return caches.delete(k);}));}).then(function(){return self.clients.claim();}));});
self.addEventListener('fetch',function(e){
  var r=e.request;if(r.method!=='GET')return;
  var u=new URL(r.url);
  if(r.mode==='navigate'){
    e.respondWith(fetch(r.url,{cache:'no-cache'}).then(function(res){if(res&&res.ok){var cp=res.clone();caches.open(C).then(function(c){c.put('app-page',cp);});}return res;}).catch(function(){return caches.open(C).then(function(c){return c.match('app-page');}).then(function(hit){return hit||Response.error();});}));
    return;
  }
  if(u.hostname==='cdn.jsdelivr.net'){
    e.respondWith(caches.open(C).then(function(c){return c.match(r).then(function(hit){return hit||fetch(r).then(function(res){if(res&&(res.ok||res.type==='opaque'))c.put(r,res.clone());return res;});});}));
  }
});
