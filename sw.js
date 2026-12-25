const CACHE='agent-master-pro-v3';
const ASSETS=['./','./index.html','./manifest.json','./icon-192.png','./icon-512.png',
'https://cdn.tailwindcss.com',
'https://www.gstatic.com/firebasejs/9.23.0/firebase-app-compat.js',
'https://www.gstatic.com/firebasejs/9.23.0/firebase-auth-compat.js',
'https://www.gstatic.com/firebasejs/9.23.0/firebase-firestore-compat.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>Promise.allSettled(ASSETS.map(u=>c.add(u)))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET')return;
 const url=new URL(e.request.url);
 // Firebase API/auth traffic: network only (Firestore SDK handles its own offline queue)
 if(/firestore\.googleapis\.com|identitytoolkit|securetoken/.test(url.hostname))return;
 if(e.request.mode==='navigate'){
  e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open(CACHE).then(cache=>cache.put('./index.html',c));return r}).catch(()=>caches.match('./index.html')));
  return;
 }
 // Static/CDN/font assets: cache-first so the app opens fully offline after first online load
 e.respondWith(caches.match(e.request,{ignoreSearch:false}).then(hit=>hit||fetch(e.request).then(r=>{const c=r.clone();caches.open(CACHE).then(cache=>cache.put(e.request,c));return r})));
});
