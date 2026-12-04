/* =====================================================================
   VİZİ — SİTE AYARLARI
   Bu dosyayı düzenleyerek sitenin içeriğini değiştirebilirsiniz.
   index.html'e dokunmanız gerekmez.
   ===================================================================== */

window.VIZI_CONFIG = {

  /* ---------- İLETİŞİM ---------- */
  contact: {
    email: "vizimediaproduction@gmail.com",
    phones: [                           // her satır bir numara; name boşsa sadece numara görünür
      { number: "+90 533 681 76 51", name: "Togay Yalçın Özkaya" },
      { number: "+90 553 379 12 54", name: "Eren Oral" }
    ],
    whatsapp: "905336817651",          // başında + ve boşluk olmadan
    instagram: "",                      // örn: "https://instagram.com/vizi"  (boşsa gizlenir)
    youtube: "",
    vimeo: "",
    linkedin: "",
    city: { tr: "", en: "" }            // örn: { tr: "İstanbul", en: "Istanbul" }
  },

  /* ---------- BİZ KİMİZ ----------
     about : bölümün üstündeki tanıtım metni (boşsa sitedeki hazır metin görünür)
     team  : ekip. photo: dikey fotoğraf yolu, örn "assets/team/togay.jpg" (4:5 önerilir; boşsa baş harfler görünür)
             role: unvan, örn { tr: "Yönetmen", en: "Director" } (boşsa görünmez)
     bts   : çalışırken çekilen fotoğraflar (sahne arkası). Her satır bir fotoğraf:
             { src: "assets/bts/01.jpg", caption: { tr: "Lansman çekimi", en: "Launch shoot" } }
             size: "wide" (yatay, iki sütun) | "tall" (dikey, iki satır) | "" (normal). Boşsa otomatik dizilir.
             Liste boşsa yerinde "Fotoğraf yakında" kutuları görünür. */
  about: { tr: "", en: "" },
  team: [
    { name: "Togay Yalçın Özkaya", role: { tr: "", en: "" }, photo: "" },
    { name: "Eren Oral",           role: { tr: "", en: "" }, photo: "" }
  ],
  bts: [
    // { src: "assets/bts/01.jpg", caption: { tr: "", en: "" } },
  ],

  /* ---------- SHOWREEL ----------
     src    : showreel video dosyası. Örn: "assets/showreel.mp4"
              (15-40 sn, 1080p, sessiz, döngüye uygun kısa kesitler)
     poster : video yüklenene kadar görünen kare. Örn: "assets/showreel-poster.jpg"
     Boş bırakırsanız sitede canlı bir yer tutucu animasyon görünür. */
  showreel: {
    youtube: "https://youtu.be/0VaE77HrRlA",   // YouTube linki (liste dışı olabilir). Doluysa src yerine bu oynar.
    src: "",
    poster: ""
  },

  /* ---------- BÜTÇE SEÇENEKLERİ (teklif sihirbazı) ---------- */
  budgets: {
    tr: ["Henüz bilmiyorum", "15.000 ₺ altı", "15.000 – 50.000 ₺", "50.000 – 150.000 ₺", "150.000 ₺ üzeri"],
    en: ["Not sure yet", "Under 15,000 TRY", "15,000 – 50,000 TRY", "50,000 – 150,000 TRY", "Over 150,000 TRY"]
  },

  /* ---------- ÇALIŞMA ARŞİVİ ----------
     Her proje bir satırdır. Kopyalayıp çoğaltabilir, silebilir, sıralayabilirsiniz.

     category : "tanitim" | "reklam" | "etkinlik" | "sosyal"
     cover    : kapak görseli yolu. Örn: "assets/works/proje1.jpg" (boşsa renkli yer tutucu çıkar)
     video    : fare üzerine gelince oynayan ve açılan pencerede izlenen kısa mp4. Örn: "assets/works/proje1.mp4"
     link     : YouTube / Vimeo / Instagram bağlantısı (açılan pencerede "İzle" butonu olur)
     sample   : true ise köşede "ÖRNEK" etiketi görünür. Gerçek işinizi eklediğinizde false yapın ya da satırı silin.
  */
  projects: [
    {
      title: "Lansman Gecesi Aftermovie",
      client: "Marka Adı",
      category: "etkinlik",
      year: 2026,
      cover: "", video: "", link: "", sample: true,
      desc: {
        tr: "Ürün lansmanının en güçlü anlarını tek bir akışta toplayan 90 saniyelik aftermovie.",
        en: "A 90-second aftermovie gathering the strongest moments of a product launch."
      }
    },
    {
      title: "Restoran Tanıtım Filmi",
      client: "Marka Adı",
      category: "tanitim",
      year: 2026,
      cover: "", video: "", link: "", sample: true,
      desc: {
        tr: "Mekânın atmosferini ve mutfağını anlatan 60 saniyelik tanıtım filmi.",
        en: "A 60-second promo film about the venue's atmosphere and kitchen."
      }
    },
    {
      title: "Yaz Kampanyası Reklam Filmi",
      client: "Marka Adı",
      category: "reklam",
      year: 2025,
      cover: "", video: "", link: "", sample: true,
      desc: {
        tr: "Dijital yayın için 30, 15 ve 6 saniyelik versiyonlarıyla hazırlanan kampanya filmi.",
        en: "A campaign film delivered in 30, 15 and 6 second cuts for digital."
      }
    },
    {
      title: "Aylık İçerik Yönetimi",
      client: "Marka Adı",
      category: "sosyal",
      year: 2026,
      cover: "", video: "", link: "", sample: true,
      desc: {
        tr: "Aylık içerik takvimi, Reels üretimi ve performans raporlaması.",
        en: "Monthly content calendar, Reels production and performance reporting."
      }
    },
    {
      title: "Kurumsal Konferans Çekimi",
      client: "Marka Adı",
      category: "etkinlik",
      year: 2025,
      cover: "", video: "", link: "", sample: true,
      desc: {
        tr: "Çok kameralı çekim, günlük teslim edilen kısa kesitler ve fotoğraf arşivi.",
        en: "Multi-camera coverage, same-day highlight cuts and a photo archive."
      }
    },
    {
      title: "Ürün Tanıtım Videosu",
      client: "Marka Adı",
      category: "tanitim",
      year: 2025,
      cover: "", video: "", link: "", sample: true,
      desc: {
        tr: "Ürünün detaylarını öne çıkaran stüdyo çekimi ve motion grafik.",
        en: "Studio shoot and motion graphics highlighting product details."
      }
    }
  ]
};
