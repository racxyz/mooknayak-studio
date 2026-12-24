// Ten branded layouts. Every size is drawn on a 1080-wide board of height H.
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
let area=wide?[48,H*.25,490,H*.6,56]:[58,tall?205:172,964,y0-(tall?225:190),88]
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
if(j===5){ // Akshar: the first letter of the masthead becomes the window to the story
box(0,0,1080,H,'#fbfaf5');let zh=wide?H:H*(tall?.56:.55),zx=wide?540:0,zw=wide?540:1080
pic(zx,0,zw,zh,true);g.save();g.globalCompositeOperation='multiply';box(zx,0,zw,zh,B);g.restore();box(zx,0,zw,zh,'#071229a6')
let word=wide||tall?'मू':'मूक',t=document.createElement('canvas');t.width=w;t.height=h;let q=t.getContext('2d'),s=1000;q.scale(w/1080,w/1080);q.font='bold '+s+'px dev, sans-serif'
let m=q.measureText(word),mw=m.actualBoundingBoxLeft+m.actualBoundingBoxRight,mh=m.actualBoundingBoxAscent+m.actualBoundingBoxDescent
s*=Math.min((zw-(wide?30:110))/mw,(zh-(wide?110:158))/mh);q.font='bold '+s+'px dev, sans-serif';m=q.measureText(word);mw=m.actualBoundingBoxLeft+m.actualBoundingBoxRight;mh=m.actualBoundingBoxAscent+m.actualBoundingBoxDescent
let lx=zx+(zw-mw)/2,ly=wide?(H-mh)/2:128+(zh-128-mh)/2;q.fillStyle='#000';q.fillText(word,lx+m.actualBoundingBoxLeft,ly+m.actualBoundingBoxAscent);q.lineWidth=s*.02;q.lineJoin='round';q.strokeText(word,lx+m.actualBoundingBoxLeft,ly+m.actualBoundingBoxAscent)
let old=g;q.globalCompositeOperation='source-in'
if(photo){let z=Math.max(mw/photo.width,mh/photo.height)*(d.zoom||1)*1.04,u=z*photo.width,v=z*photo.height;q.drawImage(photo,lx-mw*.02+(mw*1.04-u)*(d.x??.5),ly-mh*.02+(mh*1.04-v)*(d.y??.5),u,v)}else{q.fillStyle=B;q.fillRect(0,0,1080,H)}
old.save();old.font='bold '+s+'px dev, sans-serif';old.textAlign='left';old.lineJoin='round';old.lineWidth=s*.02+16;old.strokeStyle='#fff';old.strokeText(word,lx+m.actualBoundingBoxLeft,ly+m.actualBoundingBoxAscent);old.setTransform(1,0,0,1,0,0);old.drawImage(t,0,0);old.restore()
logoAt(50,wide?30:40,LW,wide?NAVY:'')
if(wide){chip(label,50,H*.215,23,B,'#fff');lines(title,50,H*.31,462,H*.54,54,(k,n)=>[k===n-1&&n>1?B:INK,''],'left',1.32);box(50,H-56,70,7,RED);txt(site,136,H-44,22,INK)}
else{chip(label,1030,42,30,SUN,INK,true);box(0,zh+6,1080,8,B);box(50,zh+6,150,20,RED);lines(title,50,zh+44,980,H-zh-128,90,(k,n)=>[k===n-1&&n>1?B:INK,''],'left',1.3);txt(site,50,H-34,28,INK);txt('VOICE OF THE VOICELESS',1030,H-34,24,B,'right')}}

