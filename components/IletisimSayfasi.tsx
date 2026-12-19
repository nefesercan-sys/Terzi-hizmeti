// ============================================================
// components/IletisimSayfasi.tsx — 4 dilli İLETİŞİM sayfası (TR/EN/RU/DE)
// Amaç: "terzi can telefon / iletişim / adres / whatsapp", "açık terzi", "terzi nerede" gibi
// iletişim niyetli aramalarda çıkacak, telefon + adres + saat + ihtiyaç bazlı kısayollar içeren sayfa.
// Tek doğruluk kaynağı: lib/seo-data.ts (SITE, PHONE, PHONE_TEL, MAPS, SERVICES, serviceUrl...).
// Siteye özgü ayarlar yalnızca aşağıdaki SITE_CFG bloğundadır.
// ============================================================
import { hreflangIletisim } from '@/lib/hreflang';
import { BING_PLACES_URL, YANDEX_MAPS_URL, INSTAGRAM_URL } from '@/lib/business';
import { lastMod } from '@/lib/lastmod';
import { withTwin } from '@/lib/twin';
import type { Metadata } from 'next';
import { businessNode } from '@/lib/business';
import {
  SITE, PHONE, PHONE_TEL, MAPS, LANGS, LAST_UPDATE, SERVICES, SERVICE_BASE, HUB_MAIN, HOTEL_BASE,
  serviceUrl, type Lang,
} from '@/lib/seo-data';

type L4<T = string> = Record<Lang, T>;

// ── Siteye özgü ayarlar ─────────────────────────────────────
const SITE_CFG = {
  businessId: `${SITE}#business`,
  businessName: 'Terzi Can',
  image: `${SITE}/antalya-terzi-can-dikim-tamir-tadilat.jpg`,
  geo: { latitude: 36.8572868, longitude: 30.5970193 },
  sameAs: [BING_PLACES_URL, YANDEX_MAPS_URL, INSTAGRAM_URL, MAPS, `https://wa.me/${PHONE_TEL.replace('+', '')}`, 'https://swaphubs.com/terzi'],
  contactUrl: {
    tr: '/iletisim',
    en: '/en/contact-tailor-antalya',
    ru: '/ru/kontakty-portnoy-antalya',
    de: '/de/kontakt-schneider-antalya',
  } as L4,
  pricesUrl: {
    tr: '/antalya-terzi-fiyatlari',
    en: '/en/tailor-prices-antalya',
    ru: '/ru/ceny-portnoy-antalya',
    de: '/de/schneider-preise-antalya',
  } as L4,
  homeUrl: { tr: '/', en: '/', ru: '/', de: '/' } as L4,
  siteName: 'Terzi Can',
};

export const CONTACT_URL = SITE_CFG.contactUrl;

const OG_LOCALE: L4 = { tr: 'tr_TR', en: 'en_US', ru: 'ru_RU', de: 'de_DE' };
const PHONE_LOCAL = '+90 531 898 64 18';
// Yol tarifi: işletme koordinatları (lib/business.ts geo ile aynı)
const DIR_URL = 'https://www.google.com/maps/dir/?api=1&destination=36.8572868,30.5970193';
const WA_BASE = `https://wa.me/${PHONE_TEL.replace('+', '')}`;
const abs = (p: string) => `${SITE}${p === '/' ? '' : p}`;

