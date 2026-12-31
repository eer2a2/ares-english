ARES ENGLISH v106 — KELİMENİN İLK SESİ (2026-12-31)
- Kelime Hafızası mikrofonu: gürültü süzgeci kapalı kayıt, açılışta kısa bekleme, başa ve sona boşluk; beklenen kelime dinleyen modele söylenir (busy → easy yanlışı).
- Okunuşlarda büyük i düzeltildi (BI-zi → Bİ-zi).
- "Doğru söyledim" denince mikrofonun yanlış duyması yüzünden açılan ipuçları sayılmaz.

ARES ENGLISH v105 — TEK KELİMEYİ DUYMA (2026-12-31)
- Kelime Hafızası'nda mikrofon artık kelimeyi kaydedip Gemini'ye yazdırır (tabletin ses tanıması tek kelimeyi kaçırıyordu). Anahtar yoksa eski yöntem kullanılır.
- Kelimeler ve örnek cümleler Canlı Sohbet'teki doğal sesle okunur (assets/okuyucu.js), telefonda saklanır. Günlük okuma hakkı dolunca öteki bölümler de robot ses yerine bu sesi kullanır.
- Kayıtla çalışan mikrofonda "Mikrofon açılıyor… / Şimdi söyle…" ayrımı: ilk hece kaybolmaz.

ARES ENGLISH v104 — KELİME HAFIZASI (2026-12-31)
- Konuşma sayfasında yeni bölüm (assets/kelime.js, 124 elle yazılmış kart: assets/kelimeler.js). Duy → bağla → biraz sonra hatırla → cümlede söyle; sonra 1, 3, 7, 14, 30 gün arayla tekrar (ares_hafiza_v1).
- Ses çağrışımı yalnızca sesi gerçekten benzeyen kelimede; ötekilerde kısa bir sahne. "Başka öner" ve "Kendim yazayım" var. Kendi kelimeni ekleyince kartını Gemini hazırlar.
- "Anlamadım" denilen cümlelerdeki kelimeler öne geçer (ares_takildi_v1, cihazda kalır). Ares öğrenilen kelimeleri konuşmada kullanır.
- Ders kelimelerindeki iki yanlış düzeltildi (elevator, quiet).

ARES ENGLISH v103 — SEVİYE VE "ANLAMADIM" (2026-12-31)
- Kolay / Orta / Zor: bütün konuşma bölümlerinde ortak ayar (assets/seviye.js, ares_seviye_v1). Cümle uzunluğu, kelimeler ve hız buna göre. Konuşma sırasında da değişir.
- 🤔 Anlamadım: yavaş tekrar → daha kolay kelimeler → Türkçesi. Ses, tonu bozulmadan uygulama içinde yavaşlatılır; yavaş tekrar yeni ses hakkı harcamaz.
- Üst üste 3 rahat konuşmadan sonra üst seviye, 3 kez takılınca alt seviye önerilir; kendiliğinden değişmez.
- Canlı Sohbet'teki hız seçimi kaldırıldı (seviye belirliyor). Karşıdaki kişi seçenekleri: Karışık / Anlayışlı / İnatçı.

ARES ENGLISH v102 — CÜMLE BAĞLA (2026-12-29)
- "Bağlaçla Cümle Kur" yenilendi, Konuşma sayfasına taşındı (assets/bagla.js). 15 bağlaç kolaydan zora: Gör → Kur → Tamamla → Söyle → Sen.
- Zorlanılan bağlaç 1–30 gün arasında geri gelir (ares_bagla_v1). Hazır cümleler bitince yenilerini Gemini hazırlar.
- sentence-builder.html yalnızca yeni bölüme yönlendirir. Ses kaydı ve dışa aktarma düğmeleri kaldırıldı.

ARES ENGLISH v101 — KULLANIM REHBERİ (2026-12-29)
- rehber.mp4: 3 dk 42 sn Türkçe anlatımlı, altyazılı rehber. Bugün ekranında "▶ Nasıl kullanılır?" düğmesi ve bir kez görünen kart. Video çevrimdışı saklanmaz.
- Geçici rehber sesi sayfası kaldırıldı.

ARES ENGLISH v100 — YENİ DOĞAL SES MODELLERİ (2026-12-29)
- assets/ses.js: bütün okuma sesleri tek yerden. Gemini 3.8 Flash-Lite TTS → 3.8 Flash TTS → 3.1 → 2.5. Bir modelin günlük hakkı dolunca sıradakine geçer (önceden robot sese düşüyordu).
- Senaryolardaki canlı konuşma da önce gemini-3.8-live kullanır. Rehber sesi yeni modelle 4 istekte hazırlanır.

