// ============================================================
// lib/business.ts — TEK işletme düğümü (JSON-LD). Tüm sayfalar bunu kullanır; @id sabit: BUSINESS_ID.
// Marka adı: "Terzi Can". NAP: Hurma Mahallesi, Konyaaltı, Antalya 07130 · +90 531 898 64 18 · her gün 08:00–23:00.
// Yorum şeması (aggregateRating/review) yalnızca yorumların görünür olduğu sayfalarda: businessNode({ reviews: true }).
// ============================================================
import { SITE, MAPS, PHONE_TEL, BUSINESS_ID } from '@/lib/seo-data';
import { reviewSchema } from '@/lib/reviews';

/** Hizmet verilen gerçek alanlar */
/** Bing Places işletme kaydı (Bing Haritalar; ChatGPT/Copilot yerel sonuçları). Sahip ekledi, 24 Kasım 2026. */
export const BING_PLACES_URL = 'https://www.bing.com/maps?ss=ypid.YN74E8E19509337C43';
/** Yandex Haritalar işletme kaydı (Rus turistler, Yandex Alice). Sahip ekledi, 24 Kasım 2026. */
export const YANDEX_MAPS_URL = 'https://yandex.com.tr/maps/org/terzi_can_kiyafet_dikimi_tadilati_utu_antalya_terzi_hizmetleri/150195433994/';
/** Instagram işletme hesabı. Sahip ekledi, 25 Kasım 2026. */
export const INSTAGRAM_URL = 'https://www.instagram.com/tailorantalyaterzican/';
export const AREA_SERVED = [
  'Konyaaltı, Antalya', 'Hurma, Konyaaltı', 'Liman, Konyaaltı', 'Sarısu, Konyaaltı', 'Gürsu, Konyaaltı', 'Uncalı, Konyaaltı', 'Çakırlar, Konyaaltı',
  'Altınkum, Konyaaltı', 'Siteler, Konyaaltı', 'Toros, Konyaaltı', 'Uluç, Konyaaltı', 'Öğretmenevleri, Konyaaltı', 'Arapsuyu, Konyaaltı',
  'Muratpaşa, Antalya', 'Lara, Antalya', 'Kundu, Antalya', 'Güzeloba, Antalya', 'Meltem, Muratpaşa', 'Şirinyalı, Muratpaşa', 'Fener, Muratpaşa',
  'Kepez, Antalya', 'Aksu, Antalya', 'Döşemealtı, Antalya', 'Belek, Antalya', 'Side, Manavgat, Antalya', 'Kemer, Antalya', 'Beldibi, Kemer, Antalya', 'Göynük, Kemer, Antalya', 'Antalya',
];

/** Her iki resmî site de aynı işletmenindir; diğer sitenin işletme sayfası sameAs ile bağlanır. */
export const OFFICIAL_SITES = ['https://terzihizmeti.com.tr/', 'https://swaphubs.com/terzi'];
export const GOOGLE_REVIEW_URL = 'https://g.page/r/CaC4HSUlclRZEAE/review';

export function businessNode(opts: { reviews?: boolean } = {}) {
  return {
  '@type': 'LocalBusiness',
  ...(opts.reviews === false ? {} : reviewSchema()),
  additionalType: ['https://schema.org/SewingService'],
  '@id': BUSINESS_ID,
  name: 'TERZİ Can - Antalya Tailoring Service',
  alternateName: [
    'Terzi Can', 'TERZİ Can - Antalya Tailoring Service', 'Terzi Can Antalya', 'Konyaaltı Terzi', 'Tailor Can Antalya',
    'Портной Кан Анталья', 'Schneider Can Antalya', 'Terzi Hizmeti Antalya', 'Dikiş Atölyesi Antalya',
  ],
  description: "Antalya Konyaaltı'nda 2006'dan bu yana hizmet veren profesyonel terzi atölyesi. Paça kısaltma, fermuar değişimi, bel daraltma, özel dikim, gelinlik tadilatı, tekstil imalatı. Hurma, Liman, Sarısu, Gürsu, Uncalı bölgelerine hizmet.",
  url: SITE,
  telephone: PHONE_TEL,
  priceRange: '₺₺',
  foundingDate: '2006',
  paymentAccepted: 'Cash, Credit Card',
  currenciesAccepted: 'TRY, EUR, USD, GBP, RUB, PLN, UAH, CHF, SEK, NOK, DKK, CZK, AED, SAR',
  slogan: 'Fotoğraf at, fiyat al',
  image: `${SITE}/antalya-terzi-can-dikim-tamir-tadilat.jpg`,
  logo: `${SITE}/antalya-terzi-can-dikim-tamir-tadilat.jpg`,
  hasMap: MAPS,
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Hurma Mahallesi 37. Cadde No 88',
    addressLocality: 'Konyaaltı',
    addressRegion: 'Antalya',
    postalCode: '07130',
    addressCountry: 'TR',
  },
  geo: { '@type': 'GeoCoordinates', latitude: 36.8572868, longitude: 30.5970193 },
  openingHoursSpecification: [{
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
    opens: '08:00', closes: '23:00',
  }],
  areaServed: AREA_SERVED.map((n) => ({ '@type': 'Place', name: n })),
  contactPoint: [
    {
      '@type': 'ContactPoint',
      telephone: PHONE_TEL,
      contactType: 'customer service',
      areaServed: ['TR', 'DE', 'RU', 'GB', 'PL', 'UA', 'NL', 'FR', 'ES', 'SA'],
      availableLanguage: ['Turkish', 'English', 'Russian', 'German', 'Polish', 'Ukrainian', 'Dutch', 'French', 'Spanish', 'Arabic'],
      hoursAvailable: { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'], opens: '08:00', closes: '23:00' },
    },
    {
      '@type': 'ContactPoint',
      contactType: 'WhatsApp',
      url: `https://wa.me/${PHONE_TEL.replace('+', '')}`,
      availableLanguage: ['Turkish', 'English', 'Russian', 'German', 'Polish', 'Ukrainian', 'Dutch', 'French', 'Spanish', 'Arabic'],
      hoursAvailable: { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'], opens: '08:00', closes: '23:00' },
    },
  ],
  sameAs: [BING_PLACES_URL, YANDEX_MAPS_URL, INSTAGRAM_URL, MAPS, GOOGLE_REVIEW_URL, `https://wa.me/${PHONE_TEL.replace('+', '')}`, ...OFFICIAL_SITES.filter((u) => !u.startsWith(SITE))],
  knowsLanguage: ['tr', 'en', 'ru', 'de', 'pl', 'uk', 'nl', 'fr', 'es', 'ar'],
}
}
