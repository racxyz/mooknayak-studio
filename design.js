// Five branded layouts. Every size is drawn on a 1080-wide board of height H.
const NAVY='#0a1a3f',INK='#071229',PAPER='#f6efe0',SUN='#ffd21f',RED='#e0162b'
const sections={hi:{dalit:'दलित समाचार',tribal:'आदिवासी समाचार',adivasi:'आदिवासी समाचार',women:'महिला समाचार',minority:'अल्पसंख्यक समाचार',education:'शिक्षा',health:'स्वास्थ्य',politics:'राजनीति',farmer:'किसान समाचार',climate:'पर्यावरण',environment:'पर्यावरण',lgbtq:'LGBTQ समाचार',governance:'शासन',society:'समाज',discussion:'चर्चा',labour:'श्रमिक समाचार',fact:'फ़ैक्ट चेक',india:'देश'},mr:{dalit:'दलित बातम्या',tribal:'आदिवासी बातम्या',adivasi:'आदिवासी बातम्या',women:'महिला बातम्या',minority:'अल्पसंख्याक बातम्या',education:'शिक्षण',health:'आरोग्य',politics:'राजकारण',farmer:'शेतकरी बातम्या',climate:'पर्यावरण',environment:'पर्यावरण',society:'समाज',india:'देश'}}
// The label comes only from the story's own section in its link.
function kicker(){
let part='';try{part=new URL(d.url).pathname.replace(/^\/amp\/story/,'').split('/').filter(Boolean)}catch{}
if(!part||part.length<2)return d.lang==='en'?'THE MOOKNAYAK':'द मूकनायक'
let key=part[0].toLowerCase()
if(d.lang==='en'){let t=key.replace(/-/g,' ').toUpperCase().slice(0,22);return /^(DALIT|TRIBAL|WOMEN|MINORITY|LGBTQ\W*|FARMERS?)$/.test(t)?t+' NEWS':t}
let map=sections[d.lang]||sections.hi,hit=Object.keys(map).find(k=>key.startsWith(k));return hit?map[hit]:'द मूकनायक'}
function draw(c,j){
let [w,h]=$('size').value.split(' × ').map(Number);c.width=w;c.height=h
let g=c.getContext('2d'),H=1080*h/w,wide=H<800,tall=H>1300,B=brand.color,title=d.head.trim(),label=kicker()
g.scale(w/1080,w/1080);g.imageSmoothingQuality='high'
const box=(x,y,a,b,col)=>{g.fillStyle=col;g.fillRect(x,y,a,b)}
const font=(s,bold=true)=>g.font=(bold?'bold ':'')+s+'px dev, sans-serif'
const poly=p=>{g.beginPath();p.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath()}
function txt(t,x,y,s,col,align='left',max=1e4,bold=true){font(s,bold);g.fillStyle=col;g.textAlign=align;g.textBaseline='alphabetic';g.fillText(t,x,y,max)}
function pic(x,y,a,b,mono=false){
box(x,y,a,b,NAVY)
if(!photo){for(let k=-b;k<a;k+=54){g.save();g.beginPath();g.rect(x,y,a,b);g.clip();g.strokeStyle='#ffffff12';g.lineWidth=16;g.beginPath();g.moveTo(x+k,y+b);g.lineTo(x+k+b,y);g.stroke();g.restore()}return}
let z=Math.max(a/photo.width,b/photo.height)*(d.zoom||1),u=z*photo.width,v=z*photo.height
g.save();g.beginPath();g.rect(x,y,a,b);g.clip();if(mono)g.filter='grayscale(1) contrast(1.15)'
g.drawImage(photo,x+(a-u)*(d.x??.5),y+(b-v)*(d.y??.5),u,v);g.restore()}
// Fits the headline in its area. style(k,n) returns [text colour, highlight colour].
function lines(t,x,y,a,b,size,style,align='left',lead=1.34){
let arr,s=Math.round(size*(d.font||1)),words=t.split(/\s+/)
for(;s>14;s-=2){font(s);arr=[''];for(let word of words){let last=arr.length-1,str=(arr[last]+' '+word).trim();if(arr[last]&&g.measureText(str).width>a)arr.push(word);else arr[last]=str}
if(arr.length*s*lead<=b&&arr.every(v=>g.measureText(v).width<=a))break}
if(arr.length>1&&!/\s/.test(arr.at(-1))&&/\s\S+\s/.test(arr.at(-2)+' ')){let p=arr.at(-2).split(' '),q=p.pop()+' '+arr.at(-1);if(p.length&&g.measureText(q).width<=a){arr[arr.length-2]=p.join(' ');arr[arr.length-1]=q}}
let step=s*lead,top=y+(b-arr.length*step)/2,X=align==='center'?x+a/2:x
arr.forEach((v,k)=>{let [col,hi]=style(k,arr.length),base=top+step*k+step*.5+s*.3
if(hi){font(s);let m=g.measureText(v).width,p=s*.2;box((align==='center'?X-m/2:X)-p,base-s*.97,m+p*2,step*.985,hi)}
txt(v,X,base,s,col,align)})
return {top,bottom:top+arr.length*step,s}}
function logoAt(x,y,a,tint,plate){
let b=a*logo.height/logo.width
if(tint&&brand.logo!=='logo.png'){tint='';plate=plate||NAVY}
if(plate)box(x-16,y-13,a+32,b+26,plate)
if(!tint){g.drawImage(logo,x,y,a,b);return b}
let t=document.createElement('canvas');t.width=logo.width;t.height=logo.height;let q=t.getContext('2d');q.drawImage(logo,0,0);q.globalCompositeOperation='source-in';q.fillStyle=tint;q.fillRect(0,0,t.width,t.height);g.drawImage(t,x,y,a,b);return b}
function chip(t,x,y,s,bg,col,right=false){font(s);let m=g.measureText(t).width+s*1.1;if(right)x-=m;box(x,y,m,s*1.7,bg);txt(t,x+s*.55,y+s*1.17,s,col);return m}
// The pen nib is taken from the idea in the masthead logo.
function nib(x,y,a,b){g.beginPath();g.moveTo(x+a/2,y+b);g.bezierCurveTo(x+a*.36,y+b*.76,x,y+b*.62,x,y+b*.4);g.bezierCurveTo(x,y+b*.24,x+a*.13,y+b*.1,x+a*.17,y);g.lineTo(x+a*.83,y);g.bezierCurveTo(x+a*.87,y+b*.1,x+a,y+b*.24,x+a,y+b*.4);g.bezierCurveTo(x+a,y+b*.62,x+a*.64,y+b*.76,x+a/2,y+b);g.closePath()}
function dots(x,y,cols,rows,gap,col,grow=0){g.fillStyle=col;for(let i=0;i<cols;i++)for(let k=0;k<rows;k++){let r=gap*.13+grow*(i/cols)*gap*.27;g.beginPath();g.arc(x+i*gap,y+k*gap,r,0,7);g.fill()}}
const site='themooknayak.com',LW=wide?235:300

if(j===0){ // Aawaz: full photo, highlighted headline strips and sound waves
pic(0,0,1080,H);let gr=g.createLinearGradient(0,H*.18,0,H);gr.addColorStop(0,'#04102b00');gr.addColorStop(.5,'#04102bb8');gr.addColorStop(1,'#030b1ff5');box(0,0,1080,H,gr)
gr=g.createLinearGradient(0,0,0,200);gr.addColorStop(0,'#04102bcc');gr.addColorStop(1,'#04102b00');box(0,0,1080,200,gr)
let lb=logoAt(56,38,LW);box(56+LW+22,38+lb*.29,1080-(56+LW+22),5,W3())
let foot=wide?56:78,bars=[.3,.55,.85,.5,1,.7,.4,.9,.6,.35,.75,.5,.28]
let m=lines(title,64,H*(wide?.3:tall?.5:.36),950,H*(wide?.56:tall?.4:.52)-20,wide?66:92,(k,n)=>k===n-1?[INK,SUN]:['#ffffff',''])
chip(label,56,m.top-(wide?52:74),wide?24:31,RED,'#ffffff')
bars.forEach((v,k)=>box(56+k*13,H-foot/2-6-v*19,7,v*38,SUN));txt(site,1024,H-foot/2+4,wide?23:29,'#ffffff','right')}
function W3(){return '#ffffffd9'}

if(j===1){ // Akhbar: a front page, after the 1920 newspaper
box(0,0,1080,H,PAPER);let p=46,lb=logoAt(p,34,LW+(wide?0:50),NAVY),y=34+lb+18
txt('VOICE OF THE VOICELESS',1080-p,34+lb*.52,wide?18:23,NAVY,'right');txt(site,1080-p,34+lb*.98,wide?18:23,RED,'right')
box(p,y,1080-2*p,7,NAVY);box(p,y+12,1080-2*p,2,NAVY);y+=30
let bottom=H-40
if(wide){let pw=440;pic(1080-p-pw,y,pw,bottom-y,true);box(1080-p-pw,y,pw,10,RED);chip(label,p,y+2,22,RED,'#fff');lines(title,p,y+48,1080-2*p-pw-34,bottom-y-52,60,(k,n)=>[INK,''],'left',1.3)}
else{let ph=(bottom-y)*(tall?.52:.47);let m=lines(title,p,y,1080-2*p,bottom-y-ph-24,90,()=>[INK,''],'left',1.27);let py=bottom-ph;pic(p,py,1080-2*p,ph,true)
g.save();g.globalCompositeOperation='multiply';box(p,py,1080-2*p,ph,'#f3e6cc');g.restore();chip(label,p,py-2,31,RED,'#fff')
box(p,bottom-12,1080-2*p,12,NAVY)}
g.strokeStyle=NAVY;g.lineWidth=3;g.strokeRect(20,18,1040,H-36)}

if(j===2){ // Samvad: the headline is a voice, spoken from the photo
box(0,0,1080,H,B);let R=wide?H*.37:tall?330:255,cx=wide?1080-R*.72:1080-R*.86,cy=wide?H*.62:H-R*.86
g.strokeStyle='#ffffff';for(let k=1;k<9;k++){g.globalAlpha=.34-k*.035;g.lineWidth=10;g.beginPath();g.arc(cx,cy,R+k*(wide?34:48),0,7);g.stroke()}g.globalAlpha=1
let bx=46,by=wide?H*.27:tall?H*.15:H*.165,bw=wide?640:988,bh=wide?H*.59:tall?H*.46:H*.46,rr=44
let tail=wide?[[bx+bw-50,by+bh*.45],[bx+bw+76,by+bh*.62],[bx+bw-50,by+bh*.72]]:[[bx+bw*.46,by+bh-20],[cx-R*.42,by+bh+(tall?120:76)],[bx+bw*.64,by+bh-20]]
g.fillStyle='#04103055';g.beginPath();g.roundRect(bx+12,by+14,bw,bh,rr);g.fill();g.save();g.beginPath();g.arc(cx,cy,R,0,7);g.clip();pic(cx-R,cy-R,2*R,2*R);g.restore();g.lineWidth=12;g.strokeStyle=SUN;g.beginPath();g.arc(cx,cy,R,0,7);g.stroke()
g.fillStyle='#ffffff';g.beginPath();g.roundRect(bx,by,bw,bh,rr);g.fill();poly(tail);g.fill()
lines(title,bx+48,by+(wide?20:30),bw-96,bh-(wide?40:60),wide?56:88,(k,n)=>[k===n-1?RED:INK,''],'left',1.32)
logoAt(50,wide?34:48,LW);chip(label,1034,wide?36:50,wide?23:30,SUN,INK,true)
if(!wide){font(300);g.fillStyle=SUN;g.fillRect(50,H-128,86,9);txt('VOICE OF THE',50,H-84,31,'#ffffff');txt('VOICELESS',50,H-46,31,SUN)}else txt(site,50,H-24,23,'#fff')
if(!wide)txt(site,H>1100?50:330,H>1100?H-150:H-46,25,'#ffffffcc')}

if(j===3){ // Poster: a protest placard with torn strips and halftone
box(0,0,1080,H,SUN)
let y0=H*(wide?0:tall?.44:.43);g.save();if(wide)poly([[640,0],[1080,0],[1080,H],[560,H]]);else poly([[0,y0+90],[1080,y0-40],[1080,H],[0,H]]);g.clip()
if(wide)pic(540,0,540,H,true);else pic(0,y0-40,1080,H-y0+40,true);g.globalCompositeOperation='multiply';box(0,0,1080,H,'#ffe37a');g.restore()
g.strokeStyle=INK;g.lineWidth=16;g.beginPath();if(wide){g.moveTo(640,-10);g.lineTo(560,H+10)}else{g.moveTo(-10,y0+91);g.lineTo(1090,y0-41)}g.stroke()
if(!wide)dots(700,40,13,6,30,'#0712291c',1)
let area=wide?[48,H*.25,490,H*.6,56]:[58,tall?200:150,964,y0-(tall?220:165),88]
g.save();if(!wide){g.translate(540,y0/2);g.rotate(-.02);g.translate(-540,-y0/2)}
lines(title,...area,(k,n)=>n>1&&k%2===1?[SUN,INK]:[INK,''],'left',1.38);g.restore()
if(wide){logoAt(56,34,LW-10,'',INK);box(0,H-44,560,44,INK);txt(site,48,H-14,22,SUN)}
else{logoAt(64,54,LW,'',INK);chip(label,1034,H-150,34,RED,'#fff',true);box(0,H-70,1080,70,INK);txt(site,48,H-24,28,SUN);txt('VOICE OF THE VOICELESS',1032,H-24,26,'#ffffff','right')}}

if(j===4){ // Qalam: the story photo inside the nib of the masthead's pen
let gr=g.createLinearGradient(0,0,1080,H);gr.addColorStop(0,'#5d0716');gr.addColorStop(1,'#a50f28');box(0,0,1080,H,gr)
g.save();g.globalAlpha=.09;for(let k=0;k<14;k++){g.strokeStyle='#fff';g.lineWidth=2;nib(760-k*46,-160-k*52,460+k*92,H+150+k*104);g.stroke()}g.restore()
let nw=wide?H*.72:tall?700:500,nh=wide?H*.94:tall?H*.5:H*.6,nx=wide?1080-nw-36:tall?190:1080-nw-44,ny=wide?-20:tall?150:-26
g.save();g.shadowColor='#0008';g.shadowBlur=40;g.shadowOffsetY=14;nib(nx-12,ny-12,nw+24,nh+30);g.fillStyle='#fff';g.fill();g.restore()
g.save();nib(nx,ny,nw,nh);g.clip();pic(nx,ny,nw,nh);g.restore()
let hx=nx+nw/2,hy=ny+nh*.6;g.strokeStyle='#fff';g.lineWidth=8;g.beginPath();g.moveTo(hx,hy+26);g.lineTo(hx,ny+nh+8);g.stroke();g.fillStyle='#fff';g.beginPath();g.arc(hx,hy,28,0,7);g.fill();g.fillStyle=RED;g.beginPath();g.arc(hx,hy,15,0,7);g.fill()
let lb=logoAt(54,wide?34:52,LW)
if(wide){chip(label,54,34+lb+22,23,SUN,INK);lines(title,54,34+lb+70,nx-80,H-lb-170,56,(k,n)=>[k===n-1&&n>1?SUN:'#fff',''],'left',1.32);txt(site,54,H-22,22,'#ffffffcc')}
else if(tall){chip(label,1026,60,31,SUN,INK,true);lines(title,60,ny+nh+30,960,H-ny-nh-120,92,(k,n)=>[k===n-1&&n>1?SUN:'#fff',''],'center');txt(site,540,H-40,30,'#ffffffcc','center')}
else{chip(label,54,52+lb+34,31,SUN,INK);let top=ny+nh+30;txt('VOICE OF THE',54,H*.36,42,'#ffffff');txt('VOICELESS',54,H*.36+58,54,SUN);box(54,H*.36+84,110,8,'#fff');lines(title,54,top,972,H-top-70,84,(k,n)=>[k===n-1&&n>1?SUN:'#fff',''],'left',1.3);txt(site,1026,H-28,27,'#ffffffcc','right')}}
}

