/* Ares English — ortak doğal ses isteği (v100). index.html, speaking.html ve rehber-ses.html kullanır.
   Her modelin günlük hakkı ayrı: biri dolunca sıradakine geçilir. Dolan model, Google'ın yenileme saatine
   (Pasifik gece yarısı, Türkiye'de sabah 10–11) kadar yeniden denenmez.
   ARES_SES.al({key,text,voice,style,models,ms,wait}) → PCM16 24 kHz Uint8Array; olmazsa hata: day | busy | badkey | net | slow | fail */
(function(){
const API='https://generativelanguage.googleapis.com/v1beta/models/', KEY='ares_ses_kota_v1';
const MODELS=['gemini-3.8-flash-lite-tts','gemini-3.8-flash-tts','gemini-3.1-flash-tts-preview','gemini-2.5-flash-preview-tts'];
const isNew=m=>/^gemini-3\.8/.test(m), shape={};
const load=()=>{ try{ return JSON.parse(localStorage.getItem(KEY)||'{}')||{}; }catch(e){ return {}; } };
const off=(m,t)=>{ const o=load(); o[m]=t; try{ localStorage.setItem(KEY,JSON.stringify(o)); }catch(e){} };
function reset(){  // bir sonraki Pasifik gece yarısı
  try{ const p=new Intl.DateTimeFormat('en-US',{timeZone:'America/Los_Angeles',hour:'numeric',minute:'numeric',second:'numeric',hourCycle:'h23'}).formatToParts(new Date()), g=t=>+p.find(x=>x.type===t).value;
    return Date.now()+(86400-(g('hour')*3600+g('minute')*60+g('second')))*1000+60000; }catch(e){ return Date.now()+6*3600000; }
}
// Yeni modeller başlıklı WAV, eskiler çıplak PCM döndürür: hepsini 24 kHz PCM16 yap
function pcm(u,mime){
  let rate=+((/rate=(\d+)/.exec(mime||'')||[])[1]||24000), d=u; const dv=new DataView(u.buffer,u.byteOffset,u.length), tag=a=>String.fromCharCode(u[a],u[a+1],u[a+2],u[a+3]);
  if(u.length>44&&tag(0)==='RIFF'){ let a=12; while(a+8<=u.length){ const id=tag(a), n=dv.getUint32(a+4,true); if(id==='fmt ') rate=dv.getUint32(a+12,true); if(id==='data'){ d=u.slice(a+8,Math.min(u.length,a+8+(n>0&&n<0xFFFFFF00?n:u.length))); break; } a+=8+n+(n&1); } }
  if(d.length%2) d=d.slice(0,d.length-1);
  if(rate===24000||!rate) return d;
  const s=new DataView(d.buffer,d.byteOffset,d.length), n=d.length>>1, m=Math.floor(n*24000/rate), o=new Uint8Array(m*2), w=new DataView(o.buffer);
  for(let i=0;i<m;i++){ const x=i*rate/24000, k=Math.floor(x), f=x-k, p=s.getInt16(k*2,true), q=k+1<n?s.getInt16((k+1)*2,true):p; w.setInt16(i*2,Math.round(p+(q-p)*f),true); }
  return o;
}
function body(m,text,style,voice,kind){
  const cfg=v=>({responseModalities:['AUDIO'],speechConfig:{voiceConfig:v}});
  if(!isNew(m)) return {contents:[{parts:[{text:(style?style+': ':'')+text}]}],generationConfig:cfg({prebuiltVoiceConfig:{voiceName:voice}})};
  const part=style?{text,speech_metadata:{style}}:{text};
  return {contents:[{role:'user',parts:[part]}],generationConfig:cfg(kind?{prebuiltVoiceConfig:{voiceName:voice}}:{voice})};
}
async function one(m,o,kind,end){
  const ctl=new AbortController(), tm=setTimeout(()=>ctl.abort(),Math.max(1500,end-Date.now()));
  try{
    const r=await fetch(API+m+':generateContent',{method:'POST',signal:ctl.signal,headers:{'Content-Type':'application/json','x-goog-api-key':o.key},body:JSON.stringify(body(m,o.text,o.style,o.voice,kind))});
    const j=await r.json().catch(()=>({}));
    if(r.ok){ const p=((((j.candidates||[])[0]||{}).content||{}).parts||[]).map(x=>x.inlineData||x.inline_data).find(x=>x&&x.data); if(!p) return {e:'empty'};
      const s=atob(p.data), u=new Uint8Array(s.length); for(let i=0;i<s.length;i++) u[i]=s.charCodeAt(i); return {u:pcm(u,p.mimeType||p.mime_type)}; }
    const t=JSON.stringify(j); return {e:r.status,day:/PerDay/i.test(t)||(r.status===429&&/limit: 0\b/.test(t)),wait:+((/retryDelay"?\s*:\s*"?([\d.]+)s/.exec(t)||/retry in ([\d.]+)s/i.exec(t)||[])[1]||0),bad:/API[ _]key/i.test(t)};
  }catch(e){ return {e:e.name==='AbortError'?'slow':'net'}; }finally{ clearTimeout(tm); }
}
async function al(o){
  const end=Date.now()+(o.ms||20000), list=o.models||MODELS, q=load(); let why='fail', tried=0;
  for(const m of list){
    if((q[m]||0)>Date.now()){ why=why==='fail'?'day':why; continue; }
    for(let n=0;n<4;n++){
      if(Date.now()>end) throw Error('slow'); tried++;
      const k=shape[m]||0, r=await one(m,o,k,end);
      if(r.u&&r.u.length>200){ if(isNew(m)) shape[m]=k; return r.u; }
      if(r.e===400&&isNew(m)&&!r.bad&&!(m in shape)){ shape[m]=1; continue; }     // ses alanının eski yazımı
      if(r.bad&&r.e!==429||r.e===401) throw Error('badkey');
      if(r.e==='net'||r.e==='slow') throw Error(r.e);
      if(r.e===429){
        if(!r.day&&o.wait&&n<3){ const s=Math.min(65,r.wait||25); o.onWait&&o.onWait(Math.ceil(s)); await new Promise(z=>setTimeout(z,s*1000+500)); continue; }
        if(r.day) off(m,reset()); else off(m,Date.now()+Math.min(120,(r.wait||45))*1000);
        why=r.day?'day':'busy'; break;
      }
      if(r.e===404||r.e===403){ off(m,Date.now()+24*3600000); break; }  // kapanmış ya da bu hesaba kapalı model
      if(r.e===400){ delete shape[m]; break; }
      if((r.e==='empty'||r.e>=500)&&n<1) continue;
      break;
    }
  }
  throw Error(why);
}
// Şu an en az bir modelin hakkı var mı?
const hak=(list)=>{ const q=load(); return (list||MODELS).some(m=>!((q[m]||0)>Date.now())); };
window.ARES_SES={al,hak,MODELS};
})();
