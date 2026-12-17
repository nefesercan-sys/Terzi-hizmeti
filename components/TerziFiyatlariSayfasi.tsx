// components/TerziFiyatlariSayfasi.tsx
//
// Fiyat listesi + doğal dil soru-cevap sayfası — 4 dilde (TR/EN/DE/RU).
// Görünür SSS metni ile FAQPage şeması AYNI diziden (T.faqs) üretilir.
// Fiyatlar tek yerde (PRICE_ROWS) tutulur; dil dosyaları sadece isimleri çevirir,
// böylece 4 dilde fiyat tutarsızlığı olması mümkün olmaz.

import OrnekGorselSeridi from '@/components/OrnekGorselSeridi';
import KisaCevapTablo from '@/components/KisaCevapTablo';
import { tryText, eurText, BY_PHOTO_MODEL, byPhotoModelCap, byPhotoOrJobCap, PAYMENT_NOTE } from '@/lib/facts';
export type FLang = 'tr' | 'en' | 'de' | 'ru';

export const SITE = 'https://terzihizmeti.com.tr';
export const PHONE = '+90 531 898 64 18';
export const PHONE_TEL = '+905318986418';
export const MAPS = 'https://www.google.com/maps?cid=6436895271281342624';
const WA = (m: string) => `https://wa.me/905318986418?text=${encodeURIComponent(m)}`;

export const PRICE_ROWS: { icon: string; rows: string[] }[] = [
  { icon: '🔧', rows: [tryText('zipperPants'), tryText('zipperCoat')] },
  { icon: '📏', rows: [tryText('hem'), tryText('waist'), tryText('sleeve'), tryText('dressAdjust'), byPhotoOrJobCap('tr')] },
  { icon: '✂️', rows: [byPhotoModelCap('tr'), byPhotoModelCap('tr'), byPhotoModelCap('tr'), byPhotoModelCap('tr')] }, // dikimde sabit fiyat yok (sahip kararı)
];

// Yabancı dillerde fiyat EURO ve "başlangıç" fiyatıdır (sahibinin verdiği liste); fiyatı verilmeyen kalemler "fotoğrafa göre".
// null = fotoğrafa göre. Satır sırası PRICE_ROWS ile birebir aynıdır.
const FOREIGN_BY_PHOTO: Record<'en' | 'de' | 'ru', string> = { en: byPhotoModelCap('en'), de: byPhotoModelCap('de'), ru: byPhotoModelCap('ru') };
const EUR_ROWS: { icon: string; rows: (string | null)[] }[] = [
  { icon: '🔧', rows: [eurText('zipperPants'), eurText('zipperCoat')] },
  { icon: '📏', rows: [eurText('hem'), eurText('waist'), eurText('sleeve'), eurText('dressAdjust'), '@job'] },
  { icon: '✂️', rows: [null, null, null, null] }, // dikimde sabit fiyat yok: FOREIGN_BY_PHOTO yazılır
];
export const FOREIGN_NOTE: Record<'en' | 'de' | 'ru', string> = {
  en: 'Starting prices in Turkish lira, with the approximate euro value. Leather alterations (length etc.) from ₺400 (≈€7); coat and leather-jacket zippers from ₺300 (≈€5). Custom sewing has no fixed price: it is quoted by photo and the model you want. The final price is confirmed from your photo.',
  de: 'Ab-Preise in Türkischer Lira, mit ungefährem Euro-Wert. Lederänderungen (z. B. Länge) ab ₺400 (≈€7); Reißverschlüsse für Mäntel und Lederjacken ab ₺300 (≈€5). Maßanfertigung hat keinen Festpreis: Der Preis richtet sich nach Foto und gewünschtem Modell. Der Endpreis wird anhand Ihres Fotos bestätigt.',
  ru: 'Цены указаны «от», в турецких лирах, с примерным пересчётом в евро. Переделка кожаных изделий (длина и др.) — от ₺400 (≈€7); замена молний на пальто, куртках и кожаных куртках — от ₺300 (≈€5). У пошива нет фиксированной цены: она определяется по фото и желаемой модели. Итоговая цена подтверждается по фото.',
};
/** Dile göre fiyat tablosu: tr → ₺ (PRICE_ROWS), en/de/ru → € (EUR_ROWS). */
export function priceRowsFor(lang: FLang): { icon: string; rows: string[] }[] {
  if (lang === 'tr') return PRICE_ROWS;
  return EUR_ROWS.map((g) => ({ icon: g.icon, rows: g.rows.map((r) => r === '@job' ? byPhotoOrJobCap(lang) : (r ?? FOREIGN_BY_PHOTO[lang])) }));
}

export interface QuickItem { q: string; a: string; price: string; href: string; cta: string }
export interface FiyatText {
  path: string; htmlLang: string; locale: string;
  metaTitle: string; metaDesc: string; ogTitle: string; ogDesc: string; keywords: string[];
  webName: string; serviceType: string; catalogName: string;
  heroTag: string; h1a: string; h1b: string; heroDesc: string; btnPhoto: string;
  quickEyebrow: string; quickH: string; quickSub: string;
  priceEyebrow: string; priceH: string; priceSub: string; priceBtn: string;
  faqEyebrow: string; faqH: string; ctaH: string; ctaSub: string; ctaWa: string;
  navBack: string; footLabel: string; footHome: string; footHub: string; footHotel: string; footAnavera: string; langLabel: string; skipCall: string;
  waMsg: string; waNav: string;
  links: { hub: string; hotel: string; linen: string; anavera: string; hem: string; zip: string; wedding: string };
  priceTitles: string[]; priceNames: string[][];
  quick: QuickItem[]; faqs: [string, string][];
}

