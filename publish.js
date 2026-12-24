// Publishing is confirmed by the person in each app. No account credentials are kept here.
const composers=[
{how:'तस्वीर कॉपी होगी। पोस्ट में Ctrl + V दबाएं, फिर कैप्शन कॉपी करके डालें।',copy:true,url:()=>accounts[0]||'https://www.facebook.com/'},
{how:'कैप्शन भरा मिलेगा और तस्वीर कॉपी होगी। पोस्ट में Ctrl + V दबाएं।',copy:true,url:()=>'https://twitter.com/intent/tweet?text='+encodeURIComponent(xText())},
{how:'तस्वीर डाउनलोड और कैप्शन कॉपी होगा। इंस्टाग्राम में + दबाकर तस्वीर चुनें।',url:()=>'https://www.instagram.com/'},
{how:'तस्वीर डाउनलोड और कैप्शन कॉपी होगा। यूट्यूब में Create → Create post चुनें।',url:()=>'https://www.youtube.com/'},
{how:'कैप्शन भरा मिलेगा और तस्वीर कॉपी होगी। पोस्ट में Ctrl + V दबाएं।',copy:true,url:()=>'https://www.threads.net/intent/post?text='+encodeURIComponent(shortText(490))}]
let posted=new Set,postedFor=''
// X counts Devanagari as two characters and every link as 23.
const xLen=s=>[...s.replace(/https?:\/\/\S+/g,'x'.repeat(23))].reduce((n,c)=>n+(c.codePointAt(0)<=0x10ff&&!(c>='\u0900'&&c<='\u0dff')?1:2),0)
function fit(limit,len){
let cap=d.caps[sel];if(len(cap)<=limit)return cap
let end=[d.url,(cap.match(/#[A-Za-z]\w*/g)||[]).slice(-2).join(' ')].filter(Boolean).join('\n'),words=d.head.split(/\s+/),head=d.head
while(len(head+'\n\n'+end)>limit&&words.length>1){words.pop();head=words.join(' ')+'…'}
return head+'\n\n'+end}
const xText=()=>fit(280,xLen),shortText=n=>fit(n,s=>[...s].length)
async function copyImage(i){
if(!globalThis.ClipboardItem||!navigator.clipboard?.write)return false
try{await navigator.clipboard.write([new ClipboardItem({'image/png':blob(i)})]);return true}catch{return false}}
async function copyText(t){try{await navigator.clipboard.writeText(t);return true}catch{return false}}
async function postTo(k){
let c=composers[k],ok=c.copy&&await copyImage(sel)
if(!ok){download(await blob(sel),'Mooknayak-'+(sel+1)+'.png');await copyText(d.caps[sel])}
let w=window.open(c.url(),'_blank');if(w)w.opener=null
posted.add(k);sharing()
note(!w?'ब्राउज़र ने नया टैब रोका। पॉप-अप की अनुमति दें।':ok?'तस्वीर कॉपी हो गई। खुले टैब में Ctrl + V दबाएं।':'तस्वीर डाउनलोड हो गई। कैप्शन कॉपी है।')}
function sharing(i=-1){
if(i>=5)return wa()
let now=sel+d.head;if(now!==postedFor){postedFor=now;posted.clear()}
modal(i<0?'प्रकाशन केंद्र':net[i],'<div class=pub><canvas id=pubPic></canvas><p>'+esc(d.caps[sel]).replaceAll('\n','<br>')+'</p></div><div class=row>'+btn('copy','कैप्शन कॉपी करें','copy','outline')+btn('one','तस्वीर डाउनलोड','download','outline')+btn('native','ऐप में साझा करें','share-2','outline')+'</div>'+composers.map((c,k)=>i<0||i===k?'<div class="entry send"><div><b>'+net[k]+'</b><small>'+c.how+'</small></div>'+btn('post'+k,posted.has(k)?'✓ फिर खोलें':'पोस्ट खोलें',posted.has(k)?'':'send',posted.has(k)?'outline':'primary')+'</div>':'').join('')+'<div class="entry send"><div><b>व्हाट्सऐप</b><small>चुने हुए ग्राफ़िक्स और खबर का लिंक, ग्रुप और चैनल के लिए।</small></div>'+btn('wa','केंद्र खोलें','message-circle','outline')+'</div><small>अंतिम “पोस्ट” बटन संबंधित ऐप में आप ही दबाएंगे।</small>')
draw($('pubPic'),sel)}
function wa(){
let can=canSend(),web=k=>accounts[k]?link(accounts[k],net[k]+' खोलें'):net[k]+' का लिंक अभी नहीं जोड़ा गया'
modal('व्हाट्सऐप केंद्र','<small>जो ग्राफ़िक न भेजना हो, उसे दबाकर हटा दें।</small><div class=sendgrid>'+names.map((n,i)=>'<button data-do="send'+i+'" aria-pressed='+chosen.has(i)+' aria-label="'+n+'"><canvas></canvas></button>').join('')+'</div><div class=row>'+btn('sendAll','सभी चुनें')+btn('sendNone','सभी हटाएं')+'</div>'+btn('multi',chosen.size+' ग्राफ़िक्स + खबर का लिंक भेजें','send','primary')+'<p>'+(can?'खुले शेयर मेन्यू में व्हाट्सऐप चुनें, फिर ग्रुप और चैनल दोनों चुनकर भेजें। सूची में चैनल न दिखे तो नीचे से खोलें।':'यह ब्राउज़र सीधे फ़ाइल नहीं भेज सकता। चुनी हुई तस्वीरें डाउनलोड होंगी और कैप्शन व लिंक कॉपी होगा। फिर नीचे से ग्रुप या चैनल खोलकर उन्हें डालें।')+'</p>'+[5,6].map(k=>'<div class=entry>'+web(k)+'</div>').join('')+'<div class=row>'+btn('copy','कैप्शन और लिंक कॉपी करें','copy','outline')+link('https://web.whatsapp.com/','व्हाट्सऐप वेब')+btn('accounts','ग्रुप और चैनल जोड़ें','plus')+'</div>')
document.querySelectorAll('.sendgrid canvas').forEach((c,i)=>{c.width=160;c.height=160*canvas(i).height/canvas(i).width;let g=c.getContext('2d');g.imageSmoothingQuality='high';g.drawImage(canvas(i),0,0,c.width,c.height)})}
function canSend(){try{return !!navigator.canShare?.({files:[new File(['x'],'x.png',{type:'image/png'})]})}catch{return false}}
// Encoding takes a second or more per image, so prepare all first and show progress while saving.
async function saveMany(list){let files=await Promise.all(list.map(blob));for(let i=0;i<list.length;i++){if(i)await new Promise(r=>setTimeout(r,900));note('डाउनलोड हो रहा है… '+(i+1)+'/'+list.length);download(files[i],'Mooknayak-'+(list[i]+1)+'.png')}}
let chosen=new Set([0,1,2,3,4,5,6,7,8,9])
function pickSend(i){if(!chosen.delete(i))chosen.add(i);wa()}
async function native(multi){
let text=d.caps[sel],list=multi?[...chosen].sort((a,b)=>a-b):[sel]
if(!list.length)return note('कम से कम एक ग्राफ़िक चुनें।')
if(!canSend()){await copyText(text);if(multi)await saveMany(list);else download(await blob(sel),'Mooknayak-'+(sel+1)+'.png');return note('तस्वीर डाउनलोड हो गई और कैप्शन कॉपी है। अब ऐप में डालें।')}
let files=await Promise.all(list.map(async i=>new File([await blob(i)],'Mooknayak-'+(i+1)+'.png',{type:'image/png'})))
try{await navigator.share({files,text})}catch(e){if(e.name!=='AbortError')note('साझा नहीं हो सका। फ़ाइल डाउनलोड करके ऐप में जोड़ें।')}}
