'use strict';
const id=x=>document.getElementById(x), ns='http://www.w3.org/2000/svg';
function add(parent,name,attrs){const el=document.createElementNS(ns,name);for(const [k,v] of Object.entries(attrs))el.setAttribute(k,v);id(parent).append(el);return el;}
let seed=91283;function rand(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;}
for(let i=0;i<77;i++)add('stars','circle',{cx:68+rand()*425,cy:65+rand()*381,r:.5+rand()*1.65,opacity:.22+rand()*.61});
const tiers=[[344,149,482],[306,132,448],[273,113,411],[242,96,374],[212,78,331],[185,61,286],[162,43,244],[135,30,207]];
for(const [top,w,b] of tiers){const m=280;add('branches','path',{d:`M${m} ${top} Q${m-w*.26} ${b-45} ${m-w} ${b-8} Q${m-w*.78} ${b+2} ${m-w*.58} ${b-8} L${m-w*.66} ${b+1} Q${m-w*.39} ${b+12} ${m-w*.18} ${b-1} L${m-w*.26} ${b+10} Q${m} ${b+21} ${m+w*.29} ${b+7} L${m+w*.18} ${b-1} Q${m+w*.5} ${b+11} ${m+w*.65} ${b} L${m+w*.59} ${b-7} Q${m+w*.85} ${b+3} ${m+w} ${b-9} Q${m+w*.30} ${b-52} ${m} ${top}Z`});}
for(const [x,y,w,h] of [[250,190,61,25],[232,243,101,33],[212,299,143,37],[191,357,181,39],[163,415,234,30]]){
add('ribbon','path',{d:`M${x} ${y} q${w*.47} ${h} ${w} 1`});
for(let i=0;i<= Math.round(w/15);i++){const t=i/Math.round(w/15), a=x+w*t, b=y+2*(1-t)*t*h+t*t+2;const c=['#ffd27c','#ff8d88','#fcf2cd','#b8e4a7'][Math.floor(rand()*4)];add('lights','circle',{cx:a,cy:b,r:9,fill:c,opacity:.5,filter:'url(#haze)'});add('lights','circle',{cx:a,cy:b,r:2.5+rand()*1.5,fill:c,class:'bulb',style:`animation-delay:${-rand()*3}s`});}}
for(let i=0;i<27;i++){const a=i*Math.PI*2/27+rand()*.11,d=52+rand()*127;add('burst','circle',{cx:280,cy:126,r:2+rand()*3,class:'burst-dot',style:`--x:${(Math.cos(a)*d).toFixed(1)}px;--y:${(Math.sin(a)*d).toFixed(1)}px;--delay:${(rand()*.23).toFixed(2)}s`});}
const light=id('lightBtn'), scene=id('scene');let celebrateTimer;
function loadSceneAsset(target,source,owner,className,ready){
 const el=id(target);if(!el||!owner)return;
 const loader=new Image();
 loader.onload=()=>{el.setAttribute('href',source);owner.classList.add(className);if(ready)ready();};
 loader.src=source;
}
loadSceneAsset('nightArtwork','./troi-cuc-quang.webp',scene,'scene-sky');
loadSceneAsset('snowArtwork','./mat-tuyet.webp',scene,'scene-snow');
loadSceneAsset('ribbonArtwork','./dai-sang-cay-thong.webp',scene,'scene-ribbon');
loadSceneAsset('sleighArtwork','./xe-tuan-loc.webp',id('mailFlight'),'sleigh-art');
loadSceneAsset('sleighTrail','./duoi-sang-noel.webp',id('mailFlight'),'trail-art');
const letterArt=id('letterScene');
loadSceneAsset('letterBackdrop','./nen-nui-thu.webp',letterArt,'letter-sky');
loadSceneAsset('letterCabin','./nha-go-noel.webp',letterArt,'letter-cabin');
loadSceneAsset('letterSnowman','./nguoi-tuyet.webp',letterArt,'letter-snowman');
loadSceneAsset('letterPostTrail','./duoi-sang-noel.webp',letterArt,'letter-trail');
loadSceneAsset('letterPostSleigh','./xe-tuan-loc.webp',letterArt,'letter-sleigh');
const artTree=id('realTree');
if(artTree){
 const artSource='./cay-thong-moi.webp', treeLoad=new Image();
 treeLoad.onload=()=>{artTree.setAttribute('href',artSource);scene.classList.add('scene-art','scene-tree2');};
 treeLoad.src=artSource;
 for(const [cx,cy,r] of [[280,165,3.7],[274,148,2.2],[253,282,2.6],[303,252,2.1],[320,261,2.1],[207,305,2.4],[277,324,2.6],[314,360,2.8],[351,356,2.1],[237,372,2.5],[179,401,2.8],[230,435,2.6],[279,461,3.0],[327,425,2.9],[365,406,2.7],[381,429,2.1],[199,466,2.4]]){
  add('treeTwinkles','circle',{cx,cy,r:r*2.3,filter:'url(#haze)',style:`--delay:${-rand()*2}s`});
  add('treeTwinkles','circle',{cx,cy,r,style:`--delay:${-rand()*2}s`});
 }
}
function setTree(on){scene.classList.toggle('lit',on);clearTimeout(celebrateTimer);scene.classList.remove('celebrate');if(on){void scene.offsetWidth;scene.classList.add('celebrate');celebrateTimer=setTimeout(()=>scene.classList.remove('celebrate'),1680);}light.setAttribute('aria-pressed',String(on));light.textContent=on?'Tắt đèn cây thông':'Thắp đèn cây thông';id('sceneStatus').textContent=on?'Đèn sáng rồi. Gửi một tấm thiệp nhé!':'';}
light.onclick=()=>setTree(!scene.classList.contains('lit'));
const card=id('card');id('cardBtn').onclick=()=>{id('copyStatus').textContent='';card.showModal();};
const status=id('copyStatus');
const defaultWish='Chúc bạn một mùa Giáng Sinh thật ấm áp!';
function fields(){return {name:id('someone').value.trim(),from:id('from').value.trim(),wish:id('wish').value.trim()||defaultWish};}
function wrap(ctx,text,width){
 return text.split(/\n/).flatMap(par=>{const lines=[];let line='';
 for(const word of par.split(/\s+/)){if(!word)continue;const n=line?line+' '+word:word;
 if(ctx.measureText(n).width<=width){line=n;continue;}if(line){lines.push(line);line='';}
 for(const char of word){if(line&&ctx.measureText(line+char).width>width){lines.push(line);line='';}line+=char;}
 }lines.push(line);return lines;});
}
function renderCard(){
 const {name,from,wish}=fields(), out=document.createElement('canvas');out.width=1200;out.height=draftPhoto?.image?1840:1500;
 const c=out.getContext('2d');if(!c)throw Error('canvas unavailable');
 const g=c.createLinearGradient(0,0,1200,out.height);g.addColorStop(0,'#12182d');g.addColorStop(.53,'#243050');g.addColorStop(1,'#0c1021');c.fillStyle=g;c.fillRect(0,0,1200,out.height);
 c.strokeStyle='#d3ac62';c.lineWidth=4;c.strokeRect(44,44,1112,out.height-88);c.lineWidth=1.5;c.strokeRect(62,62,1076,out.height-124);
 for(let i=1;i<120;i++){const x=83+(i*167%1034),y=79+(i*i*89%1341);if(y>480&&y<1240&&x>135&&x<1065)continue;c.fillStyle=i%3?'#f4dfaa88':'#f4dfaa';c.beginPath();c.arc(x,y,i%4+1,0,Math.PI*2);c.fill();}
 const glow=c.createRadialGradient(600,245,12,600,245,230);glow.addColorStop(0,'#e8b95759');glow.addColorStop(1,'#e8b95700');c.fillStyle=glow;c.fillRect(330,12,540,510);
 function poly(coords,fill){c.fillStyle=fill;c.beginPath();coords.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.fill();}
 c.fillStyle='#a67d4f';c.fillRect(587,326,26,29);
 for(let i=0;i<3;i++){const half=108-i*27,base=330-i*56;poly([[600,base-126],[600-half,base],[600,base-11],[600+half,base]],['#417253','#548661','#76a379'][i]);}
 poly(Array.from({length:10},(_,i)=>{const a=-Math.PI/2+i*Math.PI/5,r=i%2?13:29;return[600+Math.cos(a)*r,130+Math.sin(a)*r];}),'#ffd981');
 c.textAlign='center';c.textBaseline='middle';c.fillStyle='#eac989';c.font='bold 26px system-ui,sans-serif';c.fillText('THIỆP MÙA ĐÔNG',600,415);
 c.font='88px Georgia, serif';c.fillStyle='#fff1d5';c.fillText('Giáng Sinh an lành!',600,512);
 c.strokeStyle='#dab46870';c.lineWidth=2;c.beginPath();c.moveTo(310,582);c.lineTo(890,582);c.stroke();
 c.font='bold 37px system-ui,sans-serif';c.fillStyle='#f2d093';const names=name?wrap(c,'Gửi '+name+',',850):[];const oy=draftPhoto?.image?340:0;
 if(oy){const img=draftPhoto.image, k=Math.min(850/img.naturalWidth,303/img.naturalHeight), w=img.naturalWidth*k, h=img.naturalHeight*k;c.strokeStyle='#d3ac62';c.lineWidth=2;c.strokeRect(597-w/2,615, w+6,309);c.drawImage(img,600-w/2,618+(303-h)/2,w,h);}
 let y=654+oy;for(const line of names){c.fillText(line,600,y);y+=50;}if(names.length)y+=24;
 const paragraphs=wish.split(/\n/).map(x=>x.trim()).filter(Boolean);const readable=paragraphs.length>5?[...paragraphs.slice(0,4),paragraphs.slice(4).join(' ')].join('\n'):paragraphs.join('\n');
 let size=49, lines;do{c.font=size+'px system-ui,sans-serif';lines=wrap(c,readable,860);if(lines.length*size*1.42<=1115+oy-y||size<=27)break;size-=2;}while(true);
 c.fillStyle='#fff1d5';for(const line of lines){c.fillText(line,600,y);y+=size*1.42;}
 c.font='bold 31px system-ui,sans-serif';c.fillStyle='#f2d093';const sign=from?wrap(c,'Thân gửi từ '+from,850):[];sign.forEach((line,i)=>c.fillText(line,600,1204+oy+i*43));
 c.fillStyle='#d9bd84';c.font='bold 24px system-ui,sans-serif';c.fillText('GIÁNG SINH 2026',600,1360+oy);
 return out.toDataURL('image/png');
}
function saveCard(url){const file=pngFile(url), href=URL.createObjectURL(file), link=document.createElement('a');link.href=href;link.download=file.name;document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(href),15000);}
function pngFile(url){const raw=atob(url.split(',')[1]);return new File([Uint8Array.from(raw,c=>c.charCodeAt(0))],'Thiep-Giang-Sinh.png',{type:'image/png'});}
function resetLink(){id('linkRow').hidden=true;id('letterLink').value='';id('testLink').removeAttribute('href');status.textContent='';}
for(const k of ['someone','from','wish'])id(k).addEventListener('input',resetLink);
const flight=id('mailFlight');let flightTimer;
function playMailFlight(after){clearTimeout(flightTimer);flight.hidden=true;void flight.offsetWidth;flight.hidden=false;flightTimer=setTimeout(()=>{flight.hidden=true;if(typeof after==='function'&&card.open)after();},2680);}
card.addEventListener('close',()=>{clearTimeout(flightTimer);flight.hidden=true;id('receiveDialog').style.visibility='';});
id('saveBtn').onclick=()=>{try{saveCard(renderCard());playMailFlight();status.textContent='Đã yêu cầu tải ảnh PNG. Bạn có thể đính kèm ảnh khi gửi.';}catch{status.textContent='Chưa tạo được ảnh. Bạn có thể chép lời chúc thay thế.';}};
id('sendBtn').onclick=async()=>{try{const url=renderCard(),file=pngFile(url);if(navigator.share&&navigator.canShare?.({files:[file]})){try{await navigator.share({files:[file],title:'Thiệp Giáng Sinh'});playMailFlight();status.textContent='Đã chuyển thiệp sang ứng dụng bạn chọn.';}catch(e){status.textContent=e.name==='AbortError'?'Đã đóng bảng chia sẻ.':'Chia sẻ không thành công. Bạn bấm Tải ảnh PNG để gửi thủ công nhé.';}}else{saveCard(url);playMailFlight();status.textContent='Máy này không chia sẻ ảnh trực tiếp. Bạn đính kèm ảnh PNG vừa tải trong ứng dụng nhắn tin nhé.';}}catch{status.textContent='Chưa tạo được ảnh. Bạn có thể chép lời chúc thay thế.';}};
id('copyBtn').onclick=async()=>{const {name,from,wish}=fields();const txt=[name?'Gửi '+name+',':'',wish,from?'Thân gửi từ '+from:''].filter(Boolean).join('\n');try{if(navigator.clipboard&&window.isSecureContext)await navigator.clipboard.writeText(txt);else{const tmp=document.createElement('textarea');tmp.value=txt;card.append(tmp);tmp.select();const ok=document.execCommand('copy');tmp.remove();if(!ok)throw Error('copy');}status.textContent='Đã chép. Bạn có thể dán vào tin nhắn.';}catch{status.textContent='Không chép tự động được. Bạn giữ vào ô lời chúc để sao chép nhé.';}};
const siteHome='https://bhhlabs.github.io/giang-sinh/';
function baseHere(){return location.protocol==='file:'?siteHome:location.origin+location.pathname;}
function packLetter(data){const bytes=new TextEncoder().encode(JSON.stringify(data));return btoa(String.fromCharCode(...bytes)).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');}
function unpackLetter(encoded){
 if(!/^[a-zA-Z0-9_-]{1,4096}$/.test(encoded))throw Error('bad link');
 const bytes=Uint8Array.from(atob(encoded.replace(/-/g,'+').replace(/_/g,'/')),x=>x.charCodeAt(0));
 const r=JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(bytes));
 if(!r||typeof r.name!=='string'||r.name.length>60||typeof r.from!=='string'||r.from.length>60||typeof r.wish!=='string'||!r.wish.trim()||r.wish.length>360)throw Error('bad letter');
 return r;
}
async function copyOwnLink(){const f=id('letterLink');try{if(navigator.clipboard&&window.isSecureContext)await navigator.clipboard.writeText(f.value);else{f.focus();f.select();if(!document.execCommand('copy'))throw Error('copy');}status.textContent='Đã chép link. Bạn có thể dán vào Zalo hoặc Messenger.';}catch{f.focus();f.select();status.textContent='Hãy nhấn giữ trong ô link và chọn Sao chép.';}}
function showLetterLink(letter){const f=id('letterLink');f.value=baseHere()+'#thu='+packLetter(letter);id('testLink').href=f.value;id('linkRow').hidden=false;status.textContent='Link thiệp đã sẵn sàng. Chọn Chia sẻ link hoặc Chép link.';playMailFlight();}
id('copyLink').onclick=copyOwnLink;
id('shareLink').onclick=async()=>{const url=id('letterLink').value;if(!url)return;if(!navigator.share){await copyOwnLink();return;}try{await navigator.share({title:'Bạn có một thiệp Giáng Sinh',url});playMailFlight();status.textContent='Đã mở chia sẻ cho link thiệp.';}catch(e){if(e.name!=='AbortError')await copyOwnLink();}};
const narrowCard=matchMedia('(max-width: 720px)');
const gentleMotion=matchMedia('(prefers-reduced-motion: reduce)');
const openNode=id('openLetter');
const desktopSlot=id('letterDesktop')||openNode.parentNode;
const treeSlot=id('letterByTree');
function placeOpenLetter(){
 const byTree=!!treeSlot&&narrowCard.matches&&!id('receivePage').hidden&&!openNode.hidden;
 const dest=byTree?treeSlot:desktopSlot;
 if(openNode.parentNode!==dest)dest.append(openNode);
 if(treeSlot)treeSlot.hidden=!byTree;
}
narrowCard.addEventListener('change',placeOpenLetter);
placeOpenLetter();
let lastHash=null;
function receiver({keepComposeOpen=false}={}){
 if(lastHash===location.hash)return;lastHash=location.hash;
 if(card.open&&!keepComposeOpen)card.close();
 const hash=location.hash;
 id('composePage').hidden=hash.startsWith('#thu=');id('receivePage').hidden=!id('composePage').hidden;
 card.dataset.mode=id('receivePage').hidden?'compose':'read';id('composeDialog').hidden=!id('receivePage').hidden;id('receiveDialog').hidden=id('receivePage').hidden;
 card.setAttribute('aria-labelledby',id('receivePage').hidden?'cardTitle':'receivedTitle');
 if(id('receivePage').hidden){openNode.hidden=true;placeOpenLetter();return;}
 setTree(false);
 const lightLetter=id('lightLetter'), openLetter=id('openLetter'), teaser=id('receiveTeaser');
 openLetter.hidden=true;placeOpenLetter();lightLetter.hidden=true;lightLetter.onclick=null;openLetter.onclick=null;
 try{const letter=unpackLetter(hash.slice(5));id('receiveTitle').textContent='Bạn có một lá thư';teaser.textContent=letter.name?'Ngoài hiên, tuyết rơi khẽ. Dưới gốc thông, có một lá thư đề tên '+letter.name+'. Thắp đèn lên nhé, cho lời chúc tìm được đường đến bạn.':'Ngoài hiên, tuyết rơi khẽ. Dưới gốc thông, có một lá thư đang đợi. Thắp đèn lên nhé, cho lời chúc tìm được đường đến bạn.';
 lightLetter.hidden=false;
 lightLetter.onclick=()=>{setTree(true);teaser.textContent='Đèn đã sáng. Lá thư dưới gốc thông đang chờ bạn mở.';lightLetter.hidden=true;openLetter.hidden=false;placeOpenLetter();openLetter.focus({preventScroll:true});if(treeSlot&&narrowCard.matches)scene.scrollIntoView({block:'start',behavior:gentleMotion.matches?'auto':'smooth'});};
 fillReadLetter(letter);setPhotoView(null);
 id('openLetter').onclick=()=>{const opened=id('receiveDialog');setPreviewMode(false);opened.classList.remove('unfold');opened.style.visibility='hidden';card.showModal();playMailFlight(()=>{opened.style.visibility='';opened.classList.add('unfold');id('newFromLetter').focus({preventScroll:true});});void loadReceivedPhoto(letter.photo,letter.external);};
 }catch{id('receiveTitle').textContent='Không mở được thư';id('receiveTeaser').textContent='Link này có thể đã bị cắt mất một phần. Hãy xin người gửi chép lại cả link.';id('openLetter').hidden=true;}
}
addEventListener('hashchange',()=>receiver());
function composeFromLetter(){
 // Clear the incoming link without reloading inside the messaging app.
 history.pushState(null,'',location.pathname+location.search);
 clearTimeout(flightTimer);flight.hidden=true;id('receiveDialog').style.visibility='';
 receiver({keepComposeOpen:true});
 externalPhoto.value='';clearDraftPhoto();setPreviewMode(false);
 id('someone').value='';
 id('from').value='';
 id('wish').value='';
 id('wish').dispatchEvent(new Event('input'));
 if(!card.open)card.showModal();
 card.scrollTop=0;
 id('someone').focus();
}
for(const key of ['newCard','newFromLetter']){
 const link=id(key);
 link.addEventListener('click',event=>{
  if(event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;
  try{composeFromLetter();event.preventDefault();}catch{ /* use the home link if navigation is restricted */ }
 });
}
const cvs=id('snow'),ctx=cvs.getContext('2d'), snowBtn=id('snowBtn');let snowOn=!matchMedia('(prefers-reduced-motion: reduce)').matches&&!!ctx, raf=0,w=0,h=0,flakes=[];
function resize(){if(!ctx)return;const d=Math.min(devicePixelRatio||1,2);w=innerWidth;h=innerHeight;cvs.width=w*d;cvs.height=h*d;ctx.setTransform(d,0,0,d,0,0);flakes=Array.from({length:w<600?45:85},()=>({x:rand()*w,y:rand()*h,r:.5+rand()*1.8,v:.25+rand()*.65,a:.22+rand()*.54,shift:rand()*6}));}
function draw(){ctx.clearRect(0,0,w,h);ctx.fillStyle='#fff1d5';for(const f of flakes){ctx.globalAlpha=f.a;ctx.beginPath();ctx.arc(f.x,f.y,f.r,0,Math.PI*2);ctx.fill();f.y=(f.y+f.v)%(h+8);f.x=(f.x+Math.sin(f.shift+f.y/38)*.34+w)%w;}raf=requestAnimationFrame(draw);}
function toggleSnow(){scene.classList.toggle('tree-snow-muted',!snowOn);card.classList.toggle('letter-snow-muted',!snowOn);snowBtn.textContent=snowOn?'Tuyết: bật':'Tuyết: tắt';snowBtn.setAttribute('aria-pressed',String(snowOn));if(!ctx)return;cancelAnimationFrame(raf);if(snowOn&&!document.hidden)raf=requestAnimationFrame(draw);else ctx.clearRect(0,0,w,h);}
addEventListener('resize',resize);document.addEventListener('visibilitychange',toggleSnow);snowBtn.onclick=()=>{snowOn=!snowOn&&!!ctx;toggleSnow();};resize();toggleSnow();

const music=id('winterMusic'), musicButton=id('musicBtn');
if(music&&musicButton){
 music.volume=.58;
 function syncMusic(){const on=!music.paused;musicButton.setAttribute('aria-pressed',String(on));musicButton.textContent=on?'Tắt nhạc':'Bật nhạc';}
 function stopAutoplayFallback(){
  document.removeEventListener('click',startAfterGesture,true);
  document.removeEventListener('keydown',startAfterGesture,true);
 }
 function startAfterGesture(event){
  if(!event.isTrusted || musicButton.contains(event.target))return;
  if(event.type==='keydown'&&(event.ctrlKey||event.altKey||event.metaKey||['Tab','Escape','Shift','Control','Alt','Meta'].includes(event.key)))return;
  stopAutoplayFallback();
  music.play().catch(syncMusic);
 }
 music.addEventListener('play',()=>{stopAutoplayFallback();syncMusic();});
 music.addEventListener('pause',syncMusic);
 document.addEventListener('click',startAfterGesture,true);
 document.addEventListener('keydown',startAfterGesture,true);
 musicButton.onclick=async()=>{stopAutoplayFallback();if(!music.paused){music.pause();return;}try{await music.play();}catch{musicButton.setAttribute('aria-pressed','false');musicButton.textContent='Thử lại nhạc';}};
 music.play().catch(syncMusic);
}

const photoBase='https://iavhpxcacndguotcfnau.supabase.co', photoKey='sb_publishable_P5lZn4uTDyRvNMztRU1Q6A_J9V0M0fr';
const photoIdRE=/^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/i;
const photoInput=id('photoInput'), externalPhoto=id('externalPhoto'), photoStatus=id('photoStatus'), photoLogin=id('photoLogin');
let draftPhoto=null, photoSelection=0, imageReading=false, visiblePhoto=0, photoAccess='', photoExpires=0, isPreview=false;
function fillReadLetter(letter){
 id('receivedTitle').textContent=letter.name?'Gửi '+letter.name+',':'Giáng Sinh an lành!';
 id('receivedWish').textContent=letter.wish;id('receivedFrom').textContent=letter.from?'Thân gửi từ '+letter.from:'';
}
function setPhotoView(src,note=''){
 const wrap=id('receivedPhoto'), img=id('receivedPhotoImage'), caption=id('receivedPhotoNote');
 const embed=id('receivedEmbed'), external=id('receivedExternal');embed.replaceChildren();embed.hidden=true;external.hidden=true;external.removeAttribute('href');
 wrap.hidden=!src&&!note; img.hidden=!src; if(src)img.src=src; else img.removeAttribute('src');
 caption.textContent=note; caption.hidden=!note;
}
async function photoPost(path,data,logged=false){
 const headers={'Content-Type':'application/json',apikey:photoKey};
 if(logged&&photoAccess)headers.Authorization='Bearer '+photoAccess;
 const response=await fetch(photoBase+path,{method:'POST',headers,body:JSON.stringify(data),signal:AbortSignal.timeout(12000)});
 if(!response.ok)throw Object.assign(Error('Image service unavailable'),{http:response.status});
 return response.json();
}
async function loadReceivedPhoto(code,external){
 const current=++visiblePhoto;
 setPhotoView(null);
 const attachment=externalAttachment(external);if(attachment){showExternalAttachment(attachment);return;}
 if(typeof code!=='string'||!photoIdRE.test(code))return;
 setPhotoView(null,'Đang mở ảnh…');
 try{
  const b64=await photoPost('/rest/v1/rpc/noel_photo_read',{p_photo:code});
  if(current!==visiblePhoto||isPreview)return;
  if(typeof b64!=='string'||b64.length>273100||!/^[A-Za-z0-9+/=]+$/.test(b64)){setPhotoView(null,'Ảnh không còn khả dụng hoặc đã hết hạn.');return;}
  setPhotoView('data:image/jpeg;base64,'+b64);
 }catch{if(current===visiblePhoto&&!isPreview)setPhotoView(null,'Chưa tải được ảnh. Thử mở lại thư nhé.');}
}
function setPreviewMode(on){
 isPreview=on;id('previewBack').hidden=!on;id('newFromLetter').hidden=on;id('closeRead').hidden=on;
}
function backToCompose(){
 ++visiblePhoto;setPreviewMode(false);setPhotoView(null);id('receiveDialog').hidden=true;id('composeDialog').hidden=false;
 card.dataset.mode='compose';card.setAttribute('aria-labelledby','cardTitle');id('previewBtn').focus();card.scrollTop=0;
}
id('previewBack').onclick=backToCompose;
card.addEventListener('close',()=>{if(isPreview)backToCompose();++visiblePhoto;});
id('previewBtn').onclick=()=>{
 if(imageReading){status.textContent='Ảnh đang được chuẩn bị. Chờ một chút nhé.';return;}
 const attachment=fromExternalForm();if(attachment===false)return;
 ++visiblePhoto;fillReadLetter(fields());setPreviewMode(true);setPhotoView(draftPhoto?.url||null);if(attachment)showExternalAttachment(attachment);
 id('composeDialog').hidden=true;id('receiveDialog').hidden=false;id('receiveDialog').classList.add('unfold');
 card.dataset.mode='read';card.setAttribute('aria-labelledby','receivedTitle');card.scrollTop=0;id('previewBack').focus({preventScroll:true});
};
function clearDraftPhoto(){
 ++photoSelection;imageReading=false;draftPhoto=null;photoInput.value='';id('removePhoto').hidden=true;photoStatus.textContent='';resetLink();
}
async function decodedImage(url){
 const i=new Image();i.src=url;await i.decode();return i;
}
async function photoJPEG(file){
 if(!['image/jpeg','image/png','image/webp'].includes(file.type)||file.size>10*1024*1024)throw Error('Chọn JPG, PNG hoặc WebP không quá 10 MB.');
 const obj=URL.createObjectURL(file);
 try{
  const i=await decodedImage(obj);
  if(!i.naturalWidth||!i.naturalHeight||i.naturalWidth*i.naturalHeight>64e6)throw Error('Ảnh có kích thước quá lớn.');
  const c=document.createElement('canvas'), ctx=c.getContext('2d');
  if(!ctx)throw Error('Thiết bị này chưa xử lý được ảnh.');
  for(const edge of [960,760,580,400]){
   const ratio=Math.min(1,edge/Math.max(i.naturalWidth,i.naturalHeight));
   c.width=Math.max(1,Math.round(i.naturalWidth*ratio));c.height=Math.max(1,Math.round(i.naturalHeight*ratio));ctx.fillStyle='#fff5df';ctx.fillRect(0,0,c.width,c.height);ctx.drawImage(i,0,0,c.width,c.height);
   for(const q of [.88,.72,.56]){
    const url=c.toDataURL('image/jpeg',q), b64=url.split(',')[1];
    if(url.startsWith('data:image/jpeg;base64,')&&b64.length<=270000)return {url,b64,image:await decodedImage(url),request:crypto.randomUUID(),code:''};
   }
  }
  throw Error('Không nén được ảnh. Chọn ảnh nhỏ hơn nhé.');
 }finally{URL.revokeObjectURL(obj);}
}
photoInput.addEventListener('change',async()=>{
 const file=photoInput.files?.[0];if(!file)return;
 const sel=++photoSelection;draftPhoto=null;imageReading=true;resetLink();id('removePhoto').hidden=false;photoStatus.textContent='Đang chuẩn bị ảnh…';
 try{const photo=await photoJPEG(file);if(sel!==photoSelection)return;draftPhoto=photo;photoStatus.textContent='Đã chọn ảnh. Bấm Xem trước để xem trong thư.';}
 catch(err){if(sel===photoSelection){photoInput.value='';id('removePhoto').hidden=true;photoStatus.textContent=err instanceof DOMException?'Không đọc được ảnh. Thử tệp khác nhé.':err.message;}}
 finally{if(sel===photoSelection)imageReading=false;}
});
id('removePhoto').onclick=clearDraftPhoto;
function photoSignedIn(){return !!photoAccess&&Date.now()<photoExpires;}
async function createPhotoLink(){
 if(imageReading){status.textContent='Ảnh đang được chuẩn bị.';return;}
 const attachment=fromExternalForm();if(attachment===false)return;
 if(attachment){showLetterLink({...fields(),external:attachment.url});return;}
 const photo=draftPhoto;
 if(!photo){showLetterLink(fields());return;}
 if(!photo.code&&!photoSignedIn()){id('photoLoginStatus').textContent='';if(!photoLogin.open)photoLogin.showModal();return;}
 const b=id('linkBtn');if(b.disabled)return;b.disabled=true;status.textContent='Đang lưu ảnh cho thiệp…';
 try{
  if(!photo.code){
   const code=await photoPost('/rest/v1/rpc/noel_photo_add',{p_request:photo.request,p_jpeg:photo.b64},true);
   if(typeof code!=='string'||!photoIdRE.test(code))throw Error('Invalid photo response');photo.code=code;
  }
  if(photo!==draftPhoto)return;
  showLetterLink({...fields(),photo:photo.code});
  status.textContent='Link thiệp kèm ảnh đã sẵn sàng. Ảnh xem được trong 7 ngày.';
 }catch(e){
  if(e.http===401){photoAccess='';photoExpires=0;}
  status.textContent='Chưa lưu được ảnh. Thử lại hoặc bấm Bỏ ảnh để gửi thiệp thường.';
 }finally{b.disabled=false;}
}
id('linkBtn').onclick=()=>void createPhotoLink();
photoLogin.addEventListener('close',()=>{id('photoPassword').value='';});
id('photoLoginForm').addEventListener('submit',async e=>{
 e.preventDefault();const button=id('photoLoginBtn'), note=id('photoLoginStatus');if(button.disabled)return;button.disabled=true;note.textContent='Đang đăng nhập…';
 try{
  const session=await photoPost('/auth/v1/token?grant_type=password',{email:id('photoEmail').value.trim(),password:id('photoPassword').value});
  if(!session.access_token||!session.expires_in)throw Error('Invalid session');
  photoAccess=session.access_token;photoExpires=Date.now()+session.expires_in*1000-15000;id('photoPassword').value='';
  if(photoLogin.open){photoLogin.close();if(card.open&&draftPhoto)await createPhotoLink();}
 }catch{note.textContent='Không đăng nhập được. Kiểm tra tài khoản gửi ảnh rồi thử lại.';}
 finally{button.disabled=false;}
});
function externalAttachment(value){
 if(typeof value!=='string'||!value.trim()||value.length>260)return null;
 let u;try{u=new URL(value.trim());}catch{return null;}
 if(u.protocol!=='https:'||u.username||u.password||u.port)return null;
 if(['files.catbox.moe','litter.catbox.moe'].includes(u.hostname)&&/^\/[a-z0-9]{5,24}\.(?:jpe?g|png|webp|gif|avif)$/i.test(u.pathname))
  return {kind:'catbox',url:u.origin+u.pathname};
 if(u.hostname!=='imgur.com'&&u.hostname!=='www.imgur.com')return null;
 const path=u.pathname.replace(/\/$/,'');
 let m=/^\/([a-zA-Z0-9]{5,12})$/.exec(path);
 if(m)return {kind:'imgur',post:m[1],url:'https://imgur.com/'+m[1]};
 m=/^\/a\/(?:[a-zA-Z0-9_-]+-)?([a-zA-Z0-9]{5,12})$/.exec(path);
 if(m)return {kind:'imgur',post:'a/'+m[1],url:'https://imgur.com/a/'+m[1]};
 m=/^\/gallery\/(?:[a-zA-Z0-9_-]+-)?([a-zA-Z0-9]{5,12})$/.exec(path);
 if(m)return {kind:'imgur',post:'a/'+m[1],url:'https://imgur.com'+path};
 return null;
}
function fromExternalForm(){
 externalPhoto.setCustomValidity('');
 if(!externalPhoto.value.trim())return null;
 const attachment=externalAttachment(externalPhoto.value);
 if(!attachment){externalPhoto.setCustomValidity('Dán link ảnh trực tiếp của Catbox hoặc link bài đăng Imgur bằng HTTPS nhé.');externalPhoto.reportValidity();return false;}
 if(draftPhoto){status.textContent='Thiệp chỉ kèm một ảnh. Bấm Bỏ ảnh để dùng link bên ngoài.';return false;}
 return attachment;
}
externalPhoto.addEventListener('input',()=>{externalPhoto.setCustomValidity('');resetLink();});
function showExternalAttachment(attachment){
 const external=id('receivedExternal'), wrap=id('receivedPhoto');
 // Never interpolate an arbitrary URL or user HTML into the viewer.
 setPhotoView(attachment.kind==='catbox'?attachment.url:null);
 wrap.hidden=false;
 external.textContent=attachment.kind==='catbox'?'Mở ảnh trên Catbox':'Mở bài đăng trên Imgur';
 external.href=attachment.url;external.hidden=false;
 if(attachment.kind==='catbox')return;
 const holder=id('receivedEmbed'), iframe=document.createElement('iframe');
 iframe.title='Bài đăng nhúng từ Imgur';
 iframe.setAttribute('sandbox','allow-scripts allow-popups allow-popups-to-escape-sandbox');
 iframe.referrerPolicy='no-referrer';
 iframe.src='https://imgur.com/'+attachment.post+'/embed?pub=true';
 holder.append(iframe);holder.hidden=false;
}
id('receivedPhotoImage').referrerPolicy='no-referrer';
id('receivedPhotoImage').addEventListener('error',()=>{
 const img=id('receivedPhotoImage');
 if(!img.hidden&&img.getAttribute('src')){img.hidden=true;const note=id('receivedPhotoNote');note.textContent='Không hiển thị được ảnh. Nếu có link bên dưới, bạn có thể mở ảnh ở đó.';note.hidden=false;}
});
receiver();

