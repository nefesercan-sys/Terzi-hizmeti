import type { MetadataRoute } from 'next';
import { lastModDate } from '@/lib/lastmod';
import { withTwin, twinUrl } from '@/lib/twin';
import { BLOG_YAZILARI } from '@/lib/blog-yazilari';
import { BLOG_INTL } from '@/lib/blog-intl';
import { OTEL_BOLGELERI } from '@/lib/otel-bolgeleri';
import { DISTRICTS, SERVICES, LANGS, SERVICE_BASE, districtUrl, serviceUrl, LAST_UPDATE, isIndexable, type Lang } from '@/lib/seo-data';
import { TLANGS, allNewPages, hubUrl, TR_HUB, TURIST_UPDATE } from '@/lib/turist-keten';
import { ILANGS, INTL, iUrl } from '@/lib/intl';
import { ZONE_SLUGS, zoneUrl } from '@/lib/intl-zones';
import { U_IDS, UL_LIST, uUrl, uLanguages } from '@/lib/uretim';
import { svcUrl } from '@/lib/intl-services';
import { fiyatUrl } from '@/lib/intl-fiyat';
import { hreflangFiyat, hreflangIletisim, hreflangSvc } from '@/lib/hreflang';
import { iletisimUrl } from '@/lib/intl-iletisim';
import { HIZMET_IDS, hizmetUrl, hizmetLanguages, sixForService } from '@/lib/intl-hizmet';
import { TOPIC_IDS, topicUrl, topicLanguages, sixAlt } from '@/lib/intl-topics';
import { KLANGS, kargoUrl, kargoLanguages } from '@/lib/kargo-terzi';
import { GLANGS, olcuUrl, olcuLanguages } from '@/lib/olcu-rehberi';
import { OLANGS, ozelUrl, ozelLanguages, OZEL_UPDATED } from '@/lib/ozel-siparis';
import { SSS_PATH, SSS_UPDATED, sssHreflang } from '@/lib/sss-merkezi';
import { PLANGS, promoUrl, promoAlternates, PROMO_LAST_UPDATE, PROMO_FOTOLAR } from '@/lib/promosyon-tekstil';

