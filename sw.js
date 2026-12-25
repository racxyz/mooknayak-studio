const key='mookstudio-72'
const files=['./','index.html','style.css','caption.js','design.js','publish.js','app.js','media.js','reader.js','auto.js','paste.js','helper.js','icons.js','zip.js','logo.png','logo-en.png','logo-en-color.png','logo-mr.png','logo-mr-color.png','photo.jpg','icon.png','app.webmanifest','NotoSansDevanagari-Bold.ttf','NotoSansDevanagari-Regular.ttf']
self.oninstall=e=>e.waitUntil(caches.open(key).then(c=>c.addAll(files.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting()))
// Other tools share this origin, so remove only this studio's old caches.
self.onactivate=e=>e.waitUntil(caches.keys().then(all=>Promise.all(all.filter(k=>k.startsWith('mookstudio-')&&k!==key).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))
self.onfetch=e=>{if(e.request.method==='GET'&&e.request.url.startsWith(self.registration.scope))e.respondWith(fetch(e.request,{cache:'no-cache'}).catch(()=>caches.open(key).then(c=>c.match(e.request,{ignoreSearch:true}))))}