if(j===6){ // Chitthi: the story arrives as an airmail letter with its photo on the stamp
box(0,0,1080,H,'#dbe8f1');let e=wide?20:28
g.save();g.beginPath();g.rect(0,0,1080,H);g.rect(e,e,1080-2*e,H-2*e);g.clip('evenodd');box(0,0,1080,H,'#fff');for(let k=-H,i=0;k<1080+H;k+=52,i++){g.fillStyle=i%2?'#1d4f9c':'#d8263a';poly([[k,H],[k+30,H],[k+30+H*.6,0],[k+H*.6,0]]);g.fill()}g.restore()
g.strokeStyle='#1d4f9c1f';g.lineWidth=2;for(let y=H*.2;y<H-90;y+=wide?52:66){g.beginPath();g.moveTo(60,y);g.lineTo(1020,y);g.stroke()}
let sw=wide?380:tall?760:560,sh=wide?H*.72:tall?H*.4:H*.44,sx=wide?1080-sw-70:1080-sw-74,sy=wide?H*.13:tall?H*.12:74
g.save();g.translate(sx+sw/2,sy+sh/2);g.rotate(.035);g.translate(-sw/2,-sh/2)
let R=11,nx=Math.round(sw/31),ny=Math.round(sh/31);g.save();g.shadowColor='#0a1a3f66';g.shadowBlur=18;g.shadowOffsetY=8;g.beginPath();g.moveTo(0,0)
for(let k=0;k<nx;k++){let c=(k+.5)*sw/nx;g.lineTo(c-R,0);g.arc(c,0,R,Math.PI,0,true)}g.lineTo(sw,0)
for(let k=0;k<ny;k++){let c=(k+.5)*sh/ny;g.lineTo(sw,c-R);g.arc(sw,c,R,-Math.PI/2,Math.PI/2,true)}g.lineTo(sw,sh)
for(let k=nx-1;k>=0;k--){let c=(k+.5)*sw/nx;g.lineTo(c+R,sh);g.arc(c,sh,R,0,Math.PI,true)}g.lineTo(0,sh)
for(let k=ny-1;k>=0;k--){let c=(k+.5)*sh/ny;g.lineTo(0,c+R);g.arc(0,c,R,Math.PI/2,-Math.PI/2,true)}g.closePath();g.fillStyle='#fffdf6';g.fill();g.restore()
pic(28,28,sw-56,sh-56);box(28,sh-28-(wide?38:48),sw-56,wide?38:48,'#0a1a3fdd');txt('THE MOOKNAYAK',sw/2,sh-28-(wide?12:15),wide?20:26,'#fff','center');g.restore()
// Postmark: brand words only, never a date.
let px=sx-(wide?4:6),py=sy+sh*(wide?.8:.76),pr=wide?66:92;g.save();g.translate(px,py);g.rotate(-.25);g.globalAlpha=.82;g.strokeStyle='#14233f';g.lineWidth=5;g.beginPath();g.arc(0,0,pr,0,7);g.stroke();g.lineWidth=2.5;g.beginPath();g.arc(0,0,pr*.64,0,7);g.stroke()
let ring='VOICE OF THE VOICELESS • ';font(pr*.2);g.fillStyle='#14233f';g.textAlign='center';[...ring].forEach((c,k)=>{g.save();g.rotate(k/ring.length*2*Math.PI);g.fillText(c,0,-pr*.745);g.restore()})
txt('मू',0,pr*.24,pr*.72,'#14233f','center');for(let k=-2;k<3;k++){g.lineWidth=4;g.beginPath();for(let x=pr+4;x<pr+(wide?130:210);x+=6){let y=k*pr*.32+Math.sin(x/17)*6;x===pr+4?g.moveTo(x,y):g.lineTo(x,y)}g.stroke()}g.restore()
let lb=logoAt(e+34,e+(wide?24:34),wide?LW:LW-20,NAVY)
if(wide){chip(label,e+34,e+24+lb+18,22,'#d8263a','#fff');lines(title,e+34,H*.33,sx-pr-e-60,H*.5,52,(k,n)=>[k===n-1&&n>1?'#1d4f9c':INK,''],'left',1.34);txt(site,e+34,H-e-24,22,'#1d4f9c')}
else{let top=tall?sy+sh+70:Math.max(sy+sh+44,py+pr+18);chip(label,e+34,tall?top-18:e+34+lb+34,29,'#d8263a','#fff');lines(title,e+34,top+(tall?46:0),1012-2*e,H-top-e-(tall?120:72),84,(k,n)=>[k===n-1&&n>1?'#1d4f9c':INK,''],'left',1.3);txt(site,1080-e-34,H-e-26,27,'#1d4f9c','right')}}

