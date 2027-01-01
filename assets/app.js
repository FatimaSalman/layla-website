// Bilingual switch (Arabic RTL / English LTR)
const T = {
  ar: {
    brand: 'ليلى وحكايات التلوين',
    navBooks: 'الكتب', navAbout: 'عني', navContact: 'تواصل',
    heroBadge: 'للأطفال من 4 إلى 7 سنوات',
    heroTitle: 'حكايات عربية تتلوّن مع ليلى',
    heroSub: 'كتب تلوين بقصص عربية دافئة، تعلّم الكرم والصدق ومساعدة الآخرين.',
    heroCta: 'تصفح الكتب',
    booksTitle: 'كتبنا',
    booksSub: 'كل كتاب قصة كاملة فيها صفحات تلوين واضحة للأطفال.',
    book1Title: 'ليلى والفانوس السحري في غابة النجوم',
    book1Desc: 'رحلة ليلى في غابة النجوم مع فانوسها السحري.',
    book2Title: 'فانوس ليلى في رمضان',
    book2Desc: 'ليلى تضيء فانوسها في ليالي رمضان مع أصدقائها.',
    book3Title: 'حقيبة المعونة',
    book3Desc: 'ليلى تجهّز حقيبة المعونة لجيرانها مع جدتها.',
    bookBtn: 'اشتري على Amazon',
    aboutTitle: 'عني',
    aboutText: 'أنا ليلى، وكل كتاب تلوين عندي حكاية صغيرة عن ليلى وأصدقائها ورحلتهم في رمضان والعيد وأيام السنة. رسومات بسيطة وواضحة تناسب الأيدي الصغيرة، وقصص عربية تعلّم الكرم والصدق ومساعدة الآخرين.',
    contactTitle: 'تواصل معنا',
    contactText: 'للاستفسارات والتعاون:',
    contactBtn: 'راسلنا بالبريد',
    footer: '© ليلى وحكايات التلوين',
    toggle: 'English'
  },
  en: {
    brand: 'Layla & Coloring Stories',
    navBooks: 'Books', navAbout: 'About', navContact: 'Contact',
    heroBadge: 'For kids ages 4 to 7',
    heroTitle: 'Arabic stories to color with Layla',
    heroSub: 'Coloring books with warm Arabic stories that teach kindness, honesty and helping others.',
    heroCta: 'Browse the books',
    booksTitle: 'Our Books',
    booksSub: 'Each book is a complete story with clear coloring pages for kids.',
    book1Title: 'Layla and the Magic Lantern in the Star Forest',
    book1Desc: "Layla's journey through the Star Forest with her magic lantern.",
    book2Title: "Layla's Lantern in Ramadan",
    book2Desc: 'Layla lights her lantern on Ramadan nights with her friends.',
    book3Title: "Layla's Aid Bag",
    book3Desc: 'Layla packs an aid bag for her neighbors with her grandmother.',
    bookBtn: 'Buy on Amazon',
    aboutTitle: 'About me',
    aboutText: 'I am Layla. Every coloring book I make is a small story about Layla and her friends, through Ramadan, Eid and the seasons of the year. Simple, clear drawings for little hands, and Arabic stories that teach generosity, honesty and helping others.',
    contactTitle: 'Get in touch',
    contactText: 'For questions and collaborations:',
    contactBtn: 'Email us',
    footer: '© Layla & Coloring Stories',
    toggle: 'العربية'
  }
};

const BS = {
  ar: 'https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.rtl.min.css',
  en: 'https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css'
};

function applyLang(lang) {
  const t = T[lang];
  const root = document.getElementById('htmlRoot');
  root.lang = lang;
  root.dir = lang === 'ar' ? 'rtl' : 'ltr';
  document.getElementById('bsCss').href = BS[lang];
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.dataset.i18n;
    if (t[key] !== undefined) el.textContent = t[key];
  });
  document.getElementById('langToggle').textContent = t.toggle;
  document.title = lang === 'ar'
    ? 'ليلى وحكايات التلوين | Layla & Coloring Stories'
    : 'Layla & Coloring Stories | ليلى وحكايات التلوين';
  localStorage.setItem('lang', lang);
}

document.addEventListener('DOMContentLoaded', () => {
  const saved = localStorage.getItem('lang') || 'ar';
  applyLang(saved);

  document.getElementById('langToggle').addEventListener('click', () => {
    const next = document.getElementById('htmlRoot').lang === 'ar' ? 'en' : 'ar';
    applyLang(next);
  });

  // Track Amazon button clicks (GA4 event "book_click")
  document.querySelectorAll('[data-book]').forEach(a => {
    a.addEventListener('click', () => {
      if (typeof gtag === 'function') {
        gtag('event', 'book_click', { book_id: a.dataset.book, lang: document.getElementById('htmlRoot').lang });
      }
    });
  });

  // Track email clicks
  document.querySelectorAll('[data-ga]').forEach(a => {
    a.addEventListener('click', () => {
      if (typeof gtag === 'function') gtag('event', a.dataset.ga);
    });
  });
});
