const V='bible66-4',F=['./','manifest.webmanifest','icon-192.png','icon-512.png','fonts/Galmuri11.woff2','fonts/Galmuri11-Bold.woff2'];
addEventListener('install',e=>{skipWaiting();e.waitUntil(caches.open(V).then(c=>c.addAll(F)))});
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('bible66-')&&x!==V).map(x=>caches.delete(x)))).then(()=>clients.claim())));
// 온라인이면 새 내용을, 오프라인이면 저장된 내용을 보여 줍니다.
addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||!(u.origin===location.origin||u.hostname.startsWith('fonts.')))return;
e.respondWith(fetch(e.request).then(r=>{if(r.ok){const c=r.clone();e.waitUntil(caches.open(V).then(x=>x.put(e.request,c)))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||(e.request.mode==='navigate'?caches.match('./'):Response.error()))))});
