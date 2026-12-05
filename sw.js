const CACHE='python-studio-app-v1';
const PY='python-studio-pyodide-v1';
const CORE=['pyodide.js','pyodide.asm.js','pyodide.asm.wasm','python_stdlib.zip','pyodide-lock.json'];
self.addEventListener('install',event=>{
 event.waitUntil((async()=>{
  const c=await caches.open(CACHE);
  await c.addAll(['./','./index.html','./manifest.webmanifest','./setup-runtime.json']);
  // Keep the runtime script available locally as part of the app shell.
  const p=await caches.open(PY);
  for(const f of CORE){
   const response=await fetch('https://cdn.jsdelivr.net/pyodide/v0.27.7/full/'+f);
   if(!response.ok)throw new Error('Could not cache '+f);
   await p.put(new URL('./pyodide/'+f,self.registration.scope).href,response);
  }
  await self.skipWaiting();
 })());
});
self.addEventListener('activate',event=>event.waitUntil((async()=>{await self.clients.claim();})()));
self.addEventListener('fetch',event=>{
 const url=new URL(event.request.url);
 if(url.origin===self.location.origin){
  event.respondWith((async()=>{
   const cached=await caches.match(event.request);
   if(cached)return cached;
   try{const r=await fetch(event.request);return r;}catch(e){return new Response('This file is not available offline.',{status:503});}
  })());
 }
});
