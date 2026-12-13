/* Ares English — Günlük çalışma hatırlatması (v76)
   Web Push: yönetici bildirimleriyle aynı service worker (ares-admin-sw.js) ve VAPID anahtarı kullanılır.
   Abonelik Supabase'deki study_reminders tablosuna ares_reminder_save ile yazılır; Supabase'deki
   daily-reminder fonksiyonu her 10 dakikada bir çalışır ve saati gelen cihazlara bildirim gönderir.
   O gün çalışıldıysa (sahne bitirildi ya da ilerleme kaydedildi) bildirim gönderilmez.
   Sunucusuz yedek: günlük tekrar eden ve alarmlı bir takvim etkinliği (.ics). */
(function(){
  const SB_URL='https://yedpdbsosaisalcnwcqv.supabase.co', SB_KEY='sb_publishable_jtT-XD3Ge97HkRNaUQydgw_VqSQdHt7';
  const VAPID='BBLD0TkAncexhOpXmjz8Lsu0xejD40ToZWkjSmVRM85LKfctiEibyJHLmPnEpYBg85VQlPyMdMnjMwAYDQtIM14';
  const LK='ares_reminder_v1';
  const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const today=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
  function st(){ try{ return JSON.parse(localStorage.getItem(LK)||'{}')||{}; }catch(e){ return {}; } }
  function put(o){ try{ localStorage.setItem(LK,JSON.stringify(Object.assign(st(),o))); }catch(e){} }
  const isIOS=()=>/iP(hone|ad|od)/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
  const standalone=()=>window.matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
  const tz=()=>{ try{ return Intl.DateTimeFormat().resolvedOptions().timeZone||'Europe/Istanbul'; }catch(e){ return 'Europe/Istanbul'; } };
  function b64ToU8(s){const pad='='.repeat((4-s.length%4)%4),b=atob((s+pad).replace(/-/g,'+').replace(/_/g,'/'));return Uint8Array.from([...b].map(c=>c.charCodeAt(0)))}
  async function rpc(name,args){
    const sb=window.ARES_SB;
    if(sb){ const r=await sb.rpc(name,args); if(r.error) throw r.error; return r.data; }
    const r=await fetch(SB_URL+'/rest/v1/rpc/'+name,{method:'POST',headers:{'Content-Type':'application/json',apikey:SB_KEY,Authorization:'Bearer '+SB_KEY},body:JSON.stringify(args)});
    const d=await r.json().catch(()=>null); if(!r.ok) throw Error((d&&d.message)||('HTTP '+r.status)); return d;
  }
  function serverMissing(e){ const m=String(e&&e.message||e); return /Could not find the function|does not exist|PGRST202|404/i.test(m); }

  async function subscribe(){
    if(!('serviceWorker' in navigator)||!('PushManager' in window)||!('Notification' in window)){
      if(isIOS()&&!standalone()) throw Error('IOS_INSTALL');
      throw Error('NO_PUSH');
    }
    const perm=await Notification.requestPermission();
    if(perm!=='granted') throw Error('DENIED');
    const reg=await navigator.serviceWorker.register('./ares-admin-sw.js',{scope:'./'});
    await navigator.serviceWorker.ready;
    let sub=await reg.pushManager.getSubscription();
    if(!sub) sub=await reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:b64ToU8(VAPID)});
    return sub.toJSON();
  }
  async function enable(time){
    const j=await subscribe();
    const r=await rpc('ares_reminder_save',{p_token:window.ARES_DEVICE_TOKEN||'',p_endpoint:j.endpoint,p_p256dh:j.keys.p256dh,p_auth:j.keys.auth,p_time:time,p_tz:tz(),p_enabled:true});
    if(r==='not_approved') throw Error('NOT_APPROVED');
    put({endpoint:j.endpoint,time,enabled:true,since:today()});
    ping(null,false,true);
  }
  async function disable(){
    const s=st();
    if(s.endpoint){ try{ const sub=await (await navigator.serviceWorker.getRegistration('./'))?.pushManager.getSubscription(); const j=sub?sub.toJSON():null;
      await rpc('ares_reminder_save',{p_token:window.ARES_DEVICE_TOKEN||'',p_endpoint:s.endpoint,p_p256dh:j?j.keys.p256dh:'-',p_auth:j?j.keys.auth:'-',p_time:s.time||'20:00',p_tz:tz(),p_enabled:false}); }catch(e){} }
    put({enabled:false});
  }
  // Sunucuya "sıradaki sahne" ve "bugün çalıştı" bilgisini gönderir (bildirim metni ve gereksiz bildirimi önlemek için)
  async function ping(nextTitle,studied,force){
    const s=st(); if(!s.endpoint||!s.enabled) return;
    const d=today(), title=nextTitle||s.nextTitle||'';
    if(!force&&!(studied&&s.pingStudied!==d)&&!(title&&title!==s.pingTitle)) return;
    try{ await rpc('ares_reminder_ping',{p_endpoint:s.endpoint,p_next_title:title,p_studied:!!studied}); put({pingTitle:title,nextTitle:title,pingStudied:studied?d:s.pingStudied}); }catch(e){}
  }
  window.aresReminderPing=ping;
  window.aresReminderState=st;

  // Sunucusuz yedek: her gün aynı saatte alarm veren takvim etkinliği
  function ics(time){
    const [h,m]=time.split(':'), d=new Date(), p=n=>String(n).padStart(2,'0');
    const ds=`${d.getFullYear()}${p(d.getMonth()+1)}${p(d.getDate())}T${h}${m}00`, stamp=new Date().toISOString().replace(/[-:]/g,'').replace(/\.\d+/,'');
    const url=new URL('./speaking.html?view=sahne',location.href).href;
    const t=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Ares English//Hatirlatma//TR','CALSCALE:GREGORIAN','BEGIN:VEVENT',
      'UID:ares-english-gunluk-'+Date.now()+'@ares','DTSTAMP:'+stamp,'DTSTART:'+ds,'DURATION:PT15M','RRULE:FREQ=DAILY',
      'SUMMARY:🎬 Ares English · 10 dk konuşma','DESCRIPTION:Bugünkü konuşma seni bekliyor: '+url,'URL:'+url,
      'BEGIN:VALARM','ACTION:DISPLAY','DESCRIPTION:Ares English · 10 dk konuşma','TRIGGER:PT0M','END:VALARM','END:VEVENT','END:VCALENDAR'].join('\r\n');
    const blob=new Blob([t],{type:'text/calendar'}), a=document.createElement('a');
    a.href=URL.createObjectURL(blob); a.download='ares-english-hatirlatma.ics'; document.body.appendChild(a); a.click();
    setTimeout(()=>{ URL.revokeObjectURL(a.href); a.remove(); },4000);
  }

  // ---------- pencere
  function msgFor(e){
    const m=String(e&&e.message||e);
    if(m==='IOS_INSTALL') return 'iPhone’da bildirim için uygulamayı ana ekrana eklemen gerekiyor: Safari’de Paylaş › Ana Ekrana Ekle. Sonra Ares English’i ana ekrandaki simgeden açıp buraya tekrar gel.';
    if(m==='NO_PUSH') return 'Bu tarayıcı bildirimleri desteklemiyor. Aşağıdaki takvim hatırlatmasını kullanabilirsin.';
    if(m==='DENIED') return 'Bildirim izni verilmedi. iPhone’da: Ayarlar › Bildirimler › Ares English › Bildirimlere İzin Ver.';
    if(m==='NOT_APPROVED') return 'Bu cihazın erişimi onaylı değil.';
    if(serverMissing(e)) return 'Bildirim sunucusu henüz kurulmadı. Şimdilik takvim hatırlatmasını kullanabilirsin.';
    return 'Açılamadı: '+m;
  }
  function close(){ const o=document.getElementById('v76-rem'); if(o) o.remove(); }
  function render(note){
    close();
    const s=st(), on=!!s.enabled, time=s.time||'20:00';
    const o=document.createElement('div'); o.id='v76-rem'; o.className='v76-ov';
    o.innerHTML=`<div class="v76-box" role="dialog" aria-modal="true" aria-labelledby="v76t">
      <button type="button" class="v76-x" aria-label="Kapat" onclick="aresReminderClose()">✕</button>
      <h2 id="v76t">🔔 Günlük hatırlatma</h2>
      <p class="v76-sub">Her gün seçtiğin saatte telefonuna bildirim gelir. O gün zaten çalıştıysan bildirim gelmez.</p>
      <label class="v76-lbl" for="v76time">Saat</label>
      <input id="v76time" class="v76-time" type="time" value="${esc(time)}" step="300">
      <div class="v76-row">
        <button type="button" class="v76-btn primary" id="v76on">${on?'💾 Saati kaydet':'🔔 Bildirimleri aç'}</button>
        ${on?'<button type="button" class="v76-btn" id="v76off">Kapat</button>':''}
      </div>
      <div class="v76-st" id="v76st" aria-live="polite">${note?esc(note):on?`✓ Açık · her gün ${esc(time)}`:''}</div>
      ${isIOS()&&!standalone()?'<p class="v76-warn">📱 iPhone’da bildirim almak için önce uygulamayı ana ekrana ekle (Safari › Paylaş › Ana Ekrana Ekle) ve oradan aç.</p>':''}
      <details class="v76-alt"><summary>📅 Ya da takvimine günlük alarm ekle</summary>
        <p class="v76-sub">İnternet ya da sunucu gerektirmez. Takvim uygulaman her gün aynı saatte uyarır.</p>
        <button type="button" class="v76-btn" id="v76ics">📅 Takvime ekle</button></details>
    </div>`;
    document.body.appendChild(o);
    o.addEventListener('click',e=>{ if(e.target===o) close(); });
    const stEl=o.querySelector('#v76st'), tEl=o.querySelector('#v76time');
    o.querySelector('#v76on').onclick=async function(){
      const t=tEl.value||'20:00'; this.disabled=true; stEl.textContent='Açılıyor…';
      try{ await enable(t); const n=new Date(), [h,m]=t.split(':').map(Number), later=n.getHours()*60+n.getMinutes()<h*60+m; render(`✓ Açık · her gün ${t}. İlk bildirim ${later?'bugün':'yarın'} ${t}’de gelecek.`); }
      catch(e){ stEl.textContent=msgFor(e); this.disabled=false; }
    };
    const off=o.querySelector('#v76off'); if(off) off.onclick=async()=>{ stEl.textContent='Kapatılıyor…'; await disable(); render('Hatırlatma kapatıldı.'); };
    o.querySelector('#v76ics').onclick=()=>ics(tEl.value||'20:00');
  }
  window.aresReminderOpen=()=>render();
  window.aresReminderClose=close;
  window.aresReminderCard=function(){
    const s=st(); if(s.enabled||s.cardHidden) return '';
    return `<div class="v76-card"><span aria-hidden="true">🔔</span><div><b>Her gün hatırlatayım mı?</b><small>Seçtiğin saatte kısa bir bildirim; o gün çalıştıysan gelmez.</small></div><button type="button" onclick="aresReminderOpen()">Aç</button><button type="button" class="v76-hide" aria-label="Gizle" onclick="aresReminderHideCard(this)">✕</button></div>`;
  };
  window.aresReminderHideCard=btn=>{ put({cardHidden:true}); const c=btn.closest('.v76-card'); if(c) c.remove(); };

  // "Bugün çalıştı": ana uygulamada ilerleme gerçekten değiştiğinde (açılıştan 4 sn sonra) işaretle
  const t0=Date.now();
  try{
    const orig=Storage.prototype.setItem;
    Storage.prototype.setItem=function(k,v){
      if(this===window.localStorage&&k==='ing_defter_progress'&&Date.now()-t0>4000){ try{ if(localStorage.getItem(k)!==v) ping(null,true); }catch(e){} }
      return orig.apply(this,arguments);
    };
  }catch(e){}
  // Açılışta: kayıtlı aboneliği tazele (izin geri alındıysa durumu düzelt)
  setTimeout(async()=>{
    const s=st(); if(!s.enabled) return;
    try{ if('Notification' in window&&Notification.permission!=='granted'){ put({enabled:false}); return; } }catch(e){}
    let nx=''; try{ const a=JSON.parse(localStorage.getItem('ares_sahne_v1')||'{}'); if(a.next&&a.next.title) nx=a.next.icon+' '+a.next.title; }catch(e){}
    ping(nx,false);
  },5000);

  const css=document.createElement('style'); css.textContent=`
  .v76-ov{position:fixed;inset:0;z-index:9999;background:rgba(19,35,58,.45);display:flex;align-items:flex-end;justify-content:center;padding:12px}
  @media(min-width:700px){.v76-ov{align-items:center}}
  .v76-box{position:relative;background:#FBF8F1;color:#13233A;border-radius:22px;padding:22px 20px calc(20px + env(safe-area-inset-bottom));width:100%;max-width:440px;box-shadow:0 20px 50px rgba(0,0,0,.25);font:16px/1.45 system-ui,-apple-system,sans-serif}
  .v76-box h2{margin:0 0 6px;font-size:22px}.v76-sub{color:#5B6472;margin:0 0 12px;font-size:15px}
  .v76-x{position:absolute;top:10px;right:12px;border:0;background:none;font-size:20px;color:#5B6472;padding:8px;cursor:pointer}
  .v76-lbl{display:block;font-weight:700;margin-bottom:6px}
  .v76-time{font:inherit;font-size:28px;font-weight:800;padding:8px 14px;border-radius:14px;border:1px solid #E3DED2;background:#fff;color:#13233A;width:100%;box-sizing:border-box}
  .v76-row{display:flex;gap:8px;margin-top:14px;flex-wrap:wrap}
  .v76-btn{flex:1 1 auto;min-height:48px;border-radius:999px;border:1px solid #E3DED2;background:#fff;color:#13233A;font:inherit;font-weight:700;padding:0 16px;cursor:pointer}
  .v76-btn.primary{background:#17605F;border-color:#17605F;color:#fff}.v76-btn:disabled{opacity:.6}
  .v76-st{min-height:22px;margin-top:10px;font-weight:600;color:#17605F}
  .v76-warn{background:#FDE9BF;color:#6B4A06;border-radius:12px;padding:10px 12px;font-size:14px;margin:10px 0 0}
  .v76-alt{margin-top:14px;border-top:1px solid #EEE9DE;padding-top:10px}.v76-alt summary{cursor:pointer;font-weight:700;color:#5B6472}
  .v76-card{display:flex;align-items:center;gap:12px;margin:0 0 10px;padding:12px 14px;border-radius:16px;background:#fff;border:1px solid #EEE9DE;color:#13233A}
  .v76-card>span{font-size:24px}.v76-card div{flex:1;min-width:0}.v76-card b{display:block}.v76-card small{display:block;color:#5B6472;font-size:13px}
  .v76-card button{border:0;background:#17605F;color:#fff;border-radius:999px;padding:8px 16px;font:inherit;font-weight:700;cursor:pointer}
  .v76-card .v76-hide{background:none;color:#5B6472;padding:6px}`;
  document.head.appendChild(css);
})();
