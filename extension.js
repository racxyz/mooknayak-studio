const allowed=url=>/^https:\/\/(?:(?:www|en|marathi)\.)?themooknayak\.com\//.test(url)
async function inspect(tabId){
try{
await chrome.scripting.executeScript({target:{tabId},files:['reader.js']})
let [{result}]=await chrome.scripting.executeScript({target:{tabId},func:()=>readStory(document,location.href)})
return result
}catch{return null}}
chrome.action.onClicked.addListener(async t=>{
await chrome.storage.local.remove('article')
if(allowed(t.url)){let data=await inspect(t.id);if(data)await enrich(data);if(data)await chrome.storage.local.set({article:{url:t.url,data}})}
chrome.tabs.create({url:chrome.runtime.getURL('index.html')})
})
async function loadPage(url,opener){
if(!allowed(url))return null
let tab=await chrome.tabs.create({url,active:false}),shown=false
for(let i=0;i<110;i++){
await new Promise(r=>setTimeout(r,850))
let t=await chrome.tabs.get(tab.id).catch(()=>null)
if(!t||t.url&&!allowed(t.url))return null
// The person completes a verification page themselves, so bring it to the front once.
let check=/just a moment|attention required|verif|एक क्षण/i.test(t.title||'')
if(check){if(!shown&&i>5){shown=true;await chrome.tabs.update(t.id,{active:true})}continue}
if(!shown&&i>30)break
if(t.status==='complete'||i>4){let data=await inspect(tab.id);if(data&&data.head&&(data.images.length||i>8)){
await enrich(data)
if(shown||!t.active){if(shown&&opener)await chrome.tabs.update(opener,{active:true}).catch(()=>{});await chrome.tabs.remove(t.id).catch(()=>{})}
return data}}
}
return null
}
chrome.runtime.onMessage.addListener((m,s,reply)=>{
if(s.id!==chrome.runtime.id)return
if(m.type==='image'){let item={images:[m.url]};enrich(item).then(()=>reply({photo:item.photo})).catch(()=>reply(null));return true}
if(!allowed(m.url))return
if(m.type==='feed'){fetch(m.url,{credentials:'include',redirect:'error',signal:AbortSignal.timeout(5000)}).then(async r=>{if(!r.ok||!r.headers.get('Content-Type')?.includes('xml'))return reply(null);let text=await r.text();reply(text.length<8000000?{text}:null)}).catch(()=>reply(null));return true}
if(m.type!=='read')return
loadPage(m.url,s.tab?.id).then(reply).catch(()=>reply(null));return true
})
async function enrich(a){
for(let src of a.images.slice(0,2))try{
if(!/^https:\/\/(?:(?:images|media|gumlet)\.assettype\.com|images\.quintype\.com|(?:www\.|marathi\.|en\.)?themooknayak\.com)\//.test(src))continue
let r=await fetch(src,{credentials:'omit',signal:AbortSignal.timeout(6000)}),b=await r.blob()
if(!r.ok||b.size>6500000||!/^image\/(jpeg|webp|avif|png)$/.test(b.type))continue
let bytes=new Uint8Array(await b.arrayBuffer()),s=''
for(let i=0;i<bytes.length;i+=8192)s+=String.fromCharCode(...bytes.subarray(i,i+8192))
a.photo='data:'+b.type+';base64,'+btoa(s);break
}catch{}
}
