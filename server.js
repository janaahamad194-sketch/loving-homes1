// main.js

let currentLang = "en"; // اللغة الحالية

// كائن الترجمات
const translations = {
  en: {
    logoText: "Loving Homes",
    siteTitle: "Loving Homes",
    heroText: "Dog Hotel in Hong Kong",
    contactBtn: "Contact Us",
    packagesBtn: "Packages",
    facTitle: "Our Facilities",
    groomTitle: "Grooming Salon",
    groomText: "Professional grooming services including bathing, nail trimming, fur styling and hygiene care for your dog by trained specialists.",
    heatTitle: "Heated Floors",
    heatText: "Comfortable rooms with heated floors to keep dogs warm and relaxed, especially during colder days.",
    pickupTitle: "Pickup Service",
    pickupText: "We provide free pickup and drop-off transportation so your pet can travel safely to and from the hotel.",
    outdoorTitle: "Outdoor Pastures",
    outdoorText: "Large outdoor play areas where dogs can run freely, exercise and socialize in a safe environment.",
    vetTitle: "24/7 Vet",
    vetText: "Veterinary care available all day to ensure the safety and health of every dog staying at Loving Homes.",
    playTitle: "Indoor Play",
    playText: "Indoor play rooms designed for fun activities and games when the weather outside is not suitable.",
    galleryTitle: "Photo Gallery",
    footerText: "© 2024 Loving Homes. All rights reserved. Hong Kong",
    navHome: "Home",
    navAbout: "About",
    navServices: "Services",
    navContact: "Contact"
  },
  ar: {
    logoText: "لوفينغ هومز",
    siteTitle: "لوفينغ هومز",
    heroText: "فندق للكلاب في هونغ كونغ",
    contactBtn: "اتصل بنا",
    packagesBtn: "الباقات",
    facTitle: "مرافقنا",
    groomTitle: "صالون العناية بالكلاب",
    groomText: "خدمات العناية بالكلاب تشمل الاستحمام، تقليم الأظافر، تصفيف الفراء والعناية بالنظافة من قبل متخصصين مدربين.",
    heatTitle: "أرضيات مدفأة",
    heatText: "غرف مريحة بأرضيات مدفأة لتبقي الكلاب دافئة ومستريحة، خاصة في الأيام الباردة.",
    pickupTitle: "خدمة النقل",
    pickupText: "نقدم خدمة نقل مجانية لتوصيل حيوانك الأليف بأمان من وإلى الفندق.",
    outdoorTitle: "مساحات خارجية",
    outdoorText: "مساحات كبيرة للعب في الهواء الطلق حيث يمكن للكلاب الركض بحرية وممارسة التمارين الاجتماعية بأمان.",
    vetTitle: "طبيب بيطري 24/7",
    vetText: "الرعاية البيطرية متوفرة طوال اليوم لضمان سلامة وصحة كل كلب في لوفينغ هومز.",
    playTitle: "العب الداخلي",
    playText: "غرف اللعب الداخلية مصممة لأنشطة ممتعة وألعاب عندما يكون الطقس خارجاً غير مناسب.",
    galleryTitle: "معرض الصور",
    footerText: "© 2024 لوفينغ هومز. جميع الحقوق محفوظة. هونغ كونغ",
    navHome: "الرئيسية",
    navAbout: "من نحن",
    navServices: "الخدمات",
    navContact: "اتصل بنا"
  }
};

// دالة تغيير اللغة
function changeLang() {
  currentLang = currentLang === "en" ? "ar" : "en";
  
  for (const key in translations[currentLang]) {
    const el = document.getElementById(key);
    if (el) {
      el.innerText = translations[currentLang][key];
    }
  }

  // إذا اللغة العربية، جعل الصفحة من اليمين لليسار
  document.body.dir = currentLang === "ar" ? "rtl" : "ltr";
}