// Tells editors about a new version as soon as the studio opens, and installs it on one click.
const VERSION='4.5.0',SITE='https://racxyz.github.io/mooknayak-studio/',HOUR=3600000
let offer=null,registration=null,updating=false,otherTab=false,checked=0
const shortVersion=v=>String(v).replace(/^(\d+\.\d+)\.0$/,'$1')
async function releaseInfo(){let r=await fetch((inExtension?SITE:'./')+'version.json',{cache:'no-store'});if(!r.ok)throw Error('HTTP '+r.status);return r.json()}
const noteList=a=>a?.length?'<ul>'+a.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul>':''
function showOffer(){
let box=$('update');box.hidden=!offer||!updating&&Date.now()<get('updateLater',0);if(box.hidden)return
box.innerHTML='<div><h2>'+(offer.version?'नया वर्ज़न '+esc(shortVersion(offer.version))+' तैयार है':'नया वर्ज़न तैयार है')+'</h2>'+noteList(offer.notes)+'<small>'+(inExtension?'क्रोम सहायक पुराना है। स्टूडियो के ⚡ बटन से नया सहायक डाउनलोड करें और पुराने फ़ोल्डर की जगह रखें।':'आपका मसौदा और सहेजी पोस्ट सुरक्षित रहेंगी।')+'</small></div><div class=row>'+btn('updateNow',updating?'अपडेट हो रहा है…':inExtension?'स्टूडियो खोलें':'अभी अपडेट करें','refresh-cw','primary')+btn('updateLater','बाद में')+'</div>'
box.querySelectorAll('button').forEach(b=>b.disabled=updating);icons()}
async function versionWaiting(){
let info={}
try{info=await releaseInfo()}catch{}
// The first visit after 4.4 already runs the new files, so there is nothing to offer.
if(info.version===VERSION)return
offer=info;showOffer()}
function watchWorker(w){w?.addEventListener('statechange',()=>{if(w.state==='installed'&&navigator.serviceWorker.controller)versionWaiting()})}
async function checkUpdate(asked=false){
if(!asked&&Date.now()-checked<HOUR)return
checked=Date.now()
try{
if(inExtension){let info=await releaseInfo();if(info.version.localeCompare(VERSION,undefined,{numeric:true})>0){offer=info;showOffer()}}
else if(registration)await registration.update()
}catch{if(asked)note('जाँच नहीं हो सकी। इंटरनेट देखें।');return}
if(!asked)return
if(dialog.open)dialog.close()
if(offer){save('updateLater',0);showOffer();$('update').scrollIntoView({block:'center'})}
else note(registration?.installing||registration?.waiting?'नया वर्ज़न आ रहा है…':'आपके पास सबसे नया वर्ज़न है: '+shortVersion(VERSION))}
actions.checkUpdate=()=>checkUpdate(true)
const helpPanel=actions.help
actions.help=()=>{helpPanel();$('body').insertAdjacentHTML('beforeend','<hr><small>स्टूडियो का वर्ज़न '+shortVersion(VERSION)+'</small>'+btn('checkUpdate','अपडेट जाँचें','refresh-cw','outline'));icons()}
actions.updateLater=()=>{save('updateLater',Date.now()+24*HOUR);showOffer()}
actions.updateNow=()=>{
if(inExtension)return void window.open(SITE,'_blank','noopener')
updating=true;showOffer()
let w=registration?.waiting
if(!w||otherTab)return location.reload()
w.postMessage('update');setTimeout(()=>location.reload(),6000)}
if(!inExtension&&'serviceWorker'in navigator&&isSecureContext){
let sw=navigator.serviceWorker,returning=!!sw.controller
sw.register('./sw.js',{updateViaCache:'none'}).then(r=>{
registration=r;checked=Date.now()
if(r.waiting&&sw.controller)versionWaiting()
watchWorker(r.installing);r.addEventListener('updatefound',()=>watchWorker(r.installing))}).catch(()=>{})
// Another tab may have updated. Keep the work in this one and leave the notice up.
sw.addEventListener('controllerchange',()=>{if(updating)location.reload();else if(offer){otherTab=true;showOffer()}})
let before=get('version','');save('version',VERSION)
if(returning&&before!==VERSION)releaseInfo().then(info=>{if(info.version===VERSION&&!dialog.open)modal('स्टूडियो अपडेट हो गया: '+shortVersion(VERSION),noteList(info.notes)+btn('close','ठीक है','','primary'))}).catch(()=>{})
}else if(inExtension)checkUpdate()
document.addEventListener('visibilitychange',()=>{if(!document.hidden)checkUpdate()})
setInterval(()=>checkUpdate(),HOUR)
