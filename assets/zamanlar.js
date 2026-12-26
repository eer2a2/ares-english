/* Ares English — Zamanlar (v90): "Ne anlatmak istiyorsun?" → tek kart. 9 sık durum, 6 nadir zaman, 8 karıştırma sorusu.
   Z: anahtar → {q:düğme, t:İngilizce adı, tr:Türkçe adı, r:tek cümlelik kural, f:[olumlu,olumsuz,soru], ex:[[örnek,Türkçesi]×2], s:ipucu kelimeler, d:çizim, g:gramer konusu} */
(function(){
  const Z={
  past:{q:'Dün oldu ve bitti',t:'Past Simple',tr:'-di',r:'Bitmiş bir olay. Ne zaman olduğu belli ya da soruluyor.',f:['I worked.','I didn’t work.','Did you work?'],ex:[['I went to the market yesterday.','Dün pazara gittim.'],['Did you sleep well?','İyi uyudun mu?']],s:'yesterday · last week · in 2020 · ago',d:'nokta-g',g:'past'},
  pastc:{q:'O sırada sürüyordu',t:'Past Continuous',tr:'-yordu',r:'Geçmişte bir anda devam eden iş. Çoğu zaman başka bir olay onu böler.',f:['I was working.','I wasn’t working.','Were you working?'],ex:[['I was sleeping when you called.','Aradığında uyuyordum.'],['What were you doing at nine?','Dokuzda ne yapıyordun?']],s:'while · when · at nine last night',d:'cizgi-g',g:'pastc'},
  pp:{q:'Hayatımda bir kez yaptım',t:'Present Perfect',tr:'-dim (deneyim)',r:'Ne zaman olduğunu söylemeden anlattığın deneyim.',f:['I’ve been to Malta.','I haven’t been to Rome.','Have you been to London?'],ex:[['I’ve seen that film.','O filmi izledim.'],['Have you ever eaten sushi?','Hiç suşi yedin mi?']],s:'ever · never · just · already · yet',d:'soru-g',g:'pp'},
  since:{q:'Eskiden başladı, hâlâ sürüyor',t:'Present Perfect + for / since',tr:'-dir, -den beri',r:'Geçmişte başlayıp bugün de süren durum. for süre, since başlangıç.',f:['I’ve lived here for ten years.','I haven’t seen him since May.','How long have you lived here?'],ex:[['I’ve worked here since 2015.','2015’ten beri burada çalışıyorum.'],['I’ve known her for years.','Onu yıllardır tanıyorum.']],s:'for · since · how long',d:'cizgi-gs',g:'forsince'},
  ps:{q:'Her gün, her zaman yaparım',t:'Present Simple',tr:'Geniş zaman',r:'Alışkanlıklar ve hep doğru olan şeyler. He / she / it ile -s gelir.',f:['I work. She works.','I don’t work. She doesn’t work.','Do you work? Does she work?'],ex:[['I drink coffee every morning.','Her sabah kahve içerim.'],['She lives in Ankara.','Ankara’da yaşıyor.']],s:'always · usually · every day · on Mondays',d:'noktalar',g:'ps'},
  pc:{q:'Şu an oluyor',t:'Present Continuous',tr:'-yor',r:'Tam şu anda ya da bugünlerde geçici olarak süren iş.',f:['I’m working.','I’m not working.','Are you working?'],ex:[['I’m waiting for the bus.','Otobüs bekliyorum.'],['She’s staying with us this week.','Bu hafta bizde kalıyor.']],s:'now · at the moment · today · this week',d:'cizgi-s',g:'pc'},
  going:{q:'Niyetim var',t:'be going to',tr:'-eceğim (niyet)',r:'Önceden karar verdiğin şey.',f:['I’m going to rest.','I’m not going to wait.','Are you going to come?'],ex:[['I’m going to learn to drive.','Araba kullanmayı öğreneceğim.'],['What are you going to do?','Ne yapacaksın?']],s:'tomorrow · next week · this summer',d:'nokta-l',g:'going'},
  arr:{q:'Yeri ve saati belli',t:'Present Continuous (gelecek)',tr:'-yorum (randevu)',r:'Ayarlanmış buluşma, bilet, randevu.',f:['I’m meeting Can at six.','I’m not working tomorrow.','What are you doing tonight?'],ex:[['We’re flying to Edinburgh on Monday.','Pazartesi Edinburgh’a uçuyoruz.'],['I’m seeing the dentist at three.','Üçte dişçiye gidiyorum.']],s:'tonight · on Friday · at six',d:'nokta-l',g:'arr'},
  will:{q:'Şimdi karar verdim / tahminim',t:'will',tr:'-eyim, -ecek',r:'O anda verilen karar, söz ya da tahmin.',f:['I’ll help you.','I won’t tell anyone.','Will it be expensive?'],ex:[['I’ll have the soup, please.','Ben çorba alayım, lütfen.'],['It’ll be fine.','İyi olacak.']],s:'I think · probably · I promise',d:'nokta-l',g:'will'}
  };
  const G=[['Geçmiş','🕰️',['past','pastc','pp','since']],['Şimdi','📍',['ps','pc']],['Gelecek','🚀',['will','going','arr']]];
  const RARE=[
    ['Past Perfect','Geçmişteki iki olaydan önce olanı','The train had left when we arrived.','Vardığımızda tren gitmişti.','pastperf'],
    ['Present Perfect Continuous','Bir süredir aralıksız süren iş','I’ve been waiting for an hour.','Bir saattir bekliyorum.','forsince'],
    ['Past Perfect Continuous','Geçmişte bir ana kadar süren iş','I had been driving for hours.','Saatlerdir araba kullanıyordum.'],
    ['Future Continuous','Gelecekte bir anda sürüyor olacak','This time tomorrow, I’ll be flying.','Yarın bu saatte uçuyor olacağım.'],
    ['Future Perfect','Gelecekte bir ana kadar bitmiş olacak','I’ll have finished by five.','Beşe kadar bitirmiş olacağım.'],
    ['Future Perfect Continuous','Gelecekte ne kadardır sürdüğü','In May, I’ll have been working here for ten years.','Mayısta burada on yıldır çalışıyor olacağım.']];
  // [durum, [doğru, yanlış], neden]
  const Q=[
    ['“Malta’ya ekimde gittim.”',['I went to Malta in October.','I’ve been to Malta in October.'],'Ne zaman olduğu belli (in October), o yüzden geçmiş zaman.'],
    ['“Hiç Malta’ya gittin mi?”',['Have you ever been to Malta?','Did you ever be to Malta?'],'Zaman yok, deneyim soruyorsun.'],
    ['“Ankara’da çalışıyorum.” (işin bu)',['I work in Ankara.','I’m working in Ankara now.'],'Kalıcı durumlar geniş zamanla anlatılır.'],
    ['“Şu an yemek yapıyorum.”',['I’m cooking.','I cook.'],'Tam şu anda oluyor.'],
    ['Telefon çalıyor. “Ben bakarım!”',['I’ll get it!','I’m going to get it!'],'Kararı şimdi verdin: will.'],
    ['“Yazın araba almaya niyetim var.”',['I’m going to buy a car this summer.','I’ll buy a car this summer, I think now.'],'Önceden karar vermişsin: going to.'],
    ['“Aradığında duş alıyordum.”',['I was having a shower when you called.','I had a shower when you called.'],'Duş sürüyordu, telefon onu böldü.'],
    ['“On yıldır burada yaşıyorum.”',['I’ve lived here for ten years.','I live here for ten years.'],'Geçmişte başladı, hâlâ sürüyor.']];
  const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#039;'}[c]));
  const att=s=>esc(JSON.stringify(String(s)));
  const btn=(t,f,p)=>`<button type="button" class="pill${p?' primary':''}" onclick="${f}">${t}</button>`;
  const line=(en,tr)=>`<div class="hub-line"><button type="button" class="spk" aria-label="Dinle" onclick="speak(${att(en)})">🔊</button><div><b lang="en">${esc(en)}</b><small>${esc(tr)}</small></div></div>`;
  // Küçük zaman çizgisi: olayın geçmiş / şimdi / gelecekteki yeri
  function draw(d){
    const c='#D9822B',dot=x=>`<circle cx="${x}" cy="26" r="8" fill="${c}"/>`,bar=(a,b)=>`<rect x="${a}" y="20" width="${b-a}" height="12" rx="6" fill="${c}"/>`;
    const m={'nokta-g':dot(75),'cizgi-g':bar(35,125),'soru-g':`${dot(75)}<text x="75" y="12" text-anchor="middle" font-size="12" fill="currentColor">ne zaman? önemli değil</text>`,'cizgi-gs':bar(45,206),'noktalar':[40,95,150,205,260,315,370].map(dot).join(''),'cizgi-s':bar(165,235),'nokta-l':dot(325)}[d];
    return `<svg class="zm-svg" viewBox="0 0 400 58" role="img" aria-label="Zaman çizgisi"><line x1="8" y1="26" x2="384" y2="26" stroke="currentColor" stroke-opacity=".35" stroke-width="2"/><path d="M384 20l10 6-10 6z" fill="currentColor" fill-opacity=".35"/><line x1="200" y1="14" x2="200" y2="38" stroke="currentColor" stroke-width="2"/>${m}<g font-size="13" fill="currentColor" text-anchor="middle"><text x="75" y="54">Geçmiş</text><text x="200" y="54" font-weight="700">Şimdi</text><text x="325" y="54">Gelecek</text></g></svg>`;
  }
  let S={v:'ana'};
  function home(){
    return `<h3 class="hub-t">Ne anlatmak istiyorsun?</h3><div class="zm-grid">${G.map(([n,ic,ks])=>`<section class="card zm-col"><h4><span aria-hidden="true">${ic}</span> ${n}</h4>${ks.map(k=>`<button type="button" class="zm-btn" onclick="ARES_ZAMAN.open('${k}')"><span>${Z[k].q}</span><span aria-hidden="true">›</span></button>`).join('')}</section>`).join('')}</div>
      <button type="button" class="card zm-mix" onclick="ARES_ZAMAN.quiz()"><span><b>⚖️ Hangisi doğru?</b><small>En çok karışan 8 cümle, 2 dakika</small></span><span aria-hidden="true">›</span></button>
      <details class="card zm-rare"><summary>Nadir kullanılan 6 zaman</summary><p class="hint">Şimdilik görünce tanıman yeter.</p>${RARE.map(r=>`<div class="zm-r"><b lang="en">${r[0]}</b><small>${r[1]}</small>${line(r[2],r[3])}</div>`).join('')}</details>`;
  }
  function card(){
    const z=Z[S.k];
    return `<div class="hub-act" style="margin:0 0 12px">${btn('← Başka bir şey','ARES_ZAMAN.home()')}</div><div class="card hub"><div class="hint">“${esc(z.q)}”</div><h3 class="hub-t"><span lang="en">${esc(z.t)}</span> <span class="hint">${esc(z.tr)}</span></h3>${draw(z.d)}<p class="zm-rule">${esc(z.r)}</p>${z.ex.map(e=>line(e[0],e[1])).join('')}
      <div class="zm-f">${['＋ Olumlu','－ Olumsuz','？ Soru'].map((n,i)=>`<div><small>${n}</small><b lang="en">${esc(z.f[i])}</b></div>`).join('')}</div><p class="hint">İpucu: <span lang="en">${esc(z.s)}</span></p>
      <div class="hub-act">${btn('🗣️ Alıştırma yap · 5 dk',`ARES_GRAMER.open('${z.g}')`,1)}</div></div>`;
  }
  function quiz(){
    const top=`<div class="hub-act" style="margin:0 0 12px">${btn('← Zamanlar','ARES_ZAMAN.home()')}</div>`;
    if(S.i>=Q.length) return top+`<div class="card hub"><div class="hub-big">${S.ok} / ${Q.length} doğru</div><p class="hint">${S.ok>=7?'Ayrımları iyi yakalıyorsun.':'Yanlışların nedenini bir daha oku, yarın tekrar dene.'}</p><div class="hub-act">${btn('Zamanlara dön','ARES_ZAMAN.home()',1)}${btn('Baştan','ARES_ZAMAN.quiz()')}</div></div>`;
    const q=Q[S.i],f=S.fb;
    return top+`<div class="card hub"><div class="hint">Soru ${S.i+1} / ${Q.length}</div><div class="hub-big">${esc(q[0])}</div><div class="hub-opts" style="flex-direction:column;align-items:stretch">${S.o.map((o,i)=>`<button type="button" lang="en" style="text-align:left" class="pill${f&&o===q[1][0]?' good':''}${f===o&&o!==q[1][0]?' hub-bad':''}" ${f?'disabled':''} onclick="ARES_ZAMAN.pick(${i})">${esc(o)}</button>`).join('')}</div>${f?`<div class="hub-note" aria-live="polite"><b class="${f===q[1][0]?'hub-ok':''}">${f===q[1][0]?'✓ Doğru.':'Dikkat:'}</b> ${esc(q[2])}</div><div class="hub-act">${btn('Devam →','ARES_ZAMAN.next()',1)}</div>`:''}</div>`;
  }
  const mix=()=>{const o=Q[S.i]?Q[S.i][1].slice():[];S.o=Math.random()<.5?o:o.reverse();S.fb=null;};
  const html=()=>S.v==='kart'?card():S.v==='quiz'?quiz():home();
  function paint(top){const b=document.getElementById('zamanBox');if(b)b.innerHTML=html();if(top)window.scrollTo(0,0);}
  window.ARES_ZAMAN={Z,Q,RARE,view:()=>`<div id="zamanBox">${html()}</div>`,home(){S={v:'ana'};paint(true);},open(k){S={v:'kart',k};paint(true);},quiz(){S={v:'quiz',i:0,ok:0};mix();paint(true);},
    pick(i){if(S.fb)return;S.fb=S.o[i];if(S.fb===Q[S.i][1][0])S.ok++;paint();},next(){S.i++;mix();paint();}};
})();
