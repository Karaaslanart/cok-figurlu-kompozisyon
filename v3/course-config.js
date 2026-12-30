/**
 * YEGITEK26GS120201 — 12. Sınıf Görsel Sanatlar
 * "Çok Figürlü Kompozisyon Çizimi" — 15 Sahnelik Etkileşimli SCORM Yapılandırması
 *
 * Tüm dış görseller yalnızca doğrulanmış telifsiz (Public Domain / CC0) müze eserlerinden
 * ve proje klasöründeki telifsiz YZ illüstrasyonlarından seçilmiştir.
 */
window.COURSE_CONFIG = {
  courseCode: "YEGITEK26GS120201",
  courseTitle: "Çok Figürlü Kompozisyon Çizimi",
  sceneTitle: "Çok Figürlü Kompozisyon Çizimi",
  grade: "12. Sınıf",
  subject: "Görsel Sanatlar",
  theme: "2. Tema: Çizgiden Boyuta",
  autoPlay: true,
  autoAdvanceOnEnd: false,
  resumeMode: "auto",
  restartWhenCompleted: true,
  scorm: {
    completionThresholdPercent: 100,
    completionStatus: "completed",
    debug: true
  },

  // Menü ağaç grupları (Articulate Storyline hiyerarşisi)
  menuGroups: [
    { id: "ak1", title: "Öğrenme Akışı 1" },
    { id: "ak2", title: "Öğrenme Akışı 2" }
  ],

  /* Tüm görseller için görme engelli kullanıcılar adına açıklayıcı betimlemeler (WCAG 2.1 AA) */
  imageAlts: {
    "assets/images/s02_hero.webp": "Güneşli bir şehir meydanında farklı yaş ve duruşlarda çok sayıda figürün ön, orta ve arka planda derinlik oluşturacak biçimde yerleştirildiği çok figürlü kompozisyon illüstrasyonu.",
    "assets/images/s03_02_panel_1.webp": "Ayakta duran tek bir insan figürünün baş-gövde oranlarını ve hareket eksenini gösteren temel geometrik çizim şeması.",
    "assets/images/s03_02_panel_2.webp": "Tek bir insan figürünün ağırlık merkezi, omuz-kalça eğimi ve vücut oranlarını belirginleştiren karakalem duruş çalışması.",
    "assets/images/s03_02_panel_3.webp": "Tek bir insan figürünün hareketini, giysi kıvrımlarını ve ayrıntılarını tonlamayla gösteren tamamlanmış karakalem etüdü.",
    "assets/images/s03_03_gozlem.webp": "Yürüyen, eğilen ve oturan farklı insan figürlerinin hareket ve duruşlarını hızlı çizgilerle yakalayan gözlem etütleri sayfası.",
    "assets/images/s03_04_sahne.webp": "Aynı mekân içinde birden fazla insan figürünün ön, orta ve arka planlara dengeli biçimde yerleştirildiği çok figürlü sahne kurgusu çizimi.",
    "assets/images/s03_04_a.webp": "Birbirine dönük duran ve jestleriyle iletişim kuran iki insan figürünün etkileşimini gösteren karakalem etüt.",
    "assets/images/s03_04_b.webp": "Figürlerin bulundukları çevre ve mimari mekânla kurduğu ölçek ve konum ilişkisini gösteren karakalem çizim.",
    "assets/images/s03_05_vangogh_ekici.webp": "Vincent van Gogh’un 1881 tarihli Darı Ekici eseri: Geniş bir tarlada öne eğilerek tohum saçan tek bir köylü figürü, hareketli fırça dokusuyla tek figürlü kompozisyonu örnekler.",
    "assets/images/s03_05_madam_x.webp": "Halil Paşa’nın 1889 tarihli Madam X portresi: Sade bir arka plan önünde zarif duruşuyla izleyiciye bakan tek kadın figürü, tek figürde oran ve ifade örneği sunar.",
    "assets/images/s03_05_gezintide_kadinlar.webp": "Osman Hamdi Bey’in 1887 tarihli Gezintide Kadınlar tablosu: Açık bir alanda bir arada yürüyen ve sohbet eden geleneksel giysili kadın figürleri, çok figürlü bir sahnede hikâye ve mekân bütünlüğü kurar.",
    "assets/images/s03_05_patates_yiyenler.webp": "Vincent van Gogh’un 1885 tarihli Patates Yiyenler litografisi: Loş bir lamba ışığı altında aynı masa etrafında toplanıp patates paylaşan beş köylü figürü, çok figürlü bir sahnede dramatik bir hikâye ve güçlü bir aile etkileşimi kurar.",
    "assets/images/s03_05_railway.webp": "Édouard Manet’nin 1873 tarihli Demiryolu tablosu: Demir parmaklık önünde oturan bir kadın ile arkasındaki tren buharına bakan küçük bir kız çocuğu, farklı yönlere bakan iki figür arasında dramatik bir ilişki oluşturur.",
    "assets/images/s03_04_c.webp": "Gözlem çizimlerinden yola çıkarak çok sayıda figürü aynı yüzeyde düzenli bir grup ve derinlik içinde birleştiren siyah-beyaz karakalem kompozisyon çalışması.",
    "assets/images/pd_04_renoir_semsiyeler.webp": "Pierre-Auguste Renoir’ın yak. 1881–1886 tarihli Şemsiyeler tablosu: Ön planda büyük ve net resmedilmiş sepet taşıyan genç kadın ile şemsiyeli kadın ve çocuklar, orta ve arka planda şemsiyeler altında giderek küçülüp sadeleşen kalabalık figürlerle derinlik oluşturur.",
    "assets/images/pd_04_millet_basak.webp": "Jean-François Millet’nin 1855–1856 tarihli Başak Toplayanlar tablosu: Ön planda tarlada eğilerek başak toplayan üç köylü kadın, aralarındaki dengeli boşluklar ve arka plandaki uzak hasat sahnesiyle güçlü bir doluluk-boşluk düzeni sunar.",
    "assets/images/s11_03_park.webp": "Ağaçlıklı bir park yolunda ön planda oyuncak arabayla oynayan ve koşan iki çocuk, orta planda bankta oturan ve yürüyen kişiler, arka planda uzaklaşan figürlerin yer aldığı karakalem park çizimi.",
    "assets/images/s11_03_okul.webp": "Okul binası önündeki bahçede orta planda top oynayan hareketli dört öğrenci grubu ile kenarlarda sohbet eden ve yürüyen öğrencilerin yer aldığı karakalem okul bahçesi çizimi.",
    "assets/images/s11_03_pazar.webp": "Tenteli tezgâhlar arasında sol ön planda poşet uzatan pazarcı, alışveriş yapan anne ve tezgâhı işaret eden küçük çocuk ile arka planda pazarda dolaşan insanların yer aldığı karakalem pazar yeri çizimi.",
    "assets/images/s11_03_durak.webp": "Şehir caddesindeki toplu taşıma durağında bekleyen el ele tutuşmuş anne-çocuk, bastonlu yaşlı adam ve diğer yolcuların farklı duruşlarını gösteren karakalem durak çizimi.",
    "assets/images/s05_det_durus.webp": "Duruşlar vurgusu: Toplu taşıma durağında el ele bekleyen anne ve küçük çocuk ile hemen yanlarında bastonuna yaslanarak ayakta duran yaşlı adamın farklı beden duruşlarını gösteren figür kesiti.",
    "assets/images/s05_det_hareket.webp": "Hareketler vurgusu: Okul bahçesinde bir topun etrafında koşan, eğilen ve kollarını uzatan dört öğrencinin dinamik hareket hâlini gösteren figür kesiti.",
    "assets/images/s05_det_yon.webp": "Yönler vurgusu: Parkta solda öne eğilip oyuncak arabayı süren çocuk ile sağda ona doğru koşan diğer çocuğun farklı yönelimlerini gösteren figür kesiti.",
    "assets/images/s05_det_iliski.webp": "Figür ilişkileri vurgusu: Pazar tezgâhında alışveriş poşeti uzatan satıcı, poşeti alan anne ve satıcıyı işaret eden küçük çocuğun karşılıklı iletişimini gösteren figür kesiti.",
    "assets/images/s05_photo_park.webp": "Çocuk parkında renkli kaydırak ve oyun alanında koşan, tırmanan ve farklı yönlere hareket eden çocukların bulunduğu kalabalık günlük yaşam fotoğrafı.",
    "assets/images/s05_photo_okul.webp": "Güneşli okul bahçesinde bir arada top oynayan, yürüyen ve sohbet eden öğrencilerin hareket hâlindeki renkli fotoğrafı.",
    "assets/images/s05_photo_pazar.webp": "Kapalı köy pazar yerinde sebze-meyve tezgâhları arasında alışveriş yapan ve sohbet eden kalabalık insanların renkli fotoğrafı.",
    "assets/images/s05_photo_durak.webp": "Şehir caddesindeki toplu taşıma durağında bankta oturan, ayakta bekleyen ve telefonuna bakan yolcuların farklı duruşlarını gösteren renkli fotoğraf.",
    "assets/images/s05_photo_ufakliklar_ref.webp": "Kırsal bir bahçede tavuklara yem atan iki küçük kız çocuğunu gösteren renkli gözlem fotoğrafı.",
    "assets/images/pd_05_jacque_ufakliklar.webp": "Charles Émile Jacque’ın 1864 tarihli Ufaklıklar! baskısı: Kırsal bir avluda tavuklar ve çocukların günlük yaşam içindeki doğal duruş ve gruplaşmalarını yansıtan gravür.",
    "assets/images/s05_eksik_1_pazar.webp": "Pazar yerinde sebze-meyve tezgâhları önünde alışveriş yapan satıcı ve müşterilerin oluşturduğu kalabalık günlük yaşam fotoğrafı.",
    "assets/images/s05_eksik_2_konser.webp": "Bir konser alanında sahneye dönük kalabalık izleyicilerin ritmik yerleşimini ve hareketli kollarını gösteren konser fotoğrafı.",
    "assets/images/s05_eksik_3_durak.webp": "Toplu taşıma durağında farklı yönlere bakan, oturan ve ayakta bekleyen yolcuların doğal duruşlarını gösteren fotoğraf.",
    "assets/images/s05_eksik_4_kafe.webp": "Kafe ve havalimanı sırasında yan yana ve arka arkaya dizilmiş insanların mekân içindeki gruplaşmasını gösteren fotoğraf.",
    "assets/images/s05_eksik_5_zeybek.webp": "Halk oyunları gösterisinde ön planda kollarını açarak dans eden büyük figürler, orta ve arka planda küçülen diğer dansçılar ve izleyicilerle belirgin plan derinliği sunan fotoğraf.",
    "assets/images/s05_eksik_6_karpuz.webp": "Karpuz tezgâhı başında çalışan figürlerin canlı kırmızı ve yeşil renk kontrastlarıyla çevreden ayrılıp ilk bakışta öne çıktığı fotoğraf.",
    "assets/images/pd_06_bruegel_koy_dugunu.webp": "Pieter Bruegel the Elder’ın 1567 tarihli Köy Düğünü tablosu: Uzun ziyafet masası etrafında sağ önde yemek taşıyan iki figür, masada yan yana oturan davetliler ve ortada gelin figürü çapraz derinlik ve anlamlı bir bütünlük kurar.",
    "assets/images/pd_06_homer_kirbac.webp": "Winslow Homer’ın 1872 tarihli Kırbaç Şaklatma tablosu: Kır okulunun önünde el ele tutuşup koşarak zincir oluşturan dokuz çocuk figürü, eğimli gövde duruşları ve sağdan sola yönelen dinamik akışla güçlü bir hareket birliği yaratır.",
    "assets/images/pd_06_calli_zeybekler.webp": "İbrahim Çallı’nın 1923 tarihli Zeybekler Kurtuluş Savaşında tablosu: Dağlık bir Anadolu köyü önünde sol tarafta cepheye uğurlayan üç kadın ve onlara dönük oturan silahlı zeybek, merkezde beyaz atın yükünü bağlayan zeybek ve sağ tarafta vedalaşma anını izleyen ayaktaki iki zeybek, figürlerin birbirleriyle ve mekânla kurduğu güçlü ilişkiyi gösterir.",
    "assets/images/pd_06_boilly_turk_bahcesi.webp": "Louis-Léopold Boilly’nin 1812 tarihli Türk Bahçesine Giriş tablosu: Bahçe kapısı önünde sol, orta ve sağda kümelenen çok sayıda ziyaretçi figürü, bakış ve jestlerle kalabalık bir sosyal sahneyi dengeli biçimde düzenler.",
    "assets/images/pd_06_kauffmann_aeneis.webp": "Angelica Kauffmann’ın 1788 tarihli Augustus ve Octavia’ya Aeneis Destanı’nı Okurken tablosu: Solda destanı okuyan şair, merkezde bayılan Octavia ve ona sarılıp destek olan figürler, sahne dramını güçlü jest ve bakışlarla merkeze toplar.",
    "assets/images/pd_07_degas_cassatt_on.webp": "Edgar Degas’nın 1879 tarihli Mary Cassatt İçin Etüt çizimi: Ayakta duran kadın figürünün dış hatları ve giysi kıvrımları hızlı, akıcı ve belirgin kontur çizgileriyle ifade edilerek çizgisel anlatımı örnekler.",
    "assets/images/pd_07_rembrandt_yoksullar.webp": "Rembrandt’ın 1648 tarihli Kapıda Sadaka Alan Yoksullar gravürü: Zengin açık-koyu tarama ve derin gölge geçişleriyle kapı önündeki figürlere hacim ve atmosfer kazandırarak tonal anlatımı örnekler.",
    "assets/images/pd_07_allers_sut_arabasi.webp": "Christian Wilhelm Allers’ın 1889 tarihli Berlin’de C. Bolle Mandırası’nın Süt Arabası çizimi: Ön plandaki çocuklar ve süt arabası etrafındaki figürlerde zengin açık-koyu ton geçişleri, arka plandaki binalarda ise yumuşak açık tonlarla tonal anlatım ve derinlik oluşturur.",
    "assets/images/s07_araclar.webp": "Beyaz zemin üzerinde sol tarafta 2B’den 6B’ye dereceli kurşun kalemler ve ton şeritleri, ortada siyah füzen çubuğu ve tozu, sağda kiremit rengi sangin çubuğu ve izinin birlikte gösterildiği çizim araçları görseli.",
    "assets/images/pd_07_michelangelo_uc_figur.webp": "Michelangelo Buonarroti’nin 1496–1503 tarihli Elleri Birleştirilmiş Üç Dökümlü Figür çizimi: Diz çökmüş ve ayakta duran üç figürün giysi kıvrımları ve oranları net, disiplinli paralel tarama ve güçlü kontur çizgileriyle çizilmiştir.",
    "assets/images/pd_07_degas_cassatt_arka.webp": "Edgar Degas’nın 1879 tarihli Mary Cassatt İçin Etüt arka yüz çizimi: Figürün sırt duruşu ve şapka biçimi kalın-ince çizgi değişkenliğiyle yalın ve ifadeli biçimde aktarılmıştır.",
    "assets/images/s11_04_yontem_yanyana.webp": "Solda yalnızca temiz kontur çizgileriyle çizilmiş çizgisel anlatım örneği, sağda ise ışık-gölge ve açık-koyu değerlerle hacimlendirilmiş tonal anlatım örneğinin yan yana karşılaştırılması.",
    "assets/images/s11_04_yontem_sol_cizgisel.webp": "Pazar yeri sahnesinin yalnızca kontur çizgileriyle oluşturulmuş çizgisel anlatım karakalem örneği.",
    "assets/images/s11_04_yontem_sag_tonal.webp": "Pazar yeri sahnesinin ışık-gölge ve açık-koyu ton değerleriyle hacimlendirilmiş tonal anlatım karakalem örneği.",
    "assets/images/s07_arac_kursun.webp": "2B, 3B, 4B, 5B ve 6B dereceli beş mavi kurşun kalem ile uçlarının hemen altında B derecesi arttıkça açıktan koyuya doğru koyulaşan beş ayrı karalama ton şeridi.",
    "assets/images/pd_07_vangogh_yipranmis.webp": "Vincent van Gogh’un 1882 tarihli Yıpranmış karakalem çizimi: Sandalyede oturup başını elleri arasına almış yaşlı adam figürü, dereceli kurşun kalemle oluşturulan yoğun koyu tonlar ve dokulu taramalarla duygusal etki kazanır.",
    "assets/images/s07_arac_fuzen.webp": "Siyah dikdörtgen füzen (kömür kalem) çubuğu, çevresine dağılmış ince kömür kırıntıları ve alt kısmında geniş, yumuşak açık-koyu dumanlı füzen sürüş izi.",
    "assets/images/pd_07_millet_odun.webp": "Jean-François Millet’nin 1858 tarihli Odun Taşıyan Kadınlar füzen çizimi: Sırtlarında büyük odun demetleri taşıyan iki kadın figürü, füzenin yumuşak ve koyu siyah tonlarıyla güçlü bir ışık-gölge atmosferi içinde betimlenmiştir.",
    "assets/images/s07_arac_sangin.webp": "Silindirik kiremit rengi sangin çizim çubuğu, kırık pigment parçacıkları ve altında sıcak kızıl-kahverengi sangin tarama izi.",
    "assets/images/pd_07_sandby_sangin.webp": "Paul Sandby’nin 1754 tarihli Biri Kırbaç Tutan İki Adam sangin çizimi: Yan yana ayakta duran iki figür, sıcak kiremit rengi sangin kalemle çizgi ve yumuşak gölgelerle işlenmiştir.",
    "assets/images/pd_08_raffaello_atina_okulu.webp": "Raffaello’nun 1509–1511 tarihli Atina Okulu freski: Kemerli mimari yapının tam merkezinde Platon ve Aristoteles yer alır; sol ve sağdaki filozof grupları birbirini tartarak simetrik denge oluşturur.",
    "assets/images/pd_08_bruegel_avcilar_karda.webp": "Pieter Bruegel the Elder’ın 1565 tarihli Avcılar Karda tablosu: Sol ön plandaki koyu tonlu avcılar, köpekler ve ağaç kütlesi, sağ arka plandaki geniş aydınlık kar vadisi ve buz pateni yapan figürlerle asimetrik denge kurar.",
    "assets/images/pd_08_rembrandt_gece_devriyesi.webp": "Rembrandt’ın 1642 tarihli Gece Devriyesi tablosu: Koyu arka plan ve kalabalık muhafız grubu içinde parlak ışıkla aydınlatılan yüzbaşı ile sarı elbiseli kız figürü güçlü ışık-gölge kontrastıyla odak noktası oluşturur.",
    "assets/images/pd_08_sandby_james_gandon.webp": "Paul Sandby’nin 1780 tarihli James Gandon ve Ailesi çizimi: Aile bireylerinin bakış yönleri ve el jestleri merkezdeki figüre doğru yönelerek izleyicinin dikkatini odak noktasına toplar.",
    "assets/images/pd_08_cristall_piramidal.webp": "Joshua Cristall’ın Kapı Önünde Aile suluboya resmi: Kapı eşiğinde oturan anne ve yanındaki çocuklar, tepede birleşen sağlam bir üçgen (piramidal) kompozisyon düzeni oluşturur.",
    "assets/images/pd_08_thoma_dairesel.webp": "Hans Thoma’nın 1872 tarihli Halka Olup Dans Eden Çocuklar tablosu: El ele tutuşup çember oluşturan çocuklar, gözü tablo içinde sürekli döndüren dairesel bir hareket düzeni kurar.",
    "assets/images/pd_08_remington_diyagonal.webp": "Frederic Remington’ın 1890 tarihli Yale–Princeton Maçı resmi: Sağ üstten sol alta doğru hamle yapan sporcuların eğimli bedenleri, güçlü bir çapraz (diyagonal) hareket yönü yaratır.",
    "assets/images/pd_08_greuze_kizgin_kadin.webp": "Jean-Baptiste Greuze’ün 1785 tarihli Kızgın Kadın çizimi: Tartışan ve araya giren aile bireylerinin birbirine uzanan kolları ve keskin bakış yönleri figürler arasında canlı bir akış oluşturur.",
    "assets/images/pd_08_degas_bale_ritim.webp": "Edgar Degas’nın 1874 tarihli Sahnede Bale Provası tablosu: Sahne boyunca benzer duruşlarla tekrarlanan bale dansçıları ve tütü etekleri, soldan sağa dalgalanan görsel bir ritim oluşturur.",
    "assets/images/pd_08_daumier_vagon.webp": "Honoré Daumier’nin 1864 tarihli Üçüncü Mevki Vagon resmi: Ön sırada yan yana oturan yolcular ile arkada düzenli aralıklarla dizilen şapkalı baş siluetleri güçlü bir tekrar ve ritim duygusu yaratır.",
    "assets/images/pd_08_bazille_aile_bulusmasi.webp": "Frédéric Bazille’in 1867 tarihli Aile Buluşması tablosu: Terasta bir araya gelen aile üyeleri uyumlu renk paleti, gölge-ışık düzeni ve gruplamayla kompozisyonda görsel birlik oluşturur.",
    "assets/images/pd_08_dikmen_portakal.webp": "Halil Dikmen’in 1959 tarihli Portakal Toplayanlar tablosu: Portakal ağaçları altında toplayan, sepet taşıyan ve birbirine meyve uzatan çok sayıda figürün kol yönelimleri, bakışları ve jestleri sahne boyunca canlı bir hareket akışı oluşturur.",
    "assets/images/pd_08_dikmen_muzisyenler.webp": "Halil Dikmen’in yaklaşık 1940–1950 tarihli Müzisyenler tablosu: Ağaç altında çalgı çalan müzisyenler ile iki yanında onları dinleyen figürler, uyumlu renk paleti, ışık-gölge düzeni ve yarı dairesel gruplamayla güçlü bir görsel birlik kurar.",
    "assets/images/pd_09_seurat_grande_jatte.webp": "Georges Seurat’nın 1884–1886 tarihli La Grande Jatte Adasında Bir Pazar Öğleden Sonrası tablosu: Nehir kıyısında ön plandaki şemsiyeli çiftin arkasındaki figürleri kısmen kapatmasıyla örtüşme ve derinlik algısı oluşur.",
    "assets/images/pd_09_degas_ortusme.webp": "Edgar Degas’nın 1874 tarihli Sahnede Bale Provası tablosu: Ön plandaki dansçıların arka sıradaki dansçıları kısmen örtmesiyle kalabalık sahnede hangi figürün önde, hangisinin arkada olduğu net biçimde anlaşılır.",
    "assets/images/pd_09_caillebotte_paris.webp": "Gustave Caillebotte’un 1877 tarihli Paris Sokağı Yağmurlu Gün tablosu: Ön planda büyük şemsiyeli çift, orta ve arka planda giderek küçülen yayalar ve kaçış noktasına yönelen bina çizgileri çizgisel perspektifi örnekler.",
    "assets/images/pd_09_lewis_ayasofya.webp": "John Frederick Lewis’in 1838 tarihli Saray Kapısından Ayasofya ve Sultan Ahmet Camileri çizimi: Ön plandaki figürler koyu ve ayrıntılı, arka plandaki cami ve minareler ise daha açık tonlu ve yumuşak işlenerek hava perspektifini gösterir.",
    "assets/images/pd_09_namik_ismail_harman.webp": "Namık İsmail’in 1923 tarihli Harman tablosu: Ön planda harmanda çalışan ana figürler, orta planda yayılan tarla ve hayvanlar, arka planda uzak tepelerle üç planlı mekân derinliği kurulmuştur.",
    "assets/images/pd_09_breton_basakcilar.webp": "Jules Breton’ın 1859 tarihli Başakçıların Çağrılması tablosu: Ön planda yürüyen büyük başakçı figürler, orta planda diğer çalışanlar ve arka planda gün batımı ufkuyla ön-orta-arka plan ayrımı açıkça görülür.",
    "assets/images/s10_bg_empty.webp": "Geniş taş döşeli bir şehir parkı meydanı: Solda büyük gövdeli ağaç ve çiçek tarhı, arka planda ağaçlar ve kubbeli cami silueti, sağda otobüs durağı ve mavi otobüs bulunur; figürler ve mekân elemanları yerleştirilmek üzere boştur.",
    "assets/images/s10_bg_complete.webp": "Tüm mekân elemanları ve yedi figür grubunun ön, orta ve arka plana yerleştirildiği tamamlanmış çok figürlü park kompozisyonu: Sol arkada kamelya, sol önde bankta oturan iki genç, ortada yürüyen gençler, sağ ortada bastonlu adam, sağ önde el ele yürüyen baba-çocuk ve sokak lambası yer alır.",
    "assets/images/s10_item_gazebo.webp": "Ahşap direkli ve kubbe çatılı park kamelyası.",
    "assets/images/s10_item_bench.webp": "Döküm ayaklı, ahşap oturaklı park bankı.",
    "assets/images/s10_item_lamp.webp": "Yüksek siyah döküm direkli klasik sokak lambası.",
    "assets/images/s10_fig_girls_sit.webp": "Bankta yan yana oturup gülümseyerek sohbet eden iki genç kız figürü.",
    "assets/images/s10_fig_boy_walk.webp": "Sırt çantalı, ileri adım atan yürüyen genç erkek figürü.",
    "assets/images/s10_fig_elderly.webp": "Elinde bastonuyla yürüyen yaşlı adam figürü.",
    "assets/images/s10_fig_father_child.webp": "El ele tutuşarak birlikte yürüyen baba ve küçük erkek çocuk figürü.",
    "assets/images/s12_04_asamalar.webp": "Çok figürlü kompozisyon oluşturma aşamalarını sırayla özetleyen görsel akış şeması: Konu seçimi, gözlem ve eskiz, planlara yerleştirme, oran-perspektif, ışık-gölge ve tonlama.",
    "assets/images/s11_04_yontem_tonal.webp": "Işık-gölge değerleri ve açık-koyu geçişleriyle hacimlendirilmiş tonal karakalem çalışma örneği.",
    "assets/images/s11_05_malzemeler.webp": "Çalışma masası üzerinde solda hamur ve beyaz silgi, ortada boş resim kâğıdı, sağda 2B–4B dereceli kurşun kalemler ve füzen çubuğunun yer aldığı çizim malzemeleri görseli.",
    "assets/images/s11_06_pazar_yakin.webp": "Pazar yerinde sebze-meyve tezgâhı başında poşet uzatan pazarcı ile alışveriş yapan anne ve çocuğun yakın plan gözlem çizimi.",
    "assets/images/s11_pazar_1.webp": "Kalabalık semt pazarında solda domates tartan satıcı, ortada elma seçen yaşlı kadın ve küçük kız, sağda omuzunda çocuk taşıyan baba gibi farklı duruşlardaki figürlerin yer aldığı pazar fotoğrafı.",
    "assets/images/s11_pazar_2.webp": "Sabah pazar kurulumunda solda elma kasası kaldıran satıcı, ortada tenteyi düzelten pazarcı ve sağda limonları dizen satıcının hareketlerini gösteren pazar fotoğrafı.",
    "assets/images/s11_pazar_3.webp": "Pazar tezgâhının arkasından bakıldığında önde sebze-meyve seçen üç müşterinin eğilmiş duruşlarını ve satıcıyla iletişimini gösteren pazar fotoğrafı.",
    "assets/images/s11_pazar_4.webp": "Yakın plan pazar sahnesinde satıcının domates poşetini anneye uzatması ve küçük çocuğun elmalara uzanmasıyla figürler arası etkileşimi gösteren fotoğraf.",
    "assets/images/s11_08_taslak_hafif.webp": "Seçilen pazar yeri eskizinin resim kâğıdına çok hafif kurşun kalem çizgileriyle aktarılmış ilk taslağı; ön, orta ve arka plandaki figür ve tezgâh yerleşimlerini gösterir.",
    "assets/images/s11_06_gozlem.webp": "Pazar yerindeki satıcı, yürüyen müşteriler ve çocuk figürlerinin farklı duruş, hareket ve etkileşimlerini yan yana gösteren gözlem etüdü.",
    "assets/images/s11_07_eskizler_6.webp": "Eskiz defteri üzerinde pazar yeri konusunun altı farklı açı ve kadrajda küçük kompozisyon taslakları.",
    "assets/images/s11_07_eskizler.webp": "Aynı pazar yeri konusunun dört farklı kadraj ve figür yerleşimiyle denendiği dörtlü küçük eskiz çalışması.",
    "assets/images/s11_09_ortusme.webp": "Pazar yeri kompozisyonunun resim kâğıdına hafif çizgilerle aktarılmış, ön-orta-arka plan yapısını gösteren ilk taslak çizimi.",
    "assets/images/s11_09_ortusme_isaretli.webp": "Pazar yeri taslağı üzerinde ön, orta ve arka plandaki figür gruplarının ve örtüşme ilişkilerinin çizim işaretleriyle vurgulandığı çalışma.",
    "assets/images/s11_10_perspektif_isaretli.webp": "Pazar yeri taslağı üzerinde tentelerin ve tezgâh kenarlarının merkezdeki kaçış noktasına yöneldiğini ve figürlerin arkaya doğru küçüldüğünü gösteren perspektif işaretli çizim.",
    "assets/images/s11_11_kontur.webp": "Pazar yeri taslağında figürlerin baş, gövde, kol-bacak oranları ile temel giysi ve tezgâh konturlarının netleştirildiği çizim aşaması.",
    "assets/images/s11_12_isik_isaretli.webp": "Pazar yeri çizimi üzerinde ışığın sol üstten geldiğini ve figürlerin sağ tarafına düşen gölge yönlerini oklarla gösteren ışık-gölge çalışması.",
    "assets/images/s11_13_odak_isaretli.webp": "Pazar yeri çizimi üzerinde ön plandaki pazarcı, anne ve çocuktan oluşan ana figür grubunun odak noktası olarak işaretlendiği çalışma.",
    "assets/images/s11_14_tonal.webp": "Ön plandaki figürlerin koyu ton ve yüksek kontrastla, arka plandaki figürlerin ise daha açık ve yumuşak tonlarla hacimlendirildiği tonal çizim aşaması.",
    "assets/images/s11_15_tamamlanmis.webp": "Işık-gölge, derinlik, örtüşme ve odak vurgusuyla bütünlüğü sağlanmış tamamlanmış çok figürlü pazar yeri karakalem kompozisyonu.",
    "assets/images/s12_02_ogrenci_pano.webp": "Resim atölyesinde panoya asılı çok figürlü pazar yeri çizim aşamalarını dikkatle inceleyen öğrenci.",
    "assets/images/s12_03_hazirlik.webp": "Çalışma masasında resim kâğıdı, dereceli kurşun kalemler ve silgisini hazırlayarak çok figürlü kompozisyon eskizine başlayan öğrenci.",
    "assets/images/s12_03_park.webp": "Çocuk parkında kaydıraklarda oynayan, koşan ve gruplar hâlinde vakit geçiren çocukların yer aldığı günlük yaşam gözlem fotoğrafı.",
    "assets/images/s12_03_okul_bahcesi.webp": "Okul bahçesinde top oynayan, bankta oturan ve gruplar hâlinde sohbet eden öğrencilerin yer aldığı günlük yaşam gözlem fotoğrafı.",
    "assets/images/s12_03_durak.webp": "Şehir caddesindeki otobüs durağında oturan ve ayakta bekleyen yolcular ile yaklaşan otobüsü gösteren günlük yaşam gözlem fotoğrafı.",
    "assets/images/s12_05_cizgisel_park.webp": "Park sahnesinin temiz dış hatlar ve çizgi değerleriyle işlendiği çizgisel anlatım örneği.",
    "assets/images/s12_05_tonal_park.webp": "Aynı park sahnesinin zengin ışık-gölge geçişleri ve açık-koyu değerlerle hacimlendirildiği tonal anlatım örneği.",
    "assets/images/s12_06_taslak.webp": "Park sahnesinde oran, perspektif ve tonlamanın aşamalı olarak geliştirildiği taslak çalışması.",
    "assets/images/s12_07_sergileme.webp": "Sınıf veya atölye panosunda öğrencilerin tamamladığı çok figürlü kompozisyon çizimlerinin yan yana sergilenerek paylaşıldığı görsel."
  },

  /* Tüm telifsiz / müze eserlerinin orijinal kaynak bağlantıları (Cok_Figurlu_Kompozisyon_görselleri Word dosyasından) */
  imageSources: {
    "assets/images/s03_05_vangogh_ekici.webp": "https://commons.wikimedia.org/wiki/Category:Sower_(after_Millet,_1881)#/media/File:Vangoghmuseum-d0443V1962-800.jpg",
    "assets/images/s03_05_patates_yiyenler.webp": "https://commons.wikimedia.org/wiki/File:Vincent_van_Gogh,_Potato_Eaters,_1885,_NGA_39824.jpg",
    "assets/images/s03_05_madam_x.webp": "https://commons.wikimedia.org/wiki/Category:Halil_Pa%C5%9Fa#/media/File:Madam_X_(painting).jpg",
    "assets/images/s03_05_gezintide_kadinlar.webp": "https://tr.wikipedia.org/wiki/Dosya:Osman_Hamdi_Bey_002.jpg",
    "assets/images/pd_04_renoir_semsiyeler.webp": "https://commons.wikimedia.org/wiki/File:Pierre-Auguste_Renoir,_The_Umbrellas,_ca._1881-86.jpg",
    "assets/images/pd_04_millet_basak.webp": "https://www.metmuseum.org/art/collection/search/370558",
    "assets/images/s05_photo_park.webp": "https://commons.wikimedia.org/wiki/File:%C3%87ocuk_park%C4%B1.JPG",
    "assets/images/s12_03_park.webp": "https://commons.wikimedia.org/wiki/File:%C3%87ocuk_park%C4%B1.JPG",
    "assets/images/s05_photo_pazar.webp": "https://commons.wikimedia.org/wiki/File:%C4%B0%C4%9Fdir_k%C3%B6y%C3%BC_pazar_yeri.jpg",
    "assets/images/pd_05_jacque_ufakliklar.webp": "https://www.metmuseum.org/art/collection/search/829990",
    "assets/images/pd_06_bruegel_koy_dugunu.webp": "https://commons.wikimedia.org/wiki/File:Pieter_Bruegel_the_Elder_-_Peasant_Wedding_-_WGA3491.jpg",
    "assets/images/pd_06_homer_kirbac.webp": "https://commons.wikimedia.org/wiki/File:Winslow_Homer_-_Snap_the_Whip_(1872).jpg",
    "assets/images/pd_06_boilly_turk_bahcesi.webp": "https://artvee.com/dl/compositional-drawing-for-entrance-to-the-jardin-turc/",
    "assets/images/pd_06_kauffmann_aeneis.webp": "https://commons.wikimedia.org/wiki/File:Angelica_Kauffmann_-_Virgil_reading_the_%E2%80%9AAeneid%E2%80%98_to_Augustus_and_Octavia_(Hermitage).jpg",
    "assets/images/pd_07_michelangelo_uc_figur.webp": "https://commons.wikimedia.org/wiki/File:Michelangelo_-_Drie_gekleede_figuren,_de_handen_gevouwen,_linker_figuur_geknield,_de_anderen_staand,_A_022_recto.jpg",
    "assets/images/pd_07_degas_cassatt_on.webp": "https://artvee.com/dl/study-for-mary-cassatt-at-the-louvre-recto/#00",
    "assets/images/pd_07_degas_cassatt_arka.webp": "https://artvee.com/dl/study-for-mary-cassatt-at-the-louvre-verso/#00",
    "assets/images/pd_07_rembrandt_yoksullar.webp": "https://www.nga.gov/artworks/9927-beggars-receiving-alms-door-house",
    "assets/images/pd_07_allers_sut_arabasi.webp": "https://commons.wikimedia.org/wiki/File:Allers_Spree_03_Klingel-Bolle.jpg",
    "assets/images/pd_07_vangogh_yipranmis.webp": "https://commons.wikimedia.org/wiki/File:Vincent_van_Gogh_-_Worn_Out_(F997).jpg",
    "assets/images/pd_07_millet_odun.webp": "https://www.metmuseum.org/art/collection/search/459567",
    "assets/images/pd_07_sandby_sangin.webp": "https://artvee.com/dl/two-men-one-holding-a-whip#00",
    "assets/images/pd_08_raffaello_atina_okulu.webp": "https://commons.wikimedia.org/wiki/File:%22The_School_of_Athens%22_by_Raffaello_Sanzio_da_Urbino.jpg#/media/File:Raphael_School_of_Athens.jpg",
    "assets/images/pd_08_bruegel_avcilar_karda.webp": "https://commons.wikimedia.org/wiki/File:Pieter_Bruegel_the_Elder_-_Hunters_in_the_Snow_(Winter)_-_Google_Art_Project.jpg",
    "assets/images/pd_08_rembrandt_gece_devriyesi.webp": "https://commons.wikimedia.org/wiki/File:The_Nightwatch_by_Rembrandt_-_Rijksmuseum.jpg",
    "assets/images/pd_08_sandby_james_gandon.webp": "https://artvee.com/dl/james-gandon-and-family#00",
    "assets/images/pd_08_cristall_piramidal.webp": "https://commons.wikimedia.org/wiki/File:Joshua_Cristall_-_Family_Posed_in_Front_of_a_Doorway_-_B1975.4.1905_-_Yale_Center_for_British_Art.jpg",
    "assets/images/pd_08_thoma_dairesel.webp": "https://commons.wikimedia.org/wiki/File:Hans_Thoma_-_Kinderreigen_(1872).jpg",
    "assets/images/pd_08_remington_diyagonal.webp": "https://artvee.com/dl/touchdown-yale-vs-princeton-thanksgiving-day-nov-27-1890-yale-32-princeton-0/",
    "assets/images/pd_08_greuze_kizgin_kadin.webp": "https://www.metmuseum.org/art/collection/search/337245",
    "assets/images/pd_08_degas_bale_ritim.webp": "https://www.metmuseum.org/art/collection/search/436155",
    "assets/images/pd_08_daumier_vagon.webp": "https://commons.wikimedia.org/wiki/File:Honor%C3%A9_Daumier_-_The_Third_Class_Carriage_-_Walters_371226.jpg",
    "assets/images/pd_08_bazille_aile_bulusmasi.webp": "https://commons.wikimedia.org/wiki/File:R%C3%A9union_de_famille_-_Fr%C3%A9d%C3%A9ric_Bazille_-_mus%C3%A9e_d%27Orsay_RF_2749.jpg",
    "assets/images/pd_09_seurat_grande_jatte.webp": "https://commons.wikimedia.org/wiki/File:Georges_Seurat_-_A_Sunday_on_La_Grande_Jatte_--_1884_-_Google_Art_Project.jpg",
    "assets/images/pd_09_degas_ortusme.webp": "https://commons.wikimedia.org/wiki/File:Edgar_Degas_-_R%C3%A9p%C3%A9tition_d%27un_ballet_sur_la_sc%C3%A8ne.jpg",
    "assets/images/pd_09_caillebotte_paris.webp": "https://commons.wikimedia.org/wiki/File:Gustave_Caillebotte_-_Paris_Street;_Rainy_Day_-_Google_Art_Project.jpg",
    "assets/images/pd_09_lewis_ayasofya.webp": "https://commons.wikimedia.org/wiki/File:Saint_Sophia_and_distant_view_of_Sultan_Achmet_(Mosques)_-_Lewis_John_F_-_1838.jpg",
    "assets/images/pd_09_namik_ismail_harman.webp": "https://commons.wikimedia.org/wiki/File:Nam%C4%B1k_%C4%B0smail_%E2%80%93_Manzara_Harman.jpg",
    "assets/images/pd_09_breton_basakcilar.webp": "https://commons.wikimedia.org/wiki/File:Jules_Breton_-_Calling_in_the_Gleaners_-_Google_Art_Project.jpg"
  },

  slides: [
    /* ===================== SAHNE 01: GİRİŞ ===================== */
    {
      id: "s01",
      pageNumber: 1,
      menuTitle: "Giriş",
      bannerTitle: "Giriş",
      group: null,
      hideBanner: true,
      hideNav: true,
      autoAdvanceOnEnd: true,
      instantTransitionOut: true,
      type: "intro",
      video: "assets/video/intro.mp4",
      audio: null,
      duration: 9.28,
      captions: [],
      data: {
        videoSrc: "assets/video/intro.mp4",
        title: "Çok Figürlü Kompozisyon Çizimi"
      }
    },

    /* ===================== SAHNE 02: ÖĞRENECEKLERİNİZ ===================== */
    {
      id: "s02",
      pageNumber: 2,
      menuTitle: "Öğrenecekleriniz",
      bannerTitle: "Öğrenecekleriniz",
      group: null,
      hideNav: true,
      type: "objectives",
      audio: "assets/audio/scene_02.wav",
      duration: 29.37,
      captions: [],
      data: {
        lead: "Bu etkinliğin sonunda",
        ctaHighlightAt: 27.2,
        bullets: [
          { revealAt: 5.0, text: "Çok figürlü kompozisyonun temel özelliklerini tanıyacaksınız." },
          { revealAt: 9.4, text: "Çok figürlü kompozisyona uygun görsel anlatım araçlarını belirleyebileceksiniz." },
          { revealAt: 14.7, text: "Gözlem ve görsel hafızanızdan yararlanarak eskizler hazırlayabileceksiniz." },
          { revealAt: 20.1, text: "Eskizlerinizden yola çıkarak oluşturduğunuz taslağı çok figürlü sanatsal bir kompozisyona dönüştürebileceksiniz." }
        ],
        heroImage: {
          src: "assets/images/s02_hero.webp",
          alt: "Çok figürlü kompozisyon çizen öğrenci",
          credit: "Bu görsel yapay zekâ araçlarından yararlanılarak üretilmiştir."
        }
      }
    },

    /* ===================== SAHNE 03: HATIRLATMA ===================== */
    {
      id: "s03",
      pageNumber: 3,
      menuTitle: "Hatırlatma",
      bannerTitle: "Hatırlatma",
      group: null,
      type: "timeline-gallery",
      audio: "assets/audio/scene_03.wav",
      duration: 44.43,
      captions: [
        { start: 2.0, end: 8.2, text: "Önceki yıllarda insan figürünün oranlarını, duruş ve hareketlerini gözlemleyerek çizdiniz." },
        { start: 8.2, end: 12.2, text: "Gözlem becerileriniz zamanla geliştiği için figürlerin oranlarını," },
        { start: 12.2, end: 16.8, text: "duruşlarını ve hareketlerini daha doğru yansıtmaya başladınız." },
        { start: 16.8, end: 21.3, text: "Artık bu bilgi ve beceriler sayesinde figürleri bir araya getirerek" },
        { start: 21.3, end: 25.8, text: "anlamlı sahneler oluşturabilirsiniz." },
        { start: 25.8, end: 29.5, text: "Tek bir figür bir kişiyi anlatabilir," },
        { start: 29.5, end: 34.0, text: "birden fazla figürse bir olayı ya da hikâyeyi anlatmaya olanak sağlar." },
        { start: 34.0, end: 40.5, text: "Bu nedenle edindiğiniz bilgi ve beceriler, çok figürlü kompozisyon çalışmalarının temelini oluşturur." },
        { start: 40.5, end: 44.43, text: "İlerlemek için ileri butonuna tıklayınız." }
      ],
      data: {
        stages: [
          {
            id: "st_oran",
            startTime: 0,
            mode: "slide-sequence",
            images: [
              { revealAt: 0.4, src: "assets/images/s03_02_panel_1.webp", credit: "Bu görsel yapay zekâ araçlarından yararlanılarak üretilmiştir." },
              { revealAt: 2.6, src: "assets/images/s03_02_panel_2.webp", credit: "Bu görsel yapay zekâ araçlarından yararlanılarak üretilmiştir." },
              { revealAt: 4.8, src: "assets/images/s03_02_panel_3.webp", credit: "Bu görsel yapay zekâ araçlarından yararlanılarak üretilmiştir." }
            ]
          },
          {
            id: "st_gozlem",
            startTime: 8.2,
            images: [
              { src: "assets/images/s03_03_gozlem.webp", credit: "Bu görsel yapay zekâ araçlarından yararlanılarak üretilmiştir." },
              { src: "assets/images/s03_04_sahne.webp", credit: "Bu görsel yapay zekâ araçlarından yararlanılarak üretilmiştir." }
            ]
          },
          {
            id: "st_sahneler",
            startTime: 16.8,
            images: [
              { src: "assets/images/s03_04_c.webp", credit: "Bu görsel yapay zekâ araçlarından yararlanılarak üretilmiştir." },
              { src: "assets/images/s03_04_a.webp", credit: "Bu görsel yapay zekâ araçlarından yararlanılarak üretilmiştir." },
              { src: "assets/images/s03_04_b.webp", credit: "Bu görsel yapay zekâ araçlarından yararlanılarak üretilmiştir." }
            ]
          },
          {
            id: "st_karsilastir_1",
            startTime: 25.8,
            mode: "slide-sequence",
            images: [
              { revealAt: 25.8, src: "assets/images/s03_05_vangogh_ekici.webp", caption: "Vincent van Gogh (Vinsent van Gog), *Ekici (Millet’den [Mile])*, 1881, Van Gogh Müzesi, Amsterdam", credit: "Vincent van Gogh (Vinsent van Gog), Ekici (Millet’den [Mile]), 1881, Van Gogh Müzesi, Amsterdam" },
              { revealAt: 29.5, src: "assets/images/s03_05_patates_yiyenler.webp", caption: "Vincent van Gogh, *Patates Yiyenler*, 1885, taş baskı, Ulusal Sanat Galerisi, Washington", credit: "Vincent van Gogh, Patates Yiyenler, 1885, taş baskı, Ulusal Sanat Galerisi, Washington" }
            ]
          },
          {
            id: "st_karsilastir_2",
            startTime: 34.0,
            mode: "slide-sequence",
            images: [
              { revealAt: 34.0, src: "assets/images/s03_05_madam_x.webp", caption: "Halil Paşa, *Madam X*, 1889, Sakıp Sabancı Müzesi, İstanbul", credit: "Halil Paşa, Madam X, 1889, Sakıp Sabancı Müzesi, İstanbul" },
              { revealAt: 34.6, src: "assets/images/s03_05_gezintide_kadinlar.webp", caption: "Osman Hamdi Bey, *Gezintide Kadınlar*, 1887, Yapı Kredi Koleksiyonu, İstanbul", credit: "Osman Hamdi Bey, Gezintide Kadınlar, 1887, Yapı Kredi Koleksiyonu, İstanbul" }
            ]
          }
        ]
      }
    },

    /* ===================== SAHNE 04: ÖN DEĞERLENDİRME ===================== */
    {
      id: "s04",
      pageNumber: 4,
      menuTitle: "Ön Değerlendirme",
      bannerTitle: "Ön Değerlendirme",
      group: null,
      type: "quiz",
      requiresCompletion: true,
      allowNextBeforeComplete: true,
      resetOnRevisit: true,
      audio: "assets/audio/scene_04.wav",
      duration: 7.5,
      captions: [
        { start: 2.2, end: 7.5, text: "Ekrandaki soruları inceleyerek doğru seçenekleri işaretleyiniz." }
      ],
      data: {
        unlockAt: 7.0,
        questions: [
          {
            id: "q1",
            image: {
              src: "assets/images/pd_04_renoir_semsiyeler.webp",
              caption: "Pierre-Auguste Renoir (Piyer Ogüst Renuar), *Şemsiyeler*, yak. 1881–1886, Ulusal Galeri, Londra",
              credit: "Pierre-Auguste Renoir (Piyer Ogüst Renuar), Şemsiyeler, yak. 1881–1886, Ulusal Galeri, Londra"
            },
            prompt: "Çok figürlü bir kompozisyonda arka plandaki figürler için aşağıdakilerden hangisi doğrudur?",
            options: [
              { id: "A", text: "Ön plandaki figürlerle aynı boyutta ve aynı netlikte çizilir." },
              { id: "B", text: "Ön plandakilerden daha büyük ve daha koyu çizilir." },
              { id: "C", text: "Daha küçük, daha silik ve sadeleştirilmiş çizilir." },
              { id: "D", text: "Sahnede gereksiz oldukları için hiç çizilmez." }
            ],
            correct: "C",
            feedbackCorrect: "Doğru! Derinlik etkisi için arka plandaki figürler daha küçük, daha silik ve sadeleştirilmiş biçimde çizilir.",
            feedbackWrong: "Tekrar düşünün: Gözden uzaklaştıkça figürlerin boyutları küçülür, ayrıntıları ve ton kontrastları azalır."
          },
          {
            id: "q2",
            image: {
              src: "assets/images/pd_04_millet_basak.webp",
              caption: "Jean-François Millet (Jan Fransua Mile), *Başak Toplayanlar*, yak. 1855–1856, Metropolitan Sanat Müzesi, New York",
              credit: "Jean-François Millet (Jan Fransua Mile), Başak Toplayanlar, yak. 1855–1856, Metropolitan Sanat Müzesi, New York"
            },
            prompt: "Çok figürlü bir kompozisyonda figürler arasında kalan boşluklar için aşağıdakilerden hangisi doğrudur?",
            options: [
              { id: "A", text: "Boşluklar önemsizdir, çizimde yalnızca figürlerin oranı kontrol edilir." },
              { id: "B", text: "İyi bir kompozisyonda bütün boşluklar figür ve nesnelerle doldurulmalıdır." },
              { id: "C", text: "Figürler arasındaki boşluklar da kompozisyonun bir parçasıdır, boşluk-doluluk oranı dengeli olmalıdır." },
              { id: "D", text: "Boşluklar yalnızca arka planda bulunur, ön planda yer almaz." }
            ],
            correct: "C",
            feedbackCorrect: "Doğru! Figürler arasındaki negatif alanlar (boşluklar) da kompozisyonun bir parçasıdır; dengeli boşluk-doluluk oranı anlatımı güçlendirir.",
            feedbackWrong: "Tekrar düşünün: Boşluklar figürlerin nefes almasını ve dengenin kurulmasını sağlar."
          }
        ]
      }
    },

    /* ===================== SAHNE 05: BAĞLANTI KURMA ===================== */
    {
      id: "s05",
      pageNumber: 5,
      menuTitle: "Bağlantı Kurma",
      bannerTitle: "Bağlantı Kurma",
      group: null,
      type: "reflection",
      audio: "assets/audio/scene_05.wav",
      duration: 42.47,
      captions: [
        { start: 2.0, end: 5.0, text: "Günlük yaşamda park, okul bahçesi, pazar yeri," },
        { start: 5.0, end: 8.0, text: "konser veya toplu taşıma gibi kalabalık ortamlarda" },
        { start: 8.0, end: 12.2, text: "birçok figür aynı anda yer alır." },
        { start: 12.2, end: 16.5, text: "Bu ortamlarda figürlerin duruşları, hareketleri, yönleri" },
        { start: 16.5, end: 18.5, text: "ve birbirleriyle kurdukları ilişkiler" },
        { start: 18.5, end: 20.5, text: "doğal bir görsel düzen oluşturur." },
        { start: 20.5, end: 23.6, text: "Sanatçılar, bu sahneleri doğrudan gözlemleyebilir" },
        { start: 23.6, end: 26.8, text: "ya da fotoğraflar aracılığıyla inceleyebilir." },
        { start: 26.8, end: 30.1, text: "Edindikleri gözlemlerden ve görsel hafızalarından yararlanarak" },
        { start: 30.1, end: 33.5, text: "kompozisyon fikirleri geliştirebilir." },
        { start: 33.5, end: 37.2, text: "Ekranda yer alan görselleri inceleyiniz." },
        { start: 37.2, end: 39.8, text: "Verilen sorular üzerinde düşünerek" },
        { start: 39.8, end: 42.47, text: "görüşlerinizi arkadaşlarınızla paylaşınız." }
      ],
      data: {
        observationAt: 20.5,
        observationExitAt: 25.0,
        questionsAt: 33.8,
        dailyScenes: [
          { revealAt: 2.4, src: "assets/images/s05_photo_park.webp", cutoutSrc: "assets/images/s05_photo_park_cutout.webp", reliefOrigin: "58% 68%", objectPosition: "50% 55%", credit: "Çocuk parkı fotoğrafı" },
          { revealAt: 4.0, src: "assets/images/s05_photo_okul.webp", cutoutSrc: "assets/images/s05_photo_okul_cutout.webp", reliefOrigin: "54% 52%", objectPosition: "52% 55%" },
          { revealAt: 5.2, src: "assets/images/s05_photo_pazar.webp", cutoutSrc: "assets/images/s05_photo_pazar_cutout.webp", reliefOrigin: "56% 76%", objectPosition: "50% 55%", credit: "İğdir köyü pazar yeri fotoğrafı" },
          { revealAt: 7.0, src: "assets/images/s05_photo_durak.webp", cutoutSrc: "assets/images/s05_photo_durak_cutout.webp", reliefOrigin: "48% 66%", objectPosition: "40% 55%", credit: "Bu görsel yapay zekâ araçlarından yararlanılarak üretilmiştir." }
        ],
        dailyDetailCues: [
          { start: 13.15, end: 14.7, cardIdx: 3 },
          { start: 14.7, end: 15.8, cardIdx: 1 },
          { start: 15.8, end: 16.85, cardIdx: 0 },
          { start: 16.85, end: 19.2, cardIdx: 2 }
        ],
        observationPair: [
          {
            src: "assets/images/s05_photo_ufakliklar_ref.webp",
            credit: "Bu görsel yapay zekâ araçlarından yararlanılarak üretilmiştir."
          },
          {
            src: "assets/images/pd_05_jacque_ufakliklar.webp",
            label: "Charles-Émile Jacque (Şarl Emil Jak), *Ufaklıklar!*, 1864, Metropolitan Sanat Müzesi, New York",
            credit: "Charles-Émile Jacque (Şarl Emil Jak), Ufaklıklar!, 1864, Metropolitan Sanat Müzesi, New York"
          }
        ],
        obsRowImages: [
          { revealAt: 25.4, src: "assets/images/s05_eksik_1_pazar.webp", credit: "Bu görsel yapay zekâ araçlarından yararlanılarak üretilmiştir." },
          { revealAt: 26.6, src: "assets/images/s05_eksik_2_konser.webp", credit: "Bu görsel yapay zekâ araçlarından yararlanılarak üretilmiştir." },
          { revealAt: 27.8, src: "assets/images/s05_eksik_3_durak.webp", credit: "Bu görsel yapay zekâ araçlarından yararlanılarak üretilmiştir." },
          { revealAt: 29.0, src: "assets/images/s05_eksik_4_kafe.webp", credit: "Bu görsel yapay zekâ araçlarından yararlanılarak üretilmiştir." }
        ],
        reviewImages: [
          { src: "assets/images/s05_eksik_5_zeybek.webp" },
          { src: "assets/images/s05_eksik_6_karpuz.webp" }
        ],
        questions: [
          {
            q: "Gözünüz ilk olarak hangi figüre ya da bölüme yöneliyor? Neden?",
            tip: "Genellikle ön planda yer alan, boyutça daha büyük, ışık-kontrastı yüksek veya bakış yönleriyle işaret edilen figürler ilk odak noktasını oluşturur."
          },
          {
            q: "Ön, orta ve arka plandaki figürler arasındaki boyut farkları derinliği nasıl etkilemiştir?",
            tip: "Ön plandaki figürler büyük ve ayrıntılı, arka plandakiler ise küçük ve sadeleştirilmiş olduğunda mekânda güçlü bir üç boyutlu derinlik algısı doğar."
          },
          {
            q: "Renklerin figürleri öne çıkarma etkisini nasıl gözlemliyorsunuz?",
            tip: "Sıcak veya çevreyle kontrast oluşturan renkler/tonlar, kalabalık içinde belirli figürleri vurgulayarak izleyicinin ilgisini o alana çeker."
          }
        ]
      }
    },

    /* ===================== SAHNE 06: ÇOK FİGÜRLÜ KOMPOZİSYON (Öğrenme Akışı 1) ===================== */
    {
      id: "s06",
      pageNumber: 6,
      menuTitle: "Çok Figürlü Kompozisyon",
      bannerTitle: "Çok Figürlü Kompozisyon",
      group: "ak1",
      type: "masterpieces",
      audio: "assets/audio/scene_06.wav",
      duration: 48.9,
      captions: [
        { start: 2.7, end: 5.3, text: "Çok figürlü kompozisyon; birden fazla figürün" },
        { start: 5.3, end: 9.8, text: "belirli bir konu, olay ya da düşünceyi anlatmak amacıyla" },
        { start: 9.8, end: 12.3, text: "aynı yüzey üzerinde anlamlı ve düzenli biçimde" },
        { start: 12.3, end: 14.4, text: "bir araya getirilmesidir." },
        { start: 14.6, end: 17.1, text: "Bu tür kompozisyonlarda figürlerin" },
        { start: 17.1, end: 20.0, text: "yalnızca doğru çizilmesi yeterli değildir." },
        { start: 20.3, end: 22.8, text: "Figürlerin birbirleriyle ve bulundukları mekânla" },
        { start: 22.8, end: 25.5, text: "kurdukları ilişki de anlatımı güçlendirir." },
        { start: 26.0, end: 28.6, text: "Figürlerin duruşları, hareketleri," },
        { start: 28.6, end: 30.8, text: "yönleri ve yüzey üzerindeki yerleşimleri" },
        { start: 30.8, end: 33.0, text: "bir bütün olarak değerlendirildiğinde" },
        { start: 33.0, end: 34.8, text: "görsel bütünlük sağlanır." },
        { start: 35.0, end: 37.7, text: "Başarılı bir kompozisyon, izleyicinin dikkatini" },
        { start: 37.7, end: 40.7, text: "anlatılmak istenen düşünceye yönlendirir." },
        { start: 41.2, end: 44.2, text: "Bu bütünlüğü ve anlatım etkisini oluşturmak için" },
        { start: 44.2, end: 46.5, text: "çeşitli görsel anlatım yöntemlerinden" },
        { start: 46.5, end: 48.9, text: "ve çizim araçlarından yararlanılır." }
      ],
      data: {
        artworks: [
          {
            startTime: 0,
            src: "assets/images/pd_06_bruegel_koy_dugunu.webp",
            caption: "Yaşlı Pieter Bruegel (Piter Brögel), *Köy Düğünü*, yak. 1567, Sanat Tarihi Müzesi, Viyana",
            title: "Köy Düğünü (yak. 1567)",
            artist: "Yaşlı Pieter Bruegel",
            credit: "Yaşlı Pieter Bruegel (Piter Brögel), Köy Düğünü, yak. 1567, Sanat Tarihi Müzesi, Viyana",
            timedHighlights: [
              {
                start: 2.5,
                end: 8.1,
                dim: true,
                shapes: [
                  { kind: "ellipse", cx: 54, cy: 61, rx: 13, ry: 27 },
                  { kind: "ellipse", cx: 81, cy: 56, rx: 12, ry: 25 },
                  { kind: "ellipse", cx: 64, cy: 36, rx: 7, ry: 10 }
                ]
              },
              {
                start: 8.1,
                end: 14.0,
                dim: true,
                shapes: [
                  { kind: "ellipse", cx: 24, cy: 49, rx: 9, ry: 24 },
                  { kind: "ellipse", cx: 68, cy: 52, rx: 24, ry: 24 },
                  { kind: "arrow", x1: 22, y1: 42, x2: 88, y2: 64 }
                ]
              }
            ]
          },
          {
            startTime: 14.0,
            src: "assets/images/pd_06_homer_kirbac.webp",
            caption: "Winslow Homer (Vinslov Homır), *Kırbaç Şaklatma*, 1872, Metropolitan Sanat Müzesi, New York",
            title: "Kırbaç Şaklatma (1872)",
            artist: "Winslow Homer",
            credit: "Winslow Homer (Vinslov Homır), Kırbaç Şaklatma, 1872, Metropolitan Sanat Müzesi, New York",
            timedHighlights: [
              {
                start: 15.6,
                end: 20.0,
                dim: true,
                shapes: [
                  { kind: "ellipse", cx: 34, cy: 53, rx: 12, ry: 22 },
                  { kind: "ellipse", cx: 52, cy: 54, rx: 12, ry: 25 },
                  { kind: "ellipse", cx: 70, cy: 55, rx: 10, ry: 21 },
                  { kind: "ellipse", cx: 88, cy: 53, rx: 10, ry: 22 },
                  { kind: "arrow", x1: 92, y1: 44, x2: 26, y2: 49 }
                ]
              }
            ]
          },
          {
            startTime: 20.0,
            src: "assets/images/pd_06_calli_zeybekler.webp",
            caption: "İbrahim Çallı, *Zeybekler Kurtuluş Savaşı’nda*, 1923, Ankara Resim ve Heykel Müzesi",
            title: "Zeybekler Kurtuluş Savaşında (1923)",
            artist: "İbrahim Çallı",
            timedHighlights: [
              {
                start: 21.6,
                end: 25.5,
                dim: true,
                shapes: [
                  { kind: "ellipse", cx: 21, cy: 62, rx: 20, ry: 32 },
                  { kind: "ellipse", cx: 59, cy: 53, rx: 17, ry: 22 },
                  { kind: "ellipse", cx: 87, cy: 61, rx: 12, ry: 34 },
                  { kind: "arrow", x1: 78, y1: 37, x2: 42, y2: 49 }
                ]
              }
            ]
          },
          {
            startTime: 25.5,
            src: "assets/images/pd_06_boilly_turk_bahcesi.webp",
            caption: "Louis-Léopold Boilly (Lui Leopold Buayi), *Türk Bahçesine Giriş*, yak. 1810–1812, J. Paul Getty Müzesi, Los\u00A0Angeles",
            title: "Türk Bahçesine Giriş (yak. 1810–1812)",
            artist: "Louis-Léopold Boilly",
            credit: "Louis-Léopold Boilly (Lui Leopold Buayi), Türk Bahçesine Giriş, yak. 1810–1812, J. Paul Getty Müzesi, Los\u00A0Angeles",
            timedHighlights: [
              {
                start: 27.1,
                end: 34.0,
                dim: true,
                shapes: [
                  { kind: "ellipse", cx: 16, cy: 55, rx: 13, ry: 34 },
                  { kind: "ellipse", cx: 59, cy: 61, rx: 17, ry: 24 },
                  { kind: "ellipse", cx: 81, cy: 59, rx: 10, ry: 27 },
                  { kind: "arrow", x1: 24, y1: 48, x2: 53, y2: 58 },
                  { kind: "arrow", x1: 77, y1: 48, x2: 62, y2: 60 }
                ]
              }
            ]
          },
          {
            startTime: 34.0,
            src: "assets/images/pd_06_kauffmann_aeneis.webp",
            caption: "Angelica Kauffmann (Anjelika Kaufman), *Vergilius, Augustus ve Octavia’ya Aeneis Destanı’nı Okurken*, 1788, Devlet Ermitaj Müzesi, St. Petersburg",
            title: "Vergilius, Augustus ve Octavia’ya Aeneis Destanı’nı Okurken (1788)",
            artist: "Angelica Kauffmann",
            credit: "Angelica Kauffmann (Anjelika Kaufman), Vergilius, Augustus ve Octavia’ya Aeneis Destanı’nı Okurken, 1788, Devlet Ermitaj Müzesi, St. Petersburg",
            timedHighlights: [
              {
                start: 35.6,
                end: 41.5,
                dim: true,
                shapes: [
                  { kind: "ellipse", cx: 22, cy: 54, rx: 13, ry: 30 },
                  { kind: "ellipse", cx: 49, cy: 60, rx: 18, ry: 29 },
                  { kind: "ellipse", cx: 79, cy: 58, rx: 11, ry: 31 }
                ]
              },
              {
                start: 41.5,
                end: 48.9,
                dim: true,
                shapes: [
                  { kind: "ellipse", cx: 48, cy: 58, rx: 19, ry: 28 },
                  { kind: "arrow", x1: 28, y1: 37, x2: 44, y2: 47 },
                  { kind: "arrow", x1: 73, y1: 38, x2: 53, y2: 45 }
                ]
              }
            ]
          }
        ]
      }
    },

    /* ===================== SAHNE 07: GÖRSEL ANLATIM YÖNTEMLERİ VE ARAÇLARI ===================== */
    {
      id: "s07",
      pageNumber: 7,
      menuTitle: "Görsel Anlatım Yöntemleri ve Araçları",
      bannerTitle: "Görsel Anlatım Yöntemleri ve Araçları",
      group: "ak1",
      type: "timeline-gallery",
      audio: "assets/audio/scene_07.wav",
      duration: 85.6,
      captions: [
        { start: 3.5, end: 6.8, text: "Çok figürlü kompozisyonlarda anlatım biçimine göre" },
        { start: 6.8, end: 10.2, text: "çizgisel ve tonal yöntemlerden yararlanılabilir." },
        { start: 10.2, end: 14.8, text: "Bu yöntemleri uygulamak için farklı çizim araçları kullanılabilir." },
        { start: 14.8, end: 18.8, text: "Çizgisel anlatımda biçimler çizgilerle oluşturulur." },
        { start: 18.8, end: 23.5, text: "Figürlerin dış hatları yani konturları ve iç yapıları çizgiyle belirtilir." },
        { start: 23.5, end: 26.6, text: "İnce ve yumuşak çizgiler ışık ve uzaklık;" },
        { start: 26.6, end: 29.8, text: "kalın ve koyu çizgiler gölge ve yakınlık etkisi verir." },
        { start: 29.8, end: 33.0, text: "Giderek sıklaşan ya da seyrekleşen çizgiler" },
        { start: 33.0, end: 36.2, text: "yani taramalar yüzeye hacim kazandırır." },
        { start: 36.2, end: 39.1, text: "Tonal anlatımdaysa biçimler, çizgiden çok" },
        { start: 39.1, end: 42.0, text: "açık-koyu ton değerleriyle oluşturulur." },
        { start: 42.0, end: 44.8, text: "Işığın geldiği yön belirlenir; ışık alan yüzeyler açık," },
        { start: 44.8, end: 47.6, text: "gölgede kalan yüzeyler koyu tonlarla gösterilir ve" },
        { start: 47.6, end: 53.5, text: "tonlar arasında yumuşak geçişler yapılarak figürlere hacim kazandırılır." },
        { start: 53.5, end: 60.0, text: "Her iki anlatımda da dereceli kurşun kalemler, füzen ve sangin kullanılabilir." },
        { start: 60.0, end: 63.9, text: "2B, 3B, 4B gibi dereceli kurşun kalemlerde" },
        { start: 63.9, end: 67.8, text: "B değeri arttıkça daha koyu tonlar elde edilir." },
        { start: 67.8, end: 70.8, text: "Füzen, açık-koyu ara tonlarla ışıklı ve gölgeli alanların" },
        { start: 70.8, end: 73.8, text: "hızlıca belirtilmesine yardımcı olur." },
        { start: 73.8, end: 79.4, text: "Sanginse kurşun kalem gibi kullanılan kiremit renginde bir çizim aracıdır." },
        { start: 79.4, end: 82.5, text: "Hangi anlatımın ve aracın seçileceği," },
        { start: 82.5, end: 85.6, text: "anlatılmak istenen etkiye ve çalışmanın amacına göre değişir." }
      ],
      data: {
        stages: [
          {
            id: "s07_giris",
            startTime: 0,
            images: [
              { src: "assets/images/pd_07_degas_cassatt_arka.webp", pulseStart: 7.0, pulseEnd: 8.4, caption: "Edgar Degas (Edgar Döga), *Louvre’daki Mary Cassatt İçin Etüt – Arka Yüz*, yak. 1879, Ulusal Sanat Galerisi, Washington", credit: "Edgar Degas (Edgar Döga), Louvre’daki Mary Cassatt İçin Etüt – Arka Yüz, yak. 1879, Ulusal Sanat Galerisi, Washington" },
              { src: "assets/images/pd_07_rembrandt_yoksullar.webp", pulseStart: 8.4, pulseEnd: 9.9, caption: "Rembrandt van Rijn (Rembrant van Rayn), *Kapıda Sadaka Alan Yoksullar*, 1648, Ulusal Sanat Galerisi, Washington", credit: "Rembrandt van Rijn (Rembrant van Rayn), Kapıda Sadaka Alan Yoksullar, 1648, Ulusal Sanat Galerisi, Washington" }
            ]
          },
          {
            id: "s07_cizgisel_1",
            startTime: 14.8,
            images: [
              {
                src: "assets/images/pd_07_michelangelo_uc_figur.webp",
                caption: "Michelangelo Buonarroti (Mikelancelo Buonarroti), *Elleri Birleştirilmiş Üç Dökümlü Figür*, 1496–1503, Teylers Müzesi, Haarlem",
                credit: "Michelangelo Buonarroti (Mikelancelo Buonarroti), Elleri Birleştirilmiş Üç Dökümlü Figür, 1496–1503, Teylers Müzesi, Haarlem",
                overlay: {
                  type: "cutout-sequence",
                  stages: [
                    {
                      start: 15.0,
                      end: 18.4,
                      mode: "hand-hatch",
                      cutoutSrc: "assets/images/pd_07_mich_sag_tarama.webp",
                      strokes: [
                        /* 1) Sağ figür omuz & göğüs çapraz taramaları */
                        [74.5, 16.0, 71.2, 21.0, 0.35],
                        [76.5, 15.5, 72.8, 21.5, 0.4],
                        [78.5, 15.2, 74.2, 22.2, 0.35],
                        [80.8, 15.8, 76.0, 23.2, 0.4],
                        [82.8, 16.8, 77.8, 24.5, 0.35],
                        [85.0, 17.8, 79.8, 25.5, 0.4],
                        [87.2, 19.0, 81.8, 26.5, 0.35],
                        /* 2) Kol & manşet kısa dikey-eğik taramalar */
                        [69.5, 28.0, 68.2, 30.8, 0.15],
                        [71.6, 27.8, 70.3, 30.6, 0.15],
                        [73.8, 27.4, 72.4, 30.2, 0.15],
                        [76.0, 27.0, 74.6, 29.8, 0.15],
                        [78.2, 26.6, 76.8, 29.4, 0.15],
                        [80.4, 26.2, 79.0, 29.0, 0.15],
                        /* 3) Sağ pelerin uzun eğik döküm taramaları */
                        [88.5, 28.0, 78.5, 39.2, 0.65],
                        [90.2, 29.8, 79.6, 42.2, 0.7],
                        [91.4, 31.8, 80.5, 45.2, 0.75],
                        [90.4, 35.0, 79.6, 49.0, 0.7],
                        [89.4, 38.4, 79.0, 53.0, 0.7],
                        [88.4, 41.8, 78.4, 56.8, 0.65],
                        [87.4, 45.4, 78.0, 60.2, 0.65],
                        [86.2, 49.0, 77.6, 63.2, 0.6],
                        [85.0, 52.8, 77.8, 65.8, 0.55],
                        [83.8, 56.4, 78.6, 67.8, 0.5],
                        [82.6, 60.0, 79.6, 69.2, 0.45],
                        /* 4) Sol kalça & orta gölge çapraz taramaları */
                        [62.6, 39.2, 65.8, 46.4, -0.35],
                        [64.4, 39.8, 67.6, 47.8, -0.35],
                        [66.2, 40.8, 69.4, 49.2, -0.4],
                        [68.0, 41.8, 71.2, 50.8, -0.35],
                        [69.8, 43.0, 72.8, 52.2, -0.35],
                        [63.2, 47.2, 67.2, 56.6, -0.4],
                        [65.2, 48.6, 69.2, 58.6, -0.4],
                        [67.2, 50.2, 71.2, 60.2, -0.4],
                        [69.2, 51.8, 73.2, 61.8, -0.35],
                        [65.4, 56.2, 69.2, 63.8, -0.35],
                        [67.8, 57.8, 71.6, 64.8, -0.35],
                        /* 5) Alt etek & zemin gölge taramaları */
                        [75.5, 62.5, 70.4, 69.8, 0.4],
                        [77.8, 63.6, 72.4, 71.2, 0.4],
                        [80.0, 64.8, 74.6, 72.4, 0.4],
                        [82.2, 66.2, 76.8, 73.8, 0.4],
                        [76.5, 74.2, 68.5, 77.6, 0.25],
                        [81.5, 73.6, 72.5, 77.8, 0.25],
                        [86.5, 73.2, 76.5, 78.0, 0.25],
                        [90.5, 72.8, 80.5, 78.2, 0.25],
                        [94.0, 73.0, 84.5, 78.5, 0.25]
                      ]
                    },
                    {
                      start: 18.4,
                      end: 20.9,
                      mode: "hand-contour",
                      paths: [
                        /* 1) Baş & yüz profili (üstten çeneye ve enseye) */
                        {
                          d: "M 74.6 3.7 C 71.8 4.0, 70.1 5.4, 69.7 7.6 C 69.3 9.0, 69.6 10.2, 70.0 11.2 L 69.4 12.2 C 69.6 13.4, 70.6 14.5, 71.2 15.1",
                          t0: 18.45,
                          t1: 18.95,
                          width: 0.28
                        },
                        {
                          d: "M 74.6 3.7 C 77.6 3.7, 80.5 5.0, 81.6 7.0 C 82.0 8.6, 81.3 10.6, 80.0 12.6",
                          t0: 18.55,
                          t1: 19.00,
                          width: 0.27
                        },
                        /* 2) Sol omuz, kol ve sol etek dış konturu */
                        {
                          d: "M 71.0 14.9 C 69.2 14.1, 66.8 13.7, 65.0 14.7 C 63.2 15.8, 62.2 18.3, 62.0 21.2 C 61.9 23.6, 62.8 25.8, 63.8 27.8 C 63.5 29.5, 62.1 31.2, 61.0 33.4 C 60.4 35.2, 60.5 37.2, 61.2 38.6 C 61.5 41.2, 61.6 44.8, 62.0 48.6 C 62.6 53.0, 64.4 57.6, 66.8 61.8 C 67.8 64.8, 68.5 67.8, 69.3 71.2 C 69.8 72.8, 70.5 73.8, 71.6 74.6",
                          t0: 18.92,
                          t1: 19.95,
                          width: 0.27
                        },
                        /* 3) Sağ omuz, pelerin kıvrımı ve sağ etek dış konturu */
                        {
                          d: "M 80.0 12.6 C 83.2 13.0, 86.2 14.8, 88.6 17.6 C 90.0 19.8, 90.8 22.0, 91.0 24.4 C 92.8 25.0, 94.4 26.8, 95.1 29.6 C 95.5 32.4, 94.6 35.5, 93.0 38.2 C 91.4 41.6, 89.8 46.2, 87.8 51.8 C 85.8 57.4, 83.8 63.2, 82.4 68.4 C 81.6 71.6, 80.7 74.0, 79.4 75.4",
                          t0: 19.05,
                          t1: 20.10,
                          width: 0.27
                        },
                        /* 4) Alt etek ucu ve ayak konturu */
                        {
                          d: "M 71.6 74.6 C 73.2 75.5, 74.6 76.0, 75.6 76.2 C 74.8 78.0, 73.9 79.8, 73.1 81.2 C 74.6 81.9, 77.2 81.8, 79.6 81.0 C 80.3 80.2, 79.8 78.2, 79.0 76.6 L 79.4 75.4",
                          t0: 19.95,
                          t1: 20.48,
                          width: 0.25
                        }
                      ]
                    },
                    {
                      start: 20.9,
                      end: 23.5,
                      mode: "hand-contour",
                      paths: [
                        /* 1) Çene hattı, yaka ve omuzdan inen iç kıvrım */
                        {
                          d: "M 71.8 15.1 C 74.0 15.0, 76.2 14.0, 78.2 12.6",
                          t0: 20.95,
                          t1: 21.30,
                          width: 0.24
                        },
                        {
                          d: "M 72.2 18.2 C 73.8 18.6, 75.4 18.5, 76.6 17.8",
                          t0: 21.05,
                          t1: 21.38,
                          width: 0.23
                        },
                        {
                          d: "M 82.5 14.5 C 79.8 18.2, 77.2 21.6, 74.6 24.6",
                          t0: 21.15,
                          t1: 21.60,
                          width: 0.24
                        },
                        /* 2) Kıvrılan kol, dirsek, önkol ve manşet iç yapısı */
                        {
                          d: "M 66.5 14.8 C 67.5 18.5, 69.2 21.8, 70.8 25.0",
                          t0: 21.25,
                          t1: 21.70,
                          width: 0.25
                        },
                        {
                          d: "M 69.2 26.8 C 73.2 25.6, 77.5 24.6, 81.2 24.5",
                          t0: 21.45,
                          t1: 21.92,
                          width: 0.25
                        },
                        {
                          d: "M 64.8 27.8 C 67.2 31.2, 72.6 31.0, 79.4 29.0 C 82.8 28.0, 86.0 27.2, 88.5 26.6",
                          t0: 21.55,
                          t1: 22.10,
                          width: 0.25
                        },
                        {
                          d: "M 80.2 24.6 C 80.8 26.2, 81.2 27.6, 81.5 28.8",
                          t0: 21.85,
                          t1: 22.12,
                          width: 0.23
                        },
                        /* 3) Bel ve kalça çevresindeki çapraz pelerin kıvrımları */
                        {
                          d: "M 61.6 35.8 C 66.2 36.8, 72.5 35.6, 78.5 32.8 C 82.2 31.0, 85.4 29.4, 88.4 28.0",
                          t0: 21.80,
                          t1: 22.38,
                          width: 0.25
                        },
                        {
                          d: "M 61.8 38.4 C 67.6 38.6, 74.4 36.6, 80.4 33.8 C 83.8 32.2, 86.4 30.8, 88.8 29.6",
                          t0: 21.95,
                          t1: 22.52,
                          width: 0.24
                        },
                        /* 4) Bacak ve uzun giysi dökümünün iç yapı çizgileri */
                        {
                          d: "M 64.6 40.5 C 65.5 47.2, 67.2 54.0, 69.6 60.4",
                          t0: 22.15,
                          t1: 22.75,
                          width: 0.24
                        },
                        {
                          d: "M 87.8 34.0 C 83.0 40.4, 78.2 47.5, 74.4 55.2 C 72.4 59.4, 71.0 62.6, 70.2 64.2",
                          t0: 22.20,
                          t1: 22.90,
                          width: 0.25
                        },
                        {
                          d: "M 67.2 62.2 C 69.0 64.8, 71.8 65.2, 74.0 63.2",
                          t0: 22.65,
                          t1: 23.02,
                          width: 0.24
                        },
                        {
                          d: "M 86.2 39.2 C 84.4 47.4, 82.0 55.6, 79.8 63.6 C 78.8 67.4, 78.2 70.4, 77.6 73.2",
                          t0: 22.35,
                          t1: 23.05,
                          width: 0.24
                        }
                      ]
                    }
                  ]
                }
              }
            ]
          },
          {
            id: "s07_cizgisel_2",
            startTime: 23.5,
            images: [
              {
                src: "assets/images/pd_07_degas_cassatt_arka.webp",
                caption: "Edgar Degas, *Louvre’daki Mary Cassatt İçin Etüt – Arka Yüz*, yak. 1879, Ulusal Sanat Galerisi, Washington",
                credit: "Edgar Degas, Louvre’daki Mary Cassatt İçin Etüt – Arka Yüz, yak. 1879, Ulusal Sanat Galerisi, Washington",
                overlay: {
                  type: "cutout-sequence",
                  stages: [
                    { start: 23.7, end: 26.7, mode: "ink", cutoutSrc: "assets/images/pd_07_degas_ince.webp" },
                    { start: 26.7, end: 30.2, mode: "ink", cutoutSrc: "assets/images/pd_07_degas_kalin.webp" },
                    { start: 30.2, end: 36.2, mode: "ink", cutoutSrc: "assets/images/pd_07_degas_tarama.webp" }
                  ]
                }
              }
            ]
          },
          {
            id: "s07_tonal",
            startTime: 36.2,
            images: [
              {
                src: "assets/images/pd_07_allers_sut_arabasi.webp",
                caption: "Christian Wilhelm Allers (Kristiyan Vilhelm Allers), *Berlin’de C. Bolle Mandırası’nın Süt Arabası*, 1889, “Spreeathener” adlı kitap, Almanya",
                credit: "Christian Wilhelm Allers (Kristiyan Vilhelm Allers), Berlin’de C. Bolle Mandırası’nın Süt Arabası, 1889, “Spreeathener” adlı kitap, Almanya",
                timedHighlights: [
                  {
                    start: 37.8,
                    end: 42.2,
                    dim: true,
                    shapes: [
                      { kind: "ellipse", cx: 59, cy: 25, rx: 27, ry: 15 },
                      { kind: "ellipse", cx: 21, cy: 59, rx: 15, ry: 17 },
                      { kind: "ellipse", cx: 79, cy: 71, rx: 16, ry: 23 }
                    ]
                  },
                  {
                    start: 42.2,
                    end: 47.6,
                    dim: true,
                    shapes: [
                      { kind: "arrow", x1: 16, y1: 15, x2: 51, y2: 43 },
                      { kind: "ellipse", cx: 56, cy: 48, rx: 22, ry: 15 },
                      { kind: "ellipse", cx: 64, cy: 78, rx: 14, ry: 18 }
                    ]
                  },
                  {
                    start: 47.6,
                    end: 53.5,
                    dim: true,
                    shapes: [
                      { kind: "ellipse", cx: 64, cy: 73, rx: 29, ry: 23 }
                    ]
                  }
                ]
              }
            ]
          },
          {
            id: "s07_araclar_genel",
            startTime: 53.5,
            stageClass: "is-wide-single",
            images: [
              {
                src: "assets/images/s07_araclar.webp",
                caption: "Dereceli Kurşun Kalemler, Füzen ve Sangin",
                noInfo: true,
                timedHighlights: [
                  {
                    start: 55.8,
                    end: 57.5,
                    dim: true,
                    shapes: [{ kind: "rect", x: 2, y: 2, w: 62, h: 94, rx: 5 }]
                  },
                  {
                    start: 57.5,
                    end: 58.45,
                    dim: true,
                    shapes: [{ kind: "rect", x: 40, y: 8, w: 50, h: 78, rx: 5 }]
                  },
                  {
                    start: 58.45,
                    end: 60.0,
                    dim: true,
                    shapes: [{ kind: "rect", x: 62, y: 36, w: 37, h: 61, rx: 5 }]
                  }
                ]
              }
            ]
          },
          {
            id: "s07_kursun",
            startTime: 60.0,
            images: [
              { src: "assets/images/s07_arac_kursun.webp", caption: "Dereceli Kurşun Kalemler (2B – 6B)", noInfo: true },
              { src: "assets/images/pd_07_vangogh_yipranmis.webp", caption: "Vincent van Gogh, *Yıpranmış*, 1882, Van Gogh Müzesi, Amsterdam", credit: "Vincent van Gogh, Yıpranmış, 1882, Van Gogh Müzesi, Amsterdam" }
            ]
          },
          {
            id: "s07_fuzen",
            startTime: 67.8,
            images: [
              { src: "assets/images/s07_arac_fuzen.webp", caption: "Füzen (Kömür Kalem)", noInfo: true },
              { src: "assets/images/pd_07_millet_odun.webp", caption: "Jean-François Millet, *Odun Taşıyan Kadınlar*, yak. 1858, Metropolitan Sanat Müzesi, New York", credit: "Jean-François Millet, Odun Taşıyan Kadınlar, yak. 1858, Metropolitan Sanat Müzesi, New York" }
            ]
          },
          {
            id: "s07_sangin",
            startTime: 73.8,
            images: [
              { src: "assets/images/s07_arac_sangin.webp", caption: "Sangin (Kiremit Rengi)", noInfo: true },
              { src: "assets/images/pd_07_sandby_sangin.webp", caption: "Paul Sandby (Pol Sendbi), *Biri Kırbaç Tutan İki Adam*, yak. 1754, Yale Britanya Sanatı Merkezi, New Haven", credit: "Paul Sandby (Pol Sendbi), Biri Kırbaç Tutan İki Adam, yak. 1754, Yale Britanya Sanatı Merkezi, New Haven" }
            ]
          }
        ]
      }
    },

    /* ===================== SAHNE 08: KOMPOZİSYON İLKELERİ ===================== */
    {
      id: "s08",
      pageNumber: 8,
      menuTitle: "Kompozisyon İlkeleri",
      bannerTitle: "Kompozisyon İlkeleri",
      group: "ak1",
      type: "tabs-gallery",
      audio: "assets/audio/scene_08.wav",
      duration: 84.9,
      captions: [
        { start: 2.0, end: 5.0, text: "Çok figürlü kompozisyonlarda görsel düzeni oluşturan" },
        { start: 5.0, end: 8.1, text: "temel ilkeleri tanımak için başlıklara tıklayınız." },
        { start: 8.8, end: 13.0, text: "Denge: Çok figürlü bir düzende denge önemli bir yer tutar." },
        { start: 13.0, end: 16.0, text: "Denge, figürlerin ve boşlukların yüzeye dağılımının" },
        { start: 16.0, end: 18.8, text: "görsel olarak oturmuş görünmesidir." },
        { start: 18.8, end: 22.0, text: "Simetrik ya da asimetrik biçimde kurulabilir." },
        { start: 22.7, end: 26.8, text: "Odak Noktası: Çoğu kompozisyonda anlatmak istediğiniz" },
        { start: 26.8, end: 30.0, text: "ana figür ya da grup, diğerlerine göre daha büyük," },
        { start: 30.0, end: 32.5, text: "daha önde ve daha net çizilerek vurgulanır." },
        { start: 32.5, end: 36.3, text: "İzleyicinin bakışını ilk çeken bu yere odak noktası denir." },
        { start: 36.9, end: 40.5, text: "Hareket: İyi kurulmuş bir kompozisyonda izleyicinin bakışı" },
        { start: 40.5, end: 43.2, text: "yüzey üzerinde belirli bir yol izler." },
        { start: 43.2, end: 46.8, text: "Figürlerin duruşu, bakış yönü ve aralarındaki iletişim" },
        { start: 46.8, end: 50.2, text: "bu akışı yönlendirerek hareket duygusu kazandırır." },
        { start: 50.5, end: 54.0, text: "Sanatçılar çoğu zaman figürleri üçgen, dairesel ya da çapraz" },
        { start: 54.0, end: 57.2, text: "gibi geometrik bir düzen içinde gruplayarak" },
        { start: 57.2, end: 59.8, text: "kompozisyonun kuruluşunu destekler." },
        { start: 60.5, end: 64.6, text: "Ritim: Figürlerin ve aralarındaki boşlukların belirli bir düzen" },
        { start: 64.6, end: 68.8, text: "ve tekrarla yerleşmesi kompozisyona ritim duygusu kazandırır." },
        { start: 70.6, end: 75.4, text: "Birlik: Tüm parçaların tek bir bütün olarak algılanmasıdır." },
        { start: 75.4, end: 80.1, text: "Işık, gölge, oran ve yerleştirmenin birbiriyle uyumlu olması" },
        { start: 80.1, end: 84.0, text: "ayrı figürlerin birlik içinde görünmesine yardımcı olur." }
      ],
      data: {
        layout: "interactive-hub",
        introEndTime: 8.2,
        buttonsUnlockAt: 8.05,
        tabs: [
          {
            id: "denge",
            title: "Denge",
            icon: "denge",
            startTime: 8.7,
            endTime: 22.1,
            artworks: [
              {
                src: "assets/images/pd_08_raffaello_atina_okulu.webp",
                caption: "Raffaello Sanzio (Rafaello Santsiyo), *Atina Okulu*, 1509–1511, Vatikan Müzeleri, Vatikan",
                credit: "Raffaello Sanzio (Rafaello Santsiyo), Atina Okulu, 1509–1511, Vatikan Müzeleri, Vatikan",
                overlay: {
                  type: "symmetry-balance",
                  revealAt: 10.6,
                  axisX: 50,
                  leftGroup: { cx: 26, cy: 67, rx: 19, ry: 21 },
                  rightGroup: { cx: 74, cy: 67, rx: 19, ry: 21 }
                }
              },
              {
                src: "assets/images/pd_08_bruegel_avcilar_karda.webp",
                caption: "Yaşlı Pieter Bruegel, *Avcılar Karda*, 1565, Sanat Tarihi Müzesi, Viyana",
                credit: "Yaşlı Pieter Bruegel, Avcılar Karda, 1565, Sanat Tarihi Müzesi, Viyana",
                overlay: {
                  type: "asymmetry-balance",
                  revealAt: 13.4,
                  diagonals: [
                    [6, 44, 71, 96],
                    [15, 83, 93, 22]
                  ],
                  heavyZone: { cx: 24, cy: 67, rx: 20, ry: 26 },
                  lightZone: { cx: 75, cy: 52, rx: 21, ry: 26 }
                }
              }
            ]
          },
          {
            id: "odak",
            title: "Odak (Vurgu) Noktası",
            icon: "odak",
            startTime: 22.6,
            endTime: 36.45,
            artworks: [
              {
                src: "assets/images/pd_08_rembrandt_gece_devriyesi.webp",
                caption: "Rembrandt van Rijn, *Gece Devriyesi*, 1642, Devlet Müzesi (Rijksmuseum), Amsterdam",
                credit: "Rembrandt van Rijn, Gece Devriyesi, 1642, Devlet Müzesi (Rijksmuseum), Amsterdam",
                overlay: {
                  type: "cutout-emboss",
                  revealAt: 24.4,
                  cutoutSrc: "assets/images/pd_08_rembrandt_cutout.webp",
                  origin: "54% 84%",
                  scale: 1.08,
                  liftY: "-2%"
                }
              },
              {
                src: "assets/images/pd_08_sandby_james_gandon.webp",
                caption: "Paul Sandby, *James Gandon ve Ailesi*, 1780, Yale Britanya Sanatı Merkezi, New Haven",
                credit: "Paul Sandby, James Gandon ve Ailesi, 1780, Yale Britanya Sanatı Merkezi, New Haven",
                overlay: {
                  type: "cutout-emboss",
                  revealAt: 26.2,
                  cutoutSrc: "assets/images/pd_08_sandby_cutout.webp",
                  origin: "45% 56%",
                  scale: 1.075,
                  liftY: "-1.4%"
                }
              }
            ]
          },
          {
            id: "hareket",
            title: "Hareket",
            icon: "hareket",
            startTime: 36.8,
            endTime: 59.9,
            phases: [
              {
                startTime: 36.8,
                artworks: [
                  {
                    src: "assets/images/pd_08_dikmen_portakal.webp",
                    caption: "Halil Dikmen, *Portakal Toplayanlar*, 1959, Ankara Resim ve Heykel Müzesi",
                    overlay: {
                      type: "gaze-arrows",
                      revealAt: 38.6,
                      arrows: [
                        { x1: 13, y1: 42, x2: 24, y2: 60 },
                        { x1: 31, y1: 31, x2: 19, y2: 22 },
                        { x1: 55, y1: 27, x2: 45, y2: 13 },
                        { x1: 68, y1: 39, x2: 61, y2: 72 },
                        { x1: 50, y1: 71, x2: 64, y2: 88 },
                        { x1: 78, y1: 37, x2: 67, y2: 14 }
                      ]
                    }
                  },
                  {
                    src: "assets/images/pd_08_greuze_kizgin_kadin.webp",
                    caption: "Jean-Baptiste Greuze (Jan-Batist Gröz), *Kızgın Kadın*, yak. 1785, Metropolitan Sanat Müzesi, New York",
                    credit: "Jean-Baptiste Greuze (Jan-Batist Gröz), Kızgın Kadın, yak. 1785, Metropolitan Sanat Müzesi, New York",
                    overlay: {
                      type: "gaze-arrows",
                      revealAt: 39.2,
                      arrows: [
                        { x1: 75, y1: 39, x2: 29, y2: 40 },
                        { x1: 34, y1: 48, x2: 70, y2: 47 },
                        { x1: 62, y1: 42, x2: 73, y2: 39 }
                      ]
                    }
                  }
                ]
              },
              {
                startTime: 50.4,
                artworks: [
                  {
                    src: "assets/images/pd_08_cristall_piramidal.webp",
                    caption: "Joshua Cristall (Coşua Kristal), *Kapı Önünde Aile*, Tarihsiz, Yale Britanya Sanatı Merkezi, New Haven",
                    credit: "Joshua Cristall (Coşua Kristal), Kapı Önünde Aile, Tarihsiz, Yale Britanya Sanatı Merkezi, New Haven",
                    overlay: { type: "triangle", points: "59,35 31,92 78,92" }
                  },
                  {
                    src: "assets/images/pd_08_thoma_dairesel.webp",
                    caption: "Hans Thoma (Hans Toma), *Halka Olup Dans Eden Çocuklar*, 1872, Karlsruhe Devlet Sanat Galerisi",
                    credit: "Hans Thoma (Hans Toma), Halka Olup Dans Eden Çocuklar, 1872, Karlsruhe Devlet Sanat Galerisi",
                    overlay: { type: "circle", cx: 51, cy: 50, rx: 38, ry: 31 }
                  },
                  {
                    src: "assets/images/pd_08_remington_diyagonal.webp",
                    caption: "Frederic Remington (Frederik Remingtın), *Touchdown, Yale – Princeton Maçı*, 1890, Yale Üniversitesi Sanat Galerisi, New Haven",
                    credit: "Frederic Remington (Frederik Remingtın), Touchdown, Yale – Princeton Maçı, 1890, Yale Üniversitesi Sanat Galerisi, New Haven",
                    overlay: { type: "diagonal", x1: 91, y1: 35, x2: 20, y2: 88 }
                  }
                ]
              }
            ]
          },
          {
            id: "ritim",
            title: "Ritim",
            icon: "ritim",
            startTime: 60.4,
            endTime: 69.0,
            artworks: [
              {
                src: "assets/images/pd_08_degas_bale_ritim.webp",
                caption: "Edgar Degas, *Sahnede Bale Provası*, yak. 1874, Metropolitan Sanat Müzesi, New York",
                credit: "Edgar Degas, Sahnede Bale Provası, yak. 1874, Metropolitan Sanat Müzesi, New York",
                overlay: {
                  type: "rhythm",
                  revealAt: 61.8,
                  wavePath: "M 8 62 Q 19 42, 30 56 T 53 45 T 70 50",
                  beats: [
                    { cx: 10, cy: 60, r: 5 },
                    { cx: 28, cy: 52, r: 5 },
                    { cx: 52, cy: 44, r: 5 },
                    { cx: 69, cy: 50, r: 5 }
                  ]
                }
              },
              {
                src: "assets/images/pd_08_daumier_vagon.webp",
                caption: "Honoré Daumier (Onore Domiye), *Üçüncü Mevki Vagon*, 1864, Walters Sanat Müzesi, Baltimore",
                credit: "Honoré Daumier (Onore Domiye), Üçüncü Mevki Vagon, 1864, Walters Sanat Müzesi, Baltimore",
                overlay: {
                  type: "rhythm",
                  revealAt: 62.4,
                  wavePath: "M 10 28 Q 24 18, 37 28 T 65 28 T 86 28",
                  beats: [
                    { cx: 12, cy: 27, r: 4.5 },
                    { cx: 37, cy: 27, r: 4.5 },
                    { cx: 66, cy: 28, r: 4.5 },
                    { cx: 85, cy: 27, r: 4.5 },
                    { cx: 23, cy: 56, r: 6 },
                    { cx: 46, cy: 52, r: 6 },
                    { cx: 72, cy: 61, r: 6 }
                  ]
                }
              }
            ]
          },
          {
            id: "birlik",
            title: "Birlik",
            icon: "birlik",
            startTime: 70.5,
            endTime: 84.2,
            artworks: [
              {
                src: "assets/images/pd_08_bazille_aile_bulusmasi.webp",
                caption: "Frédéric Bazille (Frederik Bazil), *Aile Buluşması*, 1867, Orsay Müzesi, Paris",
                credit: "Frédéric Bazille (Frederik Bazil), Aile Buluşması, 1867, Orsay Müzesi, Paris"
              },
              {
                src: "assets/images/pd_08_dikmen_muzisyenler.webp",
                caption: "Halil Dikmen, *Müzisyenler*, yak. 1940–1950, Ankara Resim ve Heykel Müzesi"
              }
            ]
          }
        ]
      }
    },

    /* ===================== SAHNE 09: DERİNLİK VE MEKÂN KURGUSU ===================== */
    {
      id: "s09",
      pageNumber: 9,
      menuTitle: "Kompozisyonda Derinlik ve Mekân Kurgusu",
      bannerTitle: "Kompozisyonda Derinlik ve Mekân Kurgusu",
      group: "ak1",
      type: "tabs-gallery",
      audio: "assets/audio/scene_09.wav",
      duration: 74.68,
      captions: [
        { start: 4.5, end: 8.2, text: "Çok figürlü kompozisyonlarda figürlerin yerleşimini ve mekânda" },
        { start: 8.2, end: 12.2, text: "derinlik oluşturma yöntemlerini tanımak için başlıklara tıklayınız." },
        { start: 13.8, end: 18.7, text: "Örtüşme: Figürleri tek tek değil, küçük gruplar hâlinde düşünmek" },
        { start: 18.7, end: 21.8, text: "kalabalık bir sahneyi düzenlemeyi kolaylaştırır." },
        { start: 22.0, end: 26.9, text: "Figürlerin bir kısmını kısmen üst üste yerleştirmek yani örtüşme kullanmak," },
        { start: 26.9, end: 30.8, text: "hangi figürün önde hangisinin arkada olduğunu anlatır." },
        { start: 31.8, end: 36.7, text: "Derinlik: Derinliği oluştururken izleyiciye yakın figürler daha büyük," },
        { start: 36.7, end: 39.9, text: "uzaktakilerse genellikle daha küçük gösterilir." },
        { start: 40.0, end: 44.5, text: "Mekân çizgilerinin kaçış noktasına yönelmesi çizgisel perspektifle;" },
        { start: 44.5, end: 48.3, text: "uzaktaki biçimlerin tonlarının açılması, ayrıntılarının" },
        { start: 48.3, end: 52.1, text: "ve kontrastlarının azalmasıysa hava perspektifiyle ilişkilidir." },
        { start: 52.2, end: 55.3, text: "Bu yöntemler derinlik duygusunu güçlendirir." },
        { start: 56.0, end: 62.6, text: "Ön-Orta-Arka Plan: Mekânı ön, orta ve arka plan olarak" },
        { start: 62.6, end: 66.5, text: "üç katmanda düşünmek derinliğin sağlanmasını kolaylaştırır." },
        { start: 66.5, end: 69.7, text: "Ön planda konunun ana figür ve nesneleri," },
        { start: 69.7, end: 74.25, text: "orta ve arka plandaysa ana fikri destekleyen figür ve nesneler yer alır." }
      ],
      data: {
        layout: "interactive-hub",
        introEndTime: 12.5,
        buttonsUnlockAt: 11.85,
        tabs: [
          {
            id: "ortusme",
            title: "Örtüşme",
            icon: "ortusme",
            startTime: 13.7,
            endTime: 31.1,
            artworks: [
              {
                src: "assets/images/pd_09_seurat_grande_jatte.webp",
                caption: "Georges Seurat (Jorj Söra), *La Grande Jatte Adasında Bir Pazar Öğleden Sonrası*, 1884–1886, Chicago Sanat Enstitüsü",
                credit: "Georges Seurat (Jorj Söra), La Grande Jatte Adasında Bir Pazar Öğleden Sonrası, 1884–1886, Chicago Sanat Enstitüsü",
                overlay: {
                  type: "overlap",
                  revealAt: 15.6,
                  groups: [
                    { cx: 77, cy: 48, rx: 10, ry: 26, layer: "back" },
                    { cx: 84, cy: 56, rx: 12, ry: 34, layer: "front" },
                    { cx: 22, cy: 66, rx: 11, ry: 15, layer: "back" },
                    { cx: 19, cy: 80, rx: 16, ry: 12, layer: "front" }
                  ]
                }
              },
              {
                src: "assets/images/pd_09_degas_ortusme.webp",
                caption: "Edgar Degas, *Sahnede Bale Provası*, yak. 1874, Orsay Müzesi, Paris",
                credit: "Edgar Degas, Sahnede Bale Provası, yak. 1874, Orsay Müzesi, Paris",
                overlay: {
                  type: "overlap",
                  revealAt: 16.4,
                  groups: [
                    { cx: 34, cy: 52, rx: 14, ry: 22, layer: "back" },
                    { cx: 52, cy: 68, rx: 18, ry: 22, layer: "front" },
                    { cx: 70, cy: 52, rx: 13, ry: 20, layer: "back" }
                  ]
                }
              }
            ]
          },
          {
            id: "derinlik",
            title: "Derinlik",
            icon: "derinlik",
            startTime: 31.7,
            endTime: 55.5,
            artworks: [
              {
                src: "assets/images/pd_09_caillebotte_paris.webp",
                caption: "Gustave Caillebotte (Güstav Kaybot), *Paris Sokağı; Yağmurlu Gün*, 1877, Chicago Sanat Enstitüsü",
                credit: "Gustave Caillebotte (Güstav Kaybot), Paris Sokağı; Yağmurlu Gün, 1877, Chicago Sanat Enstitüsü",
                overlay: {
                  type: "perspective",
                  revealAt: 33.4,
                  vx: 29,
                  vy: 44,
                  lines: [
                    [31, 9, 9, 36],
                    [31, 9, 46, 37],
                    [44, 98, 29, 44],
                    [2, 54, 29, 44]
                  ],
                  bars: [
                    { x: 60, y1: 35, y2: 96, label: "Yakın" },
                    { x: 38, y1: 44, y2: 72, label: "Orta" },
                    { x: 16, y1: 42, y2: 49, label: "Uzak" }
                  ]
                }
              },
              {
                src: "assets/images/pd_09_lewis_ayasofya.webp",
                caption: "John Frederick Lewis (Con Frederik Luis), Coke Smyth’in (Kok Smit) eskizinden, *Saray Kapısından Ayasofya ve Sultan Ahmet Camileri*, 1838, taş baskı, Britanya Kütüphanesi, Londra",
                credit: "John Frederick Lewis (Con Frederik Luis), Coke Smyth’in (Kok Smit) eskizinden, Saray Kapısından Ayasofya ve Sultan Ahmet Camileri, 1838, taş baskı, Britanya Kütüphanesi, Londra",
                overlay: {
                  type: "atmosphere",
                  revealAt: 44.7,
                  from: { x: 56, y: 76 },
                  to: { x: 36, y: 55 }
                }
              }
            ]
          },
          {
            id: "planlar",
            title: "Ön-Orta-Arka Plan",
            icon: "planlar",
            startTime: 55.9,
            endTime: 74.3,
            artworks: [
              {
                src: "assets/images/pd_09_namik_ismail_harman.webp",
                caption: "Namık İsmail, *Harman*, 1923, İstanbul Resim ve Heykel Müzesi",
                credit: "Namık İsmail, Harman, 1923, İstanbul Resim ve Heykel Müzesi",
                overlay: {
                  type: "cutout-sequence",
                  stages: [
                    {
                      start: 56.0,
                      end: 57.15,
                      mode: "tone",
                      cutoutSrc: "assets/images/pd_09_harman_on.webp"
                    },
                    {
                      start: 57.15,
                      end: 58.4,
                      mode: "tone",
                      cutoutSrc: "assets/images/pd_09_harman_orta.webp"
                    },
                    {
                      start: 58.4,
                      end: 59.95,
                      mode: "tone",
                      cutoutSrc: "assets/images/pd_09_harman_arka.webp"
                    },
                    {
                      start: 66.45,
                      end: 69.65,
                      cutoutSrc: "assets/images/pd_09_harman_on.webp",
                      origin: "50% 80%",
                      scale: 1.045,
                      liftY: "-1.2%"
                    },
                    {
                      start: 69.65,
                      end: 71.75,
                      cutoutSrc: "assets/images/pd_09_harman_orta.webp",
                      origin: "50% 56%",
                      scale: 1.045,
                      liftY: "-1.2%"
                    },
                    {
                      start: 71.75,
                      end: 74.75,
                      cutoutSrc: "assets/images/pd_09_harman_arka.webp",
                      origin: "50% 22%",
                      scale: 1.045,
                      liftY: "-1.2%"
                    }
                  ]
                }
              },
              {
                src: "assets/images/pd_09_breton_basakcilar.webp",
                caption: "Jules Breton (Jül Breton), *Başakçıların Çağrılması*, 1859, Orsay Müzesi, Paris",
                credit: "Jules Breton (Jül Breton), Başakçıların Çağrılması, 1859, Orsay Müzesi, Paris"
              }
            ]
          }
        ]
      }
    },

    /* ===================== SAHNE 10: SIRA SİZDE 1 (ETKİLEŞİMLİ SÜRÜKLE-BIRAK) ===================== */
    {
      id: "s10",
      pageNumber: 10,
      menuTitle: "Sıra Sizde 1",
      bannerTitle: "Sıra Sizde 1",
      group: "ak1",
      type: "park-composition-dnd",
      requiresCompletion: true,
      resetOnRevisit: true,
      audio: "assets/audio/scene_10.wav",
      duration: 23.45,
      captions: [
        { start: 4.4, end: 8.0, text: "Ekranda yer alan mekân elemanlarını ve insan figürlerini;" },
        { start: 8.0, end: 12.5, text: "derinlik, oran-orantı ve plan hiyerarşisini göz önünde bulundurarak" },
        { start: 12.5, end: 14.9, text: "doğru alanlara sürükleyip bırakınız." },
        { start: 15.0, end: 18.1, text: "Önce çevre elemanlarıyla mekânı kurgulayabilir," },
        { start: 18.1, end: 23.45, text: "ardından figürleri yerleştirerek yaşayan bir kompozisyon oluşturabilirsiniz." }
      ],
      data: {
        subtitle: "Kompozisyon Oluşturma",
        emptyBg: "assets/images/s10_bg_empty.webp",
        completeBg: "assets/images/s10_bg_complete.webp",
        credit: "Bu görsel yapay zekâ araçlarından yararlanılarak üretilmiştir.",
        unlockAt: 14.7,
        instruction: "Mekân elemanlarını ve insan figürlerini ön, orta ve arka plan hiyerarşisine uygun hedef alanlara sürükleyip bırakınız.",
        pieces: [
          {
            id: "gazebo",
            label: "Kamelya",
            category: "Mekân • Arka/Orta Plan",
            zoneLabel: "Hedef Alan 1: Sol orta-arka plan, ağaçların önü",
            src: "assets/images/s10_item_gazebo.webp",
            target: { left: 13.0, top: 22.0, width: 24.8, height: 31.0, zIndex: 2 },
            hint: "Kamelya, sol orta-arka planda ağaçların önünde yer almalıdır."
          },
          {
            id: "bench",
            label: "Park Bankı",
            category: "Mekân • Ön Plan",
            zoneLabel: "Hedef Alan 2: Sol ön plan, çiçek tarhının hemen önü",
            src: "assets/images/s10_item_bench.webp",
            target: { left: 1.8, top: 57.5, width: 36.8, height: 35.0, zIndex: 5 },
            hint: "Park bankı sol ön planda çiçek tarhının hemen önünde konumlanmalıdır."
          },
          {
            id: "lamp",
            label: "Sokak Lambası",
            category: "Mekân • Sağ Ön Plan",
            zoneLabel: "Hedef Alan 3: Sağ ön plan, otobüs durağının yanı",
            src: "assets/images/s10_item_lamp.webp",
            target: { left: 90.2, top: 2.0, width: 7.3, height: 70.1, zIndex: 6 },
            hint: "Sokak lambası sağ ön planda durağın yanında dikey vurgu oluşturmalıdır."
          },
          {
            id: "girls_sit",
            label: "Oturan Gençler",
            category: "Figür • Ön Plan (Bank)",
            zoneLabel: "Hedef Alan 4: Sol ön plan, park bankının üzeri",
            src: "assets/images/s10_fig_girls_sit.webp",
            requires: "bench",
            target: { left: 10.6, top: 47.4, width: 22.0, height: 44.4, zIndex: 7 },
            hint: "Önce park bankını yerleştirin, ardından oturan gençleri sol ön plandaki bankın üzerine bırakın."
          },
          {
            id: "boy_walk",
            label: "Yürüyen Genç",
            category: "Figür • Orta Plan",
            zoneLabel: "Hedef Alan 5: Merkez orta plan, yürüyüş alanı",
            src: "assets/images/s10_fig_boy_walk.webp",
            target: { left: 42.4, top: 32.3, width: 11.0, height: 47.3, zIndex: 4 },
            hint: "Yürüyen genç figür, meydanın orta planında odak grubunun parçası olmalıdır."
          },
          {
            id: "elderly",
            label: "Bastonlu Adam",
            category: "Figür • Orta Plan",
            zoneLabel: "Hedef Alan 6: Sağ orta plan, yürüyüş aksı",
            src: "assets/images/s10_fig_elderly.webp",
            target: { left: 66.1, top: 36.8, width: 9.4, height: 37.6, zIndex: 4 },
            hint: "Bastonlu figür sağ orta planda yürüyüş aksı üzerinde yer almalıdır."
          },
          {
            id: "father_child",
            label: "Baba ve Çocuk",
            category: "Figür • Sağ Orta-Ön Plan",
            zoneLabel: "Hedef Alan 7: Sağ orta-ön plan, lamba ile orta plan arası",
            src: "assets/images/s10_fig_father_child.webp",
            target: { left: 78.6, top: 36.6, width: 12.6, height: 42.3, zIndex: 5 },
            hint: "Baba ve çocuk sağ orta-ön planda lamba ile yaşlı figür arasında yer almalıdır."
          }
        ]
      }
    },

    /* ===================== SAHNE 11: ESKİZDEN TASLAĞA (Öğrenme Akışı 2) ===================== */
    {
      id: "s11",
      pageNumber: 11,
      menuTitle: "Eskizden Taslağa Çok Figürlü Kompozisyon",
      bannerTitle: "Eskizden Taslağa Çok Figürlü Kompozisyon",
      group: "ak2",
      type: "studio-steps",
      audio: "assets/audio/scene_11.wav",
      duration: 148.62,
      captions: [
        { start: 3.4, end: 8.8, text: "Şimdi, çok figürlü kompozisyonun aşamalarını adım adım inceleyiniz." },
        { start: 8.8, end: 14.2, text: "Çalışmanın konusu sosyal yaşam alanlarından biri olan pazar yeri seçilmiştir." },
        { start: 14.2, end: 19.0, text: "Bu çalışmada karakalem tekniğinde tonal yöntem kullanılacaktır." },
        { start: 19.0, end: 27.2, text: "Gerekli malzemeler resim kâğıdı, 2B-4B gibi yumuşak dereceli kurşun kalemler ya da füzen ve silgidir." },
        { start: 27.2, end: 32.4, text: "Öncelikle pazar yerini gözlemleyerek veya fotoğraflardan yararlanarak" },
        { start: 32.4, end: 37.5, text: "figürlerin duruşlarını, hareketlerini ve birbirleriyle olan etkileşimlerini inceleyiniz." },
        { start: 37.5, end: 43.0, text: "İncelemelerinizden ve görsel hafızanızdan yararlanarak farklı kompozisyon fikirleri geliştiriniz." },
        { start: 43.0, end: 48.2, text: "Figürlerin büyüklüklerini, yönlerini ve yerleşimlerini küçük eskizlerle deneyiniz." },
        { start: 48.2, end: 52.8, text: "Konuyu en iyi anlatan düzenlemeyi seçiniz." },
        { start: 52.8, end: 59.0, text: "Seçtiğiniz eskizi resim kâğıdına hafif çizgilerle aktararak taslağınızı oluşturunuz." },
        { start: 59.0, end: 63.5, text: "Öncelikle mekânın genel yapısını, ardından figürlerin yerini," },
        { start: 63.5, end: 67.5, text: "oranlarını ve ön-orta-arka plan ilişkisini belirleyiniz." },
        { start: 67.5, end: 72.8, text: "Figürleri küçük gruplar hâlinde düzenleyerek gerektiğinde örtüştürünüz." },
        { start: 72.8, end: 77.2, text: "Mekânın yapısına uygun biçimde perspektiften yararlanarak derinlik oluşturunuz." },
        { start: 77.2, end: 80.8, text: "Uzaklaştıkça figürlerin boyutlarını küçültünüz." },
        { start: 80.8, end: 85.4, text: "Figürlerin ve mekândaki nesnelerin temel biçimlerini belirginleştiriniz." },
        { start: 85.4, end: 90.0, text: "Kontur çizgilerini netleştirerek detaylandırmaya geçiniz." },
        { start: 90.0, end: 94.6, text: "Taslağınızı sanatsal çalışmaya dönüştürmek için önce ışığın yönünü belirleyip" },
        { start: 94.6, end: 99.0, text: "tüm figürlerde ışık-gölgeyi bu yöne göre düzenleyiniz." },
        { start: 99.0, end: 104.2, text: "Ana figür ya da grubu daha net çizerek odak noktasını güçlendiriniz." },
        { start: 104.2, end: 109.2, text: "Diğer figürlerin duruş ve bakışlarını bu odağı destekleyecek biçimde düzenleyiniz." },
        { start: 109.2, end: 113.1, text: "Ardından tonal yöntemle hacimlendirmeye geçiniz." },
        { start: 113.1, end: 117.5, text: "Ön plandaki figür ve nesnelerde ayrıntı ve kontrastı artırabilir," },
        { start: 117.5, end: 121.0, text: "uzaktaki alanlardaysa ayrıntıları ve kontrastı azaltarak" },
        { start: 121.0, end: 125.5, text: "derinlik etkisini güçlendirebilirsiniz." },
        { start: 125.5, end: 133.2, text: "Son olarak çalışmanıza uzaktan bakıp denge, vurgu, ritim, oran-orantı ve bütünlük açısından değerlendiriniz." },
        { start: 133.2, end: 140.8, text: "Gerekli düzenlemeleri yaparak çizgi ve ton değerlerini son hâline getiriniz." },
        { start: 140.5, end: 144.8, text: "Böylece figür, nesne ve mekân ilişkilerini bir bütün hâlinde yansıtan" },
        { start: 144.8, end: 148.62, text: "çok figürlü kompozisyonu tamamlamış olursunuz." }
      ],
      data: {
        steps: [
          {
            id: "st_konu",
            startTime: 0,
            pickAt: 11.4,
            mode: "choice-grid",
            stageLabel: "Konu Seçimi",
            title: "Konu: Pazar Yeri",
            text: "Çalışmanın konusu, sosyal yaşam alanlarından biri olan “Pazar Yeri” olarak seçilmiştir.",
            choices: [
              { label: "Pazar Yeri", src: "assets/images/s11_03_pazar.webp", selected: true },
              { label: "Park", src: "assets/images/s11_03_park.webp", selected: false },
              { label: "Okul Bahçesi", src: "assets/images/s11_03_okul.webp", selected: false },
              { label: "Toplu Taşıma Durağı", src: "assets/images/s11_03_durak.webp", selected: false }
            ]
          },
          {
            id: "st_yontem",
            startTime: 14.2,
            pickAt: 16.4,
            mode: "method-choice",
            stageLabel: "Yöntem Seçimi",
            title: "Karakalem Tekniğinde Tonal Yöntem",
            text: "Bu çalışmada ışık-gölge geçişleriyle hacim ve atmosfer oluşturan karakalem tekniğinde tonal yöntem kullanılacaktır.",
            leftImage: "assets/images/s11_04_yontem_sol_cizgisel.webp",
            rightImage: "assets/images/s11_04_yontem_sag_tonal.webp"
          },
          {
            id: "st_malzeme",
            startTime: 19.0,
            stageLabel: "Malzemeler",
            title: "Gerekli Çizim Malzemeleri",
            image: "assets/images/s11_05_malzemeler.webp",
            timedHighlights: [
              {
                start: 20.5,
                end: 21.95,
                dim: true,
                label: "Resim Kâğıdı",
                labelPos: { x: 45, y: 12 },
                shapes: [{ kind: "rect", x: 25, y: 2, w: 41, h: 95, rx: 2.5 }]
              },
              {
                start: 21.95,
                end: 25.75,
                dim: true,
                label: "Dereceli Kalemler & Füzen",
                labelPos: { x: 83, y: 10 },
                shapes: [{ kind: "rect", x: 67, y: 16, w: 32, h: 73, rx: 3.5 }]
              },
              {
                start: 25.75,
                end: 27.3,
                dim: true,
                label: "Silgi",
                labelPos: { x: 15, y: 11 },
                shapes: [{ kind: "rect", x: 5, y: 17, w: 18, h: 45, rx: 3.5 }]
              }
            ]
          },
          {
            id: "st_gozlem_foto",
            startTime: 27.2,
            mode: "photo-grid-emboss",
            stageLabel: "Gözlem",
            title: "Pazar Yeri Gözlemi",
            photos: [
              {
                src: "assets/images/s11_pazar_1.webp",
                overlay: {
                  type: "cutout-emboss",
                  revealAt: 31.6,
                  hideAt: 33.0,
                  cutoutSrc: "assets/images/s11_pazar_1_cutout.webp",
                  origin: "55% 68%",
                  scale: 1.055,
                  liftY: "-1.4%"
                }
              },
              {
                src: "assets/images/s11_pazar_2.webp",
                overlay: {
                  type: "cutout-emboss",
                  revealAt: 33.05,
                  hideAt: 34.45,
                  cutoutSrc: "assets/images/s11_pazar_2_cutout.webp",
                  origin: "55% 66%",
                  scale: 1.055,
                  liftY: "-1.4%"
                }
              },
              {
                src: "assets/images/s11_pazar_3.webp",
                overlay: {
                  type: "cutout-emboss",
                  revealAt: 34.5,
                  hideAt: 35.9,
                  cutoutSrc: "assets/images/s11_pazar_3_cutout.webp",
                  origin: "55% 64%",
                  scale: 1.055,
                  liftY: "-1.4%"
                }
              },
              {
                src: "assets/images/s11_pazar_4.webp",
                overlay: {
                  type: "cutout-emboss",
                  revealAt: 35.95,
                  hideAt: 37.35,
                  cutoutSrc: "assets/images/s11_pazar_4_cutout.webp",
                  origin: "48% 58%",
                  scale: 1.055,
                  liftY: "-1.4%"
                }
              }
            ]
          },
          {
            id: "st_fikirler",
            startTime: 37.5,
            stageLabel: "Kompozisyon Fikirleri",
            title: "Farklı Kompozisyon Fikirleri ve Küçük Eskizler",
            image: "assets/images/s11_07_eskizler_6.webp"
          },
          {
            id: "st_gozlem_etut",
            startTime: 43.0,
            stageLabel: "Figür Etütleri",
            title: "Figürlerin Büyüklük, Yön ve Yerleşim Etütleri",
            image: "assets/images/s11_06_gozlem.webp"
          },
          {
            id: "st_eskizler",
            startTime: 48.2,
            stageLabel: "Kompozisyon Seçimi",
            title: "Konuyu En İyi Anlatan Düzenlemenin Seçimi",
            image: "assets/images/s11_07_eskizler.webp",
            overlay: {
              type: "scan-boxes",
              stepSec: 0.55,
              lockAt: 50.5,
              lockIndex: 3,
              boxes: [
                { x: 9.5, y: 6.5, w: 36, h: 39 },
                { x: 53.5, y: 6.5, w: 37, h: 39 },
                { x: 9.5, y: 53.5, w: 36.5, h: 39.5 },
                { x: 53.5, y: 53, w: 37.5, h: 39.5 }
              ]
            }
          },
          {
            id: "st_taslak",
            startTime: 52.8,
            stageLabel: "Taslak Aktarımı",
            title: "Mekân Yapısı ve Ön–Orta–Arka Plan",
            image: "assets/images/s11_08_taslak_hafif.webp",
            overlay: {
              type: "cutout-sequence",
              stages: [
                {
                  start: 61.5,
                  end: 63.5,
                  mode: "tint",
                  cutoutSrc: "assets/images/s11_08_taslak_on.webp",
                  tintColor: "rgba(217, 119, 6, 0.24)"
                },
                {
                  start: 63.5,
                  end: 65.5,
                  mode: "tint",
                  cutoutSrc: "assets/images/s11_08_taslak_orta.webp",
                  tintColor: "rgba(15, 138, 128, 0.28)"
                },
                {
                  start: 65.5,
                  end: 67.5,
                  mode: "tint",
                  cutoutSrc: "assets/images/s11_08_taslak_arka.webp",
                  tintColor: "rgba(37, 99, 235, 0.24)"
                }
              ]
            }
          },
          {
            id: "st_ortusme",
            startTime: 67.5,
            stageLabel: "Gruplama ve Örtüşme",
            title: "Figür Grupları ve Örtüşme",
            image: "assets/images/s11_09_ortusme_isaretli.webp"
          },
          {
            id: "st_perspektif",
            startTime: 72.8,
            stageLabel: "Perspektif ve Derinlik",
            title: "Kaçış Çizgileri ve Boyut Küçültme",
            image: "assets/images/s11_10_perspektif_isaretli.webp"
          },
          {
            id: "st_kontur",
            startTime: 80.8,
            stageLabel: "Kontur ve Detay",
            title: "Temel Biçimler ve Kontur Netleştirme",
            image: "assets/images/s11_11_kontur.webp"
          },
          {
            id: "st_isik",
            startTime: 90.0,
            stageLabel: "Işık ve Gölge",
            title: "Işık Yönünün Belirlenmesi",
            image: "assets/images/s11_12_isik_isaretli.webp"
          },
          {
            id: "st_odak",
            startTime: 99.0,
            stageLabel: "Odak Noktası",
            title: "Ana Figür Grubunu Vurgulama",
            image: "assets/images/s11_13_odak_isaretli.webp"
          },
          {
            id: "st_tonal",
            startTime: 109.2,
            stageLabel: "Tonal Hacimlendirme",
            title: "Ön Planda Kontrast, Arka Planda Derinlik",
            image: "assets/images/s11_14_tonal.webp",
            overlay: {
              type: "atmosphere",
              from: { x: 28, y: 66 },
              to: { x: 58, y: 42 }
            }
          },
          {
            id: "st_sonhal",
            startTime: 125.5,
            stageLabel: "Bütünlük ve Son Hâl",
            title: "Tamamlanmış Çok Figürlü Kompozisyon",
            image: "assets/images/s11_15_tamamlanmis.webp"
          }
        ]
      }
    },

    /* ===================== SAHNE 12: SIRA SİZDE 2 ===================== */
    {
      id: "s12",
      pageNumber: 12,
      menuTitle: "Sıra Sizde 2",
      bannerTitle: "Sıra Sizde 2",
      group: "ak2",
      type: "studio-brief",
      audio: "assets/audio/scene_12.wav",
      duration: 53.95,
      captions: [
        { start: 2.2, end: 6.8, text: "Çok figürlü kompozisyonun temel aşamalarını öğrendiniz." },
        { start: 6.8, end: 11.5, text: "Şimdi öğrendiklerinizi kullanarak kendi kompozisyonunuzu oluşturma sırası sizde." },
        { start: 11.5, end: 14.5, text: "Kâğıt ve kalemlerinizi hazırlayınız." },
        { start: 14.5, end: 18.2, text: "Sosyal yaşam alanları konulu imgesel bir çalışma için" },
        { start: 18.2, end: 23.7, text: "pazar yeri, park, okul bahçesi veya toplu taşıma durağı gibi bir sahne seçiniz." },
        { start: 23.7, end: 29.8, text: "Seçiminizi kendi gözlemlerinizden ve incelediğiniz görsellerden yararlanarak yapınız." },
        { start: 29.8, end: 35.0, text: "Çalışmanızı oluştururken çok figürlü kompozisyon aşamalarından yararlanınız." },
        { start: 35.0, end: 41.0, text: "Çizgisel veya tonal karakalem yöntemlerinden anlatımınıza uygun olanı seçiniz." },
        { start: 41.0, end: 47.8, text: "Taslağınızı görsel tasarım öge ve ilkelerini dikkate alarak geliştiriniz ve çalışmanızı tamamlayınız." },
        { start: 47.8, end: 53.95, text: "Tamamladığınız çalışmaları arkadaşlarınızla paylaşabilir, uygun bir ortamda sergileyebilirsiniz." }
      ],
      data: {
        stages: [
          {
            id: "s12_ogrenci_pano",
            startTime: 0,
            image: "assets/images/s12_02_ogrenci_pano.webp"
          },
          {
            id: "s12_hazirlik",
            startTime: 11.5,
            image: "assets/images/s12_03_hazirlik.webp"
          },
          {
            id: "s12_sahne",
            startTime: 14.3,
            scenes: [
              { label: "Pazar Yeri", src: "assets/images/s11_pazar_1.webp", highlightAt: 18.3, highlightEnd: 19.25 },
              { label: "Park", src: "assets/images/s12_03_park.webp", credit: "Wikimedia Commons — Çocuk parkı (CC BY-SA)", highlightAt: 19.45, highlightEnd: 20.05 },
              { label: "Okul Bahçesi", src: "assets/images/s12_03_okul_bahcesi.webp", highlightAt: 20.25, highlightEnd: 21.15 },
              { label: "Toplu Taşıma Durağı", src: "assets/images/s12_03_durak.webp", highlightAt: 21.35, highlightEnd: 22.65 }
            ]
          },
          {
            id: "s12_asamalar",
            startTime: 29.8,
            image: "assets/images/s12_04_asamalar.webp"
          },
          {
            id: "s12_karsilastir",
            startTime: 35.0,
            leftImage: "assets/images/s12_05_cizgisel_park.webp",
            rightImage: "assets/images/s12_05_tonal_park.webp"
          },
          {
            id: "s12_taslak",
            startTime: 41.0,
            image: "assets/images/s12_06_taslak.webp"
          },
          {
            id: "s12_sergi",
            startTime: 47.8,
            images: [
              { src: "assets/images/s12_07_sergileme.webp" }
            ]
          }
        ]
      }
    },

    /* ===================== SAHNE 13: DEĞERLENDİRME ===================== */
    {
      id: "s13",
      pageNumber: 13,
      menuTitle: "Değerlendirme",
      bannerTitle: "Değerlendirme",
      group: null,
      type: "self-eval",
      resetOnRevisit: true,
      audio: "assets/audio/scene_13.wav",
      duration: 6.43,
      captions: [],
      data: {
        instruction: "Ekranda yer alan ifadeleri gerçekleştirebilme durumunuza göre ilgili kutucuğu işaretleyiniz.",
        columns: ["Evet", "Kısmen", "Hayır"],
        statements: [
          "Çok figürlü kompozisyonun temel özelliklerini tanıyabildim.",
          "Çok figürlü kompozisyona uygun görsel anlatım araçlarını belirleyebildim.",
          "Gözlem ve görsel hafızamdan yararlanarak eskizler hazırlayabildim.",
          "Eskizlerimden yola çıkarak oluşturduğum taslağı çok figürlü sanatsal bir kompozisyona dönüştürebildim."
        ]
      }
    },

    /* ===================== SAHNE 14: SAHNELERİN TAMAMLANMA DURUMU ===================== */
    {
      id: "s14",
      pageNumber: 14,
      menuTitle: "Sahnelerin Tamamlanma Durumu",
      bannerTitle: "Sahnelerin Tamamlanma Durumu",
      group: null,
      hideNav: true,
      type: "completion-dashboard",
      audio: "assets/audio/scene_14.wav",
      duration: 5.9,
      captions: [],
      data: {
        incompleteMsg: "Etkinliği bitirebilmek için yanında çarpı işareti bulunan sahneleri tamamlayınız.",
        completeMsg: "Tüm sahneleri başarıyla tamamladınız! Etkinliği bitirmek için aşağıdaki butona tıklayınız."
      }
    },

    /* ===================== SAHNE 15: TEBRİKLER (2-KISIMLI OUTRO) ===================== */
    {
      id: "s15",
      pageNumber: 15,
      menuTitle: "Tebrikler",
      bannerTitle: "Tebrikler",
      group: null,
      hideBanner: true,
      hideNav: true,
      hideInMenu: true,
      lockedUntilAllDone: true,
      virtualTimeline: true,
      type: "congrats",
      duration: 10.57,
      captions: [],
      data: {
        part1Duration: 5.0,
        audioStart: 0.35,
        audioSrc: "assets/audio/scene_15.wav",
        videoSrc: "assets/video/outro_eba.mp4",
        headline: "Tebrikler!",
        subline: "Etkinliği tamamladınız."
      }
    }
  ]
};