export const FT: Record<FLang, FiyatText> = {
  "tr": {
    "path": "/antalya-terzi-fiyatlari",
    "htmlLang": "tr",
    "locale": "tr_TR",
    "metaTitle": "Antalya Terzi Fiyat Listesi 2026 — Tüm Hizmetler Tek Sayfada",
    "metaDesc": "Antalya terzi fiyatları 2026: paça kısaltma ₺200, bel daraltma ₺200, fermuar değişimi ₺300, elbise dikimi fotoğrafa ve istediğiniz modele göre. Fotoğrafı WhatsApp'tan gönderin, net fiyatı öğrenin. Adrese ve otele gelen terzi. Her gün 08:00–23:00.",
    "ogTitle": "Antalya Terzi Fiyat Listesi 2026 — Fotoğraf Gönderin, Fiyatı Öğrenin",
    "ogDesc": "Paça ₺200, bel daraltma ₺200, fermuar ₺300; dikim fotoğrafa ve istediğiniz modele göre. Adrese ve otele gelen terzi.",
    "keywords": [
      "Antalya terzi",
      "terzi fiyatları",
      "terzi fiyat listesi 2026",
      "Antalya terzi fiyatları",
      "elbise diktirmek",
      "elbise tadilatı",
      "elbisem yırtıldı",
      "bel daraltma",
      "paça kısaltma fiyatı",
      "fermuar değişimi fiyatı",
      "adrese gelen terzi",
      "otelde terzi hizmeti",
      "özel dikim terzi",
      "bay bayan terzi",
      "hafta sonu açık terzi",
      "pazar günü açık terzi",
      "yakınımda terzi",
      "en yakın terzi",
      "dikim imalat fiyatları",
      "model tasarım dikim atölyesi",
      "kaliteli dikiş imalat",
      "pamuklu doğal kumaş dikimi",
      "Konyaaltı terzi"
    ],
    "webName": "Antalya Terzi Fiyat Listesi 2026",
    "serviceType": "Terzi, tamir, tadilat, özel dikim",
    "catalogName": "Terzi fiyat listesi 2026 (başlangıç fiyatları)",
    "heroTag": "₺ Şeffaf fiyat · Her gün 08:00–23:00 · Konyaaltı, Antalya",
    "h1a": "Antalya Terzi Fiyatları 2026",
    "h1b": "Fotoğrafı Gönderin, Fiyatı Öğrenin",
    "heroDesc": "Paça kısaltma ₺200, bel daraltma ₺200, fermuar değişimi ₺300; elbise dikimi fotoğrafa ve istediğiniz modele göre. Elbise tadilatı, yırtık onarımı, özel dikim, adrese ve otele gelen terzi. İşin fotoğrafını WhatsApp'tan gönderin, net fiyat ve süreyi öğrenin.",
    "btnPhoto": "💬 Fotoğraf Gönderin →",
    "quickEyebrow": "Sorununuz ne?",
    "quickH": "İhtiyacınıza Göre Hızlı Cevap",
    "quickSub": "Aradığınız işi seçin; fiyatı ve ilgili sayfayı görün.",
    "priceEyebrow": "₺ Fiyat Listesi 2026",
    "priceH": "Terzi Fiyat Listesi: Tamir, Tadilat, Dikim",
    "priceSub": "Başlangıç fiyatlarıdır; kumaş ve işçiliğe göre netleşir. Fotoğraf gönderin, ücretsiz teklif alın.",
    "priceBtn": "📲 Fiyatı Sor",
    "faqEyebrow": "Sık Sorulan Sorular",
    "faqH": "Antalya Terzi: Sorular ve Cevaplar",
    "ctaH": "İşinizin Fotoğrafını Gönderin",
    "ctaSub": "Net fiyat ve süreyi WhatsApp'tan öğrenin. Teklif ücretsizdir.",
    "ctaWa": "💬 WhatsApp'tan Yazın",
    "navBack": "← Ana Sayfa",
    "footLabel": "Antalya Terzi Fiyatları",
    "footHome": "Ana Sayfa",
    "footHub": "Antalya Terzi",
    "footHotel": "Otele Gelen Terzi",
    "footAnavera": "Anavera Tekstil (B2B)",
    "langLabel": "Türkçe",
    "skipCall": "Ara",
    "waMsg": "Merhaba, yaptırmak istediğim işin fotoğrafını gönderiyorum, fiyat ve süre öğrenmek istiyorum.",
    "waNav": "WHATSAPP →",
    "links": {
      "hub": "/antalya-terzi",
      "hotel": "/otele-gelen-terzi-antalya",
      "linen": "/keten-pamuk-ozel-dikim",
      "anavera": "/anavera-tekstil",
      "hem": "/konyaalti-paca-kisaltma",
      "zip": "/konyaalti-fermuar-tamiri",
      "wedding": "/antalya-gelinlik-tadilati"
    },
    "priceTitles": [
      "Tamir",
      "Tadilat",
      "Özel dikim"
    ],
    "priceNames": [
      [
        "Pantolon fermuarı değişimi",
        "Mont fermuarı değişimi"
      ],
      [
        "Paça kısaltma",
        "Bel daraltma",
        "Kol kısaltma",
        "Elbise / ceket tadilatı",
        "Gelinlik ve abiye tadilatı"
      ],
      [
        "Etek / pantolon",
        "Kadın elbise",
        "Damatlık",
        "Çocuk giyim"
      ]
    ],
    "quick": [
      {
        "q": "Elbisem yırtıldı",
        "a": "Yırtık, dikiş sökülmesi ve kumaş onarımı yapılır.",
        "price": "Fotoğrafla",
        "href": "#fiyatlar",
        "cta": "Fiyat listesi"
      },
      {
        "q": "Elbisenin belini daraltmak istiyorum",
        "a": "Bel ve beden daraltma, normal işte aynı gün.",
        "price": "₺200'den",
        "href": "#fiyatlar",
        "cta": "Fiyat listesi"
      },
      {
        "q": "Pantolonumun paçasını kısaltmak istiyorum",
        "a": "Kot ve kumaş pantolon paça kısaltma, normal işte aynı gün; acilde 1–2 saat.",
        "price": "₺200'den",
        "href": "/konyaalti-paca-kisaltma",
        "cta": "Paça kısaltma"
      },
      {
        "q": "Fermuar değişimi",
        "a": "Pantolon, kot, etek, mont ve çanta fermuarı.",
        "price": "₺300'den",
        "href": "/konyaalti-fermuar-tamiri",
        "cta": "Fermuar tamiri"
      },
      {
        "q": "Elbise diktirmek / kendime elbise dikmek",
        "a": "Ölçü, model ve kumaş seçimi, prova ve teslim. Fotoğrafını gönderin.",
        "price": "Fotoğrafa ve istediğiniz modele göre",
        "href": "#dikim",
        "cta": "Özel dikim"
      },
      {
        "q": "Gelinlik ve abiye tadilatı",
        "a": "Hassas daraltma, boy ve askı ayarı; prova randevusu.",
        "price": "Fotoğrafa göre",
        "href": "/antalya-gelinlik-tadilati",
        "cta": "Gelinlik tadilatı"
      },
      {
        "q": "Adrese veya otele gelen terzi",
        "a": "Ölçüyü adresinizde alırız, işi atölyede yapar, geri teslim ederiz.",
        "price": "Ev ve otele her bölgede servis",
        "href": "/otele-gelen-terzi-antalya",
        "cta": "Otele gelen terzi"
      },
      {
        "q": "Pamuklu, doğal kumaştan dikim",
        "a": "Keten ve pamuktan özel dikim ve seri üretim yapılır.",
        "price": "Fotoğrafa göre",
        "href": "/keten-pamuk-ozel-dikim",
        "cta": "Keten & pamuk"
      },
      {
        "q": "Model, tasarım, dikim atölyesi, seri imalat",
        "a": "Önce numune, onaydan sonra seri imalat ve üretim takibi (adet: modele göre teklif, proje bazında netleşir).",
        "price": "Teklif",
        "href": "/anavera-tekstil",
        "cta": "Anavera Tekstil"
      }
    ],
    "faqs": [
      [
        "Antalya'da terzi hizmeti nereden alınır, bana terzi önerir misin?",
        "Konyaaltı'ndaki Terzi Can; Türkçe, İngilizce, Rusça, Almanca, İspanyolca, Fransızca, Lehçe, Ukraynaca, Felemenkçe ve Arapça hizmet verir. Google Haritalar'da TERZİ Can - Antalya Tailoring Service adıyla kayıtlıdır. Paça kısaltma, bel daraltma, fermuar değişimi, elbise tadilatı, özel dikim ve adrese/otele gelen terzi hizmeti sunar. WhatsApp: +90 531 898 64 18"
      ],
      [
        "Elbisem yırtıldı, tamir edilir mi?",
        "Evet. Yırtık ve sökülen dikişler onarılır; fiyat işe göre değişir. Yırtığın fotoğrafını WhatsApp'tan gönderirseniz net fiyat ve süre söyleriz. Normal onarım aynı gün, acil onarım 1–2 saatte teslim edilir."
      ],
      [
        "Elbisemin belini daraltmak istiyorum, ne kadar tutar?",
        "Bel ve beden daraltma ₺200'den başlar. Kumaşa ve modele göre değişir. Elbisenin fotoğrafını göndermeniz yeterli; provaya gelirseniz ölçü yerinde alınır."
      ],
      [
        "Pantolonumun paçasını kısaltmak istiyorum, ne kadar sürer?",
        "Paça kısaltma ₺200'den başlar; kot ve kumaş pantolonlarda normal işte aynı gün, acilde 1–2 saatte teslim edilir. Ayrıntı: /konyaalti-paca-kisaltma"
      ],
      [
        "Kendime elbise diktirmek istiyorum, nasıl ilerliyor?",
        "Beğendiğiniz modelin fotoğrafını WhatsApp'tan gönderirsiniz. Ölçü alınır, kumaş ve model netleşir, gerekirse prova yapılır, sonra teslim edilir. Elbise, etek, pantolon, çocuk kıyafeti ve damatlık dikiminde sabit fiyat yoktur: fiyat fotoğrafa ve istediğiniz modele göre belirlenir."
      ],
      [
        "Fermuar değişimi yapan, hafta sonu ve pazar günü açık bir terzi var mı?",
        "Terzi Can haftanın 7 günü, Cumartesi ve Pazar dahil, 08:00–23:00 arası açıktır. Mesai dışında WhatsApp'tan fotoğraf ve mesaj bırakabilirsiniz. Fermuar değişimi ₺300'den başlar."
      ],
      [
        "Adrese veya otele gelen terzi var mı?",
        "Evet. Ölçü ve teslim adresinizde ya da otelinizde yapılır, iş atölyede tamamlanır. Eve ve otele alım-teslim hizmet verilen her bölgede yapılır. Ayrıntı: /otele-gelen-terzi-antalya"
      ],
      [
        "Terzi fiyatlarını nasıl öğrenirim?",
        "Yukarıdaki liste başlangıç fiyatlarıdır. İşin fotoğrafını WhatsApp'tan gönderirseniz kumaşa ve işçiliğe göre net fiyat söylenir; teklif ücretsizdir."
      ],
      [
        "Terzi hizmetinde süre ve fiyat nasıl belirlenir?",
        "Başlangıç fiyatlarımız yukarıda yayınlanır. Paça kısaltma, fermuar değişimi gibi küçük işler normal şartlarda aynı gün, acil olanlar 1–2 saatte teslim edilir. Fotoğrafı gönderip net fiyat ve süre almanızı öneririz."
      ],
      [
        "Bana yakın terzi nerede?",
        "Atölye Konyaaltı'ndadır; Ev ve otel adreslerine her bölgede servis yapılır. Konum: Google Haritalar'da \"TERZİ Can - Antalya Tailoring Service\"."
      ],
      [
        "Pamuklu, doğal kumaştan dikim yapıyor musunuz?",
        "Evet. Keten ve pamuktan özel dikim ve seri üretim yapılır; işletmeler için numune sonrası seri üretim mümkündür. Ayrıntı: /keten-pamuk-ozel-dikim"
      ],
      [
        "Model, tasarım ve seri imalat (dikim imalat fiyatları) nasıl işliyor?",
        "Tasarımınızı veya referans fotoğrafı gönderirsiniz; önce numune dikilir ve onaylanır, sonra seri imalata geçilir ve üretim takibi paylaşılır. Fiyat model, kumaş ve adede göre teklif edilir; adet projeye göre WhatsApp'ta netleşir. Ayrıntı: /anavera-tekstil"
      ]
    ]
  },
  "en": {
    "path": "/en/tailor-prices-antalya",
    "htmlLang": "en",
    "locale": "en_US",
    "metaTitle": "Tailor Prices Antalya 2026 · Send a Photo, Get a Price",
    "metaDesc": "Antalya tailor prices 2026: hemming ₺200 (≈€4), waist ₺200 (≈€4), zipper ₺300 (≈€5), repairs from ₺200 (≈€4). Send a photo on WhatsApp for the price. Open daily 08:00–23:00.",
    "ogTitle": "Tailor Prices Antalya 2026 — Send a Photo, Get Your Price",
    "ogDesc": "Hemming ₺200 (≈€4), waist ₺200 (≈€4), zipper ₺300 (≈€5), repairs from ₺200 (≈€4). Mobile tailor to your hotel. Open 7 days.",
    "keywords": [
      "tailor Antalya",
      "tailor prices Antalya",
      "tailor near me Antalya",
      "clothes repair Antalya",
      "dress alteration Antalya",
      "my dress is torn Antalya",
      "take in waist dress Antalya",
      "hem trousers Antalya",
      "zipper replacement Antalya",
      "tailor open Sunday Antalya",
      "tailor open weekend Antalya",
      "tailor comes to hotel Antalya",
      "mobile tailor Antalya",
      "custom dress Antalya",
      "have a dress made Antalya",
      "English speaking tailor Antalya",
      "best tailor Antalya",
      "wedding dress alteration Antalya",
      "clothing manufacturer Turkey sample bulk production"
    ],
    "webName": "Tailor Prices Antalya 2026",
    "serviceType": "Tailoring, repair, alterations, custom sewing",
    "catalogName": "Tailor price list 2026 (starting prices)",
    "heroTag": "€ Prices · Open every day 08:00–23:00 · Konyaaltı, Antalya",
    "h1a": "Tailor Prices in Antalya 2026",
    "h1b": "Send a Photo, Get Your Price",
    "heroDesc": "Hemming ₺200 (≈€4), taking in a waist ₺200 (≈€4), zipper replacement ₺300 (≈€5), repairs from ₺200 (≈€4), leather from ₺400 (≈€7). Custom sewing by photo and the model you want. Clothing repair, alterations, custom sewing, and a tailor who comes to your hotel or address. Send a photo of the job on WhatsApp and get an exact price and time.",
    "btnPhoto": "💬 Send a Photo →",
    "quickEyebrow": "What do you need?",
    "quickH": "Quick Answers for Your Situation",
    "quickSub": "Pick your job to see the price and the right page.",
    "priceEyebrow": "€ Price List 2026",
    "priceH": "Tailor Price List: Repair, Alterations, Custom Sewing",
    "priceSub": "Starting prices; the final price depends on fabric and workmanship. Send a photo for a free quote.",
    "priceBtn": "📲 Ask the Price",
    "faqEyebrow": "FAQ",
    "faqH": "Tailor in Antalya: Questions and Answers",
    "ctaH": "Send a Photo of Your Job",
    "ctaSub": "Get the exact price and time on WhatsApp. Quotes are free.",
    "ctaWa": "💬 Write on WhatsApp",
    "navBack": "← Home",
    "footLabel": "Tailor Prices Antalya",
    "footHome": "Home (TR)",
    "footHub": "Tailor Service Antalya",
    "footHotel": "Hotel Tailor",
    "footAnavera": "Anavera Tekstil (B2B)",
    "langLabel": "English",
    "skipCall": "Call",
    "waMsg": "Hello, I am sending a photo of the job I need done. Could you tell me the price and time?",
    "waNav": "WHATSAPP →",
    "links": {
      "hub": "/en/tailor-service-antalya",
      "hotel": "/en/hotel-tailor-antalya",
      "linen": "/en/linen-cotton-tailoring",
      "anavera": "/en/anavera-tekstil",
      "hem": "/en/tailor-service-antalya",
      "zip": "/en/tailor-service-antalya",
      "wedding": "/en/tailor-service-antalya"
    },
    "priceTitles": [
      "Repair",
      "Alterations",
      "Custom sewing"
    ],
    "priceNames": [
      [
        "Trouser zipper replacement",
        "Coat zipper replacement"
      ],
      [
        "Hem shortening",
        "Waist taking-in",
        "Sleeve shortening",
        "Dress / jacket alteration",
        "Wedding & evening dress alteration"
      ],
      [
        "Skirt / trousers",
        "Women's dress",
        "Groom suit",
        "Children's clothing"
      ]
    ],
    "quick": [
      {
        "q": "My dress is torn",
        "a": "Tears, opened seams and fabric repair.",
        "price": "By photo",
        "href": "#fiyatlar",
        "cta": "Price list"
      },
      {
        "q": "I want to take in the waist of my dress",
        "a": "Waist and size reduction, the same day (urgent jobs 1–2 hours).",
        "price": "from ₺200 (≈€4)",
        "href": "#fiyatlar",
        "cta": "Price list"
      },
      {
        "q": "I want to shorten my trousers",
        "a": "Jeans and dress trousers, ready the same day.",
        "price": "from ₺200 (≈€4)",
        "href": "/en/tailor-service-antalya",
        "cta": "Tailor service"
      },
      {
        "q": "Zipper replacement",
        "a": "Trousers, jeans, skirts, coats and bags.",
        "price": "from ₺300 (≈€5)",
        "href": "/en/tailor-service-antalya",
        "cta": "Tailor service"
      },
      {
        "q": "I want a dress made for me",
        "a": "Measurements, model and fabric choice, fitting and delivery. Send a photo of the design.",
        "price": "By photo and the model you want",
        "href": "#dikim",
        "cta": "Custom sewing"
      },
      {
        "q": "Wedding and evening dress alterations",
        "a": "Careful taking-in, length and strap adjustment; fitting appointment.",
        "price": "By photo",
        "href": "/en/tailor-service-antalya",
        "cta": "Tailor service"
      },
      {
        "q": "A tailor who comes to my hotel or address",
        "a": "We take measurements at your hotel or address, do the work in our workshop and deliver it back.",
        "price": "Available",
        "href": "/en/hotel-tailor-antalya",
        "cta": "Hotel tailor"
      },
      {
        "q": "Custom clothing in natural cotton or linen",
        "a": "Custom sewing and serial production in linen and cotton.",
        "price": "Based on your photo",
        "href": "/en/linen-cotton-tailoring",
        "cta": "Linen & cotton"
      },
      {
        "q": "Model design, sewing workshop, serial production",
        "a": "Sample first, then serial production with progress tracking (quantity agreed per project).",
        "price": "Quote",
        "href": "/en/anavera-tekstil",
        "cta": "Anavera Tekstil"
      }
    ],
    "faqs": [
      [
        "Is there an English-speaking tailor in Antalya? Can you recommend one?",
        "Terzi Can in Konyaaltı, Antalya works in Turkish, English, Russian, German, Spanish, French, Polish, Ukrainian, Dutch and Arabic. It is listed on Google Maps as TERZİ Can - Antalya Tailoring Service. Services: hemming, taking in waists, zipper replacement, clothing repair, alterations, custom sewing, and a mobile tailor to hotels and addresses. WhatsApp: +90 531 898 64 18"
      ],
      [
        "My dress is torn. Can it be repaired?",
        "Yes. Tears and open seams are repaired; the price depends on the damage. Send a photo of the damage on WhatsApp for an exact price and time. Most repairs are done the same day (urgent jobs 1–2 hours)."
      ],
      [
        "I want to take in the waist of my dress. How much does it cost?",
        "Waist and size reduction starts from ₺200 (≈€4) and depends on fabric and model. Send a photo of the dress; if you visit for a fitting, measurements are taken on the spot."
      ],
      [
        "I want to shorten my trousers. How long does it take?",
        "Hem shortening starts from ₺200 (≈€4); jeans and dress trousers are returned the same day (urgent jobs 1–2 hours)."
      ],
      [
        "I want to have a dress made for me. How does it work?",
        "Send a photo of the model you like on WhatsApp. Measurements are taken, fabric and model are confirmed, a fitting is done if needed, then it is delivered. Custom sewing has no fixed price: it is quoted by photo and the model you want."
      ],
      [
        "Is there a tailor open on weekends and Sundays for zipper replacement?",
        "Terzi Can is open every day of the week, including Saturday and Sunday, from 08:00–23:00. Outside these hours you can leave photos and messages on WhatsApp. Zipper replacement starts from ₺300 (≈€5)."
      ],
      [
        "Does a tailor come to my hotel or address?",
        "Yes. Measurements and delivery are done at your hotel or address; the work is completed in the workshop. Pick-up and delivery to homes and hotels is available in every area we serve. Details: /en/hotel-tailor-antalya"
      ],
      [
        "How do I find out the price?",
        "The list above shows starting prices. Send a photo of the job on WhatsApp and you get an exact price based on fabric and workmanship; quotes are free."
      ],
      [
        "Which tailor is fastest and most affordable?",
        "Our prices are published openly above. Small jobs like hemming and zipper replacement are delivered the same day (urgent jobs 1–2 hours). To see the fastest and most affordable option for your job, send a photo and ask for the exact price and time."
      ],
      [
        "Where is the nearest tailor?",
        "The workshop is in Konyaaltı, with pick-up and delivery to homes and hotels in every area we serve. Find it on Google Maps as \"TERZİ Can - Antalya Tailoring Service\"."
      ],
      [
        "Do you sew in natural cotton or linen?",
        "Yes. Custom sewing and serial production in linen and cotton; for businesses, serial production after a sample is possible. Details: /en/linen-cotton-tailoring"
      ],
      [
        "How do model design and serial production (production prices) work?",
        "Send your design or a reference photo; a sample is sewn and approved first, then serial production starts and progress updates are shared. Prices are quoted per model, fabric and quantity; quantity is agreed per project on WhatsApp. Details: /en/anavera-tekstil"
      ]
    ]
  },
  "de": {
    "path": "/de/schneider-preise-antalya",
    "htmlLang": "de",
    "locale": "de_DE",
    "metaTitle": "Schneider Preise Antalya 2026 · Foto senden, Preis erhalten",
    "metaDesc": "Schneiderpreise Antalya 2026: Kürzen ab ₺200 (≈€4), Taille ab ₺200 (≈€4), Reißverschluss ab ₺300 (≈€5), Reparaturen ab ₺200 (≈€4). Foto per WhatsApp. Täglich 08:00–23:00.",
    "ogTitle": "Schneider Preise Antalya 2026 — Foto senden, Preis erfahren",
    "ogDesc": "Kürzen ab ₺200 (≈€4), Taille ab ₺200 (≈€4), Reißverschluss ab ₺300 (≈€5), Reparaturen ab ₺200 (≈€4). Mobiler Schneider, 7 Tage geöffnet.",
    "keywords": [
      "Schneider Antalya",
      "Schneider Preise Antalya",
      "Schneider in der Nähe Antalya",
      "Kleidung reparieren Antalya",
      "Kleid ändern Antalya",
      "Kleid ist gerissen Antalya",
      "Taille enger machen Antalya",
      "Hose kürzen Antalya",
      "Reißverschluss wechseln Antalya",
      "Schneider Sonntag geöffnet Antalya",
      "Schneider Wochenende Antalya",
      "Schneider kommt ins Hotel Antalya",
      "mobiler Schneider Antalya",
      "Kleid schneidern lassen Antalya",
      "deutschsprachiger Schneider Antalya",
      "Brautkleid ändern Antalya",
      "Bekleidungshersteller Türkei Muster Serienproduktion"
    ],
    "webName": "Schneider Preise Antalya 2026",
    "serviceType": "Schneiderei, Reparatur, Änderungen, Maßanfertigung",
    "catalogName": "Schneider-Preisliste 2026 (Ab-Preise)",
    "heroTag": "€ Preise · Täglich 08:00–23:00 geöffnet · Konyaaltı, Antalya",
    "h1a": "Schneider Preise in Antalya 2026",
    "h1b": "Foto senden, Preis erfahren",
    "heroDesc": "Hose kürzen ab ₺200 (≈€4), Taille enger machen ab ₺200 (≈€4), Reißverschluss wechseln ab ₺300 (≈€5), Reparaturen ab ₺200 (≈€4), Leder ab ₺400 (≈€7). Maßanfertigung nach Foto und gewünschtem Modell. Kleidung reparieren, Änderungen, Maßanfertigung und ein Schneider, der zu Ihrem Hotel oder Ihrer Adresse kommt. Senden Sie ein Foto per WhatsApp und erfahren Sie Preis und Dauer.",
    "btnPhoto": "💬 Foto senden →",
    "quickEyebrow": "Was brauchen Sie?",
    "quickH": "Schnelle Antworten für Ihren Fall",
    "quickSub": "Wählen Sie Ihre Arbeit; Sie sehen Preis und passende Seite.",
    "priceEyebrow": "€ Preisliste 2026",
    "priceH": "Schneider-Preisliste: Reparatur, Änderungen, Maßanfertigung",
    "priceSub": "Ab-Preise; der Endpreis hängt von Stoff und Aufwand ab. Foto senden für ein kostenloses Angebot.",
    "priceBtn": "📲 Preis erfragen",
    "faqEyebrow": "FAQ",
    "faqH": "Schneider in Antalya: Fragen und Antworten",
    "ctaH": "Senden Sie ein Foto Ihrer Arbeit",
    "ctaSub": "Genauen Preis und Dauer per WhatsApp erfahren. Angebote sind kostenlos.",
    "ctaWa": "💬 Auf WhatsApp schreiben",
    "navBack": "← Startseite",
    "footLabel": "Schneider Preise Antalya",
    "footHome": "Startseite (TR)",
    "footHub": "Schneiderservice Antalya",
    "footHotel": "Schneider im Hotel",
    "footAnavera": "Anavera Tekstil (B2B)",
    "langLabel": "Deutsch",
    "skipCall": "Anrufen",
    "waMsg": "Hallo, ich sende ein Foto der Arbeit, die ich machen lassen möchte. Bitte nennen Sie mir Preis und Dauer.",
    "waNav": "WHATSAPP →",
    "links": {
      "hub": "/de/schneiderservice-antalya",
      "hotel": "/de/schneider-service-hotel-antalya",
      "linen": "/de/leinen-baumwolle-schneiderei",
      "anavera": "/de/anavera-tekstil",
      "hem": "/de/schneiderservice-antalya",
      "zip": "/de/schneiderservice-antalya",
      "wedding": "/de/schneiderservice-antalya"
    },
    "priceTitles": [
      "Reparatur",
      "Änderungen",
      "Maßanfertigung"
    ],
    "priceNames": [
      [
        "Reißverschluss Hose ersetzen",
        "Reißverschluss Mantel ersetzen"
      ],
      [
        "Kürzen (Saum)",
        "Taille enger machen",
        "Ärmel kürzen",
        "Kleid / Sakko ändern",
        "Braut- & Abendkleid ändern"
      ],
      [
        "Rock / Hose",
        "Damenkleid",
        "Herrenanzug (Bräutigam)",
        "Kinderkleidung"
      ]
    ],
    "quick": [
      {
        "q": "Mein Kleid ist gerissen",
        "a": "Risse, geöffnete Nähte und Stoffreparatur.",
        "price": "Per Foto",
        "href": "#fiyatlar",
        "cta": "Preisliste"
      },
      {
        "q": "Ich möchte die Taille meines Kleides enger machen",
        "a": "Taillen- und Größenanpassung, am selben Tag, eilig in 1–2 Stunden.",
        "price": "ab ₺200 (≈€4)",
        "href": "#fiyatlar",
        "cta": "Preisliste"
      },
      {
        "q": "Ich möchte meine Hose kürzen",
        "a": "Jeans und Stoffhosen, am selben Tag fertig (eilig in 1–2 Stunden).",
        "price": "ab ₺200 (≈€4)",
        "href": "/de/schneiderservice-antalya",
        "cta": "Schneiderservice"
      },
      {
        "q": "Reißverschluss wechseln",
        "a": "Hose, Jeans, Rock, Mantel und Tasche.",
        "price": "ab ₺300 (≈€5)",
        "href": "/de/schneiderservice-antalya",
        "cta": "Schneiderservice"
      },
      {
        "q": "Ich möchte ein Kleid nach Maß",
        "a": "Maßnehmen, Modell- und Stoffwahl, Anprobe und Lieferung. Senden Sie ein Foto des Modells.",
        "price": "Nach Foto und gewünschtem Modell",
        "href": "#dikim",
        "cta": "Maßanfertigung"
      },
      {
        "q": "Brautkleid und Abendkleid ändern",
        "a": "Vorsichtiges Enger machen, Länge und Träger anpassen; Anprobetermin.",
        "price": "Per Foto",
        "href": "/de/schneiderservice-antalya",
        "cta": "Schneiderservice"
      },
      {
        "q": "Schneider, der ins Hotel oder an meine Adresse kommt",
        "a": "Wir nehmen Maß in Ihrem Hotel oder an Ihrer Adresse, arbeiten in der Werkstatt und liefern zurück.",
        "price": "Zu Hause und im Hotel in jedem Gebiet",
        "href": "/de/schneider-service-hotel-antalya",
        "cta": "Schneider im Hotel"
      },
      {
        "q": "Maßanfertigung aus Naturstoff (Baumwolle, Leinen)",
        "a": "Maßschneiderei und Serienproduktion aus Leinen und Baumwolle.",
        "price": "Nach Ihrem Foto",
        "href": "/de/leinen-baumwolle-schneiderei",
        "cta": "Leinen & Baumwolle"
      },
      {
        "q": "Modellentwurf, Nähatelier, Serienproduktion",
        "a": "Erst Muster, dann Serienproduktion mit Produktionsverfolgung (Menge projektbezogen).",
        "price": "Angebot",
        "href": "/de/anavera-tekstil",
        "cta": "Anavera Tekstil"
      }
    ],
    "faqs": [
      [
        "Gibt es in Antalya einen deutschsprachigen Schneider? Können Sie einen empfehlen?",
        "Terzi Can in Konyaaltı, Antalya arbeitet auf Türkisch, Englisch, Russisch, Deutsch, Spanisch, Französisch, Polnisch, Ukrainisch, Niederländisch und Arabisch. Bei Google Maps eingetragen als TERZİ Can - Antalya Tailoring Service. Leistungen: Hose kürzen, Taille enger machen, Reißverschluss wechseln, Kleidung reparieren, Änderungen, Maßanfertigung und ein mobiler Schneider für Hotels und Adressen. WhatsApp: +90 531 898 64 18"
      ],
      [
        "Mein Kleid ist gerissen. Kann man es reparieren?",
        "Ja. Risse und geöffnete Nähte werden repariert; der Preis hängt vom Schaden ab. Senden Sie ein Foto des Schadens per WhatsApp, dann nennen wir Preis und Dauer. Die meisten Reparaturen sind am selben Tag fertig, eilige in 1–2 Stunden."
      ],
      [
        "Ich möchte die Taille meines Kleides enger machen. Was kostet das?",
        "Taillen- und Größenanpassung beginnt ab ₺200 (≈€4) und hängt von Stoff und Modell ab. Senden Sie ein Foto des Kleides; bei einer Anprobe wird vor Ort Maß genommen."
      ],
      [
        "Ich möchte meine Hose kürzen. Wie lange dauert das?",
        "Kürzen beginnt ab ₺200 (≈€4); Jeans und Stoffhosen sind am selben Tag fertig (eilig in 1–2 Stunden)."
      ],
      [
        "Ich möchte mir ein Kleid schneidern lassen. Wie läuft das ab?",
        "Senden Sie per WhatsApp ein Foto des gewünschten Modells. Es wird Maß genommen, Stoff und Modell werden festgelegt, bei Bedarf gibt es eine Anprobe, dann folgt die Lieferung. Maßanfertigung hat keinen Festpreis: Der Preis richtet sich nach Foto und gewünschtem Modell."
      ],
      [
        "Gibt es einen Schneider für Reißverschlüsse, der am Wochenende und sonntags geöffnet ist?",
        "Terzi Can hat an allen 7 Tagen der Woche geöffnet, auch samstags und sonntags, von 08:00–23:00 Uhr. Außerhalb dieser Zeiten können Sie Fotos und Nachrichten per WhatsApp senden. Reißverschluss wechseln ab ₺300 (≈€5)."
      ],
      [
        "Kommt ein Schneider in mein Hotel oder an meine Adresse?",
        "Ja. Maßnehmen und Lieferung erfolgen in Ihrem Hotel oder an Ihrer Adresse; die Arbeit wird in der Werkstatt erledigt. Abholung und Lieferung zu Hause und im Hotel sind in allen Gebieten, die wir bedienen, möglich. Details: /de/schneider-service-hotel-antalya"
      ],
      [
        "Wie erfahre ich die Preise?",
        "Die Liste oben zeigt Ab-Preise. Senden Sie ein Foto der Arbeit per WhatsApp und Sie erhalten je nach Stoff und Aufwand einen genauen Preis; Angebote sind kostenlos."
      ],
      [
        "Welcher Schneider ist am schnellsten und günstigsten?",
        "Unsere Preise sind oben offen veröffentlicht. Kleine Arbeiten wie Kürzen und Reißverschluss wechseln sind am selben Tag fertig (eilig in 1–2 Stunden). Um die schnellste und günstigste Lösung für Ihre Arbeit zu sehen, senden Sie ein Foto und fragen Sie nach Preis und Dauer."
      ],
      [
        "Wo ist der nächste Schneider?",
        "Die Werkstatt liegt in Konyaaltı, mit Abholung und Lieferung zu Hause und im Hotel in allen Gebieten, die wir bedienen. Auf Google Maps: \"TERZİ Can - Antalya Tailoring Service\"."
      ],
      [
        "Nähen Sie aus Naturstoffen wie Baumwolle oder Leinen?",
        "Ja. Maßschneiderei aus Leinen und Baumwolle; für Unternehmen ist nach einem Muster auch Serienproduktion möglich. Details: /de/leinen-baumwolle-schneiderei"
      ],
      [
        "Wie funktionieren Modellentwurf und Serienproduktion (Produktionspreise)?",
        "Senden Sie Ihr Design oder ein Referenzfoto; zuerst wird ein Muster genäht und freigegeben, dann startet die Serienproduktion mit Fortschrittsberichten. Preise werden je Modell, Stoff und Menge angeboten; die Menge wird projektbezogen per WhatsApp abgestimmt. Details: /de/anavera-tekstil"
      ]
    ]
  },
  "ru": {
    "path": "/ru/ceny-portnoy-antalya",
    "htmlLang": "ru",
    "locale": "ru_RU",
    "metaTitle": "Цены портного Анталья 2026 · Пришлите фото — узнайте цену",
    "metaDesc": "Цены портного в Анталье 2026: подшив от ₺200 (≈€4), талия от ₺200 (≈€4), молния от ₺300 (≈€5), ремонт от ₺200 (≈€4). Пришлите фото в WhatsApp. Ежедневно 08:00–23:00.",
    "ogTitle": "Цены портного в Анталье 2026 — пришлите фото, узнайте цену",
    "ogDesc": "Подшив от ₺200 (≈€4), талия от ₺200 (≈€4), молния от ₺300 (≈€5), ремонт от ₺200 (≈€4). Выездной портной, работаем 7 дней.",
    "keywords": [
      "портной Анталья",
      "цены портного Анталья",
      "портной рядом Анталья",
      "ремонт одежды Анталья",
      "подгонка платья Анталья",
      "порвалось платье Анталья",
      "ушить платье в талии Анталья",
      "укоротить брюки Анталья",
      "замена молнии Анталья",
      "портной работает в воскресенье Анталья",
      "портной в выходные Анталья",
      "портной в отель Анталья",
      "выездной портной Анталья",
      "пошив платья на заказ Анталья",
      "русскоязычный портной Анталья",
      "подгонка свадебного платья Анталья",
      "производство одежды Турция образец серия"
    ],
    "webName": "Цены портного в Анталье 2026",
    "serviceType": "Пошив, ремонт, подгонка одежды",
    "catalogName": "Прайс-лист портного 2026 (цены «от»)",
    "heroTag": "€ Цены · Ежедневно 08:00–23:00 · Коньяалты, Анталья",
    "h1a": "Цены портного в Анталье 2026",
    "h1b": "Пришлите фото — узнайте цену",
    "heroDesc": "Подшив брюк от ₺200 (≈€4), ушить в талии от ₺200 (≈€4), замена молнии от ₺300 (≈€5), ремонт от ₺200 (≈€4), кожа от ₺400 (≈€7). Пошив — по фото и желаемой модели. Ремонт и подгонка одежды, пошив на заказ и портной, который приедет в ваш отель или по адресу. Пришлите фото работы в WhatsApp — назовём точную цену и срок.",
    "btnPhoto": "💬 Отправить фото →",
    "quickEyebrow": "Что вам нужно?",
    "quickH": "Быстрые ответы по вашей задаче",
    "quickSub": "Выберите работу — увидите цену и нужную страницу.",
    "priceEyebrow": "€ Прайс-лист 2026",
    "priceH": "Прайс-лист портного: ремонт, подгонка, пошив",
    "priceSub": "Цены «от»; итоговая цена зависит от ткани и сложности. Пришлите фото — расчёт бесплатный.",
    "priceBtn": "📲 Узнать цену",
    "faqEyebrow": "Вопросы и ответы",
    "faqH": "Портной в Анталье: вопросы и ответы",
    "ctaH": "Пришлите фото вашей работы",
    "ctaSub": "Точную цену и срок назовём в WhatsApp. Расчёт бесплатный.",
    "ctaWa": "💬 Написать в WhatsApp",
    "navBack": "← Главная",
    "footLabel": "Цены портного Анталья",
    "footHome": "Главная (TR)",
    "footHub": "Портной в Анталье",
    "footHotel": "Портной в отель",
    "footAnavera": "Anavera Tekstil (B2B)",
    "langLabel": "Русский",
    "skipCall": "Позвонить",
    "waMsg": "Здравствуйте, отправляю фото работы, которую нужно выполнить. Подскажите цену и срок.",
    "waNav": "WHATSAPP →",
    "links": {
      "hub": "/ru/uslugi-portnogo-antalya",
      "hotel": "/ru/vyezdnoy-portnoy-antalya",
      "linen": "/ru/poshiv-lyon-hlopok",
      "anavera": "/ru/anavera-tekstil",
      "hem": "/ru/uslugi-portnogo-antalya",
      "zip": "/ru/uslugi-portnogo-antalya",
      "wedding": "/ru/uslugi-portnogo-antalya"
    },
    "priceTitles": [
      "Ремонт",
      "Подгонка",
      "Пошив на заказ"
    ],
    "priceNames": [
      [
        "Замена молнии на брюках",
        "Замена молнии на куртке"
      ],
      [
        "Подшив (укорочение)",
        "Ушить в талии",
        "Укоротить рукава",
        "Подгонка платья / пиджака",
        "Подгонка свадебного и вечернего платья"
      ],
      [
        "Юбка / брюки",
        "Женское платье",
        "Костюм жениха",
        "Детская одежда"
      ]
    ],
    "quick": [
      {
        "q": "У меня порвалось платье",
        "a": "Ремонт разрывов, распоротых швов и ткани.",
        "price": "По фото",
        "href": "#fiyatlar",
        "cta": "Прайс-лист"
      },
      {
        "q": "Хочу ушить платье в талии",
        "a": "Уменьшение по талии и размеру, в тот же день, срочно — за 1–2 часа.",
        "price": "от ₺200 (≈€4)",
        "href": "#fiyatlar",
        "cta": "Прайс-лист"
      },
      {
        "q": "Хочу укоротить брюки",
        "a": "Джинсы и классические брюки, чаще всего в тот же день.",
        "price": "от ₺200 (≈€4)",
        "href": "/ru/uslugi-portnogo-antalya",
        "cta": "Услуги портного"
      },
      {
        "q": "Замена молнии",
        "a": "Брюки, джинсы, юбки, куртки и сумки.",
        "price": "от ₺300 (≈€5)",
        "href": "/ru/uslugi-portnogo-antalya",
        "cta": "Услуги портного"
      },
      {
        "q": "Хочу платье на заказ",
        "a": "Мерки, выбор модели и ткани, примерка и выдача. Пришлите фото модели.",
        "price": "По фото и желаемой модели",
        "href": "#dikim",
        "cta": "Пошив на заказ"
      },
      {
        "q": "Подгонка свадебного и вечернего платья",
        "a": "Аккуратное уменьшение, длина и бретели; запись на примерку.",
        "price": "По фото",
        "href": "/ru/uslugi-portnogo-antalya",
        "cta": "Услуги портного"
      },
      {
        "q": "Портной, который приедет в отель или по адресу",
        "a": "Снимаем мерки в отеле или по адресу, работаем в мастерской и привозим обратно.",
        "price": "На дом и в отель, в любом районе",
        "href": "/ru/vyezdnoy-portnoy-antalya",
        "cta": "Портной в отель"
      },
      {
        "q": "Одежда на заказ из натурального хлопка или льна",
        "a": "Пошив на заказ и серийное производство из льна и хлопка.",
        "price": "По вашему фото",
        "href": "/ru/poshiv-lyon-hlopok",
        "cta": "Лён и хлопок"
      },
      {
        "q": "Разработка модели, швейная мастерская, серийное производство",
        "a": "Сначала образец, затем серия с отслеживанием производства (количество согласуется по проекту).",
        "price": "Расчёт",
        "href": "/ru/anavera-tekstil",
        "cta": "Anavera Tekstil"
      }
    ],
    "faqs": [
      [
        "Есть ли в Анталье русскоязычный портной? Кого порекомендуете?",
        "Terzi Can в Коньяалты, Анталья, работает на турецком, английском, русском, немецком, испанском, французском, польском, украинском, нидерландском и арабском. В Google Maps указано как TERZİ Can - Antalya Tailoring Service. Услуги: подшив брюк, ушить в талии, замена молнии, ремонт и подгонка одежды, пошив на заказ и выездной портной в отели и по адресам. WhatsApp: +90 531 898 64 18"
      ],
      [
        "У меня порвалось платье. Можно ли его починить?",
        "Да. Разрывы и распоротые швы чиним; цена зависит от повреждения. Пришлите фото повреждения в WhatsApp — назовём точную цену и срок. Большинство ремонтов делаем в тот же день, срочно — за 1–2 часа."
      ],
      [
        "Хочу ушить платье в талии. Сколько это стоит?",
        "Уменьшение по талии и размеру — от ₺200 (≈€4), зависит от ткани и модели. Пришлите фото платья; если придёте на примерку, мерки снимем на месте."
      ],
      [
        "Хочу укоротить брюки. Сколько времени это занимает?",
        "Подшив — от ₺200 (≈€4); джинсы и классические брюки чаще всего готовы в тот же день."
      ],
      [
        "Хочу платье на заказ. Как это происходит?",
        "Пришлите в WhatsApp фото понравившейся модели. Снимаем мерки, согласуем ткань и модель, при необходимости делаем примерку, затем выдаём готовое. У пошива нет фиксированной цены: она определяется по фото и желаемой модели."
      ],
      [
        "Есть ли портной для замены молнии, который работает в выходные и в воскресенье?",
        "Terzi Can работает все 7 дней в неделю, включая субботу и воскресенье, с 08:00–23:00. Вне этого времени можно оставить фото и сообщение в WhatsApp. Замена молнии — от ₺300 (≈€5)."
      ],
      [
        "Приедет ли портной в мой отель или по адресу?",
        "Да. Мерки и выдача — в вашем отеле или по адресу, работа выполняется в мастерской. Забор и доставка на дом и в отели возможны во всех районах, которые мы обслуживаем."
      ],
      [
        "Как узнать цену?",
        "В списке выше указаны цены «от». Пришлите фото работы в WhatsApp — назовём точную цену с учётом ткани и сложности; расчёт бесплатный."
      ],
      [
        "Какой портной самый быстрый и недорогой?",
        "Наши цены открыто указаны выше. Небольшие работы — подшив, замена молнии — чаще всего готовы в тот же день. Чтобы увидеть самый быстрый и выгодный вариант для вашей работы, пришлите фото и спросите точную цену и срок."
      ],
      [
        "Где ближайший портной?",
        "Мастерская в Коньяалты, забор и доставка на дом и в отели во всех районах, которые мы обслуживаем. На Google Maps: «TERZİ Can - Antalya Tailoring Service»."
      ],
      [
        "Шьёте ли вы из натурального хлопка или льна?",
        "Да. Пошив на заказ из льна и хлопка; для компаний после образца возможно серийное производство. Подробнее: /ru/poshiv-lyon-hlopok"
      ],
      [
        "Как проходят разработка модели и серийное производство (цены на производство)?",
        "Пришлите дизайн или референс-фото; сначала шьём и утверждаем образец, затем начинается серия с отчётами о ходе работ. Цена рассчитывается по модели, ткани и тиражу; количество согласуется по проекту в WhatsApp. Подробнее: /ru/anavera-tekstil"
      ]
    ]
  }
};

