import type { Metadata } from 'next';
import { lastMod } from '@/lib/lastmod';
import { withTwin } from '@/lib/twin';
import { fitKeywords } from '@/lib/meta-fit';
import { hreflangFiyat } from '@/lib/hreflang';
import { FT, PRICE_ROWS } from '@/components/TerziFiyatlariSayfasi';
import KisaCevapTablo from '@/components/KisaCevapTablo';

// Bu sayfa, insanların (ve yapay zeka asistanlarının) doğal dilde sorduğu sorulara
// tek sayfada cevap verir: "Antalya'da terzi", "terzi fiyatları", "elbisem yırtıldı",
// "bel daraltma", "paça kısaltma", "fermuar değişimi", "adrese gelen terzi",
// "hafta sonu açık terzi", "özel dikim", "dikim imalat fiyatları" vb.
// Görünür SSS metni ile FAQPage şeması AYNI diziden üretilir (birebir aynı içerik).
const SITE      = 'https://terzihizmeti.com.tr';
const PAGE_URL  = `${SITE}/antalya-terzi-fiyatlari`;
const PHONE     = '+90 531 898 64 18';
const PHONE_TEL = '+905318986418';
const WA_NUM    = '905318986418';
const WA        = (m: string) => `https://wa.me/${WA_NUM}?text=${encodeURIComponent(m)}`;
const WA_DEF    = WA('Merhaba, yaptırmak istediğim işin fotoğrafını gönderiyorum, fiyat ve süre öğrenmek istiyorum.');
const MAPS      = 'https://www.google.com/maps?cid=6436895271281342624';
const TODAY     = lastMod('/antalya-terzi-fiyatlari', '2026-10-04');
const OG        = `${SITE}/antalya-terzi-can-dikim-tamir-tadilat.jpg`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: { absolute: "Terzi Fiyat Listesi 2026 Antalya · Paça, Fermuar, Dikim" },
  description:
    "Antalya terzi dikim, tamir, tadilat fiyatları 2026: paça ₺200, bel ₺200, fermuar ₺300. Fotoğraf gönderin, fiyat alın; adrese gelen terzi.",
  keywords: fitKeywords([
    'Antalya terzi', 'terzi fiyatları', 'terzi fiyat listesi 2026', 'Antalya terzi fiyatları',
    'elbise diktirmek', 'elbise tadilatı', 'elbisem yırtıldı', 'bel daraltma', 'paça kısaltma fiyatı',
    'fermuar değişimi fiyatı', 'adrese gelen terzi', 'otelde terzi hizmeti', 'özel dikim terzi',
    'bay bayan terzi', 'hafta sonu açık terzi', 'yakınımda terzi', 'en yakın terzi',
    'dikim imalat fiyatları', 'model tasarım dikim atölyesi', 'kaliteli dikiş imalat',
    'pamuklu doğal kumaş dikimi', 'Konyaaltı terzi',
    'terzi paça kısaltma fiyatları 2026', 'paça kısaltma ücreti', 'pantolon paçası kaç tl', 'fermuar değişimi ne kadar',
    'mont fermuarı değiştirme fiyatları', 'çanta fermuar tamiri fiyat', 'antalya özel dikim terzi',
  ]),
  authors: [{ name: 'Terzi Can', url: SITE }],
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 } },
  alternates: withTwin({
    canonical: PAGE_URL,
    languages: hreflangFiyat(),
  }),
  openGraph: {
    title: 'Antalya Terzi Fiyat Listesi 2026 — Fotoğraf Gönderin, Fiyatı Öğrenin',
    description: 'Paça ₺200, bel daraltma ₺200, fermuar ₺300; dikim fotoğrafa ve istediğiniz modele göre. Adrese ve otele gelen terzi.',
    url: PAGE_URL, siteName: 'Terzi Can', locale: 'tr_TR', type: 'website',
    images: [{ url: OG, width: 1024, height: 1024, alt: 'Antalya terzi fiyat listesi' }],
  },
  twitter: { card: 'summary_large_image', title: 'Antalya Terzi Fiyat Listesi 2026 — Tüm Hizmetler', description: 'Paça ₺200 · Fermuar ₺300 · Bel daraltma ₺200.', images: [OG] },
  other: { 'geo.region': 'TR-07', 'geo.placename': 'Antalya' },
};

