// Substitui os serviços do Claude: os dados ficam neste navegador (IndexedDB).
(()=>{
const abrir=()=>new Promise((ok,erro)=>{const r=indexedDB.open('starnotes',1);
  r.onupgradeneeded=()=>{r.result.createObjectStore('docs');r.result.createObjectStore('arquivos')};
  r.onsuccess=()=>ok(r.result);r.onerror=()=>erro(r.error)});
let banco;
async function tx(loja,modo,fn){
  banco||=await abrir();
  return new Promise((ok,erro)=>{const t=banco.transaction(loja,modo),r=fn(t.objectStore(loja));
    t.oncomplete=()=>ok(r.result);t.onerror=t.onabort=()=>erro(t.error)});
}
const sw='serviceWorker' in navigator?navigator.serviceWorker.register('sw.js').then(()=>navigator.serviceWorker.ready).then(()=>
  navigator.serviceWorker.controller||new Promise(ok=>{navigator.serviceWorker.addEventListener('controllerchange',ok,{once:true});setTimeout(ok,3000)})).catch(()=>null):Promise.resolve(null);
const db={collection:()=>({
  doc:id=>({set:v=>tx('docs','readwrite',s=>s.put(JSON.parse(JSON.stringify(v)),id)),delete:()=>tx('docs','readwrite',s=>s.delete(id))}),
  onSnapshot(ok,erro){(async()=>{
    await sw;
    const ids=await tx('docs','readonly',s=>s.getAllKeys()),vals=await tx('docs','readonly',s=>s.getAll());
    ok({docs:ids.map((id,i)=>({id,data:()=>vals[i]}))});
  })().catch(erro)}
})};
const assets={
  async upload(f){
    if(!(await sw)||!navigator.serviceWorker.controller)throw {code:'unavailable'};
    if(!/^image\/(png|jpeg|gif|webp)$/.test(f.type))throw {code:'unsupported_type'};
    if(f.size>32*1024*1024)throw {code:'too_large'};
    const id=crypto.randomUUID();await tx('arquivos','readwrite',s=>s.put(f,id));return {id};
  },
  delete:id=>tx('arquivos','readwrite',s=>s.delete(id))
};
navigator.storage?.persist?.();
window.claude={use:async n=>({db,assets,user:{id:async()=>'local'}})[n]||null};
})();