ARES ENGLISH v99 — GENÇ REHBER SESİ (2026-12-29)
- rehber-ses.html: genç ve dinamik okuyuş, yeni sesler. Önceki sesin hazır bölümleri korunur.

ARES ENGLISH v98 — REHBER METNİ (2026-12-28)
- Rehber anlatımı profesyonel tanıtım diliyle yeniden yazıldı, ses tonu ve ses seçenekleri buna göre ayarlandı.

ARES ENGLISH v97 — REHBER SESİ (2026-12-28)
- rehber-ses.html: rehber videosunun Türkçe anlatımını kullanıcının kendi Gemini anahtarıyla hazırlar, tek WAV indirir (metin: assets/rehber-metin.js). Geçici sayfa; video bitince kaldırılacak.

ARES ENGLISH v96 — PARÇA PARÇA KUR (2026-12-28)
- Yardımlı adımda "Parça parça kur": cümle 2–5 parçaya bölünür (assets/parca.js), sıraya dizilir, sesli söylenir. 4 başarıda bir parçalar azalır (ares_parca_v1).
- Ses adları sadeleşti, "fotoğraf yok" yazısı okunur oldu, Arkadaşlarımla Konuş açıklaması düzeldi.

ARES ENGLISH v95 — BİTMEYEN KONULAR VE KAYBOLAN FOTOĞRAF (2026-12-28)
- Çalışılmış konularda "Yeni konuyla çalış": Gemini aynı başlıkta yeni olay, diyalog, 5 kalıp ve 5 soru yazar (ares_ders_v1). Rastgele durumlar azalınca yenileri üretilir.
- Konuşma sayfasındaki değişiklikler eşitlemeye işaretlenmiyordu, ana sayfa eski bulut kaydını üzerine yazabiliyordu: düzeltildi.
- Arkadaş fotoğrafları ares_foto_v1 anahtarına taşındı, cihazlar arasında isim isim birleşir. Arkadaş Grubu sekmesine "Arkadaşlarımla Konuş" kapısı eklendi.

ARES ENGLISH v94 — ARKADAŞ GRUBU (2026-12-27)
- Senaryolar'a üçüncü başlık: özgün karakterlerle (Ben, Nora, Priya, Sam) 10 bölüm, 50 günlük kalıp, 30 kısa durum (assets/grup.js).
- "Dizi izlerken": duyulan kalıbı işaretleme, duyulan cümleyi tekrar listesine ekleme. Durum: ares_izle_v1 (eşitlenir).

ARES ENGLISH v93 — CANLI RASTGELE DURUM VE KARAKTERLER (2026-12-27)
- Rastgele durum artık Canlı Sohbet ile aynı gerçek zamanlı sesi kullanır (Gemini Live). Anahtar yoksa eski yazılı ekran açılır. Diğer okumalar da doğal sese geçti.
- Karşıdaki kişinin huyu değişir: anlayışlı, bahaneci/aceleci, inatçı/yanlış anlayan. Karışık, Kolay, Zor seçimi: ares_huy_v1. 60 günlük program etkilenmez.

ARES ENGLISH v92 — SENARYOLAR TEK YERDE (2026-12-27)
- Senaryolar: iki başlık, çakışmayan 24 konu (assets/hayat.js ARES_TOPICS). Günlük Hayat 12 yeni sahne, Yurtdışı mevcut 12 sahne. Her konuda "Adım adım öğren" ve "Rastgele durum".
- Eski iki listedeki 148 kısa durum birleşti, 23 tekrar çıktı, yeni konulara 48 durum eklendi. 60 günlük program değişmedi.

ARES ENGLISH v91 — İKİNCİ KULAK (2026-12-27)
- Ses tanıma yanlış duyarsa hata yazılmaz: bilgisayarda kayıt Gemini'ye yeniden yazdırılır, telefonda mikrofon kayda geçer. "Doğru söyledim" düğmesi eklendi.

ARES ENGLISH v90 — ZAMANLAR VE DÜZENSİZ FİİLLER YENİLENDİ (2026-12-26)
- Zamanlar (assets/zamanlar.js): "Ne anlatmak istiyorsun?" → tek kart, zaman çizgisi, alıştırma bağlantısı. Nadir 6 zaman kapalı durur.
- Düzensiz fiiller (assets/fiiller.js): 17 grup, Gör-Söyle-Yaz, aralıklı tekrar. Eski tablo "Tüm liste" altında. Durum: ares_fiil_v1.

