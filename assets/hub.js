/* Ares English — Language Hub adım adım dersler, "Hatırla" modu ve konuşma bağlantısı (v83)
   DERS: Kelime → Gramer → Dinle → Alıştır → Konuş. Metinler ve alıştırmalar Ares için özgün yazıldı.
   w: "kelime|Türkçesi|örnek"  p: [kalıp, Türkçesi]  g: gramer  l: dinleme  x: ['c',cümle,seçenekler(ilki doğru)] ya da ['t',Türkçesi,cevap,...diğer doğrular]
   Durum: ares_lh_hub_v1 (buluta eşitlenir). Yeni ünite eklemek için LESSONS'a 4 ders eklemek ve ares-app.js'te hubSection kullanmak yeterli. */
(function(){
  const KEY='ares_lh_hub_v1';
  const L={
  '5.1':{t:'İş hayatı',goal:'Bir işin iyi ve zor taraflarını anlat.',
    w:`salary|maaş|She earns a good salary.
bonus|prim, ikramiye|We got a bonus in December.
day off|izin günü|I have a day off on Friday.
shift|vardiya|My shift starts at eight.
work long hours|uzun saatler çalışmak|Doctors work long hours.
self-employed|kendi işinde çalışan|My uncle is self-employed.
well-paid|iyi maaşlı|It’s a well-paid job.
get promoted|terfi almak|He got promoted last year.
stressful|stresli|My job is sometimes stressful.
colleague|iş arkadaşı|My colleagues are friendly.`,
    p:[['The best thing about my job is the people.','İşimin en iyi yanı insanlar.'],['The hardest part is the long hours.','En zor kısmı uzun çalışma saatleri.'],['I can choose my own hours.','Çalışma saatlerimi kendim seçebiliyorum.'],['I work for a public institution.','Bir kamu kurumunda çalışıyorum.'],['It helps people in a real way.','İnsanlara gerçekten yardımı dokunuyor.']],
    g:{t:'can · could · be able to',n:['can: şimdi yapabildiğin şey.','could: geçmişte genel olarak yapabildiğin şey.','was / were able to: geçmişte tek bir durumda başardığın şey.'],ex:[['I can work from home on Mondays.','Pazartesileri evden çalışabiliyorum.'],['I could read when I was five.','Beş yaşımdayken okuyabiliyordum.'],['I was able to finish the report yesterday.','Dün raporu bitirebildim.']],bad:'I can to work at home.',ok:'I can work at home.'},
    l:{t:'Mert işini anlatıyor',s:'My name is Mert and I drive a night bus. I start work at ten in the evening and finish at six in the morning. The hours are difficult, but the roads are quiet and I like that. The salary is not very high, but I get an extra bonus for night shifts. When I was younger, I could sleep at any time. Now it is harder. Last month I was able to take a week off, and I slept every night like a baby.',
      q:[['When does Mert finish work?',['At six in the morning','At ten in the evening','At midnight']],['What does he like about the job?',['The roads are quiet','The salary is very high','He starts early']],['What did he do last month?',['He took a week off','He changed his job','He bought a bus']]]},
    x:[['c','I ___ speak two languages now.',['can','could','was able']],['c','When I was a child, I ___ swim very well.',['could','can','am able to']],['c','Yesterday I ___ find a taxi in five minutes.',['was able to','can','am able to']],['c','She works for herself. She is ___.',['self-employed','promoted','badly paid']],['c','I’m tired, so I’m going to take a day ___.',['off','out','up']],
      ['t','Yarın izin günüm var.','I have a day off tomorrow.','Tomorrow I have a day off.','I’ve got a day off tomorrow.','Tomorrow is my day off.'],['t','Hafta sonları çalışamam.','I can’t work at weekends.','I can’t work on weekends.','I can’t work at the weekend.'],['t','İşim bazen stresli.','My job is sometimes stressful.','Sometimes my job is stressful.','My work is sometimes stressful.'],['t','O (kadın) geçen yıl terfi aldı.','She got promoted last year.','She was promoted last year.','Last year she got promoted.']],
    say:'Describe your job. What is the best thing about it? What is the hardest part?'},
  '5.2':{t:'İş yerinde kurallar',goal:'Bir yerin kurallarını anlat: zorunlu, gereksiz, yasak.',
    w:`rule|kural|There is one simple rule.
uniform|üniforma|We wear a uniform at work.
ID card|kimlik kartı|Show your ID card at the door.
be allowed to|izinli olmak|We’re allowed to leave early on Fridays.
forbidden|yasak|Smoking is forbidden here.
flexible|esnek|My working hours are flexible.
strict|katı|Our old manager was very strict.
break|mola|Let’s have a short break.
on time|zamanında|Please come on time.
turn off|kapatmak|Turn off your phone in the meeting.`,
    p:[['Do we have to wear a uniform?','Üniforma giymek zorunda mıyız?'],['You don’t have to come early.','Erken gelmek zorunda değilsin.'],['Am I allowed to eat here?','Burada yemek yememe izin var mı?'],['You mustn’t use your phone in class.','Derste telefonunu kullanmamalısın.'],['We have to be here at nine.','Dokuzda burada olmak zorundayız.']],
    g:{t:'have to · don’t have to · mustn’t',n:['have to / must: zorunlu.','don’t have to: gerek yok, ama istersen yapabilirsin.','mustn’t / can’t: yasak.','be allowed to: izin var.'],ex:[['I have to get up at six.','Altıda kalkmak zorundayım.'],['You don’t have to pay. It’s free.','Ödemek zorunda değilsin. Ücretsiz.'],['You mustn’t park here.','Buraya park etmemelisin.']],bad:'You don’t must smoke here.',ok:'You mustn’t smoke here.'},
    l:{t:'İlk gün',s:'Welcome to the office, everybody. We have only a few rules here. You have to wear your ID card all day. You don’t have to wear a suit, so jeans are fine. We start at nine, but the hours are flexible, and you are allowed to work from home on Wednesdays. There is one strict rule. You mustn’t eat at your desk. We have a nice kitchen for that, and the coffee is free.',
      q:[['What do people have to wear?',['An ID card','A suit','A uniform']],['When can they work from home?',['On Wednesdays','On Fridays','Every day']],['What is not allowed?',['Eating at the desk','Wearing jeans','Drinking coffee']]]},
    x:[['c','It’s free. You ___ pay.',['don’t have to','mustn’t','have to']],['c','Smoking is forbidden. You ___ smoke here.',['mustn’t','don’t have to','have to']],['c','___ she have to work on Sundays?',['Does','Do','Is']],['c','We ___ allowed to use our phones here.',['aren’t','don’t','haven’t']],['c','The bus leaves at eight, so please be ___ time.',['on','at','for']],
      ['t','Yarın erken kalkmak zorundayım.','I have to get up early tomorrow.','Tomorrow I have to get up early.','I have to wake up early tomorrow.'],['t','Kravat takmak zorunda değilsin.','You don’t have to wear a tie.'],['t','Burada fotoğraf çekmeme izin var mı?','Am I allowed to take photos here?','Am I allowed to take pictures here?','Can I take photos here?','Can I take pictures here?'],['t','Beklemek zorunda mıyız?','Do we have to wait?']],
    say:'What do you have to do at work? What don’t you have to do? What isn’t allowed?'},
  '5.3':{t:'Deneyimini anlat',goal:'Bir şeyi ne kadar zamandır yaptığını söyle.',
    w:`experience|deneyim|I have a lot of experience.
expert|uzman|He’s an expert on old cars.
skill|beceri|Listening is an important skill.
department|bölüm|She works in the finance department.
project|proje|We’re working on a new project.
customer|müşteri|The customer is waiting.
interview|görüşme, röportaj|I had a job interview yesterday.
career|kariyer|She started her career in a bank.
be good at|-de iyi olmak|I’m good at solving problems.
since|-den beri|I’ve lived here since 2015.`,
    p:[['I’ve worked here for ten years.','On yıldır burada çalışıyorum.'],['I’ve known him since school.','Onu okuldan beri tanıyorum.'],['How long have you had this job?','Ne kadar zamandır bu işin var?'],['I’m good at organising things.','İşleri düzenlemede iyiyim.'],['I’ve always been interested in computers.','Bilgisayarlara her zaman ilgim oldu.']],
    g:{t:'for · since',n:['Geçmişte başlayıp hâlâ süren şeylerde have / has + 3. hâl kullanılır.','for + süre: for two years, for a week.','since + başlangıç: since 2020, since Monday.'],ex:[['I’ve lived in Ankara for twenty years.','Yirmi yıldır Ankara’da yaşıyorum.'],['She has worked here since May.','Mayıstan beri burada çalışıyor.'],['How long have you studied English?','Ne kadar zamandır İngilizce çalışıyorsun?']],bad:'I work here since five years.',ok:'I’ve worked here for five years.'},
    l:{t:'Ekmek ustası Leyla',s:'Today we are talking to Leyla. She is an expert on bread. Leyla has worked in the same bakery since 2009. She has made bread every morning for more than fifteen years. Her father was a baker too, and she learned the job from him. Leyla says the most important skill is patience, because good bread needs time. She has never been bored with her job. Her dream is to open her own bakery by the sea.',
      q:[['How long has Leyla worked at the bakery?',['Since 2009','For five years','Since last year']],['Who taught her the job?',['Her father','Her teacher','A customer']],['What is her dream?',['To open her own bakery','To write a book','To stop working']]]},
    x:[['c','I’ve lived here ___ 2018.',['since','for','from']],['c','She has been a teacher ___ six years.',['for','since','in']],['c','How long ___ you known each other?',['have','do','are']],['c','He’s really good ___ explaining things.',['at','in','for']],['c','I ___ this phone for three years.',['’ve had','have','had had']],
      ['t','Üç yıldır İngilizce çalışıyorum.','I’ve studied English for three years.','I have been studying English for three years.','I’ve been learning English for three years.','I’ve learned English for three years.'],['t','Pazartesiden beri hastayım.','I’ve been ill since Monday.','I’ve been sick since Monday.'],['t','Ne kadar zamandır burada yaşıyorsun?','How long have you lived here?','How long have you been living here?'],['t','Yemek yapmada iyiyim.','I’m good at cooking.']],
    say:'What do you know a lot about? How long have you done it, and how did you learn it?'},
  '5.4':{t:'İş görüşmesi',goal:'Kendini tanıt, güçlü yanını örnekle anlat.',
    w:`apply for|başvurmak|I’d like to apply for this job.
strength|güçlü yön|My strength is planning.
weakness|zayıf yön|What is your biggest weakness?
reliable|güvenilir|She is very reliable.
organised|düzenli|I’m an organised person.
team|ekip|I like working in a team.
at the moment|şu anda|I’m working in an office at the moment.
training|eğitim, kurs|They give two weeks of training.
position|pozisyon|Is the position full-time?
improve|geliştirmek|I want to improve my English.`,
    p:[['I’m currently working as an office clerk.','Şu anda büro görevlisi olarak çalışıyorum.'],['I’m organised and reliable.','Düzenli ve güvenilir biriyim.'],['For example, I made a new list for our team.','Örneğin ekibimiz için yeni bir liste hazırladım.'],['I sometimes worry too much, but I’m working on it.','Bazen fazla endişelenirim ama üzerinde çalışıyorum.'],['Sorry, could you repeat the question?','Pardon, soruyu tekrar eder misiniz?']],
    g:{t:'Şu anki iş ve geçmiş iş',n:['Şu an: I’m working as… / I work as…','Biten iş: I worked there for two years. (artık orada değilim)','Hâlâ süren iş: I’ve worked here for two years.'],ex:[['I worked in a hotel for two years.','İki yıl bir otelde çalıştım. (bitti)'],['I’ve worked in an office for ten years.','On yıldır ofiste çalışıyorum. (sürüyor)'],['I’m working on my English at the moment.','Şu anda İngilizcem üzerinde çalışıyorum.']],bad:'I am work as a driver.',ok:'I work as a driver.'},
    l:{t:'Otelde iş görüşmesi',s:'Good morning, Selin. Tell me about yourself. Well, I’m working in a small café at the moment. I’ve worked there for two years. Before that, I worked in a shop. Great. And what are your strengths? I’m friendly and I stay calm when it’s busy. For example, last summer two people were ill, and I looked after twenty tables. And a weakness? I’m not very good at saying no, but I’m working on it. Thank you, Selin. When can you start?',
      q:[['Where does Selin work now?',['In a café','In a shop','In a hotel']],['What is one of her strengths?',['She stays calm','She says no easily','She is never ill']],['What does the last question suggest?',['She may get the job','She was late','She must repeat the interview']]]},
    x:[['c','I ___ in a shop from 2015 to 2017.',['worked','have worked','work']],['c','I’d like to apply ___ this position.',['for','to','at']],['c','I’m ___ as a receptionist at the moment.',['working','work','worked']],['c','You always come on time. You are very ___.',['reliable','weak','noisy']],['c','You didn’t hear the question. What do you say?',['Sorry, could you repeat that?','Repeat!','What you say?']],
      ['t','Şu anda bir ofiste çalışıyorum.','I’m working in an office at the moment.','I’m currently working in an office.','At the moment I’m working in an office.','I’m working in an office right now.','I’m working in an office now.'],['t','Ekip içinde çalışmayı severim.','I like working in a team.','I like to work in a team.','I enjoy working in a team.'],['t','İngilizcemi geliştirmek istiyorum.','I want to improve my English.','I’d like to improve my English.'],['t','İki yıl bir otelde çalıştım. (bitti)','I worked in a hotel for two years.','I worked at a hotel for two years.']],
    say:'Tell me about yourself: your job now, one strength with an example, and one thing you want to improve.'},
  '6.1':{t:'Sağlık: doğru mu, yanlış mı?',goal:'Basit sağlık alışkanlıkları hakkında konuş.',
    w:`headache|baş ağrısı|I’ve got a headache.
cough|öksürük|He has a bad cough.
sore throat|boğaz ağrısı|I have a sore throat.
stomach ache|karın ağrısı|She has a stomach ache.
have a cold|nezle olmak|I have a cold this week.
healthy|sağlıklı|Soup is a healthy lunch.
sugar|şeker|I don’t put sugar in my tea.
habit|alışkanlık|Reading is a good habit.
myth|yanlış inanış|That’s just a myth.
advice|tavsiye|Thanks for the advice.`,
    p:[['I drink too much coffee.','Çok fazla kahve içiyorum.'],['I don’t get enough sleep.','Yeterince uyumuyorum.'],['You should drink more water.','Daha çok su içmelisin.'],['Is it true that cold weather makes you ill?','Soğuk havanın hasta ettiği doğru mu?'],['I’m trying to eat less sugar.','Daha az şeker yemeye çalışıyorum.']],
    g:{t:'too much · too many · enough',n:['too much + sayılamayan: too much sugar.','too many + çoğul: too many sweets.','enough: yeterli. İsimden önce, sıfattan sonra gelir.'],ex:[['There’s too much salt in this soup.','Bu çorbada çok fazla tuz var.'],['I ate too many biscuits.','Çok fazla bisküvi yedim.'],['I don’t have enough time.','Yeterli vaktim yok.']],bad:'I drink too many coffee.',ok:'I drink too much coffee.'},
    l:{t:'Ofiste sohbet',s:'You look tired, Can. I know. I don’t get enough sleep. I drink too much coffee, and I watch too many videos at night. My grandmother says cold air makes people ill, so she closes all the windows. Oh, that’s a myth! A cold comes from a virus, not from the weather. Really? I should tell her. And try this: no phone in bed for one week. One week? That’s hard, but I can try.',
      q:[['Why is Can tired?',['He doesn’t sleep enough','He works at night','He has a cold']],['What does his grandmother do?',['She closes the windows','She drinks coffee','She watches videos']],['What is the advice?',['No phone in bed','More coffee','Open windows']]]},
    x:[['c','There are too ___ cars in this street.',['many','much','enough']],['c','I put too ___ sugar in my tea.',['much','many','lots']],['c','I don’t have ___ money for a taxi.',['enough','many','too']],['c','My throat hurts. I have a sore ___.',['throat','head','cough']],['c','This bag isn’t big ___.',['enough','too','much']],
      ['t','Çok fazla televizyon izliyorum.','I watch too much TV.','I watch too much television.'],['t','Yeterince su içmiyorum.','I don’t drink enough water.'],['t','Başım ağrıyor.','I have a headache.','I’ve got a headache.','My head hurts.','My head aches.'],['t','Daha fazla yürümelisin.','You should walk more.']],
    say:'Talk about two good habits you have and one habit you would like to change.'},
  '6.2':{t:'Hareket et',goal:'Sevdiğin aktiviteleri anlat, bir etkinlik öner.',
    w:`go for a walk|yürüyüşe çıkmak|Let’s go for a walk.
go jogging|koşuya çıkmak|They go jogging on Sundays.
work out|spor yapmak|She works out at home.
join a gym|spor salonuna yazılmak|I want to join a gym.
team sport|takım sporu|Football is a team sport.
do yoga|yoga yapmak|My sister does yoga.
beginner|yeni başlayan|This class is for beginners.
keep fit|formda kalmak|I walk to keep fit.
outdoors|açık havada|Children love playing outdoors.
be interested in|ilgilenmek|I’m interested in dancing.`,
    p:[['I enjoy walking in the park.','Parkta yürümekten keyif alırım.'],['I’m thinking of joining a gym.','Bir spor salonuna yazılmayı düşünüyorum.'],['Is it OK for beginners?','Yeni başlayanlara uygun mu?'],['What about going for a walk?','Yürüyüşe çıkmaya ne dersin?'],['I’d rather do something outdoors.','Açık havada bir şey yapmayı tercih ederim.']],
    g:{t:'-ing ne zaman gelir?',n:['enjoy, finish, mind, keep gibi fiillerden sonra: I enjoy walking.','at, in, of, about, for gibi edatlardan sonra: I’m interested in dancing.','Cümlenin öznesi olarak: Walking is easy.'],ex:[['I don’t mind waiting.','Beklemek benim için sorun değil.'],['Thanks for helping me.','Bana yardım ettiğin için teşekkürler.'],['Learning a language takes time.','Dil öğrenmek zaman alır.']],bad:'I enjoy to walk.',ok:'I enjoy walking.'},
    l:{t:'Mahalle yürüyüşü',s:'Hello, neighbours! Are you interested in meeting new people? Come to our Saturday walk. We meet in front of the library at ten o’clock and walk around the lake. Walking is easy, so it’s perfect for beginners, and dogs are welcome too. It takes about an hour. After that, we enjoy talking over a cup of tea. You don’t have to pay anything. Just wear comfortable shoes and bring a friend.',
      q:[['Where do they meet?',['In front of the library','At the lake','In a café']],['How long is the walk?',['About an hour','About ten minutes','All morning']],['What should people wear?',['Comfortable shoes','A uniform','A warm hat']]]},
    x:[['c','I enjoy ___ to music.',['listening','to listen','listen']],['c','She’s interested ___ learning Spanish.',['in','on','for']],['c','___ early is difficult for me.',['Getting up','Get up','Got up']],['c','Let’s go ___ a walk after dinner.',['for','to','at']],['c','My sister ___ yoga every morning.',['does','plays','goes']],
      ['t','Yemek yapmaktan keyif alırım.','I enjoy cooking.'],['t','Yürüyüşe çıkmaya ne dersin?','What about going for a walk?','How about going for a walk?','Would you like to go for a walk?'],['t','Beklemek benim için sorun değil.','I don’t mind waiting.'],['t','Geldiğin için teşekkürler.','Thanks for coming.','Thank you for coming.']],
    say:'Plan a small activity for your neighbours. What is it, where and when is it, and why is it fun?'},
  '6.3':{t:'Yemek ve yeni alışkanlıklar',goal:'Yeni denediğin ve henüz yapmadığın şeyleri anlat.',
    w:`vegetable|sebze|I bought some fresh vegetables.
grain|tahıl|Rice is a grain.
dairy|süt ürünü|Cheese is a dairy product.
beans|fasulye|I like rice and beans.
nuts|kuruyemiş|There are nuts in this cake.
vegetarian|vejetaryen|My cousin is a vegetarian.
taste|tadı olmak|This soup tastes great.
fresh|taze|The bread is fresh.
instead of|yerine|I had tea instead of coffee.
change|değişiklik|It was a big change for me.`,
    p:[['I’ve just had lunch.','Daha yeni öğle yemeği yedim.'],['Have you tried it yet?','Onu denedin mi?'],['I’ve already ordered.','Çoktan sipariş verdim.'],['I haven’t decided yet.','Henüz karar vermedim.'],['It tastes better than it looks.','Göründüğünden daha lezzetli.']],
    g:{t:'just · already · yet',n:['just: az önce. have ile 3. hâl arasına gelir.','already: çoktan, beklenenden önce.','yet: soruda ve olumsuzda, cümlenin sonunda.'],ex:[['The train has just left.','Tren az önce kalktı.'],['I’ve already seen that film.','O filmi çoktan izledim.'],['She hasn’t called yet.','Henüz aramadı.']],bad:'I haven’t eaten already.',ok:'I haven’t eaten yet.'},
    l:{t:'Yeni mutfak',s:'Hi, Deniz! Have you started your cooking course yet? Yes, I’ve already been to three lessons. What have you learned? I’ve just made my first vegetable curry. It tasted great, but it looked terrible! Is the course only for vegetarians? No, it’s for everybody. We use a lot of beans and fresh vegetables. We haven’t made a dessert yet, but that’s next week. Come to dinner on Sunday and you can try something.',
      q:[['How many lessons has Deniz had?',['Three','One','None']],['How was the curry?',['It tasted great','It was cold','It looked perfect']],['What will they make next week?',['A dessert','A curry','Bread']]]},
    x:[['c','I’ve ___ eaten, so I’m not hungry.',['just','yet','ever']],['c','Have you finished the book ___?',['yet','just','since']],['c','She’s ___ bought the tickets. We don’t need to do it.',['already','yet','never']],['c','I had fish instead ___ meat.',['of','from','for']],['c','They haven’t ___ yet.',['arrived','arrive','arriving']],
      ['t','Henüz karar vermedim.','I haven’t decided yet.'],['t','Az önce eve geldim.','I’ve just come home.','I’ve just got home.','I’ve just arrived home.','I just came home.','I just got home.'],['t','Türk kahvesi denedin mi? (yet)','Have you tried Turkish coffee yet?'],['t','Biletleri çoktan aldım.','I’ve already bought the tickets.','I’ve already got the tickets.','I already bought the tickets.']],
    say:'What new food or new thing have you tried recently? What haven’t you tried yet?'},
  '6.4':{t:'Eczanede',goal:'Derdini anlat, ilacı nasıl kullanacağını sor.',
    w:`pharmacy|eczane|Is there a pharmacy near here?
symptom|belirti|What are your symptoms?
tablet|hap|These tablets are for headaches.
blocked nose|tıkalı burun|I have a blocked nose.
temperature|ateş|She has a temperature.
painful|ağrılı|My foot is very painful.
allergic to|-e alerjisi olmak|Are you allergic to anything?
prescription|reçete|Do I need a prescription?
hurt|acımak, ağrımak|My back hurts.
feel better|daha iyi hissetmek|I hope you feel better soon.`,
    p:[['I don’t feel very well.','Kendimi pek iyi hissetmiyorum.'],['I’ve had it for three days.','Üç gündür var.'],['Do you have anything for a cough?','Öksürük için bir şeyiniz var mı?'],['How often should I take it?','Ne sıklıkla almalıyım?'],['Do I need to see a doctor?','Doktora görünmem gerekiyor mu?']],
    g:{t:'Derdini anlatmanın 3 adımı',n:['1. Sorunu söyle: I’ve got… / My … hurts.','2. Ne kadardır olduğunu ekle: I’ve had it for… / since…','3. Yardım iste: Do you have anything for…?'],ex:[['I’ve got a bad cough.','Kötü bir öksürüğüm var.'],['I’ve had it since Monday.','Pazartesiden beri var.'],['Do you have anything for it?','Onun için bir şeyiniz var mı?']],bad:'I am headache.',ok:'I have a headache.'},
    l:{t:'Eczacıyla konuşma',s:'Good afternoon. Can I help you? Yes, please. I don’t feel very well. I’ve got a sore throat and a blocked nose. How long have you had it? For two days. Do you have a temperature? No, I don’t think so. Are you allergic to anything? Yes, I’m allergic to nuts. All right. This is for your throat. Read the instructions in the box, and see a doctor if you don’t feel better in a few days. Thank you very much.',
      q:[['How long has the customer been ill?',['For two days','For a week','Since this morning']],['What is the customer allergic to?',['Nuts','Milk','Tablets']],['When should the customer see a doctor?',['If it doesn’t get better','Today','Never']]]},
    x:[['c','I ___ a headache.',['have','am','feel']],['c','I’ve had this cough ___ three days.',['for','since','from']],['c','Do you have anything ___ a sore throat?',['for','to','of']],['c','I’m allergic ___ cats.',['to','for','from']],['c','My back ___.',['hurts','is hurt me','pains me is']],
      ['t','Kendimi iyi hissetmiyorum.','I don’t feel well.','I’m not feeling well.','I don’t feel very well.','I don’t feel good.'],['t','Reçeteye ihtiyacım var mı?','Do I need a prescription?'],['t','Boğazım ağrıyor.','I have a sore throat.','I’ve got a sore throat.','My throat hurts.'],['t','Pazartesiden beri var. (bu öksürük)','I’ve had it since Monday.','I’ve had this cough since Monday.']],
    say:'You are at a pharmacy. Say what is wrong, how long you have had it, and ask for help.'}
  };
  // "Hatırla" modu: içeriği zaten dolu olan üniteler için kısa tekrar
  const R={
  1:{t:'Relationships',lesson:'review',w:`stranger|yabancı|I don’t usually talk to strangers.
relative|akraba|Most of my relatives live in Türkiye.
classmate|sınıf arkadaşı|He is my classmate.
foodie|yemek meraklısı|My brother is a real foodie.
sensible|mantıklı|She’s very sensible with money.
sociable|sosyal|Are you a sociable person?
confident|kendine güvenen|I want to feel more confident.
curious|meraklı|Children are very curious.
hard-working|çalışkan|My colleagues are hard-working.
lazy|tembel|I feel lazy on Sundays.
hardly ever|neredeyse hiç|I hardly ever eat fast food.
now and again|ara sıra|I see him now and again.`,
    x:[['c','___ you ever been to Malta?',['Have','Did','Do']],['c','___ you do anything nice last weekend?',['Did','Do','Have']],['c','Which one is natural?',['I usually get up early.','I get up usually early.','Usually I early get up.']],['t','Kardeşin var mı?','Do you have any brothers or sisters?','Do you have any siblings?','Have you got any brothers or sisters?'],['t','Haftada iki kez yürürüm.','I walk twice a week.','I go for a walk twice a week.'],['t','Neredeyse hiç televizyon izlemem.','I hardly ever watch TV.','I hardly ever watch television.'],['t','Hafta sonu ne yaptın?','What did you do at the weekend?','What did you do at weekend?','What did you do on the weekend?','What did you do over the weekend?']]},
  2:{t:'Living',lesson:'2-review',w:`convenient|elverişli|My flat is very convenient.
noisy|gürültülü|Our street is noisy at night.
old-fashioned|eski moda|The kitchen is old-fashioned.
attractive|hoş, çekici|It’s an attractive town.
quite|oldukça|The area is quite clean.
a bit|biraz|My room is a bit small.
extremely|son derece|Flats here are extremely expensive.
neighbour|komşu|My neighbours are friendly.
neighbourhood|mahalle|I like my neighbourhood.
grow up|büyümek|I grew up in a small town.
give up|bırakmak|Don’t give up!
move|taşınmak|We moved here last year.`,
    x:[['c','The street is ___ noisy, but it’s OK.',['a bit','extremely','totally']],['c','I ___ up in a small village.',['grew','grow','grown']],['c','This is the ___ part of the city.',['quietest','most quiet than','quieter']],['t','Mahallem oldukça sessiz.','My neighbourhood is quite quiet.','My neighborhood is quite quiet.','My neighbourhood is pretty quiet.'],['t','Geçen yıl buraya taşındık.','We moved here last year.','Last year we moved here.'],['t','Daha erken yatmalısın.','You should go to bed earlier.','You should sleep earlier.'],['t','Evim merkeze yakın.','My house is near the centre.','My home is near the centre.','My house is close to the centre.','My flat is near the centre.','My house is near the center.']]},
  3:{t:'Travel',lesson:'3-review',w:`coach|şehirlerarası otobüs|We went to the coast by coach.
ferry|feribot|The ferry leaves at nine.
journey|yolculuk|It was a long journey.
platform|peron|Which platform is it?
single ticket|tek yön bilet|A single ticket to Oxford, please.
return ticket|gidiş dönüş bilet|How much is a return ticket?
campsite|kamp alanı|The campsite was near a lake.
guest house|pansiyon|We stayed in a guest house.
sea view|deniz manzarası|I’d like a room with a sea view.
air conditioning|klima|Is there air conditioning?
miss|kaçırmak|I missed my train.
unlucky|şanssız|We were unlucky with the weather.`,
    x:[['c','I was ___ for the bus when it started to rain.',['waiting','wait','waited']],['c','I enjoy ___ new places.',['visiting','to visit','visit']],['c','What time ___ the next train?',['is','does','has']],['t','Yağmur yağarken yürüyordum.','I was walking when it was raining.','I was walking while it was raining.','While it was raining, I was walking.'],['t','Tren değiştirmem gerekiyor mu?','Do I have to change trains?','Do I need to change trains?'],['t','Deniz manzaralı bir oda istiyorum.','I’d like a room with a sea view.','I want a room with a sea view.'],['t','Dört numaralı peron mu dediniz?','Did you say platform four?','Did you say platform number four?']]},
  5:{t:'Work',lesson:'5-review'}, 6:{t:'Health',lesson:'6-review'}
  };
  const parse=s=>s.split('\n').map(x=>{const p=x.split('|');return {en:p[0].trim(),tr:p[1].trim(),ex:p[2].trim()};});
  Object.keys(L).forEach(k=>{L[k].w=parse(L[k].w);});
  [1,2,3].forEach(k=>{R[k].w=parse(R[k].w);});
  [5,6].forEach(u=>{const ks=Object.keys(L).filter(k=>k.startsWith(u+'.'));R[u].w=[].concat(...ks.map(k=>L[k].w));R[u].x=[].concat(...ks.map(k=>L[k].x));});

  // Konuşma hedefleri: 2-12. ünitelerdeki konuşma düğmeleri doğru dersin konusunu açsın diye
  const T={
  2:['Living',['Love where you live','Talk about your neighbourhood: what you like and what you would change.','So, what’s your neighbourhood like?'],['Boomerang generation','Talk about home life, family and daily routines.','Tell me about a normal day at your home. Who do you live with?'],['Time flies','Talk about important moments and changes in your life.','What was an important moment in your life?'],['Noisy neighbours','Describe a problem at home, ask for advice and give advice.','I’m so tired. My neighbours play loud music every night. What should I do?']],
  3:['Travel',['Journeys','Talk about journeys and types of transport.','How do you usually travel when you go on holiday?'],['A travel story','Tell a story about a journey using past simple and past continuous.','Tell me about a journey you will never forget.'],['Holiday types','Talk about the kind of holidays and accommodation you like.','What kind of holiday do you like best?'],['At the station','Ask for travel information and check that you understood.','Good morning! Can I help you with your ticket?']],
  4:['Socialising',['Weekend plans','Talk about plans you have made for a weekend with visitors.','My cousin is visiting this weekend. What are your plans?'],['The future of free time','Give reasons for and against predictions about free time.','Do you think people will have more free time in the future?'],['Cosy evenings','Ask and answer questions about how you like to spend your free time.','What’s your perfect evening at home?'],['Would you like to…?','Make arrangements to meet up with somebody.','Hey! Are you free on Saturday?']],
  5:['Work',['Work','Talk about the good and difficult sides of different jobs.','So, what do you do, and what’s the best thing about your job?'],['Rules at work','Talk about rules at work or in a classroom: have to, don’t have to, mustn’t.','Tell me, are there many rules at your workplace?'],['Experience','Talk about something you know well and how long you have done it, with for and since.','What do you know a lot about? How long have you done it?'],['Job interview','Answer job interview questions about experience, strengths and one weakness.','Thank you for coming today. Could you tell me about yourself?']],
  6:['Health',['Health myths','Talk about healthy habits with too much, too many and enough.','I drink too much coffee! What about you, do you have any bad habits?'],['Keep fit','Talk about free-time activities and plan a friendly neighbourhood event.','I’d like to plan a small activity for our neighbours. Any ideas?'],['Food and changes','Talk about food and new things you have tried, with just, already and yet.','Have you tried any new food lately?'],['At the pharmacy','Explain symptoms at a pharmacy, say how long you have had them and ask for help.','Good afternoon. How can I help you?']],
  7:['Mind',['Smile','Talk about what makes you happy.','What made you smile this week?'],['The internet and the brain','Discuss how the internet affects us.','Do you think we spend too much time online?'],['Intelligence','Talk about skills, intelligence and achievements.','What achievement are you proud of?'],['Describe an object','Describe an object and say what you use it for, without its name.','I’m thinking of an object. No, wait, you start! Describe something in your kitchen.']],
  8:['Art',['Musical taste','Talk about your taste in music and favourite songs.','What kind of music do you listen to?'],['Unusual art','Talk about art and artists.','Do you like going to museums?'],['Telling stories','Describe a film or a book you like.','What’s the last film you really enjoyed?'],['Show interest','Show interest and keep a conversation going.','Guess what! I started painting last week.']],
  9:['Money',['Spending money','Talk about how you spend and save money, using would and could.','What would you do if you had a little more money?'],['Getting and giving','Talk about charities and helping people.','Have you ever helped a charity?'],['Your skills','Talk about your skills and how they could help others.','What could you teach other people?'],['Refund','Return clothes to a shop and ask for a refund politely.','Hello there. Is there a problem with the shirt?']],
  10:['Science & Technology',['Devices','Describe and compare things you own.','Is your new phone better than your old one?'],['When it works','Describe technology and how you use it.','Which app do you use the most, and why?'],['Space jobs','Discuss what a person needs for a special job.','What does a person need to become an astronaut?'],['Phone calls','Make formal and informal phone calls.','Hello, City Services. How can I help you?']],
  11:['Natural World',['Natural wonders','Talk about beautiful natural places.','What’s the most beautiful place you have seen in nature?'],['Wildlife','Talk about animals and wildlife photos.','Do you like watching animals?'],['Plastic','Talk about the causes and effects of plastic waste.','How much plastic do you use in a week?'],['Power cut','Tell a story and show interest.','You won’t believe it. We had no electricity last night!']],
  12:['Media',['The news','Talk about the good and bad sides of online news.','How do you usually follow the news?'],['Watching TV','Talk about TV viewing habits.','Do you watch one episode a day or a whole season at once?'],['Advertising','Talk about what makes a good advert.','Which advert do you remember well?'],['Opinions','Give and respond to opinions.','I think books are better than films. What do you think?']]
  };
  const speaking={};
  Object.keys(T).forEach(u=>{const [name,...ls]=T[u];
    ls.forEach((l,i)=>{speaking[u+'.'+(i+1)]={title:u+'.'+(i+1)+' · '+l[0],place:u+'.'+(i+1)==='6.4'?'a pharmacy':'a quiet café',relation:({'5.4':'job interviewer','6.4':'pharmacist','9.4':'shop assistant','10.4':'person on the phone','3.4':'ticket officer'})[u+'.'+(i+1)]||'friend',goal:l[1],starter:()=>(/^(Hello|Hey|Good )/.test(l[2])?'':'Hi Erhan! ')+l[2]};});
    speaking[u+'-review']={title:'Unit '+u+' · '+name,place:'a quiet café',relation:'friend',goal:'Have a natural conversation and move through these topics one by one: '+ls.map(l=>l[1]).join(' '),starter:()=>'Hi Erhan! Good to see you. '+ls[0][2]};
  });

  // ---------- durum
  const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#039;'}[c]));
  const att=s=>esc(JSON.stringify(String(s)));
  const day=(n)=>{const d=new Date();d.setDate(d.getDate()+(n||0));return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');};
  function read(k){try{return JSON.parse(localStorage.getItem(k)||'{}')||{};}catch(e){return {};}}
  function load(){const s=read(KEY);s.steps=s.steps||{};s.recall=s.recall||{};s.miss=s.miss||{};s.err=Array.isArray(s.err)?s.err:[];return s;}
  function save(fn){const s=load();fn(s);try{localStorage.setItem(KEY,JSON.stringify(s));localStorage.setItem('ares_sync_dirty_at_v1',String(Date.now()));if(window.aresCloudMarkDirty)window.aresCloudMarkDirty();}catch(e){}}
  const unitOf=id=>parseInt(id,10);
  // Bilinemeyen kelime 60 günlük programın tekrar kartlarına düşer (bir çalışmada en çok 5)
  function toProgram(ws){
    if(!ws.length) return; const s=read('ares_sahne_v1'); s.prog=s.prog&&typeof s.prog==='object'?s.prog:{}; const p=s.prog; p.words=Array.isArray(p.words)?p.words:[];
    ws.slice(0,5).forEach(w=>{const o=p.words.find(x=>x.en===w.en); if(o){o.i=0;o.next=day(1);} else p.words.push({en:w.en,tr:w.tr,i:0,next:day(1)});});
    try{localStorage.setItem('ares_sahne_v1',JSON.stringify(s));}catch(e){}
  }
  const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
  const full=x=>x[0]==='c'?(/___/.test(x[1])?x[1].replace('___',x[2][0]).replace(/ ’/g,'’'):x[2][0]):x[2];
  const right=(x,said)=>x.slice(2).some(a=>window.ARES_LESSONS.canon(a)===window.ARES_LESSONS.canon(said));

  // ---------- ekran
  const STEPS=[['Kelime','📚'],['Gramer','🧠'],['Dinle','🎧'],['Alıştır','🧩'],['Konuş','🗣️']];
  let H=null;
  const btn=(t,f,p)=>`<button type="button" class="pill${p?' primary':''}" onclick="${f}">${t}</button>`;
  const say=t=>`<button type="button" class="spk" aria-label="Dinle" onclick="ARES_HUB.say(${att(t)})">🔊</button>`;
  const line=(en,tr,sub)=>`<div class="hub-line">${say(sub?en+'. '+sub:en)}<div><b>${esc(en)}</b>${tr?` <span>${esc(tr)}</span>`:''}${sub?`<small>${esc(sub)}</small>`:''}</div></div>`;
  function start(id,step){H={id,unit:unitOf(id),mode:'ders',step};reset();}
  function reset(){H.i=0;H.ok=0;H.first=true;H.show=false;H.fb=null;H.bad=[];const l=L[H.id];
    if(H.mode==='ders') H.q=H.step===3?shuffle(l.x.slice(0,5)).concat(l.x.slice(5)).map(prep):H.step===2?l.l.q.map(q=>prep(['c',q[0],q[1]])):[];
  }
  const prep=x=>({x,opts:x[0]==='c'?shuffle(x[2]):null});
  function lessonView(id){
    if(!H||H.id!==id||H.mode!=='ders'){const d=load().steps[id]||[];let s=[0,1,2,3,4].find(i=>!d.includes(i));start(id,s===undefined?0:s);}
    return `<div id="hubBox">${html()}</div>`;
  }
  function recallView(u){
    if(!H||H.mode!=='hatirla'||H.unit!==u||H.end) startRecall(u);
    return `<div id="hubBox">${html()}</div>`;
  }
  function startRecall(u){
    const m=load().miss[u]||[], w=R[u].w, a=w.filter(x=>m.includes(x.en)), b=shuffle(w.filter(x=>!m.includes(x.en)));
    const c=shuffle(R[u].x.filter(x=>x[0]==='c')).slice(0,2), t=shuffle(R[u].x.filter(x=>x[0]==='t')).slice(0,3);
    H={id:'R'+u,unit:u,mode:'hatirla',step:0,cards:shuffle(a).slice(0,5).concat(b).slice(0,8),known:0,end:false,i:0,ok:0,first:true,show:false,fb:null,bad:[],q:c.concat(t).map(prep)};
  }
  function draw(top){const b=document.getElementById('hubBox');if(!b)return;b.innerHTML=html();if(top)b.scrollIntoView({block:'start'});}
  function html(){return H.mode==='hatirla'?recallHtml():lessonHtml();}
  function lessonHtml(){
    const l=L[H.id], done=load().steps[H.id]||[], s=H.step;
    const bar=`<nav class="hub-steps" aria-label="Ders adımları">${STEPS.map((x,i)=>`<button type="button" class="${i===s?'on':done.includes(i)?'done':''}" ${i===s?'aria-current="step"':''} onclick="ARES_HUB.go(${i})"><i aria-hidden="true"></i>${done.includes(i)&&i!==s?'✓ ':''}${x[0]}</button>`).join('')}</nav>`;
    const head=`<div class="hint">${H.id} · ${esc(l.goal)}</div><h3 class="hub-t">${esc(l.t)}</h3>`;
    let b='';
    if(s===0) b=`<p class="hint">Her kelimeyi dinle, sesli tekrar et.</p>${l.w.map(w=>line(w.en,w.tr,w.ex)).join('')}<h4 class="hub-h">Hazır kalıplar</h4>${l.p.map(p=>`<div class="hub-line">${say(p[0])}<div><b>${esc(p[0])}</b><small>${esc(p[1])}</small></div></div>`).join('')}<div class="hub-act">${btn('Tamam → Gramer','ARES_HUB.done()',1)}</div>`;
    if(s===1) b=`<h4 class="hub-h">${esc(l.g.t)}</h4><ul class="hub-ul">${l.g.n.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>${l.g.ex.map(p=>`<div class="hub-line">${say(p[0])}<div><b>${esc(p[0])}</b><small>${esc(p[1])}</small></div></div>`).join('')}<div class="hub-note"><b>Sık yapılan hata</b><br>❌ ${esc(l.g.bad)}<br>✅ ${esc(l.g.ok)}</div><div class="hub-act">${btn('Anladım → Dinle','ARES_HUB.done()',1)}</div>`;
    if(s===2) b=`<h4 class="hub-h">🎧 ${esc(l.l.t)}</h4><p class="hint">Önce metne bakmadan dinle, sonra soruları cevapla.</p><div class="hub-act">${btn('▶️ Dinle','ARES_HUB.listen()',1)}${btn('🐢 Yavaş','ARES_HUB.listen(1)')}${btn(H.txt?'Metni gizle':'Metni göster','ARES_HUB.text()')}</div>${H.txt?`<p class="hub-note" lang="en">${esc(l.l.s)}</p>`:''}${H.i<H.q.length?quiz():`<p class="hub-ok">✓ ${H.q.length} sorudan ${H.ok} doğru</p><div class="hub-act">${btn('Devam → Alıştır','ARES_HUB.done()',1)}${btn('Tekrar dene','ARES_HUB.go(2)')}</div>`}`;
    if(s===3) b=H.i<H.q.length?quiz():`<div class="hub-big">${H.ok} / ${H.q.length} doğru</div><p class="hint">${H.ok===H.q.length?'Hepsi doğru, harika!':'Takıldığın cümleler günlük konuşmanda Ares’in sorularına girecek.'}</p><div class="hub-act">${btn('Devam → Konuş','ARES_HUB.done()',1)}${btn('Baştan','ARES_HUB.go(3)')}</div>`;
    if(s===4) b=`<p>Önce kendi cevabını hazırla, sonra bakmadan söyle.</p>${lhPersonal(H.id.replace('.',''),esc(l.say))}<div class="hub-act">${btn('🗣️ Arkadaşınla konuş',`ARES_HUB.speak(0)`,1)}${btn('👩‍🏫 Theresa ile kontrol',`ARES_HUB.speak(1)`)}</div><div class="hub-act">${btn('✓ Dersi bitir','ARES_HUB.finish()')}</div>${done.length===5?'<p class="hub-ok">✓ Bu ders tamam.</p>':''}${done.includes(4)?`<div class="hub-act">${btn(+H.id.split('.')[1]<4?'Sonraki ders →':'Ünite tekrarı →',`navigate('languagehubunit${H.unit}',null,${H.id.split('.')[1]})`,1)}</div>`:''}`;
    return bar+`<div class="card hub">${head}${b}</div>`;
  }
  function quiz(){
    const q=H.q[H.i], x=q.x, f=H.fb;
    const box=x[0]==='c'
      ?`<div class="hub-big" lang="en">${esc(x[1])}</div><div class="hub-opts">${q.opts.map((o,i)=>`<button type="button" lang="en" class="pill${f&&o===x[2][0]?' good':''}${f&&f.said===o&&o!==x[2][0]?' hub-bad':''}" ${f?'disabled':''} onclick="ARES_HUB.pick(${i})">${esc(o)}</button>`).join('')}</div>`
      :`<div class="hint">İngilizcesini söyle, sonra yaz:</div><div class="hub-big">${esc(x[1])}</div><input id="hubIn" class="quiz-input" lang="en" autocomplete="off" autocapitalize="sentences" placeholder="İngilizcesi…" value="${f?esc(f.said):''}" ${f?'disabled':''} onkeydown="if(event.key==='Enter')ARES_HUB.check()">${f?'':`<div class="hub-act">${btn('Kontrol et','ARES_HUB.check()',1)}${btn('Bilmiyorum','ARES_HUB.check(1)')}</div>`}`;
    const fb=f?`<div class="hub-note" aria-live="polite">${f.ok?'<b class="hub-ok">✓ Doğru</b>':`<b>${x[0]==='c'?'Doğrusu':'Şununla karşılaştır'}:</b>`}<div class="hub-line">${say(full(x))}<div><b lang="en">${esc(full(x))}</b></div></div></div><div class="hub-act">${btn('Devam →','ARES_HUB.next()',1)}${!f.ok&&x[0]==='t'&&f.said?btn('Benimki de doğruydu','ARES_HUB.mine()'):''}</div>`:'';
    return `<div class="hint" style="margin-top:12px">Soru ${H.i+1} / ${H.q.length}</div>${box}${fb}`;
  }
  function recallHtml(){
    const r=R[H.unit], n=H.cards.length;
    const head=`<div class="hint">⚡ HATIRLA · 5 DAKİKA</div><h3 class="hub-t">${esc(r.t)}</h3>`;
    if(H.step===0){
      const w=H.cards[H.i];
      return `<div class="card hub">${head}<div class="hint">Kelime ${H.i+1} / ${n}</div><div class="hub-big">${esc(w.tr)}</div>${H.show?line(w.en,'',w.ex)+`<div class="hub-act">${btn('✓ Bildim','ARES_HUB.card(1)',1)}${btn('✗ Bilemedim','ARES_HUB.card(0)')}</div>`:`<p class="hint">İngilizcesini sesli söyle, sonra bak.</p><div class="hub-act">${btn('👁 Göster','ARES_HUB.show()',1)}</div>`}</div>`;
    }
    if(H.i<H.q.length) return `<div class="card hub">${head}${quiz()}</div>`;
    return `<div class="card hub">${head}<div class="hub-big">✓ Tekrar tamam</div><p>Kelimeler: <b>${H.known} / ${n}</b> · Cümleler: <b>${H.ok} / ${H.q.length}</b></p>${H.known<n?'<p class="hint">Bilemediğin kelimeler yarın konuşma programındaki tekrar kartlarına gelecek.</p>':''}<p>Şimdi bunları 2 dakika konuşarak kullan.</p><div class="hub-act">${btn('🗣️ 2 dakika konuş','ARES_HUB.speak(0)',1)}${btn('Bir tur daha','ARES_HUB.again()')}${btn('Ünitelere dön',"navigate('languagehub')")}</div></div>`;
  }
  function answer(ok,said){
    const x=H.q[H.i].x; H.fb={ok,said}; if(ok) H.ok++;
    const id=H.unit+'1h'+H.i; // lhRecordResult ünite numarasını buradan okur
    lhRecordResult(id,ok,full(x),said||'—');
    if(H.mode==='hatirla'||H.step===3) save(s=>{const b=full(x);s.err=s.err.filter(e=>e.b!==b);if(!ok)s.err=[{u:H.unit,b}].concat(s.err).slice(0,30);});
    draw();
  }
  function endRecall(){H.end=true;save(s=>{s.recall[H.unit]={d:day(),k:H.known,n:H.cards.length};});toProgram(H.bad);}
  window.ARES_HUB={
    lessonView,recallView,speaking,L,R,
    hasRecall:u=>!!R[u],
    unitDone:u=>{const s=load().steps;return Object.keys(L).filter(k=>unitOf(k)===u&&(s[k]||[]).length===5).length;},
    say:t=>lhSpeak(t),
    go(i){H.step=i;H.txt=false;reset();draw(true);},
    done(){save(s=>{const a=s.steps[H.id]=s.steps[H.id]||[];if(!a.includes(H.step))a.push(H.step);});this.go(Math.min(4,H.step+1));},
    finish(){save(s=>{const a=s.steps[H.id]=s.steps[H.id]||[];if(!a.includes(4))a.push(4);});draw();},
    listen(slow){speakRate(L[H.id].l.s,slow?0.65:1);},
    text(){H.txt=!H.txt;draw();},
    pick(i){if(H.fb)return;const q=H.q[H.i],o=q.opts[i];answer(o===q.x[2][0],o);},
    check(skip){if(H.fb)return;const el=document.getElementById('hubIn'),v=(el&&el.value||'').trim();if(skip)return answer(false,'');if(!v){if(el)el.focus();return;}answer(right(H.q[H.i].x,v),v);},
    // Öğrenci kendi cümlesinin de doğru olduğunu söylerse kayıtlı hata geri alınır
    mine(){const b=full(H.q[H.i].x);H.fb.ok=true;H.ok++;save(s=>{s.err=s.err.filter(e=>e.b!==b);});
      const m=lhStoreGet('ares_lh_mistakes',[]),k=m.findIndex(e=>e.correct===b);if(k>-1){m.splice(k,1);lhStoreSet('ares_lh_mistakes',m);}
      const st=lhStoreGet('ares_lh_stats',{}),u=st['u'+H.unit];if(u){u.right++;lhStoreSet('ares_lh_stats',st);}this.next();},
    next(){H.i++;H.fb=null;if(H.mode==='hatirla'&&H.i>=H.q.length)endRecall();draw();const el=document.getElementById('hubIn');if(el)el.focus({preventScroll:true});},
    show(){H.show=true;draw();lhSpeak(H.cards[H.i].en);},
    card(ok){const w=H.cards[H.i];if(ok)H.known++;else H.bad.push(w);save(s=>{const a=(s.miss[H.unit]||[]).filter(e=>e!==w.en);if(!ok)a.push(w.en);s.miss[H.unit]=a;});H.show=false;H.i++;if(H.i>=H.cards.length){H.step=1;H.i=0;}draw();},
    again(){startRecall(H.unit);draw(true);},
    speak(teacher){const id=H.mode==='hatirla'?R[H.unit].lesson:H.id;if(H.mode==='ders')save(s=>{const a=s.steps[id]=s.steps[id]||[];if(!a.includes(4))a.push(4);});(teacher?lhTheresa:lhFriendSpeak)(id);},
    // ---------- 60 günlük program bağlantısı (speaking.html)
    forScene(id){const u={socialising:1,school:5,supermarket:6,restaurant:6,pharmacy:6,directions:3,hotel:3,train:3,airport:3,passport:3}[id];return u?{unit:u,title:R[u].t,last:(load().recall[u]||{}).d||''}:null;},
    // Bu üniteyi çalıştıysa Ares kelimelerini ve takıldığı cümleleri konuşmaya katar
    focus(id){const f=this.forScene(id);if(!f)return '';const s=load(),u=f.unit,ks=Object.keys(L).filter(k=>unitOf(k)===u&&(s.steps[k]||[]).includes(0));if(!s.recall[u]&&!ks.length)return '';
      const pool=s.recall[u]?R[u].w:[].concat(...ks.map(k=>L[k].w)),miss=s.miss[u]||[];
      const w=pool.filter(x=>miss.includes(x.en)).concat(shuffle(pool.filter(x=>!miss.includes(x.en)))).slice(0,6).map(x=>x.en),e=s.err.filter(x=>x.u===u).slice(0,2).map(x=>'"'+x.b+'"');
      return '\nCOURSE UNIT HE STUDIED (never mention it): '+f.title+'. Only where it fits the situation, ask a question that lets him use one or two of these words: '+w.join(', ')+'.'+(e.length?' He had trouble with sentences like '+e.join(' and ')+'; give him a natural chance to use the same structure.':'');}
  };
})();