const SITE = "https://terzihizmeti.com.tr";
const NOW = new Date('2026-10-27');   // önceki sürümde değişen sayfalar
const NOW30 = new Date('2026-11-01'); // bu dalda içeriği değişen sayfalar
const OLD = new Date('2026-09-20');   // v36'da değişmeyen sayfalar (sahte güncelleme tarihi verme)
// İçeriği değişen sayfalar (yorum bölümü eklenenler dahil) — yeni içerik eklenince buraya ekle
const CHANGED = new Set(['', '/ru/uslugi-portnogo-antalya', '/antalya-terzi', '/antalya-terzi-fiyatlari', '/antalya-gelinlik-tadilati', '/antalya-uniforma-imalati', '/en/tailor-service-antalya', '/de/schneiderservice-antalya', '/gursu-terzi', '/hurma-terzi', '/liman-terzi', '/sarisu-terzi', '/uncali-terzi', '/keten-pamuk-ozel-dikim', '/en/linen-cotton-tailoring', '/de/leinen-baumwolle-schneiderei', '/ru/poshiv-lyon-hlopok', '/konyaalti-fermuar-tamiri', '/konyaalti-paca-kisaltma', '/otele-gelen-terzi-antalya', '/blog/2026-yaz-sezonu-gelinlik-tadilat-rehberi', '/anavera-tekstil', '/en/anavera-tekstil', '/de/anavera-tekstil', '/ru/anavera-tekstil']);
// Bu dalda (fix/icerik-seo-hatalar) metni değişen sayfalar: süreler, otel ücretsiz kuralı, SSS, doğrudan cevap, bölgeye özgü bölümler, fiyat kaynağı.
const CHANGED30 = new Set(['/kaban-palto-tadilati-antalya', '/yelek-tamiri-tadilati-antalya', '/mont-fermuar-degisimi-antalya', '/mont-tamiri-tadilati-antalya', '/canta-fermuar-tamiri-antalya', '/deri-ceket-tadilati-antalya', '/kot-pantolon-paca-kisaltma-antalya', '/kot-pantolon-daraltma-antalya', '/orijinal-kot-paca-yapimi-antalya', '/kot-ceket-mont-tadilati-antalya', '/kot-etek-kisaltma-daraltma-antalya', '', '/antalya-terzi', '/otele-gelen-terzi-antalya', '/antalya-terzi-fiyatlari', '/en/tailor-prices-antalya', '/de/schneider-preise-antalya', '/ru/ceny-portnoy-antalya', '/antalya-gelinlik-tadilati', '/antalya-uniforma-imalati', '/gursu-terzi', '/hurma-terzi', '/liman-terzi', '/sarisu-terzi', '/uncali-terzi', '/keten-pamuk-ozel-dikim', '/konyaalti-fermuar-tamiri', '/konyaalti-paca-kisaltma', '/en/tailor-service-antalya', '/ru/uslugi-portnogo-antalya', '/de/schneiderservice-antalya', '/en/hotel-tailor-antalya', '/ru/vyezdnoy-portnoy-antalya', '/de/schneider-service-hotel-antalya']);
// 9–10 Kasım 2026: başlık/açıklama (telefon başta), ücretsiz ifadesi, gelinlik süresi düzeltmeleriyle değişen sayfalar.
const NOW10 = new Date('2026-11-10');
const CHANGED10 = new Set(['', '/sokuk-yirtik-onarimi-antalya', '/astar-degisimi-tamiri-antalya', '/dugme-dikme-tamiri-antalya', '/mayo-tadilati-antalya', '/takim-elbise-tadilati-antalya', '/abiye-tadilati-antalya', '/antalya-gelinlik-tadilati', '/antalya-terzi', '/antalya-terzi-fiyatlari', '/antalya-uniforma-imalati', '/canta-fermuar-tamiri-antalya', '/de/schneider-service-hotel-antalya', '/de/schneiderservice-antalya', '/deri-ceket-tadilati-antalya', '/en/hotel-tailor-antalya', '/en/tailor-service-antalya', '/gursu-terzi', '/hurma-terzi', '/kaban-palto-tadilati-antalya', '/keten-pamuk-ozel-dikim', '/konyaalti-fermuar-tamiri', '/konyaalti-paca-kisaltma', '/kot-ceket-mont-tadilati-antalya', '/kot-etek-kisaltma-daraltma-antalya', '/kot-pantolon-daraltma-antalya', '/kot-pantolon-paca-kisaltma-antalya', '/liman-terzi', '/mont-fermuar-degisimi-antalya', '/mont-tamiri-tadilati-antalya', '/orijinal-kot-paca-yapimi-antalya', '/otele-gelen-terzi-antalya', '/ru/uslugi-portnogo-antalya', '/ru/vyezdnoy-portnoy-antalya', '/sarisu-terzi', '/uncali-terzi', '/yelek-tamiri-tadilati-antalya']);
const lm = (path: string) => (CHANGED10.has(path) ? NOW10 : CHANGED30.has(path) ? NOW30 : CHANGED.has(path) ? NOW : OLD);

