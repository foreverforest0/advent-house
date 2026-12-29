(() => {
  'use strict';
  const notice=document.querySelector('#locked');
  const getBytes=t=>Uint8Array.from(atob(t.replace(/-/g,'+').replace(/_/g,'/')),x=>x.charCodeAt(0));
  async function open(){
    const token=location.hash.slice(1);
    if(!/^[a-zA-Z0-9_-]{43}$/.test(token)){
      notice.textContent='Open the full personal link your teacher sent you.';return;
    }
    try{
      const data=await fetch('edition.bin',{cache:'no-store'});
      if(!data.ok)throw new Error('Edition unavailable');
      const body=new Uint8Array(await data.arrayBuffer());
      const key=await crypto.subtle.importKey('raw',getBytes(token),'AES-GCM',false,['decrypt']);
      const decoded=await crypto.subtle.decrypt({name:'AES-GCM',iv:body.slice(0,12)},key,body.slice(12));
      window.RECAP=JSON.parse(new TextDecoder().decode(decoded));
      document.title=window.RECAP.name+'’s English Wrapped 2026';
      document.querySelector('#deck').hidden=false;
      window.startWrapped();
      notice.hidden=true;
    } catch {
      document.querySelector('#deck').hidden=true;
      notice.textContent='This edition couldn’t open. Check that you copied the whole link.';
    }
  }
  open();
})();
