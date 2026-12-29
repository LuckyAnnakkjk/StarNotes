const CACHE='starnotes-v1';
const APP=['./','index.html','local.js','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(APP)));self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
function arquivo(id){return new Promise((ok,erro)=>{const r=indexedDB.open('starnotes',1);
  r.onupgradeneeded=()=>{r.result.createObjectStore('docs');r.result.createObjectStore('arquivos')};
  r.onsuccess=()=>{const g=r.result.transaction('arquivos').objectStore('arquivos').get(id);g.onsuccess=()=>{ok(g.result);r.result.close()};g.onerror=erro};r.onerror=erro})}
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  const m=new URL(e.request.url).pathname.match(/\/_blob\/([^/]+)$/);
  if(m){e.respondWith(arquivo(decodeURIComponent(m[1])).then(b=>b?new Response(b,{headers:{'Content-Type':b.type}}):new Response('',{status:404})));return}
  e.respondWith(fetch(e.request).then(r=>{const copia=r.clone();caches.open(CACHE).then(c=>c.put(e.request,copia));return r}).catch(()=>caches.match(e.request)));
});