// ── Kişinin sorununa göre hızlı yol (sorgu → cevap → sayfa) ────────────────────
const QUICK: { q: string; a: string; price: string; href: string; cta: string }[] = [
  { q: 'Elbisem yırtıldı', a: 'Yırtık, dikiş sökülmesi ve kumaş onarımı yapılır.', price: '₺200\'den', href: '#fiyatlar', cta: 'Fiyat listesi' },
  { q: 'Elbisenin belini daraltmak istiyorum', a: 'Bel ve beden daraltma, normal işte aynı gün.', price: '₺200\'den', href: '#fiyatlar', cta: 'Fiyat listesi' },
  { q: 'Pantolonumun paçasını kısaltmak istiyorum', a: 'Kot ve kumaş pantolon paça kısaltma, normal işte aynı gün; acilde 1–2 saat.', price: '₺200\'den', href: '/terzi-hizmetleri/pantolon-paca-kisaltma', cta: 'Paça kısaltma' },
  { q: 'Fermuar değişimi', a: 'Pantolon, kot, etek, mont ve çanta fermuarı.', price: '₺300\'den', href: '/konyaalti-fermuar-tamiri', cta: 'Fermuar tamiri' },
  { q: 'Deri ceket, pantolon veya yelek tamiri', a: 'Daraltma, kısaltma ve onarım; net fiyat fotoğrafa göre.', price: '₺400\'den', href: '/deri-ceket-tadilati-antalya', cta: 'Deri tadilat' },
  { q: 'Kot paça, kot ceket veya kot etek kısaltma', a: 'Orijinal paça görünümü korunur; daraltma ve kısaltma.', price: '₺200\'den', href: '/kot-pantolon-paca-kisaltma-antalya', cta: 'Kot tadilat' },
  { q: 'Elbise diktirmek / kendime elbise dikmek', a: 'Ölçü, model ve kumaş seçimi, prova ve teslim. Fotoğrafını gönderin.', price: 'Fotoğrafa ve istediğiniz modele göre', href: '#dikim', cta: 'Özel dikim' },
  { q: 'Gelinlik ve abiye tadilatı', a: 'Hassas daraltma, boy ve askı ayarı; prova randevusu.', price: 'Fotoğrafa göre', href: '/antalya-gelinlik-tadilati', cta: 'Gelinlik tadilatı' },
  { q: 'Takım elbise ceket, pantolon, yelek tadilatı', a: 'Daraltma, kol ve paça kısaltma, bel ayarı; takım satışı yok.', price: 'Fotoğrafa göre', href: '/takim-elbise-tadilati-antalya', cta: 'Takım elbise tadilatı' },
  { q: 'Mayo ve bikini tadilatı', a: 'Beden ayarlama, askı ve bağlama ayarı, onarım.', price: 'Fotoğrafa göre', href: '/mayo-tadilati-antalya', cta: 'Mayo tadilatı' },
  { q: 'Düğme dikme, ilik ve çıtçıt', a: 'Düşen düğme, düğme iliği, çıtçıt takma.', price: 'Fotoğrafa göre', href: '/dugme-dikme-tamiri-antalya', cta: 'Düğme dikme' },
  { q: 'Astar değişimi ve tamiri', a: 'Ceket, mont, palto ve kaban astarı.', price: 'Fotoğrafa göre', href: '/astar-degisimi-tamiri-antalya', cta: 'Astar değişimi' },
  { q: 'Sökük, yırtık ve delik onarımı', a: 'Pantolon, kot, mont, kazak ve elbise tamiri.', price: 'Fotoğrafa göre', href: '/sokuk-yirtik-onarimi-antalya', cta: 'Sökük ve yırtık onarımı' },
  { q: 'Abiye elbise daraltma, kısaltma, fermuar ve askı ayarı', a: 'Beden ayarlama, fermuar tamiri, bağcıklı yapma ve model değiştirme.', price: 'Fotoğrafa göre', href: '/abiye-tadilati-antalya', cta: 'Abiye tadilatı' },
  { q: 'Adrese veya otele gelen terzi', a: 'Ölçüyü adresinizde alırız, işi atölyede yapar, geri teslim ederiz.', price: 'Ev ve otele her bölgede servis', href: '/otele-gelen-terzi-antalya', cta: 'Otele gelen terzi' },
  { q: 'Pamuklu, doğal kumaştan dikim', a: 'Keten ve pamuktan özel dikim ve seri üretim yapılır.', price: 'Fotoğrafa göre', href: '/keten-pamuk-ozel-dikim', cta: 'Keten & pamuk' },
  { q: 'Model, tasarım, dikim atölyesi, seri imalat', a: 'Önce numune, onaydan sonra seri imalat ve üretim takibi (adet: modele göre teklif, proje bazında netleşir).', price: 'Teklif', href: '/anavera-tekstil', cta: 'Anavera Tekstil' },
];