ARES ENGLISH v89 — DOĞAL SES VE ANA SAYFA DÜĞMESİ (2026-12-26)
- Doğal ses için bekleme 4,5 → 10 sn; hazırlanırken not görünür, robot sese geçilirse nedeni yazar. Gramer'de cümle önceden hazırlanır.
- Konuşma hızı bir kez Normal'e döner. Üst çubuk masaüstü/tablette sabit, solunda "Ana sayfa".

ARES ENGLISH v88 — OKUNUŞ DÜZELTMELERİ (2026-12-26)
- 85 düzensiz fiilin okunuşu baştan yazıldı (brought: broot, said: sed, found: faund …). Zaman başlıklarındaki Türkçe İ hatası düzeltildi.

ARES ENGLISH v87 — GRAMER HARİTASI (2026-12-26)
- Gramer › Konular: 46 konu (A1 12, A2 19, B1 15), assets/gramer.js. Her konu: kural, 5 cümleyi sesli söyleme, 5 soruluk test.
  20 konu günlük derslerin içeriğini kullanır, 26 konu yeni yazıldı. 4/5 ile konu tamamlanır. Durum: ares_gramer_v1 (eşitlenir).
- Konuşma programında 2 ve üzeri hata sayılan konu haritada "Tekrar et" olur, testi geçince sıfırlanır.

ARES ENGLISH v86 — SADE SOL MENÜ (2026-12-26)
- Menüden kalktı (veriler ve ekranlar duruyor): Gramer Notları, Dikte, Cümle Kur, Gezilerim, Sesli komut, Konu Ekle, Konuşma Refleksi.
- Kelime Kalıpları ve Kalıp Cümleler, Kelime Defterim sekmelerinde; Phrasal Verbs ve Düzensiz Fiiller, Gramer sekmelerinde.
- Ayarlar ayrı bir başlık oldu.

ARES ENGLISH v85 — 7. VE 9. ÜNİTE (2026-12-26)
- 7 (Mind) ve 9 (Money) adım adım derslere çevrildi (assets/hub.js, 8 özgün ders). 4, 7 ve 9'a "Hatırla" eklendi.
- Kafe günü 4. üniteye, mağaza günü 9. üniteye bağlandı; artık 12 yerin hepsinin ilgili ünitesi var.

ARES ENGLISH v84 — ÖZGÜN METİNLER (2026-12-26)
- Language Hub 1-4. ünitelerde ders kitabından alınmış okuma, dinleme, e-posta, alıştırma ve fotoğraflar çıkarıldı;
  aynı konu ve gramerle Ares için yazılmış özgün metinler ve alıştırmalar kondu. Kaydedilmiş kişisel cevaplar korunur.
- Düzeltme: içinde düz kesme işareti olan seçenekler ve dinle düğmeleri çalışmıyordu.

ARES ENGLISH v83 — LANGUAGE HUB: ADIM ADIM DERSLER, HATIRLA MODU (2026-12-26)
- 5. ve 6. ünite baştan yazıldı (assets/hub.js): 8 ders × 10 kelime, 5 kalıp, gramer, özgün dinleme metni, 9 alıştırma, konuşma.
  Ders beş adım: Kelime, Gramer, Dinle, Alıştır, Konuş. Kalınan adım ares_lh_hub_v1 içinde saklanır ve eşitlenir.
- "Hatırla · 5 dk": 1, 2, 3, 5 ve 6. ünitelerde 8 kelime + 5 cümle. Bilinemeyenler konuşma programının tekrar kartlarına düşer.
- Günün sahnesi ilgili üniteye bağlı (ARES_HUB.forScene); çalışılan ünitenin kelimeleri canlı konuşmaya bağlam olur.
- Düzeltme: 2-12. ünitelerin konuşma ve Theresa düğmeleri hep 1.1'i açıyordu, artık kendi konusunu açar.

ARES ENGLISH v82 — ÜNİTE GÖRSELLERİ (2026-12-26)
- Language Hub 7-12. ünite kart görsellerinin üst kenarındaki eski "Yakında" etiketi kalıntısı kırpıldı.

ARES ENGLISH v81 — SÜRÜM YAZISI (2026-12-26)
- Ana uygulamada sol menünün ve her sayfanın altında, konuşma sayfasının altında "Sürüm v81" yazar.
  Her yeni sürümde index.html (2 yer), speaking.html (1 yer) ve ares-admin-sw.js birlikte güncellenmeli.