// ── Metinler ────────────────────────────────────────────────
const T = {
  tr: {
    title: `Terzi Can İletişim · Telefon, WhatsApp, Adres`,
    desc: `Terzi Can Antalya telefon: ${PHONE} (WhatsApp). Hurma Mah., Konyaaltı. Her gün 08:00–23:00. Fotoğraf gönderin, fiyatı hemen öğrenin.`,
    tag: 'Antalya · Konyaaltı · Her gün 08:00–23:00',
    h1: 'Terzi Can İletişim',
    lead: 'Telefon, WhatsApp ve adres bilgileri. Aramanız ya da yazmanız yeterli: fotoğraf gönderin, fiyatı ve teslim süresini öğrenin.',
    call: 'Hemen Ara', wa: "WhatsApp'tan Yaz", maps: 'Yol Tarifi (Google Haritalar)', dirH: 'Nasıl gelinir?', dirP: 'Atölyemiz Hurma Mahallesi\'nde (07130 Konyaaltı / Antalya). Aşağıdaki düğme size konumumuza giden yolu açar; Google Haritalar\'da "TERZİ Can" adıyla da bulabilirsiniz. Gelmeden önce aramanız veya WhatsApp\'tan yazmanız işinizi hızlandırır.', dirBtn: 'Yol tarifini aç', dirMap: 'Haritada gör',
    infoH: 'İletişim Bilgileri',
    rows: [
      ['Telefon / WhatsApp', PHONE],
      ['Adres', 'Hurma Mahallesi, 07130 Konyaaltı / Antalya'],
      ['Çalışma saatleri', 'Her gün 08:00–23:00 (Cumartesi ve Pazar dahil)'],
      ['Diller', 'Türkçe, İngilizce, Rusça, Almanca, İspanyolca, Fransızca, Lehçe, Ukraynaca, Felemenkçe, Arapça'],
      ['Servis', 'Eve ve otele alım-teslim (tüm hizmet bölgelerinde)'],
    ] as [string, string][],
    needH: 'Ne için arıyorsunuz?',
    needSub: 'İhtiyacınıza dokunun: ilgili sayfaya gidin ya da doğrudan WhatsApp\'tan sorun.',
    waShort: 'WhatsApp',
    stepsH: 'Nasıl çalışıyoruz?',
    steps: [
      ['1', 'Fotoğraf gönderin', 'WhatsApp\'tan kıyafetin ve istediğiniz işlemin fotoğrafını yollayın.'],
      ['2', 'Fiyat ve süre', 'Size fiyatı ve teslim süresini bildiririz. Normal işler aynı gün, acil işler 1–2 saatte hazırdır.'],
      ['3', 'Gelin ya da biz gelelim', 'Atölyemize uğrayın veya otel/eve alım-teslim isteyin.'],
    ] as [string, string, string][],
    faqH: 'Sık sorulan sorular',
    faq: [
      ['Terzi Can telefon numarası nedir?', `Telefon ve WhatsApp numaramız ${PHONE}. Arayabilir ya da WhatsApp'tan yazabilirsiniz.`],
      ['Pazar günü açık mısınız?', 'Evet. Terzi Can haftanın 7 günü, Cumartesi ve Pazar dahil, 08:00–23:00 arası açıktır.'],
      ['Fiyatı nasıl öğrenirim?', 'Kıyafetin fotoğrafını WhatsApp\'tan gönderin. Başlangıç fiyatları: paça kısaltma ₺200\'den, fermuar değişimi ₺300\'den, abiye ve gelinlik tadilatı fotoğrafa veya işin detayına göre. Fiyatlara KDV dahildir.'],
      ['Adrese veya otele geliyor musunuz?', 'Evet, tüm hizmet bölgelerinde eve ve otele alım-teslim yapıyoruz. WhatsApp\'tan yazmanız yeterli.'],
      ['Atölyeniz nerede?', 'Hurma Mahallesi, 07130 Konyaaltı / Antalya. Google Haritalar\'dan yol tarifi alabilirsiniz.'],
      ['Hangi dillerde hizmet veriyorsunuz?', 'Türkçe, İngilizce, Rusça, Almanca, İspanyolca, Fransızca, Lehçe, Ukraynaca, Felemenkçe ve Arapça.'],
    ] as [string, string][],
    moreH: 'Diğer sayfalar',
    more: { prices: 'Terzi fiyatları', services: 'Tüm terzi hizmetleri', hotel: 'Otele gelen terzi', home: 'Ana sayfa' },
    waMsg: 'Merhaba, terzi hizmeti hakkında bilgi almak istiyorum.',
    waNeed: (n: string) => `Merhaba, "${n}" konusunda fiyat ve süre öğrenmek istiyorum.`,
    crumbHome: 'Ana sayfa', crumbThis: 'İletişim',
    needs: {
      paca: 'Pantolonum uzun, kısaltmak istiyorum', fermuar: 'Fermuarım bozuldu', bel: 'Bel bol geliyor, daraltmak istiyorum',
      'elbise-tamir': 'Elbisem yırtıldı veya söküldü', 'elbise-dikim': 'Ölçüme göre elbise diktirmek istiyorum',
      'gelinlik-abiye': 'Gelinlik veya abiye tadilatı', hotel: 'Otelde kaldım, terzi otele gelsin', prices: 'Fiyat öğrenmek istiyorum',
    },
  },
  en: {
    title: `Contact Tailor Antalya · WhatsApp, Send a Photo, Get a Price`,
    desc: `Terzi Can tailor, Antalya: call or WhatsApp ${PHONE}. Hurma, Konyaaltı. Open daily 08:00–23:00. Send a photo, get the price today.`,
    tag: 'Antalya · Konyaaltı · Open daily 08:00–23:00',
    h1: 'Contact Terzi Can — Tailor in Antalya',
    lead: 'Phone, WhatsApp and address. Call or message us: send a photo and get the price and turnaround time.',
    call: 'Call now', wa: 'Message on WhatsApp', maps: 'Directions (Google Maps)', dirH: 'How to find us', dirP: 'Our workshop is in Hurma district (07130 Konyaaltı / Antalya). The button below opens directions to our location; you can also find us on Google Maps as "TERZİ Can". Calling or messaging us on WhatsApp before you come speeds things up.', dirBtn: 'Open directions', dirMap: 'View on map',
    infoH: 'Contact details',
    rows: [
      ['Phone / WhatsApp', PHONE],
      ['Address', 'Hurma Mahallesi, 07130 Konyaaltı / Antalya, Türkiye'],
      ['Opening hours', 'Every day 08:00–23:00 (including Saturday and Sunday)'],
      ['Languages', 'Turkish, English, Russian, German, Spanish, French, Polish, Ukrainian, Dutch, Arabic'],
      ['Service', 'pick-up and delivery to homes and hotels in every area we serve'],
    ] as [string, string][],
    needH: 'What do you need?',
    needSub: 'Tap what you need: open the page or ask directly on WhatsApp.',
    waShort: 'WhatsApp',
    stepsH: 'How it works',
    steps: [
      ['1', 'Send a photo', 'Send a photo of the garment and what you need on WhatsApp.'],
      ['2', 'Price and time', 'We reply with the price and turnaround. Hemming, waist and zipper jobs are ready the same day (urgent jobs 1–2 hours).'],
      ['3', 'Visit us or we come to you', 'Drop in at our workshop or ask for hotel/home pick-up and delivery (hotel service is available).'],
    ] as [string, string, string][],
    faqH: 'Frequently asked questions',
    faq: [
      ['What is the phone number of Terzi Can?', `Our phone and WhatsApp number is ${PHONE}. You can call or message us on WhatsApp.`],
      ['Are you open on Sunday?', 'Yes. Terzi Can is open 7 days a week, including Saturday and Sunday, from 08:00 to 23:00.'],
      ['How do I get a price?', 'Send a photo of the garment on WhatsApp. We give the exact price and time from the photo.'],
      ['Do you pick up from hotels or homes?', 'Yes, pick-up and delivery to hotels and homes is available in every area we serve. Just message us on WhatsApp.'],
      ['Where is your workshop?', 'Hurma Mahallesi, 07130 Konyaaltı / Antalya. Get directions on Google Maps.'],
      ['Which languages do you speak?', 'Turkish, English, Russian, German, Spanish, French, Polish, Ukrainian, Dutch and Arabic.'],
    ] as [string, string][],
    moreH: 'More pages',
    more: { prices: 'Tailor prices', services: 'All tailor services', hotel: 'Hotel tailor service', home: 'Home' },
    waMsg: 'Hello! I am looking for tailor and alteration services in Antalya.',
    waNeed: (n: string) => `Hello! I would like the price and turnaround for: "${n}".`,
    crumbHome: 'Home', crumbThis: 'Contact',
    needs: {
      paca: 'My trousers are too long', fermuar: 'My zipper is broken', bel: 'The waist is too loose',
      'elbise-tamir': 'My dress is torn or the seam came apart', 'elbise-dikim': 'I want a custom-made dress',
      'gelinlik-abiye': 'Wedding or evening dress alteration', hotel: 'I am in a hotel — tailor should come to me', prices: 'I want to know the prices',
    },
  },
  ru: {
    title: `Ателье в Анталье: контакты Terzi Can`,
    desc: `Портной Terzi Can, Анталья: звоните или пишите в WhatsApp ${PHONE}. Хурма, Коньяалты. Ежедневно 08:00–23:00. Пришлите фото, цену скажем сразу.`,
    tag: 'Анталья · Коньяалты · Ежедневно 08:00–23:00',
    h1: 'Контакты Terzi Can — ателье и портной в Анталье',
    lead: 'Телефон, WhatsApp и адрес. Позвоните или напишите: пришлите фото и в тот же день узнайте цену и срок.',
    call: 'Позвонить', wa: 'Написать в WhatsApp', maps: 'Маршрут (Google Maps)', dirH: 'Как нас найти', dirP: 'Наша мастерская находится в районе Хурма (07130 Коньяалты / Анталья). Кнопка ниже откроет маршрут к нам; на Google Картах нас можно найти как «TERZİ Can». Позвоните или напишите в WhatsApp перед визитом — так будет быстрее.', dirBtn: 'Открыть маршрут', dirMap: 'Показать на карте',
    infoH: 'Контактная информация',
    rows: [
      ['Телефон / WhatsApp', PHONE],
      ['Адрес', 'Hurma Mahallesi, 07130 Коньяалты / Анталья, Турция'],
      ['Часы работы', 'Ежедневно 08:00–23:00 (включая субботу и воскресенье)'],
      ['Языки', 'Турецкий, английский, русский, немецкий, испанский, французский, польский, украинский, нидерландский, арабский'],
      ['Сервис', 'Забор и доставка в отели и на дом во всех районах'],
    ] as [string, string][],
    needH: 'Что вам нужно?',
    needSub: 'Выберите задачу: откройте страницу или спросите сразу в WhatsApp.',
    waShort: 'WhatsApp',
    stepsH: 'Как это работает',
    steps: [
      ['1', 'Пришлите фото', 'Отправьте в WhatsApp фото вещи и напишите, что нужно сделать.'],
      ['2', 'Цена и срок', 'Мы ответим с ценой и сроком. Подшив, талия и молния чаще всего готовы в тот же день.'],
      ['3', 'Приходите или мы приедем', 'Заходите в мастерскую или закажите забор и доставку в отель или на дом (для отелей возможно).'],
    ] as [string, string, string][],
    faqH: 'Частые вопросы',
    faq: [
      ['Какой телефон у Terzi Can?', `Телефон и WhatsApp: ${PHONE}. Можно позвонить или написать в WhatsApp.`],
      ['Вы работаете в воскресенье?', 'Да. Terzi Can работает 7 дней в неделю, включая субботу и воскресенье, с 08:00 до 23:00.'],
      ['Как узнать цену?', 'Пришлите фото вещи в WhatsApp. Назовём точную цену и срок по фото.'],
      ['Вы забираете вещи из отеля или с дома?', 'Да, забор и доставка в отели и на дом возможны во всех районах. Просто напишите в WhatsApp.'],
      ['Где находится мастерская?', 'Hurma Mahallesi, 07130 Коньяалты / Анталья. Маршрут — в Google Maps.'],
      ['На каких языках вы обслуживаете?', 'На турецком, английском, русском, немецком, испанском, французском, польском, украинском, нидерландском и арабском.'],
    ] as [string, string][],
    moreH: 'Другие страницы',
    more: { prices: 'Цены портного', services: 'Все услуги портного', hotel: 'Портной с выездом в отель', home: 'Главная' },
    waMsg: 'Здравствуйте! Меня интересуют услуги портного и ремонта одежды в Анталье.',
    waNeed: (n: string) => `Здравствуйте! Хочу узнать цену и срок: «${n}».`,
    crumbHome: 'Главная', crumbThis: 'Контакты',
    needs: {
      paca: 'Брюки длинные, нужно подшить', fermuar: 'Сломалась молния', bel: 'Велико в талии, нужно ушить',
      'elbise-tamir': 'Порвалось или распоролось платье', 'elbise-dikim': 'Хочу платье на заказ по моим меркам',
      'gelinlik-abiye': 'Переделка свадебного или вечернего платья', hotel: 'Я в отеле — нужен портной с выездом', prices: 'Хочу узнать цены',
    },
  },
  de: {
    title: `Schneider Antalya Kontakt · Telefon, WhatsApp`,
    desc: `Schneider in der Nähe in Antalya: Terzi Can, Hurma, Konyaaltı. Anruf oder WhatsApp ${PHONE}, täglich 08:00–23:00. Foto senden, Preis erfahren.`,
    tag: 'Antalya · Konyaaltı · Täglich 08:00–23:00',
    h1: 'Kontakt Terzi Can — Schneider in Antalya',
    lead: 'Telefon, WhatsApp und Adresse. Rufen Sie an oder schreiben Sie uns: Foto senden und Preis sowie Fertigstellungszeit erfahren.',
    call: 'Jetzt anrufen', wa: 'Per WhatsApp schreiben', maps: 'Route (Google Maps)', dirH: 'So finden Sie uns', dirP: 'Unsere Werkstatt liegt im Viertel Hurma (07130 Konyaaltı / Antalya). Die Schaltfläche unten öffnet die Route zu uns; auf Google Maps finden Sie uns als „TERZİ Can“. Ein Anruf oder eine WhatsApp-Nachricht vorab beschleunigt alles.', dirBtn: 'Route öffnen', dirMap: 'Auf der Karte ansehen',
    infoH: 'Kontaktdaten',
    rows: [
      ['Telefon / WhatsApp', PHONE],
      ['Adresse', 'Hurma Mahallesi, 07130 Konyaaltı / Antalya, Türkei'],
      ['Öffnungszeiten', 'Täglich 08:00–23:00 (auch samstags und sonntags)'],
      ['Sprachen', 'Türkisch, Englisch, Russisch, Deutsch, Spanisch, Französisch, Polnisch, Ukrainisch, Niederländisch, Arabisch'],
      ['Service', 'Abholung und Lieferung zu Hotels und nach Hause in allen Gebieten'],
    ] as [string, string][],
    needH: 'Was brauchen Sie?',
    needSub: 'Tippen Sie auf Ihr Anliegen: Seite öffnen oder direkt per WhatsApp fragen.',
    waShort: 'WhatsApp',
    stepsH: 'So funktioniert es',
    steps: [
      ['1', 'Foto senden', 'Schicken Sie per WhatsApp ein Foto des Kleidungsstücks und Ihren Wunsch.'],
      ['2', 'Preis und Zeit', 'Wir nennen Preis und Fertigstellungszeit. Kürzen, Taille und Reißverschluss sind am selben Tag fertig (eilig in 1–2 Stunden).'],
      ['3', 'Kommen Sie vorbei oder wir kommen', 'Besuchen Sie unsere Werkstatt oder fragen Sie die Abholung und Lieferung ins Hotel oder nach Hause an (Hotelservice möglich).'],
    ] as [string, string, string][],
    faqH: 'Häufige Fragen',
    faq: [
      ['Wie lautet die Telefonnummer von Terzi Can?', `Telefon und WhatsApp: ${PHONE}. Sie können anrufen oder per WhatsApp schreiben.`],
      ['Haben Sie sonntags geöffnet?', 'Ja. Terzi Can ist 7 Tage die Woche, auch samstags und sonntags, von 08:00 bis 23:00 Uhr geöffnet.'],
      ['Wie erfahre ich den Preis?', 'Schicken Sie ein Foto des Kleidungsstücks per WhatsApp. Wir nennen Ihnen Preis und Dauer anhand des Fotos.'],
      ['Holen Sie im Hotel oder zu Hause ab?', 'Ja, wir holen in allen Gebieten im Hotel oder zu Hause ab und liefern zurück. Schreiben Sie uns einfach per WhatsApp.'],
      ['Wo ist Ihre Werkstatt?', 'Hurma Mahallesi, 07130 Konyaaltı / Antalya. Die Route finden Sie bei Google Maps.'],
      ['Welche Sprachen sprechen Sie?', 'Schreiben Sie uns per WhatsApp in Ihrer Sprache.'],
    ] as [string, string][],
    moreH: 'Weitere Seiten',
    more: { prices: 'Schneider-Preise', services: 'Alle Schneider-Leistungen', hotel: 'Schneider-Service im Hotel', home: 'Startseite' },
    waMsg: 'Hallo! Ich suche einen Schneider für Änderungsschneiderei in Antalya.',
    waNeed: (n: string) => `Hallo! Ich möchte Preis und Dauer erfahren für: „${n}“.`,
    crumbHome: 'Startseite', crumbThis: 'Kontakt',
    needs: {
      paca: 'Meine Hose ist zu lang', fermuar: 'Mein Reißverschluss ist kaputt', bel: 'Die Taille ist zu weit',
      'elbise-tamir': 'Mein Kleid ist gerissen oder aufgegangen', 'elbise-dikim': 'Ich möchte ein Kleid nach Maß',
      'gelinlik-abiye': 'Brautkleid- oder Abendkleid-Änderung', hotel: 'Ich bin im Hotel – der Schneider soll kommen', prices: 'Ich möchte die Preise wissen',
    },
  },
} as const;