export default function sitemap(): MetadataRoute.Sitemap {
  // OTEL_BOLGELERI verisini güvenli bir şekilde slug metin dizisine çeviriyoruz
  const bolgeListesi: string[] = Array.isArray(OTEL_BOLGELERI)
    ? OTEL_BOLGELERI.map((b) => (typeof b === 'string' ? b : b.slug || String(b)))
    : Object.keys(OTEL_BOLGELERI);

  // Otel bölgeleri için dinamik sayfalar (Niş Alt Sayfalar - Priority: 0.75)
  // Bölge başına TR/EN/RU/DE karşılıkları birbirine hreflang ile bağlanır (içerik bu dalda değişti: NOW30).
  const otelSayfalari: MetadataRoute.Sitemap = bolgeListesi.flatMap((slug) => {
    const urls = {
      tr: `${SITE}/otele-gelen-terzi-antalya/${slug}`,
      en: `${SITE}/en/hotel-tailor-antalya/${slug}`,
      ru: `${SITE}/ru/vyezdnoy-portnoy-antalya/${slug}`,
      de: `${SITE}/de/schneider-service-hotel-antalya/${slug}`,
    };
    // Ek 6 dilli karşılıklar (ZONE_SLUGS) varsa hreflang kümesi onları da içerir; aksi halde karşılıklılık bozulur.
    const extra = (ZONE_SLUGS as readonly string[]).includes(slug)
      ? Object.fromEntries(ILANGS.map((x) => [INTL[x].hreflang, `${SITE}${zoneUrl(x, slug as (typeof ZONE_SLUGS)[number])}`]))
      : {};
    const alternates = { languages: { ...urls, ...extra, 'x-default': urls.tr } };
    return Object.values(urls).map((url) => ({ url, lastModified: NOW10, changeFrequency: 'weekly' as const, priority: 0.75, alternates }));
  });

  // Sabit Sayfalar Hiyerarşisi
  const sabitSayfalar: MetadataRoute.Sitemap = [
    // 🌟 1. BİRİNCİL ZİRVE: ANA SAYFA (Priority: 1.0)
    { url: SITE, lastModified: lm(''), changeFrequency: 'daily', priority: 1.0 },

    // 📍 2. ANA ŞEHİR SAYFASI & MERKEZ HİZMETLER (Priority: 0.90)
    { url: `${SITE}/antalya-terzi`, lastModified: lm('/antalya-terzi'), changeFrequency: 'weekly', priority: 0.90 },
    { url: `${SITE}/otele-gelen-terzi-antalya`, lastModified: lm('/otele-gelen-terzi-antalya'), changeFrequency: 'weekly', priority: 0.90, alternates: withTwin({ languages: { tr: `${SITE}/otele-gelen-terzi-antalya`, en: `${SITE}/en/hotel-tailor-antalya`, ru: `${SITE}/ru/vyezdnoy-portnoy-antalya`, de: `${SITE}/de/schneider-service-hotel-antalya`, ...Object.fromEntries(ILANGS.map((x) => [INTL[x].hreflang, `${SITE}${zoneUrl(x, 'antalya')}`])), 'x-default': `${SITE}/otele-gelen-terzi-antalya` } }) },

    // 🏠 3. KONYAALTI MAHALLE SAYFALARI (Sıcak Lokal Müşteri - Priority: 0.85)
    ...['/en/tailor-pickup-delivery-antalya', '/de/schneider-abholservice-antalya', '/ru/portnoy-na-dom-antalya'].map((u) => ({ url: `${SITE}${u}`, lastModified: new Date('2026-12-17'), changeFrequency: 'weekly' as const, priority: 0.8 })),
    { url: `${SITE}/terzi-cagir-adrese-gelen-terzi`, lastModified: new Date('2026-12-17'), changeFrequency: 'weekly', priority: 0.85 },
    { url: `${SITE}/hurma-terzi`, lastModified: lm('/hurma-terzi'), changeFrequency: 'weekly', priority: 0.85 },
    { url: `${SITE}/liman-terzi`, lastModified: lm('/liman-terzi'), changeFrequency: 'weekly', priority: 0.85 },
    { url: `${SITE}/sarisu-terzi`, lastModified: lm('/sarisu-terzi'), changeFrequency: 'weekly', priority: 0.85 },
    { url: `${SITE}/uncali-terzi`, lastModified: lm('/uncali-terzi'), changeFrequency: 'weekly', priority: 0.85 },
    { url: `${SITE}/gursu-terzi`, lastModified: lm('/gursu-terzi'), changeFrequency: 'weekly', priority: 0.85 },

    // ✂️ 4. ÖZEL DİKİM & SPESİFİK TADİLATLAR (Priority: 0.82)
    { url: `${SITE}/keten-pamuk-ozel-dikim`, lastModified: lm('/keten-pamuk-ozel-dikim'), changeFrequency: 'weekly', priority: 0.82 },
    { url: `${SITE}/anavera-tekstil`, lastModified: lm('/anavera-tekstil'), changeFrequency: 'weekly', priority: 0.82 },
    { url: `${SITE}/en/anavera-tekstil`, lastModified: lm('/en/anavera-tekstil'), changeFrequency: 'weekly', priority: 0.82 },
    { url: `${SITE}/de/anavera-tekstil`, lastModified: lm('/de/anavera-tekstil'), changeFrequency: 'weekly', priority: 0.82 },
    { url: `${SITE}/ru/anavera-tekstil`, lastModified: lm('/ru/anavera-tekstil'), changeFrequency: 'weekly', priority: 0.82 },
    { url: `${SITE}/konyaalti-fermuar-tamiri`, lastModified: lm('/konyaalti-fermuar-tamiri'), changeFrequency: 'monthly', priority: 0.82 },
    { url: `${SITE}/mont-fermuar-degisimi-antalya`, lastModified: lm('/mont-fermuar-degisimi-antalya'), changeFrequency: 'monthly', priority: 0.8 },
  { url: `${SITE}/mont-tamiri-tadilati-antalya`, lastModified: lm('/mont-tamiri-tadilati-antalya'), changeFrequency: 'monthly', priority: 0.85 },
  { url: `${SITE}/kaban-palto-tadilati-antalya`, lastModified: lm('/kaban-palto-tadilati-antalya'), changeFrequency: 'monthly', priority: 0.8 },
  { url: `${SITE}/takim-elbise-tadilati-antalya`, lastModified: lm('/takim-elbise-tadilati-antalya'), changeFrequency: 'monthly', priority: 0.8 },
  { url: `${SITE}/mayo-tadilati-antalya`, lastModified: lm('/mayo-tadilati-antalya'), changeFrequency: 'monthly', priority: 0.8 },
  { url: `${SITE}/dugme-dikme-tamiri-antalya`, lastModified: lm('/dugme-dikme-tamiri-antalya'), changeFrequency: 'monthly', priority: 0.8 },
  { url: `${SITE}/astar-degisimi-tamiri-antalya`, lastModified: lm('/astar-degisimi-tamiri-antalya'), changeFrequency: 'monthly', priority: 0.8 },
  { url: `${SITE}/sokuk-yirtik-onarimi-antalya`, lastModified: lm('/sokuk-yirtik-onarimi-antalya'), changeFrequency: 'monthly', priority: 0.8 },
  { url: `${SITE}/abiye-tadilati-antalya`, lastModified: lm('/abiye-tadilati-antalya'), changeFrequency: 'monthly', priority: 0.82 },
  { url: `${SITE}/yelek-tamiri-tadilati-antalya`, lastModified: lm('/yelek-tamiri-tadilati-antalya'), changeFrequency: 'monthly', priority: 0.8 },
  { url: `${SITE}/canta-fermuar-tamiri-antalya`, lastModified: lm('/canta-fermuar-tamiri-antalya'), changeFrequency: 'monthly', priority: 0.8 },
  { url: `${SITE}/deri-ceket-tadilati-antalya`, lastModified: lm('/deri-ceket-tadilati-antalya'), changeFrequency: 'monthly', priority: 0.8 },
  { url: `${SITE}/kot-pantolon-paca-kisaltma-antalya`, lastModified: lm('/kot-pantolon-paca-kisaltma-antalya'), changeFrequency: 'monthly', priority: 0.8 },
  { url: `${SITE}/kot-pantolon-daraltma-antalya`, lastModified: lm('/kot-pantolon-daraltma-antalya'), changeFrequency: 'monthly', priority: 0.8 },
  { url: `${SITE}/orijinal-kot-paca-yapimi-antalya`, lastModified: lm('/orijinal-kot-paca-yapimi-antalya'), changeFrequency: 'monthly', priority: 0.8 },
  { url: `${SITE}/kot-ceket-mont-tadilati-antalya`, lastModified: lm('/kot-ceket-mont-tadilati-antalya'), changeFrequency: 'monthly', priority: 0.8 },
  { url: `${SITE}/kot-etek-kisaltma-daraltma-antalya`, lastModified: lm('/kot-etek-kisaltma-daraltma-antalya'), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${SITE}/konyaalti-paca-kisaltma`, lastModified: lm('/konyaalti-paca-kisaltma'), changeFrequency: 'monthly', priority: 0.82 },
    { url: `${SITE}/antalya-gelinlik-tadilati`, lastModified: lm('/antalya-gelinlik-tadilati'), changeFrequency: 'monthly', priority: 0.82 },
    { url: `${SITE}/antalya-terzi-fiyatlari`, lastModified: lm('/antalya-terzi-fiyatlari'), changeFrequency: 'weekly', priority: 0.90 },
    { url: `${SITE}/en/tailor-prices-antalya`, lastModified: lm('/en/tailor-prices-antalya'), changeFrequency: 'weekly', priority: 0.85 },
    { url: `${SITE}/de/schneider-preise-antalya`, lastModified: lm('/de/schneider-preise-antalya'), changeFrequency: 'weekly', priority: 0.85 },
    { url: `${SITE}/ru/ceny-portnoy-antalya`, lastModified: lm('/ru/ceny-portnoy-antalya'), changeFrequency: 'weekly', priority: 0.85 },
    { url: `${SITE}/antalya-uniforma-imalati`, lastModified: lm('/antalya-uniforma-imalati'), changeFrequency: 'monthly', priority: 0.82 },

    // 🌍 5. ÇOK DİLLİ LANDING SAYFALARI (Priority: 0.80 / 0.78)
    { url: `${SITE}/en/tailor-service-antalya`, lastModified: lm('/en/tailor-service-antalya'), changeFrequency: 'weekly', priority: 0.80 },
    { url: `${SITE}/ru/uslugi-portnogo-antalya`, lastModified: lm('/ru/uslugi-portnogo-antalya'), changeFrequency: 'weekly', priority: 0.80 },
    { url: `${SITE}/de/schneiderservice-antalya`, lastModified: lm('/de/schneiderservice-antalya'), changeFrequency: 'weekly', priority: 0.80 },
    { url: `${SITE}/en/hotel-tailor-antalya`, lastModified: lm('/en/hotel-tailor-antalya'), changeFrequency: 'weekly', priority: 0.80, alternates: withTwin({ languages: { tr: `${SITE}/otele-gelen-terzi-antalya`, en: `${SITE}/en/hotel-tailor-antalya`, ru: `${SITE}/ru/vyezdnoy-portnoy-antalya`, de: `${SITE}/de/schneider-service-hotel-antalya`, ...Object.fromEntries(ILANGS.map((x) => [INTL[x].hreflang, `${SITE}${zoneUrl(x, 'antalya')}`])), 'x-default': `${SITE}/otele-gelen-terzi-antalya` } }) },
    { url: `${SITE}/ru/vyezdnoy-portnoy-antalya`, lastModified: lm('/ru/vyezdnoy-portnoy-antalya'), changeFrequency: 'weekly', priority: 0.80, alternates: withTwin({ languages: { tr: `${SITE}/otele-gelen-terzi-antalya`, en: `${SITE}/en/hotel-tailor-antalya`, ru: `${SITE}/ru/vyezdnoy-portnoy-antalya`, de: `${SITE}/de/schneider-service-hotel-antalya`, ...Object.fromEntries(ILANGS.map((x) => [INTL[x].hreflang, `${SITE}${zoneUrl(x, 'antalya')}`])), 'x-default': `${SITE}/otele-gelen-terzi-antalya` } }) },
    { url: `${SITE}/de/schneider-service-hotel-antalya`, lastModified: lm('/de/schneider-service-hotel-antalya'), changeFrequency: 'weekly', priority: 0.80, alternates: withTwin({ languages: { tr: `${SITE}/otele-gelen-terzi-antalya`, en: `${SITE}/en/hotel-tailor-antalya`, ru: `${SITE}/ru/vyezdnoy-portnoy-antalya`, de: `${SITE}/de/schneider-service-hotel-antalya`, ...Object.fromEntries(ILANGS.map((x) => [INTL[x].hreflang, `${SITE}${zoneUrl(x, 'antalya')}`])), 'x-default': `${SITE}/otele-gelen-terzi-antalya` } }) },
    { url: `${SITE}/en/linen-cotton-tailoring`, lastModified: lm('/en/linen-cotton-tailoring'), changeFrequency: 'weekly', priority: 0.78 },
    { url: `${SITE}/ru/poshiv-lyon-hlopok`, lastModified: lm('/ru/poshiv-lyon-hlopok'), changeFrequency: 'weekly', priority: 0.78 },
    { url: `${SITE}/de/leinen-baumwolle-schneiderei`, lastModified: lm('/de/leinen-baumwolle-schneiderei'), changeFrequency: 'weekly', priority: 0.78 },

    // 📝 6. BLOG İÇERİKLERİ (Priority: 0.70 / 0.60)
    { url: `${SITE}/blog`, lastModified: lm('/blog'), changeFrequency: 'weekly', priority: 0.70 },
    { url: `${SITE}/blog/2026-yaz-sezonu-gelinlik-tadilat-rehberi`, lastModified: lm('/blog/2026-yaz-sezonu-gelinlik-tadilat-rehberi'), changeFrequency: 'monthly', priority: 0.60 },
    ...BLOG_YAZILARI.map((y) => ({ url: `${SITE}/blog/${y.slug}`, lastModified: new Date(y.tarih), changeFrequency: 'monthly' as const, priority: 0.60 })),
    ...BLOG_INTL.map((b) => ({ url: `${SITE}/${b.lang}/blog/${b.slug}`, lastModified: new Date(b.date), changeFrequency: 'monthly' as const, priority: 0.60 })),
  ];

  // 🔎 7. BÖLGE × HİZMET SEO SAYFALARI (4 dil, hreflang karşılıklı)
  const SEO_DATE = new Date(LAST_UPDATE);
  const alt = (urlFor: (l: Lang) => string, ok: (l: Lang) => boolean = () => true) => {
    const ls = LANGS.filter(ok);
    return { languages: Object.fromEntries([...ls.map((l) => [l, `${SITE}${urlFor(l)}`]), ['x-default', `${SITE}${urlFor(ls.includes('tr') ? 'tr' : 'en')}`]]) };
  };
  const seoSayfalari: MetadataRoute.Sitemap = [
    ...LANGS.map((l) => ({ url: `${SITE}${SERVICE_BASE[l]}`, lastModified: SEO_DATE, changeFrequency: 'weekly' as const, priority: 0.8, alternates: withTwin((() => { const a = alt((x) => SERVICE_BASE[x]); return { languages: { ...a.languages, ...sixAlt('tamir') } }; })()) })),
    ...SERVICES.flatMap((s) => LANGS.map((l) => ({ url: `${SITE}${serviceUrl(l, s)}`, lastModified: SEO_DATE, changeFrequency: 'monthly' as const, priority: 0.78, alternates: withTwin((() => { const a = alt((x) => serviceUrl(x, s)); return { languages: { ...a.languages, ...sixForService(s.slug.tr) } }; })()) }))),
    ...DISTRICTS.flatMap((d) => LANGS.filter((l) => isIndexable(l, d.slug)).map((l) => ({ url: `${SITE}${districtUrl(l, d)}`, lastModified: SEO_DATE, changeFrequency: 'monthly' as const, priority: 0.76, alternates: withTwin(alt((x) => districtUrl(x, d), (x) => isIndexable(x, d.slug))) }))),
  ];

  // 🧵 8. TURİST KETEN & PAMUK ÖZEL DİKİM + EKSPRES TADİLAT (EN/DE/RU; hub'ın TR karşılığı da hreflang'a dahil)
  const tAlt = (urlFor: (l: 'en' | 'de' | 'ru') => string) => ({
    languages: Object.fromEntries([...TLANGS.map((l) => [l, `${SITE}${urlFor(l)}`]), ['x-default', `${SITE}${urlFor('en')}`]]),
  });
  const turistSayfalari: MetadataRoute.Sitemap = allNewPages().flatMap((pg) =>
    TLANGS.map((l) => ({ url: `${SITE}${pg.urlFor(l)}`, lastModified: new Date(TURIST_UPDATE), changeFrequency: 'monthly' as const, priority: pg.id === 'express' ? 0.8 : 0.77, alternates: withTwin(tAlt(pg.urlFor)) })),
  );
  // Hub sayfaları sabitSayfalar'da zaten var; hreflang eşleşmesi için ayrıca alternates ile aşağıda güncellenir.
  const hubAlt = { languages: { tr: `${SITE}${TR_HUB}`, ...Object.fromEntries(TLANGS.map((l) => [l, `${SITE}${hubUrl(l)}`])), ...sixAlt('keten'), 'x-default': `${SITE}${TR_HUB}` } };
  sabitSayfalar.forEach((e) => {
    if (e.url === `${SITE}${TR_HUB}` || TLANGS.some((l) => e.url === `${SITE}${hubUrl(l)}`)) {
      e.alternates = hubAlt;
      e.lastModified = new Date(TURIST_UPDATE);
    }
  });

  const anaveraAlt = { languages: topicLanguages('tekstil') };
  sabitSayfalar.forEach((e) => { if (/\/anavera-tekstil$/.test(e.url)) e.alternates = anaveraAlt; });
  // 📞 9. İLETİŞİM SAYFALARI (4 dil, hreflang karşılıklı) — "terzi can telefon / iletişim / adres" aramaları
  const CONTACT: Record<'tr' | 'en' | 'ru' | 'de', string> = {
    tr: '/iletisim', en: '/en/contact-tailor-antalya', ru: '/ru/kontakty-portnoy-antalya', de: '/de/kontakt-schneider-antalya',
  };
  const contactAlt = { languages: hreflangIletisim() }; // 4 + 6 dil tek küme (lib/hreflang.ts)
  const iletisimSayfalari: MetadataRoute.Sitemap = (Object.keys(CONTACT) as (keyof typeof CONTACT)[]).map((l) => ({
    url: `${SITE}${CONTACT[l]}`, lastModified: new Date(LAST_UPDATE), changeFrequency: 'monthly' as const, priority: l === 'tr' ? 0.85 : 0.8, alternates: withTwin(contactAlt),
  }));

  // Ek turist dilleri (ES/FR/PL/UK/NL/AR): tek tanıtım sayfası, kendi aralarında hreflang.
  const intlAlt = { languages: { tr: `${SITE}/antalya-terzi`, en: `${SITE}/en/tailor-service-antalya`, ru: `${SITE}/ru/uslugi-portnogo-antalya`, de: `${SITE}/de/schneiderservice-antalya`, ...Object.fromEntries(ILANGS.map((l) => [INTL[l].hreflang, `${SITE}${iUrl(l)}`])), 'x-default': `${SITE}/antalya-terzi` } };
  const intlSayfalari: MetadataRoute.Sitemap = ILANGS.map((l) => ({
    url: `${SITE}${iUrl(l)}`, lastModified: new Date(LAST_UPDATE), changeFrequency: 'monthly' as const, priority: 0.7, alternates: withTwin(intlAlt),
  }));

  // Dört ana hizmet sayfası, 6 ek dil sayfasının hreflang kümesinin üyesidir: karşılıklılık için aynı kümeyi taşırlar.
  const intlHubUrls = new Set([`${SITE}/antalya-terzi`, `${SITE}/en/tailor-service-antalya`, `${SITE}/ru/uslugi-portnogo-antalya`, `${SITE}/de/schneiderservice-antalya`]);
  sabitSayfalar.forEach((e) => { if (intlHubUrls.has(e.url)) e.alternates = intlAlt; });

  // Otel bölgesi derinlik sayfaları (6 dil × 6 bölge): bölge başına TR/EN/RU/DE karşılıklarıyla hreflang
  const zoneSayfalari: MetadataRoute.Sitemap = ZONE_SLUGS.flatMap((z) => {
    const alt = { languages: {
      tr: `${SITE}/otele-gelen-terzi-antalya${z === 'antalya' ? '' : `/${z}`}`, en: `${SITE}/en/hotel-tailor-antalya${z === 'antalya' ? '' : `/${z}`}`, ru: `${SITE}/ru/vyezdnoy-portnoy-antalya${z === 'antalya' ? '' : `/${z}`}`, de: `${SITE}/de/schneider-service-hotel-antalya${z === 'antalya' ? '' : `/${z}`}`,
      ...Object.fromEntries(ILANGS.map((x) => [INTL[x].hreflang, `${SITE}${zoneUrl(x, z)}`])), 'x-default': z === 'antalya' ? `${SITE}/otele-gelen-terzi-antalya` : `${SITE}/otele-gelen-terzi-antalya/${z}`,
    } };
    return ILANGS.map((l) => ({ url: `${SITE}${zoneUrl(l, z)}`, lastModified: new Date(LAST_UPDATE), changeFrequency: 'monthly' as const, priority: 0.65, alternates: withTwin(alt) }));
  });

  // Hizmetler ve kumaşlar sayfası (6 dil, kendi hreflang kümesi)
  const svcAlt = { languages: hreflangSvc() };
  const svcSayfalari: MetadataRoute.Sitemap = ILANGS.map((l) => ({ url: `${SITE}${svcUrl(l)}`, lastModified: new Date(LAST_UPDATE), changeFrequency: 'monthly' as const, priority: 0.75, alternates: withTwin(svcAlt) }));
  const fiyatAlt = { languages: hreflangFiyat() }; // 4 dilli + 6 dilli fiyat sayfaları tek 10 dilli küme, x-default TR
  const fiyat4 = new Set([`${SITE}/antalya-terzi-fiyatlari`, `${SITE}/en/tailor-prices-antalya`, `${SITE}/de/schneider-preise-antalya`, `${SITE}/ru/ceny-portnoy-antalya`]);
  sabitSayfalar.forEach((e) => { if (fiyat4.has(e.url)) e.alternates = fiyatAlt; });
  const fiyatSayfalari: MetadataRoute.Sitemap = ILANGS.map((l) => ({ url: `${SITE}${fiyatUrl(l)}`, lastModified: new Date(LAST_UPDATE), changeFrequency: 'monthly' as const, priority: 0.75, alternates: withTwin(fiyatAlt) }));
  const iletAlt = { languages: hreflangIletisim() };
  const iletSayfalari: MetadataRoute.Sitemap = ILANGS.map((l) => ({ url: `${SITE}${iletisimUrl(l)}`, lastModified: new Date(LAST_UPDATE), changeFrequency: 'monthly' as const, priority: 0.7, alternates: withTwin(iletAlt) }));

  // Promosyon / reklam tekstili ve baskılı bez çanta imalatı (10 dil, hreflang karşılıklı; x-default: EN)
  const promoSayfalari: MetadataRoute.Sitemap = PLANGS.map((l) => ({
    url: promoUrl(l), lastModified: new Date(PROMO_LAST_UPDATE), changeFrequency: 'monthly' as const, priority: 0.8, alternates: withTwin({ languages: promoAlternates() }), images: PROMO_FOTOLAR.map((f) => `${SITE}${f.src}`),
  }));

  // Aynı URL birden fazla bölümde üretilebilir; ilk kayıt (sabit sayfalar) korunur.
  // Çift kayıtta ilk kayıt kalır; ilkinde hreflang yoksa sonraki kaydın alternates'i ona taşınır (karşılıklı hreflang bozulmasın).
  const gorulen = new Map<string, MetadataRoute.Sitemap[number]>();
  const konuSayfalari: MetadataRoute.Sitemap = TOPIC_IDS.flatMap((t) => ILANGS.map((l) => ({
    url: `${SITE}${topicUrl(l, t)}`, lastModified: new Date(LAST_UPDATE), changeFrequency: 'monthly' as const, priority: 0.75,
    alternates: withTwin({ languages: topicLanguages(t) }),
  })));
  const hizmetSayfalari: MetadataRoute.Sitemap = HIZMET_IDS.flatMap((h) => ILANGS.map((l) => ({
    url: `${SITE}${hizmetUrl(l, h)}`, lastModified: new Date(LAST_UPDATE), changeFrequency: 'monthly' as const, priority: 0.72, alternates: withTwin({ languages: hizmetLanguages(h) }),
  })));
  const uretimSayfalari: MetadataRoute.Sitemap = U_IDS.flatMap((u) => UL_LIST.map((l) => ({
    url: `${SITE}${uUrl(l, u)}`, lastModified: new Date(LAST_UPDATE), changeFrequency: 'monthly' as const, priority: 0.78, alternates: withTwin({ languages: uLanguages(u) }),
  })));
  // Sık sorulan sorular merkezi (TR/EN/RU/DE, karşılıklı hreflang)
  const sssSayfalari: MetadataRoute.Sitemap = (Object.keys(SSS_PATH) as (keyof typeof SSS_PATH)[]).map((l) => ({
    url: `${SITE}${SSS_PATH[l]}`, lastModified: new Date(SSS_UPDATED), changeFrequency: 'monthly' as const, priority: 0.8, alternates: withTwin({ languages: sssHreflang() }),
  }));
  const kargoSayfalari: MetadataRoute.Sitemap = KLANGS.map((l) => ({
    url: `${SITE}${kargoUrl(l)}`, lastModified: new Date(LAST_UPDATE), changeFrequency: 'monthly' as const, priority: 0.8, alternates: withTwin({ languages: kargoLanguages() }),
  }));
  const olcuSayfalari: MetadataRoute.Sitemap = GLANGS.map((l) => ({
    url: `${SITE}${olcuUrl(l)}`, lastModified: new Date('2026-11-08'), changeFrequency: 'monthly' as const, priority: 0.7, alternates: withTwin({ languages: olcuLanguages() }),
  }));
  const ozelSayfalari: MetadataRoute.Sitemap = OLANGS.map((l) => ({
    url: `${SITE}${ozelUrl(l)}`, lastModified: new Date(OZEL_UPDATED), changeFrequency: 'monthly' as const, priority: 0.8, alternates: withTwin({ languages: ozelLanguages() }),
  }));
  const hepsi = [...sabitSayfalar, ...sssSayfalari, ...kargoSayfalari, ...ozelSayfalari, ...olcuSayfalari, ...otelSayfalari, ...seoSayfalari, ...turistSayfalari, ...iletisimSayfalari, ...intlSayfalari, ...zoneSayfalari, ...svcSayfalari, ...fiyatSayfalari, ...iletSayfalari, ...konuSayfalari, ...hizmetSayfalari, ...uretimSayfalari, ...promoSayfalari];
  for (const e of hepsi) {
    const ilk = gorulen.get(e.url);
    if (!ilk) gorulen.set(e.url, e);
    else if (!ilk.alternates && e.alternates) ilk.alternates = e.alternates;
  }
  // swaphubs.com'da asıl olan EN/DE/RU kopya sayfalar (lib/twin.ts) bu sitemap'e girmez; hreflang kümeleri swaphubs karşılığını gösterir.
  return [...gorulen.values()]
    .filter((e) => twinUrl(e.url) === e.url)
    .map((e) => (e.alternates ? { ...e, alternates: withTwin(e.alternates) } : e))
    // Gerçek içerik tarihi (lib/lastmod.json, scripts/lastmod.mjs); kaydı olmayan yeni sayfada yukarıdaki tarih kalır
    .map((e) => ({ ...e, lastModified: lastModDate(e.url, e.lastModified instanceof Date ? e.lastModified : new Date(e.lastModified ?? Date.now())) }));
}