ARES ENGLISH v77 — ARKADAŞ FOTOĞRAFLARI (2026-12-14)
- Arkadaşlarımla Konuş: her arkadaşın fotoğrafı ayrı saklanır (state.friendPhotos). Önceden tek bir fotoğraf vardı ve
  her eklenen öncekinin üzerine yazıyor, herkeste aynı görünüyordu. Fotoğrafsız arkadaşta bayrak görünür; fotoğrafı
  kaldırma düğmesi ve arkadaş listesinde küçük fotoğraflar eklendi. Diğer senaryolardaki genel fotoğraf aynen çalışır.

ARES ENGLISH v76 — GÜNLÜK ÇALIŞMA HATIRLATMASI (2026-12-13)
- Menü › 🔔 Günlük hatırlatma ve ana ekrandaki "Her gün hatırlatayım mı?" kartı: saat seçilir, Web Push açılır.
  iPhone'da uygulama ana ekrana eklenip oradan açılmalı (iOS 16.4+). Yönetici bildirimleriyle aynı service worker
  ve VAPID anahtarı kullanılır; push etiketi ayrı (ares-daily-reminder), tıklayınca Bugünkü Konuşma açılır.
- O gün çalışıldıysa bildirim gelmez: sahne bitince ya da ana uygulamada ilerleme değişince sunucuya bildirilir.
  Bildirim metninde sıradaki sahnenin adı geçer.
- Sunucu (supabase/): study_reminders tablosu, ares_reminder_save / ares_reminder_ping fonksiyonları,
  daily-reminder Edge Function'ı (verify_jwt kapalı, VAPID_PRIVATE_KEY gizli değeri gerekir) ve
  her 10 dakikada bir çalışan pg_cron görevi. Sunucu kurulmadan uygulama "henüz kurulmadı" der.
- Sunucusuz yedek: aynı pencereden günlük tekrar eden, alarmlı takvim etkinliği (.ics) eklenebilir.

ARES ENGLISH v75 — 12 SAHNE, DOĞAL SES, CANLI SERBEST KONUŞMA (2026-12-13)
- 12 sahne (assets/sahneler.js): Kafe, Yol sorma, Mağaza, Market, Restoran, Otel, Tanışma, Eczane, Tren,
  Havalimanında bagaj, Pasaport kontrolü, Dil okulunda ilk gün. Her birinde diyalog (Türkçesiyle), 5 kalıp,
  5 yardımlı ve 5 ipucusuz tur, serbest konuşma için 4 sürpriz, karşı tarafın rolü ve Gemini sesi.
- Günün sahnesi sırayla döner (hiç yapılmamış ilk sahne, sonra en uzun süredir yapılmayan); ana ekranda
  "Başka bir sahne seç" ile istenen sahne açılır. speaking.html?view=sahne&scene=hotel doğrudan açar.
  Ana ekran kartı sıradaki sahneyi gösterir.
- Doğal ses: karşı tarafın replikleri Gemini TTS (gemini-3.1-flash-tts-preview, yedek gemini-2.5-flash-preview-tts)
  ile okunur ve Cache Storage'da (ares-tts-v1) saklanır; ikinci seferde anında çalar. Sahne açılınca karşı tarafın
  replikleri arka planda indirilir. Anahtar yoksa, istek 4,5 sn'den uzun sürerse ya da kota dolarsa (10 dk ara)
  cihazın en iyi İngilizce sesi seçilir (Premium/Enhanced/Siri/Google sesleri önce, eğlence sesleri hariç).
- 4. adım (Serbest) anahtar varsa Gemini Live ile gerçek zamanlı: karşı taraf sahnenin sesiyle anında konuşur,
  sözü kesilebilir, sürpriz ekler; konuşma yazıya dökülür; vedalaşınca "Düzeltmeleri gör" çıkar (en fazla 7 dk).
  Canlı bağlantı kurulamazsa yazılı moda geçer (hafif model önce, daha hızlı).
- Canlı sohbetten sonra mikrofon "kaydet → Gemini yazıya döker" yöntemiyle çalışır (iPhone'da ses tanıma
  yeniden açılamadığı için). Susunca kendiliğinden durur.
- Eşleştirmede rakamlar yazıya çevrilir ("43" = "forty three"); anahtar kelimelerde "a|b" alternatifi desteklenir.
- Değerlendirme, ipucu ve çeviri istemleri sahneye göre; mikrofon teşhis notu kaldırıldı.

