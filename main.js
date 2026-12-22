// Textes arabes et anglais de la page ; le français est écrit dans index.html.
const translations = {
  ar: {
    'meta.title': 'BESTRA — حرفي محترف عند بابك',
    'aria.sections': 'الأقسام',
    'aria.language': 'اللغة',
    'aria.join': 'الحرفيون والمزوّدون',
    'meta.description': 'BESTRA، خدمات منزلية في تونس: صف مشكلتك، يحللها الذكاء الاصطناعي ويربطك بحرفيين موثوقين قريبين منك.',
    'nav.services': 'الخدمات',
    'nav.how': 'كيف يعمل',
    'nav.pros': 'الحرفيون',
    'hero.pill': 'خدمات منزلية في تونس',
    'hero.title': 'حرفي محترف عند بابك',
    'hero.lead': 'صف مشكلتك: يحللها الذكاء الاصطناعي ويربطك بحرفيين موثوقين قريبين منك.',
    'hero.cta': 'اكتشف',
    'hero.verified': 'حرفيون موثوقون',
    'hero.payment': 'دفع آمن',
    'hero.tracking': 'متابعة مباشرة',
    'services.eyebrow': 'خدماتنا',
    'services.title': 'حرفيون لكل احتياجات منزلك',
    'trade.plomberie': 'السباكة والأدوات الصحية',
    'trade.electricite': 'كهرباء',
    'trade.climatisation': 'تكييف وتدفئة',
    'trade.peinture': 'الدهان والتكسيات',
    'trade.menuiserie': 'نجارة',
    'trade.serrurerie': 'أقفال',
    'trade.nettoyage': 'تنظيف المنازل',
    'trade.jardinage': 'الحدائق والمساحات الخضراء',
    'why.eyebrow': 'لماذا BESTRA؟',
    'why.title': 'من التشخيص إلى الدفع، كل شيء بسيط',
    'why.pros.title': 'حرفيون مؤهلون في متناول يدك',
    'why.pros.text': 'يتحقق فريقنا من كل حرفي قبل مهمته الأولى.',
    'why.ai.title': 'تشخيص فوري بالذكاء الاصطناعي',
    'why.ai.text': 'تكفي صورة أو رسالة صوتية أو بضع كلمات.',
    'why.gps.title': 'تتبع GPS مباشر',
    'why.gps.text': 'تابع وصول الحرفي على الخريطة.',
    'why.pay.title': 'دفع آمن',
    'why.pay.text': 'عرض سعر واضح قبل التدخل، ودفع آمن تمامًا.',
    'how.eyebrow': 'كيف يعمل',
    'how.title': 'طلبك في 4 خطوات من هاتفك',
    'how.1.title': 'التشخيص',
    'how.1.text': 'صف مشكلتك برسالة صوتية أو صورة أو نص.',
    'how.2.title': 'التقرير',
    'how.2.text': 'يحدد الذكاء الاصطناعي العطل والحرفة التي تحتاجها.',
    'how.3.title': 'الحرفيون',
    'how.3.text': 'قارن بين الحرفيين القريبين منك واختر.',
    'how.4.title': 'المتابعة',
    'how.4.text': 'تابع التدخل حتى النهاية، ثم قيّم الحرفي.',
    'passport.eyebrow': 'جواز المنزل',
    'passport.title': 'منزلي، كل شيء في مكان واحد',
    'passport.text': 'البطاقة والأجهزة والوثائق والصيانة والميزانية — مجمعة في صفحة واحدة.',
    'passport.record': 'البطاقة',
    'passport.equipment': 'الأجهزة',
    'passport.documents': 'الوثائق',
    'passport.maintenance': 'الصيانة',
    'passport.budget': 'الميزانية',
    'join.pro.tag': 'الحرفيون',
    'join.pro.title': 'هل أنت حرفي؟',
    'join.pro.text': 'سبّاك، كهربائي، نجّار، دهّان… انضم إلى BESTRA واستقبل مهامًا قريبة منك.',
    'join.pro.b1': 'مهام تناسبك، قريبة منك',
    'join.pro.b2': 'الملاحة حتى الحريف',
    'join.pro.b3': 'قطع الغيار تُطلب من المزوّدين',
    'join.pro.b4': 'تسجيل بسيط: بريد إلكتروني أو Google',
    'join.supplier.tag': 'المزوّدون',
    'join.supplier.title': 'محل عقاقير أو تاجر جملة أو موزّع؟',
    'join.supplier.text': 'بِع مخزونك مباشرة للحرفيين في الميدان.',
    'join.supplier.b1': 'طلبات قطع الغيار من الحرفيين، مباشرة',
    'join.supplier.b2': 'عروضك وتوصيلاتك ومداخيلك في مكان واحد',
    'join.note': 'يتم تسجيل الحرفيين والمزوّدين عبر تطبيق BESTRA.',
    'final.title': 'مشكلة في المنزل؟',
    'final.text': 'صفها ببضع كلمات: BESTRA تجد لك الحرفي المناسب.',
    'download.cta': 'حمّل التطبيق',
    'download.short': 'تحميل',
    'download.meta': 'لأجهزة أندرويد · مجاني',
    'download.android': 'حمّل لأجهزة أندرويد',
    'download.hint': 'افتح ملف BESTRA.apk بعد تحميله. إذا طلب الهاتف ذلك، اسمح بالتثبيت من المتصفح.',
  },
  en: {
    'meta.title': 'BESTRA — A professional at your door',
    'aria.sections': 'Sections',
    'aria.language': 'Language',
    'aria.join': 'Professionals and suppliers',
    'meta.description': 'BESTRA, home services in Tunisia: describe your problem, AI analyses it and connects you with verified professionals near you.',
    'nav.services': 'Services',
    'nav.how': 'How it works',
    'nav.pros': 'Professionals',
    'hero.pill': 'Home services in Tunisia',
    'hero.title': 'A professional at your door',
    'hero.lead': 'Describe your problem: AI analyses it and connects you with verified professionals near you.',
    'hero.cta': 'Discover',
    'hero.verified': 'Verified pros',
    'hero.payment': 'Secure payment',
    'hero.tracking': 'Real-time tracking',
    'services.eyebrow': 'Our services',
    'services.title': 'Pros for every home need',
    'trade.plomberie': 'Plumbing & sanitary',
    'trade.electricite': 'Electrical',
    'trade.climatisation': 'Air conditioning & heating',
    'trade.peinture': 'Painting & coverings',
    'trade.menuiserie': 'Carpentry',
    'trade.serrurerie': 'Locksmithing',
    'trade.nettoyage': 'Home cleaning',
    'trade.jardinage': 'Outdoor & gardens',
    'why.eyebrow': 'Why BESTRA?',
    'why.title': 'From diagnosis to payment, everything is simple',
    'why.pros.title': 'Qualified pros at your fingertips',
    'why.pros.text': 'Every professional is checked by our team before their first job.',
    'why.ai.title': 'Instant AI diagnosis',
    'why.ai.text': 'A photo, a voice message or a few words is enough.',
    'why.gps.title': 'Real-time GPS tracking',
    'why.gps.text': "Follow the professional's arrival on the map.",
    'why.pay.title': 'Secure payment',
    'why.pay.text': 'A clear quote before the job, and a fully secure payment.',
    'how.eyebrow': 'How it works',
    'how.title': 'Your request in 4 steps, from your phone',
    'how.1.title': 'Diagnosis',
    'how.1.text': 'Describe your problem by voice message, photo or text.',
    'how.2.title': 'Report',
    'how.2.text': 'AI identifies the fault and the trade you need.',
    'how.3.title': 'Professionals',
    'how.3.text': 'Compare professionals near you and choose.',
    'how.4.title': 'Tracking',
    'how.4.text': 'Follow the job to the end, then rate the professional.',
    'passport.eyebrow': 'Home Passport',
    'passport.title': 'My home, all in one place',
    'passport.text': 'Record, equipment, documents, maintenance and budget — all on one page.',
    'passport.record': 'Record',
    'passport.equipment': 'Equipment',
    'passport.documents': 'Documents',
    'passport.maintenance': 'Maintenance',
    'passport.budget': 'Budget',
    'join.pro.tag': 'Professionals',
    'join.pro.title': 'Are you a professional?',
    'join.pro.text': 'Plumber, electrician, carpenter, painter… Join BESTRA and receive jobs near you.',
    'join.pro.b1': 'Targeted jobs, close to you',
    'join.pro.b2': 'Navigation to the client',
    'join.pro.b3': 'Parts ordered from suppliers',
    'join.pro.b4': 'Simple sign-up: email or Google',
    'join.supplier.tag': 'Suppliers',
    'join.supplier.title': 'Hardware store, wholesaler or distributor?',
    'join.supplier.text': 'Sell your stock in real time to professionals in the field.',
    'join.supplier.b1': "Professionals' parts requests, live",
    'join.supplier.b2': 'Your offers, deliveries and payments in one place',
    'join.note': 'Professionals and suppliers sign up in the BESTRA app.',
    'final.title': 'A problem at home?',
    'final.text': 'Describe it in a few words: BESTRA finds the right professional.',
    'download.cta': 'Download the app',
    'download.short': 'Download',
    'download.meta': 'For Android · free',
    'download.android': 'Download for Android',
    'download.hint': 'Open BESTRA.apk once downloaded. If your phone asks, allow installing from your browser.',
  },
};