const copylines={
hi:{hook:['🔴 इस खबर को नज़रअंदाज़ न करें','❓ यह मुद्दा क्यों अहम है?','📢 जो सुर्खियों से छूट जाता है','📰 आज की ज़रूरी खबर','✊ बात हक़ और बराबरी की','🔎 क्या है पूरा मामला?','📌 यह जानना आपके लिए ज़रूरी है','🗞️ सीधे खबर पर','💬 इस पर बात होनी चाहिए','👁️ नज़र इस खबर पर'],end:['पूरी खबर पढ़ें 👇','पढ़िए और समझिए 👇','आपकी राय क्या है? कमेंट में लिखें।','पढ़ें और दूसरों तक पहुँचाएं 👇','इसे साझा करें, ताकि बात दूर तक जाए।']},
en:{hook:['🔴 Do not scroll past this one','❓ Why does this matter?','📢 The story behind the headlines','📰 Today’s essential read','✊ A question of rights and equality','🔎 What is the full story?','📌 What you need to know','🗞️ Straight to the story','💬 This needs a conversation','👁️ Keep an eye on this'],end:['Read the full story 👇','Read it in full 👇','What do you think? Tell us in the comments.','Read and pass it on 👇','Share it so more people know.']},
mr:{hook:['🔴 या बातमीकडे दुर्लक्ष करू नका','❓ हा मुद्दा महत्त्वाचा का आहे?','📢 मथळ्यांमागची गोष्ट','📰 आजची महत्त्वाची बातमी','✊ प्रश्न हक्क आणि समतेचा','🔎 नेमके प्रकरण काय?','📌 हे माहीत असायला हवे','🗞️ थेट बातमी','💬 यावर चर्चा व्हायला हवी','👁️ लक्ष या बातमीवर'],end:['सविस्तर बातमी वाचा 👇','संपूर्ण वृत्त वाचा 👇','तुमचे मत काय? कमेंटमध्ये लिहा.','वाचा आणि इतरांपर्यंत पोहोचवा 👇','शेअर करा, आवाज दूरवर पोहोचू द्या.']}}
// Hooks add no facts. The headline and summary always come from the story.
function caption(i){
let t=copylines[d.lang]||copylines.hi,hook=t.hook[i%10],end=t.end[(i+Math.floor(i/5)*2)%5],desc=(d.desc||'').trim()===d.head.trim()?'':(d.desc||'').trim(),first=desc.split(/(?<=[।!?])\s*|(?<=[a-z\d]{3}\.)\s+/)[0]||''
let body=[[hook,d.head,desc,end],[hook+'\n'+d.head,desc,end],[first&&first!==d.head?first:hook,d.head,end],[hook,d.head,end],[d.head,desc,hook+'\n'+end]][i%5]
if(!d.url)body=body.map(x=>x===end?end.replace(' 👇',''):x)
return [...body,d.url,tags()].filter(Boolean).join('\n\n')}