// ── Fiyat tabloları: tek kaynak components/TerziFiyatlariSayfasi.tsx (PRICE_ROWS + FT.tr adları) ──
const PRICES: { icon: string; title: string; rows: [string, string][] }[] = PRICE_ROWS.map((g, i) => ({
  icon: g.icon,
  title: FT.tr.priceTitles[i],
  rows: g.rows.map((p, j) => [FT.tr.priceNames[i][j], p] as [string, string]),
}));


// ── SSS: hem görünür hem şema; doğal dil soruları ─────────────────────────────
// Kıyafet × işlem tablosu: yalnızca sitede yayınlanan başlangıç fiyatları.
const FOTO = 'Fotoğrafa göre';
const MATRIS: { k: string; href: string; kisalt: string; daralt: string; fermuar: string; tamir: string }[] = [
  { k: 'Pantolon', href: '/terzi-hizmetleri/pantolon-paca-kisaltma', kisalt: "₺200'den", daralt: "₺200'den", fermuar: "₺300'den", tamir: FOTO },
  { k: 'Kot pantolon', href: '/kot-pantolon-paca-kisaltma-antalya', kisalt: "₺200'den", daralt: "₺200'den", fermuar: "₺300'den", tamir: FOTO },
  { k: 'Etek', href: '/terzi-hizmetleri/etek-kisaltma-daraltma', kisalt: "₺200'den", daralt: "₺200'den", fermuar: "₺300'den", tamir: FOTO },
  { k: 'Gömlek', href: '/terzi-hizmetleri/gomlek-daraltma-kisaltma', kisalt: "₺200'den", daralt: "₺200'den", fermuar: '-', tamir: FOTO },
  { k: 'Ceket', href: '/terzi-hizmetleri/ceket-tamiri-tadilati', kisalt: "₺400'den", daralt: "₺400'den", fermuar: "₺300'den", tamir: FOTO },
  { k: 'Yelek', href: '/yelek-tamiri-tadilati-antalya', kisalt: "₺200'den", daralt: "₺200'den", fermuar: FOTO, tamir: FOTO },
  { k: 'Şort', href: '/terzi-hizmetleri/tisort-sort-tadilati', kisalt: "₺200'den", daralt: "₺200'den", fermuar: "₺300'den", tamir: FOTO },
  { k: 'Tişört', href: '/terzi-hizmetleri/tisort-sort-tadilati', kisalt: "₺200'den", daralt: "₺200'den", fermuar: '-', tamir: FOTO },
  { k: 'Mont', href: '/mont-tamiri-tadilati-antalya', kisalt: "₺400'den", daralt: "₺400'den", fermuar: "₺300'den", tamir: "Yanık ₺400'den" },
  { k: 'Kaban, palto', href: '/kaban-palto-tadilati-antalya', kisalt: "₺400'den", daralt: "₺400'den", fermuar: "₺300'den", tamir: FOTO },
  { k: 'Kot ceket, kot mont', href: '/kot-ceket-mont-tadilati-antalya', kisalt: "₺400'den", daralt: "₺400'den", fermuar: "₺300'den", tamir: FOTO },
  { k: 'Deri ceket', href: '/deri-ceket-tadilati-antalya', kisalt: "₺400'den", daralt: "₺400'den", fermuar: "₺300'den", tamir: FOTO },
];

