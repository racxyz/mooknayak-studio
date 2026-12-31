// "Send to Studio": runs only when the person clicks it on a story they have open.
const studioURL='https://racxyz.github.io/mooknayak-studio/'
function sendStory(studio){
if(!/(^|\.)themooknayak\.com$/.test(location.hostname)){alert('यह बटन द मूकनायक की खबर वाले पेज पर दबाएं।');return}
let a=readStory(document,location.href)
if(!a){alert('इस पेज पर खबर नहीं मिली। खबर पूरी खुलने के बाद फिर दबाएं।');return}
let data={url:location.origin+location.pathname,head:a.head,desc:a.desc,text:a.text.slice(0,6000),images:a.images}
let to=studio+'#story='+encodeURIComponent(JSON.stringify(data))
if(!window.open(to,'mookstudio'))location.href=to
}
const bookmarklet=()=>'javascript:'+encodeURIComponent('(()=>{'+readStory+'\n;('+sendStory+')('+JSON.stringify(studioURL)+')})()')
function receiveStory(){
if(!location.hash.startsWith('#story='))return
let raw=location.hash.slice(7)
history.replaceState(null,'',location.pathname+location.search)
try{
let o=JSON.parse(decodeURIComponent(raw)),text=(v,n)=>typeof v==='string'?v.slice(0,n):''
if(!valid(o.url)||text(o.head,280).length<8)throw Error()
if(dialog.open)dialog.close()
extract(o.url,null,{head:text(o.head,280),desc:text(o.desc,700),text:text(o.text,6000),images:(Array.isArray(o.images)?o.images:[]).filter(v=>typeof v==='string').slice(0,5),pasted:true,sent:true})
}catch{setProgress('भेजी गई खबर अधूरी थी। खबर के पेज से फिर भेजें।')}
}
actions.helper=()=>{
modal('एक क्लिक में खबर लाएं','<p><b>तरीका १ · “स्टूडियो में भेजें” बटन</b> (सबसे आसान, एक बार जोड़ें)</p><ol><li>बुकमार्क बार दिखाने के लिए <kbd>Ctrl + Shift + B</kbd> दबाएं।</li><li>नीचे का बटन माउस से खींचकर बुकमार्क बार पर छोड़ें।</li><li>द मूकनायक की कोई भी खबर खोलें और वही बुकमार्क दबाएं।</li></ol><a id=bm class=drag>⚡ स्टूडियो में भेजें</a>'+btn('copyBm','मोबाइल के लिए बुकमार्क का पता कॉपी करें','copy')+'<small>मोबाइल: कोई भी पेज बुकमार्क करें और उसका पता बदलकर कॉपी किया पता रखें।</small><hr><p><b>तरीका २ · क्रोम सहायक</b> (सिर्फ़ लिंक पेस्ट करने से खबर आएगी)</p><ol><li>सहायक डाउनलोड करें और ज़िप को खोलें।</li><li>क्रोम में <kbd>chrome://extensions</kbd> खोलें और Developer mode चालू करें।</li><li>“Load unpacked” दबाकर खुला फ़ोल्डर चुनें, फिर स्टूडियो रीफ़्रेश करें।</li></ol>'+btn('getHelper','सहायक डाउनलोड करें','download','primary'))
$('bm').href=bookmarklet()
$('bm').onclick=e=>{e.preventDefault();note('इसे दबाएं नहीं, खींचकर बुकमार्क बार पर छोड़ें।')}
}
actions.copyBm=async()=>{await navigator.clipboard.writeText(bookmarklet());note('बुकमार्क का पता कॉपी हो गया।')}
actions.getHelper=async()=>{
note('सहायक तैयार हो रहा है…')
let list=['manifest.json','extension.js','bridge.js','reader.js','index.html','style.css','caption.js','design.js','publish.js','app.js','media.js','auto.js','paste.js','helper.js','updates.js','version.json','icons.js','zip.js','logo.png','logo-en.png','logo-en-color.png','logo-mr.png','logo-mr-color.png','icon.png','photo.jpg','NotoSansDevanagari-Bold.ttf','NotoSansDevanagari-Regular.ttf','fonts.txt','lucide.txt'],z=new JSZip
await Promise.all(list.map(async f=>{let r=await fetch(f);if(!r.ok)throw Error(f);z.file('mooknayak-helper/'+f,await r.blob())}))
download(await z.generateAsync({type:'blob'}),'mooknayak-helper.zip');note('सहायक डाउनलोड हो गया।')}
if(!inExtension)window.name='mookstudio'
window.addEventListener('hashchange',receiveStory)
receiveStory()
