/* Ares English — Cümle Bağla (v102): 15 bağlaç, kolaydan zora. Gör → Kur → Tamamla → Söyle → Sen.
   Cümle: 'Türkçesi = parça|parça|bağlaç|parça' · Başlangıç: 'yarım cümle = son : Türkçesi / son : Türkçesi / …'
   Mikrofon, ses ve yapay zekâ isteği speaking.html'deki konuşma motorundan gelir (window.__aresKonus). */
(function(){
const C=[
{id:'and',g:0,tr:'ve',tip:'İki fikri art arda ekler.',not:'Aynı kişiyse ikincide “I” demeyebilirsin: I got up and had breakfast.',
 it:['Kalktım ve kahvaltı yaptım. = I got up|and|had|breakfast.','Çayı severim ve her sabah içerim. = I like tea|and|I drink it|every morning.','Marketten süt ve ekmek aldım. = I bought|some milk|and|some bread.','Hava güneşli ve sıcak. = The weather is|sunny|and|warm.','Eve geldim ve televizyon izledim. = I came home|and|watched|TV.','Oda temiz ve çok sessiz. = The room is|clean|and|very quiet.','Arkadaşımı aradım ve uzun konuştuk. = I called|my friend|and|we talked|for a long time.','Ankara’da yaşıyorum ve burada çalışıyorum. = I live|in Ankara|and|I work here.'],
 st:['This morning I got up and = had breakfast : kahvaltı yaptım / took a shower : duş aldım / made some coffee : kahve yaptım','At the weekend I stay at home and = watch films : film izlerim / cook dinner : yemek yaparım / read a book : kitap okurum','My city is big and = very crowded : çok kalabalık / it has nice parks : güzel parkları var / I like living here : burada yaşamayı seviyorum'],
 q:['Bu sabah art arda yaptığın iki şeyi söyle.','Kendini iki özellikle anlat.','Akşamları genelde yaptığın iki şeyi söyle.'],f:'I … and I …'},
{id:'but',g:0,tr:'ama',tip:'İkinci fikir birincinin tersini söyler.',not:'“but”tan önce kısa bir duraklama yap.',
 it:['Yorgunum ama mutluyum. = I am tired|but|I am|happy.','Otel küçük ama çok temizdi. = The hotel was|small|but|very clean.','Kahveyi severim ama akşamları içmem. = I like coffee|but|I don’t drink it|in the evening.','Onu aradım ama cevap vermedi. = I called him|but|he didn’t|answer.','İngilizce zor ama eğlenceli. = English is|difficult|but|fun.','Gelmek istiyorum ama çalışmam lazım. = I want|to come|but|I have to|work.','Restoran pahalıydı ama yemek harikaydı. = The restaurant was|expensive|but|the food|was great.','Yavaş konuşuyorum ama her gün çalışıyorum. = I speak slowly|but|I practise|every day.'],
 st:['I want to go out tonight but = I am tired : yorgunum / it is raining : yağmur yağıyor / I have to work : çalışmam lazım','I like my job but = it is stressful : stresli / I work a lot : çok çalışıyorum / it is far from home : eve uzak','My phone is old but = it works well : iyi çalışıyor / I like it : onu seviyorum / the battery is good : pili iyi'],
 q:['Sevdiğin ama bir kusuru olan bir şeyi anlat.','Yapmak istediğin ama yapamadığın bir şeyi söyle.','Kolay görünen ama zor olan bir şey söyle.'],f:'I like … but …'},
{id:'because',g:0,tr:'çünkü',tip:'Önce ne olduğunu, sonra nedenini söylersin.',not:'Yanına “so” ekleme: ikisinden biri yeter.',
 it:['Evde kaldım çünkü hastaydım. = I stayed|at home|because|I was sick.','Geç kaldım çünkü trafik vardı. = I was late|because|there was|traffic.','İngilizce öğreniyorum çünkü seyahat etmek istiyorum. = I am learning|English|because|I want|to travel.','Pencereyi kapattım çünkü hava soğuktu. = I closed|the window|because|it was cold.','Bu oteli seçtim çünkü ucuzdu. = I chose|this hotel|because|it was cheap.','Mutluyum çünkü yarın tatil. = I am happy|because|tomorrow is|a holiday.','Seni aradım çünkü yardımına ihtiyacım var. = I called you|because|I need|your help.','Taksiye bindim çünkü otobüsü kaçırdım. = I took|a taxi|because|I missed|the bus.'],
 st:['I am tired today because = I didn’t sleep well : iyi uyumadım / I worked a lot : çok çalıştım / I got up early : erken kalktım','I am learning English because = I want to travel : seyahat etmek istiyorum / I need it for work : iş için lazım / I like languages : dilleri seviyorum','I can’t come tonight because = I have to work : çalışmam lazım / I don’t feel well : iyi hissetmiyorum / my friends are coming : arkadaşlarım geliyor'],
 q:['Neden İngilizce öğreniyorsun?','Bir şehri ya da yeri neden sevdiğini söyle.','Bugün neden mutlu ya da yorgunsun?'],f:'I … because …'},
{id:'so',g:0,tr:'bu yüzden',tip:'Önce neden, sonra sonuç gelir.',not:'“because”un tersi: neden önce söylenir.',
 it:['Yorgundum, bu yüzden yattım. = I was tired,|so|I went|to bed.','Yağmur yağıyordu, bu yüzden evde kaldık. = It was raining,|so|we stayed|at home.','Otobüsü kaçırdım, bu yüzden taksiye bindim. = I missed|the bus,|so|I took|a taxi.','Acıktım, bu yüzden sandviç yaptım. = I was hungry,|so|I made|a sandwich.','Erken kalkmam lazım, bu yüzden dışarı çıkamam. = I have to|get up early,|so|I can’t|go out.','Kafe doluydu, bu yüzden dışarıda oturduk. = The café|was full,|so|we sat|outside.','Onu anlamadım, bu yüzden tekrar sordum. = I didn’t|understand him,|so|I asked|again.','Hava güzel, bu yüzden yürüyorum. = The weather|is nice,|so|I am|walking.'],
 st:['It was very cold, so = I stayed at home : evde kaldım / I wore my coat : paltomu giydim / I made some tea : çay yaptım','I was hungry, so = I ordered a pizza : pizza söyledim / I cooked dinner : yemek yaptım / I went to a restaurant : restorana gittim','I don’t work tomorrow, so = I can sleep late : geç kalkabilirim / I will meet my friends : arkadaşlarımla buluşacağım / I can go out tonight : bu gece çıkabilirim'],
 q:['Bu hafta bir sorun yaşadın mı, bu yüzden ne yaptın?','Hava nasıl, bu yüzden bugün ne yapacaksın?','İngilizceni geliştirmek istiyorsun, bu yüzden ne yapıyorsun?'],f:'…, so I …'},
{id:'when',g:1,tr:'-ince / -dığı zaman',tip:'Bir şey olduğunda ne olduğunu anlatır.',not:'Gelecekten söz ederken de “when I get home” denir, “when I will” denmez.',
 it:['Eve gelince duş alırım. = When|I get home,|I take|a shower.','Yorgun olunca müzik dinlerim. = When|I am tired,|I listen|to music.','Yağmur yağınca evde kalırım. = When|it rains,|I stay|at home.','Çocukken İzmir’de yaşıyordum. = When|I was a child,|I lived|in Izmir.','Otele varınca seni ararım. = When|I get|to the hotel,|I will|call you.','O aradığında uyuyordum. = I was|sleeping|when|he called.','Heyecanlanınca hızlı konuşurum. = I speak|fast|when|I am excited.','Hazır olunca bana söyle. = Tell me|when|you are|ready.'],
 st:['When I get home, = I take a shower : duş alırım / I have dinner : yemek yerim / I watch TV : televizyon izlerim','When I am stressed, = I go for a walk : yürüyüşe çıkarım / I listen to music : müzik dinlerim / I call a friend : bir arkadaşımı ararım','When I have free time, = I read a book : kitap okurum / I practise English : İngilizce çalışırım / I meet my friends : arkadaşlarımla buluşurum'],
 q:['Eve gelince ilk ne yaparsın?','Canın sıkılınca ne yaparsın?','Çocukken nerede yaşıyordun ya da ne yapıyordun?'],f:'When I …, I …'},
{id:'if',g:1,tr:'eğer / -sa, -se',tip:'Bir şey olursa sonra ne olacağını söyler.',not:'“if” tarafında “will” olmaz: If it rains, I will stay at home.',
 it:['Yağmur yağarsa evde kalırım. = If|it rains,|I will stay|at home.','Zamanım olursa seni ararım. = If|I have time,|I will|call you.','İstersen sana yardım edebilirim. = If|you want,|I can|help you.','Erken bitirirsem spora giderim. = If|I finish early,|I will go|to the gym.','Ucuzsa onu alırım. = I will|buy it|if|it is cheap.','Yorgunsan dinlenmelisin. = If|you are tired,|you should|rest.','Anlamazsan bana sor. = Ask me|if|you don’t|understand.','Acele etmezsek treni kaçırırız. = If|we don’t hurry,|we will miss|the train.'],
 st:['If the weather is nice tomorrow, = I will go for a walk : yürüyüşe çıkacağım / I will go to the park : parka gideceğim / we can sit outside : dışarıda oturabiliriz','If I have money, = I will buy a new phone : yeni telefon alacağım / I will go on holiday : tatile gideceğim / I will save some : biraz biriktireceğim','If you come to Ankara, = I will show you the city : sana şehri gezdiririm / we can have coffee : kahve içebiliriz / you can stay with me : bende kalabilirsin'],
 q:['Yarın hava güzel olursa ne yapacaksın?','Bir arkadaşın şehrine gelirse nereye götürürsün?','Hafta sonu boş olursan ne yapacaksın?'],f:'If …, I will …'},
{id:'before',g:1,tr:'-meden önce',tip:'Hangisinin daha önce olduğunu söyler.',not:'İki kişi aynıysa kısası da olur: before going to bed.',
 it:['Yatmadan önce kitap okurum. = I read|a book|before|I go|to bed.','Çıkmadan önce kahve içerim. = I drink|coffee|before|I leave home.','Yemekten önce ellerini yıka. = Wash|your hands|before|you eat.','Uyumadan önce telefonumu kapatırım. = Before|I sleep,|I turn off|my phone.','İşe gitmeden önce spor yaparım. = I exercise|before|I go|to work.','Almadan önce fiyatını sor. = Ask|the price|before|you buy it.','Tatile çıkmadan önce otel ayırttık. = We booked|a hotel|before|we went|on holiday.','Konuşmadan önce biraz düşünürüm. = I think|a little|before|I speak.'],
 st:['Before I go to bed, = I brush my teeth : dişlerimi fırçalarım / I read a book : kitap okurum / I check my phone : telefonuma bakarım','Before I go to work, = I have breakfast : kahvaltı yaparım / I make coffee : kahve yaparım / I take a shower : duş alırım','Before I travel, = I pack my bag : çantamı hazırlarım / I book a hotel : otel ayırtırım / I check the weather : havaya bakarım'],
 q:['Yatmadan önce ne yaparsın?','İşe ya da dışarı çıkmadan önce ne yaparsın?','Pahalı bir şey almadan önce ne yaparsın?'],f:'Before I …, I …'},
{id:'after',g:1,tr:'-dıktan sonra',tip:'Önce olan işi “after” ile söylersin.',not:'İki kişi aynıysa kısası da olur: after finishing work.',
 it:['İşi bitirdikten sonra eve gittim. = After|I finished work,|I went|home.','Yemekten sonra yürüyüşe çıktık. = We went|for a walk|after|we had|dinner.','Duş aldıktan sonra uyudum. = After|I took a shower,|I went|to sleep.','Kahve içtikten sonra daha iyi hissediyorum. = I feel|better|after|I drink|coffee.','Film bittikten sonra konuştuk. = After|the film finished,|we talked|about it.','Kitabı okuduktan sonra sana veririm. = I will|give you|the book|after|I read it.','Spor yaptıktan sonra çok su içerim. = After|I exercise,|I drink|a lot of water.','O gittikten sonra evi temizledim. = After|he left,|I cleaned|the house.'],
 st:['After I finish work, = I go home : eve giderim / I meet my friends : arkadaşlarımla buluşurum / I go to the gym : spora giderim','After I have dinner, = I drink tea : çay içerim / I watch a series : dizi izlerim / I wash the dishes : bulaşıkları yıkarım','After we visited the museum, = we had lunch : öğle yemeği yedik / we took some photos : fotoğraf çektik / we walked to the hotel : otele yürüdük'],
 q:['İşten sonra ne yaparsın?','Akşam yemeğinden sonra ne yaparsın?','Dün önce ne yaptın, ondan sonra ne yaptın?'],f:'After I …, I …'},
{id:'as soon as',g:1,tr:'-er -mez',tip:'Biri olur olmaz öteki olur, arada bekleme yok.',not:'“as soon as” tarafında “will” olmaz: as soon as I arrive.',
 it:['Varır varmaz seni ararım. = I will|call you|as soon as|I arrive.','Eve gelir gelmez uyudum. = I fell asleep|as soon as|I got home.','Uyanır uyanmaz telefonuma bakarım. = As soon as|I wake up,|I check|my phone.','İş biter bitmez çıkarım. = As soon as|I finish work,|I will|leave.','Yağmur durur durmaz çıkacağız. = We will|go out|as soon as|the rain stops.','Hazır olur olmaz bana yaz. = Text me|as soon as|you are|ready.','Haberi duyar duymaz onu aradım. = As soon as|I heard|the news,|I called him.','Maaşımı alır almaz öderim. = I will|pay you|as soon as|I get|my salary.'],
 st:['As soon as I wake up, = I drink water : su içerim / I make coffee : kahve yaparım / I check my phone : telefonuma bakarım','As soon as I get to the hotel, = I will take a shower : duş alacağım / I will call you : seni arayacağım / I will sleep : uyuyacağım','As soon as my holiday starts, = I will go to the beach : sahile gideceğim / I will visit my family : ailemi ziyaret edeceğim / I will turn off my phone : telefonumu kapatacağım'],
 q:['Uyanır uyanmaz ne yaparsın?','Tatile gider gitmez ilk ne yapacaksın?','İşin biter bitmez ne yapacaksın?'],f:'As soon as I …, I …'},
{id:'although',g:2,tr:'-e rağmen',tip:'Beklenenin tersi olur. Ardından tam cümle gelir.',not:'Aynı cümleye bir de “but” koyma.',
 it:['Yorgun olmama rağmen dışarı çıktım. = Although|I was tired,|I went|out.','Yağmur yağmasına rağmen yürüdük. = Although|it was raining,|we went|for a walk.','Pahalı olmasına rağmen onu aldım. = Although|it was expensive,|I bought it.','Küçük olmasına rağmen evimi seviyorum. = I like|my house|although|it is small.','Geç olmasına rağmen beni aradı. = He called me|although|it was late.','Çok çalışmasına rağmen sınavı geçemedi. = Although|he studied a lot,|he didn’t pass|the exam.','Zor olmasına rağmen İngilizceyi seviyorum. = Although|English is difficult,|I like it.','Aç olmama rağmen hiçbir şey yemedim. = Although|I was hungry,|I didn’t|eat anything.'],
 st:['Although I was tired, = I went to work : işe gittim / I cooked dinner : yemek yaptım / I couldn’t sleep : uyuyamadım','Although the hotel was expensive, = we stayed there : orada kaldık / the room was small : oda küçüktü / I liked it : beğendim','Although I make mistakes, = I keep speaking : konuşmaya devam ediyorum / people understand me : insanlar beni anlıyor / I am getting better : gelişiyorum'],
 q:['Yorgun olmana rağmen yaptığın bir şeyi anlat.','Kusuruna rağmen sevdiğin bir yer ya da eşya hangisi?','Zor olmasına rağmen neyi yapıyorsun?'],f:'Although …, I …'},
{id:'even though',g:2,tr:'-e rağmen (daha güçlü)',tip:'“although” ile aynı, ama “hem de buna rağmen” der gibi vurgulu.',not:'Konuşurken “although”dan daha çok duyarsın.',
 it:['Hasta olmama rağmen işe gittim. = I went|to work|even though|I was sick.','Çok pahalı olmasına rağmen onu aldı. = She bought it|even though|it was|very expensive.','İyi uyumama rağmen hâlâ yorgunum. = Even though|I slept well,|I am|still tired.','Onu tanımamama rağmen bana yardım etti. = He helped me|even though|he didn’t|know me.','Korkmama rağmen denedim. = Even though|I was afraid,|I tried it.','Yakın oturmamıza rağmen hiç görüşmüyoruz. = Even though|we live close,|we never|meet.','Soğuk olmasına rağmen denize girdi. = He swam|in the sea|even though|it was cold.','Filmi izlememe rağmen sonunu unuttum. = Even though|I saw the film,|I forgot|the end.'],
 st:['Even though I didn’t sleep well, = I feel good : iyi hissediyorum / I got up early : erken kalktım / I went to work : işe gittim','Even though it was raining, = we went out : dışarı çıktık / he didn’t take an umbrella : şemsiye almadı / the trip was great : gezi harikaydı','Even though we are different, = we are good friends : iyi arkadaşız / we get along well : iyi anlaşıyoruz / I like him : onu seviyorum'],
 q:['Korkmana rağmen yaptığın bir şeyi anlat.','Kötü başlamasına rağmen güzel biten bir günü anlat.','Farklı olmanıza rağmen iyi anlaştığın biri var mı?'],f:'Even though …, I …'},
{id:'however',g:2,tr:'ancak / yine de',tip:'“but”ın resmî hâli. Yeni bir cümle başlatır.',not:'Günlük konuşmada “but”, e-posta ve sunumda “however” daha doğal.',
 it:['Otel güzeldi. Ancak oda küçüktü. = The hotel|was nice.|However,|the room|was small.','Gelmek istiyorum. Ancak çok meşgulüm. = I want|to come.|However,|I am|very busy.','Yemek lezzetliydi. Ancak servis yavaştı. = The food|was delicious.|However,|the service|was slow.','İngilizceyi anlıyorum. Ancak yavaş konuşuyorum. = I understand|English.|However,|I speak|slowly.','Şehir çok güzel. Ancak hayat pahalı. = The city|is beautiful.|However,|life is|expensive.','Çok çalıştık. Ancak bitiremedik. = We worked|a lot.|However,|we couldn’t|finish.','Bu telefon iyi. Ancak pili zayıf. = This phone|is good.|However,|the battery|is weak.','Plan iyi. Ancak daha fazla zamana ihtiyacımız var. = The plan|is good.|However,|we need|more time.'],
 st:['The restaurant looks nice. However, = it is expensive : pahalı / it is always full : hep dolu / the food is not good : yemekler iyi değil','I like my job. However, = I want to change it : değiştirmek istiyorum / it is very tiring : çok yorucu / I don’t have free time : boş zamanım yok','I wanted to buy the car. However, = it was too old : çok eskiydi / I didn’t have enough money : yeterli param yoktu / my friend said no : arkadaşım hayır dedi'],
 q:['Bir otel ya da restoran için kısa yorum yap: önce iyi, sonra kötü yanı.','İşinin iyi yanını, sonra zor yanını söyle.','İngilizcende iyi olduğun ve zorlandığın şeyi söyle.'],f:'… . However, …'},
{id:'instead of',g:2,tr:'yerine',tip:'Birini değil, ötekini yaptığını söyler. Ardından isim ya da -ing gelir.',not:'instead of go ✗ → instead of going ✓',
 it:['Kahve yerine çay içtim. = I drank|tea|instead of|coffee.','Taksiye binmek yerine yürüdüm. = I walked|instead of|taking|a taxi.','Evde kalmak yerine dışarı çıktık. = Instead of|staying at home,|we went|out.','Araba yerine tren kullanıyorum. = I use|the train|instead of|the car.','Televizyon izlemek yerine kitap okudum. = I read|a book|instead of|watching TV.','Şikâyet etmek yerine bir şey yap. = Do something|instead of|complaining.','Yazmak yerine beni ara. = Call me|instead of|texting.','Telefona bakmak yerine İngilizce çalıştım. = Instead of|looking at|my phone,|I practised|English.'],
 st:['Instead of watching TV tonight, = I will read a book : kitap okuyacağım / I will practise English : İngilizce çalışacağım / I will go for a walk : yürüyüşe çıkacağım','Instead of taking the bus, = I walked : yürüdüm / I took a taxi : taksiye bindim / I went by bike : bisikletle gittim','Instead of eating out, = I cooked at home : evde yemek yaptım / we ordered a pizza : pizza söyledik / I made a salad : salata yaptım'],
 q:['Bu akşam telefona bakmak yerine ne yapabilirsin?','Son günlerde bir şeyin yerine başka bir şey seçtin mi?','Tatilde otel yerine nerede kalmak istersin?'],f:'Instead of …ing, I …'},
{id:'unless',g:2,tr:'-medikçe / -mezse',tip:'“if … not” demektir: olmazsa.',not:'İçinde zaten “değil” var, bir daha “not” ekleme.',
 it:['Acele etmezsen geç kalırsın. = You will|be late|unless|you hurry.','Yağmur yağmazsa yürürüz. = We will|walk|unless|it rains.','Beni aramazsan gelmem. = I won’t|come|unless|you call me.','Pratik yapmazsan gelişemezsin. = You can’t|improve|unless|you practise.','Meşgul değilsen bana yardım et. = Help me|unless|you are|busy.','Şimdi çıkmazsak treni kaçırırız. = Unless|we leave now,|we will miss|the train.','Çok pahalı değilse onu alacağım. = I will|buy it|unless|it is|too expensive.','Yorgun değilsem akşamları yürürüm. = I walk|in the evening|unless|I am tired.'],
 st:['Unless I sleep well, = I feel tired : yorgun hissederim / I can’t work : çalışamam / I need a lot of coffee : çok kahveye ihtiyacım olur','Unless you book early, = it will be expensive : pahalı olur / you won’t find a room : oda bulamazsın / the hotel will be full : otel dolu olur','Unless it rains tomorrow, = we will go to the park : parka gideceğiz / I will walk to work : işe yürüyeceğim / we can eat outside : dışarıda yiyebiliriz'],
 q:['Yağmur yağmazsa hafta sonu ne yapacaksın?','Kendine bir öğüt ver: neyi yapmazsan ne olmaz?','Bir arkadaşına uyarı yap: acele etmezse ne olur?'],f:'Unless …, I …'},
{id:'despite',g:2,tr:'-e rağmen (isimle)',tip:'“although” ile aynı anlam, ama ardından isim ya da -ing gelir.',not:'despite I was tired ✗ → despite being tired ✓',
 it:['Yağmura rağmen dışarı çıktık. = Despite|the rain,|we went|out.','Yorgun olmama rağmen çalıştım. = Despite|being tired,|I worked.','Trafiğe rağmen zamanında vardık. = We arrived|on time|despite|the traffic.','Soğuğa rağmen yürüyüşe çıktı. = He went|for a walk|despite|the cold.','Fiyatına rağmen onu aldım. = I bought it|despite|the price.','Hatalarıma rağmen konuşmaya devam ediyorum. = Despite|my mistakes,|I keep|speaking.','Hasta olmasına rağmen işe gitti. = Despite|being sick,|she went|to work.','Gürültüye rağmen iyi uyudum. = I slept|well|despite|the noise.'],
 st:['Despite the bad weather, = we had a good time : iyi vakit geçirdik / we went to the beach : sahile gittik / the plane left on time : uçak zamanında kalktı','Despite being busy, = I practise English : İngilizce çalışıyorum / I called my friend : arkadaşımı aradım / I cook every day : her gün yemek yapıyorum','Despite the high price, = I bought it : onu aldım / the hotel was full : otel doluydu / people like it : insanlar onu seviyor'],
 q:['Kötü havaya rağmen yaptığın bir şeyi anlat.','Meşgul olmana rağmen neye zaman ayırıyorsun?','Hatalarına rağmen İngilizcede neyi başardın?'],f:'Despite …, I …'}
];
const GRP=['Başlangıç','Zaman ve koşul','Zıtlık ve seçim'], KEY='ares_bagla_v1', GAP=[1,2,5,12,30];
const STEP=[['gor','Gör'],['kur','Kur'],['tamam','Tamamla'],['soyle','Söyle'],['sen','Sen']];
const K=()=>window.__aresKonus, $=id=>document.getElementById(id);
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#039;'}[c])), att=s=>esc(JSON.stringify(String(s)));
const by=id=>C.find(c=>c.id===id);
const day=n=>{ const d=new Date(); d.setDate(d.getDate()+(n||0)); return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'); };
const load=()=>{ let o; try{ o=JSON.parse(localStorage.getItem(KEY)||'{}'); }catch(e){} o=o&&typeof o==='object'?o:{}; o.c=o.c||{}; return o; };
const save=o=>{ try{ localStorage.setItem(KEY,JSON.stringify(o)); localStorage.setItem('ares_sync_dirty_at_v1',String(Date.now())); }catch(e){} };
const item=s=>{ const i=s.indexOf(' = '); return {tr:s.slice(0,i),seg:s.slice(i+3).split('|')}; };
const start=s=>{ const i=s.indexOf(' = '); return {s:s.slice(0,i),ends:s.slice(i+3).split(' / ').map(x=>x.split(' : '))}; };
const text=x=>x.seg.join(' ');
const bare=s=>String(s).toLowerCase().replace(/[.,!?]/g,'').trim();
const at=(c,x)=>x.seg.findIndex(s=>bare(s)===c.id);
// Parçanın rengi: 1. fikir, bağlaç, 2. fikir. Bağlaç baştaysa 1. fikir virgülde biter.
function kinds(c,x){ const k=at(c,x); let b=k; if(k===0){ b=x.seg.findIndex((s,i)=>i>0&&/,$/.test(s)); } return x.seg.map((s,i)=>i===k?'c':(k===0?i<=b:i<k)?'a':'b'); }
const valid=(c,x)=>x&&x.tr&&Array.isArray(x.seg)&&x.seg.length>=3&&x.seg.length<=6&&x.seg.every(s=>typeof s==='string'&&s.trim())&&at(c,x)>=0&&at(c,x)<x.seg.length-1&&(at(c,x)>0||x.seg.some((s,i)=>i>0&&i<x.seg.length-1&&/,$/.test(s)));

let D=null;
const body=h=>{ $('v102Body').innerHTML=h; };
const bar=()=>{ const c=STEP.findIndex(x=>x[0]===D.step); return `<div class="v102-bar"><button type="button" class="v102-x" onclick="v102Home()" aria-label="Dersi kapat">✕</button><div class="v102-steps" aria-label="Ders adımları">${STEP.map((x,i)=>`<span class="${i===c?'on':i<c?'done':''}">${x[1]}</span>`).join('')}</div></div>`; };
const line=(c,x)=>{ const k=kinds(c,x); return `<div class="v102-line">${x.seg.map((s,i)=>`<b class="${k[i]}">${esc(s)}</b>`).join(' ')}</div>`; };
const nextBtn=t=>`<div class="v102-act"><button class="pill primary v102-main" type="button" id="v102Next" onclick="v102Next()">${t||'Devam →'}</button></div>`;
const top=()=>{ const s=$('bagla'); if(s.getBoundingClientRect().top<-20) s.scrollIntoView({block:'start'}); };

// ---------- giriş
function pick(o){
  const t=day(), due=C.filter(c=>o.c[c.id]&&o.c[c.id].due<=t&&o.c[c.id].last!==t).sort((a,b)=>o.c[a.id].due<o.c[b.id].due?-1:1);
  if(due.length) return {c:due[0],why:'tekrar'};
  const n=C.find(c=>!o.c[c.id]); if(n) return {c:n,why:'yeni'};
  const r=C.slice().sort((a,b)=>o.c[a.id].due<o.c[b.id].due?-1:1)[0]; return {c:r,why:'pekiştir'};
}
function home(){
  K().stop(); D=null; const o=load(), t=day(), p=pick(o), did=C.filter(c=>o.c[c.id]&&o.c[c.id].last===t), n=C.filter(c=>o.c[c.id]).length;
  body(`<div class="card v102-today"><div class="tiny">${did.length?'BUGÜNKÜ TAMAM ✓ · BİR TANE DAHA İSTERSEN':p.why==='tekrar'?'BUGÜNKÜ BAĞLACIN · TEKRAR ZAMANI':'BUGÜNKÜ BAĞLACIN'}</div>
    <div class="v102-word">${esc(p.c.id)}</div><div class="v102-mean">${esc(p.c.tr)}</div><p class="sub">${esc(p.c.tip)}</p>
    <div class="v102-act"><button class="pill primary v102-main" type="button" id="v102Go" onclick="v102Start(${att(p.c.id)})">Başla · 5 dakika</button></div></div>
    <div class="card"><div class="v102-count"><b>${n} / ${C.length}</b> bağlaç çalışıldı</div>
    ${GRP.map((g,i)=>`<div class="tiny v102-g">${esc(g)}</div><div class="v102-grid">${C.filter(c=>c.g===i).map(c=>{ const s=o.c[c.id], d=s&&s.due<=t&&s.last!==t; return `<button type="button" class="${s?'done':''}" onclick="v102Start(${att(c.id)})"><b>${esc(c.id)}</b><small>${esc(c.tr)}</small>${s?`<em>${d?'Tekrar et':'✓'}</em>`:''}</button>`; }).join('')}</div>`).join('')}</div>`);
}
window.v102Home=()=>{ home(); top(); };

// ---------- ders
window.v102Start=function(id){
  const c=by(id); if(!c) return; K().stop();
  const o=load(), s=o.c[id]||{}, x=s.x&&Array.isArray(s.x.it)?s.x:null; let used=(s.used||[]).slice(), it, st, from='';
  const free=c.it.map((_,i)=>i).filter(i=>!used.includes(i));
  if(free.length>=4||!x||x.it.length<4){
    let f=free.slice(0,4); if(f.length<4){ used=[]; f=[0,1,2,3]; }
    it=f.map(i=>item(c.it[i])); D={used:used.concat(f)};
    const v=s.n||0; st=[start(c.st[v%c.st.length]),start(c.st[(v+1)%c.st.length])];
  }else{ it=x.it.slice(0,4); st=(x.st||[]).slice(0,2); while(st.length<2) st.push(start(c.st[st.length])); D={used,ai:true}; from='x'; }
  Object.assign(D,{c,it,st,from,q:c.q[(s.n||0)%c.q.length],step:'gor',i:0,help:0,miss:0,done:false});
  draw(); top();
};
const count=()=>({gor:1,kur:2,tamam:2,soyle:3,sen:1}[D.step]);
window.v102Next=function(){
  if(!D) return; K().stop(); D.miss=0; D.lvl=0; D.done=false; D.i++;
  if(D.i>=count()){ const k=STEP.findIndex(x=>x[0]===D.step); if(k===STEP.length-1) return finish(); D.step=STEP[k+1][0]; D.i=0; }
  draw(); top();
};
const cur=()=>D.step==='kur'?D.it[D.i+1]:D.it[[1,2,3][D.i]];
const answer=(ph,extra)=>`<textarea class="answerbox v102-say" id="v102Ans" rows="2" placeholder="${ph||'İngilizce söyle ya da yaz…'}"></textarea><div class="speech-status" id="v102St"></div>
  <div class="v102-act" id="v102Act"><button class="pill primary v102-main" type="button" id="v102Mic" onclick="v74Mic('v102Ans','v102Mic','v102St')">🎤 Söyle</button><button class="pill" type="button" onclick="v102Check()">✔ Kontrol et</button>${extra||''}</div><div id="v102Res" aria-live="polite"></div>`;
function draw(){
  const c=D.c;
  if(D.step==='gor'){ const x=D.it[0];
    body(bar()+`<div class="card"><div class="v102-word">${esc(c.id)}</div><div class="v102-mean">${esc(c.tr)}</div><p>${esc(c.tip)}</p>
      ${line(c,x)}<p class="sub v102-tr">${esc(x.tr)}</p><div class="v102-key"><span class="a">1. fikir</span><span class="c">bağlaç</span><span class="b">2. fikir</span></div>
      <div class="v102-act"><button class="pill" type="button" onclick="v74Say(${att(text(x))})">🔊 Dinle</button></div><div class="v102-note">💡 ${esc(c.not)}</div>${nextBtn('Anladım, kuralım →')}</div>`);
    K().say(text(x)); return; }
  if(D.step==='kur'){ const x=cur(), o=x.seg.join('|'); D.put=0; D.msg=''; D.tray=x.seg.map((t,i)=>({t,i})); for(let n=0;n<12;n++){ D.tray.sort(()=>Math.random()-.5); if(D.tray.map(y=>y.t).join('|')!==o) break; } return drawKur(); }
  if(D.step==='tamam'){ const s=D.st[D.i];
    body(bar()+`<div class="card"><div class="tiny">CÜMLEYİ SEN BİTİR · ${D.i+1} / 2</div><div class="v102-start">${esc(s.s)} <i>…</i></div>
      <p class="sub">Aklına geleni ekle. Fikir istersen birine dokun:</p><div class="v102-ideas">${s.ends.map((e,i)=>`<button type="button" onclick="v102Idea(${i},this)">${esc(e[1])}</button>`).join('')}</div>
      ${answer('Cümlenin tamamını söyle ya da yaz…')}</div>`); return; }
  if(D.step==='soyle'){ const x=cur();
    body(bar()+`<div class="card"><div class="tiny">İNGİLİZCE SÖYLE · ${D.i+1} / 3</div><div class="v102-start">${esc(x.tr)}</div><p class="sub">Bağlaç: <b>${esc(c.id)}</b></p><div id="v102Hint"></div>
      ${answer('',`<button class="pill" type="button" id="v102HintBtn" onclick="v102Hint()">💡 İpucu</button>`)}</div>`); return; }
  body(bar()+`<div class="card"><div class="tiny">KENDİ CÜMLEN</div><div class="v102-start">${esc(D.q)}</div><p class="sub">Şöyle kurabilirsin: <b>${esc(c.f)}</b></p>
    ${answer('',K().hasKey()?`<button class="pill" type="button" onclick="v102TrOpen()">🇹🇷 Türkçesini söyleyeyim</button>`:'')}
    <div id="v102TrBox" class="v102-note" hidden><b>Ne demek istiyorsun?</b><textarea class="answerbox" id="v102Tr" rows="2" placeholder="Türkçe söyle ya da yaz…"></textarea><div class="speech-status" id="v102TrSt"></div><div class="v102-act"><button class="pill" type="button" id="v102TrMic" onclick="v74Mic('v102Tr','v102TrMic','v102TrSt','tr-TR')">🎤 Türkçe söyle</button><button class="pill" type="button" onclick="v102Translate()">İngilizcesini göster</button></div><div id="v102TrRes" aria-live="polite"></div></div></div>`);
}
function drawKur(){
  const c=D.c, x=cur(), k=kinds(c,x), full=D.put>=x.seg.length;
  body(bar()+`<div class="card"><div class="tiny">PARÇALARI SIRAYA DİZ · ${D.i+1} / 2</div><div class="v102-start">${esc(x.tr)}</div>
    <div class="v102-line" aria-live="polite">${x.seg.map((s,i)=>i<D.put?`<b class="${k[i]}">${esc(s)}</b>`:`<i aria-label="boş parça">${i===D.put?'?':'…'}</i>`).join(' ')}</div>
    ${full?`<p class="v102-ok">✓ Oldu! Şimdi bir kez sesli tekrar et.</p><div class="v102-act"><button class="pill" type="button" onclick="v74Say(${att(text(x))})">🔊 Tekrar dinle</button></div>${nextBtn()}`
      :`<p class="sub">${D.msg||'Sıradaki parçaya dokun.'}</p><div class="v102-tray">${D.tray.map((y,i)=>y.used?'':`<button type="button" onclick="v102Tap(${i})">${esc(y.t)}</button>`).join('')}</div>`}</div>`);
}
window.v102Tap=function(i){
  if(!D||D.step!=='kur') return; const x=cur(), y=D.tray[i]; if(!y||y.used) return;
  if(y.t===x.seg[D.put]){ y.used=true; D.put++; D.msg=''; if(D.put>=x.seg.length) K().say(text(x)); }
  else{ D.miss++; if(D.put) D.help+=.5; const k=kinds(D.c,x)[D.put];
    D.msg=D.miss>=3?`Sıradaki: <b>${esc(x.seg[D.put])}</b>`:k==='c'?'Şimdi iki fikri bağlayan kelime gelecek.':D.put===0?`Bu cümle şöyle başlıyor: <b>${esc(x.seg[0])}</b>`:'Bu biraz sonra. Önce <b>kim, ne yapıyor</b>, sonra gerisi.'; }
  drawKur();
};
window.v102Idea=function(i,b){ const e=D.st[D.i].ends[i]; D.idea=e; document.querySelectorAll('.v102-ideas button').forEach((x,k)=>{ x.classList.toggle('on',k===i); x.innerHTML=esc(D.st[D.i].ends[k][1])+(k===i?`<b>${esc(e[0])}</b>`:''); }); K().say(D.st[D.i].s+' '+e[0]); };
window.v102Hint=function(){ const x=cur(), c=D.c, k=at(c,x); D.lvl=(D.lvl||0)+1; if(D.lvl===1) D.help++;
  $('v102Hint').innerHTML=D.lvl===1?`<div class="v102-note">Şöyle başla: <b>${esc(x.seg.slice(0,Math.max(1,k===0?2:k)).join(' '))} …</b></div>`:line(c,x);
  if(D.lvl>1){ $('v102HintBtn').disabled=true; K().say(text(x)); } };

// ---------- kontrol
const has=(c,s)=>(' '+K().norm(s)+' ').includes(' '+K().norm(c.id)+' ');
const good=(h,b)=>{ D.done=true; const a=$('v102Act'); if(a) a.hidden=true; const t=$('v102TrBox'); if(t) t.hidden=true; $('v102St').textContent=''; $('v102Res').innerHTML=`<p class="v102-ok">✓ ${h}</p>${b||''}`; show(); };
// Sonuç alt menünün altında kalmasın
const show=()=>{ const r=$('v102Res'); if(r) r.scrollIntoView({block:'nearest',behavior:'smooth'}); };
const json=t=>{ const a=t.indexOf('{'), b=t.lastIndexOf('}'); return JSON.parse(t.slice(a,b+1)); };
const same=(a,b)=>K().norm(a)===K().norm(b);
async function judge(said,task){
  const j=json(await K().ask(`You are a kind English coach for a Turkish A2 learner. He practises the connector "${D.c.id}". ${task} Ignore capital letters, punctuation, contractions, and small article mistakes that do not change the meaning. Accept every sentence that is grammatical, natural enough and uses "${D.c.id}" correctly. Return only JSON: {"ok":true or false,"fixed":"his own sentence with the smallest correction, keeping \\"${D.c.id}\\"; same as his if ok","why":"if not ok: one short reason in simple Turkish, max 14 words; else empty"}`,[{text:'Learner: '+said}],260,15000,true));
  if(typeof j.ok!=='boolean') throw Error('biçim'); return {ok:j.ok,fixed:String(j.fixed||'').trim(),why:String(j.why||'').trim()};
}
let busy=false;
window.v102Check=async function(){
  if(!D||D.done||busy) return; if(D.step==='chat') return chatSend();
  K().micStop(); const me=D, step=D.step, i=D.i, c=D.c, el=$('v102Ans'), r=$('v102Res'); let said=(el.value||'').trim();
  if(!said){ r.innerHTML='<p class="sub">Önce cümleni söyle ya da yaz.</p>'; return; }
  const alive=()=>D===me&&D.step===step&&D.i===i&&$('v102Ans')===el;
  const again=()=>{ if(alive()) window.v102Check(); };
  if(step==='soyle'){ const x=cur(), T=text(x), pct=K().overlap(T,said), ok=has(c,said)&&K().passPct(T,pct);
    if(ok) return good('Doğru!',line(c,x)+`<div class="v102-act"><button class="pill" type="button" onclick="v74Say(${att(T)})">🔊 Dinle</button></div>`+nextBtn());
    if(K().secondEar('v102Ans',t=>K().overlap(T,t),again,r)) return;
    if(K().misheard(pct,said)){ K().betterEar(); r.innerHTML='<p class="sub">Seni tam duyamadım. Bir daha söyler misin?</p>'; return; }
    let better=T, why=has(c,said)?'':`Cümlede “${c.id}” geçmeli.`;
    if(K().hasKey()&&has(c,said)){ busy=true; r.innerHTML='<p class="sub">Bakıyorum…</p>';
      try{ const j=await judge(said,`He translates this Turkish sentence: "${x.tr}" (model answer: "${T}"). ok is false if the meaning is different.`); if(!alive()) return;
        if(j.ok) return good('Doğru!',`<p class="sub">Böyle de söylenir:</p>${line(c,x)}`+nextBtn()); if(j.fixed) better=j.fixed; why=j.why; }catch(e){ if(!alive()) return; }finally{ busy=false; } }
    D.miss++; if(D.miss===1) D.help++;
    r.innerHTML=`<p><b>Az kaldı.</b> ${esc(why)}</p><div class="v102-note">Doğrusu: ${K().marked(better,said)} <button class="pill" type="button" onclick="v74Say(${att(better)})">🔊</button></div><p class="sub">Sarı kelimeler eksikti. Dinle, bir daha söyle.</p>${D.miss>1?nextBtn('Geç →'):''}`; show(); return; }
  if(step==='tamam'){ const s=D.st[i];
    if(K().overlap(s.s,said)<60){ said=s.s+' '+said.charAt(0)+said.slice(1); el.value=said; }
    const hit=s.ends.find(e=>{ const T=s.s+' '+e[0]; return K().passPct(T,K().overlap(T,said))&&K().overlap(e[0],said)>=80; });
    const extra=K().words(said).length-K().words(s.s).length;
    if(hit) return good('Güzel!',sentence(s.s+' '+hit[0])+nextBtn());
    if(extra<1){ r.innerHTML='<p class="sub">Yarısı tamam. Şimdi sonunu da ekle, cümlenin tamamını söyle.</p>'; return; }
    if(D.idea&&K().overlap(D.idea[0],said)>=30){ const T=s.s+' '+D.idea[0]; if(K().secondEar('v102Ans',t=>K().overlap(T,t),again,r)) return; }
    return open(said,`He finishes the sentence that starts with "${s.s}" with his own idea.`,alive,r); }
  if(!has(c,said)){ if(K().secondEar('v102Ans',t=>has(c,t)?200:0,again,r)) return; r.innerHTML=`<p class="sub">Cümlede <b>${esc(c.id)}</b> geçsin. Örnek kalıp: <b>${esc(c.f)}</b></p>`; return; }
  if(K().words(said).length<4){ r.innerHTML='<p class="sub">İyi başlangıç. İki fikri de söyle.</p>'; return; }
  return open(said,`He answers this question (in Turkish) with his own sentence: "${D.q}". Do not judge whether the answer is true.`,alive,r);
};
const sentence=t=>`<div class="v102-note"><b>${esc(t)}</b> <button class="pill" type="button" onclick="v74Say(${att(t)})">🔊</button></div>`;
// Serbest cevap: anahtar varsa Ares bakar, yoksa yalnızca kalıp kontrol edilir
async function open(said,task,alive,r){
  const own=D.step==='sen', chat=own&&K().hasKey()?`<div class="v102-act"><button class="pill" type="button" id="v102ChatBtn" onclick="v102Chat()">💬 Bu konuda biraz konuşalım</button></div>`:'';
  const plain=m=>good('Kalıbı doğru kurdun.',`<p class="sub">${m}</p>`+nextBtn(own?'Bitir ✓':''));
  D.own=said; if(!K().hasKey()) return plain('Gramerini kontrol edebilmem için API anahtarı gerekiyor.');
  busy=true; r.innerHTML='<p class="sub">Bakıyorum…</p>'; let j;
  try{ j=await judge(said,task); }catch(e){} finally{ busy=false; } if(!alive()) return;
  if(!j) return plain('Şu an bağlantı kuramadım, ayrıntılı bakamadım.');
  if(j.ok||!j.fixed||same(j.fixed,said)) return good('Güzel cümle!',sentence(said)+chat+nextBtn(own?'Bitir ✓':''));
  D.own=j.fixed; K().mistake(said,j.fixed); if(D.miss===0) D.help+=.5; D.miss++;
  r.innerHTML=`<p><b>Ne demek istediğin anlaşılıyor.</b> ${esc(j.why)}</p>${sentence(j.fixed)}<p class="sub">Bir de böyle söyle ya da devam et.</p>${chat}${nextBtn(own?'Bitir ✓':'')}`;
  const t=$('v102TrBox'); if(t) t.hidden=true; show();
}
window.v102TrOpen=()=>{ const b=$('v102TrBox'); b.hidden=!b.hidden; if(!b.hidden) $('v102Tr').focus(); };
window.v102Translate=async function(){
  const tr=($('v102Tr').value||'').trim(), r=$('v102TrRes'), me=D; if(!tr){ r.innerHTML='<p class="sub">Önce Türkçesini söyle ya da yaz.</p>'; return; }
  K().micStop(); r.innerHTML='<p class="sub">Çeviriyorum…</p>';
  try{ const en=(await K().ask(`Translate what a Turkish A2 learner wants to say into ONE short, simple, natural spoken English sentence that uses "${me.c.id}". Return only the sentence.`,[{text:tr}],100)).split('\n')[0].replace(/^["“]|["”]$/g,'').trim();
    if(D!==me||!$('v102TrRes')) return; me.help+=.5; r.innerHTML=sentence(en)+'<p class="sub">Dinle, sonra yukarıdan sen söyle.</p>'; K().say(en); }
  catch(e){ if(D===me&&$('v102TrRes')) r.innerHTML='<p class="sub">Şu an çeviremedim. Biraz sonra yeniden dene.</p>'; }
};

// ---------- kısa sohbet: kendi cümlesinden devam
window.v102Chat=function(){ K().stop(); D.step='chat'; D.done=false; D.log=[{me:1,t:D.own}]; D.turn=0; drawChat('…'); reply(); };
function drawChat(wait){
  const last=D.turn>=4;
  body(`<div class="v102-bar"><button type="button" class="v102-x" onclick="v102Finish()" aria-label="Sohbeti bitir">✕</button><b>Ares’le kısa sohbet</b></div><div class="card"><div>${D.log.map(x=>`<div class="v102-b ${x.me?'me':'ai'}">${x.me?'':'<b>Ares:</b> '}${esc(x.t)}${x.fix?`<small>Daha doğru: <b>${esc(x.fix)}</b></small>`:''}</div>`).join('')}${wait?'<p class="sub">Ares düşünüyor…</p>':''}</div>
    ${wait?'':last?'':`<p class="sub">Artık bağlaç şart değil, rahatça cevap ver.</p>${answer()}`}<div class="v102-act"><button class="pill ${last?'primary v102-main':''}" type="button" onclick="v102Finish()">Bitir ✓</button></div></div>`);
}
async function reply(){
  const me=D, last=D.turn>=3; busy=true; let j;
  try{ j=json(await K().ask(`You are Ares, a warm friend talking with a Turkish A2 learner. React to his last message in one short simple sentence${last?' and say a friendly goodbye':', then ask ONE short simple question about the same topic'}. Also check his last message: only if it has an important grammar mistake, give the corrected version. Return only JSON: {"reply":"...","fix":"corrected last message, or empty"}`+window.ARES_LV.rule(),[{text:D.log.map(x=>(x.me?'Learner: ':'Ares: ')+x.t).join('\n')}],260,15000,true)); }catch(e){} finally{ busy=false; }
  if(D!==me||D.step!=='chat') return;
  if(!j||!j.reply){ D.turn=4; D.log.push({t:'Sorry, I lost the connection. We can talk again later!'}); return drawChat(); }
  const m=D.log[D.log.length-1]; if(j.fix&&D.turn>0&&!same(j.fix,m.t)){ m.fix=String(j.fix); K().mistake(m.t,m.fix); }
  D.log.push({t:String(j.reply)}); D.turn++; drawChat(); K().say(String(j.reply),'ai');
}
function chatSend(){ K().micStop(); const t=($('v102Ans').value||'').trim(); if(!t) return; D.log.push({me:1,t}); drawChat('…'); reply(); }
window.v102Finish=()=>finish();

// ---------- bitiş ve tekrar günü
function finish(){
  K().stop(); const o=load(), c=D.c, s=o.c[c.id]||{n:0,b:0}, easy=D.help<2, t=day();
  if(s.last!==t) s.b=easy?Math.min(GAP.length,(s.b||0)+1):1;
  s.n=(s.n||0)+1; s.last=t; s.used=D.used; const gap=GAP[Math.max(0,s.b-1)]; s.due=day(gap); if(D.from==='x') delete s.x;
  o.c[c.id]=s; save(o); const nx=pick(o).c, own=D.own;
  if(c.it.length-s.used.length<4&&!s.x) fresh(c);
  D=null;
  body(`<div class="card v102-today"><div class="tiny">DERS BİTTİ</div><div class="v102-word">${esc(c.id)} ✓</div>${own?`<p class="sub">Senin cümlen:</p>${sentence(own)}`:''}
    <p>${easy?'Bu bağlaç oturmaya başladı.':'Biraz zorladı, bu yüzden yakında yine çalışacağız.'} <b>${gap===1?'Yarın':gap+' gün sonra'}</b> yeniden karşına çıkacak.</p>
    <div class="v102-act"><button class="pill primary v102-main" type="button" onclick="v102Home()">Tamam</button>${nx.id!==c.id?`<button class="pill" type="button" onclick="v102Start(${att(nx.id)})">Bir tane daha: ${esc(nx.id)}</button>`:''}</div></div>`); top();
}
// Hazır cümleler bitince bir sonraki ders için yenileri arka planda hazırlanır
async function fresh(c){
  if(!K().hasKey()) return;
  try{ const ex=item(c.it[0]), ex2=item(c.it[c.it.length-1]);
    const j=json(await K().ask(`Write practice material for a Turkish A2 adult learning the connector "${c.id}" (${c.tr}). Everyday topics: home, work, travel, food, friends, shopping, health habits. Short, natural sentences of 5 to 11 words. Return only JSON: {"it":[{"tr":"natural Turkish","seg":["chunk","chunk",...]} x4],"st":[{"s":"first half of a sentence including the connector","ends":[["short English ending","its Turkish"] x3]} x2]}. "seg" is the sentence cut into 3 to 6 chunks in order; the connector is always a chunk of its own, exactly like ${JSON.stringify(ex.seg)} or ${JSON.stringify(ex2.seg)}. If the connector comes first, the first idea ends with a comma. Do not use these sentences: ${c.it.map(x=>text(item(x))).join(' ')}`,[{text:'Write the new set now.'}],1200,30000,true));
    const it=(j.it||[]).filter(x=>valid(c,x)).map(x=>({tr:String(x.tr),seg:x.seg.map(s=>s.trim())})); if(it.length<4) return;
    const st=(j.st||[]).filter(x=>x&&typeof x.s==='string'&&K().norm(x.s).includes(K().norm(c.id))&&Array.isArray(x.ends)&&x.ends.length>=3&&x.ends.every(e=>Array.isArray(e)&&e[0]&&e[1])).map(x=>({s:x.s.replace(/\s*(…|\.\.\.)\s*$/,''),ends:x.ends.slice(0,3).map(e=>[String(e[0]).replace(/\.$/,''),String(e[1])])}));
    const o=load(); if(!o.c[c.id]) return; o.c[c.id].x={it:it.slice(0,4),st:st.slice(0,2)}; save(o);
  }catch(e){}
}
window.v102Open=()=>{ if(!D) home(); };
window.ARES_BAGLA={C,item,start,kinds,at,valid,text,pick,load,day,cur:()=>D};
})();
