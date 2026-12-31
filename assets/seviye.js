/* Ares English — konuşma seviyesi ve "Anlamadım" yardımı (v103)
   ARES_LV: Kolay / Orta / Zor. Ares'e giden seviye kuralını, okuma hızını ve seviye çubuğunu verir.
   ARES_ANLA: aynı cümlede her basışta bir adım: yavaş tekrar → daha kolay kelimeler → Türkçesi.
   ares_seviye_v1: {lv:1-3, ok: hiç "Anlamadım" demeden biten konuşma sayısı} */
(function(){
const KEY='ares_seviye_v1', NAME=['','Kolay','Orta','Zor'], ICON=['','🟢','🟡','🔴'];
const NOTE=['','Kısa cümle, kolay kelime, yavaş konuşma','Biraz daha uzun cümle, normale yakın hız','Gerçek hayattaki gibi, normal hız'];
const SUB={sahne:'Hazır derslerde yalnızca hız ve yardım değişir.'};
const RATE=[1,.8,.92,1];
const RULE=['',
'LEARNER LEVEL: A1. This rule is stronger than any other level, length or speed mentioned here. Each turn: at most ONE statement and ONE question, each max 8 words. Use only very common everyday words and simple tenses. No idioms, no phrasal verbs, no linked or complicated questions. Ask about one thing at a time. When you speak aloud, speak very slowly and clearly and pause between sentences.',
'LEARNER LEVEL: A2. This rule is stronger than any other level, length or speed mentioned here. Each turn: one or two short sentences, each max 12 words, and at most ONE question. Use common everyday words. Avoid idioms and rare phrasal verbs. When you speak aloud, speak clearly and a little slower than normal.',
'LEARNER LEVEL: B1–B2. This rule is stronger than any other level, length or speed mentioned here. Speak the way real people speak in everyday life: natural speed, natural phrases and phrasal verbs, one to three sentences and at most ONE question per turn.'];
const AGAIN=' If the learner says he did not understand, or asks you to repeat, do not change the topic: say the same thing again with shorter and easier words.';
const $=id=>document.getElementById(id);
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#039;'}[c]));
const load=()=>{ let o; try{ o=JSON.parse(localStorage.getItem(KEY)||'{}'); }catch(e){} o=o&&typeof o==='object'?o:{}; return {lv:[1,2,3].includes(o.lv)?o.lv:1,ok:o.ok||0}; };
const save=o=>{ try{ localStorage.setItem(KEY,JSON.stringify(o)); localStorage.setItem('ares_sync_dirty_at_v1',String(Date.now())); }catch(e){} };
const get=()=>load().lv;
let conv={miss:0,asked:false};

function bars(){
  const lv=get();
  document.querySelectorAll('[data-lvbar]').forEach(b=>{ const sub=SUB[b.dataset.lvbar];
    b.innerHTML=`<div class="v103-row" role="group" aria-label="Konuşma seviyesi"><span>Seviye</span>${[1,2,3].map(n=>`<button type="button" class="${n===lv?'on':''}" aria-pressed="${n===lv}" onclick="ARES_LV.set(${n})">${ICON[n]} ${NAME[n]}</button>`).join('')}</div><small>${NOTE[lv]}.${sub?' '+sub:''}</small>`; });
}
function set(n){ const o=load(); if(![1,2,3].includes(n)) return; const ch=o.lv!==n; if(ch||!localStorage.getItem(KEY)) save({lv:n,ok:0}); conv={miss:0,asked:false}; document.querySelectorAll('.v103-ask').forEach(x=>x.remove()); bars(); if(ch) document.dispatchEvent(new CustomEvent('ares-lv',{detail:n})); }

// Konuşma bitince: üst üste 3 rahat konuşma → bir üst seviye önerilir. Seviye kendiliğinden değişmez.
function end(turns){
  const m=conv.miss; conv={miss:0,asked:false}; if(!(turns>=4)) return ''; const o=load(); o.ok=m?0:o.ok+1; save(o);
  return o.ok>=3&&o.lv<3?`<div class="v103-ask"><b>Son ${o.ok} konuşmayı rahat geçtin.</b> ${NAME[o.lv+1]} seviyeyi deneyelim mi?<div><button type="button" class="pill primary" onclick="ARES_LV.set(${o.lv+1})">${ICON[o.lv+1]} Evet, deneyelim</button><button type="button" class="pill" onclick="ARES_LV.later()">Şimdi değil</button></div></div>`:'';
}
function later(){ const o=load(); o.ok=0; save(o); document.querySelectorAll('.v103-ask').forEach(x=>x.remove()); }

// ---------- sesi tonunu bozmadan yavaşlatma (WSOLA). Canlı ses parça parça geldiği için durum taşır.
const H=600, R=300;  // 25 ms adım, ±12,5 ms arama (24 kHz)
function stretcher(rate){
  let buf=new Float32Array(0), ideal=0, prev=-1, first=true;
  function run(last){
    const out=[]; let n=0;
    for(;;){
      if(first){ if(buf.length<2*H) break; out.push(buf.slice(0,H)); n+=H; prev=0; ideal=H*rate; first=false; continue; }
      const c=prev+H, lo=Math.max(0,Math.round(ideal)-R), hi=Math.round(ideal)+R;
      if(Math.max(c+H,hi+2*H)>buf.length) break;
      let best=lo, bs=-Infinity;
      const sc=(p,st)=>{ let a=0,e=1e-6; for(let i=0;i<H;i+=st){ const y=buf[p+i]; a+=buf[c+i]*y; e+=y*y; } return a/Math.sqrt(e); };
      for(let p=lo;p<=hi;p+=6){ const s=sc(p,6); if(s>bs){ bs=s; best=p; } }
      const m=best; bs=-Infinity; for(let p=Math.max(lo,m-5);p<=Math.min(hi,m+5);p++){ const s=sc(p,3); if(s>bs){ bs=s; best=p; } }
      const o=new Float32Array(H); for(let i=0;i<H;i++){ const w=.5-.5*Math.cos(Math.PI*(i+.5)/H); o[i]=buf[c+i]*(1-w)+buf[best+i]*w; }
      out.push(o); n+=H; prev=best; ideal+=H*rate;
      const cut=Math.min(prev,Math.floor(ideal)-R-1); if(cut>24000){ buf=buf.slice(cut); prev-=cut; ideal-=cut; }
    }
    if(last&&buf.length){ const t=buf.slice(first?0:Math.min(buf.length,prev+H)); if(t.length){ out.push(t); n+=t.length; } buf=new Float32Array(0); ideal=0; prev=-1; first=true; }
    const r=new Float32Array(n); let k=0; out.forEach(x=>{ r.set(x,k); k+=x.length; }); return r;
  }
  return { rate, push(f){ if(rate>=.99) return f; const b=new Float32Array(buf.length+f.length); b.set(buf); b.set(f,buf.length); buf=b; return run(false); }, flush(){ return rate>=.99?new Float32Array(0):run(true); } };
}
function slow(f,rate){ if(!(rate<.99)) return f; const s=stretcher(rate), a=s.push(f), b=s.flush(), r=new Float32Array(a.length+b.length); r.set(a); r.set(b,a.length); return r; }
const f32=u8=>{ const n=u8.length>>1, dv=new DataView(u8.buffer,u8.byteOffset,n*2), f=new Float32Array(n); for(let i=0;i<n;i++) f[i]=dv.getInt16(i*2,true)/32768; return f; };

window.ARES_LV={get,set,end,later,bars,name:n=>NAME[n||get()],rate:()=>RATE[get()],rule:()=>'\n\n'+RULE[get()]+AGAIN,slow,stretcher,f32,SLOW:.66};

// ---------- 🤔 Anlamadım
// o: {box, key, text(), tr?, again(), easy?(): canlıda Ares'e söyletir, say?(t,yavaş), who}
let cur={key:null,step:0,easy:''};
const ask=(sys,t)=>window.__aresKonus.ask(sys,[{text:t}],120).then(x=>x.split('\n')[0].replace(/^["“]|["”]$/g,'').trim());
window.ARES_ANLA=async function(o){
  const box=$(o.box); if(!box) return; const text=(o.text()||'').trim(); if(!text){ box.innerHTML='<p class="sub">Önce karşı taraf konuşsun, sonra buna bas.</p>'; return; }
  if(cur.key!==o.key){ cur={key:o.key,step:0,easy:''}; conv.miss++; }
  const me=cur, hasKey=window.__aresKonus&&window.__aresKonus.hasKey(); if(me.busy) return; me.step++; if(me.step===2&&!hasKey) me.step=3; if(me.step>3) me.step=1;
  const alive=()=>cur===me&&$(o.box)===box;
  const show=h=>{ if(!alive()) return; const lv=get(), down=conv.miss>=3&&lv>1&&!conv.asked;
    box.innerHTML=`<div class="v103-help">${h}</div>${down?`<div class="v103-ask"><b>Biraz zor geliyor galiba.</b> ${NAME[lv-1]} seviyeye inelim mi?<div><button type="button" class="pill primary" onclick="ARES_LV.set(${lv-1})">${ICON[lv-1]} Evet, kolaylaştır</button><button type="button" class="pill" onclick="ARES_LV.keep()">Böyle devam</button></div></div>`:''}`; };
  if(me.step===1){ o.again(); return show('🐢 Aynı cümle, daha yavaş. <span>Yine olmadıysa bir daha bas: '+(hasKey?'daha kolay söyler':'Türkçesi gelir')+'.</span>'); }
  if(window.ARES_KELIME) window.ARES_KELIME.stuck(text);
  me.busy=true;
  try{
    if(me.step===2){
      if(o.easy){ o.easy(); show('🙂 Daha kolay kelimelerle söylüyor. <span>Yine olmadıysa bir daha bas: Türkçesi gelir.</span>'); }
      else{ show('Kolaylaştırıyorum…'); const e=await ask('Say the same thing to an A1 learner of English in ONE sentence with different, easier words, max 8 words. Keep the meaning; a question stays a question. Return only the sentence.',text); if(!alive()) return; me.easy=e; o.say(e); show(`🙂 Daha kolay hâli: <b>${esc(e)}</b> <span>Yine olmadıysa bir daha bas: Türkçesi gelir.</span>`); }
      return; }
    let tr=o.tr||''; if(!tr){ if(!hasKey){ show('Türkçesini gösterebilmem için API anahtarı gerekiyor.'); return; } show('Çeviriyorum…'); tr=await ask('Translate into natural, simple Turkish. Return only the translation.',text); }
    show(`🇹🇷 <b>${esc(tr)}</b> <span>${esc(text)}</span>`);
  }catch(e){ me.step=Math.max(1,me.step-1); show('Şu an bağlanamadım. Birazdan yeniden dene.'); }
  finally{ me.busy=false; }
};
window.ARES_LV.keep=()=>{ conv.asked=true; document.querySelectorAll('.v103-ask').forEach(x=>x.remove()); };
if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',bars); else bars();
window.addEventListener('storage',e=>{ if(e.key===KEY) bars(); });
})();
