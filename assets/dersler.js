/* Ares English — 60 günlük programın günlük dersi (v79)
   Her gün: 5 yeni kelime + 1 gramer konusu (3 cümle kurma). 20 konu × 3 çalışma = 60 gün, 12 yer × 25 kelime = 300 kelime.
   G: konu → {t:başlık, n:kısa açıklama, ex:[[örnek, Türkçesi]×3], q:[3 çalışma × 3 soru: [Türkçesi, cevap, ...diğer doğru cevaplar]], ai:Ares'e verilen odak}
   PLAN: 60 günün gramer sırası. W: yer → 5 tur × 5 kelime ("kelime|Türkçesi|örnek cümle"). */
(function(){
  const G={
  ps:{t:'Geniş zaman',n:'Alışkanlıklar ve genel gerçekler için kullanılır. He / she / it ile fiile -s gelir. Olumsuzda don’t / doesn’t kullanılır ve fiil yalın kalır.',ai:'present simple for habits and facts',
    ex:[['I work in Ankara.','Ankara’da çalışıyorum.'],['She works at home.','O evde çalışıyor.'],['He doesn’t eat meat.','O et yemez.']],
    q:[[['Her sabah kahve içerim.','I drink coffee every morning.','Every morning I drink coffee.','I have coffee every morning.'],['Kardeşim (erkek) İstanbul’da yaşıyor.','My brother lives in Istanbul.'],['Televizyon izlemem.','I don’t watch TV.','I don’t watch television.']],
       [['O (kadın) her gün yürür.','She walks every day.','Every day she walks.'],['Dükkân dokuzda açılır.','The shop opens at nine.','The store opens at nine.','The shop opens at nine o’clock.'],['Babam araba kullanmaz.','My father doesn’t drive.','My dad doesn’t drive.','My father doesn’t drive a car.']],
       [['Genelde yedide kalkarım.','I usually get up at seven.','I usually wake up at seven.','I usually get up at seven o’clock.'],['Arkadaşım bir otelde çalışıyor.','My friend works in a hotel.','My friend works at a hotel.'],['O (erkek) İngilizce konuşmaz.','He doesn’t speak English.']]]},
  q:{t:'Soru kurma',n:'Soru sırası: soru kelimesi + do / does + kişi + yalın fiil. “Be” fiilinde do kullanılmaz: Where are you from?',ai:'he should ASK you questions with do/does and question words; leave room for his questions',
    ex:[['Where do you live?','Nerede yaşıyorsun?'],['What does she do?','O ne iş yapıyor?'],['Do you like coffee?','Kahve sever misin?']],
    q:[[['Nerede çalışıyorsun?','Where do you work?'],['Müzik sever misin?','Do you like music?'],['Nerelisin?','Where are you from?']],
       [['Ders kaçta başlıyor?','What time does the lesson start?','When does the lesson start?','What time does the class start?','When does the class start?'],['O (kadın) burada mı yaşıyor?','Does she live here?'],['Bu ne kadar?','How much is this?','How much is it?','How much does this cost?']],
       [['Neden İngilizce öğreniyorsun?','Why are you learning English?','Why do you learn English?'],['Kız kardeşin ne iş yapıyor?','What does your sister do?'],['Hafta sonları ne yaparsın?','What do you do at weekends?','What do you do on weekends?','What do you do at the weekend?']]]},
  like:{t:'Would like / want to',n:'“I’d like…” kibarca istemek içindir. Ardından isim ya da “to + fiil” gelir: I’d like a tea. / I’d like to pay.',ai:'"I\'d like …" and "I\'d like to …" for polite requests and wishes',
    ex:[['I’d like a glass of water.','Bir bardak su istiyorum.'],['I’d like to pay, please.','Ödemek istiyorum, lütfen.'],['Would you like some tea?','Çay ister misin?']],
    q:[[['Bir sandviç istiyorum, lütfen. (would like)','I’d like a sandwich, please.'],['Seninle tanışmak isterim.','I’d like to meet you.'],['Kahve ister misin?','Would you like some coffee?','Would you like a coffee?','Would you like coffee?']],
       [['Bir masa ayırtmak istiyorum.','I’d like to book a table.','I’d like to reserve a table.'],['Ne içmek istersiniz?','What would you like to drink?'],['Bunu denemek istiyorum.','I’d like to try this.','I’d like to try this on.','I’d like to try it.']],
       [['Bir gün Londra’ya gitmek isterim.','I’d like to go to London one day.','One day I’d like to go to London.','I’d like to visit London one day.'],['Bizimle gelmek ister misin?','Would you like to come with us?'],['Pencere kenarı bir koltuk istiyorum.','I’d like a window seat.']]]},
  count:{t:'Much, many, a lot of',n:'Sayılabilen isimlerle many (many bags), sayılamayanlarla much (much money) kullanılır. Olumlu cümlede ikisi için de “a lot of” en doğalıdır.',ai:'how much / how many / a lot of / a few / a little',
    ex:[['How many eggs do we need?','Kaç yumurtaya ihtiyacımız var?'],['How much time do we have?','Ne kadar vaktimiz var?'],['I have a lot of work.','Çok işim var.']],
    q:[[['Kaç elma istiyorsun?','How many apples do you want?','How many apples would you like?'],['Çok param yok.','I don’t have much money.','I don’t have a lot of money.'],['Çok arkadaşım var.','I have a lot of friends.','I have many friends.']],
       [['Kaç bavulunuz var?','How many suitcases do you have?','How many bags do you have?'],['Ne kadar süte ihtiyacımız var?','How much milk do we need?'],['Burada çok insan var.','There are a lot of people here.','There are many people here.']],
       [['Biraz vaktim var. (a little)','I have a little time.'],['Birkaç sorum var. (a few)','I have a few questions.'],['Kaç gün kalacaksın?','How many days will you stay?','How many days are you going to stay?','How many days are you staying?']]]},
  can:{t:'Can ve could ile rica',n:'“Can I…?” izin ister, “Could you…?” karşı taraftan kibarca bir şey ister. Ardından yalın fiil gelir, “to” gelmez.',ai:'polite requests with "Can I …?" and "Could you …?"',
    ex:[['Can I sit here?','Buraya oturabilir miyim?'],['Could you help me?','Bana yardım edebilir misiniz?'],['I can’t hear you.','Seni duyamıyorum.']],
    q:[[['Menüyü alabilir miyim?','Can I have the menu?','Can I have the menu, please?','Could I have the menu, please?','Can I get the menu?'],['Tekrar edebilir misiniz?','Could you repeat that?','Could you repeat that, please?','Could you say that again?','Can you repeat that?'],['Yüzemem. (yüzme bilmiyorum)','I can’t swim.']],
       [['Pencereyi açabilir misiniz?','Could you open the window?','Could you open the window, please?','Can you open the window?'],['Burada fotoğraf çekebilir miyim?','Can I take a photo here?','Can I take photos here?','Can I take pictures here?'],['Anahtarımı bulamıyorum.','I can’t find my key.','I can’t find my keys.']],
       [['Bana yolu gösterebilir misiniz?','Could you show me the way?','Can you show me the way?'],['Telefonunuzu kullanabilir miyim?','Can I use your phone?','Could I use your phone?'],['Biraz İngilizce konuşabiliyorum.','I can speak a little English.','I can speak some English.']]]},
  art:{t:'A, an, the, some, any',n:'Bir şeyden ilk kez söz ederken a / an, hangisi olduğu belliyse the. Çoğul ve sayılamayanlarda olumlu cümlede some, olumsuz ve soruda any.',ai:'a / an / the / some / any',
    ex:[['I have a dog. The dog is black.','Bir köpeğim var. Köpek siyah.'],['I need some bread.','Biraz ekmeğe ihtiyacım var.'],['There isn’t any milk.','Hiç süt yok.']],
    q:[[['Bir şemsiyeye ihtiyacım var.','I need an umbrella.'],['Biraz peynir almak istiyorum.','I want to buy some cheese.','I’d like to buy some cheese.'],['Hiç sorunuz var mı?','Do you have any questions?']],
       [['O (erkek) bir mühendis.','He is an engineer.'],['Banyo nerede?','Where is the bathroom?','Where is the toilet?'],['Hiç nakdim yok.','I don’t have any cash.']],
       [['Kapıyı kapatır mısın? (could)','Could you close the door?','Could you close the door, please?'],['Bir saat bekledim.','I waited for an hour.','I waited an hour.'],['Buzdolabında biraz su var.','There is some water in the fridge.']]]},
  past:{t:'Geçmiş zaman',n:'Bitmiş olaylar için. Düzenli fiillere -ed gelir (worked), sık kullanılanların çoğu düzensizdir: go → went, have → had, see → saw.',ai:'past simple: what he did yesterday, last week, last year',
    ex:[['I went to the cinema yesterday.','Dün sinemaya gittim.'],['We had dinner at eight.','Sekizde akşam yemeği yedik.'],['She called me last night.','Dün gece beni aradı.']],
    q:[[['Dün evde kaldım.','I stayed at home yesterday.','Yesterday I stayed at home.','I stayed home yesterday.','Yesterday I stayed home.'],['Geçen hafta bir kitap aldım.','I bought a book last week.','Last week I bought a book.'],['İyi bir film izledik.','We watched a good film.','We watched a good movie.','We saw a good film.','We saw a good movie.']],
       [['Bu sabah otobüsü kaçırdım.','I missed the bus this morning.','This morning I missed the bus.'],['İşe arabayla gittim. (geçmiş)','I went to work by car.','I drove to work.'],['O (kadın) bana yardım etti.','She helped me.']],
       [['Geçen yaz İzmir’e gittik.','We went to Izmir last summer.','Last summer we went to Izmir.'],['Orada eski bir arkadaşımı gördüm.','I saw an old friend there.','There I saw an old friend.'],['Çok güzel vakit geçirdim.','I had a great time.','I had a very good time.','I had a really good time.']]]},
  prep:{t:'In, on, at',n:'Zaman: at seven, on Monday, in May. Yer: at the station (nokta), on the table (üstünde), in the bag (içinde).',ai:'prepositions of time and place: in, on, at, next to',
    ex:[['The meeting is on Monday at ten.','Toplantı pazartesi onda.'],['My keys are in my bag.','Anahtarlarım çantamda.'],['I was born in May.','Mayısta doğdum.']],
    q:[[['Cuma günü görüşürüz.','See you on Friday.'],['Ders dokuzda başlıyor.','The lesson starts at nine.','The class starts at nine.','The lesson starts at nine o’clock.'],['Süt buzdolabında.','The milk is in the fridge.']],
       [['Otobüs durağındayım.','I am at the bus stop.'],['Telefonun masanın üstünde.','Your phone is on the table.'],['Yazın denize gideriz.','In summer we go to the seaside.','We go to the seaside in summer.','In the summer we go to the seaside.','We go to the seaside in the summer.']],
       [['Banka otelin yanında.','The bank is next to the hotel.'],['Akşam evdeyim.','I am at home in the evening.','In the evening I am at home.'],['Hafta sonu ne yapıyorsun? (şu an planın)','What are you doing at the weekend?','What are you doing on the weekend?','What are you doing this weekend?']]]},
  going:{t:'Going to ile plan',n:'Önceden verdiğin kararlar için: am / is / are + going to + yalın fiil.',ai:'"going to" for plans',
    ex:[['I’m going to call him tonight.','Onu bu akşam arayacağım.'],['We’re going to stay for a week.','Bir hafta kalacağız.'],['Are you going to come?','Gelecek misin?']],
    q:[[['Yarın kitap okuyacağım.','I am going to read a book tomorrow.','Tomorrow I am going to read a book.','I am going to read tomorrow.'],['Biz pizza yapacağız.','We are going to make pizza.','We are going to make a pizza.'],['Ne alacaksın? (satın)','What are you going to buy?']],
       [['Yeni bir telefon alacağım.','I am going to buy a new phone.'],['O (kadın) bizimle gelmeyecek.','She is not going to come with us.'],['Nerede kalacaksın?','Where are you going to stay?']],
       [['Gelecek yıl Fransa’yı ziyaret edeceğim.','I am going to visit France next year.','Next year I am going to visit France.'],['Bu hafta sonu dinleneceğiz.','We are going to rest this weekend.','This weekend we are going to rest.','We are going to relax this weekend.'],['Onu görecek misin? (erkek)','Are you going to see him?']]]},
  pc:{t:'Şimdiki zaman',n:'Şu anda olanlar için: am / is / are + fiil-ing. Know, want, like, need gibi fiiller genelde -ing almaz: “I want”, “I’m wanting” değil.',ai:'present continuous for things happening now',
    ex:[['I’m looking for my bag.','Çantamı arıyorum.'],['It’s raining.','Yağmur yağıyor.'],['What are you doing?','Ne yapıyorsun?']],
    q:[[['Otobüs bekliyorum.','I am waiting for the bus.','I am waiting for a bus.'],['O (erkek) şimdi çalışıyor.','He is working now.','He is working right now.','Now he is working.'],['Sadece bakıyorum. (mağazada)','I am just looking.']],
       [['Eczane arıyorum.','I am looking for a pharmacy.'],['Bir otelde kalıyoruz.','We are staying at a hotel.','We are staying in a hotel.'],['Beni dinliyor musun?','Are you listening to me?']],
       [['Yağmur yağmıyor.','It is not raining.'],['Bir arkadaşla konuşuyorum.','I am talking to a friend.','I am talking with a friend.','I am speaking to a friend.','I am speaking with a friend.'],['Nereye gidiyorsun?','Where are you going?']]]},
  pastq:{t:'Did ve didn’t',n:'Geçmiş zamanda soru ve olumsuz did ile yapılır, fiil yalın hâline döner: “Did you go?”, “I didn’t go.” (went değil)',ai:'past questions and negatives with did / didn\'t',
    ex:[['Did you sleep well?','İyi uyudun mu?'],['I didn’t see the sign.','Tabelayı görmedim.'],['Where did you buy it?','Onu nereden aldın?']],
    q:[[['Dün çalıştın mı?','Did you work yesterday?'],['Onu anlamadım.','I didn’t understand it.','I didn’t understand that.','I didn’t get it.'],['Dün gece ne yaptın?','What did you do last night?']],
       [['Bunu ben sipariş etmedim.','I didn’t order this.','I didn’t order that.'],['Nereye gittin?','Where did you go?'],['Filmi beğendin mi?','Did you like the film?','Did you like the movie?','Did you enjoy the film?','Did you enjoy the movie?']],
       [['Bugün kahvaltı yapmadım.','I didn’t have breakfast today.','Today I didn’t have breakfast.','I didn’t eat breakfast today.'],['Ne zaman geldin? (vardın)','When did you arrive?','When did you come?','When did you get here?'],['Onu (kadın) aradın mı?','Did you call her?']]]},
  conn:{t:'Because, so, but',n:'Cevabını uzatmanın en kolay yolu: because sebep, so sonuç, but karşıtlık bildirir.',ai:'longer answers joined with because, so and but; ask "why?" often',
    ex:[['I’m tired because I worked late.','Yorgunum çünkü geç saate kadar çalıştım.'],['It was cold, so I stayed in.','Hava soğuktu, bu yüzden içeride kaldım.'],['I like tea, but I prefer coffee.','Çay severim ama kahveyi tercih ederim.']],
    q:[[['Üşüyorum çünkü pencere açık.','I am cold because the window is open.'],['Açtım, bu yüzden bir sandviç yedim.','I was hungry, so I ate a sandwich.','I was hungry, so I had a sandwich.'],['Küçük ama güzel.','It is small but nice.','It is small but beautiful.']],
       [['İngilizce öğreniyorum çünkü seyahat etmek istiyorum.','I am learning English because I want to travel.'],['Geç kaldım, bu yüzden taksiye bindim.','I was late, so I took a taxi.'],['Onu beğendim ama çok pahalı.','I like it, but it is too expensive.','I liked it, but it is too expensive.','I like it, but it is very expensive.']],
       [['Tren iptal edildi, bu yüzden otobüse bindim.','The train was cancelled, so I took the bus.','The train was cancelled, so I took a bus.'],['Gelemem çünkü çalışıyorum.','I can’t come because I am working.'],['Otel eskiydi ama temizdi.','The hotel was old but clean.','The hotel was old, but it was clean.']]]},
  comp:{t:'Karşılaştırma',n:'Kısa sıfatlara -er (cheaper), uzunlara more (more expensive) gelir, sonra than. En üstünlük: the cheapest, the most expensive. Good → better → the best.',ai:'comparatives and superlatives: cheaper than, more expensive, the best',
    ex:[['This one is cheaper than that one.','Bu ondan daha ucuz.'],['The train is more comfortable.','Tren daha rahat.'],['It’s the best café in town.','Şehrin en iyi kafesi.']],
    q:[[['Bu ceket daha büyük.','This jacket is bigger.'],['Mavi olan kırmızıdan daha pahalı.','The blue one is more expensive than the red one.'],['Bu en ucuzu mu?','Is this the cheapest?','Is this the cheapest one?']],
       [['Bu oda daha sessiz.','This room is quieter.','This room is more quiet.'],['Tren otobüsten daha hızlı.','The train is faster than the bus.','Trains are faster than buses.'],['Bugün daha iyi hissediyorum.','I feel better today.','I am feeling better today.','Today I feel better.']],
       [['Bugün dünden daha sıcak.','Today is hotter than yesterday.','It is hotter today than yesterday.','Today is warmer than yesterday.'],['En yakın eczane nerede?','Where is the nearest pharmacy?','Where is the closest pharmacy?'],['Konuşmak yazmaktan daha zor.','Speaking is more difficult than writing.','Speaking is harder than writing.']]]},
  should:{t:'Should ile öneri',n:'Tavsiye verirken ve isterken kullanılır: should + yalın fiil. Sorusu: Should I…? / What should I…?',ai:'giving and asking for advice with should',
    ex:[['You should see a doctor.','Bir doktora görünmelisin.'],['What should I do?','Ne yapmalıyım?'],['You shouldn’t drive now.','Şimdi araba kullanmamalısın.']],
    q:[[['Dinlenmelisin.','You should rest.','You should relax.','You should get some rest.'],['Hangi otobüse binmeliyim?','Which bus should I take?'],['Çok fazla kahve içmemelisin.','You shouldn’t drink too much coffee.']],
       [['Bunu denemelisin.','You should try this.','You should try it.'],['Nerede beklemeliyim?','Where should I wait?'],['Geç kalmamalıyız.','We shouldn’t be late.']],
       [['Eczacıya sormalısın.','You should ask the pharmacist.','You should ask a pharmacist.'],['Ne giymeliyim?','What should I wear?'],['Erken gelmeliyiz. (varmak)','We should arrive early.','We should come early.','We should get there early.']]]},
  haveto:{t:'Have to, need to',n:'Zorunluluk: have to / has to + fiil. “Don’t have to” yasak değildir, gerek yok demektir.',ai:'obligation with have to, need to and don\'t have to',
    ex:[['I have to get up early.','Erken kalkmam gerekiyor.'],['She has to work today.','Bugün çalışması gerekiyor.'],['You don’t have to pay.','Ödemene gerek yok.']],
    q:[[['Şimdi gitmem gerekiyor.','I have to go now.','I need to go now.','I have to leave now.'],['Beklemem gerekiyor mu?','Do I have to wait?','Do I need to wait?'],['Nakit ödemene gerek yok.','You don’t have to pay in cash.','You don’t need to pay in cash.','You don’t have to pay cash.']],
       [['O (erkek) yarın çalışmak zorunda.','He has to work tomorrow.','Tomorrow he has to work.','He needs to work tomorrow.'],['Bir form doldurmam gerekiyor mu?','Do I have to fill in a form?','Do I need to fill in a form?','Do I have to fill out a form?'],['Acele etmemize gerek yok.','We don’t have to hurry.','We don’t need to hurry.']],
       [['Treni değiştirmem gerekiyor.','I have to change trains.','I need to change trains.'],['Ne zaman çıkış yapmamız gerekiyor? (otel)','When do we have to check out?','When do we need to check out?','What time do we have to check out?'],['Doktora gitmem gerekti.','I had to go to the doctor.','I had to see a doctor.','I needed to see a doctor.']]]},
  will:{t:'Will ile anlık karar',n:'Konuşurken o an verdiğin kararlar, sözler ve tahminler için: will + yalın fiil. Kısa hâli I’ll. Önceden planladıysan going to.',ai:'"I\'ll …" for quick decisions, offers and promises',
    ex:[['I’ll have the soup.','Ben çorba alayım.'],['I’ll help you.','Sana yardım ederim.'],['It won’t take long.','Uzun sürmez.']],
    q:[[['Bunu alayım. (satın alma kararı)','I’ll take it.','I’ll take this.','I’ll take this one.'],['Seni sonra ararım.','I’ll call you later.'],['Geç kalmayacağım.','I won’t be late.']],
       [['Burada beklerim.','I’ll wait here.'],['Merak etme, sana yardım ederim.','Don’t worry, I’ll help you.'],['Sanırım yarın yağmur yağacak.','I think it will rain tomorrow.']],
       [['Ben balık alayım. (restoranda)','I’ll have the fish.','I’ll have fish.'],['Üçte geri gelirim.','I’ll come back at three.','I’ll be back at three.'],['Uzun sürmez.','It won’t take long.','It won’t take a long time.']]]},
  freq:{t:'Ne sıklıkta?',n:'Always, usually, often, sometimes, never fiilden önce, “be” fiilinden sonra gelir. Once a week, twice a month cümle sonunda durur.',ai:'how often: always, usually, often, sometimes, never, once a week',
    ex:[['I usually have tea for breakfast.','Kahvaltıda genelde çay içerim.'],['He is never late.','O hiç geç kalmaz.'],['I go to the gym twice a week.','Haftada iki kez spor salonuna giderim.']],
    q:[[['Bazen kitap okurum.','I sometimes read books.','Sometimes I read books.','I sometimes read.','Sometimes I read.','I sometimes read a book.','Sometimes I read a book.'],['Ne sıklıkta yüzersin?','How often do you swim?','How often do you go swimming?'],['Haftada bir kez futbol oynarım.','I play football once a week.','I play soccer once a week.']],
       [['Her zaman aynı şeyi sipariş ederim.','I always order the same thing.'],['Nadiren et yerim. (rarely)','I rarely eat meat.'],['O (kadın) genelde meşguldür.','She is usually busy.']],
       [['Asla uçakla seyahat etmem.','I never travel by plane.','I never fly.'],['Ayda iki kez ailemi ziyaret ederim.','I visit my family twice a month.'],['Sık sık buraya gelir misin?','Do you often come here?','Do you come here often?']]]},
  pp:{t:'Have you ever…?',n:'Zamanını söylemeden deneyimden bahsederken: have / has + fiilin 3. hâli. Ne zaman olduğu belliyse geçmiş zaman: I went there in 2020.',ai:'present perfect for experience: Have you ever …? I\'ve never …',
    ex:[['Have you ever been to Italy?','Hiç İtalya’da bulundun mu?'],['I’ve never eaten sushi.','Hiç suşi yemedim.'],['I’ve lost my passport.','Pasaportumu kaybettim.']],
    q:[[['Hiç Londra’da bulundun mu?','Have you ever been to London?'],['Bu filmi gördüm.','I have seen this film.','I have seen this movie.'],['Hiç uçağa binmedim.','I have never been on a plane.','I have never flown.','I have never taken a plane.']],
       [['Anahtarımı kaybettim.','I have lost my key.','I have lost my keys.'],['Hiç Türk yemeği yedin mi?','Have you ever eaten Turkish food?','Have you ever had Turkish food?','Have you ever tried Turkish food?'],['Buraya daha önce hiç gelmedim.','I have never been here before.','I have never come here before.']],
       [['İki kez İspanya’da bulundum.','I have been to Spain twice.'],['Henüz bitirmedim.','I haven’t finished yet.'],['Hiç trenle seyahat ettin mi?','Have you ever travelled by train?','Have you ever traveled by train?']]]},
  pastc:{t:'Geçmişte sürüyordu',n:'Bir şey olurken arka planda süren eylem: was / were + fiil-ing. Araya giren olay geçmiş zamanla söylenir.',ai:'past continuous for telling what was happening: "I was …ing when …"',
    ex:[['I was sleeping when you called.','Sen aradığında uyuyordum.'],['It was raining.','Yağmur yağıyordu.'],['What were you doing?','Ne yapıyordun?']],
    q:[[['Dün gece sekizde televizyon izliyordum.','I was watching TV at eight last night.','I was watching television at eight last night.','Last night at eight I was watching TV.','At eight last night I was watching TV.'],['Pencerenin yanında oturuyorduk.','We were sitting near the window.','We were sitting by the window.','We were sitting next to the window.'],['Sen aradığında yemek yapıyordum.','I was cooking when you called.','When you called, I was cooking.']],
       [['Ağır bir kutu taşıyordum.','I was carrying a heavy box.'],['Yağmur yağıyordu, bu yüzden evde kaldık.','It was raining, so we stayed at home.','It was raining, so we stayed home.'],['Ne yapıyordun?','What were you doing?']],
       [['Eski bir arkadaşımla karşılaştığımda yürüyordum. (meet)','I was walking when I met an old friend.','When I met an old friend, I was walking.'],['O (kadın) otobüs bekliyordu.','She was waiting for the bus.','She was waiting for a bus.'],['Çalışmıyordum.','I wasn’t working.']]]},
  if1:{t:'If ile koşul',n:'Olabilecek durumlar için: If + geniş zaman, will + fiil. If tarafında will kullanılmaz.',ai:'first conditional: "If …, I\'ll …"',
    ex:[['If it rains, I’ll take a taxi.','Yağmur yağarsa taksiye binerim.'],['If you’re free, we’ll meet tomorrow.','Boşsan yarın buluşuruz.'],['I’ll call you if I’m late.','Gecikirsem seni ararım.']],
    q:[[['Vaktim olursa gelirim.','If I have time, I’ll come.','I’ll come if I have time.'],['Çok pahalıysa almam.','If it is too expensive, I won’t buy it.','I won’t buy it if it is too expensive.','If it is very expensive, I won’t buy it.'],['Geç kalırsan beklerim.','If you are late, I’ll wait.','I’ll wait if you are late.']],
       [['Treni kaçırırsam otobüse binerim.','If I miss the train, I’ll take the bus.','I’ll take the bus if I miss the train.','If I miss the train, I’ll take a bus.'],['Yardıma ihtiyacın olursa beni ara.','If you need help, call me.','Call me if you need help.'],['Hava güzel olursa yürürüz.','If the weather is nice, we’ll walk.','We’ll walk if the weather is nice.','If the weather is good, we’ll walk.']],
       [['Acele edersek yetişiriz. (catch it)','If we hurry, we’ll catch it.','We’ll catch it if we hurry.'],['Beğenmezsem iade ederim. (return it)','If I don’t like it, I’ll return it.','I’ll return it if I don’t like it.'],['Her gün çalışırsam daha iyi konuşurum.','If I study every day, I’ll speak better.','I’ll speak better if I study every day.','If I practise every day, I’ll speak better.']]]}
  };
  const PLAN=('ps q like count can art past prep going pc pastq ps '+
    'q past conn can like comp should prep going haveto will pastq '+
    'freq conn pc count art comp pp haveto will freq q going '+
    'past pp comp pastq will pastc pastc prep pp like freq pastc '+
    'should haveto if1 should conn if1 can if1 art count pc ps').split(' ');
  const W={
  socialising:`introduce|tanıştırmak|Let me introduce my friend.
neighbour|komşu|My neighbour is very friendly.
colleague|iş arkadaşı|She is my colleague from work.
single|bekâr|I’m single.
nice|hoş, iyi|It was nice to meet you.
pronounce|telaffuz etmek|How do you pronounce your name?
mean|anlamına gelmek|What does this word mean?
spell|harf harf söylemek|Could you spell your name?
nearby|yakında|Do you live nearby?
mistake|hata|Sorry, my mistake.
relaxing|dinlendirici|Fishing is very relaxing.
free time|boş zaman|What do you do in your free time?
be interested in|ile ilgilenmek|I’m interested in history.
together|birlikte|We play chess together.
spend time|vakit geçirmek|I spend time with my family.
stay up late|geç saate kadar uyanık kalmak|I stayed up late on Saturday.
guest|misafir|We had guests last weekend.
walk around|gezinmek|We walked around the city.
boring|sıkıcı|The film was a bit boring.
look forward to|dört gözle beklemek|I look forward to the holiday.
invite|davet etmek|Thank you for inviting me.
busy|meşgul|I’m busy tonight.
instead|onun yerine|Can we meet on Friday instead?
unfortunately|ne yazık ki|Unfortunately, I can’t come.
suggest|önermek|Can I suggest another day?`,
  school:`goal|hedef|My goal is to speak well.
improve|geliştirmek|I want to improve my English.
beginner|başlangıç seviyesinde kişi|I’m not a beginner.
classmate|sınıf arkadaşı|My classmates are from Spain.
notebook|defter|I write new words in my notebook.
late|geç|Sorry, I’m late.
miss|kaçırmak|I missed the bus.
traffic|trafik|There was a lot of traffic.
exercise|alıştırma|We are doing exercise three.
join|katılmak|Can I join your group?
difficult|zor|Listening is difficult for me.
practise|pratik yapmak|I practise every day.
confident|kendinden emin|I want to feel confident.
fluent|akıcı|I want to be fluent.
shy|çekingen|I’m a little shy when I speak.
remember|hatırlamak|I can’t remember the word.
forget|unutmak|I forget new words quickly.
useful|faydalı|This lesson was useful.
progress|ilerleme|I can see my progress.
review|tekrar etmek, gözden geçirmek|I review my notes on Sunday.
level|seviye|What is my level?
change|değiştirmek|I’d like to change my class.
explain|açıklamak|Could you explain it again?
reason|sebep|What is the reason?
possible|mümkün|Is it possible to start tomorrow?`,
  cafe:`order|sipariş etmek|Are you ready to order?
size|boy|What size would you like?
hot|sıcak|I’d like something hot.
receipt|fiş|Can I have the receipt?
cash|nakit|Can I pay in cash?
wrong|yanlış|This is the wrong drink.
actually|aslında|Actually, I asked for coffee.
cold|soğuk|My soup is cold.
apologise|özür dilemek|I apologise for the mistake.
again|tekrar|Could you make it again?
both|her ikisi|Both drinks are for me.
without|-sız, olmadan|A tea without sugar, please.
sweet|tatlı|It’s too sweet for me.
share|paylaşmak|We’re going to share the cake.
tray|tepsi|Could I have a tray?
strong|sert, güçlü|The coffee is very strong.
taste|tadı olmak|It tastes good.
try|denemek|I’d like to try this one.
different|farklı|I want something different.
favourite|en sevilen|This is my favourite café.
leave|bırakmak, unutmak|I left my bag here.
find|bulmak|Did you find a phone?
inside|içinde|My wallet was inside.
leather|deri|It’s a brown leather bag.
lucky|şanslı|I’m so lucky!`,
  supermarket:`aisle|reyon koridoru|It’s in aisle five.
shelf|raf|It’s on the top shelf.
basket|sepet|I need a basket.
on offer|indirimde|Is this on offer?
trolley|market arabası|Where are the trolleys?
sold out|tükenmiş|The bread is sold out.
similar|benzer|I need something similar.
fresh|taze|Is the fish fresh?
brand|marka|Which brand is better?
available|mevcut|It will be available tomorrow.
ingredient|malzeme|What ingredients do you need?
enough|yeterli|Is this enough for four people?
recipe|yemek tarifi|It’s an easy recipe.
cook|yemek pişirmek|I’m cooking dinner tonight.
healthy|sağlıklı|I want something healthy.
packet|paket|It was in a small packet.
look like|-e benzemek|What does it look like?
colour|renk|What colour was the box?
glass jar|cam kavanoz|It was in a glass jar.
recognise|tanımak|I’ll recognise it if I see it.
price|fiyat|The price is wrong.
check|kontrol etmek|Could you check the price?
refund|para iadesi|I’d like a refund.
difference|fark|There is a small difference.
label|etiket|The label says two pounds.`,
  restaurant:`starter|başlangıç yemeği|I’ll have soup as a starter.
main course|ana yemek|What’s your main course?
dessert|tatlı|Would you like a dessert?
bill|hesap|Can I have the bill, please?
tip|bahşiş|I left a tip.
spicy|acı|I can’t eat spicy food.
vegetarian|vejetaryen|Is this dish vegetarian?
recommend|tavsiye etmek|What do you recommend?
fried|kızarmış|I don’t want fried food.
side dish|yan yemek|It comes with a side dish.
traditional|geleneksel|It’s a traditional dish.
boil|haşlamak, kaynatmak|You boil the meat first.
bake|fırında pişirmek|We bake it in the oven.
delicious|çok lezzetli|It’s simple but delicious.
famous|ünlü|My city is famous for this food.
reservation|rezervasyon|I have a reservation for eight.
fully booked|tamamen dolu|We are fully booked tonight.
outside|dışarıda|Can we sit outside?
earlier|daha erken|Do you have an earlier time?
confirm|onaylamak|I’d like to confirm my booking.
extra|fazladan|There is an extra drink here.
total|toplam|The total is wrong.
add|eklemek|Did you add the service?
manager|müdür|Can I speak to the manager?
correct|düzeltmek|Could you correct it, please?`,
  shopping:`try on|üzerinde denemek|Can I try this on?
fitting room|deneme kabini|Where is the fitting room?
sale|indirim|Is there a sale today?
cheap|ucuz|It’s cheap and good.
sleeve|kol (giysi)|I want a shirt with long sleeves.
tight|dar|These trousers are too tight.
loose|bol|This jacket is a bit loose.
fit|bedenine olmak|It doesn’t fit me.
in stock|stokta|Do you have it in stock?
pair|çift|I need a pair of shoes.
gift|hediye|It’s a gift for my mother.
wrap|paketlemek|Could you wrap it, please?
budget|bütçe|My budget is fifty pounds.
simple|sade|She likes simple things.
silver|gümüş|I’m looking for a silver ring.
wedding|düğün|I’m going to a wedding.
suit|takım elbise|I need a dark suit.
tie|kravat|Does this tie match?
wear|giymek|What did you wear last time?
elegant|şık|It looks very elegant.
return|iade etmek|I’d like to return this.
broken|bozuk, kırık|The zip is broken.
exchange|değiştirmek (ürün)|Can I exchange it?
quality|kalite|The quality is not good.
guarantee|garanti|Does it have a guarantee?`,
  pharmacy:`headache|baş ağrısı|I have a headache.
sore throat|boğaz ağrısı|She has a sore throat.
cough|öksürük|I have a bad cough.
fever|ateş|I don’t have a fever.
prescription|reçete|Do I need a prescription?
plaster|yara bandı|I need some plasters.
cut|kesik|It’s only a small cut.
clean|temizlemek|I cleaned it with water.
bandage|sargı bezi|Do you have a bandage?
hurt|acımak, ağrımak|My finger hurts.
symptom|belirti|What are the symptoms?
runny nose|burun akıntısı|He has a runny nose.
rest|dinlenmek|He should rest at home.
appointment|randevu|I’ll make an appointment.
worse|daha kötü|Is it getting worse?
back|sırt, bel|My back hurts.
pick up|yerden kaldırmak|I picked up a heavy box.
suddenly|aniden|It started suddenly.
pain|ağrı|The pain is not very strong.
better|daha iyi|I feel better today.
sun cream|güneş kremi|I’m looking for sun cream.
close|kapanmak|What time do you close?
open late|geç saate kadar açık|Is any pharmacy open late?
map|harita|Could you show me on the map?
hurry|acele etmek|I have to hurry.`,
  directions:`straight on|dümdüz|Go straight on.
corner|köşe|It’s on the corner.
traffic lights|trafik ışıkları|Turn left at the traffic lights.
opposite|karşısında|It’s opposite the bank.
cross|karşıya geçmek|Cross the street here.
closed|kapalı|The road is closed today.
another|başka bir|Is there another street?
bridge|köprü|Go over the bridge.
sign|tabela|I didn’t see the sign.
slowly|yavaşça|Please speak slowly.
roundabout|dönel kavşak|Turn right at the roundabout.
far|uzak|It’s not far from here.
between|arasında|It’s between the café and the bank.
block of flats|apartman|I live in that block of flats.
pavement|kaldırım|Walk on the pavement.
lost|kaybolmuş|I think I’m lost.
way|yol, yön|Which way did you go?
building|bina|I can see a tall building.
follow|takip etmek|Follow the signs.
towards|-e doğru|Walk towards the river.
quick|hızlı|Is there a quick way?
stop|durak|Get off at the next stop.
on time|zamanında|I need to be there on time.
traffic jam|trafik sıkışıklığı|There is a traffic jam.
direct|aktarmasız|Is there a direct bus?`,
  hotel:`check in|giriş yapmak|I’d like to check in.
key card|kart anahtar|Here is your key card.
floor|kat|My room is on the third floor.
included|dahil|Is breakfast included?
lift|asansör|Where is the lift?
ready|hazır|Is the room ready?
luggage|bagaj|Can I leave my luggage here?
wait|beklemek|I can wait in the café.
early|erken|We arrived early.
store|saklamak|Can you store my bags?
quiet|sessiz|I’d like a quiet room.
noisy|gürültülü|The street is very noisy.
view|manzara|The room has a nice view.
prefer|tercih etmek|I prefer the smaller room.
double bed|çift kişilik yatak|I need a double bed.
stay|konaklama|How was your stay?
sights|gezilecek yerler|We saw all the sights.
pack|bavul hazırlamak|I have to pack tonight.
comfortable|rahat|The bed was comfortable.
check out|çıkış yapmak|We’re going to check out at ten.
air conditioning|klima|The air conditioning is broken.
fix|tamir etmek|Can you fix it tonight?
pillow|yastık|Can I have another pillow?
towel|havlu|We need two more towels.
complain|şikâyet etmek|I’m sorry to complain.`,
  train:`one-way|tek yön|A one-way ticket, please.
return ticket|gidiş dönüş bileti|How much is a return ticket?
platform|peron|Which platform is it?
timetable|sefer tarifesi|Where is the timetable?
carriage|vagon|Which carriage is mine?
next|sonraki|When is the next train?
valid|geçerli|Is my ticket valid?
delay|gecikme|There is a long delay.
pay extra|ek ücret ödemek|Do I have to pay extra?
in advance|önceden|I bought it in advance.
journey|yolculuk|It’s a long journey.
passenger|yolcu|The train is full of passengers.
seat|koltuk|Is this seat free?
window seat|pencere kenarı|I always want a window seat.
visit|ziyaret etmek|I’m going to visit a friend.
last|sürmek|The trip lasted six hours.
coast|sahil|We travelled along the coast.
village|köy|We stayed in a small village.
amazing|harika|The food was amazing.
by car|arabayla|We went there by car.
cancel|iptal etmek|They cancelled my train.
urgent|acil|It’s urgent.
arrive|varmak|I have to arrive before five.
replacement bus|yerine konan otobüs|Is there a replacement bus?
form|form|I have to fill in a form.`,
  airport:`suitcase|bavul|My suitcase is black.
flight number|uçuş numarası|What’s your flight number?
arrive late|geç varmak|My bag arrived late.
address|adres|This is my hotel address.
describe|tarif etmek|Can you describe your bag?
gate|uçuş kapısı|Which gate is it?
connecting flight|aktarmalı uçuş|I have a connecting flight.
boarding pass|biniş kartı|Here is my boarding pass.
weather|hava durumu|The delay is because of the weather.
announcement|anons|I didn’t hear the announcement.
liquid|sıvı|There are no liquids in my bag.
laptop|dizüstü bilgisayar|I have to take out my laptop.
belt|kemer|Do I have to take off my belt?
belongings|kişisel eşyalar|These are my belongings.
sharp|keskin|I don’t have anything sharp.
abroad|yurt dışı|Have you ever lived abroad?
souvenir|hatıra eşyası|I bought some souvenirs.
experience|deneyim|It was a great experience.
tired|yorgun|I’m tired after the trip.
land|inmek (uçak)|We landed at midnight.
overweight|fazla kilolu|My suitcase is overweight.
weigh|tartmak|Could you weigh it again?
fee|ücret|How much is the fee?
take out|çıkarmak|I can take out some shoes.
hand luggage|el bagajı|This is my hand luggage.`,
  passport:`purpose|amaç|What is the purpose of your visit?
holiday|tatil|I’m here on holiday.
business|iş|It’s a business trip.
visa|vize|I have a visa.
queue|sıra, kuyruk|The queue is very long.
question|soru|I don’t understand the question.
word|kelime|I don’t know this word.
repeat|tekrarlamak|Could you repeat the question?
calm|sakin|Stay calm and speak slowly.
nervous|gergin|I’m a little nervous.
plan|plan|This is my travel plan.
first|önce|First, I’m going to London.
after that|ondan sonra|After that, I’ll go home.
alone|tek başına|I’m travelling alone.
capital|başkent|Ankara is the capital of Türkiye.
ago|önce (zaman)|I came here two years ago.
before|daha önce|I’ve been here before.
stamp|damga|There is a stamp in my passport.
relative|akraba|I visited my relatives.
country|ülke|I love this country.
booking|rezervasyon kaydı|I can show you my booking.
missing|eksik, kayıp|The address is missing.
email|e-posta|It’s in my email.
battery|pil|My battery is low.
document|belge|I have all the documents.`
  };
  const words={}; Object.keys(W).forEach(k=>{ words[k]=W[k].split('\n').map(l=>{ const p=l.split('|'); return {en:p[0].trim(),tr:p[1].trim(),ex:p[2].trim()}; }); });
  function lesson(n){
    const P=window.ARES_PROGRAM; n=Math.max(1,Math.min(60,n)); const id=PLAN[n-1], visit=PLAN.slice(0,n).filter(x=>x===id).length-1, g=G[id], pl=P.plan(n);
    return {n,g:id,title:g.t,note:g.n,ex:g.ex,ai:g.ai,visit:visit+1,q:g.q[visit].map(x=>({tr:x[0],ok:x.slice(1),g:id})),words:words[pl.scene].slice((pl.round-1)*5,pl.round*5)};
  }
  // Hataya göre tekrar: konunun en son çalışmasından iki soru
  function extra(id,seed){ const g=G[id]; if(!g) return []; const all=[].concat(...g.q); const i=(seed*2)%all.length; return [all[i],all[(i+1)%all.length]].map(x=>({tr:x[0],ok:x.slice(1),g:id,again:true})); }
  // Kısaltmalar ve noktalama cevabı yanlış yapmaz: I'm = I am, don't = do not
  function canon(s){
    s=' '+String(s||'').toLowerCase().replace(/[’`´]/g,"'").replace(/[^a-z0-9' ]/g,' ').replace(/\s+/g,' ').trim()+' ';
    [["can't",'can not'],["cannot",'can not'],["won't",'will not'],["let's",'let us']].forEach(p=>{ s=s.split(' '+p[0]+' ').join(' '+p[1]+' '); });
    s=s.replace(/n't /g,' not ').replace(/'m /g,' am ').replace(/'re /g,' are ').replace(/'ve /g,' have ').replace(/'ll /g,' will ').replace(/'d /g,' would ').replace(/ (it|he|she|that|there|what|where|who|how|this)'s /g,' $1 is ');
    s=s.replace(/ (\d{1,2}) /g,(m,d)=>' '+(['zero','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve'][+d]||d)+' ');
    return s.replace(/'/g,'').replace(/ please /g,' ').replace(/\s+/g,' ').trim();
  }
  const right=(q,said)=>q.ok.some(a=>canon(a)===canon(said));
  window.ARES_LESSONS={G,PLAN,lesson,extra,canon,right,words};
})();
