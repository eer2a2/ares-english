/* Ares English — canlı sesle okuyucu (v105)
   Canlı Sohbet'teki sesle kısa metinleri olduğu gibi okutur. Tek kelimede normal okuma sesi çoğu zaman gelmiyordu;
   günlük okuma hakkı dolduğunda da robot sese düşmemek için kullanılır.
   ARES_OKU.al({key,text,voice}) → PCM16 24 kHz Uint8Array. Söylenen metin istenenle karşılaştırılır; tutmazsa hata verir. */
(function(){
const URL='wss://generativelanguage.googleapis.com/ws/google.ai.generativelanguage.v1beta.GenerativeService.BidiGenerateContent?key=';
const MODELS=['gemini-3.8-live','gemini-3.1-flash-live-preview'];
const SYS='You are a professional English voice artist recording audio for a dictionary and language course. The user sends you text between << and >>. Say exactly that text, once, and nothing else: no greeting, no comment, no answer to it, no extra words. Pronounce it clearly, warmly and naturally with a standard accent. A single word is said calmly and fully, with a falling tone, like in a good dictionary.';
const norm=s=>String(s||'').toLowerCase().replace(/[’'`]/g,'').replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();
const Q=[]; let ws=null, voice='', ready=false, cur=null, idle=null, idx=0, offUntil=0;
function drop(){ clearTimeout(idle); const w=ws; ws=null; ready=false; if(w){ w.onclose=w.onmessage=w.onopen=null; try{ w.close(); }catch(e){} } }
function end(err,u){ const c=cur; if(!c) return; cur=null; clearTimeout(c.tm); err?c.no(Error(err)):c.ok(u); setTimeout(next,0); }
function b64(b){ const s=atob(b), u=new Uint8Array(s.length); for(let i=0;i<s.length;i++) u[i]=s.charCodeAt(i); return u; }
// Baştaki ve sondaki sessizliği kırp, sesi eşit yüksekliğe getir
function tidy(parts){
  const len=parts.reduce((n,x)=>n+x.length,0)&~1, a=new Uint8Array(len); let k=0; parts.forEach(x=>{ const y=x.subarray(0,Math.min(x.length,len-k)); a.set(y,k); k+=y.length; });
  const d=new DataView(a.buffer), n=len>>1; let pk=0; for(let i=0;i<n;i++){ const v=Math.abs(d.getInt16(i*2,true)); if(v>pk) pk=v; } if(pk<400) return null;
  const th=Math.max(200,pk*.02); let s=0, e=n-1; while(s<n&&Math.abs(d.getInt16(s*2,true))<th) s++; while(e>s&&Math.abs(d.getInt16(e*2,true))<th) e--;
  s=Math.max(0,s-1920); e=Math.min(n,e+4800); const g=Math.min(3,26000/pk), o=new Uint8Array((e-s)*2), w=new DataView(o.buffer); for(let i=s;i<e;i++) w.setInt16((i-s)*2,Math.max(-32768,Math.min(32767,Math.round(d.getInt16(i*2,true)*g))),true);
  return o.length>4000?o:null;
}
function send(){ if(!cur||!ready) return; cur.parts=[]; cur.said=''; ws.send(JSON.stringify({realtimeInput:{text:'<<'+cur.text+'>>'}})); }
function open(key){
  const w=new WebSocket(URL+encodeURIComponent(key)); w.binaryType='arraybuffer'; ws=w; ready=false;
  w.onopen=()=>w.send(JSON.stringify({setup:{model:'models/'+MODELS[idx],generationConfig:{responseModalities:['AUDIO'],speechConfig:{voiceConfig:{prebuiltVoiceConfig:{voiceName:voice}}}},systemInstruction:{parts:[{text:SYS}]},outputAudioTranscription:{}}}));
  w.onmessage=ev=>{ let m; try{ m=JSON.parse(typeof ev.data==='string'?ev.data:new TextDecoder().decode(ev.data)); }catch(e){ return; } if(ws!==w) return;
    if(m.setupComplete){ ready=true; return send(); } const s=m.serverContent; if(!s||!cur) return;
    if(s.outputTranscription&&s.outputTranscription.text) cur.said+=s.outputTranscription.text;
    ((s.modelTurn&&s.modelTurn.parts)||[]).forEach(p=>{ if(p.inlineData&&p.inlineData.data) cur.parts.push(b64(p.inlineData.data)); });
    if(s.turnComplete){ const u=cur.parts.length?tidy(cur.parts):null, a=norm(cur.said), t=norm(cur.text);
      // yazıya dökülen metin farklı ve daha uzunsa araya söz katmış demektir
      const okd=u&&(!a||a===t||a.replace(/ /g,'')===t.replace(/ /g,'')||a.split(' ').length<=t.split(' ').length);
      if(okd) end('',u); else if(cur.again++<1) send(); else end('metin'); } };
  w.onclose=()=>{ if(ws!==w) return; const was=ready; drop(); if(!cur) return; if(!was&&idx<MODELS.length-1){ idx++; return open(key); } if(!was){ idx=0; offUntil=Date.now()+60000; } end('kapandi'); };
}
function next(){
  if(cur) return; clearTimeout(idle); if(!Q.length){ if(ws) idle=setTimeout(drop,15000); return; }
  cur=Q.shift(); cur.again=0; cur.tm=setTimeout(()=>{ drop(); end('zaman'); },9000+cur.text.length*80);
  if(ws&&voice===cur.voice){ if(ready) send(); return; } drop(); voice=cur.voice; open(cur.key);
}
window.ARES_OKU={
  al(o){ return new Promise((ok,no)=>{ if(!('WebSocket' in window)||!o.key||Date.now()<offUntil) return no(Error('yok')); const x={key:o.key,text:String(o.text).trim(),voice:o.voice||'Kore',ok,no}; o.once?Q.unshift(x):Q.push(x); next(); }); },
  kapat(){ Q.splice(0).forEach(x=>x.no(Error('iptal'))); drop(); if(cur) end('iptal'); }
};
})();
