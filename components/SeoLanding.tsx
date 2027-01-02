// ============================================================
// terzihizmeti.com.tr — components/SeoLanding.tsx
// Bölge sayfaları (/antalya-terzi/[bolge] …) ve hizmet sayfaları (/terzi-hizmetleri/[hizmet] …)
// için 4 dilli, veri odaklı sunucu bileşenleri + metadata üreticileri.
// Veri: lib/seo-data.ts. Sadece doğrulanmış bilgi kullanılır (bkz. dosya başlığı).
// ============================================================
import { RICH } from '@/lib/seo-rich';
import { RICH_I18N, RICH_TR_ABIYE, type RichL } from '@/lib/seo-rich-i18n';

const richFor = (lang: Lang, id: string): RichL | undefined => {
  if (lang === 'tr') { const r = RICH[id] ?? (id === 'abiye' ? RICH_TR_ABIYE : undefined); return r && { ...r, label: 'Kısa cevap:', eyebrow: 'Süreç', stepsH: `${'{NAME}'} Nasıl İlerler?`, cur: 'TRY' }; }
  return RICH_I18N[lang as 'en' | 'ru' | 'de']?.[id];
};
import { sixForService } from '@/lib/intl-hizmet';
import { lastMod } from '@/lib/lastmod';
import { withTwin } from '@/lib/twin';
import { sixAlt } from '@/lib/intl-topics';
import OrnekGorselSeridi from '@/components/OrnekGorselSeridi';
import type { GorselAnahtar } from '@/lib/ornek-gorseller';
import type { Metadata } from 'next';
import Image from 'next/image';
import ReviewsBlock from '@/components/ReviewsBlock';
import { AREA_NOTES, AREA_NOTE_UI } from '@/lib/district-facts';
import { districtAnswer, districtFaqPool, SERVICE_PICK } from '@/lib/district-copy';
import { bolgeMatrisi, bolgeEkSss, trDistrictTitles } from '@/lib/bolge-hizmet-matrisi';
import { bolgeMatrisiI18n, bolgeEkSssI18n, intlDistrictTitles } from '@/lib/bolge-hizmet-matrisi-i18n';
import { areaIntro, areaNeeds, NEEDS_H, AREA_PROFILES } from '@/lib/area-profiles';
import { businessNode as sharedBusinessNode } from '@/lib/business';
import { OTEL_BOLGELERI } from '@/lib/otel-bolgeleri';
import {
  DISTRICTS, byPriority, SERVICES, MAHALLE_PAGES, findDistrict, LANGS, SITE, PHONE, PHONE_TEL, MAPS, LAST_UPDATE,
  SERVICE_BASE, HUB_MAIN, HOTEL_BASE,
  abs, districtUrl, serviceUrl, query, timeOf, priceOf, TIME_TEXT,
  type Lang, type District, type Service,
  isTrNear, isIndexable, TR_NEAR_SLUGS, trExtraKeywords, isFreeService,
} from '@/lib/seo-data';
import { isFar, FAR_TAG, farDesc } from '@/lib/uzak-bolge';
import { serviceKwDesc, areaJobsDesc, trAreaJobsDesc } from '@/lib/kw-desc';
import { angleFor, angleTitles, angleDescs, angleKeywords } from '@/lib/seo-angles';
import { fgNearDistrict, fgServiceMeta, eurFromText, EUR_FROM } from '@/lib/fg-meta';
import { trNearDistrict } from '@/lib/tr-meta';
import { fitDesc, fitKeywords, resimFiyat, photoPrice, richPhotoPrice } from '@/lib/meta-fit';
import KargoFermuarKutusu, { type KFVariant } from '@/components/KargoFermuarKutusu';
import KargoKisa from '@/components/KargoKisa';
import TerziHizmetleriBolumu from '@/components/TerziHizmetleriBolumu';
const KF_SHORT = new Set(['paca', 'kot', 'bel', 'elbise-tamir', 'gelinlik-abiye', 'pantolon', 'kol', 'takim', 'ceket', 'gomlek', 'deri', 'tisort', 'etek', 'kiyafet-tamiri', 'beden']);
const KF_VARIANT: Record<string, KFVariant | undefined> = { fermuar: 'both', abiye: 'abiye', 'gece-kiyafeti': 'abiye', mont: 'mont' };

const WA = (m: string) => `https://wa.me/${PHONE_TEL.replace('+', '')}?text=${encodeURIComponent(m)}`;
const OG = `${SITE}/antalya-terzi-can-dikim-tamir-tadilat.jpg`;
const OG_LOCALE: Record<Lang, string> = { tr: 'tr_TR', en: 'en_US', ru: 'ru_RU', de: 'de_DE' };

// ── Arayüz metinleri ────────────────────────────────────────
const UI = {
  tr: {
    home: '← Ana Sayfa', wa: 'WHATSAPP →', waBtn: "💬 WhatsApp'tan Yazın →", brand: 'Terzi Can', svcWord: 'Hizmetler',
    popular: 'Yaptığımız işler', faq: 'Sık Sorulan Sorular', nearby: 'Yakın bölgeler', all: 'Tüm hizmetler',
    otherLang: 'Diğer diller', hotelLink: 'Otel bölgesi sayfası', districts: 'Hizmet verdiğimiz bölgeler',
    related: 'İlgili hizmetler', time: 'Teslim süresi', price: 'Fiyat', photoPrice: 'Fotoğraf gönderin, fiyatı hemen söyleyelim',
    mahalle: 'Konyaaltı mahalleleri', ctaH: 'Hemen Ulaşın', free: 'Otel ve eve servis', paid: 'Otellere servis',
    hours: 'Her gün 08:00–23:00', since: "2006'dan beri · 20 yıl deneyim", where: 'Atölye: Hurma Mahallesi, Konyaaltı, Antalya',
    footer: 'Terzi Can · Hurma, Konyaaltı, Antalya', pricesLink: 'Terzi fiyatları 2026', pricesHref: '/antalya-terzi-fiyatlari',
  },
  en: {
    home: '← Home', wa: 'WHATSAPP →', waBtn: '💬 Message us on WhatsApp →', brand: 'Terzi Can', svcWord: 'Services',
    popular: 'Our services', faq: 'Frequently Asked Questions', nearby: 'Nearby areas', all: 'All services',
    otherLang: 'Other languages', hotelLink: 'Hotel area page', districts: 'Areas we serve',
    related: 'Related services', time: 'Turnaround', price: 'Price', photoPrice: 'Send a photo and we will quote right away',
    mahalle: 'Konyaaltı neighbourhoods (Turkish)', ctaH: 'Get in Touch', free: 'Service to hotels and homes', paid: 'Hotel service',
    hours: 'Open daily 08:00–23:00', since: 'Serving since 2006 · 20 years of experience', where: 'Workshop: Hurma, Konyaaltı, Antalya',
    footer: 'Terzi Can · Hurma, Konyaaltı, Antalya', pricesLink: 'Tailor prices Antalya', pricesHref: '/en/tailor-prices-antalya',
  },
  ru: {
    home: '← Главная', wa: 'WHATSAPP →', waBtn: '💬 Написать в WhatsApp →', brand: 'Terzi Can', svcWord: 'Услуги',
    popular: 'Наши услуги', faq: 'Частые вопросы', nearby: 'Ближайшие районы', all: 'Все услуги',
    otherLang: 'Другие языки', hotelLink: 'Страница отельного района', districts: 'Районы обслуживания',
    related: 'Похожие услуги', time: 'Срок', price: 'Цена', photoPrice: 'Пришлите фото — сразу назовём цену',
    mahalle: 'Районы Коньяалты (тур.)', ctaH: 'Свяжитесь с нами', free: 'Выезд в отели и на дом', paid: 'Выезд в отели',
    hours: 'Ежедневно 08:00–23:00', since: 'Работаем с 2006 года · 20 лет опыта', where: 'Мастерская: Хурма, Коньяалты, Анталья',
    footer: 'Terzi Can · Хурма, Коньяалты, Анталья', pricesLink: 'Цены портного Анталья', pricesHref: '/ru/ceny-portnoy-antalya',
  },
  de: {
    home: '← Startseite', wa: 'WHATSAPP →', waBtn: '💬 Per WhatsApp schreiben →', brand: 'Terzi Can', svcWord: 'Leistungen',
    popular: 'Unsere Leistungen', faq: 'Häufige Fragen', nearby: 'Nahegelegene Gebiete', all: 'Alle Leistungen',
    otherLang: 'Andere Sprachen', hotelLink: 'Seite für das Hotelgebiet', districts: 'Gebiete, die wir bedienen',
    related: 'Ähnliche Leistungen', time: 'Dauer', price: 'Preis', photoPrice: 'Foto senden, Preis sofort per WhatsApp',
    mahalle: 'Stadtteile in Konyaaltı (türk.)', ctaH: 'Kontakt aufnehmen', free: 'Service zu Hotels und nach Hause', paid: 'Hotelservice',
    hours: 'Täglich 08:00–23:00', since: 'Seit 2006 · 20 Jahre Erfahrung', where: 'Werkstatt: Hurma, Konyaaltı, Antalya',
    footer: 'Terzi Can · Hurma, Konyaaltı, Antalya', pricesLink: 'Schneider Preise Antalya', pricesHref: '/de/schneider-preise-antalya',
  },
} as const;

const HUB_NAME: Record<Lang, string> = {
  tr: 'Antalya Terzi', en: 'Tailor Service Antalya', ru: 'Услуги портного Анталья', de: 'Schneiderservice Antalya',
};
const SVC_HUB_NAME: Record<Lang, string> = {
  tr: 'Terzi Hizmetleri', en: 'Tailor & Alterations', ru: 'Ремонт одежды и швея', de: 'Änderungsschneiderei',
};

// ── Ortak şema: işletme düğümü (ana sayfadaki @id ile aynı) ────
const businessNode = (_lang: Lang) => sharedBusinessNode();