ARES ENGLISH v74.3 — BUGÜNKÜ KONUŞMA MİKROFON (2026-12-13)
- iPhone Safari'de ses tanıma oturumu bir kez bittikten sonra yeni oturum başlıyor ama hiç sonuç göndermiyor.
  Artık İngilizce için tek, sürekli bir oturum açılıyor ve sahne boyunca açık kalıyor; "Söyle" yalnızca hangi kutuya
  yazılacağını seçiyor. Susunca cümle kapanıyor ve kontrol ediliyor. Hedef yokken gelen sesler (hoparlör) yok sayılıyor.
- Oturum, sahne ana ekranına dönünce, başka sekmeye geçince ve sayfadan çıkınca kapanıyor.
- Durum satırında küçük gri bir olay listesi var (başladı · ses · sonuç · bitti / hata) — sorun olursa ekran görüntüsünden teşhis için.

ARES ENGLISH v74.2 — BUGÜNKÜ KONUŞMA MİKROFON (2026-12-13)
- iPhone: ses tanıma nesnesi bir kez oluşturulup her cümlede yeniden kullanılıyor; dinleme dokunduğun anda (beklemeden)
  başlıyor. Çalışırken başka cümlenin mikrofonuna basılırsa eski dinleme bitince yenisi başlıyor.
- Bölüm başlığında sürüm etiketi (v74.2); ana ekran kartı önbelleği atlamak için ?v=74-2 ile açılıyor.

ARES ENGLISH v74.1 — BUGÜNKÜ KONUŞMA MİKROFON DÜZELTMESİ (2026-12-13)
- HATA: iPhone'da ilk cümleden sonra mikrofon "Dinliyorum"da takılıyor, söylenen yazıya dökülmüyor, Kontrol tepki vermiyordu.
  Sebep: önceki ses tanıma tam kapanmadan yenisi başlatılıyordu; iOS Safari bu durumda yeni tanımayı askıda bırakıyor.
- Bugünkü Konuşma artık kendi mikrofonunu kullanıyor: önce eskisini kapatıp bitmesini bekliyor, sonra başlatıyor.
  Konuşman bitince kendiliğinden duruyor ve söylediğini otomatik kontrol ediyor (serbest sohbette Gönder'e sen basarsın).
  Mikrofon 4 sn içinde başlamazsa "Tekrar dokun" diyor; dinlerken düğmeye tekrar basmak dinlemeyi bitiriyor.
- Mikrofon izni yoksa iPhone için nereden açılacağı yazıyor.

ARES ENGLISH v74 — BUGÜNKÜ KONUŞMA (2026-12-13)
- 🎬 Bugünkü Konuşma (speaking.html → ilk sekme, ?view=sahne): bir sahne dört adımda ilerler.
  1 Dinle: kısa diyalog, her satırın Türkçesiyle; satıra dokununca tekrar okunur, "Hepsini dinle" sırayla okur.
  2 Kalıplar: sahnenin 5 kalıbı; dinle → sesli söyle → kontrol (6 kelimeye kadar tam eşleşme gerekir).
  3 Yardımlı konuş: barista konuşur, görev Türkçe yazılı. İpucu düğmesi önce cümlenin başını, sonra tamamını verir.
    "🇹🇷 Türkçe söyle": ne demek istediğini Türkçe söylersin, Gemini İngilizcesini verir (anahtar yoksa hedef cümle gösterilir).
    İki yanlış denemeden sonra cümlenin tamamı açılır ve "Bu sefer geç" çıkar.
  4 Serbest konuş: ipuçları kapalı. API anahtarı varsa barista Gemini ile gerçekten konuşur ve araya bir sürpriz koyar
    (yulaf sütü bitmiş, kart makinesi bozuk…). Anahtar yoksa sürprizli ikinci bir senaryo ipucusuz oynanır.
  Sonuç: en fazla 3 düzeltme (Gemini değerlendirmesi + zorlanılan cümleler), her birini bir kez sesli söyleme.
- Ertesi gün: düzeltmeler "Isınma" adımı olarak sahneden önce gelir; bir cümle iki kez doğru söylenince listeden düşer
  (ares_sahne_v1). Düzeltmeler ayrıca ares_v36 köprüsüyle ana uygulamanın Tekrar listesine aktarılır.
- Sahneyi bir kez yapınca sonraki seferlerde doğrudan 3. adımdan başlanır; "Baştan, dinleyerek" ile ilk adımlara dönülebilir.
- Ana ekranın en üstünde "🎬 Bugünkü konuşma · 10 dk" kartı; bekleyen ısınma cümlesi varsa onu söyler.
  Eski "Bugün 5 dk konuş" kartı "Serbest sohbet" oldu ve Canlı Sohbet'i açar.
- İlk sürümde tek sahne var: ☕ Kafede sipariş. Yeni sahne eklemek için speaking.html içindeki SCENES nesnesine
  aynı yapıda bir kayıt ekleyip SCENE_ORDER'a yazmak yeterli.

ARES ENGLISH v73 — CANLI SOHBET VE TELAFFUZ RAPORU (2026-12-12)
- 🎙️ Canlı Sohbet (speaking.html → Canlı Sohbet): Gemini Live API ile gerçek zamanlı sesli sohbet. Konuşursun, Ares sesli
  cevap verir, sözünü kesebilirsin. Konu seçimi (serbest, günlük, iş, seyahat, restoran/otel/doktor/iş görüşmesi rolleri),
  ders modu (dersten gelindiğinde o dersin yapısı), yavaş/normal hız, ses seçimi. Konuşma yazıya dökülür; bitince
  "📊 Değerlendir" ile rapor ve .txt kaydı. Oturum en fazla 14 dakika. Model: gemini-3.8-live, olmazsa gemini-3.1-flash-live-preview.
- 🗣️ Telaffuz Raporu: cümleyi sesli oku; kayıt (16 kHz WAV) Gemini'ye gider. Kelime kelime renkli sonuç (net / belirsiz /
  farklı duyuldu / söylenmedi), duyulan metin, Türkçe ipuçları, anlaşılırlık ve akıcılık puanı. Geçmiş ve en çok zorlanılan
  kelimeler cihazda saklanır (ares_pron_history_v1). Tekrar modundaki her cümlede "🗣️ Telaffuz raporu" düğmesi var.