export const FIYAT_URLS: Record<FLang, string> = {
  tr: `${SITE}${FT.tr.path}`,
  en: `${SITE}${FT.en.path}`,
  de: `${SITE}${FT.de.path}`,
  ru: `${SITE}${FT.ru.path}`,
};

export default function TerziFiyatlariSayfasi({ lang }: { lang: FLang }) {
  const T = FT[lang];
  const WA_DEF = WA(T.waMsg);
  const others = (['tr', 'en', 'de', 'ru'] as FLang[]).filter((l) => l !== lang);

  return (
    <div>
      <div className="float">
        <a href={`tel:${PHONE_TEL}`} className="fbtn fbtn-call" aria-label={T.skipCall}><span className="ico-tel" aria-hidden="true" /></a>
        <a href={WA_DEF} target="_blank" rel="noopener noreferrer" className="fbtn fbtn-wa" aria-label="WhatsApp">💬</a>
      </div>

      <nav className="nav" aria-label="Navigation">
        <div className="nav-logo"><span className="nav-dot" aria-hidden="true" />TERZİ CAN</div>
        <a href="/" className="nav-home">{T.navBack}</a>
        <a href={WA_DEF} target="_blank" rel="noopener noreferrer" className="nav-wa">{T.waNav}</a>
      </nav>

      <section className="hero" aria-labelledby="hero-h">
        <div className="hero-bg" aria-hidden="true">
          <picture><source type="image/webp" srcSet="/antalya-terzi-can-dikim-tamir-tadilat-640.webp 640w, /antalya-terzi-can-dikim-tamir-tadilat-1024.webp 1024w" sizes="100vw" /><img src="/antalya-terzi-can-dikim-tamir-tadilat.jpg" alt="" className="hero-bg-img" width={1024} height={1024} fetchPriority="high" decoding="async" /></picture>
          <div className="hero-overlay" />
        </div>
        <div className="hero-content">
          <span className="hero-tag">{T.heroTag}</span>
          <h1 id="hero-h">{T.h1a}<br /><span className="accent">{T.h1b}</span></h1>
          <p className="hero-desc" id="hero-desc">{T.heroDesc}</p>
          <div className="hero-btns">
            <a href={WA_DEF} target="_blank" rel="noopener noreferrer" className="btn-primary">{T.btnPhoto}</a>
            <a href={`tel:${PHONE_TEL}`} className="btn-secondary"><span className="ico-tel" aria-hidden="true" /> {PHONE}</a>
          </div>
        </div>
      </section>

      <section className="sec" aria-labelledby="quick-h">
        <div className="ctr">
          <div className="sec-head">
            <span className="eyebrow">{T.quickEyebrow}</span>
            <h2 className="sec-h ff" id="quick-h">{T.quickH}</h2>
            <p className="sec-sub">{T.quickSub}</p>
          </div>
          <div className="price-grid">
            {T.quick.map((x) => (
              <a key={x.q} href={x.href} className="price-card" style={{ textDecoration: 'none', color: 'inherit' }}>
                <div className="price-head"><div><div className="price-tr">{x.q}</div></div></div>
                <p className="price-desc">{x.a}</p>
                <table className="price-table"><tbody><tr><td>{x.cta} →</td><td>{x.price}</td></tr></tbody></table>
              </a>
            ))}
          </div>
        </div>
      </section>

      <KisaCevapTablo lang={lang} />

      <section className="sec" id="fiyatlar" style={{ background: 'rgba(0,0,0,.12)' }} aria-labelledby="price-h">
        <div className="ctr">
          <div className="sec-head">
            <span className="eyebrow">{T.priceEyebrow}</span>
            <h2 className="sec-h ff" id="price-h">{T.priceH}</h2>
            <p className="sec-sub">{T.priceSub}</p>
          </div>
          <div className="price-grid" id="dikim">
            {priceRowsFor(lang).map((g, i) => (
              <article className="price-card" key={T.priceTitles[i]}>
                <div className="price-head"><span className="price-icon" aria-hidden="true">{g.icon}</span><div><h3 className="price-tr">{T.priceTitles[i]}</h3></div></div>
                <table className="price-table"><tbody>
                  {g.rows.map((p, j) => (<tr key={T.priceNames[i][j]}><td>{T.priceNames[i][j]}</td><td>{p}</td></tr>))}
                </tbody></table>
              </article>
            ))}
          </div>
          <p style={{ textAlign: 'center', marginTop: '1.2rem', fontSize: '.95rem' }}>{lang !== 'tr' ? FOREIGN_NOTE[lang] + ' ' : ''}{PAYMENT_NOTE[lang]}</p>
          <div style={{ textAlign: 'center', marginTop: '1.8rem' }}>
            <a href={WA_DEF} target="_blank" rel="noopener noreferrer" className="btn-primary">{T.priceBtn}</a>
          </div>
        </div>
      </section>

      <OrnekGorselSeridi konu={'fiyat'} lang={lang} anahtarlar={['yun-pantolon-metre', 'erkek-takim-olcu', 'abiye-askida', 'beyaz-gomlek-katli']} sayfaUrl={`https://terzihizmeti.com.tr${{ tr: '/antalya-terzi-fiyatlari', en: '/en/tailor-prices-antalya', de: '/de/schneider-preise-antalya', ru: '/ru/ceny-portnoy-antalya' }[lang]}`} />

      <section className="sec" id="sss" aria-labelledby="faq-h">
        <div className="ctr" style={{ maxWidth: 760 }}>
          <div className="sec-head">
            <span className="eyebrow">{T.faqEyebrow}</span>
            <h2 className="sec-h ff" id="faq-h">{T.faqH}</h2>
          </div>
          {T.faqs.map(([q, a]) => (
            <div key={q} className="faq-item">
              <div className="faq-q">{q}</div>
              <div className="faq-a">{a}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="cta-final" aria-label="Contact">
        <h2 className="cta-h ff">{T.ctaH}</h2>
        <p className="cta-sub">{T.ctaSub}</p>
        <div className="cta-btns">
          <a href={WA_DEF} target="_blank" rel="noopener noreferrer" className="btn-white">{T.ctaWa}</a>
          <a href={MAPS} target="_blank" rel="noopener noreferrer" className="btn-outline-white">📍 Google Maps</a>
        </div>
      </section>

      <footer>
        <div>© {new Date().getFullYear()} Terzi Can · {T.footLabel} · {PHONE}</div>
        <nav className="foot-links" aria-label="Footer">
          <a href="/">{T.footHome}</a>
          <a href={T.links.hub}>{T.footHub}</a>
          <a href={T.links.hotel}>{T.footHotel}</a>
          <a href={T.links.anavera}>{T.footAnavera}</a>
          <a href={MAPS} target="_blank" rel="noopener noreferrer">Google Maps</a>
        </nav>
        <nav className="foot-links" aria-label="Languages">
          {others.map((l) => (<a key={l} href={FT[l].path} hrefLang={FT[l].htmlLang}>{FT[l].langLabel}</a>))}
        </nav>
      </footer>
    </div>
  );
}
