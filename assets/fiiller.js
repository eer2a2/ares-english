/* Ares English — Düzensiz fiiller (v90): grup grup, Gör → Söyle → Yaz, aralıklı tekrar (1, 3, 7, 21 gün)
   GR: [grup adı, ipucu, "fiil|Türkçe cümle|İngilizce cümle" satırları]. İlk 4 grup en sık 20 fiil, sonrakiler ses ailesi.
   V2, V3, okunuş ve anlam DATA.irregular'dan gelir; orada olmayanlar EK içinde. Durum: ares_fiil_v1 (eşitlenir). */
(function(){
  const KEY='ares_fiil_v1', GAP=[1,3,7,21];
  const EK={buy:['bought','bought','bay - boot - boot','satın almak'],understand:['understood','understood','andıstend - andıstud - andıstud','anlamak'],stand:['stood','stood','stend - stud - stud','ayakta durmak'],cost:['cost','cost','kost - kost - kost','(fiyatı) tutmak']};
  const ALT={learnt:['learned'],smelt:['smelled'],shone:['shined'],bet:['betted'],lit:['lighted'],hung:['hanged']};
  const GR=[
  ['En sık · 1','Günlük konuşmada en çok bunlar geçer.',`go|Dün pazara gittim.|I went to the market yesterday.
have|Güzel vakit geçirdik.|We had a good time.
get|Eve geç vardım.|I got home late.
say|Evet dedi. (kadın)|She said yes.
do|Ödevimi yaptım.|I did my homework.`],
  ['En sık · 2','make, take, tell: kalıplarda da çok geçer.',`come|Erken geldiler.|They came early.
see|Eski bir arkadaşımı gördüm.|I saw an old friend.
make|Bir hata yaptım.|I made a mistake.
take|Trene bindik.|We took the train.
tell|Bana her şeyi anlattı. (erkek)|He told me everything.`],
  ['En sık · 3','thought ve bought aynı sesle biter: -oot.',`know|Cevabı biliyordum.|I knew the answer.
think|Evde olduğunu sandım. (sen)|I thought you were at home.
buy|Yeni bir çanta aldım.|I bought a new bag.
eat|Balık yedik.|We ate fish.
drink|Üç bardak çay içtim.|I drank three glasses of tea.`],
  ['En sık · 4','left ve felt: uzun i kısalıp e olur.',`leave|Saat dokuzda çıktık.|We left at nine.
find|Anahtarımı buldum.|I found my key.
meet|Onunla Malta’da tanıştım. (kadın)|I met her in Malta.
give|Bana bir kitap verdi. (erkek)|He gave me a book.
feel|Çok yorgun hissettim.|I felt very tired.`],
  ['“-oot” ailesi','-ought ve -aught aynı okunur. f sesi yok!',`bring|Bir hediye getirdi. (kadın)|She brought a present.
catch|Son otobüsü yakaladık.|We caught the last bus.
teach|Annem bana yemek yapmayı öğretti.|My mother taught me to cook.
fight|Kediler bütün gece kavga etti.|The cats fought all night.`],
  ['i → a → u ailesi','sing, sang, sung: seng, sang diye duyulur.',`begin|Film sekizde başladı.|The film began at eight.
sing|Birlikte şarkı söyledik.|We sang together.
swim|Denizde yüzdüm.|I swam in the sea.
ring|Telefon iki kez çaldı.|The phone rang twice.
run|Otobüse koştum.|I ran to the bus.`],
  ['“-ouk” ailesi','spoke, broke, woke: ou sesi. V3 -en alır.',`speak|Müdürle konuştum.|I spoke to the manager.
break|Bir bardak kırdım.|I broke a glass.
wake up|Altıda uyandım.|I woke up at six.
choose|Mavi olanı seçtik.|We chose the blue one.
steal|Biri bisikletimi çaldı.|Someone stole my bike.
freeze|Göl dondu.|The lake froze.`],
  ['d → t ailesi','send, sent, sent: son harf t olur.',`send|Sana bir mesaj gönderdim.|I sent you a message.
spend|Çok para harcadık.|We spent a lot of money.
lend|Bana arabasını ödünç verdi. (kadın)|She lent me her car.
build|Bu evi dedem yaptı.|My grandfather built this house.
learn|Yeni bir kelime öğrendim.|I learnt a new word.
smell|Yemek harika kokuyordu.|The food smelt great.`],
  ['Uzun i → kısa e','keep, kept / sleep, slept.',`keep|Fişi sakladım.|I kept the receipt.
sleep|İyi uyudum.|I slept well.
read|O kitabı geçen yıl okudum.|I read that book last year.
feed|Kediyi besledim.|I fed the cat.
lead|Bizi kapıya götürdü. (erkek, lead)|He led us to the door.`],
  ['Hiç değişmeyenler · 1','Üç hâli de aynı, en kolay grup.',`put|Çantayı masaya koydum.|I put the bag on the table.
cut|Parmağımı kestim.|I cut my finger.
let|İçeri girmeme izin verdi. (kadın)|She let me in.
cost|Otuz pound tuttu.|It cost thirty pounds.
shut|Kapıyı kapattım.|I shut the door.`],
  ['Hiç değişmeyenler · 2','Zamanı cümledeki diğer kelimelerden anlarsın.',`hit|Araba bir ağaca çarptı.|The car hit a tree.
hurt|Sırtımı incittim.|I hurt my back.
set|Alarmı yediye kurdum.|I set the alarm for seven.
quit|İşini bıraktı. (erkek)|He quit his job.
bet|On lirasına iddiaya girdim.|I bet ten lira.`],
  ['write → wrote → written','Üçüncü hâlde i kısalır: ritın, drivın.',`write|Ona uzun bir mesaj yazdım. (kadın)|I wrote her a long message.
drive|İzmir’e arabayla gittik.|We drove to İzmir.
ride|Bisiklete bindim.|I rode a bike.
rise|Fiyatlar yine yükseldi.|Prices rose again.
hide|Hediyeyi sakladım.|I hid the present.
bite|Köpek onu ısırdı. (erkek)|The dog bit him.`],
  ['“-uu” ailesi','grew, threw, flew: uu sesi. V3: grown, thrown, flown.',`grow up|Küçük bir kasabada büyüdüm.|I grew up in a small town.
throw|Eski kutuyu attım.|I threw the old box away.
fly|Londra’ya uçtuk.|We flew to London.
draw|Bir kedi çizdi. (kadın)|She drew a cat.`],
  ['“-oo” ve forget ailesi','wore, swore: r sesi neredeyse duyulmaz.',`wear|Kalın bir mont giydim.|I wore a thick coat.
swear|Doğru olduğuna yemin etti. (erkek)|He swore it was true.
forget|Adını unuttum. (senin)|I forgot your name.
forgive|Onu affettim. (kadın)|I forgave her.
forbid|Doktor kahveyi yasakladı.|The doctor forbade coffee.`],
  ['İkisi aynı · 1','V2 ve V3 aynı, tek biçim öğren.',`pay|Kartla ödedim.|I paid by card.
hear|Bir ses duydum.|I heard a noise.
lose|Telefonumu kaybettim.|I lost my phone.
sell|Arabamızı sattık.|We sold our car.
hold|Bebeği tuttum.|I held the baby.
understand|Her şeyi anladım.|I understood everything.`],
  ['İkisi aynı · 2','sit, sat / win, won.',`sit|Pencerenin yanına oturduk.|We sat by the window.
stand|Bir saat ayakta durduk.|We stood for an hour.
win|Maçı kazandık.|We won the match.
hang|Resmi duvara astım.|I hung the picture on the wall.
stick|Kapı sıkıştı. (stick)|The door stuck.
light|Bir mum yaktım.|I lit a candle.`],
  ['Son grup','Daha seyrek duyarsın.',`fall|Merdivende düştüm.|I fell on the stairs.
become|Arkadaş olduk.|We became friends.
shake|El sıkıştık.|We shook hands.
shine|Güneş bütün gün parladı.|The sun shone all day.
prove|Haklı olduğunu kanıtladı. (kadın)|She proved she was right.`]
  ];
  const G=GR.map(g=>({t:g[0],h:g[1],v:g[2].split('\n').map(l=>{const p=l.split('|');return {v1:p[0],tr:p[1],en:p[2]};})}));
  const ALL=[].concat(...G.map(g=>g.v));
  const form=v1=>{const e=EK[v1];if(e)return {v1,v2:e[0],v3:e[1],pron:e[2],meaning:e[3]};const r=DATA.irregular.find(x=>x.v1===v1);return r||{v1,v2:'',v3:'',pron:'',meaning:''};};
  const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#039;'}[c]));
  const att=s=>esc(JSON.stringify(String(s)));
  const day=n=>{const d=new Date();d.setDate(d.getDate()+(n||0));return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');};
  function load(){let s={};try{s=JSON.parse(localStorage.getItem(KEY)||'{}')||{};}catch(e){}s.v=s.v||{};s.g=s.g||{};return s;}
  function save(fn){const s=load();fn(s);try{localStorage.setItem(KEY,JSON.stringify(s));localStorage.setItem('ares_sync_dirty_at_v1',String(Date.now()));if(window.aresCloudMarkDirty)window.aresCloudMarkDirty();}catch(e){}}
  const due=s=>ALL.filter(v=>s.v[v.v1]&&s.v[v.v1].n&&s.v[v.v1].n<=day()).sort((a,b)=>s.v[a.v1].n<s.v[b.v1].n?-1:1);
  const btn=(t,f,p)=>`<button type="button" class="pill${p?' primary':''}" onclick="${f}">${t}</button>`;
  const spkb=t=>`<button type="button" class="spk" aria-label="Dinle" onclick="speak(${att(t)})">🔊</button>`;
  const norm=x=>String(x).toLowerCase().replace(/[^a-z ]/g,'').replace(/\s+/g,' ').trim();
  let S={v:'ana'};
  function home(){
    const s=load(),known=ALL.filter(v=>s.v[v.v1]&&s.v[v.v1].i>=2).length,d=due(s),nx=G.findIndex((g,i)=>!s.g[i]),today=Object.values(s.g).includes(day());
    return `<div class="card"><h3 class="hub-t" style="margin-top:0">${known} / ${ALL.length} fiil yerleşti</h3><div class="v66-bar"><span style="width:${Math.round(known/ALL.length*100)}%"></span></div><p class="hint" style="margin:12px 0 0">Günde bir grup yeter, yaklaşık 5 dakika. Bir fiil iki tekrarda doğru bilinince “yerleşti” sayılır.</p>
      <div class="hub-act">${d.length?btn(`🔁 Tekrar et · ${Math.min(8,d.length)} fiil`,'ARES_FIIL.review()',1):''}${nx>=0?btn(`${today?'Bir grup daha':'Bugünün fiilleri'}: ${esc(G[nx].t)}`,`ARES_FIIL.open(${nx})`,!d.length):''}</div></div>
      <h4 class="hub-h">Gruplar</h4><div class="v66-list">${G.map((g,i)=>`<button type="button" class="v66-row${i===nx?' v66-row-now':''}" onclick="ARES_FIIL.open(${i})"><span class="v66-badge${s.g[i]?' v66-done':i===nx?' v66-now':''}">${s.g[i]?'✓':i+1}</span><span class="v66-row-text"><b>${esc(g.t)}</b><small lang="en">${g.v.map(v=>v.v1).join(' · ')}</small></span><span class="v66-chev" aria-hidden="true">›</span></button>`).join('')}</div>
      <div class="hub-act">${btn('📋 Tüm liste (tablo)','ARES_FIIL.table()')}</div>`;
  }
  const ST=['Gör','Söyle','Yaz'];
  function run(){
    const head=`<div class="hub-act" style="margin:0 0 4px">${btn('← Gruplar','ARES_FIIL.home()')}</div><nav class="hub-steps" style="grid-template-columns:repeat(${S.rev?2:3},minmax(0,1fr))" aria-label="Adımlar">${ST.slice(S.rev?1:0).map((x,k)=>{const i=k+(S.rev?1:0);return `<button type="button" class="${i===S.step?'on':i<S.step?'done':''}" onclick="ARES_FIIL.go(${i})"><i aria-hidden="true"></i>${x}</button>`;}).join('')}</nav><div class="card hub"><h3 class="hub-t">${esc(S.t)}</h3>`;
    let b='';
    if(S.step===0) b=`<p class="hub-note" style="margin-top:0">${esc(S.h)}</p>${S.list.map(v=>{const f=form(v.v1);return `<div class="hub-line">${spkb(f.v1+', '+f.v2+', '+f.v3.split('/')[0])}<div><b lang="en">${esc(f.v1)} → ${esc(f.v2)} → ${esc(f.v3)}</b> <span>${esc(f.meaning)}</span><small>${esc(f.pron)}</small></div></div>`;}).join('')}<div class="hub-act">${btn('Dinledim → Söyle','ARES_FIIL.go(1)',1)}</div>`;
    else if(S.i>=S.list.length) b=end();
    else{
      const v=S.list[S.i],f=form(v.v1),no=`<div class="hint">${S.i+1} / ${S.list.length} · ${esc(f.v1)}</div>`;
      if(S.step===1) b=no+`<div class="hub-big">${esc(v.tr)}</div>${S.show?`<div class="hub-line">${spkb(v.en)}<div><b lang="en">${esc(v.en)}</b><small lang="en">${esc(f.v1)} → ${esc(f.v2)} → ${esc(f.v3)}</small></div></div><div class="hub-act">${btn('✓ Bildim','ARES_FIIL.mark(1)',1)}${btn('✗ Bilemedim','ARES_FIIL.mark(0)')}</div>`:`<p class="hint">Sesli söyle, sonra bak.</p><div class="hub-act">${btn('👁 Göster','ARES_FIIL.show()',1)}</div>`}`;
      else{const fb=S.fb;b=`<div class="hint">${S.i+1} / ${S.list.length}</div><div class="hub-big"><span lang="en">${esc(f.v1)}</span> → dün …?</div><input id="hubIn" class="quiz-input" lang="en" autocomplete="off" autocapitalize="none" placeholder="Geçmiş hâli (V2)…" value="${fb?esc(fb.s):''}" ${fb?'disabled':''} onkeydown="if(event.key==='Enter')ARES_FIIL.check()">${fb?`<div class="hub-note" aria-live="polite">${fb.ok?'<b class="hub-ok">✓ Doğru</b>':'<b>Doğrusu:</b>'}<div class="hub-line">${spkb(v.en)}<div><b lang="en">${esc(f.v1)} → ${esc(f.v2)} → ${esc(f.v3)}</b><small lang="en">${esc(v.en)}</small></div></div></div><div class="hub-act">${btn('Devam →','ARES_FIIL.next()',1)}</div>`:`<div class="hub-act">${btn('Kontrol et','ARES_FIIL.check()',1)}${btn('Bilmiyorum','ARES_FIIL.check(1)')}</div>`}`;}
    }
    return head+b+'</div>';
  }
  function end(){
    const bad=S.list.filter(v=>S.bad[v.v1]);
    return `<div class="hub-big">✓ ${S.rev?'Tekrar':'Grup'} tamam · ${S.list.length-bad.length} / ${S.list.length}</div>${bad.length?`<p>Yarın tekrar gelecek: <b lang="en">${bad.map(v=>v.v1+' → '+form(v.v1).v2).join(', ')}</b></p>`:'<p class="hint">Hepsini bildin. Birkaç gün sonra kısa bir tekrarla geri gelecekler.</p>'}<div class="hub-act">${btn('Bitti','ARES_FIIL.home()',1)}${S.rev?'':btn('Baştan',`ARES_FIIL.open(${S.g})`)}</div>`;
  }
  // Doğru bilinen fiil 1, 3, 7, 21 gün sonra; bilinemeyen yarın sorulur
  function finish(){if(S.saved)return;S.saved=true;save(s=>{S.list.forEach(v=>{const o=s.v[v.v1]||{i:-1},ok=!S.bad[v.v1];if(ok&&o.n&&o.n>day())return;const i=ok?o.i+1:0;s.v[v.v1]={i,n:i>=GAP.length?'':day(GAP[i])};});if(!S.rev&&!s.g[S.g])s.g[S.g]=day();});}
  const html=()=>S.v==='run'?run():S.v==='tablo'?`<div class="hub-act" style="margin:0 0 12px">${btn('← Gruplar','ARES_FIIL.home()')}</div>${viewIrregular()}`:home();
  function pre(){if(S.v==='run'&&S.step===1&&S.list[S.i]&&typeof ARES_TTS!=='undefined')ARES_TTS.pre(S.list[S.i].en);}
  function paint(top){const b=document.getElementById('fiilBox');if(b)b.innerHTML=html();if(top)window.scrollTo(0,0);pre();const el=document.getElementById('hubIn');if(el&&!el.disabled)el.focus({preventScroll:true});}
  window.ARES_FIIL={G,ALL,form,view:()=>`<div id="fiilBox">${html()}</div>`,home(){S={v:'ana'};paint(true);},table(){S={v:'tablo'};paint(true);},
    open(i){S={v:'run',g:i,t:G[i].t,h:G[i].h,list:G[i].v,step:0,i:0,bad:{}};paint(true);},
    review(){const l=due(load()).slice(0,8);if(!l.length)return this.home();S={v:'run',rev:true,t:'Tekrar',list:l,step:1,i:0,bad:{}};paint(true);},
    go(i){S.step=i;S.i=0;S.show=false;S.fb=null;paint(true);},show(){S.show=true;paint();speak(S.list[S.i].en);},
    mark(ok){if(!ok)S.bad[S.list[S.i].v1]=1;S.show=false;S.i++;if(S.i>=S.list.length){S.step=2;S.i=0;}paint();},
    check(skip){if(S.fb)return;const el=document.getElementById('hubIn'),t=(el&&el.value||'').trim();if(!skip&&!t){if(el)el.focus();return;}const f=form(S.list[S.i].v1),ok=!skip&&[f.v2].concat(ALT[f.v2]||[]).some(x=>norm(x)===norm(t));if(!ok)S.bad[f.v1]=1;S.fb={ok,s:skip?'':t};paint();},
    next(){S.fb=null;S.i++;if(S.i>=S.list.length)finish();paint();}};
})();
