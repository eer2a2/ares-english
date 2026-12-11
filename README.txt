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