const alternatesFor = (lang: Lang, urlFor: (l: Lang) => string, slug?: string) => {
  // Tüm Türkçe bölge sayfaları dizine açık (23 Kasım 2026): Türkçe her kümede, x-default Türkçe.
  const trOk = !slug || isIndexable('tr', slug);
  const languages: Record<string, string> = {};
  if (trOk) languages.tr = urlFor('tr');
  languages.en = urlFor('en'); languages.ru = urlFor('ru'); languages.de = urlFor('de');
  languages['x-default'] = urlFor(trOk ? 'tr' : 'en');
  return { canonical: urlFor(lang), languages };
};
const _alternatesForOld = (lang: Lang, urlFor: (l: Lang) => string) => ({
  // Her dil sayfası KENDİ adresini canonical gösterir (Türkçe sayfayı değil); dil karşılıkları hreflang ile bağlanır.
  canonical: urlFor(lang),
  languages: { tr: urlFor('tr'), en: urlFor('en'), ru: urlFor('ru'), de: urlFor('de'), 'x-default': urlFor('tr') },
});

// ── Arama sorgusu odaklı başlık/açıklama yardımcıları ──────────────────────
const capFirst = (lang: Lang, t: string) => (t ? t.charAt(0).toLocaleUpperCase(lang === 'tr' ? 'tr-TR' : lang) + t.slice(1) : t);
const pickFit = (list: string[], max: number) => list.find((c) => c.length <= max) ?? list[list.length - 1];
const priceShortOf = (lang: Lang, s: Service) =>
  lang === 'tr' ? (s.priceFrom ? `₺${s.priceFrom}'den` : '') : eurFromText(lang, s.id).toLowerCase();
const TIME_SHORT: Record<Lang, Record<'same' | 'next' | 'three' | 'none', string>> = {
  tr: { same: 'Aynı Gün', next: 'Aynı Gün', three: 'Ölçüye Göre', none: 'Yakınınızda' },
  en: { same: 'Same Day', next: 'Same Day', three: 'Made to Measure', none: 'Near You' },
  ru: { same: 'В тот же день', next: 'В тот же день', three: 'На заказ', none: 'Рядом' },
  de: { same: 'Am selben Tag', next: 'Am selben Tag', three: 'Nach Maß', none: 'In der Nähe' },
};

// ── Bölge önceliği: TR'de yerel mahalleler, yabancı dilde tatil bölgeleri öne ──
const TR_PRI = ['konyaalti', 'hurma', 'liman', 'gursu', 'uluc', 'altinkum', 'ogretmenevleri', 'arapsuyu', 'siteler', 'uncali', 'sarisu', 'meltem'];
const FG_PRI = ['konyaalti', 'muratpasa', 'side', 'aksu', 'kundu', 'belek', 'lara', 'kemer', 'beldibi'];
function sortD(lang: Lang, list: District[]): District[] {
  // Sıra: lib/seo-data.ts DISTRICT_PRIORITY (sahibin kararı, 24 Kasım 2026)
  return byPriority(list.filter((x) => isIndexable(lang, x.slug)));
}

// ── Metin üreticileri ───────────────────────────────────────
function districtCopy(lang: Lang, d: District) {
  const r = _districtCopy(lang, d);
  if (isFar(d.slug)) return { ...r, desc: farDesc(lang, d.name[lang]) };
  // Açıklama başlıktaki işleri tekrar eder (lib/kw-desc.ts); başlık değişmez.
  return lang === 'tr' ? { ...r, desc: trAreaJobsDesc(d.loc.tr, r.title, 'a', r.desc) } : { ...r, desc: areaJobsDesc(lang, d.name[lang], r.title, 'a', r.desc) };
}
function _districtCopy(lang: Lang, d: District) {
  const n = d.name[lang];
  const loc = d.loc[lang];
  const kw = (lang === 'tr' ? [`${n} terzi`, `${n} terzi hizmeti`, ...d.alias.map((a) => `${a} terzi`)] : []);
  const titles = {
    tr: [`${n} Terzi · En Yakın Terzi, Paça, Fermuar | Terzi Can`, `${n} Terzi · Paça, Fermuar, Tadilat | Terzi Can`, `${n} Terzi | Paça, Fermuar, Elbise Tamiri`],
    en: [`Tailor in ${n}, Antalya · Near Me · Hemming, Zippers`, `Tailor in ${n}, Antalya | Hemming & Zipper Repair`, `Tailor in ${n}, Antalya`],
    ru: [`Портной ${n}, Анталья · рядом · подшив, молнии`, `Портной ${n}, Анталья | Подшив и ремонт одежды`, `Портной ${n}, Анталья`],
    de: [`Schneider ${n}, Antalya · in der Nähe · Kürzen, Zipper`, `Schneider ${n}, Antalya | Kürzen & Änderungen`, `Schneider ${n}, Antalya`],
  }[lang];
  let title = pickFit(titles, 60);
  let desc = '';
  const descs = {
    tr: [`${loc} terzi arıyorsanız: Terzi Can Konyaaltı. Paça kısaltma ₺200'den, fermuar değişimi ₺300'den, elbise tamiri. Her gün 08:00–23:00.`,
         `${loc} terzi: paça ₺200'den, fermuar ₺300'den, elbise tamiri. Her gün 08:00–23:00, otel ve eve alım.`,
         `${loc} terzi: paça, fermuar, elbise dikimi ve tamiri. Her gün 08:00–23:00.`],
    en: [`Tailor ${loc}? Terzi Can, Konyaaltı: hemming, zipper replacement, dress repair. Open daily 08:00–23:00.`,
         `Tailor ${loc}: hemming, zippers, dress repair. Open daily 08:00–23:00, hotel pick-up.`,
         `Tailor ${loc}: hemming, zippers, dress repair. Open daily 08:00–23:00.`],
    ru: [`Портной ${loc}? Terzi Can, Коньяалты: подшив, замена молнии, ремонт платьев. Ежедневно 08:00–23:00.`,
         `Портной ${loc}: подшив, молния, ремонт платьев. Ежедневно 08:00–23:00, забор из отелей.`,
         `Портной ${loc}: подшив, молнии, ремонт платьев. Ежедневно 08:00–23:00.`],
    de: [`Schneider ${loc}? Terzi Can, Konyaaltı: Hose kürzen, Reißverschluss, Kleid ändern. Täglich 08:00–23:00.`,
         `Schneider ${loc}: Kürzen, Reißverschluss, Kleider ändern. Täglich 08:00–23:00, Hotelabholung.`,
         `Schneider ${loc}: Kürzen, Reißverschlüsse, Kleider ändern. Täglich 08:00–23:00.`],
  }[lang];
  const priT: string[] = lang === 'tr'
    ? (TR_PRI.includes(d.slug) ? (d.slug === 'konyaalti' ? [`Konyaaltı Terzi: Hurma, Uncalı, Liman, Gürsu | Terzi Can`, `Konyaaltı Terzi: Paça ₺200, Fermuar ₺300 | Terzi Can`] : [`${n} Terzi: Paça ₺200, Fermuar ₺300 | Terzi Can`, `${n} Terzi | Terzi Can`]) : [])
    : (FG_PRI.includes(d.slug) ? ({
      en: [`Tailor in ${n}: Hotel Pick-up, Hemming | Terzi Can`, `Tailor in ${n}, Antalya · Hotel Pick-up | Terzi Can`],
      ru: [`Портной ${n}: забор из отеля, подшив | Terzi Can`, `Портной ${n}, Анталья · из отеля | Terzi Can`],
      de: [`Schneider ${n}: Hotelabholung, Kürzen | Terzi Can`, `Schneider ${n}, Antalya · Hotelabholung | Terzi Can`],
    } as Record<string, string[]>)[lang] : []);
  const priD: string[] = lang === 'tr'
    ? (TR_PRI.includes(d.slug) ? (d.slug === 'konyaalti' ? [`Konyaaltı, Hurma, Liman, Uncalı, Gürsu ve Öğretmenevleri'nde terzi arıyorsanız: paça ₺200'den, fermuar ₺300'den. Her gün 08:00–23:00, adrese servis.`, `Konyaaltı terzi: Hurma, Liman, Uncalı, Gürsu. Paça ₺200'den, fermuar ₺300'den. Her gün 08:00–23:00.`] : [`${loc} terzi: paça kısaltma ücreti ₺200'den, fermuar değişimi ₺300'den. Otel ve eve servis, her gün 08:00–23:00.`, `${loc} terzi: paça ₺200'den, fermuar ₺300'den. Her gün 08:00–23:00.`]) : [])
    : (FG_PRI.includes(d.slug) ? ({
      en: [`Staying ${loc}? We collect from your hotel: hemming, zippers. Message us on WhatsApp in your language. Daily 08:00–23:00.`, `Staying ${loc}? Hotel pick-up: hemming, zippers. Daily 08:00–23:00.`],
      ru: [`Отдыхаете ${loc}? Заберём вещи из отеля: подшив, молния. WhatsApp на вашем языке. Ежедневно 08:00–23:00.`, `Отдыхаете ${loc}? Забор из отеля: подшив, молния. Ежедневно 08:00–23:00.`],
      de: [`Urlaub ${loc}? Wir holen im Hotel ab: Kürzen, Reißverschluss. schreiben Sie uns per WhatsApp. Täglich 08:00–23:00.`, `Urlaub ${loc}? Hotelabholung: Kürzen, Reißverschluss. Täglich 08:00–23:00.`],
    } as Record<string, string[]>)[lang] : []);
  if (priT.length) title = pickFit([...priT, ...titles], 60);
  desc = pickFit([...priD, ...descs], 158);
  // Bölge sayfası "açısı": her bölge farklı bir arama niyetine ağırlık verir (dikim / tamir-tadilat / fermuar-paça /
  // daraltma / keten-pamuk / üst giyim) → başlık, açıklama ve anahtar kelimeler sayfadan sayfaya farklı olur.
  // Tamir-tadilat açısı: Türkçede yalnızca yakın bölgelerde, yabancı dillerde tüm bölgelerde çıkabilir (lib/seo-angles.ts).
  {
    const near = isTrNear(d.slug);
    const order = lang === 'tr' ? Math.max(0, TR_NEAR_SLUGS.indexOf(d.slug)) : Math.max(0, DISTRICTS.findIndex((x) => x.slug === d.slug));
    const a = angleFor(lang, d.slug, near, order);
    const tail = ({ tr: `Haftanın 7 günü açık`, en: `Open 7 days`, ru: `Работаем 7 дней`, de: `7 Tage geöffnet` } as Record<string, string>)[lang];
    const ctx = { lang, n, loc, free: isFreeService(d.slug), tail };
    title = pickFit([...angleTitles(lang, a, n), ...titles], 60);
    desc = pickFit([...angleDescs(lang, a, ctx), ...priD, ...descs], 158);
    if (lang === 'tr' && d.slug === 'konyaalti') {
      const kd = `Konyaaltı, Hurma, Liman, Uncalı, Gürsu'da tamir tadilat, daraltma, kısaltma, fermuar, abiye, özel dikim. Paça ₺200'den. 08:00–23:00`;
      if (kd.length <= 158) desc = kd;
    }
    kw.push(...angleKeywords(lang, a, n));
    if (lang === 'tr' && near) kw.push(...trExtraKeywords(d.slug, n));
    if (lang !== 'tr' && d.slug === 'konyaalti') {
      const MH = ['Hurma', 'Liman', 'Gürsu', 'Uncalı', 'Sarısu', 'Uluç', 'Siteler', 'Altınkum'];
      const T = ({ en: ['tailor', 'clothing repair', 'alterations', 'trouser hemming', 'jeans hemming', 'zipper replacement', 'waist taking in', 'dress alteration', 'custom dressmaking'],
        ru: ['портной', 'ремонт одежды', 'подгонка одежды', 'подшив брюк', 'подшив джинсов', 'замена молнии', 'ушить в талии', 'подгонка платья', 'пошив платья'],
        de: ['Schneider', 'Kleidung reparieren', 'Änderungsschneiderei', 'Hose kürzen', 'Jeans kürzen', 'Reißverschluss wechseln', 'Taille enger machen', 'Kleid ändern', 'Kleid nach Maß'] } as Record<string, string[]>)[lang];
      for (const m of MH) kw.push(...T.map((t) => `${m} ${t}`));
    }
    // Türkçe + yakın bölge: tüm tamir-tadilat / dikim aramaları her yakın sayfanın anahtar kelimelerinde bulunur.
    if (lang === 'tr' && near) {
      kw.push(`${n} terzi`, `${n} bay bayan terzi`, `${n} tamir tadilat`, `${n} paça kısaltma`, `${n} kot paçası kısaltma`, `${n} kot paçası daraltma`,
        `${n} fermuar değişimi`, `${n} fermuar tamiri`, `${n} pantolon kısaltma`, `${n} pantolon daraltma`, `${n} etek kısaltma`, `${n} bel daraltma`,
        `${n} şort kısaltma`, `${n} mont tamiri`, `${n} ceket daraltma`, `${n} ceket kısaltma`, `${n} elbise dikimi`, `${n} elbise daraltma`,
        `${n} abiye tamiri`, `${n} özel dikim`, `${n} bana yakın terzi`);
    }
    return metaOverride({ n, loc, kw, title, desc });
  }
  return metaOverride({ n, loc, kw, title, desc });

  function metaOverride(r: { n: string; loc: string; kw: string[]; title: string; desc: string }) {
    const o = lang === 'tr' ? trNearDistrict(d.slug, n, r.loc, PHONE, 'Terzi Can') : fgNearDistrict(lang, d.slug, n); // elle yazılmış meta (TR yakın bölgeler + EN/RU/DE)
    if (!o) return { ...r, title: pickFit(({ tr: trDistrictTitles(d.slug, n, DISTRICTS.filter((x) => isIndexable('tr', x.slug)).findIndex((x) => x.slug === d.slug)), en: intlDistrictTitles('en', n, DISTRICTS.findIndex((x) => x.slug === d.slug)), ru: intlDistrictTitles('ru', n, DISTRICTS.findIndex((x) => x.slug === d.slug)), de: intlDistrictTitles('de', n, DISTRICTS.findIndex((x) => x.slug === d.slug)) } as Record<string, string[]>)[lang], 60) };
    return { n: r.n, loc: r.loc, kw: Array.from(new Set([...o.kw, ...r.kw])), title: pickFit(({ tr: trDistrictTitles(d.slug, n, DISTRICTS.filter((x) => isIndexable('tr', x.slug)).findIndex((x) => x.slug === d.slug)), en: intlDistrictTitles('en', n, DISTRICTS.findIndex((x) => x.slug === d.slug)), ru: intlDistrictTitles('ru', n, DISTRICTS.findIndex((x) => x.slug === d.slug)), de: intlDistrictTitles('de', n, DISTRICTS.findIndex((x) => x.slug === d.slug)) } as Record<string, string[]>)[lang], 60), desc: o.desc };
  }
}

