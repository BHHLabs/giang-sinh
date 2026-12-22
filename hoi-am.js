(() => {
  'use strict';
  const config=window.noelMailConfig;
  if(!config || !/^https:\/\/[a-z]+\.supabase\.co$/.test(config.url) || !config.key.startsWith('sb_publishable_'))return;
  const by=id=>document.getElementById(id);
  const mailbox=by('mailbox'), form=by('mailboxForm'), signed=by('mailboxSigned'), mailboxStatus=by('mailboxStatus'), list=by('mailboxList');
  const replyForm=by('noelReply'), replyText=by('noelReplyText'), replyStatus=by('noelReplyStatus'), mailLink=by('mailLinkBtn');
  const tokenRE=/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
  let access='', expiresAt=0, pending='', draftId='', priorDraft='', activeCode='';
  const ready=()=>!!access&&Date.now()<expiresAt;
  async function post(path,data,privateCall=false) {
    const headers={'Content-Type':'application/json',apikey:config.key};
    if(privateCall&&ready())headers.Authorization='Bearer '+access;
    const response=await fetch(config.url+path,{method:'POST',headers,body:JSON.stringify(data),signal:AbortSignal.timeout(12000)});
    if(!response.ok)throw Object.assign(new Error('service unavailable'),{status:response.status});
    return response.json();
  }
  const rpc=(name,data,personal=false)=>post('/rest/v1/rpc/'+name,data,personal);
  function refreshView() {
    form.hidden=ready();signed.hidden=!ready();
    if(!ready())list.replaceChildren();
  }
  async function showSent() {
    refreshView(); if(!ready()) return;
    const session=access;
    list.replaceChildren(); mailboxStatus.textContent='Đang tải thư…';
    try{
      const rows=await rpc('noel_sent_cards',{},true);
      if(access!==session)return;
      for(const row of rows) {
        const item=document.createElement('article'), title=document.createElement('strong'), body=document.createElement('p'), ts=document.createElement('small');
        title.textContent='Gửi '+(row.recipient||'người nhận');
        body.textContent=row.message||'Chưa có hồi âm.';
        ts.textContent=new Date(row.replied_at||row.sent_at).toLocaleString('vi-VN');
        item.append(title,body,ts);list.append(item);
      }
      mailboxStatus.textContent=rows.length?'':'Chưa có thiệp nào bật hồi âm.';
    }catch{
      if(access===session)mailboxStatus.textContent='Chưa tải được thư. Anh thử bấm Làm mới.';
    }
  }
  function openMailbox(mode='inbox') {
    pending=mode; refreshView(); mailboxStatus.textContent='';
    if(!mailbox.open)mailbox.showModal();
    if(ready()&&mode==='inbox')void showSent();
  }
  by('mailboxBtn').hidden=false;by('mailTools').hidden=false;
  by('mailboxBtn').onclick=()=>openMailbox();
  by('mailboxRefresh').onclick=()=>void showSent();
  by('mailboxSignOut').onclick=()=>{access='';expiresAt=0;refreshView();mailboxStatus.textContent='Đã đăng xuất.';};
  mailbox.addEventListener('close',()=>{by('mailboxPassword').value='';});
  form.addEventListener('submit',async e=>{
    e.preventDefault();const button=e.submitter||form.querySelector('button');
    if(button.disabled)return;button.disabled=true;mailboxStatus.textContent='Đang đăng nhập…';
    try{
      const auth=await post('/auth/v1/token?grant_type=password',{email:by('mailboxEmail').value.trim(),password:by('mailboxPassword').value});
      if(!auth.access_token||!auth.expires_in)throw Error('bad session');
      access=auth.access_token;expiresAt=Date.now()+auth.expires_in*1000-15000;
      by('mailboxPassword').value='';refreshView();
      if(pending==='create'&&mailbox.open){mailbox.close();await registerLetter();}else await showSent();
    }catch(err){
      mailboxStatus.textContent=err.status===400||err.status===401?'Không đăng nhập được. Kiểm tra email và mật khẩu hộp thư.':'Dịch vụ đang không phản hồi. Anh thử lại nhé.';
    }finally{button.disabled=false;}
  });
  async function registerLetter() {
    if(!ready()){openMailbox('create');return;}
    if(mailLink.disabled)return;mailLink.disabled=true;
    const data=fields(), signature=JSON.stringify(data);
    if(signature!==priorDraft||!draftId){priorDraft=signature;draftId=crypto.randomUUID();}
    status.textContent='Đang mở hộp hồi âm cho thiệp…';
    try {
      const code=await rpc('noel_register_letter',{p_request:draftId,p_recipient:data.name},true);
      if(typeof code!=='string'||!tokenRE.test(code))throw Error('Invalid registration');
      if(JSON.stringify(fields())!==signature){status.textContent='Nội dung đã thay đổi. Bấm lại để tạo link cho bản mới.';return;}
      showGeneratedLetter({...data,mail:code});
      status.textContent='Link thiệp có hồi âm đã sẵn sàng. Chia sẻ hoặc chép link để gửi.';
    }catch(err){
      status.textContent=err.status===401?'Phiên đã hết hạn. Bấm lại để đăng nhập.':'Chưa tạo được hộp hồi âm. Bấm lại hoặc dùng Tạo link thiệp để gửi bản thường.';
      if(err.status===401){access='';expiresAt=0;}
    }finally{mailLink.disabled=false;}
  }
  mailLink.onclick=()=>void registerLetter();
  function loadReply() {
    let code='';
    try { const parsed=unpackLetter(location.hash.slice(5));if(location.hash.startsWith('#thu=')&&typeof parsed.mail==='string'&&tokenRE.test(parsed.mail))code=parsed.mail;}catch{}
    if(code!==activeCode){replyText.value='';replyStatus.textContent='';by('noelReplySend').disabled=false;}
    activeCode=code;replyForm.hidden=!code;
  }
  replyForm.addEventListener('submit',async e=>{
    e.preventDefault();
    const button=by('noelReplySend'),code=activeCode,message=replyText.value.trim();
    if(!code||!message||button.disabled)return;
    button.disabled=true;replyStatus.textContent='Đang gửi…';
    try {
      const ok=await rpc('noel_send_reply',{p_letter:code,p_message:message});
      if(activeCode!==code)return;
      if(ok!==true){replyStatus.textContent='Link hết hạn hoặc đã có hồi âm. Lời nhắn này chưa được gửi.';button.disabled=false;return;}
      replyText.value='';replyStatus.textContent='Đã gửi hồi âm. Bạn không cần gửi lại link.';
    }catch{
      if(activeCode===code){replyStatus.textContent='Chưa xác nhận gửi được. Lời nhắn vẫn còn để bạn thử lại.';button.disabled=false;}
    }
  });
  loadReply();addEventListener('hashchange',loadReply);
})();
