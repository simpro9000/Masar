// Masar service worker. Scope: the app shell only. Landing/auth pages and every cross-origin request (Supabase, Google) are never touched.
var V="masar-v1";
var SHELL=["/app","/manifest.webmanifest","/fonts/cairo-arabic.v1.woff2","/fonts/cairo-latin.v1.woff2","/icons/icon-192.png","/icons/icon-512.png","/icons/apple-touch-icon.png"];
self.addEventListener("install",function(e){e.waitUntil(caches.open(V).then(function(c){return c.addAll(SHELL);}));}); // no skipWaiting: the app asks the user first
self.addEventListener("activate",function(e){e.waitUntil(caches.keys().then(function(ks){return Promise.all(ks.filter(function(k){return k!==V;}).map(function(k){return caches.delete(k);}));}).then(function(){return self.clients.claim();}));});
self.addEventListener("message",function(e){if(e.data&&e.data.type==="SKIP_WAITING")self.skipWaiting();});
self.addEventListener("fetch",function(e){
  var r=e.request;if(r.method!=="GET")return;
  var u=new URL(r.url);if(u.origin!==location.origin)return;
  var p=u.pathname;
  if(p==="/app"){ // stale-while-revalidate: instant open, fresh copy for next time
    e.respondWith(caches.open(V).then(function(c){return c.match("/app").then(function(hit){
      var net=fetch("/app",{cache:"no-cache"}).then(function(res){if(res&&res.ok)c.put("/app",res.clone());return res;}).catch(function(){return hit;});
      return hit||net;});}));
    return;
  }
  if(p.indexOf("/fonts/")===0||p.indexOf("/icons/")===0||p==="/manifest.webmanifest"){ // cache-first
    e.respondWith(caches.match(r).then(function(hit){return hit||fetch(r);}));
  }
});