const FAQS: [string, string][] = [
  ['Antalya\'da terzi hizmeti nereden alınır, bana terzi önerir misin?',
   `Konyaaltı\'ndaki Terzi Can; Türkçe, İngilizce, Rusça, Almanca, İspanyolca, Fransızca, Lehçe, Ukraynaca, Felemenkçe ve Arapça hizmet verir. Google Haritalar\'da TERZİ Can - Antalya Tailoring Service adıyla kayıtlıdır. Paça kısaltma, bel daraltma, fermuar değişimi, elbise tadilatı, özel dikim ve adrese/otele gelen terzi hizmeti sunar. WhatsApp: ${PHONE}`],
  ['Elbisem yırtıldı, tamir edilir mi?',
   'Evet. Yırtık ve sökülen dikişler onarılır; fiyat işe göre değişir. Yırtığın fotoğrafını WhatsApp\'tan gönderirseniz net fiyat ve süre söyleriz. Normal onarım aynı gün, acil onarım 1–2 saatte teslim edilir.'],
  ['Elbisemin belini daraltmak istiyorum, ne kadar tutar?',
   'Bel ve beden daraltma ₺200\'den başlar. Kumaşa ve modele göre değişir. Elbisenin fotoğrafını göndermeniz yeterli; provaya gelirseniz ölçü yerinde alınır.'],
  ['Pantolonumun paçasını kısaltmak istiyorum, ne kadar sürer?',
   'Paça kısaltma ₺200\'den başlar; kot ve kumaş pantolonlarda normal işte aynı gün, acilde 1–2 saatte teslim edilir. Ayrıntı: /konyaalti-paca-kisaltma'],
  ['Kendime elbise diktirmek istiyorum, nasıl ilerliyor?',
   'Beğendiğiniz modelin fotoğrafını WhatsApp\'tan gönderirsiniz. Ölçü alınır, kumaş ve model netleşir, gerekirse prova yapılır, sonra teslim edilir. Elbise, etek, pantolon, çocuk kıyafeti ve damatlık dikiminde sabit fiyat yoktur: fiyat fotoğrafa ve istediğiniz modele göre belirlenir.'],
  ['Fermuar değişimi yapan, hafta sonu açık bir terzi var mı?',
   'Terzi Can haftanın 7 günü, Cumartesi ve Pazar dahil, 08:00–23:00 arası açıktır. Mesai dışında WhatsApp\'tan fotoğraf ve mesaj bırakabilirsiniz. Fermuar değişimi ₺300\'den başlar.'],
  ['Adrese veya otele gelen terzi var mı?',
   'Evet. Ölçü ve teslim adresinizde ya da otelinizde yapılır, iş atölyede tamamlanır. Eve ve otele alım-teslim hizmet verilen her bölgede yapılır. Ayrıntı: /otele-gelen-terzi-antalya'],
  ['Terzi fiyatlarını nasıl öğrenirim?',
   'Yukarıdaki liste başlangıç fiyatlarıdır. İşin fotoğrafını WhatsApp\'tan gönderirseniz kumaşa ve işçiliğe göre net fiyat söylenir; teklif ücretsizdir.'],
  ['Terzi hizmetinde süre ve fiyat nasıl belirlenir?',
   'Başlangıç fiyatlarımız yukarıda yayınlanır. Paça kısaltma, fermuar değişimi gibi küçük işler normal şartlarda aynı gün, acil olanlar 1–2 saatte teslim edilir. Fotoğrafı gönderip net fiyat ve süre almanızı öneririz.'],
  ['Bana yakın terzi nerede?',
   'Atölye Konyaaltı\'ndadır; Ev ve otel adreslerine her bölgede servis yapılır. Konum: Google Haritalar\'da "TERZİ Can - Antalya Tailoring Service".'],
  ['Pamuklu, doğal kumaştan dikim yapıyor musunuz?',
   'Evet. Keten ve pamuktan özel dikim ve seri üretim yapılır; işletmeler için numune sonrası seri üretim mümkündür. Ayrıntı: /keten-pamuk-ozel-dikim'],
  ['Model, tasarım ve seri imalat (dikim imalat fiyatları) nasıl işliyor?',
   'Tasarımınızı veya referans fotoğrafı gönderirsiniz; önce numune dikilir ve onaylanır, sonra seri imalata geçilir ve üretim takibi paylaşılır. Fiyat model, kumaş ve adede göre teklif edilir; adet projeye göre WhatsApp\'ta netleşir. Ayrıntı: /anavera-tekstil'],
];

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage', '@id': `${PAGE_URL}#webpage`, url: PAGE_URL,
      name: 'Antalya Terzi Fiyat Listesi 2026', inLanguage: 'tr', dateModified: TODAY,
      breadcrumb: { '@id': `${PAGE_URL}#breadcrumb` },
      speakable: { '@type': 'SpeakableSpecification', cssSelector: ['#hero-desc', '#sss'] },
    },
    {
      '@type': 'BreadcrumbList', '@id': `${PAGE_URL}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Terzi Can', item: SITE },
        { '@type': 'ListItem', position: 2, name: 'Antalya Terzi Fiyat Listesi 2026', item: PAGE_URL },
      ],
    },
    {
      '@type': 'Service', '@id': `${PAGE_URL}#service`,
      serviceType: 'Terzi, tamir, tadilat, özel dikim',
      provider: { '@type': 'LocalBusiness', '@id': `${SITE}#business`, name: 'TERZİ Can - Antalya Tailoring Service', telephone: PHONE_TEL, url: SITE },
      areaServed: ['Konyaaltı', 'Muratpaşa', 'Kepez', 'Lara', 'Antalya'].map((n) => ({ '@type': 'Place', name: n })),
      hasOfferCatalog: {
        '@type': 'OfferCatalog', name: 'Terzi fiyat listesi 2026 (başlangıç fiyatları)',
        itemListElement: PRICES.flatMap((g) => g.rows.filter(([, price]) => /[0-9]/.test(price)).map(([name, price]) => ({
          '@type': 'Offer', priceCurrency: 'TRY', price: price.replace(/[^0-9]/g, ''),
          itemOffered: { '@type': 'Service', name },
        }))),
      },
    },
    {
      '@type': 'FAQPage', '@id': `${PAGE_URL}#faq`,
      mainEntity: FAQS.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
    },
  ],
};