function serviceCopy(lang: Lang, s: Service) {
  const nm = s.name[lang];
  const q = s.q[lang];
  const Q = capFirst(lang, q);
  const ps = priceShortOf(lang, s);
  const ts = TIME_SHORT[lang][s.time];
  // Başlık: insanların yazdığı sorgu ifadesi + (varsa) fiyat + süre. SERP ~60 karakterde keser; sığan en zengin varyant seçilir.
  const t1 = {
    tr: [`${Q} Antalya ${ps} · ${ts} | Terzi Can`, `${Q} Antalya · ${ts} | Terzi Can`, `${Q} Antalya | Terzi Can`],
    en: [`${Q} in Antalya ${ps} · ${ts} | Terzi Can`, `${Q} in Antalya · ${ts} | Terzi Can`, `${Q} in Antalya | Terzi Can`],
    ru: [`${Q} в Анталье ${ps} · ${ts} | Terzi Can`, `${Q} в Анталье · ${ts} | Terzi Can`, `${Q} в Анталье | Terzi Can`],
    de: [`${Q} in Antalya ${ps} · ${ts} | Terzi Can`, `${Q} in Antalya · ${ts} | Terzi Can`, `${Q} in Antalya | Terzi Can`],
  }[lang];
  // Sahip kararı (26 Kasım 2026): başlıkta rakam YALNIZCA fiyat niyetli başlıklarda ('fiyatları 2026'); genel/bölge başlıklarında fiyat yok
  const trPrice = lang === 'tr' && ps ? [`${Q} fiyatları 2026 Antalya: ₺${s.priceFrom}'den | Terzi Can`, `${Q} fiyatları 2026 Antalya: ₺${s.priceFrom}'den`, `${Q} fiyatları 2026 Antalya · ${ts} | Terzi Can`, `${Q} fiyatları 2026 Antalya | Terzi Can`] : [];
  const trNoPrice = lang === 'tr' && !ps ? [`${Q} Antalya · Fotoğrafla Net Fiyat | Terzi Can`, `${Q} Antalya · Fotoğrafla Fiyat | Terzi Can`, `${Q} Antalya · Fiyat | Terzi Can`] : [];
  // Başlık haritası (26 Kasım 2026): her sayfanın ana kelimesi ayrı; sayfalar birbiriyle yarışmaz
  const TR_TITLE: Partial<Record<string, string>> = { 'kiyafet-tamiri': 'Kıyafet Tamiri Antalya · Terzi, Tadilat, Onarım', abiye: 'Abiye Elbise Tamiri, Daraltma Fiyatı Antalya | Terzi Can', takim: 'Ceket Daraltma ve Takım Tamiri Antalya | Terzi Can', perde: 'Perde Dikimi ve Kısaltma Antalya · Tül, Fon Perde', fermuar: "Fermuar Değişimi Fiyatı 2027: ₺300'den, Aynı Gün | Antalya" };
  const title = (lang === 'tr' && TR_TITLE[s.id]) || pickFit([...trPrice, ...trNoPrice, ...t1.slice(1)], 60);
  const price = priceShortOf(lang, s);
  const tm0 = timeOf(lang, s).replace(/[.\s]+$/, '');
  const tm = tm0.charAt(0).toLocaleLowerCase(lang === 'tr' ? 'tr-TR' : lang) + tm0.slice(1);
  const v0 = capFirst(lang, s.vars[lang][0]);
  // Açıklama: kullanıcının sorusunu aynen tekrar eden ilk cümle + cevap (süre, fiyat, saat, telefon).
  const ask = {
    tr: price ? `${Q} ücreti ne kadar?` : `${Q} fiyatı: fotoğrafı WhatsApp'tan gönderin, net fiyatı öğrenin.`,
    en: `${Q} in Antalya?`,
    ru: `${v0} в Анталье?`,
    de: `${v0} in Antalya?`,
  }[lang];
  const who = { tr: 'Terzi Can Konyaaltı:', en: 'Terzi Can in Konyaaltı:', ru: 'Terzi Can в Коньяалты:', de: 'Terzi Can in Konyaaltı:' }[lang];
  const open = { tr: 'Her gün 08:00–23:00', en: 'Open daily 08:00–23:00', ru: 'Ежедневно 08:00–23:00', de: 'Täglich 08:00–23:00' }[lang];
  const pick = { tr: 'eve ve otele servis', en: 'pick-up to home and hotel', ru: 'забор на дом и в отель', de: 'Abholung zu Hause und im Hotel' }[lang];
  const priceTxt = price ? (lang === 'tr' ? `2026 fiyatı ${price}` : price) : '';
  const body = (withTime: boolean) => `${who} ${withTime ? tm : ''}${withTime && priceTxt ? ', ' : ''}${priceTxt}`.replace(/[\s,:]+$/, '');
  const candidates = [
    `${ask} ${body(true)}. ${open}, ${pick}.`,
    `${ask} ${body(true)}. ${open}.`,
    `${ask} ${body(false)}. ${open}, ${pick}.`,
    `${ask} ${body(false)}. ${open}.`,
    `${nm}. ${open}.`,
  ];
  // Fermuar (2 Ocak 2027, sahip onayı): teslim süresini öne alan açıklama denemesi
  const TR_DESC: Partial<Record<string, string>> = { fermuar: "Pantolon, mont, etek, çanta fermuarı ₺300'den. Normal iş aynı gün, acil 1–2 saatte. Konyaaltı atölyesi, her gün 08–23. Fotoğraf atın, fiyat alın." };
  const desc = (lang === 'tr' && TR_DESC[s.id]) || pickFit(candidates, 158);
  const o = lang === 'tr' ? undefined : fgServiceMeta(lang, s.id);
  // Yabancı dillerde açıklama anahtar kelimeli kalıptan (lib/kw-desc.ts); başlık değişmez.
  // Perde gibi giysi dışı işlerde yabancı dilde genel terzi metni yerine işe özel açıklama
  const FG_DESC: Partial<Record<string, Partial<Record<Lang, string>>>> = { perde: { en: "Curtain sewing and hemming in Antalya: sheer and lined curtains sewn, curtains shortened and re-hemmed. Send a photo and the length; price by fabric and metres.", ru: "Пошив и подшив штор в Анталье: тюль и портьеры на заказ, укорачивание штор и подшив низа. Пришлите фото и длину; цена зависит от ткани и метража.", de: "Gardinen nähen und kürzen in Antalya: Stores und Vorhänge nach Maß, Gardinen kürzen und Säume neu nähen. Foto und Länge senden; Preis nach Stoff und Metern." } };
  const own = lang !== 'tr' ? FG_DESC[s.id]?.[lang] : undefined;
  if (own) return { nm, title: o?.title ?? title, desc: own, kw: o?.kw ?? ([] as string[]) };
  if (o) return { nm, title: o.title, desc: lang === 'tr' ? o.desc : serviceKwDesc(lang, nm, 'a', o.desc), kw: o.kw };
  return { nm, title, desc: lang === 'tr' ? desc : serviceKwDesc(lang, nm, 'a', desc), kw: [] as string[] };
}