if(j===7){ // Reel: a strip of film, the story in its middle frame
let O='#ff8a1f';box(0,0,1080,H,'#0c0c0e');let gl=g.createRadialGradient(900,0,20,900,0,900);gl.addColorStop(0,'#ff8a1f42');gl.addColorStop(1,'#ff8a1f00');box(0,0,1080,H,gl)
let vert=wide,fw=wide?H*.98:tall?940:800,fh=wide?H*.62:tall?H*.38:H*.4,edge=wide?46:58,gap=22
g.save()
if(vert){let vx=640,vw=400,cell=H*.72;g.translate(vx+vw/2,H/2);g.rotate(.06);box(-vw/2,-H,vw,2*H,'#1c1a19');for(let y=-H;y<H;y+=44){g.fillStyle='#e9e4da';for(let x of [-vw/2+13,vw/2-33]){g.beginPath();g.roundRect(x,y,20,26,5);g.fill()}}
for(let k=-1;k<2;k++)pic(-vw/2+edge,k*(cell+14)-cell/2,vw-2*edge,cell)
g.fillStyle='#0c0c0e99';g.fillRect(-vw/2+edge,-cell*1.5-14,vw-2*edge,cell);g.fillRect(-vw/2+edge,cell/2+14,vw-2*edge,cell)}
else{let cy=tall?H*.33:H*.355;g.translate(540,cy);g.rotate(-.05);let sh=fh+2*edge;box(-800,-sh/2,1600,sh,'#1c1a19');for(let x=-790;x<800;x+=52){g.fillStyle='#e9e4da';for(let y of [-sh/2+12,sh/2-36]){g.beginPath();g.roundRect(x,y,30,24,6);g.fill()}}
for(let k=-1;k<2;k++){let x=k*(fw+gap)-fw/2;pic(x,-fh/2,fw,fh);if(k)box(x,-fh/2,fw,fh,'#0c0c0ea8')}
txt('MOOKNAYAK  ▸  '+(d.lang==='en'?'EN':d.lang==='mr'?'MR':'HI'),-fw/2+4,fh/2+17,17,O);txt('VOICE OF THE VOICELESS',fw/2-4,-fh/2-6,16,O,'right')
g.strokeStyle=O;g.lineWidth=7;let a=fw/2-26,b=fh/2-26,c=56;for(let [sx,sy] of [[-1,-1],[1,-1],[1,1],[-1,1]]){g.beginPath();g.moveTo(sx*a,sy*(b-c));g.lineTo(sx*a,sy*b);g.lineTo(sx*(a-c),sy*b);g.stroke()}}
g.restore()
let lb=logoAt(50,wide?34:32,LW,'',wide?'':'#0c0c0e')
if(wide){chip(label,50,34+lb+22,23,O,INK);lines(title,50,H*.36,540,H*.49,54,(k,n)=>[k===n-1&&n>1?O:'#fff',''],'left',1.32);txt(site,50,H-28,22,'#ffffffcc')}
else{let top=tall?H*.33+fh/2+edge+78:H*.355+fh/2+edge+46;chip(label,1030,38,30,O,INK,true);lines(title,50,top,980,H-top-74,88,(k,n)=>[k===n-1&&n>1?O:'#fff',''],'left',1.3);g.fillStyle=RED;g.beginPath();g.arc(62,H-39,10,0,7);g.fill();txt(site,84,H-29,27,'#ffffffcc')}}

