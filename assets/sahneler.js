/* Ares English — Bugünkü Konuşma sahneleri (v75)
   Her sahne: dinlenecek diyalog (Türkçesiyle), 5 kalıp, 5 yardımlı tur, 5 ipucusuz tur, serbest sohbet için sürprizler.
   Yeni sahne eklemek için aynı yapıda bir kayıt ekleyip ARES_SCENE_ORDER'a yazmak yeterli.
   voice: karşı tarafın Gemini sesi (Kore, Aoede, Leda, Zephyr = kadın · Puck, Charon, Orus, Fenrir = erkek) */
window.ARES_SCENES={
cafe:{
  id:'cafe',icon:'☕',title:'Kafede sipariş',level:'A1–A2',who:'Barista',voice:'Kore',
  role:'a friendly barista in a busy café',
  flow:'order a drink → size / here or to go → maybe something to eat → price → payment → goodbye',
  intro:'Kahve sipariş edeceksin, boyutunu ve nerede içeceğini söyleyecek, sonra ödeme yapacaksın.',
  dialogue:[
    ['Barista','Hi! What can I get for you?','Merhaba! Ne alırsınız?'],
    ['You','Can I get a large latte, please?','Büyük bir latte alabilir miyim, lütfen?'],
    ['Barista','Sure. For here or to go?','Tabii. Burada mı, götürmek için mi?'],
    ['You','To go, please.','Götürmek için, lütfen.'],
    ['Barista','Anything else?','Başka bir şey?'],
    ['You','Yes, a croissant, please.','Evet, bir kruvasan lütfen.'],
    ['Barista','That’s six fifty.','Altı elli tutuyor.'],
    ['You','Can I pay by card?','Kartla ödeyebilir miyim?'],
    ['Barista','Of course. Here you go.','Tabii. Buyurun.'],
    ['You','Thanks. Have a nice day!','Teşekkürler. İyi günler!']
  ],
  phrases:[
    {en:'Can I get a coffee, please?',tr:'Bir kahve alabilir miyim, lütfen?',note:'Sipariş vermenin en doğal yolu: “Can I get a … , please?”'},
    {en:'Just a small one, please.',tr:'Küçük olsun, lütfen.',note:'Boyutlar: small · medium · large'},
    {en:'To go, please.',tr:'Götürmek için, lütfen.',note:'“For here or to go?” sorusuna cevap. Orada içeceksen: “For here, please.”'},
    {en:'How much is that?',tr:'Ne kadar tutuyor?',note:'Fiyat sormanın en kısa yolu.'},
    {en:'Can I pay by card?',tr:'Kartla ödeyebilir miyim?',note:'Nakit için: “Can I pay in cash?”'}
  ],
  guided:[
    {ai:'Hi there! What would you like?',aitr:'Merhaba! Ne istersiniz?',task:'Orta boy bir Americano iste.',start:'Can I get a…',target:'Can I get a medium Americano, please?',alts:['Could I get a medium Americano, please?','A medium Americano, please.','I would like a medium Americano, please.'],keys:['medium','americano']},
    {ai:'Sure. For here or to go?',aitr:'Tabii. Burada mı, götürmek için mi?',task:'Burada içeceğini söyle.',start:'For…',target:'For here, please.',alts:['Here, please.','For here.'],keys:['here']},
    {ai:'Would you like anything to eat?',aitr:'Yiyecek bir şey ister misiniz?',task:'Bir kurabiye (cookie) iste.',start:'Yes, a…',target:'Yes, a cookie, please.',alts:['Can I get a cookie, please?','A cookie, please.'],keys:['cookie']},
    {ai:'Okay. That’s five euros.',aitr:'Tamam. Beş euro tutuyor.',task:'Kartla ödeyip ödeyemeyeceğini sor.',start:'Can I pay…',target:'Can I pay by card?',alts:['Can I pay with a card?','Can I pay with card?'],keys:['pay','card']},
    {ai:'Of course. Here’s your receipt.',aitr:'Tabii. Fişiniz burada.',task:'Teşekkür et ve iyi günler dile.',start:'Thanks…',target:'Thanks. Have a nice day!',alts:['Thank you. Have a nice day!','Thanks, have a good day!'],keys:['thank','day']}
  ],
  free:[
    {ai:'Good morning! What can I get you?',aitr:'Günaydın! Ne alırsınız?',task:'Yulaf sütlü (oat milk) büyük bir latte iste.',start:'Can I get a large latte…',target:'Can I get a large latte with oat milk, please?',alts:['A large latte with oat milk, please.','Could I get a large oat milk latte, please?'],keys:['large','latte','oat']},
    {ai:'Oh, I’m sorry. We’re out of oat milk today.',aitr:'Ah, üzgünüm. Bugün yulaf sütü kalmadı.',task:'Badem sütü (almond milk) olup olmadığını sor.',start:'Do you have…',target:'Do you have almond milk?',alts:['Do you have any almond milk?','Is there almond milk?'],keys:['almond']},
    {ai:'Yes, we do. Is almond milk okay?',aitr:'Evet, var. Badem sütü olur mu?',task:'Olur de ve fiyatı sor.',start:'Yes, that’s fine…',target:'Yes, that’s fine. How much is that?',alts:['Yes, okay. How much is it?','Sure. How much is that?'],keys:['how much']},
    {ai:'That’s four eighty.',aitr:'Dört seksen tutuyor.',task:'Kartla ödeyip ödeyemeyeceğini sor.',start:'Can I pay…',target:'Can I pay by card?',alts:['Can I pay with a card?','Can I pay with card?'],keys:['card']},
    {ai:'Sure. Tap here, please. Have a nice day!',aitr:'Tabii. Buraya dokundurun lütfen. İyi günler!',task:'Teşekkür et, “sana da” de.',start:'Thanks…',target:'Thanks, you too!',alts:['Thank you, you too!','Thanks. You too.'],keys:['you too']}
  ],
  twists:['you have run out of oat milk today','the card machine is not working, so you can only take cash','hot food takes about ten minutes today','you ask if they want to join the free loyalty card']
},

directions:{
  id:'directions',icon:'🧭',title:'Yol sorma',level:'A1–A2',who:'Local',voice:'Puck',
  role:'a friendly local person on the street in a European city',
  flow:'the learner asks the way → you give simple directions (straight on, turn left/right, next to…) → how far / how long → the learner checks they understood → goodbye',
  intro:'Sokakta birine nasıl gideceğini soracaksın, tarifi anlayıp ne kadar uzak olduğunu öğreneceksin.',
  dialogue:[
    ['You','Excuse me. Could you help me?','Affedersiniz. Bana yardım edebilir misiniz?'],
    ['Local','Sure. Where are you going?','Tabii. Nereye gidiyorsunuz?'],
    ['You','I’m looking for the train station.','Tren istasyonunu arıyorum.'],
    ['Local','Go straight on and turn left at the traffic lights.','Düz gidin ve trafik ışıklarından sola dönün.'],
    ['You','Is it far from here?','Buradan uzak mı?'],
    ['Local','No, it’s about ten minutes on foot.','Hayır, yürüyerek yaklaşık on dakika.'],
    ['You','So, straight on and then left at the lights?','Yani düz, sonra ışıklardan sola?'],
    ['Local','Exactly. You can’t miss it.','Aynen. Kaçırmanız mümkün değil.'],
    ['You','Great. Thank you so much!','Harika. Çok teşekkür ederim!']
  ],
  phrases:[
    {en:'Excuse me, could you help me?',tr:'Affedersiniz, bana yardım edebilir misiniz?',note:'Yabancı birine kibarca seslenmenin yolu.'},
    {en:'I’m looking for the station.',tr:'İstasyonu arıyorum.',note:'“I’m looking for the …” ile her yeri sorabilirsin.'},
    {en:'Is it far from here?',tr:'Buradan uzak mı?',note:'Cevap genelde: “It’s about ten minutes on foot.”'},
    {en:'Could you say that again, please?',tr:'Tekrar söyleyebilir misiniz, lütfen?',note:'Anlamadığında hemen kullan.'},
    {en:'Turn left at the traffic lights.',tr:'Trafik ışıklarından sola dön.',note:'left = sol · right = sağ · straight on = düz'}
  ],
  guided:[
    {ai:'Hi. You look a little lost. Can I help?',aitr:'Merhaba. Biraz kaybolmuş gibisiniz. Yardım edebilir miyim?',task:'Evet de ve müzeyi aradığını söyle.',start:'Yes, I’m looking for…',target:'Yes, I’m looking for the museum.',alts:['Yes, please. I’m looking for the museum.','Yes, where is the museum?'],keys:['museum']},
    {ai:'Go straight on and take the second street on the right.',aitr:'Düz gidin ve sağdaki ikinci sokağa girin.',task:'Anlamadığını söyle, tekrar etmesini iste.',start:'Sorry, could you…',target:'Sorry, could you say that again, please?',alts:['Sorry, can you say that again?','Could you repeat that, please?'],keys:['again']},
    {ai:'Of course. Straight on, then the second street on the right.',aitr:'Tabii. Düz, sonra sağdaki ikinci sokak.',task:'Uzak olup olmadığını sor.',start:'Is it…',target:'Is it far from here?',alts:['Is it far?','How far is it?'],keys:['far']},
    {ai:'Not really. About five minutes on foot.',aitr:'Pek değil. Yürüyerek yaklaşık beş dakika.',task:'Anladığını kontrol et: düz, sonra sağdan ikinci sokak.',start:'So, straight on…',target:'So, straight on and then the second street on the right?',alts:['Straight on and the second street on the right?','So straight and then second right?'],keys:['straight','right']},
    {ai:'That’s right. Enjoy the museum!',aitr:'Doğru. Müzenin tadını çıkarın!',task:'Çok teşekkür et.',start:'Thank you…',target:'Thank you so much!',alts:['Thanks a lot!','Thank you very much!'],keys:['thank']}
  ],
  free:[
    {ai:'Hello! Do you need some help?',aitr:'Merhaba! Yardıma ihtiyacınız var mı?',task:'En yakın eczaneyi (pharmacy) sor.',start:'Yes, where is…',target:'Yes, where is the nearest pharmacy?',alts:['Is there a pharmacy near here?','I’m looking for a pharmacy.'],keys:['pharmacy']},
    {ai:'There’s one next to the bank, but it’s closed on Sundays.',aitr:'Bankanın yanında bir tane var ama pazar günleri kapalı.',task:'Açık olan başka bir eczane olup olmadığını sor.',start:'Is there another…',target:'Is there another pharmacy that is open?',alts:['Is there another one?','Is there an open pharmacy?'],keys:['another']},
    {ai:'Yes, there’s one in the main square. Take the bus number twelve.',aitr:'Evet, ana meydanda var. On iki numaralı otobüse binin.',task:'Yürüyerek gidip gidemeyeceğini sor.',start:'Can I walk…',target:'Can I walk there?',alts:['Can I go on foot?','Is it possible to walk there?'],keys:['walk']},
    {ai:'You can, but it takes about thirty minutes.',aitr:'Gidebilirsiniz ama yaklaşık otuz dakika sürer.',task:'O zaman otobüse bineceğini söyle ve durağı sor.',start:'Then I’ll take the bus…',target:'Then I’ll take the bus. Where is the bus stop?',alts:['I’ll take the bus. Where is the stop?','Where is the bus stop?'],keys:['bus stop']},
    {ai:'Just over there, across the road. Good luck!',aitr:'Hemen şurada, yolun karşısında. Bol şans!',task:'Teşekkür et ve iyi günler dile.',start:'Thanks…',target:'Thanks a lot. Have a nice day!',alts:['Thank you. Have a good day!','Thanks, have a nice day!'],keys:['thank']}
  ],
  twists:['the street the learner needs is closed for repairs, so they must take another way','you are also a tourist at first, then you remember the way','the place is quite far, so you suggest taking the metro','you give directions a little fast the first time']
},

shopping:{
  id:'shopping',icon:'🛍️',title:'Mağazada alışveriş',level:'A2',who:'Assistant',voice:'Aoede',
  role:'a helpful shop assistant in a clothes shop',
  flow:'greeting → what the learner is looking for → size / colour → trying it on → price or discount → paying',
  intro:'Bir mont arayacaksın; beden ve renk soracak, deneyip fiyatı konuşacaksın.',
  dialogue:[
    ['Assistant','Hi. Can I help you?','Merhaba. Yardımcı olabilir miyim?'],
    ['You','Yes, I’m looking for a black jacket.','Evet, siyah bir mont arıyorum.'],
    ['Assistant','What size are you?','Bedeniniz ne?'],
    ['You','Usually a large. Can I try this one on?','Genelde large. Bunu deneyebilir miyim?'],
    ['Assistant','Of course. The fitting room is over there.','Tabii. Deneme kabini şurada.'],
    ['You','It’s a bit small. Do you have it in extra large?','Biraz küçük. Extra large var mı?'],
    ['Assistant','Yes, here you are.','Evet, buyurun.'],
    ['You','Perfect. How much is it?','Mükemmel. Ne kadar?'],
    ['Assistant','It’s seventy euros.','Yetmiş euro.'],
    ['You','Okay, I’ll take it.','Tamam, alıyorum.']
  ],
  phrases:[
    {en:'I’m looking for a jacket.',tr:'Bir mont arıyorum.',note:'Mağazada en çok kullanacağın cümle.'},
    {en:'Can I try this on?',tr:'Bunu deneyebilir miyim?',note:'try on = üstünde denemek'},
    {en:'Do you have it in a bigger size?',tr:'Bunun daha büyük bedeni var mı?',note:'Küçüğü için: “a smaller size”'},
    {en:'Do you have it in blue?',tr:'Bunun mavisi var mı?',note:'Renk sormak için “in + renk”'},
    {en:'I’ll take it.',tr:'Bunu alıyorum.',note:'Satın almaya karar verdiğinde.'}
  ],
  guided:[
    {ai:'Hello! Are you looking for anything in particular?',aitr:'Merhaba! Özel olarak bir şey mi arıyorsunuz?',task:'Beyaz bir gömlek (shirt) aradığını söyle.',start:'Yes, I’m looking for…',target:'Yes, I’m looking for a white shirt.',alts:['I’m looking for a white shirt.','Yes, a white shirt, please.'],keys:['white','shirt']},
    {ai:'These are our white shirts. What size are you?',aitr:'Beyaz gömleklerimiz bunlar. Bedeniniz ne?',task:'Medium olduğunu söyle.',start:'I’m…',target:'I’m a medium.',alts:['Medium, please.','I think medium.'],keys:['medium']},
    {ai:'Here’s a medium.',aitr:'İşte medium beden.',task:'Deneyip deneyemeyeceğini sor.',start:'Can I…',target:'Can I try it on?',alts:['Can I try this on?','Could I try it on?'],keys:['try']},
    {ai:'Sure. How is it?',aitr:'Tabii. Nasıl oldu?',task:'Biraz büyük olduğunu söyle, küçüğünü iste.',start:'It’s a bit…',target:'It’s a bit big. Do you have a smaller size?',alts:['It’s too big. Do you have a small?','It’s a bit big. Do you have it in small?'],keys:['big','small']},
    {ai:'Yes, here’s a small. It fits you well!',aitr:'Evet, işte small. Üzerinize tam oldu!',task:'Alacağını söyle.',start:'Great, I’ll…',target:'Great, I’ll take it.',alts:['I’ll take it, thanks.','Okay, I’ll take it.'],keys:['take']}
  ],
  free:[
    {ai:'Hi there. Can I help you find something?',aitr:'Merhaba. Bir şey bulmanıza yardım edebilir miyim?',task:'Spor ayakkabı (trainers) aradığını söyle.',start:'Yes, I’m looking for…',target:'Yes, I’m looking for some trainers.',alts:['I’m looking for trainers.','I need some trainers.'],keys:['trainers']},
    {ai:'We have these ones on sale. What size do you need?',aitr:'Şunlar indirimde. Kaç numara lazım?',task:'43 numara olduğunu söyle.',start:'Size…',target:'Size forty-three, please.',alts:['I need a forty-three.','Forty-three, please.'],keys:['forty']},
    {ai:'Sorry, we don’t have forty-three in black. Only in grey.',aitr:'Üzgünüm, siyahın 43’ü yok. Sadece gri var.',task:'Grisini deneyebileceğini söyle.',start:'That’s okay…',target:'That’s okay. Can I try the grey ones?',alts:['Okay, can I try the grey ones?','Can I try them in grey?'],keys:['grey']},
    {ai:'Of course. How do they feel?',aitr:'Tabii. Nasıl hissettiriyor?',task:'Çok rahat olduğunu söyle ve fiyatı sor.',start:'They’re very comfortable…',target:'They’re very comfortable. How much are they?',alts:['Very comfortable. How much are they?','They feel great. How much are they?'],keys:['how much']},
    {ai:'They’re fifty euros, with twenty percent off.',aitr:'Yüzde yirmi indirimle elli euro.',task:'Alacağını söyle.',start:'Great, I’ll…',target:'Great, I’ll take them.',alts:['I’ll take them, thanks.','Okay, I’ll take them.'],keys:['take']}
  ],
  twists:['the size they want is sold out in that colour','there is a 20% discount if they buy two items','the card machine is slow today','you ask if they want a bag for ten cents']
},

supermarket:{
  id:'supermarket',icon:'🛒',title:'Markette',level:'A1–A2',who:'Employee',voice:'Charon',
  role:'a supermarket employee and then the cashier',
  flow:'the learner asks where a product is → you explain the aisle → a question about the product or a deal → checkout: bag, payment, receipt',
  intro:'Aradığın ürünün yerini soracak, kasada poşet ve ödeme konuşacaksın.',
  dialogue:[
    ['Employee','Hi! Can I help you find something?','Merhaba! Bir şey bulmanıza yardım edebilir miyim?'],
    ['You','Yes, where can I find olive oil?','Evet, zeytinyağını nerede bulabilirim?'],
    ['Employee','It’s in aisle four, next to the pasta.','Dördüncü reyonda, makarnanın yanında.'],
    ['You','Thanks. Is this one on sale?','Teşekkürler. Bu indirimde mi?'],
    ['Employee','Yes, it’s ten percent off today.','Evet, bugün yüzde on indirimli.'],
    ['Cashier','Do you need a bag?','Poşet ister misiniz?'],
    ['You','Yes, please. Can I pay by card?','Evet, lütfen. Kartla ödeyebilir miyim?'],
    ['Cashier','Of course. Would you like your receipt?','Tabii. Fişinizi ister misiniz?'],
    ['You','No, thanks.','Hayır, teşekkürler.']
  ],
  phrases:[
    {en:'Where can I find the milk?',tr:'Sütü nerede bulabilirim?',note:'Ürün yerini sormanın en doğal yolu.'},
    {en:'Is this on sale?',tr:'Bu indirimde mi?',note:'on sale = indirimde'},
    {en:'Do you have any fresh bread?',tr:'Taze ekmeğiniz var mı?',note:'“Do you have any … ?” ile her şeyi sorabilirsin.'},
    {en:'Yes, I need a bag, please.',tr:'Evet, poşet lazım, lütfen.',note:'Gerekmiyorsa: “No, thanks. I have one.”'},
    {en:'Can I have the receipt, please?',tr:'Fişi alabilir miyim, lütfen?',note:'receipt = fiş (p okunmaz: “riˈsiːt”)'}
  ],
  guided:[
    {ai:'Hello! Do you need any help?',aitr:'Merhaba! Yardıma ihtiyacınız var mı?',task:'Yumurtaları (eggs) nerede bulabileceğini sor.',start:'Yes, where can I find…',target:'Yes, where can I find the eggs?',alts:['Where can I find eggs?','Where are the eggs?'],keys:['eggs']},
    {ai:'They’re in aisle two, next to the milk.',aitr:'İkinci reyonda, sütün yanında.',task:'Teşekkür et ve taze ekmek olup olmadığını sor.',start:'Thanks. Do you have…',target:'Thanks. Do you have any fresh bread?',alts:['Thank you. Do you have fresh bread?','Thanks. Is there any fresh bread?'],keys:['bread']},
    {ai:'Yes, the bakery is at the back of the store.',aitr:'Evet, fırın bölümü mağazanın arkasında.',task:'Bu peynirin indirimde olup olmadığını sor.',start:'Is this cheese…',target:'Is this cheese on sale?',alts:['Is this cheese on offer?','Is the cheese on sale?'],keys:['cheese','sale']},
    {ai:'Yes, it’s buy one, get one free. … Do you need a bag?',aitr:'Evet, bir alana bir bedava. … Poşet ister misiniz?',task:'Hayır de, yanında olduğunu söyle.',start:'No, thanks…',target:'No, thanks. I have one.',alts:['No thanks, I have a bag.','No, I have one, thanks.'],keys:['no']},
    {ai:'That’s twelve forty. Would you like the receipt?',aitr:'On iki kırk tutuyor. Fişi ister misiniz?',task:'Evet de.',start:'Yes…',target:'Yes, please.',alts:['Yes, thank you.','Yes, please. Thanks.'],keys:['yes']}
  ],
  free:[
    {ai:'Hi! Are you looking for something?',aitr:'Merhaba! Bir şey mi arıyorsunuz?',task:'Pirinç (rice) aradığını söyle.',start:'Yes, I’m looking for…',target:'Yes, I’m looking for rice.',alts:['Where can I find the rice?','Yes, where is the rice?'],keys:['rice']},
    {ai:'Sorry, we’re out of rice at the moment. We get more on Monday.',aitr:'Üzgünüm, şu an pirinç kalmadı. Pazartesi gelecek.',task:'Makarna (pasta) olup olmadığını sor.',start:'Do you have…',target:'Do you have any pasta?',alts:['Do you have pasta?','Is there any pasta?'],keys:['pasta']},
    {ai:'Yes, it’s in aisle five.',aitr:'Evet, beşinci reyonda.',task:'Teşekkür et.',start:'Great…',target:'Great, thank you.',alts:['Thanks a lot.','Thank you.'],keys:['thank']},
    {ai:'That’s nine euros twenty. Cash or card?',aitr:'Dokuz euro yirmi. Nakit mi, kart mı?',task:'Kartla ödeyeceğini söyle.',start:'Card…',target:'Card, please.',alts:['By card, please.','I’ll pay by card.'],keys:['card']},
    {ai:'Here you are. Have a nice evening!',aitr:'Buyurun. İyi akşamlar!',task:'Sen de iyi akşamlar dile.',start:'You too…',target:'Thanks, you too!',alts:['Thank you, you too.','You too, thanks!'],keys:['you too']}
  ],
  twists:['the product they want is sold out today','there is a buy-one-get-one-free offer','the self-checkout is broken so you help at the till','the price on the shelf is different from the price at the till']
},

restaurant:{
  id:'restaurant',icon:'🍽️',title:'Restoranda',level:'A2',who:'Waiter',voice:'Orus',
  role:'a polite waiter in a restaurant',
  flow:'table for how many → drinks → ask for a recommendation / order food → a question about the dish (allergy, spicy) → the bill',
  intro:'Masa isteyecek, öneri soracak, yemek sipariş edip hesabı isteyeceksin.',
  dialogue:[
    ['Waiter','Good evening. A table for one?','İyi akşamlar. Bir kişilik masa mı?'],
    ['You','Yes, please. By the window, if possible.','Evet, lütfen. Mümkünse cam kenarı.'],
    ['Waiter','Of course. Are you ready to order?','Tabii. Sipariş vermeye hazır mısınız?'],
    ['You','Almost. What would you recommend?','Neredeyse. Ne önerirsiniz?'],
    ['Waiter','The grilled fish is very popular.','Izgara balık çok seviliyor.'],
    ['You','That sounds good. Does it contain nuts?','Kulağa güzel geliyor. İçinde kuruyemiş var mı?'],
    ['Waiter','No, it doesn’t. Anything to drink?','Hayır, yok. İçecek bir şey?'],
    ['You','Just sparkling water, please.','Sadece maden suyu, lütfen.'],
    ['You','Could I have the bill, please?','Hesabı alabilir miyim, lütfen?'],
    ['Waiter','Certainly. I’ll bring it right away.','Elbette. Hemen getiriyorum.']
  ],
  phrases:[
    {en:'A table for two, please.',tr:'İki kişilik bir masa, lütfen.',note:'Kişi sayısını değiştirerek kullan.'},
    {en:'What would you recommend?',tr:'Ne önerirsiniz?',note:'Menüde kararsız kaldığında.'},
    {en:'I’d like the chicken, please.',tr:'Tavuğu alayım, lütfen.',note:'Sipariş: “I’d like …” ya da “Can I have …?”'},
    {en:'Is it spicy?',tr:'Acı mı?',note:'Alerji için: “Does it contain nuts?”'},
    {en:'Could I have the bill, please?',tr:'Hesabı alabilir miyim, lütfen?',note:'Amerikan İngilizcesinde: “the check”'}
  ],
  guided:[
    {ai:'Good evening! How many people?',aitr:'İyi akşamlar! Kaç kişisiniz?',task:'İki kişilik masa iste.',start:'A table for…',target:'A table for two, please.',alts:['Two people, please.','A table for two.'],keys:['two']},
    {ai:'Right this way. Here’s the menu.',aitr:'Bu taraftan. Menü burada.',task:'Garsona ne önerdiğini sor.',start:'What would you…',target:'What would you recommend?',alts:['What do you recommend?','Can you recommend something?'],keys:['recommend']},
    {ai:'The lamb is excellent tonight.',aitr:'Bu akşam kuzu çok güzel.',task:'Acı olup olmadığını sor.',start:'Is it…',target:'Is it spicy?',alts:['Is the lamb spicy?','Is it very spicy?'],keys:['spicy']},
    {ai:'Just a little. Would you like to try it?',aitr:'Biraz. Denemek ister misiniz?',task:'Evet de, kuzuyu ve bir su sipariş et.',start:'Yes, I’d like…',target:'Yes, I’d like the lamb and a water, please.',alts:['Yes, the lamb and a water, please.','I’ll have the lamb and a water, please.'],keys:['lamb','water']},
    {ai:'How was everything?',aitr:'Her şey nasıldı?',task:'Çok güzel olduğunu söyle ve hesabı iste.',start:'It was great…',target:'It was great. Could I have the bill, please?',alts:['Delicious, thanks. Can I have the bill?','It was lovely. The bill, please.'],keys:['bill']}
  ],
  free:[
    {ai:'Good evening. Do you have a reservation?',aitr:'İyi akşamlar. Rezervasyonunuz var mı?',task:'Rezervasyonun olmadığını söyle, bir kişilik masa iste.',start:'No, I don’t…',target:'No, I don’t. A table for one, please.',alts:['No. Do you have a table for one?','No, sorry. A table for one, please.'],keys:['table','one']},
    {ai:'We’re quite busy. There’s a fifteen-minute wait. Is that okay?',aitr:'Oldukça kalabalığız. On beş dakika bekleme var. Olur mu?',task:'Sorun olmadığını söyle, dışarıda masa olup olmadığını sor.',start:'That’s fine…',target:'That’s fine. Do you have a table outside?',alts:['Okay. Is there a table outside?','No problem. Can I sit outside?'],keys:['outside']},
    {ai:'Yes, there’s one outside. What would you like?',aitr:'Evet, dışarıda bir tane var. Ne alırsınız?',task:'Fındık alerjin olduğunu söyle, makarnada fındık olup olmadığını sor.',start:'I’m allergic to nuts…',target:'I’m allergic to nuts. Does the pasta contain nuts?',alts:['I have a nut allergy. Are there any nuts in the pasta?','I’m allergic to nuts. Are there nuts in the pasta?'],keys:['allergic','nuts']},
    {ai:'No, the pasta is safe. Anything to drink?',aitr:'Hayır, makarna güvenli. İçecek bir şey?',task:'Makarnayı ve bir limonata sipariş et.',start:'I’d like…',target:'I’d like the pasta and a lemonade, please.',alts:['The pasta and a lemonade, please.','Can I have the pasta and a lemonade?'],keys:['pasta','lemonade']},
    {ai:'Here’s your bill. Would you like to pay by card?',aitr:'Hesabınız. Kartla mı ödemek istersiniz?',task:'Evet de ve teşekkür et.',start:'Yes, please…',target:'Yes, please. Thank you, it was delicious.',alts:['Yes, by card. Thanks!','Yes, please. Thank you.'],keys:['yes']}
  ],
  twists:['the dish they want is finished for tonight','the restaurant is full and there is a short wait','the food takes longer than usual','the bill has a small mistake on it']
},

hotel:{
  id:'hotel',icon:'🏨',title:'Otelde giriş',level:'A2',who:'Receptionist',voice:'Leda',
  role:'a hotel receptionist at check-in',
  flow:'the learner says they have a reservation → name / passport → number of nights → breakfast and wifi → a small issue → room key',
  intro:'Otele giriş yapacak, rezervasyonunu söyleyip kahvaltı ve wifi soracaksın.',
  dialogue:[
    ['Receptionist','Good afternoon. How can I help you?','İyi günler. Size nasıl yardımcı olabilirim?'],
    ['You','Hi. I have a reservation under the name Erhan.','Merhaba. Erhan adına bir rezervasyonum var.'],
    ['Receptionist','Let me check. Three nights, is that right?','Bakayım. Üç gece, doğru mu?'],
    ['You','Yes, that’s right.','Evet, doğru.'],
    ['Receptionist','Could I see your passport, please?','Pasaportunuzu görebilir miyim, lütfen?'],
    ['You','Sure. Here you are. What time is breakfast?','Tabii. Buyurun. Kahvaltı saat kaçta?'],
    ['Receptionist','From seven to ten, on the first floor.','Yediden ona kadar, birinci katta.'],
    ['You','And what’s the wifi password?','Wifi şifresi nedir?'],
    ['Receptionist','It’s on your key card. Enjoy your stay!','Anahtar kartınızın üzerinde. İyi konaklamalar!']
  ],
  phrases:[
    {en:'I have a reservation.',tr:'Rezervasyonum var.',note:'Arkasından: “… under the name …” = … adına'},
    {en:'Here’s my passport.',tr:'Pasaportum burada.',note:'Bir şey uzatırken: “Here you are.”'},
    {en:'What time is breakfast?',tr:'Kahvaltı saat kaçta?',note:'“What time is check-out?” da çok kullanılır.'},
    {en:'What’s the wifi password?',tr:'Wifi şifresi nedir?',note:'wifi: “vay-fay” diye okunur.'},
    {en:'There’s a problem with my room.',tr:'Odamla ilgili bir sorun var.',note:'Arkasından sorunu söyle: “The shower doesn’t work.”'}
  ],
  guided:[
    {ai:'Good evening! Checking in?',aitr:'İyi akşamlar! Giriş mi yapıyorsunuz?',task:'Evet de, rezervasyonun olduğunu söyle.',start:'Yes, I have…',target:'Yes, I have a reservation.',alts:['Yes, I have a booking.','Yes, I have a reservation, please.'],keys:['reservation']},
    {ai:'What name is it under?',aitr:'Kimin adına?',task:'Erhan adına olduğunu söyle.',start:'It’s under…',target:'It’s under the name Erhan.',alts:['Erhan.','The name is Erhan.'],keys:['erhan']},
    {ai:'Thank you. Two nights. Could I see your passport?',aitr:'Teşekkürler. İki gece. Pasaportunuzu görebilir miyim?',task:'Pasaportu uzat: “buyurun”.',start:'Sure…',target:'Sure. Here you are.',alts:['Here you are.','Yes, here it is.'],keys:['here']},
    {ai:'Your room is on the fourth floor.',aitr:'Odanız dördüncü katta.',task:'Kahvaltının saat kaçta olduğunu sor.',start:'What time…',target:'What time is breakfast?',alts:['When is breakfast?','What time is breakfast, please?'],keys:['breakfast']},
    {ai:'From seven to ten. Anything else?',aitr:'Yediden ona. Başka bir şey?',task:'Wifi şifresini sor.',start:'What’s the…',target:'What’s the wifi password?',alts:['Can I have the wifi password?','What is the wifi password?'],keys:['password']}
  ],
  free:[
    {ai:'Welcome! How can I help you?',aitr:'Hoş geldiniz! Nasıl yardımcı olabilirim?',task:'Erhan adına rezervasyonun olduğunu söyle.',start:'Hi, I have a reservation…',target:'Hi, I have a reservation under the name Erhan.',alts:['I have a booking for Erhan.','Hello, I have a reservation. My name is Erhan.'],keys:['reservation']},
    {ai:'I’m sorry, your room isn’t ready yet. Check-in is at three.',aitr:'Üzgünüm, odanız henüz hazır değil. Giriş saat üçte.',task:'Bavulunu burada bırakıp bırakamayacağını sor.',start:'Can I leave…',target:'Can I leave my suitcase here?',alts:['Can I leave my bag here?','Could I leave my luggage here?'],keys:['leave']},
    {ai:'Of course. We’ll keep it behind the desk.',aitr:'Tabii. Resepsiyonun arkasında saklarız.',task:'Teşekkür et, yakında iyi bir restoran sor.',start:'Thanks. Is there…',target:'Thanks. Is there a good restaurant near here?',alts:['Thank you. Can you recommend a restaurant?','Thanks. Where can I eat near here?'],keys:['restaurant']},
    {ai:'Yes, there’s a nice Italian place across the street.',aitr:'Evet, karşıda güzel bir İtalyan restoranı var.',task:'Yarın geç çıkış (late check-out) yapıp yapamayacağını sor.',start:'Can I have…',target:'Can I have a late check-out tomorrow?',alts:['Is late check-out possible tomorrow?','Could I check out late tomorrow?'],keys:['late']},
    {ai:'Yes, until one o’clock is free. Enjoy your stay!',aitr:'Evet, saat bire kadar ücretsiz. İyi konaklamalar!',task:'Çok teşekkür et.',start:'Thank you…',target:'Thank you very much!',alts:['Thanks a lot!','Great, thank you!'],keys:['thank']}
  ],
  twists:['the room is not ready yet','the hotel cannot find the reservation at first, then finds it under a misspelt name','the learner gets a twin room instead of a double room','breakfast is not included and costs extra']
},

socialising:{
  id:'socialising',icon:'👋',title:'Yeni biriyle tanışma',level:'A2',who:'Alex',voice:'Zephyr',
  role:'a friendly person called Alex meeting the learner at a social event in another country',
  flow:'greeting → where are you from → why are you here → work or hobbies → suggesting to meet again or exchange numbers',
  intro:'Bir etkinlikte yeni biriyle tanışacak, kendini anlatıp sohbeti sürdüreceksin.',
  dialogue:[
    ['Alex','Hi! Is this your first time here?','Merhaba! Buraya ilk gelişin mi?'],
    ['You','Yes, it is. I arrived a few days ago.','Evet. Birkaç gün önce geldim.'],
    ['Alex','Oh, nice! Where are you from?','Aa, güzel! Nerelisin?'],
    ['You','I’m from Türkiye. And you?','Türkiyeliyim. Ya sen?'],
    ['Alex','I’m from Canada. What brings you here?','Kanadalıyım. Seni buraya ne getirdi?'],
    ['You','I’m here to improve my English.','İngilizcemi geliştirmek için buradayım.'],
    ['Alex','That’s great. Your English is good!','Harika. İngilizcen iyi!'],
    ['You','Thanks! What do you do?','Teşekkürler! Ne iş yapıyorsun?'],
    ['Alex','I’m a nurse. Do you want to grab a coffee sometime?','Hemşireyim. Bir ara kahve içmek ister misin?'],
    ['You','Sure, I’d love to!','Tabii, çok isterim!']
  ],
  phrases:[
    {en:'Nice to meet you.',tr:'Tanıştığıma memnun oldum.',note:'Karşılığı: “Nice to meet you too.”'},
    {en:'Where are you from?',tr:'Nerelisin?',note:'Cevap: “I’m from Türkiye.”'},
    {en:'What do you do?',tr:'Ne iş yapıyorsun?',note:'“What are you doing?” değil! O “ne yapıyorsun (şu an)” demek.'},
    {en:'How long have you been here?',tr:'Ne zamandır buradasın?',note:'Cevap: “For two weeks.”'},
    {en:'Let’s keep in touch.',tr:'Görüşelim / iletişimde kalalım.',note:'Numara için: “Can I have your number?”'}
  ],
  guided:[
    {ai:'Hi, I’m Alex. Nice to meet you!',aitr:'Merhaba, ben Alex. Tanıştığıma memnun oldum!',task:'Kendini tanıt: adın Erhan, sen de memnun oldun.',start:'Hi, I’m Erhan…',target:'Hi, I’m Erhan. Nice to meet you too.',alts:['I’m Erhan. Nice to meet you too!','Nice to meet you too. I’m Erhan.'],keys:['erhan','nice']},
    {ai:'Where are you from, Erhan?',aitr:'Nerelisin, Erhan?',task:'Türkiyeli olduğunu söyle, onun nereli olduğunu sor.',start:'I’m from Türkiye…',target:'I’m from Türkiye. And you?',alts:['I’m from Türkiye. Where are you from?','Türkiye. What about you?'],keys:['turkey']},
    {ai:'I’m from Australia. How long have you been here?',aitr:'Avustralyalıyım. Ne zamandır buradasın?',task:'İki haftadır burada olduğunu söyle.',start:'For…',target:'For two weeks.',alts:['I’ve been here for two weeks.','About two weeks.'],keys:['two weeks']},
    {ai:'Cool. What do you do back home?',aitr:'Güzel. Memlekette ne iş yapıyorsun?',task:'Bir ofiste çalıştığını söyle, onun ne iş yaptığını sor.',start:'I work in…',target:'I work in an office. What do you do?',alts:['I work in an office. And you?','I’m an office worker. What do you do?'],keys:['work','office']},
    {ai:'I’m a teacher. It was great talking to you!',aitr:'Öğretmenim. Seninle konuşmak çok güzeldi!',task:'Sen de öyle de ve iletişimde kalmayı öner.',start:'You too…',target:'You too. Let’s keep in touch!',alts:['You too! Let’s keep in touch.','Same here. Can I have your number?'],keys:['you too']}
  ],
  free:[
    {ai:'Hey! I don’t think we’ve met. I’m Sam.',aitr:'Selam! Sanırım tanışmadık. Ben Sam.',task:'Kendini tanıt ve memnun olduğunu söyle.',start:'Hi Sam, I’m Erhan…',target:'Hi Sam, I’m Erhan. Nice to meet you.',alts:['I’m Erhan. Nice to meet you!','Nice to meet you, Sam. I’m Erhan.'],keys:['erhan']},
    {ai:'Nice to meet you too. So, what brings you here?',aitr:'Ben de memnun oldum. Peki seni buraya ne getirdi?',task:'İngilizce kursu için burada olduğunu söyle.',start:'I’m here for…',target:'I’m here for an English course.',alts:['I’m doing an English course.','I’m here to study English.'],keys:['english']},
    {ai:'Oh, cool. How do you like the city so far?',aitr:'Aa, güzel. Şehri şimdiye kadar nasıl buldun?',task:'Çok sevdiğini ama havanın biraz soğuk olduğunu söyle.',start:'I really like it, but…',target:'I really like it, but the weather is a bit cold.',alts:['I love it, but it’s a bit cold.','It’s great, but the weather is cold.'],keys:['like','cold']},
    {ai:'Ha, yes! It’s always like this. Do you like football?',aitr:'Haha, evet! Hep böyle. Futbolu sever misin?',task:'Evet de ve onun hangi takımı tuttuğunu sor.',start:'Yes, I do…',target:'Yes, I do. Which team do you support?',alts:['Yes! What team do you like?','Yes, I love football. Which team do you support?'],keys:['team']},
    {ai:'Liverpool! Hey, a few of us are going to watch a match on Saturday. Want to come?',aitr:'Liverpool! Bak, cumartesi birkaç kişi maç izlemeye gidiyoruz. Gelmek ister misin?',task:'Çok isteyeceğini söyle ve numarasını iste.',start:'I’d love to…',target:'I’d love to. Can I have your number?',alts:['Sure, I’d love to! What’s your number?','Yes, I’d love to. Can I get your number?'],keys:['love','number']}
  ],
  twists:['you mishear where the learner is from and they need to correct you','you ask a follow-up question about their job','you invite them to a small event at the weekend','you talk a little about your own country first']
},

pharmacy:{
  id:'pharmacy',icon:'💊',title:'Eczanede',level:'A2',who:'Pharmacist',voice:'Aoede',
  role:'a kind pharmacist',
  flow:'the learner explains a simple problem (headache, sore throat, cold) → you ask since when and other symptoms → you suggest something mild → how to take it → price',
  intro:'Hafif bir rahatsızlığını anlatacak, eczacının sorularına cevap verip ilacı nasıl kullanacağını soracaksın.',
  dialogue:[
    ['Pharmacist','Hello. What can I help you with?','Merhaba. Size nasıl yardımcı olabilirim?'],
    ['You','I have a sore throat and a slight headache.','Boğazım ağrıyor ve hafif başım ağrıyor.'],
    ['Pharmacist','How long have you had these symptoms?','Bu belirtiler ne zamandır var?'],
    ['You','Since yesterday.','Dünden beri.'],
    ['Pharmacist','Do you have a fever?','Ateşiniz var mı?'],
    ['You','No, I don’t think so.','Hayır, sanmıyorum.'],
    ['Pharmacist','These lozenges should help. Take one every three hours.','Bu pastiller iyi gelir. Üç saatte bir tane alın.'],
    ['You','Thank you. How much are they?','Teşekkürler. Ne kadar?'],
    ['Pharmacist','Six euros. I hope you feel better soon!','Altı euro. Geçmiş olsun!']
  ],
  phrases:[
    {en:'I have a headache.',tr:'Başım ağrıyor.',note:'I have a sore throat (boğaz) · a cold (soğuk algınlığı) · a cough (öksürük)'},
    {en:'Since yesterday.',tr:'Dünden beri.',note:'“For two days.” = İki gündür.'},
    {en:'Do I need a prescription?',tr:'Reçete gerekiyor mu?',note:'prescription = reçete'},
    {en:'How often should I take it?',tr:'Ne sıklıkla almalıyım?',note:'Cevap: “Twice a day.” = Günde iki kez.'},
    {en:'Will it make me sleepy?',tr:'Uyku yapar mı?',note:'Araba kullanacaksan önemli bir soru.'}
  ],
  guided:[
    {ai:'Good morning. How can I help?',aitr:'Günaydın. Nasıl yardımcı olabilirim?',task:'Soğuk algınlığın (a cold) olduğunu söyle.',start:'I think I have…',target:'I think I have a cold.',alts:['I have a cold.','I think I’ve got a cold.'],keys:['cold']},
    {ai:'I’m sorry to hear that. Since when?',aitr:'Duyduğuma üzüldüm. Ne zamandan beri?',task:'İki gündür olduğunu söyle.',start:'For…',target:'For two days.',alts:['Since two days ago.','For about two days.'],keys:['two days']},
    {ai:'Do you have a fever or a cough?',aitr:'Ateşiniz ya da öksürüğünüz var mı?',task:'Biraz öksürüğün olduğunu, ateşin olmadığını söyle.',start:'I have a little cough…',target:'I have a little cough, but no fever.',alts:['A little cough, but no fever.','I have a cough but no fever.'],keys:['cough']},
    {ai:'This syrup is good for that. No prescription needed.',aitr:'Bu şurup buna iyi gelir. Reçete gerekmez.',task:'Ne sıklıkla alman gerektiğini sor.',start:'How often…',target:'How often should I take it?',alts:['How often do I take it?','How many times a day?'],keys:['how often']},
    {ai:'Twice a day, after meals.',aitr:'Günde iki kez, yemekten sonra.',task:'Uyku yapıp yapmadığını sor.',start:'Will it…',target:'Will it make me sleepy?',alts:['Does it make you sleepy?','Will it make me tired?'],keys:['sleepy']}
  ],
  free:[
    {ai:'Hello. What seems to be the problem?',aitr:'Merhaba. Sorun nedir?',task:'Midenin (stomach) biraz ağrıdığını söyle.',start:'I have…',target:'I have a stomach ache.',alts:['My stomach hurts.','I have a bit of a stomach ache.'],keys:['stomach']},
    {ai:'Did you eat anything unusual?',aitr:'Alışılmadık bir şey yediniz mi?',task:'Dün gece deniz ürünü (seafood) yediğini söyle.',start:'I ate…',target:'I ate some seafood last night.',alts:['I had seafood last night.','Yes, seafood last night.'],keys:['seafood']},
    {ai:'I see. I can give you these tablets. Are you allergic to anything?',aitr:'Anlıyorum. Size bu tabletleri verebilirim. Herhangi bir şeye alerjiniz var mı?',task:'Hayır de, nasıl alman gerektiğini sor.',start:'No. How should I…',target:'No, I’m not. How should I take them?',alts:['No. How do I take them?','No allergies. How often should I take them?'],keys:['take']},
    {ai:'One tablet with water, three times a day.',aitr:'Günde üç kez, suyla bir tablet.',task:'Fiyatını sor.',start:'How much…',target:'How much are they?',alts:['How much is it?','How much do they cost?'],keys:['how much']},
    {ai:'Seven euros fifty. Drink lots of water. Get well soon!',aitr:'Yedi elli. Bol su için. Geçmiş olsun!',task:'Teşekkür et.',start:'Thank you…',target:'Thank you very much.',alts:['Thanks a lot!','Thank you!'],keys:['thank']}
  ],
  twists:['the medicine they ask for needs a prescription, so you suggest something else','you ask whether they are taking any other medicine','you recommend seeing a doctor if it does not get better in three days','the medicine might make them sleepy']
},

train:{
  id:'train',icon:'🚆',title:'Tren istasyonunda',level:'A2',who:'Clerk',voice:'Puck',
  role:'a ticket clerk at a train station',
  flow:'where the learner wants to go → one-way or return → time of the next train → platform → price / change trains',
  intro:'Bilet alacak, trenin saatini ve peronunu soracaksın.',
  dialogue:[
    ['Clerk','Good morning. Where would you like to go?','Günaydın. Nereye gitmek istersiniz?'],
    ['You','A ticket to Oxford, please.','Oxford’a bir bilet, lütfen.'],
    ['Clerk','Single or return?','Tek yön mü, gidiş-dönüş mü?'],
    ['You','Return, please. When is the next train?','Gidiş-dönüş, lütfen. Sonraki tren ne zaman?'],
    ['Clerk','At ten fifteen.','On onbeşte.'],
    ['You','Which platform does it leave from?','Hangi perondan kalkıyor?'],
    ['Clerk','Platform four.','Dördüncü peron.'],
    ['You','Do I need to change trains?','Aktarma yapmam gerekiyor mu?'],
    ['Clerk','No, it’s a direct train. That’s twenty-four pounds.','Hayır, direkt tren. Yirmi dört pound.']
  ],
  phrases:[
    {en:'A return ticket to London, please.',tr:'Londra’ya gidiş-dönüş bir bilet, lütfen.',note:'Tek yön: “a single” (ABD: “one-way”)'},
    {en:'When is the next train?',tr:'Sonraki tren ne zaman?',note:'“What time is the last train?” = Son tren saat kaçta?'},
    {en:'Which platform is it?',tr:'Hangi peron?',note:'platform = peron'},
    {en:'Do I need to change trains?',tr:'Aktarma yapmam gerekiyor mu?',note:'Cevap: “It’s a direct train.” = Direkt tren.'},
    {en:'Is this seat free?',tr:'Bu koltuk boş mu?',note:'Trende oturmadan önce sor.'}
  ],
  guided:[
    {ai:'Hello. Where are you travelling to?',aitr:'Merhaba. Nereye seyahat ediyorsunuz?',task:'Cambridge’e bir bilet iste.',start:'A ticket to…',target:'A ticket to Cambridge, please.',alts:['One ticket to Cambridge, please.','I need a ticket to Cambridge.'],keys:['cambridge']},
    {ai:'Single or return?',aitr:'Tek yön mü, gidiş-dönüş mü?',task:'Tek yön olduğunu söyle.',start:'Single…',target:'Single, please.',alts:['Just a single, please.','One way, please.'],keys:['single']},
    {ai:'That’s eighteen pounds.',aitr:'On sekiz pound.',task:'Sonraki trenin ne zaman olduğunu sor.',start:'When is…',target:'When is the next train?',alts:['What time is the next train?','When does the next train leave?'],keys:['next train']},
    {ai:'In twenty minutes, at eleven thirty.',aitr:'Yirmi dakika sonra, on bir buçukta.',task:'Hangi perondan kalktığını sor.',start:'Which platform…',target:'Which platform does it leave from?',alts:['Which platform is it?','What platform?'],keys:['platform']},
    {ai:'Platform two. Have a good trip!',aitr:'İkinci peron. İyi yolculuklar!',task:'Teşekkür et.',start:'Thanks…',target:'Thanks a lot!',alts:['Thank you!','Thanks, bye!'],keys:['thank']}
  ],
  free:[
    {ai:'Next, please. Where to?',aitr:'Sıradaki lütfen. Nereye?',task:'Brighton’a gidiş-dönüş bilet iste.',start:'A return to…',target:'A return ticket to Brighton, please.',alts:['A return to Brighton, please.','Return to Brighton, please.'],keys:['return','brighton']},
    {ai:'I’m afraid the next train is cancelled.',aitr:'Korkarım sonraki tren iptal.',task:'Ondan sonraki trenin ne zaman olduğunu sor.',start:'When is…',target:'When is the train after that?',alts:['What time is the next one?','When is the next one then?'],keys:['when']},
    {ai:'At two forty, but you need to change at Croydon.',aitr:'İki kırkta, ama Croydon’da aktarma yapmanız gerekiyor.',task:'Aktarmanın uzun sürüp sürmediğini sor.',start:'Is the change…',target:'Is the change long?',alts:['How long do I wait in Croydon?','How long is the change?'],keys:['long']},
    {ai:'Only about ten minutes. That’s thirty pounds.',aitr:'Sadece on dakika kadar. Otuz pound.',task:'Öğrenci indirimi olup olmadığını sor.',start:'Is there…',target:'Is there a student discount?',alts:['Do you have a student discount?','Can I get a student discount?'],keys:['discount']},
    {ai:'Yes, with a student card it’s twenty pounds.',aitr:'Evet, öğrenci kartıyla yirmi pound.',task:'Harika de, kartla ödeyeceğini söyle.',start:'Great…',target:'Great. I’ll pay by card.',alts:['Great, by card please.','Perfect. Can I pay by card?'],keys:['card']}
  ],
  twists:['the next train is cancelled','the train is delayed by twenty minutes','they need to change trains on the way','the platform has changed']
},

airport:{
  id:'airport',icon:'🧳',title:'Havalimanında bagaj',level:'A2–B1',who:'Agent',voice:'Charon',
  role:'an airline employee at the lost luggage desk',
  flow:'the learner says their bag has not arrived → flight number / baggage tag → describe the suitcase → where they are staying → when it will arrive',
  intro:'Valizin gelmedi. Görevliye durumu anlatacak, valizini tarif edip ne zaman geleceğini soracaksın.',
  dialogue:[
    ['Agent','Hello. How can I help you?','Merhaba. Nasıl yardımcı olabilirim?'],
    ['You','My suitcase hasn’t arrived.','Valizim gelmedi.'],
    ['Agent','I’m sorry. What was your flight number?','Üzgünüm. Uçuş numaranız neydi?'],
    ['You','TK nineteen eighty, from Istanbul.','TK 1980, İstanbul’dan.'],
    ['Agent','Do you have your baggage tag?','Bagaj etiketiniz var mı?'],
    ['You','Yes, here it is.','Evet, burada.'],
    ['Agent','What does your suitcase look like?','Valiziniz nasıl bir şey?'],
    ['You','It’s a medium black suitcase with a red ribbon.','Kırmızı kurdeleli, orta boy siyah bir valiz.'],
    ['Agent','We’ll send it to your hotel tomorrow.','Yarın otelinize göndereceğiz.']
  ],
  phrases:[
    {en:'My suitcase hasn’t arrived.',tr:'Valizim gelmedi.',note:'suitcase = valiz · luggage = bagaj'},
    {en:'Here’s my baggage tag.',tr:'Bagaj etiketim burada.',note:'Biniş kartı: “boarding pass”'},
    {en:'It’s a big black suitcase.',tr:'Büyük siyah bir valiz.',note:'Sıra: boyut → renk → eşya'},
    {en:'I’m staying at the Park Hotel.',tr:'Park Otel’de kalıyorum.',note:'“I’m staying at …” = … kalıyorum'},
    {en:'When will it arrive?',tr:'Ne zaman gelir?',note:'“How long will it take?” = Ne kadar sürer?'}
  ],
  guided:[
    {ai:'Good evening. What’s the problem?',aitr:'İyi akşamlar. Sorun nedir?',task:'Valizinin gelmediğini söyle.',start:'My suitcase…',target:'My suitcase hasn’t arrived.',alts:['My bag didn’t arrive.','My luggage hasn’t arrived.'],keys:['arrived']},
    {ai:'I’m sorry about that. Do you have your baggage tag?',aitr:'Bunun için üzgünüm. Bagaj etiketiniz var mı?',task:'Evet, burada de.',start:'Yes…',target:'Yes, here it is.',alts:['Yes, here you are.','Here it is.'],keys:['here']},
    {ai:'Thanks. What does the bag look like?',aitr:'Teşekkürler. Valiz nasıl bir şey?',task:'Büyük mavi bir valiz olduğunu söyle.',start:'It’s a…',target:'It’s a big blue suitcase.',alts:['A big blue suitcase.','It’s big and blue.'],keys:['blue']},
    {ai:'Okay. Where are you staying?',aitr:'Tamam. Nerede kalıyorsunuz?',task:'Park Otel’de kaldığını söyle.',start:'I’m staying at…',target:'I’m staying at the Park Hotel.',alts:['At the Park Hotel.','The Park Hotel.'],keys:['park']},
    {ai:'We’ll call you when we find it.',aitr:'Bulduğumuzda sizi arayacağız.',task:'Ne zaman geleceğini sor.',start:'When…',target:'When will it arrive?',alts:['How long will it take?','When can I get it?'],keys:['when']}
  ],
  free:[
    {ai:'Next, please. How can I help?',aitr:'Sıradaki lütfen. Nasıl yardımcı olabilirim?',task:'Valizinin bantta (on the belt) olmadığını söyle.',start:'My suitcase wasn’t…',target:'My suitcase wasn’t on the belt.',alts:['My bag didn’t come out.','My suitcase didn’t arrive.'],keys:['suitcase']},
    {ai:'Which flight were you on?',aitr:'Hangi uçuştaydınız?',task:'Londra’dan gelen uçuşta olduğunu söyle.',start:'The flight from…',target:'The flight from London.',alts:['I was on the flight from London.','From London.'],keys:['london']},
    {ai:'It looks like your bag is still in London. It will come on the next flight.',aitr:'Görünüşe göre valiziniz hâlâ Londra’da. Sonraki uçuşla gelecek.',task:'Sonraki uçuşun ne zaman olduğunu sor.',start:'When is…',target:'When is the next flight?',alts:['What time is the next flight?','When does it arrive?'],keys:['when']},
    {ai:'Tomorrow morning. We can deliver it to your hotel.',aitr:'Yarın sabah. Otelinize teslim edebiliriz.',task:'Çok iyi olur de, otelin adını söyle: Sea View Hotel.',start:'That would be great…',target:'That would be great. I’m staying at the Sea View Hotel.',alts:['Great. It’s the Sea View Hotel.','Yes please, the Sea View Hotel.'],keys:['sea view']},
    {ai:'Perfect. Here is your reference number.',aitr:'Mükemmel. Takip numaranız burada.',task:'Teşekkür et ve diş fırçası gibi şeyleri nereden alabileceğini sor.',start:'Thanks. Where can I buy…',target:'Thanks. Where can I buy a toothbrush?',alts:['Thank you. Is there a shop here?','Thanks. Where can I buy some things I need?'],keys:['where']}
  ],
  twists:['the bag is still at the departure airport','you need a phone number to call them','the bag will be delivered in two days','they can get money back for small things they need to buy']
},

passport:{
  id:'passport',icon:'🛂',title:'Pasaport kontrolü',level:'A2–B1',who:'Officer',voice:'Fenrir',
  role:'a polite but serious passport control officer',
  flow:'passport please → purpose of the visit → how long → where staying → return ticket → enjoy your stay',
  intro:'Pasaport kontrolünde ziyaretinin amacını, ne kadar kalacağını ve nerede kalacağını anlatacaksın.',
  dialogue:[
    ['Officer','Good afternoon. Passport, please.','İyi günler. Pasaport lütfen.'],
    ['You','Here you are.','Buyurun.'],
    ['Officer','What’s the purpose of your visit?','Ziyaretinizin amacı nedir?'],
    ['You','I’m here on holiday.','Tatil için buradayım.'],
    ['Officer','How long are you staying?','Ne kadar kalacaksınız?'],
    ['You','For two weeks.','İki hafta.'],
    ['Officer','Where are you staying?','Nerede kalacaksınız?'],
    ['You','At a hotel in the city centre.','Şehir merkezinde bir otelde.'],
    ['Officer','Do you have a return ticket?','Dönüş biletiniz var mı?'],
    ['You','Yes, I do. Here it is.','Evet, var. Burada.']
  ],
  phrases:[
    {en:'I’m here on holiday.',tr:'Tatil için buradayım.',note:'İş için: “on business” · kurs için: “for an English course”'},
    {en:'For two weeks.',tr:'İki hafta.',note:'“How long …?” sorusunun cevabı “For …” ile başlar.'},
    {en:'I’m staying at a hotel.',tr:'Bir otelde kalıyorum.',note:'Arkadaşta: “with a friend”'},
    {en:'Yes, here’s my return ticket.',tr:'Evet, dönüş biletim burada.',note:'return ticket = dönüş bileti'},
    {en:'Sorry, could you repeat that?',tr:'Pardon, tekrar eder misiniz?',note:'Memur hızlı konuşursa çekinmeden kullan.'}
  ],
  guided:[
    {ai:'Hello. Passport, please.',aitr:'Merhaba. Pasaport lütfen.',task:'Pasaportu uzat.',start:'Here…',target:'Here you are.',alts:['Here it is.','Sure, here you are.'],keys:['here']},
    {ai:'What brings you to the UK?',aitr:'Sizi İngiltere’ye ne getirdi?',task:'İngilizce kursu için geldiğini söyle.',start:'I’m here for…',target:'I’m here for an English course.',alts:['An English course.','I’m here to study English.'],keys:['english']},
    {ai:'How long is the course?',aitr:'Kurs ne kadar sürüyor?',task:'Üç hafta olduğunu söyle.',start:'It’s…',target:'It’s three weeks.',alts:['Three weeks.','For three weeks.'],keys:['three weeks']},
    {ai:'Where will you stay?',aitr:'Nerede kalacaksınız?',task:'Bir ailenin yanında (with a host family) kalacağını söyle.',start:'I’m staying with…',target:'I’m staying with a host family.',alts:['With a host family.','I will stay with a host family.'],keys:['family']},
    {ai:'Fine. Enjoy your stay.',aitr:'Tamam. İyi vakit geçirin.',task:'Teşekkür et.',start:'Thank you…',target:'Thank you very much.',alts:['Thanks!','Thank you.'],keys:['thank']}
  ],
  free:[
    {ai:'Good morning. Passport and landing card, please.',aitr:'Günaydın. Pasaport ve giriş kartı lütfen.',task:'Pasaportu ver, giriş kartın olmadığını söyle.',start:'Here’s my passport…',target:'Here’s my passport. Sorry, I don’t have a landing card.',alts:['Here you are. I don’t have a landing card.','Here’s my passport, but I don’t have the card.'],keys:['passport']},
    {ai:'That’s okay, you don’t need one. What’s the purpose of your visit?',aitr:'Sorun değil, gerekmiyor. Ziyaretinizin amacı nedir?',task:'Bir arkadaşını ziyaret ettiğini söyle.',start:'I’m visiting…',target:'I’m visiting a friend.',alts:['I’m here to visit a friend.','To visit a friend.'],keys:['friend']},
    {ai:'How long will you stay?',aitr:'Ne kadar kalacaksınız?',task:'On gün kalacağını söyle.',start:'For…',target:'For ten days.',alts:['Ten days.','About ten days.'],keys:['ten days']},
    {ai:'What’s your friend’s address?',aitr:'Arkadaşınızın adresi ne?',task:'Adresin telefonunda olduğunu söyle, gösterebileceğini söyle.',start:'It’s on my phone…',target:'It’s on my phone. I can show you.',alts:['I have it on my phone. Can I show you?','It’s on my phone. Here it is.'],keys:['phone']},
    {ai:'That’s fine. Welcome to the UK.',aitr:'Tamam. Birleşik Krallık’a hoş geldiniz.',task:'Teşekkür et.',start:'Thank you…',target:'Thank you very much.',alts:['Thanks a lot.','Thank you.'],keys:['thank']}
  ],
  twists:['you ask to see the return ticket','you ask how much money they have for the trip','you speak a little fast at first','you ask what their job is in Türkiye']
},

school:{
  id:'school',icon:'🎓',title:'Dil okulunda ilk gün',level:'A2–B1',who:'Teacher',voice:'Leda',
  role:'a friendly English teacher on the first day of a language course',
  flow:'introduce yourself → job and where you live → why you are learning English → what is difficult → goals for the course',
  intro:'Dil okulunda öğretmenine kendini tanıtacak, neden İngilizce öğrendiğini ve neyin zor geldiğini anlatacaksın.',
  dialogue:[
    ['Teacher','Hi! Welcome. Tell me a little about yourself.','Merhaba! Hoş geldin. Bana biraz kendinden bahset.'],
    ['You','I’m Erhan. I’m from Türkiye and I work in Ankara.','Ben Erhan. Türkiyeliyim ve Ankara’da çalışıyorum.'],
    ['Teacher','Why are you studying English?','Neden İngilizce çalışıyorsun?'],
    ['You','I want to speak more naturally and confidently.','Daha doğal ve kendinden emin konuşmak istiyorum.'],
    ['Teacher','What’s the most difficult part for you?','Senin için en zor kısım ne?'],
    ['You','Speaking. I understand a lot, but I can’t answer quickly.','Konuşmak. Çok şey anlıyorum ama hızlı cevap veremiyorum.'],
    ['Teacher','That’s very common. We’ll practise a lot.','Bu çok yaygın. Çok pratik yapacağız.'],
    ['You','Great. I’m really looking forward to it.','Harika. Gerçekten sabırsızlanıyorum.']
  ],
  phrases:[
    {en:'I work in an office.',tr:'Bir ofiste çalışıyorum.',note:'Mesleğini söylemek için: “I’m a/an …”'},
    {en:'I want to improve my speaking.',tr:'Konuşmamı geliştirmek istiyorum.',note:'improve = geliştirmek'},
    {en:'Speaking is the most difficult part for me.',tr:'Benim için en zor kısım konuşmak.',note:'listening · grammar · vocabulary ile değiştir'},
    {en:'I understand, but I can’t answer quickly.',tr:'Anlıyorum ama hızlı cevap veremiyorum.',note:'Çok kullanışlı bir “ama” cümlesi.'},
    {en:'I’m looking forward to it.',tr:'Sabırsızlanıyorum / dört gözle bekliyorum.',note:'look forward to = iple çekmek'}
  ],
  guided:[
    {ai:'Hi, I’m Emma, your teacher. What’s your name?',aitr:'Merhaba, ben Emma, öğretmeninim. Adın ne?',task:'Adının Erhan olduğunu söyle.',start:'My name is…',target:'My name is Erhan. Nice to meet you.',alts:['I’m Erhan.','My name is Erhan.'],keys:['erhan']},
    {ai:'Nice to meet you, Erhan. What do you do?',aitr:'Memnun oldum, Erhan. Ne iş yapıyorsun?',task:'Bir ofiste çalıştığını söyle.',start:'I work…',target:'I work in an office.',alts:['I’m an office worker.','I work in an office in Ankara.'],keys:['office']},
    {ai:'Why do you want to learn English?',aitr:'Neden İngilizce öğrenmek istiyorsun?',task:'Konuşmanı geliştirmek istediğini söyle.',start:'I want to…',target:'I want to improve my speaking.',alts:['I want to speak better.','To improve my speaking.'],keys:['speak']},
    {ai:'What’s difficult for you?',aitr:'Senin için zor olan ne?',task:'Dinlemenin zor olduğunu söyle, insanlar çok hızlı konuşuyor.',start:'Listening…',target:'Listening. People speak very fast.',alts:['Listening is difficult. People talk fast.','Listening, because people speak fast.'],keys:['listening','fast']},
    {ai:'Don’t worry, we’ll practise a lot. Any questions?',aitr:'Merak etme, çok pratik yapacağız. Sorun var mı?',task:'Ödev olup olmadığını sor.',start:'Is there…',target:'Is there any homework?',alts:['Do we have homework?','Will there be homework?'],keys:['homework']}
  ],
  free:[
    {ai:'Good morning, everyone! Let’s start with you. Can you introduce yourself?',aitr:'Herkese günaydın! Seninle başlayalım. Kendini tanıtır mısın?',task:'Adını, nereli olduğunu ve nerede çalıştığını söyle.',start:'Sure. I’m Erhan…',target:'Sure. I’m Erhan, I’m from Türkiye and I work in Ankara.',alts:['I’m Erhan. I’m from Türkiye. I work in Ankara.','My name is Erhan. I’m from Türkiye and I work in Ankara.'],keys:['erhan','turkey']},
    {ai:'Great! How long have you been learning English?',aitr:'Harika! Ne zamandır İngilizce öğreniyorsun?',task:'Bir yıldır öğrendiğini söyle.',start:'For…',target:'For about a year.',alts:['I’ve been learning for a year.','About one year.'],keys:['year']},
    {ai:'And what do you like doing in your free time?',aitr:'Peki boş zamanlarında ne yapmayı seversin?',task:'Kitap okumayı ve yürüyüş yapmayı sevdiğini söyle.',start:'I like…',target:'I like reading books and walking.',alts:['I like reading and walking.','I enjoy reading and going for walks.'],keys:['reading']},
    {ai:'Nice. What do you want to be able to do after this course?',aitr:'Güzel. Bu kurstan sonra ne yapabilmek istiyorsun?',task:'Yabancılarla rahatça konuşabilmek istediğini söyle.',start:'I want to…',target:'I want to talk to foreigners easily.',alts:['I want to speak with people easily.','I want to talk to people without stress.'],keys:['talk']},
    {ai:'That’s a great goal. I’m sure you’ll do it!',aitr:'Harika bir hedef. Eminim başaracaksın!',task:'Teşekkür et ve sabırsızlandığını söyle.',start:'Thank you…',target:'Thank you. I’m really looking forward to it.',alts:['Thanks! I’m looking forward to it.','Thank you, I’m excited.'],keys:['thank']}
  ],
  twists:['you ask a follow-up question about their job','you ask them to describe their city','you ask what they did last weekend','you suggest a small speaking goal for this week']
}
};
window.ARES_SCENE_ORDER=['cafe','directions','shopping','supermarket','restaurant','hotel','socialising','pharmacy','train','airport','passport','school'];