function serviceFaq(lang: Lang, s: Service): [string, string][] {
  const rich = richFor(lang, s.id);
  const base = rich ? [...serviceFaqBase(lang, s), ...rich.faq] : serviceFaqBase(lang, s);
  if (!s.damage) return base;
  const nm0 = s.name[lang];
  const extra: Record<Lang, [string, string]> = {
    tr: [`${nm0} kapsamında yanık, delik veya yırtık onarımı yapılıyor mu?`, "Evet. Yırtık, sökük, yanık ve delikler çoğu zaman onarılabilir; yapılıp yapılamayacağı kumaşa, astara ve hasarın boyutuna göre fotoğraftan değerlendirilir. Fotoğrafı WhatsApp'tan gönderin, net fiyatı söyleyelim."],
    en: ['Do you repair burns, holes and tears?', 'Yes. Tears, open seams, burns and holes can often be repaired; whether it is possible depends on the fabric, lining and size of the damage, which we assess from a photo. Send a photo on WhatsApp and we will confirm the price.'],
    ru: ['Чините ли вы прожоги, дыры и разрывы?', 'Да. Разрывы, распоротые швы, прожоги и дыры часто можно починить; возможность зависит от ткани, подкладки и размера повреждения, оцениваем по фото. Пришлите фото в WhatsApp, назовём цену.'],
    de: ['Reparieren Sie Brandlöcher, Löcher und Risse?', 'Ja. Risse, offene Nähte, Brandlöcher und Löcher lassen sich oft reparieren; ob es möglich ist, hängt von Stoff, Futter und Größe des Schadens ab und wird per Foto beurteilt. Senden Sie ein Foto per WhatsApp, wir nennen den Preis.'],
  };
  return [...base, extra[lang]];
}

function serviceFaqBase(lang: Lang, s: Service): [string, string][] {
  const nm = s.name[lang];
  const price = priceOf(lang, s);
  const time = timeOf(lang, s);
  return {
    tr: [
      [`Antalya'da ${s.vars.tr[0]} için nereye gidebilirim?`, `Konyaaltı Hurma'daki Terzi Can atölyesine. ${s.intro.tr} Eve ve otele alım-teslim tüm bölgelerde yapılır; atölye her gün 08:00–23:00 açık.`],
      [`${nm} kaç gün sürer, fiyatı nedir?`, `${time}.${price ? ' ' + price + '; net fiyat kumaşa ve işin kapsamına bağlı.' : " Fiyat için kıyafetin fotoğrafını WhatsApp'tan iletin."}`],
      [`${nm} için otele ya da eve geliyor musunuz?`, 'Evet. Konyaaltı, Muratpaşa, Lara, Güzeloba, Kundu, Belek, Side ve Kemer dahil tüm bölgelerde eve ve otele alım-teslim yapılır.'],
      [`${nm} kaç TL, ücreti nedir?`, price ? `${price}. Net fiyat kumaşa ve işin kapsamına göre, fotoğrafla WhatsApp'tan söylenir.` : "Fiyat işe göre değişir; kıyafetin fotoğrafını WhatsApp'tan gönderin, net fiyatı söyleyelim."],
      [`${nm} ne zaman teslim edilir?`, `${time}.`],
    ],
    en: [
      [`Where in Antalya can I get ${s.vars.en[0]} done?`, `At the Terzi Can workshop in Hurma, Konyaaltı. ${s.intro.en} Pick-up and delivery to homes and hotels is available everywhere we serve, and the workshop is open daily 08:00–23:00.`],
      [`How many days does ${nm.toLowerCase()} take, and what is the price?`, `${time}.${price ? ' ' + price + '; the final price depends on the fabric and the scope of work.' : ' Send a photo of the garment on WhatsApp to get a price.'}`],
      [`How much does ${nm.toLowerCase()} cost?`, price ? `${price}. The final price depends on the fabric and the scope of work; we confirm it from a photo on WhatsApp.` : 'The price depends on the work; send a photo on WhatsApp and we will confirm it.'],
      [`When will my ${nm.toLowerCase()} be ready?`, `${time}.`],
      [`Do you come to my hotel or home for ${nm.toLowerCase()}?`, 'Yes. Pick-up and delivery to homes and hotels is available in every area we serve, including Konyaaltı, Muratpaşa, Lara, Güzeloba, Kundu, Belek and Side.'],
    ],
    ru: [
      [`Куда в Анталье обратиться: ${s.vars.ru[0]}?`, `В мастерскую Terzi Can в Хурме (Коньяалты). ${s.intro.ru} Забор и доставка на дом и в отели возможны везде, где мы работаем; мастерская открыта ежедневно с 08:00 до 23:00.`],
      [`Сколько дней занимает «${nm}» и какая цена?`, `${time}.${price ? ' ' + price + '; окончательная цена зависит от ткани и объёма работ.' : ' Пришлите фото вещи в WhatsApp, и мы назовём цену.'}`],
      [`Сколько стоит «${nm}»?`, price ? `${price}. Окончательная цена зависит от ткани и объёма работы; подтверждаем по фото в WhatsApp.` : 'Цена зависит от работы; отправьте фото в WhatsApp, и мы подтвердим цену.'],
      [`Когда будет готова услуга «${nm}»?`, `${time}.`],
      [`Забираете ли вы вещь из отеля или с дома для услуги «${nm}»?`, 'Да. Забор и доставка на дом и в отели возможны во всех районах: Коньяалты, Муратпаша, Лара, Гюзельоба, Кунду, Белек и Сиде.'],
    ],
    de: [
      [`Wo in Antalya bekomme ich „${s.vars.de[0]}“?`, `In der Werkstatt von Terzi Can in Hurma, Konyaaltı. ${s.intro.de} Abholung und Lieferung zu Hotel und nach Hause sind überall möglich, die Werkstatt ist täglich von 08:00 bis 23:00 geöffnet.`],
      [`Wie viele Tage braucht „${nm}“ und was kostet es?`, `${time}.${price ? ' ' + price + '; der endgültige Preis hängt von Stoff und Aufwand ab.' : ' Schicken Sie ein Foto des Kleidungsstücks per WhatsApp, dann nennen wir den Preis.'}`],
      [`Was kostet „${nm}“?`, price ? `${price}. Der endgültige Preis hängt von Stoff und Aufwand ab; wir bestätigen ihn per Foto auf WhatsApp.` : 'Der Preis hängt von der Arbeit ab; senden Sie ein Foto per WhatsApp, wir bestätigen ihn.'],
      [`Wann ist „${nm}“ fertig?`, `${time}.`],
      [`Holen Sie die Kleidung für „${nm}“ im Hotel oder zu Hause ab?`, 'Ja. Abholung und Lieferung zu Hotel und nach Hause sind in allen Gebieten möglich: Konyaaltı, Muratpaşa, Lara, Güzeloba, Kundu, Belek und Side.'],
    ],
  }[lang] as [string, string][];
}

// ── Metadata ────────────────────────────────────────────────
// EN/RU/DE bölge sayfaları için ek anahtar kelimeler: ceket/mont, gömlek, etek, şort, fiyat, "yakınımda", otel, bay-bayan.
function foreignExtraKeywords(lang: Lang, n: string): string[] {
  if (lang === 'tr') return [];
  return ({
    en: [
      `tailor near me ${n}`, `tailor near hotels ${n}`, `${n} tailor for hotel guests`, `${n} tailor men and women`,
      `jacket alteration ${n}`, `coat alteration ${n}`, `shirt alteration ${n}`, `skirt hemming ${n}`, `shorts hemming ${n}`,
      `${n} alteration prices`, `${n} tailor price`, `hemming price ${n}`, `zipper replacement price ${n}`,
    ],
    ru: [
      `портной рядом ${n}`, `портной рядом с отелем ${n}`, `ателье для туристов ${n}`, `${n} ателье мужская и женская одежда`,
      `ремонт куртки ${n}`, `подгонка пиджака ${n}`, `переделка рубашки ${n}`, `укоротить юбку ${n}`, `подшить шорты ${n}`,
      `${n} ателье цены`, `${n} стоимость подшива`, `замена молнии цена ${n}`,
    ],
    de: [
      `Schneider in der Nähe ${n}`, `Schneider Hotel ${n}`, `Schneiderei für Hotelgäste ${n}`, `${n} Schneider Damen und Herren`,
      `Jacke ändern ${n}`, `Mantel kürzen ${n}`, `Hemd ändern ${n}`, `Rock kürzen ${n}`, `Shorts kürzen ${n}`,
      `${n} Änderungsschneiderei Preise`, `Hose kürzen Preis ${n}`, `Reißverschluss wechseln Preis ${n}`,
    ],
  } as Record<string, string[]>)[lang];
}