if(j===8){ // Kolaj: hand-torn paper and tape
box(0,0,1080,H,'#0d6b64');let rnd=(n=>()=>(n=(n*16807)%2147483647)/2147483647)(7)
g.save();g.globalAlpha=.1;for(let k=0;k<26;k++){g.strokeStyle='#fff';g.lineWidth=1.5;g.beginPath();g.moveTo(0,k*H/25);g.lineTo(1080,k*H/25);g.stroke();g.beginPath();g.moveTo(k*1080/25,0);g.lineTo(k*1080/25,H);g.stroke()}g.restore()
function torn(x,y,a,b,rough){let p=[],n=26;for(let k=0;k<n;k++)p.push([x+a*k/n,y+rnd()*rough]);for(let k=0;k<n;k++)p.push([x+a-rnd()*rough,y+b*k/n]);for(let k=0;k<n;k++)p.push([x+a-a*k/n,y+b-rnd()*rough]);for(let k=0;k<n;k++)p.push([x+rnd()*rough,y+b-b*k/n]);return p}
function paper(x,y,a,b,col,rough=16){g.save();g.shadowColor='#002c2899';g.shadowBlur=26;g.shadowOffsetY=12;poly(torn(x,y,a,b,rough));g.fillStyle=col;g.fill();g.restore()}
function tape(x,y,a,r){g.save();g.translate(x,y);g.rotate(r);box(-a/2,-21,a,42,'#ffe9a3d9');g.fillStyle='#ffffff40';for(let k=-a/2+8;k<a/2;k+=16)g.fillRect(k,-21,3,42);g.restore()}
let P=wide?[560,44,480,H-110]:tall?[70,190,940,H*.47]:[90,120,900,H*.5]
g.save();g.translate(P[0]+P[2]/2,P[1]+P[3]/2);g.rotate(wide?.035:.028);g.translate(-P[2]/2,-P[3]/2);poly(torn(-30,24,P[2]+10,P[3]+22,20));g.fillStyle='#ff6b4a';g.fill()
paper(0,0,P[2],P[3],'#fffdf7',18);g.save();poly(torn(20,20,P[2]-40,P[3]-40,13));g.clip();pic(14,14,P[2]-28,P[3]-28);g.restore();g.restore()
tape(P[0]+P[2]-70,P[1]+22,170,.62);if(!wide)tape(P[0]+70,P[1]+20,170,-.6)
let T=wide?[36,H*.27,590,H*.57]:tall?[46,H*.565,988,H*.33]:[40,H*.555,1000,H*.35]
g.save();g.translate(T[0]+T[2]/2,T[1]+T[3]/2);g.rotate(-.016);g.translate(-T[2]/2,-T[3]/2);paper(0,0,T[2],T[3],'#fffaf0',15);lines(title,44,26,T[2]-88,T[3]-50,wide?54:84,(k,n)=>k===n-1&&n>1?['#fff','#e8482a']:[INK,''],'left',1.34);g.restore()
if(!wide)chip(label,1080-64,T[1]-34,30,SUN,INK,true);else chip(label,60,T[1]-24,22,SUN,INK)
logoAt(50,wide?32:36,LW,'',NAVY);txt(site,50,H-30,wide?22:28,'#fff');if(!wide)txt('VOICE OF THE VOICELESS',1030,H-30,24,SUN,'right')}

if(j===9){ // Kaanch: frosted glass over an aurora
let a0=(x,y,r,col)=>{let q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,col);q.addColorStop(1,col.slice(0,7)+'00');box(0,0,1080,H,q)}
box(0,0,1080,H,'#170a35');a0(120,H*.12,760,'#7b2ff7dd');a0(1000,H*.3,700,'#e0338fcc');a0(180,H*.95,800,'#0fb5c9bb');a0(1000,H,560,'#5b3df5cc')
let F=wide?[470,56,560,H-112,44]:tall?[60,170,960,H*.56,60]:[50,136,980,H*.55,56]
g.save();g.shadowColor='#0a031fcc';g.shadowBlur=50;g.shadowOffsetY=18;g.beginPath();g.roundRect(F[0],F[1],F[2],F[3],F[4]);g.fillStyle='#170a35';g.fill();g.restore()
g.save();g.beginPath();g.roundRect(F[0],F[1],F[2],F[3],F[4]);g.clip();pic(F[0],F[1],F[2],F[3]);g.restore();g.strokeStyle='#ffffff70';g.lineWidth=3;g.beginPath();g.roundRect(F[0],F[1],F[2],F[3],F[4]);g.stroke()
let C=wide?[44,H*.25,610,H*.58,34]:tall?[36,H*.585,1008,H*.325,48]:[36,H*.53,1008,H*.375,48]
let snap=document.createElement('canvas');snap.width=w/4;snap.height=h/4;let q=snap.getContext('2d');q.imageSmoothingQuality='high';q.filter='blur(6px)';q.drawImage(c,0,0,snap.width,snap.height)
g.save();g.shadowColor='#0a031f99';g.shadowBlur=40;g.shadowOffsetY=16;g.beginPath();g.roundRect(...C.slice(0,4),C[4]);g.fillStyle='#1a0d3c';g.fill();g.restore()
g.save();g.beginPath();g.roundRect(...C.slice(0,4),C[4]);g.clip();g.drawImage(snap,0,0,1080,H);box(C[0],C[1],C[2],C[3],'#160a33a6');let sh=g.createLinearGradient(C[0],C[1],C[0]+C[2],C[1]+C[3]);sh.addColorStop(0,'#ffffff3d');sh.addColorStop(.45,'#ffffff08');sh.addColorStop(1,'#ffffff1f');box(C[0],C[1],C[2],C[3],sh);g.restore()
g.strokeStyle='#ffffff8c';g.lineWidth=2.5;g.beginPath();g.roundRect(...C.slice(0,4),C[4]);g.stroke()
lines(title,C[0]+44,C[1]+(wide?22:40),C[2]-88,C[3]-(wide?44:70),wide?54:84,(k,n)=>[k===n-1&&n>1?'#7ff3ff':'#fff',''],'left',1.32)
let pill=(x,y,s,right)=>{font(s);let m=g.measureText(label).width+s*1.5;if(right)x-=m;g.fillStyle='#7ff3ff';g.beginPath();g.roundRect(x,y,m,s*1.75,s);g.fill();txt(label,x+s*.75,y+s*1.2,s,'#170a35')}
logoAt(50,wide?34:40,LW);if(wide)pill(C[0]+30,C[1]-22,22);else{pill(C[0]+44,C[1]-26,30);txt('VOICE OF THE VOICELESS',1030,84,24,'#ffffffd9','right')}
txt(site,wide?50:540,H-(wide?28:36),wide?22:28,'#ffffffe0',wide?'left':'center')}
}