- Pratik ekranına iki yeni kart: Canlı sohbet ve Telaffuz raporu. speaking.html?view=live / ?view=pron doğrudan açılır.
- Not: API anahtarı tarayıcıda durur (önceki sürümlerdeki gibi). Uygulama herkese açık yayınlanacaksa Google'ın önerdiği
  geçici anahtar (ephemeral token) için küçük bir sunucu gerekir.

ARES ENGLISH v72 — KONUŞMA BÖLÜMÜ (2026-12-12)
- Derse bağlı konuşma: her dersin sayfasında "🎤 Bu dersi konuşarak pekiştir". Yapay zekâ koçu o dersin yapısını
  (ör. edilgen) kullandıracak sorular sorar; değerlendirme bu yapıyı ne kadar kullandığını da söyler ve dersin "Konuş" adımı işaretlenir.
- Daha dürüst ses tanıma: konuşurken yazı canlı görünür; tanıma sonucu artık beklenen kelimelere doğru kaydırılmıyor.
- API anahtarı olmadan "🔁 Tekrar modu": senaryonun örnek diyaloğunu dinle, sıra sendeyken söyle, söylediğin hedef cümleyle
  karşılaştırılır (duyulmayan kelimeler sarı), sonunda ortalama eşleşme.
- Rol Oyunu ve Yurt Dışı Simülasyonu tek "Senaryolar" bölümünde (Günlük hayat / Yurt dışı sekmeleri).
- Konuşma bölümü Türkçe, ana uygulamayla aynı yazı tipi ve renkler; telefonda kompakt üst menü ve alt sekme çubuğu.

ARES ENGLISH v71 — KUTLAMALAR (2026-12-12)
- Ders bitince, test bitince, günlük çalışma tamamlanınca, bir seviyenin (A1–B2) tüm dersleri bitince,
  42 dersin hepsi bitince ve 3/7/14/30… günlük seride tebrik ekranı + konfeti. Her kutlama bir kez gösterilir.
- Hareket azaltma ayarı açık cihazlarda konfeti gösterilmez; telefonda kısa titreşim.
- Konuşma bölümünde değerlendirme bitince puanlı kısa tebrik mesajı.

ARES ENGLISH v70 — DOĞAL CÜMLELER (2026-12-12)
- 11–42. derslerde 677 kısa/bağlamsız cümle, dersin konusu ve dilbilgisi yapısı korunarak doğal, günlük hayattan
  cümlelere çevrildi (ör. "The milk is drunk." → "A lot of milk is drunk in this house.").