export function districtMetadata(lang: Lang, d: District): Metadata {
  const c = districtCopy(lang, d);
  const url = abs(districtUrl(lang, d));
  const kw = [
    ...c.kw,
    ...SERVICES.slice(0, 8).map((s) => query(lang, d, s)),
    ...SERVICES.slice(0, 6).map((s) => `${d.name[lang]} ${s.vars[lang][0]}`),
    ...foreignExtraKeywords(lang, d.name[lang]),
  ];
  return {
    metadataBase: new URL(SITE),
    title: { absolute: lang === 'tr' && d.slug === 'lara' ? 'Lara Terzi · Alo Terzi 0531 898 64 18 · Fiyat Al' : c.title },
    description: richPhotoPrice(c.desc, lang),
    keywords: fitKeywords(kw),
    // Türkçe + uzak bölge: dizine alınmasın, linkler takip edilsin.
    robots: !isIndexable(lang, d.slug)
      ? { index: false, follow: true }
      : { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 } },
    alternates: withTwin(alternatesFor(lang, (l) => abs(districtUrl(l, d)), d.slug)),
    openGraph: {
      title: c.title, description: fitDesc(c.desc, undefined, lang), url, siteName: 'Terzi Can', locale: OG_LOCALE[lang], type: 'website',
      images: [{ url: OG, width: 1024, height: 1024, alt: c.title }],
    },
  };
}

export function serviceMetadata(lang: Lang, s: Service): Metadata {
  const c = serviceCopy(lang, s);
  const url = abs(serviceUrl(lang, s));
  return {
    metadataBase: new URL(SITE),
    title: { absolute: c.title },
    description: richPhotoPrice(c.desc, lang),
    keywords: fitKeywords([
      ...c.kw,
      ...s.vars[lang],
      ...s.vars[lang].slice(0, 3).map((v) => `${v} Antalya`),
      // Aramada sık yazılan ek kalıplar: fiyat + bay/bayan + 7 gün açık (her hizmette o hizmetin kendi kelimesiyle)
      ...({
        tr: [`${s.vars.tr[0]} fiyatları 2026`, `${s.vars.tr[0]} bay bayan`, `${s.vars.tr[0]} haftanın 7 günü`, `${s.vars.tr[0]} Konyaaltı Hurma`],
        en: [`${s.vars.en[0]} price Antalya`, `${s.vars.en[0]} men and women`, `${s.vars.en[0]} open 7 days`],
        ru: [`${s.vars.ru[0]} цена Анталья`, `${s.vars.ru[0]} мужская и женская`, `${s.vars.ru[0]} 7 дней в неделю`],
        de: [`${s.vars.de[0]} Preis Antalya`, `${s.vars.de[0]} Damen und Herren`, `${s.vars.de[0]} 7 Tage geöffnet`],
      } as Record<string, string[]>)[lang],
    ]),
    robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 } },
    alternates: withTwin((() => { const a = alternatesFor(lang, (l) => abs(serviceUrl(l, s))); return { ...a, languages: { ...a.languages, ...sixForService(s.slug.tr) } }; })()),
    openGraph: {
      title: c.title, description: fitDesc(c.desc, undefined, lang), url, siteName: 'Terzi Can', locale: OG_LOCALE[lang], type: 'website',
      images: [{ url: OG, width: 1024, height: 1024, alt: c.title }],
    },
  };
}

export function hubMetadata(lang: Lang): Metadata {
  const title = {
    tr: 'Terzi Hizmetleri Antalya · Elbise Kısaltma, Daraltma, Dikim',
    en: 'Tailor Services Antalya · Hemming, Taking In, Sewing',
    ru: 'Услуги портного в Анталии: подшив, ушивание, пошив',
    de: 'Schneider-Leistungen Antalya · Kürzen, Enger, Nähen',
  }[lang];
  const description = {
    tr: `Bay bayan tamir tadilat: söküğü, yırtığı dikme, paça ve etek kısaltma, fermuar değişimi. Konyaaltı Hurma, Liman, Uncalı, Gürsu.`,
    en: `Tailor & alterations for men & women: torn seams, hemming, zipper replacement. Konyaaltı, Hurma, Liman, Arapsuyu. Pick-up arranged on WhatsApp.`,
    ru: `Ремонт одежды, швея: зашить дырку, подшив, молнии, мужская и женская. Коньяалты, Хурма, Лиман, Арапсую. Забор вещей.`,
    de: `Änderungsschneiderei: Kleidung ändern & reparieren, Risse nähen, Kürzen, Reißverschluss. Konyaaltı, Hurma, Liman, Arapsuyu. Hotelabholung.`,
  }[lang];
  const url = abs(SERVICE_BASE[lang]);
  return {
    metadataBase: new URL(SITE),
    title: { absolute: title },
    description: photoPrice(description, lang),
    robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 } },
    alternates: withTwin((() => { const a = alternatesFor(lang, (l) => abs(SERVICE_BASE[l])); return { ...a, languages: { ...a.languages, ...sixAlt('tamir') } }; })()),
    openGraph: { title, description: fitDesc(description, undefined, lang), url, siteName: 'Terzi Can', locale: OG_LOCALE[lang], type: 'website', images: [{ url: OG, width: 1024, height: 1024, alt: title }] },
  };
}

// ── Ortak parçalar ──────────────────────────────────────────
function Shell({ lang, waMsg, children, footLinks }: { lang: Lang; waMsg: string; children: React.ReactNode; footLinks: { href: string; label: string }[] }) {
  const u = UI[lang];
  const href = WA(waMsg);
  // Almanca sayfalar: kargo/online ve iletişim sayfalarına tutarlı iç bağlantı (zaten varsa tekrar eklenmez).
  const deExtra = lang === 'de'
    ? [
        { href: '/de/online-schneider-antalya', label: 'Online-Schneider & Versand' },
        { href: '/de/kontakt-schneider-antalya', label: 'Kontakt' },
      ].filter((x) => !footLinks.some((l) => l.href === x.href))
    : [];
  const allFootLinks = [...footLinks, ...deExtra];
  return (
    <div lang={lang}>
      <div className="float">
        <a href={`tel:${PHONE_TEL}`} className="fbtn fbtn-call" aria-label="Tel"><span className="ico-tel" aria-hidden="true" /></a>
        <a href={href} target="_blank" rel="noopener noreferrer" className="fbtn fbtn-wa" aria-label="WhatsApp">💬</a>
      </div>
      <nav className="nav" aria-label="Navigation">
        <div className="nav-logo"><span className="nav-dot" aria-hidden="true" />TERZİ CAN</div>
        <a href={lang === 'tr' ? '/' : HUB_MAIN[lang]} className="nav-home">{u.home}</a>
        <a href={href} target="_blank" rel="noopener noreferrer" className="nav-wa">{u.wa}</a>
      </nav>
      {children}
      <footer>
        <div>© {new Date().getFullYear()} {u.footer} · {PHONE}</div>
        <nav className="foot-links" aria-label="Footer">
          {allFootLinks.map((l) => (<a key={l.href} href={l.href}>{l.label}</a>))}
          <a href={MAPS} target="_blank" rel="noopener noreferrer">Google Maps</a>
        </nav>
      </footer>
    </div>
  );
}

const ASK_LINE: Record<string, string> = {
  tr: "Terziye sor: arayın ya da WhatsApp'tan yazın. Sormak ücretsiz.",
  en: 'Ask the tailor: call or message us on WhatsApp. Asking is free.',
  ru: 'Спросите в ателье: позвоните или напишите в WhatsApp. Спросить можно бесплатно.',
  de: 'Schneider fragen: anrufen oder per WhatsApp schreiben. Fragen kostet nichts.',
};

function Hero({ lang, tag, h1, desc, waMsg, priceLine }: { lang: Lang; tag: string; h1: React.ReactNode; desc: string; waMsg: string; priceLine?: string }) {
  const u = UI[lang];
  return (
    <section className="hero" aria-labelledby="hero-h">
      <div className="hero-bg" aria-hidden="true">
        <Image src="/antalya-terzi-can-dikim-tamir-tadilat.jpg" alt="Terzi Can — Hurma, Konyaaltı, Antalya" fill priority fetchPriority="high" sizes="100vw" className="hero-bg-img" />
        <div className="hero-overlay" />
      </div>
      <div className="hero-content">
        <span className="hero-tag">{tag}</span>
        <h1 id="hero-h">{h1}</h1>
        <p className="hero-desc">{desc}</p>
        {priceLine && <p className="hero-price" style={{ margin: '0 0 .9rem', fontSize: '1.05rem', fontWeight: 700 }}>{priceLine}</p>}
        <div className="hero-btns">
          <a href={WA(waMsg)} target="_blank" rel="noopener noreferrer" className="btn-primary">{u.waBtn}</a>
          <a href={`tel:${PHONE_TEL}`} className="btn-secondary"><span className="ico-tel" aria-hidden="true" /> {PHONE}</a>
        </div>
        <p className="hero-ask" style={{ margin: '.85rem 0 0', fontSize: '.95rem', fontWeight: 600, opacity: 0.92 }}>{ASK_LINE[lang]}</p>
      </div>
    </section>
  );
}

function Faq({ lang, items }: { lang: Lang; items: [string, string][] }) {
  return (
    <section className="sec" id="faq" aria-labelledby="faq-h">
      <div className="ctr" style={{ maxWidth: 720 }}>
        <div className="sec-head"><h2 className="sec-h ff" id="faq-h">{UI[lang].faq}</h2></div>
        {items.map(([q, a]) => (
          <div key={q} className="faq-item"><div className="faq-q">{q}</div><div className="faq-a">{a}</div></div>
        ))}
      </div>
    </section>
  );
}