export default function TerziFiyatlariPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div>
        <div className="float">
          <a href={`tel:${PHONE_TEL}`} className="fbtn fbtn-call" aria-label="Ara"><span className="ico-tel" aria-hidden="true" /></a>
          <a href={WA_DEF} target="_blank" rel="noopener noreferrer" className="fbtn fbtn-wa" aria-label="WhatsApp">💬</a>
        </div>

        <nav className="nav" aria-label="Ana navigasyon">
          <div className="nav-logo"><span className="nav-dot" aria-hidden="true" />TERZİ CAN</div>
          <a href="/" className="nav-home">← Ana Sayfa</a>
          <a href={WA_DEF} target="_blank" rel="noopener noreferrer" className="nav-wa">WHATSAPP →</a>
        </nav>

        <section className="hero" aria-labelledby="hero-h">
          <div className="hero-bg" aria-hidden="true">
            <picture><source type="image/webp" srcSet="/antalya-terzi-can-dikim-tamir-tadilat-640.webp 640w, /antalya-terzi-can-dikim-tamir-tadilat-1024.webp 1024w" sizes="100vw" /><img src="/antalya-terzi-can-dikim-tamir-tadilat.jpg" alt="" className="hero-bg-img" width={1024} height={1024} fetchPriority="high" decoding="async" /></picture>
            <div className="hero-overlay" />
          </div>
          <div className="hero-content">
            <span className="hero-tag">₺ Şeffaf fiyat · Her gün 08:00–23:00 · Konyaaltı, Antalya</span>
            <h1 id="hero-h">Antalya Terzi Dikim, Tamir, Tadilat Fiyatları 2026<br /><span className="accent">Fotoğrafı Gönderin, Fiyatı Öğrenin</span></h1>
            <p className="hero-desc" id="hero-desc">
              Antalya terzi dikim, tamir ve tadilat fiyatları: paça kısaltma ₺200, bel daraltma ₺200, fermuar değişimi ₺300; elbise dikimi fotoğrafa ve istediğiniz modele göre.
              Elbise tadilatı, yırtık onarımı, özel dikim, adrese ve otele gelen terzi. İşin fotoğrafını
              WhatsApp&apos;tan gönderin, net fiyat ve süreyi öğrenin.
            </p>
            <div className="hero-btns">
              <a href={WA_DEF} target="_blank" rel="noopener noreferrer" className="btn-primary">💬 Fotoğraf Gönderin →</a>
              <a href={`tel:${PHONE_TEL}`} className="btn-secondary"><span className="ico-tel" aria-hidden="true" /> {PHONE}</a>
            </div>
          </div>
        </section>

        <section className="sec" aria-labelledby="quick-h">
          <div className="ctr">
            <div className="sec-head">
              <span className="eyebrow">Sorununuz ne?</span>
              <h2 className="sec-h ff" id="quick-h">İhtiyacınıza Göre Hızlı Cevap</h2>
              <p className="sec-sub">Aradığınız işi seçin; fiyatı ve ilgili sayfayı görün.</p>
            </div>
            <div className="price-grid">
              {QUICK.map((x) => (
                <a key={x.q} href={x.href} className="price-card" style={{ textDecoration: 'none', color: 'inherit' }}>
                  <div className="price-head"><div><div className="price-tr">{x.q}</div></div></div>
                  <p className="price-desc">{x.a}</p>
                  <table className="price-table"><tbody><tr><td>{x.cta} →</td><td>{x.price}</td></tr></tbody></table>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section className="sec" id="kiyafet-islem" aria-labelledby="mat-h">
          <div className="ctr">
            <div className="sec-head">
              <span className="eyebrow">Kıyafet ve işlem</span>
              <h2 className="sec-h ff" id="mat-h">Kıyafet Kısaltma, Daraltma, Fermuar ve Tamir Fiyatları</h2>
              <p className="sec-sub">Kıyafetinizi seçin; kısaltma, daraltma, fermuar değişimi ve yırtık, sökük, yanık tamiri fiyatlarını görün. Başlangıç fiyatlarıdır; net fiyat fotoğrafa göre söylenir.</p>
            </div>
            <div style={{ overflowX: 'auto' }}>
              <table className="price-table" style={{ minWidth: 560 }}>
                <thead><tr style={{ textAlign: 'left' }}><th>Kıyafet</th><th>Kısaltma</th><th>Daraltma, beden ayarı</th><th>Fermuar değişimi</th><th>Yırtık, sökük, yanık tamiri</th></tr></thead>
                <tbody>
                  {MATRIS.map((m) => (
                    <tr key={m.k}><td><a href={m.href} style={{ textDecoration: 'underline', color: 'inherit' }}>{m.k}</a></td><td>{m.kisalt}</td><td>{m.daralt}</td><td>{m.fermuar}</td><td>{m.tamir}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div style={{ textAlign: 'center', marginTop: '1.4rem' }}>
              <a href={WA_DEF} target="_blank" rel="noopener noreferrer" className="btn-primary">📲 Fotoğraf Gönder, Fiyat Al</a>
            </div>
          </div>
        </section>

        <KisaCevapTablo lang="tr" />

        <section className="sec" id="fiyatlar" style={{ background: 'rgba(0,0,0,.12)' }} aria-labelledby="price-h">
          <div className="ctr">
            <div className="sec-head">
              <span className="eyebrow">₺ Fiyat Listesi 2026</span>
              <h2 className="sec-h ff" id="price-h">Terzi Fiyat Listesi: Tamir, Tadilat, Dikim</h2>
              <p className="sec-sub">Başlangıç fiyatlarıdır; kumaş ve işçiliğe göre netleşir. Fotoğraf gönderin, ücretsiz teklif alın.</p>
            </div>
            <div className="price-grid" id="dikim">
              {PRICES.map((cat) => (
                <article className="price-card" key={cat.title}>
                  <div className="price-head"><span className="price-icon" aria-hidden="true">{cat.icon}</span><div><h3 className="price-tr">{cat.title}</h3></div></div>
                  <table className="price-table"><tbody>
                    {cat.rows.map(([n, p]) => (<tr key={n}><td>{n}</td><td>{p}</td></tr>))}
                  </tbody></table>
                </article>
              ))}
            </div>
            <div style={{ textAlign: 'center', marginTop: '1.8rem' }}>
              <a href={WA_DEF} target="_blank" rel="noopener noreferrer" className="btn-primary">📲 Fiyatı Sor</a>
            </div>
          </div>
        </section>

        <section className="sec" id="sss" aria-labelledby="faq-h">
          <div className="ctr" style={{ maxWidth: 760 }}>
            <div className="sec-head">
              <span className="eyebrow">Sık Sorulan Sorular</span>
              <h2 className="sec-h ff" id="faq-h">Antalya Terzi: Sorular ve Cevaplar</h2>
            </div>
            {FAQS.map(([q, a]) => (
              <div key={q} className="faq-item">
                <div className="faq-q">{q}</div>
                <div className="faq-a">{a}</div>
              </div>
            ))}
          </div>
        </section>

        <section className="cta-final" aria-label="İletişime geç">
          <h2 className="cta-h ff">İşinizin Fotoğrafını Gönderin</h2>
          <p className="cta-sub">Net fiyat ve süreyi WhatsApp&apos;tan öğrenin. Teklif ücretsizdir.</p>
          <div className="cta-btns">
            <a href={WA_DEF} target="_blank" rel="noopener noreferrer" className="btn-white">💬 WhatsApp&apos;tan Yazın</a>
            <a href={MAPS} target="_blank" rel="noopener noreferrer" className="btn-outline-white">📍 Google Haritalar</a>
          </div>
        </section>

        <footer>
          <div>© {new Date().getFullYear()} Terzi Can · Antalya Terzi Fiyatları · {PHONE}</div>
          <nav className="foot-links" aria-label="Footer bağlantılar">
            <a href="/">Ana Sayfa</a>
            <a href="/antalya-terzi">Antalya Terzi</a>
            <a href="/otele-gelen-terzi-antalya">Otele Gelen Terzi</a>
            <a href="/anavera-tekstil">Anavera Tekstil (B2B)</a>
            <a href={MAPS} target="_blank" rel="noopener noreferrer">Google Maps</a>
          </nav>
        </footer>
      </div>
    </>
  );
}