- Şiddet içeren ve kalıp yargı taşıyan örnekler ("I will kill you", "Women like tall men" vb.) nötr örneklerle değiştirildi.
- Dersler arasında tekrar eden 11 cümle farklılaştırıldı; cümle sayıları ve sıraları aynı, ilerleme kayıtları etkilenmez.

ARES ENGLISH v69 — SEVİYE TESTİ, ÇEVRİMDIŞI MOD, KARANLIK MOD (2026-12-12)
- Seviye testi uygulamaya bağlandı: sonuç A1–B2 olarak kaydedilir, "Bugünkü çalışma" önerilen dersten başlar
  (A1→1, A2→4/11, B1→17/24, B2→31). Ana ekranda "Seviyen" etiketi; istersen 1. dersten başlamaya dönülebilir.
- Çevrimdışı mod: ares-admin-sw.js artık önce internetten yükleyip internet yoksa son kopyayı açıyor
  (güncellemeler eskisi gibi hemen gelir). Daha önce onaylanmış cihaz 30 gün boyunca internetsiz de açılabilir.
- HATA: index.html açılışta tüm service worker'ları siliyordu; bu, yönetici paneli bildirimlerini de kapatıyordu. Düzeltildi.
- HATA: Karanlık modda ana alan açık renkte kalıyor, sayfa başlıkları okunmuyordu. Düzeltildi.
- Dersler ekranı: atlanan dersler "Önceki dersler" altında; konuşma bölümündeki Sentence Builder → "Bağlaçla Cümle Kur".
- Language Hub ünite başlıkları ve etiketleri Türkçe ("Ünite 1 — Relationships", "Cümle Kur · Ünite 1").

ARES ENGLISH v68 — TÜRKÇE ARAYÜZ VE BİRLEŞTİRİLMİŞ BÖLÜMLER (2026-12-12)
- Arayüz Türkçe: menü, başlıklar, butonlar ve etiketler (index.html içindeki v68-i18n-and-tabs katmanı).
  Ders cümleleri, kelimeler ve alıştırma içeriği İngilizce kaldı.
- Benzer bölümler sekmeli ekranlarda toplandı:
  Tekrar → Tekrar listesi · Hata kliniği · Kelime kartları · Yanlış havuzu
  Testler → Testler · Genel değerlendirme · Seviye testi · Deneme sınavları
  Kelime Defterim → Kelime defteri · Kişisel cümleler · Kelime kalıpları · Kalıp cümleler
- Menü sadeleşti (Hata Kliniği, Kelime Kartları, Genel Değerlendirme, Seviye Testi, My English, Quizzes artık sekmelerde).
- Malta'ya özel başlıklar genel seyahat başlıklarına çevrildi ("Seyahat İngilizcesi", "Seyahat").

ARES ENGLISH v67 — SEVİYELER VE İYİLEŞTİRMELER (2026-12-12)
- Her derse seviye: A1 (1–3), A2 (4–9, 11–16), B1 (10, 17–30), B2 (31–42). Dersler ekranında seviyeye göre süzme.
- İlerleme ekranı: toplam tamamlanan ders, günlük seri ve seviye seviye ilerleme; haftalık kutular "bu hafta" olarak etiketlendi.
- Pratik ekranı: düz buton listesi yerine açıklamalı kartlar (Dikte ve Hızlı cevap eklendi).
- HATA: speaking.html telefonda sağa taşıyordu (sayfa 1.632 px genişliyordu); düzeltildi.

ARES ENGLISH v66 — YENİ TASARIM (2026-12-12)
- 42 dersin her birine konu başlığı eklendi (ör. "Edilgen yapı: yapılır, yapıldı"); ders ekranında, Dersler listesinde ve ana ekranda görünür.
- Telefonda alta sabit sekme çubuğu: Bugün · Dersler · Pratik · İlerleme.
- Üst çubuk sadeleşti: Online / Voice Command / Save kalktı (Sesli komut ve Çevrimdışı mod artık Tüm özellikler menüsünde), senkron küçük yazı.
- Ana ekran: seri sayacı, ders başlığı ve ilerleme çubuğu, "Bugün 5 dk konuş" ve "Tekrar" kartları.
- Dersler ekranı: Devam eden / Sıradakiler / Tamamlananlar listesi.
- Ders ekranı: 5 büyük adım kartı yerine ince adım çubuğu, tek "Sonraki adım" butonu, "Türkçeyi gizle" düğmesi ve ⋯ menüsü
  (favori, İngilizceyi gizle, dersi tamamla, ders testi, yazdır). Telefonda cümleler tablo yerine kart düzeninde.
