const C="vc1";
self.addEventListener("install",e=>self.skipWaiting());
self.addEventListener("fetch",e=>{const u=e.request.url;
  if(e.request.method!=="GET"||u.includes("firebaseio.com"))return;
  e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open(C).then(x=>x.put(e.request,c));return r}).catch(()=>caches.match(e.request)));
});