type NeedKey = keyof (typeof T)['tr']['needs'];
const NEED_ORDER: NeedKey[] = ['paca', 'fermuar', 'bel', 'elbise-tamir', 'elbise-dikim', 'gelinlik-abiye', 'hotel', 'prices'];
const NEED_ICON: Record<NeedKey, string> = {
  paca: '📏', fermuar: '🔧', bel: '🪡', 'elbise-tamir': '🧵', 'elbise-dikim': '👗', 'gelinlik-abiye': '👰', hotel: '🏨', prices: '💰',
};

function needUrl(lang: Lang, k: NeedKey): string {
  if (k === 'prices') return SITE_CFG.pricesUrl[lang];
  if (k === 'hotel') return HOTEL_BASE[lang] || HUB_MAIN[lang];
  const s = SERVICES.find((x) => x.id === k);
  return s ? serviceUrl(lang, s) : SERVICE_BASE[lang];
}

const alternates = () => ({
  canonical: abs(SITE_CFG.contactUrl.tr),
  languages: hreflangIletisim(),
});

export function iletisimMetadata(lang: Lang): Metadata {
  const c = T[lang];
  const url = abs(SITE_CFG.contactUrl[lang]);
  const alt = alternates();
  return {
    metadataBase: new URL(SITE),
    title: { absolute: c.title },
    description: c.desc,
    alternates: withTwin({ canonical: url, languages: alt.languages }),
    robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 } },
    openGraph: {
      title: c.title, description: c.desc, url, siteName: SITE_CFG.siteName, locale: OG_LOCALE[lang], type: 'website',
      images: [{ url: SITE_CFG.image, width: 1024, height: 1024, alt: c.title, type: 'image/jpeg' }],
    },
    twitter: { card: 'summary_large_image', title: c.title, description: c.desc, images: [SITE_CFG.image] },
  };
}

