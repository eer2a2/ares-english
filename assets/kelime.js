/* Ares English — Kelime Hafızası (v104): duy → bağla → biraz sonra hatırla → cümlede söyle, sonra 1-3-7-14-30 gün arayla tekrar.
   Kelimeler: assets/kelimeler.js; kendi eklediklerin ve konuşurken takıldıkların için kartı Gemini hazırlar.
   ares_hafiza_v1: {w:{kelime:{b:kutu, due, last, n, own:kendi çağrışımı, card:hazırlanan kart, known:1}}, d:gün, nw:o gün öğrenilen yeni} */
(function(){
const KEY='ares_hafiza_v1', STUCK='ares_takildi_v1', GAP=[1,3,7,14,30,60], NEW=6, MAXREV=20;
const ALIKE={busy:['easy','bizi','bizzy','bizy','bisi','dizzy','beezy','bz','busy busy'],almost:['olmost','most','all most'],enough:['inaf','enuf','nough','a nuf'],weigh:['way','whey','wait'],queue:['q','cue','que','cute'],bill:['bil','bills'],pain:['pane'],miss:['ms','mis'],cough:['coff','kof','cop'],knock:['nock'],brave:['braver'],fall:['fault','full'],borrow:['barrow'],guess:['gas'],rent:['rents'],lend:['land'],shy:['shai'],dry:['try'],loud:['allowed'],push:['bush'],pull:['pool'],throw:['through','thrown'],earn:['urn'],tidy:['tidey'],spicy:['spice'],lock:['look','log'],sour:['sower','sauer'],wet:['what','vet']};
const K=()=>window.__aresKonus, $=id=>document.getElementById(id);
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#039;'}[c])), att=s=>esc(JSON.stringify(String(s)));
const day=n=>{ const d=new Date(); d.setDate(d.getDate()+(n||0)); return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'); };
const load=()=>{ let o; try{ o=JSON.parse(localStorage.getItem(KEY)||'{}'); }catch(e){} o=o&&typeof o==='object'?o:{}; o.w=o.w||{}; if(o.d!==day()){ o.d=day(); o.nw=0; } o.nw=o.nw||0; return o; };
const save=o=>{ try{ localStorage.setItem(KEY,JSON.stringify(o)); localStorage.setItem('ares_sync_dirty_at_v1',String(Date.now())); }catch(e){} };
const stuck=()=>{ try{ const a=JSON.parse(localStorage.getItem(STUCK)||'[]'); return Array.isArray(a)?a:[]; }catch(e){ return []; } };
const setStuck=a=>{ try{ localStorage.setItem(STUCK,JSON.stringify(a.slice(0,20))); }catch(e){} };
const base=en=>window.ARES_KELIMELER.find(c=>c.en===en);
const card=en=>{ const r=load().w[en]||{}; const c=r.card||base(en); return c?Object.assign({},c,{own:r.own||''}):null; };
const learned=o=>Object.keys(o.w).filter(k=>o.w[k].due&&!o.w[k].known);
const dueList=o=>learned(o).filter(k=>o.w[k].due<=day()&&card(k)).sort((a,b)=>o.w[a].due===o.w[b].due?o.w[a].b-o.w[b].b:o.w[a].due<o.w[b].due?-1:1);
// Tekrar birikince yeni kelime azalır: önce eskiler yerleşsin
const quota=(o,due)=>Math.max(0,(due>14?0:due>8?3:NEW)-o.nw);
const pj=t=>JSON.parse(t.slice(t.search(/[\[{]/),Math.max(t.lastIndexOf('}'),t.lastIndexOf(']'))+1));

// Sıradaki yeni kelimeler: önce konuşurken takıldıkların, sonra senin eklediklerin, sonra hazır liste
const inText=(en,txt)=>{ const w=K().norm(en); return ['','s','ed','ing'].some(e=>txt.includes(' '+w+e+' ')); };
function fresh(o,n){
  const open=en=>!o.w[en]||(!o.w[en].due&&!o.w[en].known), txt=' '+stuck().map(x=>K().norm(x)).join(' ')+' ';
  const own=Object.keys(o.w).filter(k=>o.w[k].card&&open(k)), list=window.ARES_KELIMELER.map(c=>c.en).filter(open), hot=list.filter(en=>inText(en,txt));
  return [...new Set(own.concat(hot,list))].slice(0,n);
}
const RULES='"en": the word in lower case (base form). "tr": its most common meaning in Turkish, max 4 words. "say": approximate pronunciation in Turkish spelling, syllables with hyphens, stressed syllable in CAPITALS (bargain → BAR-gın, neighbour → NEY-bır, busy → Bİ-zi; follow Turkish letters: capital of i is İ, capital of ı is I). "em": one emoji that shows the scene. "key": a common Turkish word whose SOUND is really very close to the English pronunciation (bargain → dargın, laugh → laf, pillow → pilav); if there is no truly close one, use an empty string, never force it. "sc": one short, vivid, slightly funny scene in natural Turkish (max 16 words, speak to the learner as "sen") that makes the MEANING clear and, if key is not empty, contains that Turkish word. "ex": a simple everyday English sentence with the word, max 8 words. "extr": its natural Turkish translation. Nothing sexual, violent or political.';
const okCard=c=>c&&['en','tr','say','sc','ex','extr'].every(k=>typeof c[k]==='string'&&c[k].trim())&&K().norm(c.ex).includes(K().norm(c.en).slice(0,Math.max(3,c.en.length-2)));
const clean=c=>({en:c.en.trim().toLowerCase(),tr:c.tr.trim(),say:c.say.trim(),em:String(c.em||'💭').slice(0,8),key:String(c.key||'').trim(),sc:c.sc.trim(),ex:c.ex.trim(),extr:c.extr.trim()});
async function make(ask){ const j=pj(await K().ask('You make memory cards of English words for a Turkish adult (A2). Return only a JSON array of cards: [{"en","tr","say","em","key","sc","ex","extr"}]. '+RULES,[{text:ask}],1600,30000,true)); return (Array.isArray(j)?j:[j]).filter(okCard).map(clean); }
// Takıldığın cümlelerden öğrenmeye değer kelimeleri seç (arka planda, bir sonraki derse yetişir)
let mining=false;
async function mine(){
  const s=stuck(); if(mining||s.length<2||!K().hasKey()) return; mining=true;
  try{ const o=load(), c=await make('He did not understand these sentences in a conversation:\n'+s.slice(0,8).map(x=>'- '+x).join('\n')+'\nChoose up to 3 useful words from them that an A2 learner probably does not know (no names, no very easy words) and make a card for each. Skip these: '+Object.keys(o.w).slice(-60).join(', '));
    const p=load(), txt=' '+s.map(x=>K().norm(x)).join(' ')+' '; window.ARES_KELIMELER.forEach(x=>{ if(!p.w[x.en]&&inText(x.en,txt)) p.w[x.en]={card:x}; }); c.forEach(x=>{ if(!p.w[x.en]&&!base(x.en)) p.w[x.en]={card:x}; }); save(p); setStuck([]); }catch(e){} finally{ mining=false; }
}

// ---------- ekran
let D=null, tick=null;
// Tek kelime olağan hızında, cümle seviyene göre okunur; yavaş düğmesi ikisini de ağırlaştırır
window.v104Play=(t,slow)=>K().word(t,slow?.68:t.includes(' ')?Math.max(.88,window.ARES_LV.rate()):1,'v104St');
const pre=()=>{ if(D) D.q.slice(D.i+1,D.i+4).forEach(x=>{ const c=card(x.en); if(c) K().wordPre(x.t==='use'?c.ex:c.en); }); };
const body=h=>{ clearInterval(tick); $('v104Body').innerHTML=h; };
const top=()=>{ const s=$('kelime'); if(s.getBoundingClientRect().top<-20) s.scrollIntoView({block:'start'}); };
function home(){
  K().stop(); D=null; const o=load(), due=dueList(o), left=quota(o,due.length), nw=fresh(o,left), all=learned(o), firm=all.filter(k=>o.w[k].b>=4).length;
  const rev=Math.min(due.length,MAXREV), todo=rev+nw.length;
  body(`<div class="card"><div class="tiny">BUGÜN</div>${todo?`<div class="v104-today">${rev?`<div><b>${rev}</b> tekrar</div>`:''}${nw.length?`<div><b>${nw.length}</b> yeni kelime</div>`:''}</div>
      <p class="sub">${left||!rev||o.nw?'Duy → aklında bağla → biraz sonra hatırla → cümlede söyle.':'Bugün tekrar çok, o yüzden yeni kelime yok. Önce eskiler yerleşsin.'}</p><div class="v102-act"><button class="pill primary v102-main" type="button" id="v104Go" onclick="v104Start()">Başla · ${Math.max(3,Math.round(rev*.4+nw.length*1.5))} dakika</button></div>`
      :`<div class="v102-word">Bugünlük tamam ✓</div><p class="sub">Kelimeler sen uyurken yerleşir. Yarın devam edersin.</p>${fresh(o,1).length?`<div class="v102-act"><button class="pill" type="button" onclick="v104Start(3)">Yine de 3 kelime daha</button></div>`:''}`}</div>
    <div class="card"><b>Kendi kelimeni ekle</b><p class="sub">Dizide, işte ya da konuşurken karşına çıkan bir kelime.</p><div class="v104-add"><input id="v104New" type="text" autocapitalize="off" autocomplete="off" maxlength="40" placeholder="örn: appointment" aria-label="İngilizce kelime"><button class="pill primary" type="button" onclick="v104Add()">Ekle</button></div><div id="v104AddRes" aria-live="polite"></div></div>
    ${all.length?`<div class="card"><div class="v102-count"><b>${all.length}</b> kelime öğreniyorsun · <b>${firm}</b> tanesi yerleşti</div><div class="v104-list">${all.sort((a,b)=>o.w[b].b-o.w[a].b).map(k=>`<button type="button" onclick="v104Show(${att(k)})"><b>${esc(k)}</b><span aria-label="${Math.min(5,o.w[k].b)} / 5">${'●'.repeat(Math.min(5,o.w[k].b))}${'○'.repeat(Math.max(0,5-o.w[k].b))}</span></button>`).join('')}</div><div id="v104Peek" aria-live="polite"></div></div>`:''}`);
  nw.slice(0,2).forEach(en=>K().wordPre(card(en).en)); mine();
}
window.v104Home=()=>{ home(); top(); };
window.v104Open=()=>{ if(!D) home(); };
window.v104Show=en=>{ const c=card(en), o=load().w[en]; $('v104Peek').innerHTML=`<div class="v102-note">${head(c)}${assoc(c)}<p class="sub">Sıradaki tekrar: ${o.due<=day()?'bugün':o.due.split('-').reverse().join('.')}</p></div>`; window.v104Play(c.en); $('v104Peek').scrollIntoView({block:'nearest',behavior:'smooth'}); };
window.v104Add=async function(){
  const el=$('v104New'), r=$('v104AddRes'), w=(el.value||'').trim().toLowerCase().replace(/[^a-z' -]/g,'').replace(/\s+/g,' ').trim(); if(!w){ r.innerHTML='<p class="sub">İngilizce bir kelime yaz.</p>'; return; }
  const o=load(); if(o.w[w]&&(o.w[w].due||o.w[w].card)){ r.innerHTML=`<p class="sub"><b>${esc(w)}</b> zaten listende.</p>`; return; }
  if(base(w)){ o.w[w]={card:base(w)}; save(o); home(); $('v104AddRes').innerHTML=`<p class="v102-ok">✓ ${esc(w)} sıradaki derse eklendi.</p>`; return; }
  if(!K().hasKey()){ r.innerHTML='<p class="sub">Kartını hazırlayabilmem için API anahtarı gerekiyor.</p>'; return; }
  r.innerHTML='<p class="sub">Kartını hazırlıyorum…</p>';
  try{ const c=(await make('Make one card for: "'+w+'". If it is misspelled, correct it. If it is not an English word, return [].'))[0]; if($('v104AddRes')!==r) return;
    if(!c){ r.innerHTML='<p class="sub">Bu kelimeyi tanıyamadım. Yazılışını kontrol eder misin?</p>'; return; }
    const p=load(); if(!p.w[c.en]) p.w[c.en]={card:c}; save(p); home(); $('v104AddRes').innerHTML=`<p class="v102-ok">✓ ${esc(c.en)} (${esc(c.tr)}) sıradaki derse eklendi.</p>`; }
  catch(e){ if($('v104AddRes')===r) r.innerHTML='<p class="sub">Şu an bağlanamadım. Biraz sonra yeniden dene.</p>'; }
};

const head=c=>`<div class="v104-head"><span class="v104-em" aria-hidden="true">${esc(c.em)}</span><div><div class="v102-word">${esc(c.en)}</div><div class="v104-say">🔊 ${esc(c.say)}</div></div></div><div class="v102-mean">${esc(c.tr)}</div>`;
const mark=(t,k)=>{ const s=esc(t); if(!k) return s; const i=s.toLocaleLowerCase('tr').indexOf(esc(k).toLocaleLowerCase('tr')); return i<0?s:s.slice(0,i)+'<b class="v104-k">'+s.slice(i,i+esc(k).length)+'</b>'+s.slice(i+esc(k).length); };
const assoc=c=>c.own?`<div class="v104-as"><div class="tiny">✍️ SENİN ÇAĞRIŞIMIN</div>${esc(c.own)}</div>`:`<div class="v104-as"><div class="tiny">${c.key?'💡 SESİ ŞUNU ANDIRIYOR: '+esc(c.key):'🎬 GÖZÜNDE CANLANDIR'}</div>${mark(c.sc,c.key)}</div>`;

// ---------- ders sırası: yeni kelime iki kelime sonra sorulur, en sonda cümlede söylenir
window.v104Start=function(extra){
  const o=load(), due=extra?[]:dueList(o).slice(0,MAXREV), nw=fresh(o,extra||quota(o,dueList(o).length)); if(!due.length&&!nw.length) return home();
  const q=due.map(en=>({t:'rec',en,rev:true}));
  nw.forEach((en,i)=>{ q.push({t:'learn',en}); if(i>0) q.push({t:'rec',en:nw[i-1]}); }); if(nw.length){ q.push({t:'rec',en:nw[nw.length-1]}); nw.forEach(en=>q.push({t:'use',en})); }
  D={q,i:0,total:q.length,ok:[],hard:[],nw:[]}; K().stop(); draw(); top();
};
const T=()=>D&&D.q[D.i];
const bar=()=>`<div class="v102-bar"><button type="button" class="v102-x" onclick="v104Home()" aria-label="Dersi kapat">✕</button><div class="v104-prog" role="progressbar" aria-valuemin="0" aria-valuemax="${D.q.length}" aria-valuenow="${D.i}"><i style="width:${Math.round(D.i/D.q.length*100)}%"></i></div></div>`;
window.v104Next=function(){ if(!D) return; K().stop(); D.i++; if(D.i>=D.q.length) return finish(); draw(); top(); };
function draw(){
  // Tabletin ses tanıması tek kelimeyi kaçırıyor: anahtar varsa kelime kaydedilip Gemini'ye yazdırılır
  K().wordEar();
  const t=T(), c=card(t.en); if(!c) return window.v104Next(); t.h=0; t.done=false; t.miss=0;
  if(t.t==='learn'){
    body(bar()+`<div class="card"><div class="tiny">YENİ KELİME</div>${head(c)}<div class="v102-act"><button class="pill" type="button" onclick="v104Play(${att(c.en)})">🔊 Dinle</button><button class="pill" type="button" onclick="v104Play(${att(c.en)},1)">🐢 Yavaş</button></div>
      <p class="sub">Önce dinle, sonra bir kez sesli söyle.</p><input id="v104Say" class="v104-hid" tabindex="-1" aria-hidden="true" readonly><div class="speech-status" id="v104St"></div>
      <div class="v102-act" id="v104Act"><button class="pill primary v102-main" type="button" id="v104Mic" onclick="v74Mic('v104Say','v104Mic','v104St')">🎤 Söyle</button><button class="pill" type="button" onclick="v104Link()">Söyledim →</button></div><div id="v104Res" aria-live="polite"></div>
      <div class="v102-act"><button class="v104-skip" type="button" onclick="v104Known()">Bunu zaten biliyorum</button></div></div>`);
    window.v104Play(c.en); pre(); return; }
  const use=t.t==='use'||(t.rev&&(load().w[t.en]||{}).b>=2); t.use=use;
  body(bar()+`<div class="card"><div class="tiny">${t.rev?'TEKRAR':use?'CÜMLEDE SÖYLE':'HATIRLIYOR MUSUN?'}</div>${use?`<div class="v102-start">${esc(c.extr)}</div><p class="v104-gap">${gap(c)}</p>`:`<div class="v102-start">${esc(c.tr)}</div><p class="sub">İngilizcesini söyle.</p>`}<div id="v104Hint" aria-live="polite"></div>
    <textarea class="answerbox v102-say" id="v104Ans" rows="1" autocapitalize="off" placeholder="${use?'Cümlenin tamamını söyle…':'Söyle ya da yaz…'}"></textarea><div class="speech-status" id="v104St"></div>
    <div class="v102-act" id="v104Act"><button class="pill primary v102-main" type="button" id="v104Mic" onclick="v74Mic('v104Ans','v104Mic','v104St')">🎤 Söyle</button><button class="pill" type="button" onclick="v104Check()">✔ Kontrol et</button><button class="pill" type="button" id="v104HintBtn" onclick="v104Hint(1)">💡 İpucu</button></div><div id="v104Res" aria-live="polite"></div></div>`);
  K().wordPre(use?c.ex:c.en); pre();
}
// Örnek cümlede kelimenin yeri boş gösterilir (çekimli hâli dahil)
function hit(c){ const w=c.en.split(' '), ws=c.ex.split(' '), n=x=>K().norm(x).replace(/ /g,''); for(let i=0;i<=ws.length-w.length;i++){ if(w.every((x,k)=>{ const a=n(ws[i+k]), b=n(x); return a===b||(a.startsWith(b.slice(0,Math.max(3,b.length-1)))&&a.length<=b.length+4)||(b==='run'&&a==='ran'); })) return [i,i+w.length]; } return null; }
function gap(c){ const h=hit(c); if(!h) return esc(c.ex); return c.ex.split(' ').map((x,i)=>i>=h[0]&&i<h[1]?`<i>${'_'.repeat(5)}</i>${(x.match(/[.,!?]+$/)||[''])[0]}`:esc(x)).join(' '); }
window.v104Hint=function(btn){ const t=T(), c=card(t.en); if(!t||t.done) return; t.h++; if(btn===1) t.own=(t.own||0)+1;
  $('v104Hint').innerHTML=t.h===1?assoc(c):assoc(c)+`<div class="v102-note">${t.h===2?'Şöyle başlıyor: <b>'+esc(c.en.slice(0,2))+'…</b>':`<b>${esc(t.use?c.ex:c.en)}</b> · ${esc(c.say)}`}</div>`;
  if(t.h===2&&t.use) $('v104Hint').innerHTML=assoc(c)+`<div class="v102-note">Kelime: <b>${esc(c.en)}</b></div>`;
  if(t.h>=3){ $('v104HintBtn').disabled=true; window.v104Play(t.use?c.ex:c.en); } };

const near=(a,b)=>{ if(a===b) return true; if(a.length<5||Math.abs(a.length-b.length)>1) return false; let i=0,j=0,d=0; while(i<a.length&&j<b.length){ if(a[i]===b[j]){ i++; j++; } else{ if(++d>1) return false; if(a.length>b.length) i++; else if(b.length>a.length) j++; else{ i++; j++; } } } return d+(a.length-i)+(b.length-j)<=1; };
function right(en,said){ const n=K().norm(said), w=K().norm(en); if(!n) return false; if((' '+n+' ').includes(' '+w+' ')) return true; if(base(n)) return false; return n.split(' ').length<=w.split(' ').length&&(near(w,n)||(ALIKE[en]||[]).includes(n)); }
window.v104Said=function(){ const t=T(); if(!t||t.t!=='learn') return; const c=card(t.en), s=($('v104Say').value||'').trim(), r=$('v104Res'); if(!s||t.linked) return;
  if(right(c.en,s)){ r.innerHTML='<p class="v102-ok">✓ Güzel söyledin.</p>'; return window.v104Link(true); }
  t.miss++; if(t.miss===1&&K().secondEar('v104Say',x=>right(c.en,x)?200:0,()=>{ if(T()===t) window.v104Said(); },r)) return;
  r.innerHTML=`<p class="sub">“${esc(s)}” gibi duydum. ${t.miss>1?'Tek kelimeyi bazen ben yanlış duyuyorum. Söyledim diyerek geçebilirsin.':'Bir daha dinleyip söyle.'}</p>`; window.v104Play(c.en); };
// Kelime söylendikten sonra çağrışım açılır, 5 saniye göz önüne getirilir
window.v104Link=function(okd){ const t=T(); if(!t||t.t!=='learn'||t.linked) return; t.linked=true; K().micStop(); const c=card(t.en), ai=K().hasKey();
  $('v104Act').hidden=true; const sk=document.querySelector('.v104-skip'); if(sk) sk.parentNode.remove();
  $('v104Res').innerHTML=(okd?'<p class="v102-ok">✓ Güzel söyledin.</p>':'')+`<div id="v104As">${assoc(c)}</div><p class="sub" id="v104Eye">Bu sahneyi gözünün önüne getir…</p><div class="v104-eye"><i></i></div>
    <div class="v102-act"><button class="pill primary v102-main" type="button" id="v104NextBtn" onclick="v104Next()">Aklımda →</button></div><div class="v102-act">${ai?'<button class="v104-skip" type="button" id="v104Other" onclick="v104Other()">🔄 Başka öner</button>':''}<button class="v104-skip" type="button" onclick="v104Own()">✍️ Kendim yazayım</button></div><div id="v104OwnBox"></div>`;
  $('v104Res').scrollIntoView({block:'nearest',behavior:'smooth'}); };
window.v104Other=async function(){ const t=T(), b=$('v104Other'), c=card(t.en); if(!b||b.disabled) return; b.disabled=true; b.textContent='Düşünüyorum…'; t.old=(t.old||[]).concat(c.own||c.sc);
  try{ const n=(await make(`Make one new card for "${c.en}" (${c.tr}) with a different scene and, if possible, a different sound word. Do not use these ideas: ${t.old.join(' / ')}`))[0]; if(T()!==t||!$('v104As')) return; if(!n) throw 0;
    const o=load(), r=o.w[t.en]=o.w[t.en]||{}; r.card=Object.assign({},c,{key:n.key,sc:n.sc,em:n.em}); delete r.card.own; delete r.own; save(o); $('v104As').innerHTML=assoc(card(t.en)); document.querySelector('.v104-em').textContent=n.em; b.textContent='🔄 Başka öner'; }
  catch(e){ if($('v104Other')===b) b.textContent='Bulamadım, yeniden dene'; } b.disabled=false; };
window.v104Own=function(){ $('v104OwnBox').innerHTML='<textarea class="answerbox" id="v104OwnT" rows="2" maxlength="200" placeholder="Bu kelime sana neyi hatırlatıyor?"></textarea><div class="v102-act"><button class="pill primary" type="button" onclick="v104OwnSave()">Kaydet</button></div>'; $('v104OwnT').focus(); };
window.v104OwnSave=function(){ const t=T(), v=($('v104OwnT').value||'').trim(); if(!v) return; const o=load(); (o.w[t.en]=o.w[t.en]||{}).own=v; save(o); $('v104As').innerHTML=assoc(card(t.en)); $('v104OwnBox').innerHTML='<p class="v102-ok">✓ Bundan sonra ipucun bu olacak.</p>'; };
window.v104Known=function(){ const t=T(), o=load(), en=t.en; o.w[en]=Object.assign(o.w[en]||{},{known:1}); save(o); D.q=D.q.filter((x,i)=>i<=D.i||x.en!==en);
  const have=D.q.map(x=>x.en), add=fresh(load(),20).find(x=>!have.includes(x)); if(add){ D.q.splice(D.i+1,0,{t:'learn',en:add}); const at=Math.min(D.q.length,D.i+3); D.q.splice(at,0,{t:'rec',en:add}); D.q.push({t:'use',en:add}); } window.v104Next(); };

window.v104Check=function(trust){
  const t=T(); if(!t||t.done||t.t==='learn') return; K().micStop(); const c=card(t.en), el=$('v104Ans'), r=$('v104Res'), said=(el.value||'').trim(); if(!said&&!trust){ r.innerHTML='<p class="sub">Önce söyle ya da yaz.</p>'; return; }
  const goal=t.use?c.ex:c.en, w=t.use?hit(c):null, form=w?c.ex.split(' ').slice(w[0],w[1]).join(' '):c.en;
  const good=x=>t.use?(right(form,x)||right(c.en,x)||(ALIKE[c.en]||[]).some(a=>(' '+K().norm(x)+' ').includes(' '+a+' ')))&&K().overlap(c.ex,x)>=60:right(c.en,x);
  if(trust||good(said)){ if(trust) t.h=t.own||0; t.done=true;  // "doğru söyledim": yalnızca kendi açtığın ipucu sayılır
    $('v104Act').hidden=true; $('v104Hint').innerHTML=''; $('v104St').textContent=''; grade(t);
    r.innerHTML=`<p class="v102-ok">✓ ${t.h>=3?'Doğru. Biraz sonra bir daha soracağım.':t.h?'Hatırladın.':'Harika, yardımsız!'}</p><div class="v102-note"><b>${esc(goal)}</b> <button class="pill" type="button" onclick="v104Play(${att(goal)})">🔊</button>${t.use?'':`<br><span class="sub">${esc(c.say)}</span>`}</div><div class="v102-act"><button class="pill primary v102-main" type="button" id="v104NextBtn" onclick="v104Next()">Devam →</button></div>`; r.scrollIntoView({block:'nearest',behavior:'smooth'}); return; }
  if(K().secondEar('v104Ans',x=>good(x)?200:0,()=>{ if(T()===t&&$('v104Ans')===el) window.v104Check(); },r)) return;
  t.miss++;
  if(t.miss>=2&&t.h<3){ t.h=2; window.v104Hint(); } else if(!t.h) window.v104Hint();
  r.innerHTML=`<p class="sub">“${esc(said)}” gibi duydum. ${t.miss>1?'Cevap yukarıda. Dinle, bir kez söyle.':'Sahneyi düşün, bir daha dene.'}</p><div class="v102-act"><button class="pill" type="button" onclick="v104Check(true)">✓ Doğru söyledim</button>${t.miss>1?'<button class="pill" type="button" onclick="v104Pass()">Sonra yine sor →</button>':''}</div>`;
};
// Cevabı görmeden bilinirse kutu ilerler; bilinmezse aynı derste bir daha sorulur
function grade(t){ if(t.h>=3){ again(t); return; } if(t.rev||t.t==='rec'){ if(!D.hard.includes(t.en)&&!D.ok.includes(t.en)) D.ok.push(t.en); } if(t.rev) put(t.en,true,t.h); else commit([t.en]); }
// Yeni kelime hatırlanınca kaydedilir; ders yarım kalsa da kaybolmaz
function commit(a){ const o=load(); a.forEach(en=>{ const r=o.w[en]=o.w[en]||{}; if(!r.due&&!r.known){ r.b=0; r.n=0; r.due=day(1); r.last=day(); o.nw++; } }); save(o); }
function again(t){ D.ok=D.ok.filter(x=>x!==t.en); if(!D.hard.includes(t.en)) D.hard.push(t.en); if(t.rev&&!t.re) put(t.en,false); if((t.re||0)<2) D.q.splice(Math.min(D.q.length,D.i+3),0,{t:'rec',en:t.en,re:(t.re||0)+1}); }
window.v104Pass=function(){ const t=T(); if(!t||t.done) return; t.done=true; again(t); window.v104Next(); };
function put(en,ok,hint){ const o=load(), r=o.w[en]=o.w[en]||{b:0}; if(r.last===day()&&r.n) return; r.b=ok?(hint?r.b||0:Math.min(GAP.length-1,(r.b||0)+1)):Math.max(0,(r.b||0)-2); r.due=day(ok?GAP[r.b]:1); r.last=day(); r.n=(r.n||0)+1; save(o); }
function finish(){
  const o=load(), nw=[...new Set(D.q.filter(x=>x.t==='use').map(x=>x.en))].filter(en=>!(o.w[en]||{}).known); commit(nw);
  const hard=D.hard.filter(en=>card(en)), all=learned(load()).length, revd=[...new Set(D.q.filter(x=>x.rev).map(x=>x.en))].length; D=null; K().stop();
  body(`<div class="card"><div class="tiny">DERS BİTTİ</div><div class="v102-word">🎉 Eline sağlık</div><div class="v104-today">${nw.length?`<div><b>${nw.length}</b> yeni kelime</div>`:''}${revd?`<div><b>${revd}</b> tekrar</div>`:''}</div>
    ${hard.length?`<p class="sub">Zorlananlar yarın yine gelecek:</p>${hard.map(en=>{ const c=card(en); return `<div class="v102-note"><b>${esc(en)}</b> · ${esc(c.tr)}<br><span class="sub">${mark(c.own||c.sc,c.own?'':c.key)}</span></div>`; }).join('')}`:'<p>Hepsini hatırladın. Yeni kelimeler <b>yarın</b> tekrar sorulacak.</p>'}
    <p class="sub">Ares, konuşurken bu kelimelerden bazılarını sana kullanacak.</p><div class="v102-act"><button class="pill primary v102-main" type="button" onclick="v104Home()">Tamam</button></div></div>`); top();
}
// Konuşmalara köprü: son öğrenilen kelimeleri Ares doğal yerinde kullanır; anlamadığın cümle kelime seçimine gider
window.ARES_KELIME={
  ai(){ const o=load(), w=learned(o).filter(k=>o.w[k].b<4).sort((a,b)=>o.w[a].last<o.w[b].last?1:-1).slice(0,6); return w.length?'\nHe is learning these words now: '+w.join(', ')+'. Use one or two of them naturally only where they fit; never list or test them.':''; },
  stuck(t){ t=String(t||'').trim(); if(t.split(' ').length<3) return; const a=stuck().filter(x=>x!==t); a.unshift(t.slice(0,200)); setStuck(a); },
  // Kaydı yazıya döken modele ne beklendiği söylenir
  ear(){ const t=T(); if(!t) return ''; const c=card(t.en), x=t.use?c.ex:t.en; return ' The speaker is a Turkish beginner in a vocabulary exercise. The expected '+(t.use?'sentence':'word')+' is "'+x+'" (he may say it like Turkish "'+c.say.toLocaleLowerCase('tr')+'"). The recording is short and the first or last sound may be cut off or weak. '+(t.use?'Write what he says; when a word is unclear, prefer the word from the expected sentence. Do not add words that he clearly did not say.':'If the sounds are compatible with the expected word, also with a strong accent or a missing first consonant, write exactly "'+x+'". Only if it is clearly a completely different word, write that word instead.'); },
  load,day,card,hit,gap,right,okCard,cur:()=>D,T
};
})();
