// NAJD VILLAGE (القرية النجدية) — QR menü konsepti (v2). Gerçek zincir, resmi bağlantı yok.
// Ürün adı, açıklama ve fiyat kaynağı: najdvillage.com resmi menüsü: fiyat ve kalori (23.12.2026). Uydurma fiyat yok.
// Telefon, adres, saat ve puan: Google Maps (26.12.2026), Riyad'da en çok yorumu olan şube.
// Logo, renk ve font: brands/najd-village/site/ (markanın kendi sitesinden doğrulandı). Ürün görselleri: Google Flow, referans markanın kendi ürün fotoğrafları.
// Düzen: sq/ = 600 px, sq/t/ = 320 px, hepsi aynı zemin + daire. QR menü: qr.html?b=najd-village (sadece Arapça)
// Ürün: [ad, fiyat, null, görsel, açıklama, kalori]
document.documentElement.dataset.hcase = "normal";
document.head.insertAdjacentHTML("beforeend", '<link rel="stylesheet" href="brands/najd-village/qr-fonts.css"><link rel="icon" href="brands/najd-village/sq/t/jareesh.webp">');
document.querySelector('meta[name="theme-color"]')?.setAttribute("content", "#6d0f0c");
window.BRAND = {
  name: "القرية النجدية",
  langs: ["ar"], defaultLang: "ar", baseLang: "ar",
  currency: { ar: "ر.س", symbol: "sar", decimals: 2 },
  colors: {"bg": "#f8efe1", "fg": "#1d1d1b", "ink": "#1d1d1b", "muted": "#6b625a", "accent": "#6d0f0c", "accent2": "#f5e8d3", "line": "rgba(29,29,27,.1)"},
  fonts: {},
  contact: {"phone": "+966 9200 33511", "address": {"ar": "طريق أبي بكر الصديق، حي الملك سلمان، الرياض 12444"}, "mapsUrl": "https://maps.google.com/?cid=8517498666739664557", "rating": {"score": "4.0", "count": 14110}, "hours": {"ar": [["السبت – الأربعاء", "11:00 ص – 12:00 ص"], ["الخميس", "11:00 ص – 1:30 ص"], ["الجمعة", "12:00 م – 1:30 ص"]]}},
  menu: {
    "c0": [
      ["جريش", 35, null, "jareesh.webp", {"ar": "جريش مطهي بشوربة اللحم والحليب واللبن مزين بكشنة البصل واللومي"}, "120"],
      ["جريش أحمر", 37, null, "jareeshr.webp", {"ar": "جريش أحمر مطهو مع دجاج مفتت مزين بكشنة البصل واللومي"}, "200"],
      ["قرصان", 37, null, "qursan.webp", {"ar": "مزيج من اللحم نعيمي الطازج والخضار مطهي بصلصة طماطم ويضاف الى خبز القرصان"}, "110"],
      ["مطازيز", 37, null, "matazeez.webp", {"ar": "قطع دائرية من عجين البر مطهية بصلصة الطماطم مع قطع لحم نعيمي الطازج وخضار"}, "270"],
      ["مرقوق", 37, null, "marqooq.webp", {"ar": "لحم نعيمي طازج وخضار مطهي بالصلصة مع خبز المرقوق"}, "130"],
      ["تمن القرية", 35, null, "tamn.webp", {"ar": "دجاج ورز مطهي على الطريقة النجدية مزين بالخضار"}, "70"]
    ],
    "c1": [
      ["بادية دجاج", 39, null, "badia.webp", {"ar": "مثلوثة مكوّنة من طبقات الجريش والقرصان والأرز، تُقدَّم مع نصف دجاجة طازجة"}, "160"],
      ["مقلوبة دجاج", 46, null, "maqluba.webp", {"ar": "قطع دجاج طازج، خضار ورز مطهية معاً ويقدم بطريقة قلب القدر"}, "160"],
      ["سليق دجاج", 35, null, "saleeg.webp", {"ar": "رز مطهي بالمرق والحليب يقدم مع نصف دجاجة طازجة"}, "110"],
      ["مضغوط حاشي", 72, null, "madghut.webp", {"ar": "قطع لحم حاشي مع رز مطهي بقدر ضغط"}, "130"],
      ["كبسة لحم نعيمي", 92, null, "lamb.webp", {"ar": "صحن رز كبسة حسب طلبك أبيض أو أحمر يقدم مع لحم الغنم النعيمي الطازج"}, "120"],
      ["كبسة دجاج", 29, null, "kabsa.webp", {"ar": "صحن رز كبسة حسب طلبك أبيض أو أحمر يقدم مع نصف دجاجة طازجة"}, "170"],
      ["كبسة روبيان", 42, null, "shrimp.webp", {"ar": "رز ربيان مكبوس على طريقة القرية"}, "120"]
    ],
    "c2": [
      ["حميس", 54, null, "hamees.webp", {"ar": "قطع صغيرة من لحم النعيمي الطازج المتبّل والمحمّص مع البصل"}, "220"],
      ["مقلقل لحم", 54, null, "mugalgal.webp", {"ar": "قطع من لحم النعيمي الطازج مطهية بصلصة الطماطم والبصل والفلفل الأخضر"}, "210"],
      ["كبدة غنم", 35, null, "kebda.webp", {"ar": "شرائح من كبدة الغنم النعيمي الطازج محموسة مع البصل والفلفل الأخضر"}, "120"]
    ],
    "c3": [
      ["شوربة جريش", 21, null, "soup.webp", {"ar": "جريش مطهي مع لحم نعيمي الطازج بتتبيلة القرية النجدية"}, "200"],
      ["سلطة خضراء", 12, null, "salad.webp", {"ar": "خيار، طماطم وجزر مقطعة قطع صغيرة"}, "40"],
      ["سلطة طحينة", 12, null, "tahini.webp", {"ar": "طحينة مع زبادي"}, "430"],
      ["سمبوسة لحم", 13, null, "sambosa.webp", {"ar": "سمبوسة محشوة بلحم النعيمي طازج"}, "90"],
      ["خبز تاوة", 8, null, "tawa.webp", {"ar": "عجين القرية يفرد ويقلى"}, "320"]
    ],
    "c4": [
      ["حنيني", 37, null, "haneeni.webp", {"ar": "خبز بر القرية مفروم ناعم مقلي بزبدة مع معجون تمر"}, "280"],
      ["صبيب حالي بالعسل", 37, null, "sabeeb.webp", {"ar": "فطيرة الصبيب بر مُشرَّبة بزبدة وعسل"}, "170"],
      ["قشد", 32, null, "qishd.webp", {"ar": "تمر مرشوش بطحين بر مُحمَّر بزبدة مضاف اليه حليب"}, "280"],
      ["مهلَّبيَّة", 12, null, "muhalabia.webp", {"ar": "حليب وسكر مغلي يُسمَّك بالنشا ويُزيَّن بالفستق"}, "120"],
      ["كريم كراميل", 15, null, "caramel.webp", {"ar": "حلوى كريمية لذيذة مع طبقة من السكر المكرمل على الوجه"}]
    ],
    "c5": [
      ["دلة قهوة سعودية", 22, null, "coffee.webp", null]
    ]
  },
  qr: {
    theme: "clean", feedback: {}, defaultView: "list", hideCount: true,
    imgDir: "sq/", thumbDir: "sq/t/",
    cover: "cover-qr.webp", coverRatio: "1/1",
    logo: "site/logo.svg",
    title: {"ar": "القرية النجدية"},
    subtitle: {"ar": "أكلات نجدية على أصولها"},
    note: {"ar": "الأسعار والسعرات من موقع المطعم الرسمي، ديسمبر 2026، وقد تختلف في الفروع. · العنوان والتقييم من خرائط Google لأحد فروع الرياض. · تصميم تجريبي غير رسمي · الصور مولّدة بالذكاء الاصطناعي"},
    cats: [
      {"ar": "الأطباق النجدية", "from": ["c0"], "icon": "jareesh.webp"},
      {"ar": "الأطباق الرئيسية", "from": ["c1"], "icon": "badia.webp"},
      {"ar": "اللحوم", "from": ["c2"], "icon": "hamees.webp"},
      {"ar": "المقبلات", "from": ["c3"], "icon": "soup.webp"},
      {"ar": "حلى نجد", "from": ["c4"], "icon": "haneeni.webp"},
      {"ar": "القهوة", "from": ["c5"], "icon": "coffee.webp"}
    ]
  },
  footerNote: "Konsept çalışma — markayla resmi bağlantısı yoktur."
};