function buildJsonLd(lang: Lang) {
  const c = T[lang];
  const url = abs(SITE_CFG.contactUrl[lang]);
  return {
    '@context': 'https://schema.org',
    '@graph': [
      businessNode({ reviews: false }),
      {
        '@type': 'ContactPage', '@id': `${url}#webpage`, url, name: c.title, description: c.desc, inLanguage: lang,
        dateModified: lastMod(url, LAST_UPDATE),
        mainEntity: { '@id': SITE_CFG.businessId },
        about: { '@id': SITE_CFG.businessId },
        breadcrumb: { '@id': `${url}#breadcrumb` },
        speakable: { '@type': 'SpeakableSpecification', cssSelector: ['#ct-h1', '.ct-lead'] },
      },
      {
        '@type': 'BreadcrumbList', '@id': `${url}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: c.crumbHome, item: SITE },
          { '@type': 'ListItem', position: 2, name: c.crumbThis, item: url },
        ],
      },
      {
        '@type': 'FAQPage', '@id': `${url}#faq`, inLanguage: lang,
        mainEntity: c.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
      },
    ],
  };
}

const CSS = `
.ct{background:#F8F5F0;color:#1A1A1A;min-height:100vh;font-family:inherit;line-height:1.6}
.ct *{box-sizing:border-box}
.ct a{color:inherit;text-decoration:none}
.ct-hero{background:linear-gradient(160deg,#1E3329 0%,#2C4A3E 100%);color:#fff;padding:5.5rem 1.25rem 3rem}
.ct-in{max-width:920px;margin:0 auto}
.ct-tag{display:inline-block;border:1px solid rgba(201,169,110,.55);color:#E2C98F;font-size:.72rem;letter-spacing:.14em;text-transform:uppercase;font-weight:700;padding:6px 12px;border-radius:2px;margin-bottom:1.1rem}
.ct h1{font-size:clamp(1.9rem,6vw,3rem);line-height:1.12;font-weight:800;margin-bottom:.9rem}
.ct-lead{font-size:1.02rem;color:rgba(255,255,255,.88);max-width:640px;margin-bottom:1.6rem}
.ct-btns{display:flex;flex-wrap:wrap;gap:12px}
.ct-btn{display:inline-flex;align-items:center;gap:10px;font-weight:800;font-size:1rem;padding:15px 24px;border-radius:6px}
.ct-call{background:#C9A96E;color:#1E3329}
.ct-wa{background:#0F7B3C;color:#fff}
.ct-dh{font-size:1.15rem;font-weight:800;margin:1.6rem 0 .5rem}
.ct-dp{max-width:680px;margin-bottom:1rem}
.ct-dbtns{display:flex;flex-wrap:wrap;gap:12px}
.ct-dbtn{display:inline-flex;align-items:center;gap:8px;font-weight:700;padding:12px 20px;border-radius:6px;background:#2C4A3E;color:#fff}
.ct-dbtn.alt{background:transparent;color:#2C4A3E;border:2px solid #2C4A3E}
.ct-map{border:2px solid rgba(255,255,255,.5);color:#fff;font-weight:700}
.ct-sec{padding:2.6rem 1.25rem}
.ct-sec.alt{background:#F2EDE5}
.ct h2{font-size:clamp(1.3rem,3.6vw,1.8rem);font-weight:800;margin-bottom:1rem;color:#1A1A1A}
.ct-info{display:grid;gap:0;border:1px solid rgba(44,74,62,.18);border-radius:8px;overflow:hidden;background:#fff}
.ct-row{display:grid;grid-template-columns:minmax(120px,190px) 1fr;gap:12px;padding:14px 18px;border-bottom:1px solid rgba(44,74,62,.12)}
.ct-row:last-child{border-bottom:0}
.ct-k{font-weight:700;color:#2C4A3E;font-size:.92rem}
.ct-v{font-size:.98rem}
.ct-v a{font-weight:800;color:#0F5C2E;text-decoration:underline}
.ct-sub{color:#565C45;margin-bottom:1.2rem;font-size:.95rem}
.ct-needs{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:12px}
.ct-need{background:#fff;border:1px solid rgba(44,74,62,.18);border-radius:8px;padding:14px 16px;display:flex;flex-direction:column;gap:10px}
.ct-need a.ct-nl{font-weight:700;font-size:.98rem;color:#1A1A1A;display:flex;gap:10px;align-items:flex-start}
.ct-need a.ct-nl:hover{text-decoration:underline}
.ct-need a.ct-nw{align-self:flex-start;font-size:.82rem;font-weight:800;background:#0F7B3C;color:#fff;padding:7px 14px;border-radius:5px}
.ct-steps{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:16px}
.ct-step{background:#fff;border:1px solid rgba(44,74,62,.18);border-radius:8px;padding:18px}
.ct-step b.n{display:inline-flex;width:30px;height:30px;border-radius:50%;background:#2C4A3E;color:#fff;align-items:center;justify-content:center;margin-bottom:8px}
.ct-step h3{font-size:1rem;margin-bottom:4px}
.ct-step p{font-size:.92rem;color:#3F4433}
.ct-faq details{background:#fff;border:1px solid rgba(44,74,62,.18);border-radius:8px;padding:14px 16px;margin-bottom:10px}
.ct-faq summary{font-weight:700;cursor:pointer}
.ct-faq p{margin-top:8px;font-size:.95rem;color:#3F4433}
.ct-more{display:flex;flex-wrap:wrap;gap:10px}
.ct-more a{background:#2C4A3E;color:#fff;font-weight:700;font-size:.9rem;padding:10px 16px;border-radius:6px}
.ct-langs{margin-top:1.4rem;font-size:.85rem;color:#3F4433;display:flex;gap:14px;flex-wrap:wrap}
.ct-langs a{text-decoration:underline}
@media(max-width:560px){.ct-row{grid-template-columns:1fr;gap:2px}}
`;

