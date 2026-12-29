// Itinetudo: guarda o aplicativo e as fotos já vistas para funcionar sem internet
const APP='itinetudo-app-2',PIC='itinetudo-fotos-1',MAX=300;
self.addEventListener('install',e=>e.waitUntil(caches.open(APP).then(c=>c.addAll(['./','manifest.webmanifest','icone-192.png'])).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('itinetudo-')&&x!==APP&&x!==PIC).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
// página: sempre a versão mais nova; a guardada só entra sem internet ou com rede muito lenta
async function page(req){const c=await caches.open(APP),net=fetch(req).then(r=>{if(r.ok)c.put('./',r.clone());return r}),old=await c.match('./');if(!old)return net;
 return Promise.race([net.catch(()=>old),new Promise(r=>setTimeout(()=>r(old),6000))])}
async function photo(req){const c=await caches.open(PIC),hit=await c.match(req.url);if(hit)return hit;
 try{const r=await fetch(req.url,{mode:'cors',credentials:'omit'});if(r.ok){await c.put(req.url,r.clone());const k=await c.keys();if(k.length>MAX)await Promise.all(k.slice(0,k.length-MAX).map(x=>c.delete(x)))}return r}catch{return fetch(req)}}
self.addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
 if(q.mode==='navigate'&&u.origin===location.origin)return e.respondWith(page(q));
 if(u.origin===location.origin)return e.respondWith(fetch(q).catch(()=>caches.match(q)));
 if(q.destination==='image'&&u.hostname.endsWith('.wikimedia.org'))e.respondWith(photo(q))});
