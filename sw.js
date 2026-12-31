const version='4.5.0',key='mooknayak-app-'+version
const files=['./','index.html','style.css','caption.js','design.js','publish.js','app.js','media.js','reader.js','auto.js','paste.js','helper.js','updates.js','icons.js','zip.js','logo.png','logo-en.png','logo-en-color.png','logo-mr.png','logo-mr-color.png','photo.jpg','icon.png','app.webmanifest','NotoSansDevanagari-Bold.ttf','NotoSansDevanagari-Regular.ttf']
// Other tools share this origin, so look only at entries saved under this studio's address.
async function oldCaches(){
let found=[]
for(let name of await caches.keys()){
if(name===key||!/^(mookstudio-|mooknayak-app-)/.test(name))continue
let store=await caches.open(name),mine=(await store.keys()).filter(r=>r.url.startsWith(self.registration.scope))
if(mine.length)found.push({name,store,mine})}
return found}
self.addEventListener('install',e=>e.waitUntil((async()=>{
let store=await caches.open(key)
await store.addAll(files.map(f=>new Request(f,{cache:'reload'})))
// Versions up to 4.4 have no update button, so replace them directly. Later ones wait for the click.
if((await oldCaches()).some(c=>c.name.startsWith('mookstudio-')))await self.skipWaiting()})()))
self.addEventListener('message',e=>{if(e.data==='update')self.skipWaiting()})
self.addEventListener('activate',e=>e.waitUntil((async()=>{
for(let {name,store,mine} of await oldCaches()){
await Promise.all(mine.map(r=>store.delete(r)))
if(!(await store.keys()).length)await caches.delete(name)}
await self.clients.claim()})()))
self.addEventListener('fetch',e=>{
if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return
e.respondWith(caches.open(key).then(c=>c.match(e.request,{ignoreSearch:true})).then(r=>r||fetch(e.request)))})