function Cta({ lang, waMsg, text }: { lang: Lang; waMsg: string; text: string }) {
  const u = UI[lang];
  return (
    <section className="cta-final" aria-label={u.ctaH}>
      <h2 className="cta-h ff">{u.ctaH}</h2>
      <p className="cta-sub">{text}</p>
      <div className="cta-btns">
        <a href={WA(waMsg)} target="_blank" rel="noopener noreferrer" className="btn-white">{u.waBtn}</a>
        <a href={MAPS} target="_blank" rel="noopener noreferrer" className="btn-outline-white">📍 Google Maps</a>
      </div>
    </section>
  );
}

const linkChip: React.CSSProperties = { display: 'inline-block', padding: '.35rem .75rem', border: '1px solid rgba(201,169,110,.25)', borderRadius: 999, fontSize: '.78rem', color: 'rgba(255,255,255,.75)', margin: '0 .4rem .5rem 0' };

function otherLangLinks(lang: Lang, urlFor: (l: Lang) => string, only?: (l: Lang) => boolean) {
  const names: Record<Lang, string> = { tr: 'Türkçe', en: 'English', ru: 'Русский', de: 'Deutsch' };
  return (
    <section className="sec" style={{ paddingTop: 0, paddingBottom: '1.5rem' }}>
      <div className="ctr" style={{ maxWidth: 720 }}>
        <h2 style={{ fontSize: '.78rem', letterSpacing: '.12em', textTransform: 'uppercase', opacity: .55, marginBottom: '.9rem' }}>{UI[lang].otherLang}</h2>
        <div>
          {LANGS.filter((l) => l !== lang && (!only || only(l))).map((l) => (
            <a key={l} href={urlFor(l)} hrefLang={l} lang={l} style={linkChip}>{names[l]}</a>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── BÖLGE SAYFASI ───────────────────────────────────────────
export function DistrictPage({ lang, d }: { lang: Lang; d: District }) {
  const u = UI[lang];
  const c = districtCopy(lang, d);
  const url = abs(districtUrl(lang, d));
  const idx = DISTRICTS.findIndex((x) => x.slug === d.slug);
  const matris = lang === 'tr' ? bolgeMatrisi(d.slug, d.name.tr, d.loc.tr) : bolgeMatrisiI18n(lang, d.slug, d.name[lang], d.loc[lang]);
  const faq = lang === 'tr' ? [...districtFaqPool(lang, d), ...bolgeEkSss(d.slug, d.name.tr, d.loc.tr)] : [...districtFaqPool(lang, d), ...bolgeEkSssI18n(lang, d.slug, d.name[lang], d.loc[lang])];
  const waMsg = {
    tr: `Merhaba, ${c.loc} terzi hizmeti almak istiyorum.`,
    en: `Hello, I need a tailor ${c.loc}.`,
    ru: `Здравствуйте, нужен портной ${c.loc}.`,
    de: `Hallo, ich brauche einen Schneider ${c.loc}.`,
  }[lang];
  const nearbyAll = byPriority(DISTRICTS.filter((x) => x.slug !== d.slug && isIndexable(lang, x.slug)));
  let nearby = nearbyAll.filter((x) => x.kind === d.kind).slice(0, 8);
  // Aynı türden az bölge varsa (ör. Türkçede Beldibi) diğer açık bölgelerle tamamla; iç link ağı boş kalmasın.
  if (nearby.length < 3) nearby = [...nearby, ...nearbyAll.filter((x) => x.kind !== d.kind).slice(0, 4)];
  const hotel = d.hotelSlug && OTEL_BOLGELERI.some((r) => r.slug === d.hotelSlug) ? `${HOTEL_BASE[lang]}/${d.hotelSlug}` : null;
  // "Yaptığımız işler": anahtar kelime listesi yerine gerçek hizmet sayfalarına 8 bağlantı
  // (5 temel hizmet + bölgeye göre dönen 3 hizmet; böylece tüm hizmet sayfaları iç bağlantı alır).
  const CORE_SVC = ['paca', 'fermuar', 'bel', 'elbise-tamir', 'ozel-dikim'];
  const restSvc = SERVICES.filter((s) => !CORE_SVC.includes(s.id));
  const popular = [
    ...CORE_SVC.map((id) => SERVICES.find((s) => s.id === id)).filter((s): s is Service => !!s),
    ...[0, 1, 2].map((k) => restSvc[(idx * 3 + k) % restSvc.length]),
  ];

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      businessNode(lang),
      {
        '@type': 'WebPage', '@id': `${url}#webpage`, url, name: c.title, description: c.desc, inLanguage: lang,
        isPartOf: { '@id': `${SITE}#website` }, about: { '@id': `${SITE}#business` },
        breadcrumb: { '@id': `${url}#breadcrumb` }, dateModified: lastMod(url, LAST_UPDATE),
        speakable: { '@type': 'SpeakableSpecification', cssSelector: ['#hero-h', '.hero-desc'] },
      },
      {
        '@type': 'BreadcrumbList', '@id': `${url}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Terzi Can', item: SITE },
          { '@type': 'ListItem', position: 2, name: HUB_NAME[lang], item: abs(HUB_MAIN[lang]) },
          { '@type': 'ListItem', position: 3, name: d.name[lang], item: url },
        ],
      },
      {
        '@type': 'Service', '@id': `${url}#service`, provider: { '@id': `${SITE}#business` },
        serviceType: SERVICES.map((s) => s.name[lang]).slice(0, 8).join(', '),
        areaServed: { '@type': 'Place', name: `${d.name.en}, Antalya, Türkiye` },
        availableChannel: { '@type': 'ServiceChannel', serviceUrl: url, servicePhone: PHONE_TEL },
        hasOfferCatalog: {
          '@type': 'OfferCatalog', name: SVC_HUB_NAME[lang],
          itemListElement: SERVICES.map((s) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: s.name[lang], url: abs(serviceUrl(lang, s)) } })),
        },
      },
      {
        '@type': 'FAQPage', '@id': `${url}#faq`,
        mainEntity: faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
      },
    ],
  };

  // H1 varyantları: slug'a göre deterministik seçilir (sayfalar birbirinin kopyası olmasın); anahtar kelime ve doğrulanmış bilgi korunur.
  const hvRaw = [...d.slug].reduce((x, ch) => x + ch.charCodeAt(0), 0) % 4;
  // Uzak bölgelerde (Serik, Döşemealtı) "acil 1–2 saat" vaadi veren 3. varyant kullanılmaz.
  const hv = isFar(d.slug) && hvRaw === 2 ? 0 : hvRaw;
  const h1 = {
    tr: [
      (<>{d.name.tr} <span className="accent">Terzi</span><br />Paça Kısaltma, Bel Daraltma, Fermuar Değişimi</>),
      (<>{d.loc.tr} <span className="accent">Terzi Hizmeti</span><br />Pantolon paça, fermuar ve elbise tadilatı</>),
      (<>{d.loc.tr} <span className="accent">Kıyafet Tadilatı</span><br />Acil işler 1–2 saatte, normal işler aynı gün</>),
      (<>{d.name.tr} İçin <span className="accent">Terzi</span><br />Fotoğrafı WhatsApp'tan gönderin, fiyatı öğrenin</>),
    ],
    en: [
      (<>Tailor in <span className="accent">{d.name.en}</span><br />Hemming, Waist Taking-in, Zipper Replacement</>),
      (<><span className="accent">{d.name.en}</span> Tailor Service<br />Trouser hemming, zipper repair and dress alterations</>),
      (<>Clothing Alterations {d.loc.en}<br /><span className="accent">Urgent jobs in 1–2 hours, normal jobs same day</span></>),
      (<>Your Tailor {d.loc.en}<br /><span className="accent">Send a photo on WhatsApp and get a price</span></>),
    ],
    ru: [
      (<>Портной <span className="accent">{d.name.ru}</span><br />Подшив брюк, ушивание в талии, замена молнии</>),
      (<>Услуги портного {d.loc.ru}<br /><span className="accent">Подшив брюк, замена молний, переделка платьев</span></>),
      (<>Подгонка одежды {d.loc.ru}<br /><span className="accent">Срочно — за 1–2 часа, обычно — в тот же день</span></>),
      (<>Ваш портной {d.loc.ru}<br /><span className="accent">Пришлите фото в WhatsApp — назовём цену</span></>),
    ],
    de: [
      (<>Schneider <span className="accent">{d.name.de}</span><br />Hose kürzen, Taille enger, Reißverschluss wechseln</>),
      (<>Schneiderservice {d.loc.de}<br /><span className="accent">Hosen kürzen, Reißverschluss wechseln, Kleider ändern</span></>),
      (<>Kleidung ändern {d.loc.de}<br /><span className="accent">Eilig in 1–2 Stunden, normal am selben Tag</span></>),
      (<>Ihr Schneider {d.loc.de}<br /><span className="accent">Foto per WhatsApp senden und Preis erfahren</span></>),
    ],
  }[lang][hv];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Shell lang={lang} waMsg={waMsg} footLinks={[
        { href: lang === 'tr' ? '/' : HUB_MAIN[lang], label: u.home.replace('← ', '') },
        { href: SERVICE_BASE[lang], label: u.all },
        { href: u.pricesHref, label: u.pricesLink },
      ]}>
        <Hero lang={lang} tag={`📍 ${d.name[lang]} · ${isFar(d.slug) ? FAR_TAG[lang] : isFreeService(d.slug) ? u.free : u.paid} · ${u.hours}`} h1={h1}
          desc={districtAnswer(lang, d)} waMsg={waMsg} />

        {!isFar(d.slug) && <TerziHizmetleriBolumu lang={lang} />}
        <section className="sec" aria-labelledby="svc-h">
          <div className="ctr">
            <div className="sec-head">
              <span className="eyebrow">{u.since} · {u.where}</span>
              <h2 className="sec-h ff" id="svc-h">{{
                tr: `${c.loc} Terzi Hizmetleri`, en: `Tailor Services ${c.loc}`, ru: `Услуги портного ${c.loc}`, de: `Schneider-Leistungen ${c.loc}`,
              }[lang]}</h2>
            </div>
            <div className="price-grid">
              {SERVICE_PICK(d.slug, SERVICES.length, 6).map((i) => SERVICES[i]).map((s) => (
                <a key={s.id} href={serviceUrl(lang, s)} className="price-card" style={{ display: 'block' }}>
                  <div className="price-head">
                    <span className="price-icon" aria-hidden="true">{s.icon}</span>
                    <div><div className="price-tr">{s.name[lang]}</div><div className="price-kw">{query(lang, d, s)}</div></div>
                  </div>
                  <div style={{ fontSize: '.78rem', color: '#C9A96E', fontWeight: 700 }}>
                    {timeOf(lang, s)}{priceOf(lang, s) ? ` · ${priceOf(lang, s)}` : ''}
                  </div>
                </a>
              ))}
            </div>
            <p style={{ fontSize: '.84rem', marginTop: '1.2rem', textAlign: 'center' }}><a href={SERVICE_BASE[lang]} style={{ color: '#C9A96E', fontWeight: 700 }}>{u.all} →</a></p>
            <p style={{ fontSize: '.78rem', color: 'rgba(255,255,255,.5)', marginTop: '.6rem', textAlign: 'center' }}>{u.photoPrice}</p>
          </div>
        </section>

        {AREA_PROFILES[d.slug] && (
          <section className="sec" aria-labelledby="about-area-h">
            <div className="ctr" style={{ maxWidth: 820 }}>
              <div className="sec-head"><h2 className="sec-h ff" id="about-area-h">{NEEDS_H[lang](d.name[lang])}</h2></div>
              <p style={{ fontSize: '.92rem', lineHeight: 1.8, margin: '.5rem 0' }}>{areaIntro(lang, d.slug, d.name[lang], { name: (s, l) => findDistrict(s)?.name[l] })}</p>
              <ul style={{ fontSize: '.92rem', lineHeight: 1.8, paddingLeft: '1.2rem' }}>
                {areaNeeds(lang, d.slug).map((x) => (<li key={x}>{x}</li>))}
              </ul>
            </div>
          </section>
        )}

        <section className="sec" style={{ background: 'rgba(0,0,0,.12)' }} aria-labelledby="pop-h">
          <div className="ctr" style={{ maxWidth: 820 }}>
            <div className="sec-head"><h2 className="sec-h ff" id="pop-h">{u.popular} — {d.name[lang]}</h2></div>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, columns: '2 260px', fontSize: '.84rem', lineHeight: 2, color: 'rgba(255,255,255,.7)' }}>
              {popular.map((s) => (<li key={s.id}><a href={serviceUrl(lang, s)} style={{ color: 'rgba(255,255,255,.85)' }}>✂️ {s.name[lang]}</a></li>))}
            </ul>
            {hotel && (<p style={{ marginTop: '1.2rem', fontSize: '.84rem' }}><a href={hotel} style={{ color: '#C9A96E', fontWeight: 700 }}>{u.hotelLink} →</a></p>)}
          </div>
        </section>

        {matris && (
          <section className="sec" aria-labelledby="matris-h">
            <div className="ctr" style={{ maxWidth: 860 }}>
              <div className="sec-head"><h2 className="sec-h ff" id="matris-h">{matris.title}</h2></div>
              <p style={{ fontSize: '.92rem', lineHeight: 1.8, margin: '.5rem 0 1rem' }}>{matris.lead}</p>
              {matris.groups.map((g) => (
                <div key={g.id} style={{ margin: '0 0 1rem' }}>
                  <h3 style={{ fontSize: '1rem', margin: '0 0 .25rem' }}>{g.heading}</h3>
                  <p style={{ fontSize: '.9rem', lineHeight: 1.75, margin: 0, opacity: .9 }}>{g.text}</p>
                </div>
              ))}
              <p style={{ fontSize: '.84rem', lineHeight: 1.7, marginTop: '1rem', opacity: .75 }}>{matris.price}</p>
            </div>
          </section>
        )}

        {AREA_NOTES[d.slug] && isFreeService(d.slug) && (
          <section className="sec" aria-labelledby="area-h">
            <div className="ctr" style={{ maxWidth: 820 }}>
              <div className="sec-head"><h2 className="sec-h ff" id="area-h">{AREA_NOTE_UI[lang].h(d.name[lang])}</h2></div>
              <p style={{ fontSize: '.92rem', lineHeight: 1.8, margin: '.5rem 0' }}><strong>{AREA_NOTE_UI[lang].where}:</strong> {AREA_NOTES[d.slug].where[lang]}</p>
              <p style={{ fontSize: '.92rem', lineHeight: 1.8, margin: '.5rem 0' }}><strong>{AREA_NOTE_UI[lang].jobs}:</strong> {AREA_NOTES[d.slug].jobs[lang]}</p>
            </div>
          </section>
        )}

        <OrnekGorselSeridi konu="terzi" yer={d.name[lang]} lang={lang} anahtarlar={['eve-gelen-terzi', 'erkek-takim-olcu', 'beyaz-gomlek-katli', 'yun-pantolon-metre']} sayfaUrl={url} />

        <Faq lang={lang} items={faq} />
        <Cta lang={lang} waMsg={waMsg} text={u.photoPrice} />

        <section className="sec" aria-labelledby="near-h" style={{ paddingBottom: '1.5rem' }}>
          <div className="ctr" style={{ maxWidth: 820 }}>
            <h2 id="near-h" style={{ fontSize: '.78rem', letterSpacing: '.12em', textTransform: 'uppercase', opacity: .55, marginBottom: '.9rem' }}>{u.nearby}</h2>
            <div>
              {nearby.map((x) => (<a key={x.slug} href={districtUrl(lang, x)} style={linkChip}>{x.name[lang]}</a>))}
              {d.slug === 'konyaalti' && MAHALLE_PAGES.map((m) => (<a key={m.href} href={m.href} style={linkChip}>{m.name[lang]}</a>))}
            </div>
          </div>
        </section>
        {otherLangLinks(lang, (l) => districtUrl(l, d), (l) => isIndexable(l, d.slug))}
        <ReviewsBlock lang={lang} />
      </Shell>
    </>
  );
}