const french = {};
const elements = document.querySelectorAll('[data-i18n]');
const labelled = document.querySelectorAll('[data-i18n-aria]');
elements.forEach((element) => { french[element.dataset.i18n] = element.textContent; });
labelled.forEach((element) => { french[element.dataset.i18nAria] = element.getAttribute('aria-label'); });
french['meta.title'] = document.title;
french['meta.description'] = document.querySelector('meta[name="description"]').content;

function setLanguage(language) {
  const texts = language === 'fr' ? french : { ...french, ...translations[language] };

  elements.forEach((element) => { element.textContent = texts[element.dataset.i18n]; });
  labelled.forEach((element) => { element.setAttribute('aria-label', texts[element.dataset.i18nAria]); });
  document.title = texts['meta.title'];
  document.querySelector('meta[name="description"]').content = texts['meta.description'];
  document.documentElement.lang = language;
  document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
  document.querySelectorAll('[data-lang]').forEach((button) => {
    button.setAttribute('aria-pressed', String(button.dataset.lang === language));
  });

  try { localStorage.setItem('bestra-language', language); } catch { /* navigation privée */ }
}

function initialLanguage() {
  let saved = null;
  try { saved = localStorage.getItem('bestra-language'); } catch { /* navigation privée */ }
  if (saved && (saved === 'fr' || saved in translations)) return saved;

  const browser = (navigator.language || 'fr').slice(0, 2);
  return browser in translations ? browser : 'fr';
}

document.querySelectorAll('[data-lang]').forEach((button) => {
  button.addEventListener('click', () => setLanguage(button.dataset.lang));
});
setLanguage(initialLanguage());

// La barre devient blanche dès le premier défilement, avant que le texte passe dessous.
const topbar = document.getElementById('topbar');
const updateTopbar = () => topbar.classList.toggle('is-solid', window.scrollY > 16);
window.addEventListener('scroll', updateTopbar, { passive: true });
updateTopbar();

// Vidéo d'ambiance : seulement à l'écran, et jamais si l'utilisateur réduit les animations.
const video = document.getElementById('hero-video');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
if (video && !reduceMotion.matches && 'IntersectionObserver' in window) {
  new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting) video.play().catch(() => {});
    else video.pause();
  }, { threshold: 0.15 }).observe(video);
}

document.getElementById('year').textContent = String(new Date().getFullYear());
