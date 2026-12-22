(() => {
 'use strict';
 const dialog=id('exportDialog'), picker=id('exportPhoto'), note=id('exportStatus'), confirm=id('exportConfirm');
 const faces=['./nen-nui-thu.webp','./nha-go-noel.webp','./nguoi-tuyet.webp'];
 const art=faces.map(src=>{const img=new Image();img.src=src;return img;});
 const font='"Noel VI","Segoe UI",Arial,sans-serif';
 let mode='save', chosen=null, seq=0, busy=false;
 const available=img=>img?.complete&&img.naturalWidth>0;
 function fit(c,img,x,y,w,h,cover=false){
  const scale=Math[cover?'max':'min'](w/img.naturalWidth,h/img.naturalHeight), wi=img.naturalWidth*scale, he=img.naturalHeight*scale;
  c.save();c.beginPath();c.rect(x,y,w,h);c.clip();c.drawImage(img,x+(w-wi)/2,y+(h-he)/2,wi,he);c.restore();
 }
 function label(c,msg,x,y,size,color,weight=400){c.font=weight+' '+size+'px '+font;c.fillStyle=color;c.textBaseline='top';c.fillText(msg,x,y);}
 function multiline(c,lines,x,y,size,color,weight,step){for(const text of lines){label(c,text,x,y,size,color,weight);y+=step;}return y;}
 function sceneArt(c,w,h) {
  const bg=c.createLinearGradient(0,0,0,h);bg.addColorStop(0,'#131a37');bg.addColorStop(1,'#375459');c.fillStyle=bg;c.fillRect(0,0,w,h);
  if(available(art[0]))fit(c,art[0],-12,0,w+24,h+35,true);
  else {
   c.fillStyle='#c4d0d5';c.beginPath();c.moveTo(0,h);c.lineTo(w*.23,h*.55);c.lineTo(w*.4,h*.81);c.lineTo(w*.71,h*.42);c.lineTo(w,h);c.fill();
  }
  if(available(art[1]))fit(c,art[1],w*.36,h*.16,w*.40,h*.88);
  if(available(art[2]))fit(c,art[2],w*.165,h*.295,w*.177,h*.68);
  for(let i=0;i<42;i++){const x=(i*131+29)%w,y=(i*i*27+13)%h;c.fillStyle=i%4?'#f9e6bd80':'#ffe6aa';c.beginPath();c.arc(x,y,1.6+(i%3)*.55,0,Math.PI*2);c.fill();}
  c.fillStyle='#211f2cd9';c.fillRect(24,22,286,49);c.strokeStyle='#d1a451';c.strokeRect(24,22,286,49);
  label(c,'BƯU ĐIỆN BẮC CỰC',40,32,26,'#fae1ab',700);
 }
 function buildPNG(data,photo) {
  const w=1080, bannerH=351, left=83, inner=w-2*left;
  const canvas=document.createElement('canvas');let c=canvas.getContext('2d');if(!c)throw Error('Canvas unavailable');
  const heading=data.name?'Gửi '+data.name+',':'Giáng Sinh an lành!';
  c.font='700 67px '+font;const headingLines=wrap(c,heading,inner);
  c.font='39px '+font;const bodyLines=wrap(c,data.wish,inner);
  c.font='700 29px '+font;const from=data.from?wrap(c,'Thân gửi từ '+data.from,inner):[];
  const photoH=photo?Math.max(200, Math.min(720,(inner-28)*photo.naturalHeight/photo.naturalWidth+28)):0;
  const bodyY=bannerH+129+headingLines.length*78, contentEnd=bodyY+bodyLines.length*57;
  canvas.width=w;canvas.height=Math.ceil(contentEnd+(photo?photoH+40:0)+(from.length?from.length*46+44:0)+72);
  c=canvas.getContext('2d');sceneArt(c,w,bannerH);
  const paper=c.createLinearGradient(0,bannerH,w,canvas.height);paper.addColorStop(0,'#f9ebc7');paper.addColorStop(.52,'#fff3db');paper.addColorStop(1,'#faeac8');
  c.fillStyle=paper;c.fillRect(0,bannerH,w,canvas.height-bannerH);
  c.strokeStyle='#cfa96b45';c.lineWidth=1;
  for(let y=bannerH+7;y<canvas.height;y+=9){c.beginPath();c.moveTo(0,y);c.lineTo(w,y);c.stroke();}
  c.strokeStyle='#b89358';c.lineWidth=3;c.strokeRect(2,2,w-4,canvas.height-4);c.strokeRect(26,bannerH+25,w-52,canvas.height-bannerH-50);
  c.strokeStyle='#b99658';c.lineWidth=3;c.beginPath();c.moveTo(0,bannerH);c.lineTo(w,bannerH);c.stroke();
  const seal=c.createRadialGradient(w-114,bannerH-22,8,w-98,bannerH-7,58);seal.addColorStop(0,'#bd6367');seal.addColorStop(1,'#852d3c');
  c.fillStyle=seal;c.beginPath();c.arc(w-103,bannerH+1,50,0,Math.PI*2);c.fill();c.strokeStyle='#d99183';c.stroke();
  c.fillStyle='#f8d389';c.beginPath();c.moveTo(w-103,bannerH-29);c.lineTo(w-77,bannerH+12);c.lineTo(w-96,bannerH+12);c.lineTo(w-96,bannerH+29);c.lineTo(w-110,bannerH+29);c.lineTo(w-110,bannerH+12);c.lineTo(w-129,bannerH+12);c.closePath();c.fill();
  label(c,'LỜI CHÚC ĐÊM NOEL',left,bannerH+58,24,'#825b2d',700);
  multiline(c,headingLines,left,bannerH+107,67,'#842c34',700,78);
  multiline(c,bodyLines,left,bodyY,39,'#362a20',400,57);
  let y=contentEnd;
  if(photo){y+=19;c.fillStyle='#faedcf';c.fillRect(left,y,inner,photoH);c.strokeStyle='#cbad75';c.lineWidth=2;c.strokeRect(left,y,inner,photoH);fit(c,photo,left+14,y+14,inner-28,photoH-28);y+=photoH+21;}
  if(from.length){c.strokeStyle='#b8935899';c.lineWidth=2;c.beginPath();c.moveTo(left,y+10);c.lineTo(w-left,y+10);c.stroke();multiline(c,from,left,y+28,29,'#752d32',700,46);}
  const url=canvas.toDataURL('image/png'), raw=atob(url.split(',')[1]);
  return new File([Uint8Array.from(raw,k=>k.charCodeAt(0))],'Thiep-Giang-Sinh.png',{type:'image/png'});
 }
 function download(file){const url=URL.createObjectURL(file), link=document.createElement('a');link.href=url;link.download=file.name;document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),15000);}
 async function deliver(action,photo){
  if(busy)return; busy=true;
  const outputNote=dialog.open?note:status;
  try {
   const file=buildPNG(fields(),photo);
   if(action==='share'&&navigator.share&&navigator.canShare?.({files:[file]})){
    try{await navigator.share({files:[file],title:'Thiệp Giáng Sinh'});if(dialog.open)dialog.close();status.textContent='Đã chuyển ảnh phong thư sang ứng dụng bạn chọn.';}
    catch(err){outputNote.textContent=err.name==='AbortError'?'Đã đóng bảng chia sẻ.':'Chia sẻ chưa thành công. Anh có thể bấm Tải ảnh PNG để gửi tệp.';}
   }else{
    download(file);if(dialog.open)dialog.close();
    status.textContent=action==='share'?'Thiết bị này không chia sẻ ảnh trực tiếp. Đã tải PNG để anh gửi tệp.':'Đã tải ảnh phong thư.';
   }
  }catch{outputNote.textContent='Chưa xuất được ảnh trên thiết bị này. Anh thử lại hoặc gửi link thiệp.';}
  finally{busy=false;}
 }
 function askExport(action){
  const external=fromExternalForm();if(external===false)return;
  if(!external){void deliver(action,null);return;}
  mode=action;chosen=null;picker.value='';confirm.disabled=true;note.textContent='';
  confirm.textContent=action==='share'?'Chia sẻ ảnh':'Tải ảnh PNG';if(!dialog.open)dialog.showModal();
 }
 picker.addEventListener('change',async()=>{
  const f=picker.files?.[0], current=++seq;
  confirm.disabled=true;chosen=null;if(!f)return;
  if(!['image/jpeg','image/png','image/webp'].includes(f.type)||f.size>15*1024*1024){note.textContent='Chọn JPG, PNG hoặc WebP không quá 15 MB.';return;}
  const u=URL.createObjectURL(f);note.textContent='Đang mở ảnh…';
  try{
   const img=new Image();img.src=u;await img.decode();
   if(current!==seq)return;
   if(!img.naturalWidth||img.naturalWidth*img.naturalHeight>64000000)throw Error('Image too large');
   chosen=img;confirm.disabled=false;note.textContent='Ảnh đã sẵn sàng để đưa vào phong thư.';
  }catch{if(current===seq)note.textContent='Không đọc được ảnh này. Anh chọn tệp khác nhé.';}
  finally{URL.revokeObjectURL(u);}
 });
 dialog.addEventListener('close',()=>{++seq;chosen=null;picker.value='';confirm.disabled=true;});
 confirm.onclick=()=>{if(chosen)void deliver(mode,chosen);};
 id('saveBtn').onclick=()=>askExport('save');
 id('sendBtn').onclick=()=>askExport('share');
})();
