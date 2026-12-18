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
      captions: [
        { start: 0, end: 9.28, text: "12. Sınıf Görsel Sanatlar — Çok Figürlü Kompozisyon Çizimi" }
      ],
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
      type: "objectives",
      audio: "assets/audio/scene_02.wav",
      duration: 29.37,
      captions: [
        { start: 0, end: 2.3, text: "Öğrenecekleriniz." },
        { start: 2.3, end: 4.8, text: "Bu etkinliğin sonunda;" },
        { start: 4.8, end: 9.2, text: "Çok figürlü kompozisyonun temel özelliklerini tanıyacaksınız." },
        { start: 9.2, end: 14.5, text: "Çok figürlü kompozisyona uygun görsel anlatım araçlarını belirleyebileceksiniz." },
        { start: 14.5, end: 19.9, text: "Gözlem ve görsel hafızanızdan yararlanarak eskizler hazırlayabileceksiniz." },
        { start: 19.9, end: 27.1, text: "Eskizlerinizden yola çıkarak oluşturduğunuz taslağı çok figürlü sanatsal bir kompozisyona dönüştürebileceksiniz." },
        { start: 27.1, end: 29.37, text: "Başlamak için tıklayınız." }
      ],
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
          src: "assets/images/s02_hero.jpg",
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
        { start: 0, end: 2.0, text: "Hatırlatma." },
        { start: 2.0, end: 8.2, text: "Önceki yıllarda insan figürünün oranlarını, duruş ve hareketlerini gözlemleyerek çizdiniz." },
        { start: 8.2, end: 16.8, text: "Gözlem becerileriniz zamanla geliştiği için figürlerin oranlarını, duruşlarını ve hareketlerini daha doğru yansıtmaya başladınız." },
        { start: 16.8, end: 25.8, text: "Artık bu bilgi ve beceriler sayesinde figürleri bir araya getirerek anlamlı sahneler oluşturabilirsiniz." },
        { start: 25.8, end: 34.0, text: "Tek bir figür bir kişiyi anlatabilir, birden fazla figürse bir olayı ya da hikâyeyi anlatmaya olanak sağlar." },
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
              { revealAt: 0.4, src: "assets/images/s03_02_panel_1.jpg", caption: "Temel Figür Şeması", credit: "Bu görsel yapay zekâ araçlarından yararlanılarak üretilmiştir." },
              { revealAt: 2.6, src: "assets/images/s03_02_panel_2.jpg", caption: "Oran ve Duruş Çalışması", credit: "Bu görsel yapay zekâ araçlarından yararlanılarak üretilmiştir." },
              { revealAt: 4.8, src: "assets/images/s03_02_panel_3.jpg", caption: "Hareket ve Ayrıntı Etüdü", credit: "Bu görsel yapay zekâ araçlarından yararlanılarak üretilmiştir." }
            ]
          },
          {
            id: "st_gozlem",
            startTime: 8.2,
            images: [
              { src: "assets/images/s03_03_gozlem.jpg", caption: "Hareket ve Gözlem Etütleri", credit: "Bu görsel yapay zekâ araçlarından yararlanılarak üretilmiştir." }
            ]
          },
          {
            id: "st_sahneler",
            startTime: 16.8,
            images: [
              { src: "assets/images/s03_04_sahne.jpg", caption: "Çok Figürlü Sahne Kurgusu", credit: "Bu görsel yapay zekâ araçlarından yararlanılarak üretilmiştir." },
              { src: "assets/images/s03_04_a.jpg", caption: "Etkileşim Hâlindeki Figürler", credit: "Bu görsel yapay zekâ araçlarından yararlanılarak üretilmiştir." },
              { src: "assets/images/s03_04_b.jpg", caption: "Mekân İçinde Figür İlişkisi", credit: "Bu görsel yapay zekâ araçlarından yararlanılarak üretilmiştir." }
            ]
          },
          {
            id: "st_karsilastir",
            startTime: 25.8,
            mode: "swap-groups",
            swapStyle: "slide",
            swapAt: 29.0,
            firstImages: [
              { src: "assets/images/s03_05_vangogh_ekici.jpg", badge: "Tek Figür • Bir Kişi", caption: "Vincent van Gogh — Darı Ekici (1881)", credit: "Vincent van Gogh, Darı Ekici, 1881, Van Gogh Müzesi, Amsterdam (Kamu Malı)" },
              { src: "assets/images/s03_05_madam_x.jpg", badge: "Tek Figür • Bir Kişi", caption: "Halil Paşa — Madam X (1889)", credit: "Halil Paşa, Madam X, 1889, Sakıp Sabancı Müzesi, İstanbul (Kamu Malı)" }
            ],
            secondImages: [
              { src: "assets/images/s03_05_gezintide_kadinlar.jpg", badge: "Birden Fazla Figür • Olay / Hikâye", caption: "Osman Hamdi Bey — Gezintide Kadınlar (1887)", credit: "Osman Hamdi Bey, Gezintide Kadınlar, 1887, YKB Koleksiyonu, İstanbul (Kamu Malı)" },
              { src: "assets/images/s03_05_railway.jpg", badge: "Birden Fazla Figür • Olay / Hikâye", caption: "Édouard Manet — Demiryolu (1873)", credit: "Édouard Manet, Demiryolu (Gare Saint-Lazare), 1873, Ulusal Sanat Galerisi, ABD (Kamu Malı)" }
            ]
          },
          {
            id: "st_temel",
            startTime: 34.0,
            images: [
              { src: "assets/images/s03_04_c.jpg", caption: "Gözlemden Kompozisyona Geçiş", credit: "Bu görsel yapay zekâ araçlarından yararlanılarak üretilmiştir." },
              { src: "assets/images/s03_05_gezintide_kadinlar.jpg", caption: "Osman Hamdi Bey — Gezintide Kadınlar (1887)", credit: "Osman Hamdi Bey, Gezintide Kadınlar, 1887, YKB Koleksiyonu, İstanbul (Kamu Malı)" }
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
      resetOnRevisit: true,
      audio: "assets/audio/scene_04.wav",
      duration: 7.5,
      captions: [
        { start: 0, end: 2.2, text: "Ön Değerlendirme." },
        { start: 2.2, end: 7.5, text: "Ekrandaki soruları inceleyerek doğru seçenekleri işaretleyiniz." }
      ],
      data: {
        questions: [
          {
            id: "q1",
            image: {
              src: "assets/images/pd_04_renoir_moulin.jpg",
              caption: "Pierre-Auguste Renoir, Moulin de la Galette’te Dans, 1876",
              credit: "Pierre-Auguste Renoir, Moulin de la Galette’te Dans, 1876, Musée d’Orsay, Fransa (Wikimedia Commons — Kamu Malı)"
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
              src: "assets/images/pd_04_millet_basak.jpg",
              caption: "Jean-François Millet, Başak Toplayanlar, y. 1855–1856",
              credit: "Jean-François Millet, Başak Toplayanlar, y. 1855–1856, Metropolitan Sanat Müzesi, ABD (Met Open Access — CC0)"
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
        { start: 0, end: 2.0, text: "Bağlantı Kurma." },
        { start: 2.0, end: 20.5, text: "Günlük yaşamda park, okul bahçesi, pazar yeri, konser veya toplu taşıma gibi kalabalık ortamlarda birçok figür aynı anda yer alır. Bu ortamlarda figürlerin duruşları, hareketleri, yönleri ve birbirleriyle kurdukları ilişkiler doğal bir görsel düzen oluşturur." },
        { start: 20.5, end: 33.5, text: "Sanatçılar, bu sahneleri doğrudan gözlemleyebilir ya da fotoğraflar aracılığıyla inceleyebilir. Edindikleri gözlemlerden ve görsel hafızalarından yararlanarak kompozisyon fikirleri geliştirebilir." },
        { start: 33.5, end: 42.47, text: "Ekranda yer alan görselleri inceleyiniz. Verilen sorular üzerinde düşünerek görüşlerinizi arkadaşlarınızla paylaşınız." }
      ],
      data: {
        observationAt: 20.5,
        observationExitAt: 24.8,
        questionsAt: 33.8,
        dailyScenes: [
          { revealAt: 2.4, src: "assets/images/s11_03_park.jpg", label: "Park", credit: "Bu görsel yapay zekâ araçlarından yararlanılarak üretilmiştir." },
          { revealAt: 4.0, src: "assets/images/s11_03_okul.jpg", label: "Okul Bahçesi", credit: "Bu görsel yapay zekâ araçlarından yararlanılarak üretilmiştir." },
          { revealAt: 5.2, src: "assets/images/s11_03_pazar.jpg", label: "Pazar Yeri", credit: "Bu görsel yapay zekâ araçlarından yararlanılarak üretilmiştir." },
          { revealAt: 7.0, src: "assets/images/s11_03_durak.jpg", label: "Toplu Taşıma Durağı", credit: "Bu görsel yapay zekâ araçlarından yararlanılarak üretilmiştir." }
        ],
        dailyDetailCues: [
          { start: 14.6, end: 15.75, src: "assets/images/s05_det_durus.jpg", label: "Duruşlar", leftPct: 76 },
          { start: 15.75, end: 16.85, src: "assets/images/s05_det_hareket.jpg", label: "Hareketler", leftPct: 37 },
          { start: 16.85, end: 17.9, src: "assets/images/s05_det_yon.jpg", label: "Yönler", leftPct: 18 },
          { start: 17.9, end: 20.0, src: "assets/images/s05_det_iliski.jpg", label: "Figür İlişkileri", leftPct: 62 }
        ],
        observationArt: {
          src: "assets/images/pd_05_jacque_ufakliklar.jpg",
          label: "Charles Émile Jacque — Ufaklıklar! (1864)",
          credit: "Charles Émile Jacque, Ufaklıklar!, 1864, Metropolitan Sanat Müzesi, ABD (Met Open Access — CC0)",
          desc: "Sanatçılar bu sahneleri doğrudan gözlemleyebilir ya da fotoğraflar aracılığıyla inceleyebilir. Edindikleri gözlemlerden ve görsel hafızalarından yararlanarak kompozisyon fikirleri geliştirebilir."
        },
        obsRowImages: [
          { revealAt: 25.4, src: "assets/images/s05_eksik_1_pazar.jpg", label: "Pazar Yeri", credit: "Bu görsel yapay zekâ araçlarından yararlanılarak üretilmiştir." },
          { revealAt: 26.6, src: "assets/images/s05_eksik_2_konser.jpg", label: "Konser", credit: "Bu görsel yapay zekâ araçlarından yararlanılarak üretilmiştir." },
          { revealAt: 27.8, src: "assets/images/s05_eksik_3_durak.jpg", label: "Toplu Taşıma Durağı", credit: "Bu görsel yapay zekâ araçlarından yararlanılarak üretilmiştir." },
          { revealAt: 29.0, src: "assets/images/s05_eksik_4_kafe.jpg", label: "Kafe ve Havalimanı Sırası", credit: "Bu görsel yapay zekâ araçlarından yararlanılarak üretilmiştir." }
        ],
        reviewImages: [
          { src: "assets/images/s05_eksik_5_zeybek.jpg", label: "Halk Oyunları — Ön, Orta ve Arka Plan", credit: "Halk oyunları sahnesi — Derinlik ve figür gruplaması incelemesi" },
          { src: "assets/images/s05_eksik_6_karpuz.jpg", label: "Renk Kontrastı ve Figür Vurgusu", credit: "Kaynak: Türkiye Kültür Portalı" }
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
      duration: 51.4,
      captions: [
        { start: 0, end: 5.0, text: "Öğrenme Akışı 1. Çok Figürlü Kompozisyon." },
        { start: 5.0, end: 16.5, text: "Çok figürlü kompozisyon; birden fazla figürün belirli bir konu, olay ya da düşünceyi anlatmak amacıyla aynı yüzey üzerinde anlamlı ve düzenli biçimde bir araya getirilmesidir." },
        { start: 16.5, end: 27.5, text: "Bu tür kompozisyonlarda figürlerin yalnızca doğru çizilmesi yeterli değildir. Figürlerin birbirleriyle ve bulundukları mekânla kurdukları ilişki de anlatımı güçlendirir." },
        { start: 27.5, end: 43.5, text: "Figürlerin duruşları, hareketleri, yönleri ve yüzey üzerindeki yerleşimleri bir bütün olarak değerlendirildiğinde görsel bütünlük sağlanır. Başarılı bir kompozisyon, izleyicinin dikkatini anlatılmak istenen düşünceye yönlendirir." },
        { start: 43.5, end: 51.4, text: "Bu bütünlüğü ve anlatım etkisini oluşturmak için çeşitli görsel anlatım yöntemlerinden ve çizim araçlarından yararlanılır." }
      ],
      data: {
        artworks: [
          {
            startTime: 0,
            src: "assets/images/pd_06_bruegel_koy_dugunu.jpg",
            title: "Köy Düğünü (yak. 1567)",
            artist: "Pieter Bruegel the Elder",
            credit: "Pieter Bruegel the Elder, Köy Düğünü, yak. 1567, Kunsthistorisches Museum, Avusturya (Wikimedia Commons — Kamu Malı)",
            timedHighlights: [
              {
                start: 5.0,
                end: 10.6,
                dim: true,
                shapes: [
                  { kind: "ellipse", cx: 54, cy: 61, rx: 13, ry: 27 },
                  { kind: "ellipse", cx: 81, cy: 56, rx: 12, ry: 25 },
                  { kind: "ellipse", cx: 64, cy: 36, rx: 7, ry: 10 }
                ]
              },
              {
                start: 10.6,
                end: 16.5,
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
            startTime: 16.5,
            src: "assets/images/pd_06_homer_kirbac.jpg",
            title: "Kırbaç Şaklatma (1872)",
            artist: "Winslow Homer",
            credit: "Winslow Homer, Kırbaç Şaklatma, 1872, Metropolitan Sanat Müzesi, ABD (Wikimedia Commons — Kamu Malı)",
            timedHighlights: [
              {
                start: 16.8,
                end: 22.5,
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
            startTime: 22.5,
            src: "assets/images/pd_06_boilly_atolye.jpg",
            title: "Atölyede Üç Genç Sanatçı (1820)",
            artist: "Louis-Léopold Boilly",
            credit: "Louis-Léopold Boilly, Atölyede Üç Genç Sanatçı, 1820, J. Paul Getty Müzesi, ABD (Kamu Malı)",
            timedHighlights: [
              {
                start: 22.8,
                end: 28.0,
                dim: true,
                shapes: [
                  { kind: "ellipse", cx: 23, cy: 71, rx: 15, ry: 25 },
                  { kind: "ellipse", cx: 38, cy: 38, rx: 10, ry: 18 },
                  { kind: "ellipse", cx: 52, cy: 56, rx: 13, ry: 34 },
                  { kind: "arrow", x1: 28, y1: 56, x2: 72, y2: 48 },
                  { kind: "arrow", x1: 56, y1: 30, x2: 74, y2: 43 }
                ]
              }
            ]
          },
          {
            startTime: 28.0,
            src: "assets/images/pd_06_boilly_turk_bahcesi.jpg",
            title: "Türk Bahçesine Giriş (1812)",
            artist: "Louis-Léopold Boilly",
            credit: "Louis-Léopold Boilly, Türk Bahçesine Giriş, 1812, J. Paul Getty Müzesi, ABD (Kamu Malı)",
            timedHighlights: [
              {
                start: 28.4,
                end: 36.5,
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
            startTime: 36.5,
            src: "assets/images/pd_06_kauffmann_aeneis.jpg",
            title: "Augustus ve Octavia’ya Aeneis Destanı’nı Okurken (1788)",
            artist: "Angelica Kauffmann",
            credit: "Angelica Kauffmann, Augustus ve Octavia’ya Aeneis Destanı’nı Okurken, 1788, Devlet Ermitaj Müzesi (Wikimedia Commons — Kamu Malı)",
            timedHighlights: [
              {
                start: 36.8,
                end: 44.0,
                dim: true,
                shapes: [
                  { kind: "ellipse", cx: 22, cy: 54, rx: 13, ry: 30 },
                  { kind: "ellipse", cx: 49, cy: 60, rx: 18, ry: 29 },
                  { kind: "ellipse", cx: 79, cy: 58, rx: 11, ry: 31 }
                ]
              },
              {
                start: 44.0,
                end: 51.4,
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
        { start: 0, end: 3.5, text: "Görsel Anlatım Yöntemleri ve Araçları." },
        { start: 3.5, end: 10.2, text: "Çok figürlü kompozisyonlarda anlatım biçimine göre çizgisel ve tonal yöntemlerden yararlanılabilir." },
        { start: 10.2, end: 14.8, text: "Bu yöntemleri uygulamak için farklı çizim araçları kullanılabilir." },
        { start: 14.8, end: 23.5, text: "Çizgisel anlatımda biçimler çizgilerle oluşturulur. Figürlerin dış hatları yani konturları ve iç yapıları çizgiyle belirtilir." },
        { start: 23.5, end: 36.2, text: "İnce ve yumuşak çizgiler ışık ve uzaklık; kalın ve koyu çizgiler gölge ve yakınlık etkisi verir. Giderek sıklaşan ya da seyrekleşen çizgiler yani taramalar yüzeye hacim kazandırır." },
        { start: 36.2, end: 53.5, text: "Tonal anlatımdaysa biçimler, çizgiden çok açık-koyu ton değerleriyle oluşturulur. Işığın geldiği yön belirlenir. Işık alan yüzeyler açık, gölgede kalan yüzeyler koyu tonlarla gösterilir ve tonlar arasında yumuşak geçişler yapılarak figürlere hacim kazandırılır." },
        { start: 53.5, end: 60.0, text: "Her iki anlatımda da dereceli kurşun kalemler, füzen ve sangin kullanılabilir." },
        { start: 60.0, end: 67.8, text: "2B, 3B, 4B gibi dereceli kurşun kalemlerde B değeri arttıkça daha koyu tonlar elde edilir." },
        { start: 67.8, end: 73.8, text: "Füzen, açık-koyu ara tonlarla ışıklı ve gölgeli alanların hızlıca belirtilmesine yardımcı olur." },
        { start: 73.8, end: 85.6, text: "Sanginse kurşun kalem gibi kullanılan kiremit renginde bir çizim aracıdır. Hangi anlatımın ve aracın seçileceği, anlatılmak istenen etkiye ve çalışmanın amacına göre değişir." }
      ],
      data: {
        stages: [
          {
            id: "s07_giris",
            startTime: 0,
            mode: "swap-groups",
            swapAt: 10.0,
            firstImages: [
              { src: "assets/images/pd_07_degas_cassatt_on.jpg", badge: "Çizgisel Anlatım", pulseStart: 7.0, pulseEnd: 8.4, caption: "Edgar Degas — Mary Cassatt İçin Etüt (yak. 1879)", credit: "Edgar Degas, Louvre'daki Mary Cassatt İçin Etüt – Ön Yüz, yak. 1879, Ulusal Sanat Galerisi, ABD (Kamu Malı)" },
              { src: "assets/images/pd_07_rembrandt_yoksullar.jpg", badge: "Tonal Anlatım", pulseStart: 8.4, pulseEnd: 9.9, caption: "Rembrandt — Kapıda Sadaka Alan Yoksullar (1648)", credit: "Rembrandt van Rijn, Kapıda Sadaka Alan Yoksullar, 1648, National Gallery of Art, ABD (NGA Open Access — CC0)" }
            ],
            secondImages: [
              { src: "assets/images/s07_araclar.jpg", caption: "Dereceli Kurşun Kalemler, Füzen ve Sangin", credit: "Bu görsel yapay zekâ araçlarından yararlanılarak üretilmiştir." }
            ]
          },
          {
            id: "s07_cizgisel_1",
            startTime: 14.8,
            subtitle: "Çizgisel Anlatım",
            images: [
              { src: "assets/images/pd_07_michelangelo_uc_figur.jpg", badge: "Kontur ve İç Yapı", caption: "Michelangelo Buonarroti — Elleri Birleştirilmiş Üç Dökümlü Figür (1496–1503)", credit: "Michelangelo Buonarroti, Elleri Birleştirilmiş Üç Dökümlü Figür (A 022 recto), 1496–1503, Teylers Müzesi, Haarlem, Hollanda (Wikimedia Commons — Kamu Malı)" },
              { src: "assets/images/pd_07_degas_cassatt_on.jpg", badge: "Çizgiyle Biçimlendirme", caption: "Edgar Degas — Louvre’daki Mary Cassatt İçin Etüt – Ön Yüz (yak. 1879)", credit: "Edgar Degas, Louvre'daki Mary Cassatt İçin Etüt – Ön Yüz, yak. 1879, Ulusal Sanat Galerisi, ABD (Kamu Malı)" }
            ]
          },
          {
            id: "s07_cizgisel_2",
            startTime: 23.5,
            subtitle: "Çizgisel Anlatım",
            images: [
              { src: "assets/images/pd_07_degas_cassatt_arka.jpg", badge: "İnce ve Kalın Çizgi Değerleri", caption: "Edgar Degas — Mary Cassatt İçin Etüt – Arka Yüz (yak. 1879)", credit: "Edgar Degas, Louvre'daki Mary Cassatt İçin Etüt – Arka Yüz, yak. 1879, Ulusal Sanat Galerisi, ABD (Kamu Malı)" },
              { src: "assets/images/pd_07_michelangelo_uc_figur.jpg", badge: "Tarama ile Hacim", caption: "Michelangelo Buonarroti — Üç Dökümlü Figür (1496–1503)", credit: "Michelangelo Buonarroti, Elleri Birleştirilmiş Üç Dökümlü Figür (A 022 recto), 1496–1503, Teylers Müzesi, Haarlem, Hollanda (Wikimedia Commons — Kamu Malı)" }
            ]
          },
          {
            id: "s07_tonal",
            startTime: 36.2,
            subtitle: "Tonal Anlatım",
            images: [
              { src: "assets/images/pd_07_rembrandt_yoksullar.jpg", badge: "Açık–Koyu Ton Değerleri", caption: "Rembrandt van Rijn — Kapıda Sadaka Alan Yoksullar (1648)", credit: "Rembrandt van Rijn, Kapıda Sadaka Alan Yoksullar, 1648, National Gallery of Art, ABD (NGA Open Access — CC0)" },
              { src: "assets/images/s11_04_yontem_yanyana.jpg", badge: "Çizgisel ve Tonal Karşılaştırması", caption: "Çizgisel ve Tonal Anlatım Farkı", credit: "Bu görsel yapay zekâ araçlarından yararlanılarak üretilmiştir." }
            ]
          },
          {
            id: "s07_araclar_genel",
            startTime: 53.5,
            images: [
              {
                src: "assets/images/s07_araclar.jpg",
                caption: "Dereceli Kurşun Kalemler, Füzen ve Sangin",
                credit: "Bu görsel yapay zekâ araçlarından yararlanılarak üretilmiştir.",
                timedHighlights: [
                  {
                    start: 55.8,
                    end: 57.5,
                    dim: true,
                    label: "Dereceli Kurşun Kalemler",
                    labelPos: { x: 32, y: 12 },
                    shapes: [{ kind: "rect", x: 2, y: 2, w: 62, h: 94, rx: 5 }]
                  },
                  {
                    start: 57.5,
                    end: 58.45,
                    dim: true,
                    label: "Füzen",
                    labelPos: { x: 67, y: 12 },
                    shapes: [{ kind: "rect", x: 40, y: 8, w: 50, h: 78, rx: 5 }]
                  },
                  {
                    start: 58.45,
                    end: 60.0,
                    dim: true,
                    label: "Sangin",
                    labelPos: { x: 81, y: 31 },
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
              { src: "assets/images/s07_arac_kursun.jpg", caption: "Dereceli Kurşun Kalemler (2B – 6B)", credit: "Bu görsel yapay zekâ araçlarından yararlanılarak üretilmiştir." },
              { src: "assets/images/pd_07_vangogh_yipranmis.jpg", badge: "Karakalem Örneği", caption: "Vincent van Gogh — Yıpranmış (1882)", credit: "Vincent van Gogh, Yıpranmış, 1882, Van Gogh Müzesi, Hollanda (Wikimedia Commons — Kamu Malı)" }
            ]
          },
          {
            id: "s07_fuzen",
            startTime: 67.8,
            images: [
              { src: "assets/images/s07_arac_fuzen.jpg", caption: "Füzen (Kömür Kalem)", credit: "Bu görsel yapay zekâ araçlarından yararlanılarak üretilmiştir." },
              { src: "assets/images/pd_07_millet_odun.jpg", badge: "Füzen Örneği", caption: "Jean-François Millet — Odun Taşıyan Kadınlar (y. 1858)", credit: "Jean-François Millet, Odun Taşıyan Kadınlar, y. 1858, Metropolitan Sanat Müzesi, ABD (Met Open Access — CC0)" }
            ]
          },
          {
            id: "s07_sangin",
            startTime: 73.8,
            images: [
              { src: "assets/images/s07_arac_sangin.jpg", caption: "Sangin (Kiremit Rengi)", credit: "Bu görsel yapay zekâ araçlarından yararlanılarak üretilmiştir." },
              { src: "assets/images/pd_07_sandby_sangin.jpg", badge: "Sangin Örneği", caption: "Paul Sandby — Biri Kırbaç Tutan İki Adam (y. 1754)", credit: "Paul Sandby, Biri Kırbaç Tutan İki Adam, y. 1754, Yale Britanya Sanatı Merkezi, ABD (Kamu Malı)" }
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
        { start: 0, end: 8.4, text: "Kompozisyon İlkeleri. Çok figürlü kompozisyonlarda görsel düzeni oluşturan temel ilkeleri tanımak için başlıklara tıklayınız." },
        { start: 8.4, end: 22.0, text: "Denge: Çok figürlü bir düzende denge önemli bir yer tutar. Denge, figürlerin ve boşlukların yüzeye dağılımının görsel olarak oturmuş görünmesidir. Simetrik ya da asimetrik biçimde kurulabilir." },
        { start: 22.0, end: 36.2, text: "Odak Noktası: Çoğu kompozisyonda anlatmak istediğiniz ana figür ya da grup, diğerlerine göre daha büyük, daha önde ve daha net çizilerek vurgulanır. İzleyicinin bakışını ilk çeken bu yere odak noktası denir." },
        { start: 36.2, end: 60.0, text: "Hareket: İyi kurulmuş bir kompozisyonda izleyicinin bakışı yüzey üzerinde belirli bir yol izler. Figürlerin duruşu, bakış yönü ve aralarındaki iletişim bu akışı yönlendirerek hareket duygusu kazandırır. Sanatçılar çoğu zaman figürleri üçgen, dairesel ya da çapraz gibi geometrik bir düzen içinde gruplayarak kompozisyonun kuruluşunu destekler." },
        { start: 60.0, end: 70.0, text: "Ritim: Figürlerin ve aralarındaki boşlukların belirli bir düzen ve tekrarla yerleşmesi kompozisyona ritim duygusu kazandırır." },
        { start: 70.0, end: 84.9, text: "Birlik: Tüm parçaların tek bir bütün olarak algılanmasıdır. Işık, gölge, oran ve yerleştirmenin birbiriyle uyumlu olması ayrı figürlerin birlik içinde görünmesine yardımcı olur." }
      ],
      data: {
        layout: "left-sidebar",
        tabs: [
          {
            id: "denge",
            title: "Denge",
            startTime: 8.4,
            artworks: [
              { src: "assets/images/pd_08_raffaello_atina_okulu.jpg", badge: "Simetrik Denge", caption: "Raffaello Sanzio — Atina Okulu (1509–1511)", credit: "Raffaello Sanzio, Atina Okulu, 1509–1511, Vatikan Müzeleri (Wikimedia Commons — Kamu Malı)" },
              { src: "assets/images/pd_08_bruegel_avcilar_karda.jpg", badge: "Asimetrik Denge", caption: "Pieter Bruegel the Elder — Avcılar Karda (1565)", credit: "Pieter Bruegel the Elder, Avcılar Karda, 1565, Kunsthistorisches Museum, Avusturya (Wikimedia Commons — Kamu Malı)" }
            ]
          },
          {
            id: "odak",
            title: "Odak (Vurgu) Noktası",
            startTime: 22.0,
            artworks: [
              { src: "assets/images/pd_08_rembrandt_gece_devriyesi.jpg", badge: "Işık ve Ön Plan Vurgusu", caption: "Rembrandt van Rijn — Gece Devriyesi (1642)", credit: "Rembrandt van Rijn, Gece Devriyesi, 1642, Rijksmuseum, Hollanda (Wikimedia Commons — Kamu Malı)" },
              { src: "assets/images/pd_08_sandby_james_gandon.jpg", badge: "Grup Odaklanması", caption: "Paul Sandby — James Gandon ve Ailesi (1780)", credit: "Paul Sandby, James Gandon ve Ailesi, 1780, Yale Britanya Sanatı Merkezi, ABD (Kamu Malı)" }
            ]
          },
          {
            id: "hareket",
            title: "Hareket",
            startTime: 36.2,
            artworks: [
              {
                src: "assets/images/pd_08_cristall_piramidal.jpg",
                badge: "Üçgen (Piramidal)",
                caption: "Joshua Cristall — Kapı Önünde Aile",
                credit: "Joshua Cristall, Kapı Önünde Aile, Yale Britanya Sanatı Merkezi (Wikimedia Commons — Kamu Malı)",
                overlay: { type: "triangle", points: "59,35 31,92 78,92" }
              },
              {
                src: "assets/images/pd_08_thoma_dairesel.jpg",
                badge: "Dairesel Düzen",
                caption: "Hans Thoma — Halka Olup Dans Eden Çocuklar (1872)",
                credit: "Hans Thoma, Halka Olup Dans Eden Çocuklar, 1872, Karlsruhe Devlet Sanat Galerisi (Wikimedia Commons — Kamu Malı)",
                overlay: { type: "circle", cx: 51, cy: 50, rx: 38, ry: 31 }
              },
              {
                src: "assets/images/pd_08_remington_diyagonal.jpg",
                badge: "Çapraz (Diyagonal)",
                caption: "Frederic Remington — Yale–Princeton Maçı (1890)",
                credit: "Frederic Remington, Touchdown: Yale - Princeton Maçı, 1890, Yale Üniversitesi Sanat Galerisi (Kamu Malı)",
                overlay: { type: "diagonal", x1: 91, y1: 35, x2: 20, y2: 88 }
              },
              {
                src: "assets/images/pd_08_greuze_kizgin_kadin.jpg",
                badge: "Bakış ve Jest Akışı",
                caption: "Jean-Baptiste Greuze — Kızgın Kadın (1785)",
                credit: "Jean-Baptiste Greuze, Kızgın Kadın, 1785, Metropolitan Sanat Müzesi, ABD (Met Open Access — CC0)",
                overlay: {
                  type: "gaze-arrows",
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
            id: "ritim",
            title: "Ritim",
            startTime: 60.0,
            artworks: [
              {
                src: "assets/images/pd_08_degas_bale_ritim.jpg",
                badge: "Tekrarlayan Duruşlar",
                caption: "Edgar Degas — Sahnede Bale Provası (y. 1874)",
                credit: "Edgar Degas, Sahnede Bale Provası, y. 1874, Metropolitan Sanat Müzesi, ABD (Met Open Access — CC0)",
                overlay: {
                  type: "rhythm",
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
                src: "assets/images/pd_08_daumier_vagon.jpg",
                badge: "Figür Dizilimi",
                caption: "Honoré Daumier — Üçüncü Mevki Vagon (1864)",
                credit: "Honoré Daumier, Üçüncü Mevki Vagon, 1864, Walters Sanat Müzesi, ABD (Wikimedia Commons — Kamu Malı)",
                overlay: {
                  type: "rhythm",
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
            startTime: 70.0,
            artworks: [
              { src: "assets/images/pd_08_bazille_aile_bulusmasi.jpg", badge: "Işık, Oran ve Mekân Uyumu", caption: "Frédéric Bazille — Aile Buluşması (1867)", credit: "Frédéric Bazille, Aile Buluşması, 1867, Musée d’Orsay, Fransa (Wikimedia Commons — Kamu Malı)" }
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
      duration: 73.53,
      captions: [
        { start: 0, end: 13.0, text: "Kompozisyonda Derinlik ve Mekân Kurgusu. Çok figürlü kompozisyonlarda figürlerin yerleşimini ve mekânda derinlik oluşturma yöntemlerini tanımak için başlıklara tıklayınız." },
        { start: 13.0, end: 31.2, text: "Örtüşme: Figürleri tek tek değil, küçük gruplar hâlinde düşünmek kalabalık bir sahneyi düzenlemeyi kolaylaştırır. Figürlerin bir kısmını kısmen üst üste yerleştirmek yani örtüşme kullanmak, hangi figürün önde hangisinin arkada olduğunu anlatır." },
        { start: 31.2, end: 55.6, text: "Derinlik: Derinliği oluştururken izleyiciye yakın figürler daha büyük, uzaktakilerse genellikle daha küçük gösterilir. Mekân çizgilerinin kaçış noktasına yönelmesi çizgisel perspektifle; uzaktaki biçimlerin tonlarının açılması, ayrıntılarının ve kontrastlarının azalmasıysa hava perspektifiyle ilişkilidir. Bu yöntemler derinlik duygusunu güçlendirir." },
        { start: 55.6, end: 73.53, text: "Ön-Orta-Arka Plan: Mekânı ön, orta ve arka plan olarak üç katmanda düşünmek derinliğin sağlanmasını kolaylaştırır. Ön planda konunun ana figür ve nesneleri, orta ve arka plandaysa ana fikri destekleyen figür ve nesneler yer alır." }
      ],
      data: {
        layout: "left-sidebar",
        tabs: [
          {
            id: "ortusme",
            title: "Örtüşme",
            startTime: 13.0,
            artworks: [
              {
                src: "assets/images/pd_09_seurat_grande_jatte.jpg",
                badge: "Figür Grupları ve Örtüşme",
                caption: "Georges Seurat — La Grande Jatte Adasında Bir Pazar Öğleden Sonrası (1884–1886)",
                credit: "Georges Seurat, La Grande Jatte Adasında Bir Pazar Öğleden Sonrası, 1884–1886, Art Institute of Chicago (Wikimedia Commons — Kamu Malı)",
                overlay: {
                  type: "overlap",
                  groups: [
                    { cx: 77, cy: 48, rx: 10, ry: 26, layer: "back" },
                    { cx: 84, cy: 56, rx: 12, ry: 34, layer: "front" },
                    { cx: 22, cy: 66, rx: 11, ry: 15, layer: "back" },
                    { cx: 19, cy: 80, rx: 16, ry: 12, layer: "front" }
                  ]
                }
              },
              {
                src: "assets/images/pd_09_degas_ortusme.jpg",
                badge: "Üst Üste Yerleşim",
                caption: "Edgar Degas — Sahnede Bale Provası (y. 1874)",
                credit: "Edgar Degas, Sahnede Bale Provası, y. 1874, Musée d’Orsay, Fransa (Wikimedia Commons — Kamu Malı)",
                overlay: {
                  type: "overlap",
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
            startTime: 31.2,
            artworks: [
              {
                src: "assets/images/pd_09_caillebotte_paris.jpg",
                badge: "Çizgisel Perspektif",
                caption: "Gustave Caillebotte — Paris Sokağı; Yağmurlu Gün (1877)",
                credit: "Gustave Caillebotte, Paris Sokağı; Yağmurlu Gün, 1877, Art Institute of Chicago (Wikimedia Commons — Kamu Malı)",
                overlay: {
                  type: "perspective",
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
                src: "assets/images/pd_09_lewis_ayasofya.jpg",
                badge: "Hava Perspektifi",
                caption: "John Frederick Lewis — Saray Kapısından Ayasofya ve Sultan Ahmet Camileri (1838)",
                credit: "John Frederick Lewis, Saray Kapısından Ayasofya ve Sultan Ahmet Camileri, 1838, Kraliyet Sanat Akademisi (Wikimedia Commons — Kamu Malı)",
                overlay: {
                  type: "atmosphere",
                  from: { x: 56, y: 76, label: "Koyu ve Net (Yakın)" },
                  to: { x: 36, y: 55, label: "Açık ve Silik (Uzak)" }
                }
              }
            ]
          },
          {
            id: "planlar",
            title: "Ön-Orta-Arka Plan",
            startTime: 55.6,
            artworks: [
              {
                src: "assets/images/pd_09_namik_ismail_harman.jpg",
                badge: "Üç Planlı Yerleşim",
                caption: "Namık İsmail — Harman (1923)",
                credit: "Namık İsmail, Harman, 1923, İstanbul Resim ve Heykel Müzesi (Wikimedia Commons — Kamu Malı)",
                overlay: {
                  type: "planes",
                  bands: [
                    { y: 58, h: 40, label: "Ön Plan" },
                    { y: 30, h: 28, label: "Orta Plan" },
                    { y: 12, h: 18, label: "Arka Plan" }
                  ]
                }
              },
              {
                src: "assets/images/pd_09_breton_basakcilar.jpg",
                badge: "Ön-Orta-Arka Katmanları",
                caption: "Jules Breton — Başakçıların Çağrılması (1859)",
                credit: "Jules Breton, Başakçıların Çağrılması, 1859, Musée d’Orsay, Fransa (Wikimedia Commons — Kamu Malı)",
                overlay: {
                  type: "planes",
                  bands: [
                    { y: 56, h: 42, label: "Ön Plan" },
                    { y: 36, h: 20, label: "Orta Plan" },
                    { y: 20, h: 16, label: "Arka Plan" }
                  ]
                }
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
      bannerTitle: "Sıra Sizde 1: Kompozisyon Oluşturma",
      group: "ak1",
      type: "park-composition-dnd",
      requiresCompletion: true,
      resetOnRevisit: true,
      audio: "assets/audio/scene_10.wav",
      duration: 23.45,
      captions: [
        { start: 0, end: 4.0, text: "Sıra Sizde 1. Kompozisyon Oluşturma." },
        { start: 4.0, end: 15.0, text: "Ekranda yer alan mekân elemanlarını ve insan figürlerini; derinlik, oran-orantı ve plan hiyerarşisini göz önünde bulundurarak doğru alanlara sürükleyip bırakınız." },
        { start: 15.0, end: 23.45, text: "Önce çevre elemanlarıyla mekânı kurgulayabilir ardından figürleri yerleştirerek yaşayan bir kompozisyon oluşturabilirsiniz." }
      ],
      data: {
        emptyBg: "assets/images/s10_bg_empty.jpg",
        completeBg: "assets/images/s10_bg_complete.jpg",
        credit: "Bu görsel yapay zekâ araçlarından yararlanılarak üretilmiştir.",
        instruction: "Mekân elemanlarını ve insan figürlerini ön, orta ve arka plan hiyerarşisine uygun hedef alanlara sürükleyip bırakınız.",
        pieces: [
          {
            id: "gazebo",
            label: "Kamelya",
            category: "Mekân • Arka/Orta Plan",
            src: "assets/images/s10_item_gazebo.png",
            target: { left: 13, top: 18, width: 25, height: 32, zIndex: 2 },
            hint: "Kamelya, sol orta-arka planda ağaçların önünde yer almalıdır."
          },
          {
            id: "bench",
            label: "Park Bankı",
            category: "Mekân • Ön Plan",
            src: "assets/images/s10_item_bench.png",
            target: { left: 2, top: 61, width: 37, height: 31, zIndex: 5 },
            hint: "Park bankı sol ön planda çiçek tarhının hemen önünde konumlanmalıdır."
          },
          {
            id: "lamp",
            label: "Sokak Lambası",
            category: "Mekân • Sağ Ön Plan",
            src: "assets/images/s10_item_lamp.png",
            target: { left: 84, top: 2, width: 15, height: 71, zIndex: 6 },
            hint: "Sokak lambası sağ ön planda durağın yanında dikey vurgu oluşturmalıdır."
          },
          {
            id: "girls_sit",
            label: "Oturan Gençler",
            category: "Figür • Ön Plan (Bank)",
            src: "assets/images/s10_fig_girls_sit.png",
            requires: "bench",
            target: { left: 9, top: 47, width: 22, height: 42, zIndex: 7 },
            hint: "Önce park bankını yerleştirin, ardından oturan gençleri sol ön plandaki bankın üzerine bırakın."
          },
          {
            id: "boy_walk",
            label: "Yürüyen Genç",
            category: "Figür • Orta Plan",
            src: "assets/images/s10_fig_boy_walk.png",
            target: { left: 42, top: 32, width: 12, height: 48, zIndex: 4 },
            hint: "Yürüyen genç figür, meydanın orta planında odak grubunun parçası olmalıdır."
          },
          {
            id: "elderly",
            label: "Bastonlu Adam",
            category: "Figür • Orta Plan",
            src: "assets/images/s10_fig_elderly.png",
            target: { left: 65, top: 36, width: 11, height: 39, zIndex: 4 },
            hint: "Bastonlu figür sağ orta planda yürüyüş aksı üzerinde yer almalıdır."
          },
          {
            id: "father_child",
            label: "Baba ve Çocuk",
            category: "Figür • Sağ Orta-Ön Plan",
            src: "assets/images/s10_fig_father_child.png",
            target: { left: 77, top: 36, width: 16, height: 43, zIndex: 5 },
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
        { start: 0, end: 8.8, text: "Eskizden Taslağa Çok Figürlü Kompozisyon. Şimdi, çok figürlü kompozisyonun aşamalarını adım adım inceleyiniz." },
        { start: 8.8, end: 14.2, text: "Çalışmanın konusu sosyal yaşam alanlarından biri olan pazar yeri seçilmiştir." },
        { start: 14.2, end: 19.0, text: "Bu çalışmada karakalem tekniğinde tonal yöntem kullanılacaktır." },
        { start: 19.0, end: 27.2, text: "Gerekli malzemeler resim kâğıdı, 2B-4B gibi yumuşak dereceli kurşun kalemler ya da füzen ve silgidir." },
        { start: 27.2, end: 37.5, text: "Öncelikle pazar yerini gözlemleyerek veya fotoğraflardan yararlanarak figürlerin duruşlarını, hareketlerini ve birbirleriyle olan etkileşimlerini inceleyiniz." },
        { start: 37.5, end: 52.8, text: "İncelemelerinizden ve görsel hafızanızdan yararlanarak farklı kompozisyon fikirleri geliştiriniz. Figürlerin büyüklüklerini, yönlerini ve yerleşimlerini küçük eskizlerle deneyiniz. Konuyu en iyi anlatan düzenlemeyi seçiniz." },
        { start: 52.8, end: 67.5, text: "Seçtiğiniz eskizi resim kâğıdına hafif çizgilerle aktararak taslağınızı oluşturunuz. Öncelikle mekânın genel yapısını, ardından figürlerin yerini, oranlarını ve ön-orta-arka plan ilişkisini belirleyiniz." },
        { start: 67.5, end: 72.8, text: "Figürleri küçük gruplar hâlinde düzenleyerek gerektiğinde örtüştürünüz." },
        { start: 72.8, end: 80.8, text: "Mekânın yapısına uygun biçimde perspektiften yararlanarak derinlik oluşturunuz. Uzaklaştıkça figürlerin boyutlarını küçültünüz." },
        { start: 80.8, end: 90.0, text: "Figürlerin ve mekândaki nesnelerin temel biçimlerini belirginleştiriniz. Kontur çizgilerini netleştirerek detaylandırmaya geçiniz." },
        { start: 90.0, end: 99.0, text: "Taslağınızı sanatsal çalışmaya dönüştürmek için önce ışığın yönünü belirleyip tüm figürlerde ışık-gölgeyi bu yöne göre düzenleyiniz." },
        { start: 99.0, end: 109.2, text: "Ana figür ya da grubu daha net çizerek odak noktasını güçlendiriniz. Diğer figürlerin duruş ve bakışlarını bu odağı destekleyecek biçimde düzenleyiniz." },
        { start: 109.2, end: 125.5, text: "Ardından tonal yöntemle hacimlendirmeye geçiniz. Ön plandaki figür ve nesnelerde ayrıntı ve kontrastı artırabilir, uzaktaki alanlardaysa ayrıntıları ve kontrastı azaltarak derinlik etkisini güçlendirebilirsiniz." },
        { start: 125.5, end: 148.62, text: "Son olarak çalışmanıza uzaktan bakıp denge, vurgu, ritim, oran-orantı ve bütünlük açısından değerlendiriniz. Gerekli düzenlemeleri yaparak çizgi ve ton değerlerini son hâline getiriniz. Böylece figür, nesne ve mekân ilişkilerini bir bütün hâlinde yansıtan çok figürlü kompozisyonu tamamlamış olursunuz." }
      ],
      data: {
        steps: [
          {
            id: "st_intro",
            startTime: 0,
            stageLabel: "Uygulama Süreci",
            title: "Çok Figürlü Kompozisyon Aşamaları",
            text: "Şimdi, bir sosyal yaşam sahnesinin gözlemden tamamlanmış çok figürlü kompozisyona dönüşme aşamalarını adım adım izleyiniz.",
            image: "assets/images/s12_04_asamalar.jpg"
          },
          {
            id: "st_konu",
            startTime: 8.8,
            pickAt: 11.4,
            mode: "choice-grid",
            stageLabel: "Konu Seçimi",
            title: "Konu: Pazar Yeri",
            text: "Çalışmanın konusu, sosyal yaşam alanlarından biri olan “Pazar Yeri” olarak seçilmiştir.",
            choices: [
              { label: "Pazar Yeri", src: "assets/images/s11_03_pazar.jpg", selected: true },
              { label: "Park", src: "assets/images/s11_03_park.jpg", selected: false },
              { label: "Okul Bahçesi", src: "assets/images/s11_03_okul.jpg", selected: false },
              { label: "Toplu Taşıma Durağı", src: "assets/images/s11_03_durak.jpg", selected: false }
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
            image: "assets/images/s11_04_yontem_yanyana.jpg",
            pickedImage: "assets/images/s11_04_yontem_tonal.jpg"
          },
          {
            id: "st_malzeme",
            startTime: 19.0,
            stageLabel: "Malzemeler",
            title: "Gerekli Çizim Malzemeleri",
            image: "assets/images/s11_05_malzemeler.jpg",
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
            stageLabel: "Gözlem",
            title: "Pazar Yeri Gözlemi",
            image: "assets/images/s11_06_pazar_yakin.jpg",
            overlay: { type: "focal-halo", cx: 48, cy: 52, rx: 28, ry: 32 }
          },
          {
            id: "st_gozlem_etut",
            startTime: 31.8,
            stageLabel: "Gözlem ve Etüt",
            title: "Figür Duruş, Hareket ve Etkileşimleri",
            image: "assets/images/s11_06_gozlem.jpg",
            overlay: {
              type: "scan-boxes",
              boxes: [
                { x: 6, y: 10, w: 28, h: 80 },
                { x: 36, y: 10, w: 28, h: 80 },
                { x: 66, y: 10, w: 28, h: 80 }
              ]
            }
          },
          {
            id: "st_eskizler",
            startTime: 37.5,
            stageLabel: "Eskiz Çalışması",
            title: "Küçük Eskizlerle Kompozisyon Seçimi",
            image: "assets/images/s11_07_eskizler.jpg",
            overlay: {
              type: "scan-boxes",
              boxes: [
                { x: 6, y: 8, w: 42, h: 40 },
                { x: 52, y: 8, w: 42, h: 40 },
                { x: 6, y: 52, w: 42, h: 40 },
                { x: 52, y: 52, w: 42, h: 40 }
              ]
            }
          },
          {
            id: "st_taslak",
            startTime: 52.8,
            stageLabel: "Taslak Aktarımı",
            title: "Mekân Yapısı ve Ön–Orta–Arka Plan",
            image: "assets/images/s11_09_ortusme.jpg",
            overlay: {
              type: "planes",
              bands: [
                { y: 58, h: 38, label: "Ön Plan" },
                { y: 34, h: 24, label: "Orta Plan" },
                { y: 16, h: 18, label: "Arka Plan" }
              ]
            }
          },
          {
            id: "st_ortusme",
            startTime: 67.5,
            stageLabel: "Gruplama ve Örtüşme",
            title: "Figür Grupları ve Örtüşme",
            image: "assets/images/s11_09_ortusme_isaretli.jpg",
            overlay: {
              type: "overlap",
              groups: [
                { cx: 28, cy: 56, rx: 16, ry: 28, layer: "front" },
                { cx: 56, cy: 48, rx: 11, ry: 20, layer: "back" },
                { cx: 81, cy: 60, rx: 14, ry: 28, layer: "front" }
              ]
            }
          },
          {
            id: "st_perspektif",
            startTime: 72.8,
            stageLabel: "Perspektif ve Derinlik",
            title: "Kaçış Çizgileri ve Boyut Küçültme",
            image: "assets/images/s11_10_perspektif_isaretli.jpg",
            overlay: {
              type: "perspective",
              vx: 56,
              vy: 42,
              lines: [
                [4, 8, 56, 42],
                [96, 10, 56, 42],
                [8, 96, 56, 42],
                [94, 96, 56, 42]
              ]
            }
          },
          {
            id: "st_kontur",
            startTime: 80.8,
            stageLabel: "Kontur ve Detay",
            title: "Temel Biçimler ve Kontur Netleştirme",
            image: "assets/images/s11_11_kontur.jpg",
            overlay: { type: "sheen" }
          },
          {
            id: "st_isik",
            startTime: 90.0,
            stageLabel: "Işık ve Gölge",
            title: "Işık Yönünün Belirlenmesi",
            image: "assets/images/s11_12_isik_isaretli.jpg",
            overlay: { type: "light-rays" }
          },
          {
            id: "st_odak",
            startTime: 99.0,
            stageLabel: "Odak Noktası",
            title: "Ana Figür Grubunu Vurgulama",
            image: "assets/images/s11_13_odak_isaretli.jpg",
            overlay: { type: "focal-halo", cx: 30, cy: 56, rx: 20, ry: 32 }
          },
          {
            id: "st_tonal",
            startTime: 109.2,
            stageLabel: "Tonal Hacimlendirme",
            title: "Ön Planda Kontrast, Arka Planda Derinlik",
            image: "assets/images/s11_14_tonal.jpg",
            overlay: {
              type: "atmosphere",
              from: { x: 28, y: 66, label: "Yüksek Kontrast (Ön)" },
              to: { x: 58, y: 42, label: "Yumuşak Ton (Uzak)" }
            }
          },
          {
            id: "st_sonhal",
            startTime: 125.5,
            stageLabel: "Bütünlük ve Son Hâl",
            title: "Tamamlanmış Çok Figürlü Kompozisyon",
            image: "assets/images/s11_15_tamamlanmis.jpg",
            overlay: { type: "sheen" }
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
        { start: 0, end: 11.5, text: "Sıra Sizde 2. Çok figürlü kompozisyonun temel aşamalarını öğrendiniz. Şimdi öğrendiklerinizi kullanarak kendi kompozisyonunuzu oluşturma sırası sizde." },
        { start: 11.5, end: 14.5, text: "Kâğıt ve kalemlerinizi hazırlayınız." },
        { start: 14.5, end: 29.8, text: "Sosyal yaşam alanları konulu imgesel bir çalışma için pazar yeri, park, okul bahçesi veya toplu taşıma durağı gibi bir sahne seçiniz. Seçiminizi kendi gözlemlerinizden ve incelediğiniz görsellerden yararlanarak yapınız." },
        { start: 29.8, end: 35.0, text: "Çalışmanızı oluştururken çok figürlü kompozisyon aşamalarından yararlanınız." },
        { start: 35.0, end: 41.0, text: "Çizgisel veya tonal karakalem yöntemlerinden anlatımınıza uygun olanı seçiniz." },
        { start: 41.0, end: 47.8, text: "Taslağınızı görsel tasarım öge ve ilkelerini dikkate alarak geliştiriniz ve çalışmanızı tamamlayınız." },
        { start: 47.8, end: 53.95, text: "Tamamladığınız çalışmaları arkadaşlarınızla paylaşabilir, uygun bir ortamda sergileyebilirsiniz." }
      ],
      data: {
        stages: [
          {
            id: "s12_hazirlik",
            startTime: 0,
            image: "assets/images/s11_05_malzemeler.jpg"
          },
          {
            id: "s12_sahne",
            startTime: 14.5,
            scenes: [
              { label: "Pazar Yeri", src: "assets/images/s11_03_pazar.jpg", highlightAt: 17.6 },
              { label: "Park", src: "assets/images/s11_03_park.jpg", highlightAt: 18.8 },
              { label: "Okul Bahçesi", src: "assets/images/s11_03_okul.jpg", highlightAt: 19.6 },
              { label: "Toplu Taşıma Durağı", src: "assets/images/s11_03_durak.jpg", highlightAt: 20.8 }
            ]
          },
          {
            id: "s12_asamalar",
            startTime: 29.8,
            image: "assets/images/s12_04_asamalar.jpg"
          },
          {
            id: "s12_karsilastir",
            startTime: 35.0,
            leftLabel: "Çizgisel Yöntem",
            rightLabel: "Tonal Yöntem",
            leftImage: "assets/images/s12_05_cizgisel_park.jpg",
            rightImage: "assets/images/s12_05_tonal_park.jpg"
          },
          {
            id: "s12_taslak",
            startTime: 41.0,
            image: "assets/images/s12_06_taslak.jpg"
          },
          {
            id: "s12_sergi",
            startTime: 47.8,
            images: [
              { src: "assets/images/s12_07_sergileme.jpg", caption: "Paylaşım ve Sergileme" }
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
      requiresCompletion: true,
      resetOnRevisit: true,
      audio: "assets/audio/scene_13.wav",
      duration: 6.43,
      captions: [
        { start: 0, end: 6.43, text: "Ekranda yer alan ifadeleri gerçekleştirebilme durumunuza göre ilgili kutucuğu işaretleyiniz." }
      ],
      data: {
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
      type: "completion-dashboard",
      audio: "assets/audio/scene_14.wav",
      duration: 5.9,
      captions: [
        { start: 0, end: 5.9, text: "Etkinliği bitirebilmek için yanında çarpı işareti bulunan sahneleri tamamlayınız." }
      ],
      data: {
        incompleteMsg: "Etkinliği bitirebilmek için yanında çarpı işareti bulunan sahneleri tamamlayınız. Eksik sahneye tıklayarak doğrudan geçiş yapabilirsiniz.",
        completeMsg: "Tüm sahneleri başarıyla tamamladınız! Etkinliği bitirmek için aşağıdaki butona tıklayınız."
      }
    },

    /* ===================== SAHNE 15: TEBRİKLER ===================== */
    {
      id: "s15",
      pageNumber: 15,
      menuTitle: "Tebrikler",
      bannerTitle: "Tebrikler",
      group: null,
      hideBanner: true,
      lockedUntilAllDone: true,
      type: "congrats",
      audio: "assets/audio/scene_15.wav",
      duration: 3.28,
      captions: [
        { start: 0, end: 3.28, text: "Tebrikler! Etkinliği tamamladınız." }
      ],
      data: {
        headline: "Tebrikler!",
        subline: "Etkinliği tamamladınız."
      }
    }
  ]
};
