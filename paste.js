// Process only a deliberate paste, without background clipboard access.
function normalizeLink(s){
s=s.trim().replace(/^\[[^\]]*\]\((https?:\/\/[^)]+)\)$/i,'$1').replace(/^http:\/\//i,'https://').replace(/^ttps:\/\//i,'https://')
if(/^(?:(?:www|en|marathi)\.)?themooknayak\.com\//i.test(s))s='https://'+s
return s}
function clipStory(plain,html,base){
let safe=document.createElement('template');safe.innerHTML=html||''
let frag=safe.content
for(let e of frag.querySelectorAll('nav,aside,footer,script,style,noscript,form,button,iframe,[aria-hidden=true],.advertisement'))e.remove()
let clean=t=>(t||'').replace(/[\u200b\ufeff]/g,'').replace(/\s+/g,' ').trim()
let noise=t=>/^(home$|advertisement|विज्ञापन|शेयर करें|फोटो[: ]|photo[: ]|image[: ]|by |published|updated|लेखक|अपडेट|प्रकाशित|https?:\/\/|follow us|subscribe|read also|यह भी पढ़ें|ये भी पढ़ें|इसे भी पढ़ें|संबंधित खबरें|related stories|share |whatsapp|facebook|click here|comments|copyright|more from|ताज़ा खबरें|मुख्य पृष्ठ|हमसे जुड़ें)/i.test(t)
let lines=plain.split(/\r?\n/).map(clean).filter(Boolean)
let h=frag.querySelector('article h1,main h1,h1,[itemprop=headline]'),head=clean(h?.textContent)
let paras=[...frag.querySelectorAll('article p,[itemprop=articleBody] p,main p')];if(!paras.length)paras=[...frag.querySelectorAll('p')]
if(!head||head.length<10)head=lines.find(t=>!noise(t)&&t.length>=16&&t.length<=280&&!/^\d+([:./-]\d+)+/.test(t))||''
if(!head&&lines[0]?.length>280)head=lines[0].split(/[।!?]|\.\s/)[0].slice(0,180)
let start=lines.indexOf(head)
let body=paras.filter(p=>!h||(h.compareDocumentPosition(p)&4)).map(p=>clean(p.textContent)).filter(t=>t.length>=30&&!noise(t))
if(!body.length)body=lines.slice(start>=0?start+1:0)
let out=[]
for(let t of body){if(/^(related (stories|news)|संबंधित खबरें|इन्हें भी पढ़ें|और खबरें|all rights reserved|विज्ञापन समाप्त|copyright)/i.test(t))break
if(t!==head&&t.length>20&&!noise(t)&&!out.includes(t))out.push(t)}
if(!head||!out.length||/^(?:please wait|just a moment|verifying|checking your browser|attention required|one moment)|^(?:access (?:denied|restricted)|(?:404|403)?\W*(?:page )?not found|(?:403 )?forbidden|(?:you have been )?blocked|enable javascript.*|captcha)\W*$|verify you are human/i.test(head))return null
let images=[],photo=''
for(let e of frag.querySelectorAll('img')){
let v=e.getAttribute('data-src')||e.getAttribute('src')
if(!v||/logo|avatar|icon|placeholder|favicon|author[-_]/i.test(v)||(+e.getAttribute('width')>0&&+e.getAttribute('width')<180))continue
if(/^data:image\/(png|jpeg|webp|avif);base64,/.test(v)&&v.length<9000000){if(!photo)photo=v;continue}
try{let url=new URL(v,base);if(url.protocol==='https:'&&/(^|\.)(themooknayak\.com|assettype\.com|quintype\.com)$/.test(url.hostname))images.push(url.href)}catch{}
}
return {head:head.slice(0,280),desc:out[0].slice(0,420),text:out.join('\n').slice(0,16000),images:[...new Set(images)].slice(0,2),photo,pasted:true}
}
function fallbackPanel(u,msg){
$('problem').hidden=false;$('openNews').href=u;$('why').textContent=msg
$('clip').value='';$('clipNote').textContent=''
$('problem').scrollIntoView({block:'nearest',behavior:'smooth'})
}
let copiedHTML='',pasteCounter=0
function openClip(){
let u=normalizeLink($('url').value)
if(!valid(u)){note('पहले खबर का लिंक डालें।');$('url').focus();return}
request++;fallbackPanel(u,'खबर के पेज पर शीर्षक से आखिरी पैराग्राफ़ तक कॉपी करें। कंप्यूटर पर पूरा पेज भी कॉपी कर सकते हैं।');$('clip').focus()
}
actions.pasteStory=openClip
async function importCopy(text,html='',f){
let u=normalizeLink($('url').value)
if(!valid(u)){note('खबर का सही लिंक पहले डालें।');return}
let n=++pasteCounter
if($('problem').hidden)fallbackPanel(u,'खुली खबर की सामग्री यहाँ पेस्ट करें।')
$('clip').value=text;copiedHTML=html
let data=clipStory(text,html,u)
if(!data){$('clipNote').textContent='शीर्षक और कम से कम एक पैराग्राफ़ साथ कॉपी करें। सिर्फ़ लिंक या सत्यापन पेज से लेख नहीं मिलेगा।';return}
if(f?.type.startsWith('image/'))try{data.photo=compress(await img(await readFile(f)))}catch{}
if(n!==pasteCounter)return
$('clipNote').textContent='खबर मिल गई। डिज़ाइन बन रहे हैं…'
await extract(u,null,data)}
function handleCopy(e){
let cb=e.clipboardData,plain=cb?.getData('text/plain')||'',html=cb?.getData('text/html')||''
if(!plain.trim()||valid(normalizeLink(plain))&&!plain.trim().includes('\n'))return
if(!valid(normalizeLink($('url').value))||plain.trim().length<35)return
e.preventDefault();e.stopImmediatePropagation();clearTimeout(lastPaste);request++
importCopy(plain,html,cb.files?.[0])}
$('clip').addEventListener('paste',handleCopy,true)
$('url').addEventListener('paste',handleCopy,true)
$('clip').oninput=()=>{copiedHTML=''}
actions.clipApply=()=>importCopy($('clip').value,copiedHTML)
$('clip').ondragover=e=>e.preventDefault()
$('clip').ondrop=e=>{e.preventDefault();importCopy(e.dataTransfer.getData('text/plain'),e.dataTransfer.getData('text/html'))}
function refreshReader(){
let active=inExtension||document.documentElement.dataset.mookReader
$('readerState').innerHTML=active?'● ब्राउज़र सहायक जुड़ा है':'<button data-do=helper>⚡ एक क्लिक में खबर लाना चालू करें</button>'
}
refreshReader();window.addEventListener('load',refreshReader)