- "Öğren" adımı hiçbir yere kaydırmıyordu (hedef bölüm yoktu); artık cümle listesine gider.
- 3 cümle düzeltmesi ("Computer was repaired." → "The computer was repaired." vb.); arama kutuları Türkçe.

ARES ENGLISH v65 — İÇERİK, MENÜ VE KOD TEMİZLİĞİ (2026-12-12)
- 11–42. derslerde 132 yarım/bağlamsız cümle ("On the table", "Thousands of people" gibi) doğal, tam cümlelere çevrildi;
  bu derslerin tüm cümlelerine ilk 10 dersteki gibi nokta/soru işareti eklendi. Ders ve cümle sıraları korundu.
- HATA: Derse eklenen kendi cümlelerin ve yaptığın cümle düzenlemeleri, sayfa yenilenince kayboluyor ya da başka derse
  gidiyordu (eski 60 dersten 42'ye dönüştürmeden önce uygulanıyorlardı). Artık yerinde kalıyor.
- HATA: Sade menü modunda sol menü tamamen boş görünüyordu; Bugün / Dersler / Pratik / İlerleme artık her zaman görünür.
- Kod temizliği: v49–v64 düzeltme katmanları doğrudan assets/ares-data.js'e işlendi (ares-app.js'ten ~1.600 satır silindi);
  ares-app.js içine gömülü 14 resim assets/img/ klasörüne taşındı. ares-app.js 1,5 MB → 0,87 MB, ares-data.js 438 KB → 257 KB.
- Kullanılmayan dosyalar silindi: kökteki ares.css ve ares-data.js, sw.js, assets/index.html, icon-1024.png.

ARES ENGLISH v64 — İÇERİK VE HATA DÜZELTMELERİ (2026-12-12)
- 11–42. derslerde 1.400'e yakın cümle düzeltildi: eksik artikeller (a/an/the), yazım hataları
  (red→read, teethbrush→toothbrush vb.), soru işaretleri, büyük harf, yanlış Türkçe karşılıklar.
- Kelime listesinde 83 kayıt düzeltildi (yazım hataları, yer değiştirmiş İngilizce/Türkçe kayıtlar).
- Düzeltmeler ares-app.js içinde V64_SENTENCE_FIXES / V64_WORD_FIXES olarak uygulanır; ilerleme kayıtları etkilenmez.
- Erişim servisi (Supabase CDN) yüklenemezse uygulama artık sonsuz "kontrol ediliyor" ekranında kalmıyor; Tekrar Dene gösteriyor.
- "İlk tanışma" ekranı doğrudan açıldığında oluşan çökme giderildi.
- Mobilde ders ekranı ve Vocabulary Hub'daki yatay taşma giderildi; üst çubuk butonları yan yana sarılıyor.
- speaking.html: Supabase yoksa çökme yerine uyarı; çift script id düzeltildi; favicon eklendi.
- CSS/JS önbellek sürümleri yükseltildi (ares.css?v=11, ares-app.js?v=20261212-v64).

ARES ENGLISH v49 — AUDITED CLEAN LEARNING SYSTEM

Ana uygulama: index.html
Konuşma uygulaması: speaking.html
Yayın hedefi: GitHub Pages

Bu sürüm v48 kontrolünden sonra hazırlanmıştır.
- 60 eski ders, 42 çekirdek derste korunur/birleştirilir.
- İlk 3 çekirdek derste düşük değerli A1 örnekleri ciddi biçimde azaltılmıştır.
- İlk 10 çekirdek ders daha kısa ve konuşma odaklı tutulmuştur.
- Tespit edilen doğal olmayan/yanlış İngilizce örnekleri düzeltilmiştir (open TV, respect to, avoid from, evidences, married with, in bank vb.).
- Sol menü sade yapıda korunur.
- API/Gemini, scenario memory, My Mistakes bağlantısı ve konuşma raporları korunur.
- Service worker cache sürümü v49'a yükseltilmiştir.
- Sidebar üst bilgisi 42 çekirdek ders olarak düzeltilmiştir.

Not: manifest-v60.webmanifest ve ikon dosya adları PWA geriye dönük uyumluluğu için değiştirilmemiştir.
AI özellikleri internet gerektirir. Statik dersler ve önbelleğe alınmış ekranlar offline açılabilir.