export default function IletisimSayfasi({ lang }: { lang: Lang }) {
  const c = T[lang];
  const waHref = `${WA_BASE}?text=${encodeURIComponent(c.waMsg)}`;
  const LANG_LABEL: Record<Lang, string> = { tr: 'Türkçe', en: 'English', ru: 'Русский', de: 'Deutsch' };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(buildJsonLd(lang)) }} />
      <style>{CSS}</style>
      <div className="ct" lang={lang}>
        <main id="main">
          <section className="ct-hero" aria-labelledby="ct-h1">
            <div className="ct-in">
              <span className="ct-tag">{c.tag}</span>
              <h1 id="ct-h1">{c.h1}</h1>
              <p className="ct-lead">{c.lead}</p>
              <div className="ct-btns">
                <a className="ct-btn ct-call" href={`tel:${PHONE_TEL}`}><span className="ico-tel" aria-hidden="true" /> {c.call}: {PHONE}</a>
                <a className="ct-btn ct-wa" href={waHref} target="_blank" rel="noopener noreferrer">💬 {c.wa}</a>
                <a className="ct-btn ct-map" href={DIR_URL} target="_blank" rel="noopener noreferrer">📍 {c.maps}</a>
              </div>
            </div>
          </section>

          <section className="ct-sec" aria-labelledby="ct-info-h">
            <div className="ct-in">
              <h2 id="ct-info-h">{c.infoH}</h2>
              <div className="ct-info">
                {c.rows.map(([k, v], i) => (
                  <div className="ct-row" key={k}>
                    <div className="ct-k">{k}</div>
                    <div className="ct-v">{i === 0 ? <a href={`tel:${PHONE_TEL}`}>{v}</a> : v}</div>
                  </div>
                ))}
              </div>
              <h3 className="ct-dh">{c.dirH}</h3>
              <p className="ct-dp">{c.dirP}</p>
              <div className="ct-dbtns">
                <a className="ct-dbtn" href={DIR_URL} target="_blank" rel="noopener noreferrer">📍 {c.dirBtn}</a>
                <a className="ct-dbtn alt" href={MAPS} target="_blank" rel="noopener noreferrer">🗺️ {c.dirMap}</a>
              </div>
            </div>
          </section>

          <section className="ct-sec alt" aria-labelledby="ct-need-h">
            <div className="ct-in">
              <h2 id="ct-need-h">{c.needH}</h2>
              <p className="ct-sub">{c.needSub}</p>
              <div className="ct-needs">
                {NEED_ORDER.map((k) => {
                  const name = c.needs[k];
                  return (
                    <div className="ct-need" key={k}>
                      <a className="ct-nl" href={needUrl(lang, k)}><span aria-hidden="true">{NEED_ICON[k]}</span><span>{name}</span></a>
                      <a className="ct-nw" href={`${WA_BASE}?text=${encodeURIComponent(c.waNeed(name))}`} target="_blank" rel="noopener noreferrer">💬 {c.waShort}</a>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>

          <section className="ct-sec" aria-labelledby="ct-steps-h">
            <div className="ct-in">
              <h2 id="ct-steps-h">{c.stepsH}</h2>
              <div className="ct-steps">
                {c.steps.map(([n, h, p]) => (
                  <div className="ct-step" key={n}><b className="n">{n}</b><h3>{h}</h3><p>{p}</p></div>
                ))}
              </div>
            </div>
          </section>

          <section className="ct-sec alt ct-faq" aria-labelledby="ct-faq-h">
            <div className="ct-in">
              <h2 id="ct-faq-h">{c.faqH}</h2>
              {c.faq.map(([q, a]) => (
                <details key={q}><summary>{q}</summary><p>{a}</p></details>
              ))}
            </div>
          </section>

          <section className="ct-sec" aria-labelledby="ct-more-h">
            <div className="ct-in">
              <h2 id="ct-more-h">{c.moreH}</h2>
              <div className="ct-more">
                <a href={SITE_CFG.pricesUrl[lang]}>{c.more.prices}</a>
                <a href={SERVICE_BASE[lang]}>{c.more.services}</a>
                <a href={HOTEL_BASE[lang] || HUB_MAIN[lang]}>{c.more.hotel}</a>
                <a href={SITE_CFG.homeUrl[lang]}>{c.more.home}</a>
              </div>
              <nav className="ct-langs" aria-label="Languages">
                {LANGS.filter((l) => l !== lang).map((l) => (
                  <a key={l} href={SITE_CFG.contactUrl[l]} hrefLang={l}>{LANG_LABEL[l]}</a>
                ))}
              </nav>
            </div>
          </section>
        </main>
      </div>
    </>
  );
}