// ── HİZMET SAYFASI ──────────────────────────────────────────
// Hizmete göre örnek görseller (yapay zekâ ile üretilmiş; 'örnek görsel' etiketli)
const HIZMET_GORSEL: Record<string, GorselAnahtar[]> = {
  paca: ['yun-pantolon-metre', 'keten-pantolon-katli'], kot: ['yun-pantolon-metre', 'keten-pantolon-katli'],
  fermuar: ['polar-yelek', 'kadin-trenckot-atolye'],
  'elbise-dikim': ['abiye-elbise-atolye', 'keten-blazer-atolye', 'manken-bej-ceket'], 'ozel-dikim': ['abiye-elbise-atolye', 'keten-blazer-atolye', 'manken-bej-ceket'],
  'elbise-tamir': ['abiye-elbise-atolye', 'abiye-askida'], 'gece-kiyafeti': ['abiye-elbise-atolye', 'abiye-askida'], 'gelinlik-abiye': ['abiye-askida', 'abiye-elbise-atolye'],
  takim: ['erkek-takim-olcu', 'manken-palto-takim'], ceket: ['erkek-takim-olcu', 'manken-bej-ceket'], mont: ['erkek-palto-atolye', 'palto-yaka-detay', 'kadin-trenckot-atolye'],
  abiye: ['abiye-elbise-atolye', 'abiye-askida', 'manken-bej-ceket'], pantolon: ['yun-pantolon-metre', 'keten-pantolon-katli'], kol: ['erkek-takim-olcu', 'beyaz-gomlek-katli', 'palto-yaka-detay'],
  gomlek: ['beyaz-gomlek-katli', 'erkek-gomlek-atolye'], tisort: ['sweatshirt-katli'], etek: ['pilili-etek'],
  'kiyafet-tamiri': ['erkek-takim-olcu', 'beyaz-gomlek-katli', 'pilili-etek'], beden: ['erkek-takim-olcu', 'beyaz-gomlek-katli', 'pilili-etek'],
};

const HIZMET_KONU: Record<string, 'paca' | 'kot' | 'fermuar' | 'gelinlik' | 'hizmet'> = { paca: 'paca', kot: 'kot', pantolon: 'paca', abiye: 'gelinlik', fermuar: 'fermuar', 'gelinlik-abiye': 'gelinlik', 'elbise-dikim': 'gelinlik', 'elbise-tamir': 'gelinlik', 'gece-kiyafeti': 'gelinlik' };

