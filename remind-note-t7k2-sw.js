/* 리마인드 노트 시험 쪽 전용 도우미. 맡는 범위는 /remind-note-t7k2.html 한 쪽뿐이에요(홈페이지 다른 쪽은 건드리지 않아요).
   하는 일: 앱 화면과 글꼴을 이 휴대폰에 넣어 두었다가, 인터넷이 끊기면 넣어 둔 것으로 열어요. 기록은 다루지 않아요. */
var C='remind-note-cache-1';
self.addEventListener('install',function(e){self.skipWaiting();});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(ks){return Promise.all(ks.filter(function(k){return k.indexOf('remind-note-cache-')===0&&k!==C;}).map(function(k){return caches.delete(k);}));}).then(function(){return self.clients.claim();}));});
self.addEventListener('fetch',function(e){
  var r=e.request;if(r.method!=='GET')return;
  var u=new URL(r.url);
  if(r.mode==='navigate'){
    e.respondWith(fetch(r.url,{cache:'no-cache'}).then(function(res){if(res&&res.ok){var cp=res.clone();caches.open(C).then(function(c){c.put('app-page',cp);});}return res;}).catch(function(){return caches.open(C).then(function(c){return c.match('app-page');}).then(function(hit){return hit||Response.error();});}));
    return;
  }
  if(u.hostname==='cdn.jsdelivr.net'||(u.origin===self.location.origin&&u.pathname.indexOf('/assets/')===0)){
    e.respondWith(caches.open(C).then(function(c){return c.match(r).then(function(hit){return hit||fetch(r).then(function(res){if(res&&(res.ok||res.type==='opaque'))c.put(r,res.clone());return res;});});}));
  }
});