const copylines={
hi:{hook:['🔴 इस खबर को नज़रअंदाज़ न करें','❓ यह मुद्दा क्यों अहम है?','📢 जो सुर्खियों से छूट जाता है','📰 आज की ज़रूरी खबर','✊ बात हक़ और बराबरी की','🔎 क्या है पूरा मामला?','📌 यह जानना आपके लिए ज़रूरी है','🗞️ सीधे खबर पर','💬 इस पर बात होनी चाहिए','👁️ नज़र इस खबर पर'],end:['पूरी खबर पढ़ें 👇','पढ़िए और समझिए 👇','आपकी राय क्या है? कमेंट में लिखें।','पढ़ें और दूसरों तक पहुँचाएं 👇','इसे साझा करें, ताकि बात दूर तक जाए।']},
en:{hook:['🔴 Do not scroll past this one','❓ Why does this matter?','📢 The story behind the headlines','📰 Today’s essential read','✊ A question of rights and equality','🔎 What is the full story?','📌 What you need to know','🗞️ Straight to the story','💬 This needs a conversation','👁️ Keep an eye on this'],end:['Read the full story 👇','Read it in full 👇','What do you think? Tell us in the comments.','Read and pass it on 👇','Share it so more people know.']},
mr:{hook:['🔴 या बातमीकडे दुर्लक्ष करू नका','❓ हा मुद्दा महत्त्वाचा का आहे?','📢 मथळ्यांमागची गोष्ट','📰 आजची महत्त्वाची बातमी','✊ प्रश्न हक्क आणि समतेचा','🔎 नेमके प्रकरण काय?','📌 हे माहीत असायला हवे','🗞️ थेट बातमी','💬 यावर चर्चा व्हायला हवी','👁️ लक्ष या बातमीवर'],end:['सविस्तर बातमी वाचा 👇','संपूर्ण वृत्त वाचा 👇','तुमचे मत काय? कमेंटमध्ये लिहा.','वाचा आणि इतरांपर्यंत पोहोचवा 👇','शेअर करा, आवाज दूरवर पोहोचू द्या.']}}
// Hooks add no facts. The headline and summary always come from the story.
function caption(i){
let t=copylines[d.lang]||copylines.hi,hook=t.hook[(i+Math.floor(i/10)*3)%10],end=t.end[(i+Math.floor(i/5)*2)%5],desc=(d.desc||'').trim()===d.head.trim()?'':(d.desc||'').trim(),first=desc.split(/(?<=[।!?])\s*|(?<=[a-z\d]{3}\.)\s+/)[0]||''
let body=[[hook,d.head,desc,end],[hook+'\n'+d.head,desc,end],[i%10===7?hook+(first?'\n'+first:''):first&&first!==d.head?first:hook,d.head,end],[hook,d.head,end],[d.head,desc,hook+'\n'+end]][i%5]
if(!d.url)body=body.map(x=>x===end?end.replace(' 👇',''):x)
return [...body,d.url,tags()].filter(Boolean).join('\n\n')}