export function ServicePage({ lang, s }: { lang: Lang; s: Service }) {
  const u = UI[lang];
  const c = serviceCopy(lang, s);
  const url = abs(serviceUrl(lang, s));
  const faq = serviceFaq(lang, s);
  const price = priceOf(lang, s);
  const waMsg = {
    tr: `Merhaba, ${s.name.tr.toLowerCase()} için fiyat ve süre öğrenmek istiyorum.`,
    en: `Hello, I would like a price and timing for: ${s.name.en}.`,
    ru: `Здравствуйте, хочу узнать цену и срок: ${s.name.ru}.`,
    de: `Hallo, ich möchte Preis und Dauer erfahren: ${s.name.de}.`,
  }[lang];
  const related = SERVICES.filter((x) => x.id !== s.id).slice(0, 6);
  const rich = richFor(lang, s.id);
  const stepsHead = rich ? rich.stepsH.replace('{NAME}', s.name[lang]) : '';

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      businessNode(lang),
      {
        '@type': 'WebPage', '@id': `${url}#webpage`, url, name: c.title, description: c.desc, inLanguage: lang,
        isPartOf: { '@id': `${SITE}#website` }, about: { '@id': `${SITE}#business` },
        breadcrumb: { '@id': `${url}#breadcrumb` }, dateModified: lastMod(url, LAST_UPDATE),
        speakable: { '@type': 'SpeakableSpecification', cssSelector: ['#hero-h', '.hero-desc'] },
      },
      {
        '@type': 'BreadcrumbList', '@id': `${url}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Terzi Can', item: SITE },
          { '@type': 'ListItem', position: 2, name: SVC_HUB_NAME[lang], item: abs(SERVICE_BASE[lang]) },
          { '@type': 'ListItem', position: 3, name: s.name[lang], item: url },
        ],
      },
      {
        '@type': 'Service', '@id': `${url}#service`, name: s.name[lang], description: s.intro[lang], serviceType: s.name[lang],
        provider: { '@id': `${SITE}#business` },
        areaServed: DISTRICTS.map((d) => ({ '@type': 'Place', name: `${d.name.en}, Antalya` })),
        ...(lang === 'tr' ? (s.priceFrom ? { offers: { '@type': 'Offer', priceCurrency: 'TRY', price: String(s.priceFrom), priceSpecification: { '@type': 'PriceSpecification', priceCurrency: 'TRY', minPrice: String(s.priceFrom) } } } : {}) : (EUR_FROM[s.id] ? { offers: { '@type': 'Offer', priceCurrency: 'EUR', price: String(EUR_FROM[s.id]), priceSpecification: { '@type': 'PriceSpecification', priceCurrency: 'EUR', minPrice: String(EUR_FROM[s.id]) } } } : {})),
      },
      ...(rich ? [{
        '@type': 'HowTo', '@id': `${url}#howto`, name: stepsHead,
        step: rich.steps.map(([n, t]) => ({ '@type': 'HowToStep', name: n, text: t })),
      }] : []),
      {
        '@type': 'FAQPage', '@id': `${url}#faq`,
        mainEntity: faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
      },
    ],
  };
  if (rich) {
    const svc = (jsonLd['@graph'] as Record<string, unknown>[]).find((n) => n['@type'] === 'Service');
    if (svc) svc.offers = {
      '@type': 'AggregateOffer', priceCurrency: rich.cur, lowPrice: String(Math.min(...rich.offers.map((o) => o[1]))), offerCount: rich.offers.length,
      offers: rich.offers.map(([n, p]) => ({ '@type': 'Offer', name: n, price: String(p), priceCurrency: rich.cur, priceValidUntil: '2027-12-31' })),
    };
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Shell lang={lang} waMsg={waMsg} footLinks={[
        { href: lang === 'tr' ? '/' : HUB_MAIN[lang], label: u.home.replace('← ', '') },
        { href: SERVICE_BASE[lang], label: u.all },
        { href: u.pricesHref, label: u.pricesLink },
      ]}>
        <Hero lang={lang} tag={`${s.icon} ${u.free} · ${u.hours}`} h1={<>{s.name[lang]}<br /><span className="accent">Antalya</span></>}
          desc={s.intro[lang]} waMsg={waMsg}
          priceLine={lang === 'tr' && s.id === 'paca' ? "Paça kısaltma fiyatı: ₺200'den. Fotoğraf gönderin, fiyatı hemen alın." : undefined} />

        <section className="sec" aria-labelledby="det-h">
          <div className="ctr" style={{ maxWidth: 720 }}>
            <div className="sec-head"><span className="eyebrow">{u.since}</span><h2 className="sec-h ff" id="det-h">{s.name[lang]}</h2></div>
            {rich && (<p className="hero-desc kisa-cevap" style={{ marginBottom: '1.2rem' }}><strong>{rich.label}</strong> {rich.short}</p>)}
            <div className="howto-list">
              <div className="howto-item"><div className="howto-t">{u.time}</div><div className="howto-d">{timeOf(lang, s)}</div></div>
              {price && (<div className="howto-item"><div className="howto-t">{u.price}</div><div className="howto-d">{price}</div></div>)}
              {lang === 'tr' && s.rows?.tr?.map(([k, v]) => (<div className="howto-item" key={k}><div className="howto-t">{k}</div><div className="howto-d">{v}</div></div>))}
              <div className="howto-item"><div className="howto-t">{u.free}</div><div className="howto-d">{u.where} · {u.hours}</div></div>
            </div>
            {s.extra && (<p style={{ marginTop: '1.2rem', fontSize: '.84rem' }}><a href={s.extra.href} style={{ color: '#C9A96E', fontWeight: 700 }}>{s.extra.label[lang]} →</a></p>)}
          </div>
        </section>

        {rich && (
          <section className="sec" aria-labelledby="steps-h">
            <div className="ctr" style={{ maxWidth: 680 }}>
              <div className="sec-head"><span className="eyebrow">{rich.eyebrow}</span><h2 className="sec-h ff" id="steps-h">{stepsHead}</h2></div>
              <div className="howto-list">
                {rich.steps.map(([k, v]) => (<div className="howto-item" key={k}><div className="howto-t">{k}</div><div className="howto-d">{v}</div></div>))}
              </div>
            </div>
          </section>
        )}

        <section className="sec" aria-labelledby="areas-h">
          <div className="ctr" style={{ maxWidth: 900 }}>
            <div className="sec-head"><h2 className="sec-h ff" id="areas-h">{u.districts}</h2></div>
            <div>
              {sortD(lang, DISTRICTS).map((d) => (<a key={d.slug} href={districtUrl(lang, d)} style={linkChip}>{query(lang, d, s)}</a>))}
              {MAHALLE_PAGES.map((m) => (<a key={m.href} href={m.href} style={linkChip}>{m.name[lang]}</a>))}
            </div>
          </div>
        </section>

        {HIZMET_GORSEL[s.id] && <OrnekGorselSeridi konu={HIZMET_KONU[s.id] || 'hizmet'} lang={lang} anahtarlar={HIZMET_GORSEL[s.id]} sayfaUrl={url} />}

        {KF_VARIANT[s.id] && <KargoFermuarKutusu lang={lang} variant={KF_VARIANT[s.id]} />}
        {!KF_VARIANT[s.id] && KF_SHORT.has(s.id) && <KargoKisa lang={lang} work={s.name[lang]} />}
        <Faq lang={lang} items={faq} />
        <Cta lang={lang} waMsg={waMsg} text={u.photoPrice} />

        <section className="sec" aria-labelledby="rel-h" style={{ paddingBottom: '1.5rem' }}>
          <div className="ctr" style={{ maxWidth: 820 }}>
            <h2 id="rel-h" style={{ fontSize: '.78rem', letterSpacing: '.12em', textTransform: 'uppercase', opacity: .55, marginBottom: '.9rem' }}>{u.related}</h2>
            <div>{related.map((x) => (<a key={x.id} href={serviceUrl(lang, x)} style={linkChip}>{x.name[lang]}</a>))}</div>
          </div>
        </section>
        {otherLangLinks(lang, (l) => serviceUrl(l, s))}
        <ReviewsBlock lang={lang} />
      </Shell>
    </>
  );
}

// ── HİZMETLER ANA SAYFASI (4 dilde hub) ─────────────────────
export function HubPage({ lang }: { lang: Lang }) {
  const u = UI[lang];
  const url = abs(SERVICE_BASE[lang]);
  const title = (hubMetadata(lang).title as { absolute: string }).absolute;
  const desc = hubMetadata(lang).description as string;
  const waMsg = { tr: 'Merhaba, terzi hizmetleri hakkında bilgi almak istiyorum.', en: 'Hello, I would like information about your tailor services.', ru: 'Здравствуйте, хочу узнать об услугах портного.', de: 'Hallo, ich möchte Informationen zu Ihren Schneider-Leistungen.' }[lang];
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      businessNode(lang),
      {
        '@type': 'CollectionPage', '@id': `${url}#webpage`, url, name: title, description: desc, inLanguage: lang,
        isPartOf: { '@id': `${SITE}#website` }, about: { '@id': `${SITE}#business` }, dateModified: lastMod(url, LAST_UPDATE),
        mainEntity: { '@type': 'ItemList', itemListElement: SERVICES.map((s, i) => ({ '@type': 'ListItem', position: i + 1, name: s.name[lang], url: abs(serviceUrl(lang, s)) })) },
        breadcrumb: { '@id': `${url}#breadcrumb` },
      },
      {
        '@type': 'BreadcrumbList', '@id': `${url}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Terzi Can', item: SITE },
          { '@type': 'ListItem', position: 2, name: SVC_HUB_NAME[lang], item: url },
        ],
      },
    ],
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Shell lang={lang} waMsg={waMsg} footLinks={[
        { href: lang === 'tr' ? '/' : HUB_MAIN[lang], label: u.home.replace('← ', '') },
        { href: u.pricesHref, label: u.pricesLink },
      ]}>
        <Hero lang={lang} tag={`📍 ${u.where}`} h1={<>{SVC_HUB_NAME[lang]}<br /><span className="accent">Antalya</span></>} desc={desc} waMsg={waMsg} />
        <section className="sec" aria-labelledby="all-h">
          <div className="ctr">
            <div className="sec-head"><h2 className="sec-h ff" id="all-h">{u.svcWord}</h2></div>
            <div className="price-grid">
              {SERVICES.map((s) => (
                <a key={s.id} href={serviceUrl(lang, s)} className="price-card" style={{ display: 'block' }}>
                  <div className="price-head"><span className="price-icon" aria-hidden="true">{s.icon}</span><div className="price-tr">{s.name[lang]}</div></div>
                  <p className="price-desc">{s.intro[lang]}</p>
                  <div style={{ fontSize: '.78rem', color: '#C9A96E', fontWeight: 700 }}>{TIME_TEXT[s.time][lang] === timeOf(lang, s) ? TIME_TEXT[s.time][lang] : timeOf(lang, s)}</div>
                </a>
              ))}
            </div>
          </div>
        </section>
        <section className="sec" style={{ background: 'rgba(0,0,0,.12)' }} aria-labelledby="dist-h">
          <div className="ctr" style={{ maxWidth: 900 }}>
            <div className="sec-head"><h2 className="sec-h ff" id="dist-h">{u.districts}</h2></div>
            <div>
              {sortD(lang, DISTRICTS).map((d) => (<a key={d.slug} href={districtUrl(lang, d)} style={linkChip}>{d.name[lang]}</a>))}
              {MAHALLE_PAGES.map((m) => (<a key={m.href} href={m.href} style={linkChip}>{m.name[lang]}</a>))}
            </div>
          </div>
        </section>
        <Cta lang={lang} waMsg={waMsg} text={u.photoPrice} />
        {otherLangLinks(lang, (l) => SERVICE_BASE[l])}
        <ReviewsBlock lang={lang} />
      </Shell>
    </>
  );
}
