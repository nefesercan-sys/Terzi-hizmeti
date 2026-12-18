import type { Metadata } from 'next';
import { lastMod } from '@/lib/lastmod';
import { withTwin } from '@/lib/twin';
import ReviewsBlock from '@/components/ReviewsBlock';
import OrnekGorselSeridi from '@/components/OrnekGorselSeridi';
import KargoFermuarKutusu from '@/components/KargoFermuarKutusu';
import { businessNode } from '@/lib/business';
import { fitKeywords, resimFiyat } from '@/lib/meta-fit';

const SITE     = 'https://terzihizmeti.com.tr';
const PAGE_URL = `${SITE}/mont-tamiri-tadilati-antalya`;
const PHONE     = '+90 531 898 64 18';
const PHONE_TEL = '+905318986418';
const WA_NUM    = '905318986418';
const WA        = (m: string) => `https://wa.me/${WA_NUM}?text=${encodeURIComponent(m)}`;
const WA_DEF    = WA('Merhaba, mont tamiri veya tadilatı hakkında bilgi almak istiyorum.');
const MAPS      = 'https://www.google.com/maps?cid=6436895271281342624';
const TODAY     = lastMod('/mont-tamiri-tadilati-antalya', '2026-11-03');

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: { absolute: "Mont Tamiri ve Daraltma Ücreti 2026 Antalya · ₺400'den" },
  description:
    resimFiyat("Mont boy ve kol kısaltma, daraltma ₺400'den; fermuar değişimi ₺300'den. Normal iş aynı gün, acil 1–2 saat. Eve ve otele servis."),
  keywords: fitKeywords([
    'mont tamiri', 'mont tadilatı', 'mont kısaltma', 'mont daraltma', 'mont kol kısaltma', 'mont tamiri Antalya', 'mont tadilatı fiyat', 'mont fermuarı değişimi', 'kaz tüyü mont tamiri', 'şişme mont tamiri', 'çift taraflı mont tamiri', 'yağmurluk mont tamiri', 'deri mont tamiri', 'mont yanık tamiri', 'mont yırtık tamiri', 'kaban tadilatı',
  ]),
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 } },
  alternates: withTwin({ canonical: PAGE_URL }),
  openGraph: {
    title: "Mont Tamiri ve Tadilatı Antalya — Aynı Gün",
    description: "Mont kısaltma, daraltma, tamir ve fermuar değişimi. ₺400'den. Normal iş aynı gün.",
    url: PAGE_URL, siteName: 'Terzi Hizmeti', locale: 'tr_TR', type: 'website',
    images: [{ url: `${SITE}/antalya-terzi-can-dikim-tamir-tadilat.jpg`, width: 1024, height: 1024, alt: "Mont Tamiri ve Tadilatı Antalya — Aynı Gün" }],
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    businessNode(),
    ...[
      ['antalya-mont-yirtik-yanik-tamiri-oncesi-sonrasi', 'Mont yırtık ve yanık tamiri öncesi ve sonrası (örnek görsel)'],
      ['antalya-sisme-kaz-tuyu-mont-tamiri-oncesi-sonrasi', 'Şişme ve kaz tüyü mont tamiri öncesi ve sonrası (örnek görsel)'],
    ].map(([f, n]) => ({ '@type': 'ImageObject', contentUrl: `${SITE}/gorseller/${f}.webp`, url: `${SITE}/gorseller/${f}.webp`, name: n, caption: n, width: 895, height: 1120, encodingFormat: 'image/webp', representativeOfPage: false, inLanguage: 'tr' })),
    {
      '@type': 'WebPage',
      '@id': `${PAGE_URL}#webpage`,
      url: PAGE_URL,
      name: "Mont Tamiri ve Tadilatı Antalya — Aynı Gün",
      description: "Mont tamiri ve tadilatı: boy ve kol kısaltma, daraltma ₺400'den, fermuar değişimi ₺300'den.",
      inLanguage: 'tr',
      isPartOf: { '@id': `${SITE}#website` },
      about: { '@id': `${SITE}#business` },
      breadcrumb: { '@id': `${PAGE_URL}#breadcrumb` },
      dateModified: TODAY,
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${PAGE_URL}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Terzi Can', item: SITE },
        { '@type': 'ListItem', position: 2, name: "Terzi Hizmetleri", item: `${SITE}/antalya-terzi` },
        { '@type': 'ListItem', position: 3, name: "Mont Tamiri ve Tadilatı", item: PAGE_URL },
      ],
    },
    {
      '@type': 'Service',
      '@id': `${PAGE_URL}#service`,
      serviceType: "Mont Tamiri ve Tadilatı",
      provider: { '@id': `${SITE}#business` },
      areaServed: ['Hurma', 'Liman', 'Sarısu', 'Uncalı', 'Gürsu', 'Konyaaltı', 'Antalya'].map(n => ({ '@type': 'Place', name: n })),
      offers: {
        '@type': 'AggregateOffer',
        priceCurrency: 'TRY',
        lowPrice: '300',
        offerCount: 3,
        offers: [
          { '@type': 'Offer', name: 'Mont Kısaltma / Daraltma', price: '400', priceCurrency: 'TRY', priceValidUntil: '2027-12-31' },
          { '@type': 'Offer', name: 'Mont Tamiri', price: '400', priceCurrency: 'TRY', priceValidUntil: '2027-12-31' },
          { '@type': 'Offer', name: 'Mont Fermuarı Değişimi', price: '300', priceCurrency: 'TRY', priceValidUntil: '2027-12-31' },
        ],
      },
    },
    {
      '@type': 'HowTo',
      '@id': `${PAGE_URL}#howto`,
      name: "Mont Tadilatı Nasıl İlerler?",
      description: "Mont Tadilatı Nasıl İlerler?",
      step: [
        { '@type': 'HowToStep', name: 'Fotoğraf Gönderin', text: 'WhatsApp\'tan montun ve yapılacak yerin fotoğrafını gönderin, ön fiyat alın.' },
        { '@type': 'HowToStep', name: 'Montu Teslim Edin', text: 'Atölyeye getirin veya eve/otele alım-teslim isteyin.' },
        { '@type': 'HowToStep', name: 'Ölçü ve Dikiş', text: 'Ölçü montun üzerinizdeyken işaretlenir; işlem yapılır. Normal işte aynı gün, acilde 1–2 saat.' },
        { '@type': 'HowToStep', name: 'Teslim Alın', text: 'Kontrol edilip teslim edilir.' },
      ],
    },
    {
      '@type': 'FAQPage',
      '@id': `${PAGE_URL}#faq`,
      mainEntity: [
        { '@type': 'Question', name: 'Mont tamiri ve tadilatı ne kadar?', acceptedAnswer: { '@type': 'Answer', text: 'Mont boy/kol kısaltma ve daraltma ₺400\'den, mont fermuarı değişimi ₺300\'den başlar. Net fiyat işin kapsamına göre, fotoğrafla WhatsApp\'tan söylenir.' } },
        { '@type': 'Question', name: 'Mont kısaltma ve kol kısaltma yapıyor musunuz?', acceptedAnswer: { '@type': 'Answer', text: 'Evet. Mont boyu ve kol boyu ölçünüze göre kısaltılır; ölçü montun üzerinizdeyken işaretlenir. Başlangıç fiyatı ₺400\'dir.' } },
        { '@type': 'Question', name: 'Mont daraltma yapılıyor mu?', acceptedAnswer: { '@type': 'Answer', text: 'Evet. Beden ve kol daraltma yapıyoruz; yapılabilecek işlem montun kumaşına ve astarına göre fotoğraftan değerlendirilir.' } },
        { '@type': 'Question', name: 'Mont fermuarı değişiyor mu?', acceptedAnswer: { '@type': 'Answer', text: 'Evet. Mont, kaban ve ceket fermuarı değişimi ₺300\'den başlar. Ayrıntı için mont fermuarı değişimi sayfamıza bakabilirsiniz.' } },
        { '@type': 'Question', name: 'Mont tamiri ve tadilatı ne kadar sürer?', acceptedAnswer: { '@type': 'Answer', text: 'Normal işler aynı gün teslim edilir; acil işler 1–2 saatte tamamlanır. Kapsamlı işlerde süreyi fotoğrafı görünce söyleriz.' } },
        { '@type': 'Question', name: 'Yırtık veya sökülen mont dikilir mi?', acceptedAnswer: { '@type': 'Answer', text: 'Evet. Söküklerin dikilmesi ve yırtık onarımı yapılır; fiyat işe göre değişir. Fotoğrafı gönderirseniz net fiyatı söyleriz.' } },
        { '@type': 'Question', name: 'Yanık veya delik olan mont tamir edilir mi?', acceptedAnswer: { '@type': 'Answer', text: "Küçük yanık ve delikler çoğu zaman onarılabilir; yapılıp yapılamayacağı kumaşa, astara ve yanığın boyutuna göre fotoğraftan değerlendirilir. Fotoğrafı WhatsApp'tan gönderin, net fiyatı söyleyelim." } },
        { '@type': 'Question', name: "Çift taraflı mont, kaz tüyü mont ve şişme mont tamir edilir mi?", acceptedAnswer: { '@type': 'Answer', text: "Evet. Çift taraflı, kaz tüyü ve şişme montlarda yırtık, yanık ve delik onarımı, boy ve kol kısaltma, daraltma ve fermuar değişimi yapılır. Yapılabilecek işlem kumaşa, dolguya ve astara göre fotoğraftan değerlendirilir." } },
        { '@type': 'Question', name: "Yağmurluk mont tamir edilir mi?", acceptedAnswer: { '@type': 'Answer', text: "Evet. Yağmurluk montlarda kısaltma, daraltma, fermuar değişimi ve yırtık/delik onarımı yapılır. Su geçirmez kumaşlarda dikiş deliği oluşabileceği için yapılabilecek işlem fotoğraftan değerlendirilir." } },
        { '@type': 'Question', name: "Deri mont tamir ve tadilatı yapılıyor mu?", acceptedAnswer: { '@type': 'Answer', text: "Evet. Deri mont tamir ve tadilatı ₺400'den başlar: kısaltma, daraltma, yırtık ve yanık onarımı, fermuar değişimi. Deri montun yeni dikimi yapılmaz; onarım ve tadilat yapılır." } },
        { '@type': 'Question', name: "Mont beden ayarı ve mont dikimi yapılıyor mu?", acceptedAnswer: { '@type': 'Answer', text: "Evet. Mont beden, kol ve boy ayarı ₺400'den başlar. Ölçüye göre mont dikimi de yapılır; fiyat model ve kumaşa göre fotoğrafla söylenir." } },
        { '@type': 'Question', name: 'Montu eve veya otele gelip alıyor musunuz?', acceptedAnswer: { '@type': 'Answer', text: 'Evet. Konyaaltı, Muratpaşa ve çevresinde eve ve otele alım-teslim yapılır.' } },
      ],
    },
  ],
};

export default function Page() {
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
            <span className="hero-tag">🧥 🧥 Mont Tamiri · Tadilatı · Fermuar</span>
            <h1 id="hero-h">
              Mont Tamiri ve Tadilatı <span className="accent">Antalya</span><br />₺400'den, Aynı Gün Teslim</h1>
            <p className="hero-desc">
              Mont boy ve kol kısaltma, daraltma, tamir ve fermuar değişimi. Eve ve otele servis; her gün 08:00–23:00. Yırtık, sökük, yanık ve delik onarımı da yapılır. Çift taraflı, kaz tüyü, şişme, yağmurluk ve deri mont dahil her mont çeşidinde çalışırız.
            </p>
            <p className="hero-desc"><strong>Kısa cevap:</strong> Mont kısaltma ve daraltma ₺400'den, mont fermuarı değişimi ₺300'den başlar; normal işler aynı gün, acil işler 1–2 saatte teslim edilir. Çift taraflı, kaz tüyü, şişme, yağmurluk ve deri mont gibi tüm mont çeşitlerinde yapılır.</p>
            <div className="hero-btns">
              <a href={WA_DEF} target="_blank" rel="noopener noreferrer" className="btn-primary">💬 Fotoğraf Gönderin →</a>
              <a href={`tel:${PHONE_TEL}`} className="btn-secondary"><span className="ico-tel" aria-hidden="true" /> {PHONE}</a>
            </div>
          </div>
        </section>

        <section className="sec" id="fiyatlar" aria-labelledby="price-h">
          <div className="ctr">
            <div className="sec-head">
              <span className="eyebrow">₺ Mont Tadilat Fiyatları 2026</span>
              <h2 className="sec-h ff" id="price-h">Mont Tamiri ve Tadilatı Fiyatları</h2>
              <p className="sec-sub">Net fiyat fotoğrafa göre söylenir.</p>
            </div>
            <div className="price-grid">
              <div className="price-card">
                <div className="price-head">
                  <span className="price-icon" aria-hidden="true">🧥</span>
                  <div><div className="price-tr">Mont Tadilatı ve Tamiri</div></div>
                </div>
                <p className="price-desc">Fiyatlar başlangıç fiyatıdır; net fiyat fotoğrafa göre söylenir.</p>
                <table className="price-table"><tbody>
                  <tr><td>Mont Boy Kısaltma</td><td>₺400+</td></tr>
                  <tr><td>Mont Kol Kısaltma</td><td>₺400+</td></tr>
                  <tr><td>Mont Daraltma</td><td>₺400+</td></tr>
                  <tr><td>Mont Beden Ayarı</td><td>₺400+</td></tr>
                  <tr><td>Mont Fermuarı Değişimi</td><td>₺300+</td></tr>
                  <tr><td>Deri Mont Tamir / Tadilat</td><td>₺400'den</td></tr>
                  <tr><td>Kaz Tüyü / Şişme / Çift Taraflı / Yağmurluk Mont</td><td>Fotoğrafa göre</td></tr>
                  <tr><td>Mont Dikimi</td><td>Modele göre</td></tr>
                  <tr><td>Yırtık / Sökük Onarımı</td><td>Fotoğrafa göre</td></tr>
                  <tr><td>Yanık Onarımı</td><td>₺400'den</td></tr>
                  <tr><td>Delik Onarımı</td><td>Fotoğrafa göre</td></tr>
                </tbody></table>
              </div>
            </div>
            <p style={{ fontSize: '.76rem', color: 'rgba(255,255,255,.4)', marginTop: '1.4rem', fontStyle: 'italic' }}>
              * Fiyatlar başlangıç fiyatıdır; montun kumaşına ve işin kapsamına göre değişebilir.
            </p>
          </div>
        </section>

        <section className="sec" style={{ background: 'rgba(0,0,0,.12)' }} aria-labelledby="howto-h">
          <div className="ctr" style={{ maxWidth: 680 }}>
            <div className="sec-head">
              <span className="eyebrow">Süreç</span>
              <h2 className="sec-h ff" id="howto-h">Mont Tadilatı Nasıl İlerler?</h2>
            </div>
            <div className="howto-list">
              <div className="howto-item"><div className="howto-t">Fotoğraf Gönderin</div><div className="howto-d">WhatsApp'tan montun ve yapılacak yerin fotoğrafını gönderin, ön fiyat alın.</div></div>
              <div className="howto-item"><div className="howto-t">Montu Teslim Edin</div><div className="howto-d">Atölyeye getirin veya eve/otele alım-teslim isteyin.</div></div>
              <div className="howto-item"><div className="howto-t">Ölçü ve Dikiş</div><div className="howto-d">Ölçü montun üzerinizdeyken işaretlenir; işlem yapılır. Normal işte aynı gün, acilde 1–2 saat.</div></div>
              <div className="howto-item"><div className="howto-t">Teslim Alın</div><div className="howto-d">Kontrol edilip teslim edilir.</div></div>
            </div>
          </div>
        </section>

        <section className="sec" id="oncesi-sonrasi" aria-labelledby="ons-h">
          <div className="ctr" style={{ maxWidth: 920 }}>
            <div className="sec-head">
              <span className="eyebrow">Örnekler</span>
              <h2 className="sec-h ff" id="ons-h">Mont Yırtık ve Yanık Tamiri: Öncesi ve Sonrası</h2>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1rem' }}>
              <figure style={{ margin: 0 }}>
                <picture><source type="image/webp" srcSet="/gorseller/antalya-mont-yirtik-yanik-tamiri-oncesi-sonrasi-640.webp 640w, /gorseller/antalya-mont-yirtik-yanik-tamiri-oncesi-sonrasi.webp 895w" sizes="(max-width: 700px) 100vw, 420px" /><img src="/gorseller/antalya-mont-yirtik-yanik-tamiri-oncesi-sonrasi.webp" alt="Mont yırtık ve yanık tamiri öncesi ve sonrası, Antalya terzi: kaz tüyü ve şişme mont onarımı" width="895" height="1120" loading="lazy" decoding="async" style={{ width: '100%', height: 'auto', borderRadius: 12 }} /></picture>
                <figcaption style={{ fontSize: '.85rem', opacity: .8, marginTop: '.4rem' }}>Yırtık, yanık ve kol yırtığı onarımı: öncesi ve sonrası (örnek görsel)</figcaption>
              </figure>
              <figure style={{ margin: 0 }}>
                <picture><source type="image/webp" srcSet="/gorseller/antalya-sisme-kaz-tuyu-mont-tamiri-oncesi-sonrasi-640.webp 640w, /gorseller/antalya-sisme-kaz-tuyu-mont-tamiri-oncesi-sonrasi.webp 895w" sizes="(max-width: 700px) 100vw, 420px" /><img src="/gorseller/antalya-sisme-kaz-tuyu-mont-tamiri-oncesi-sonrasi.webp" alt="Şişme ve kaz tüyü mont yırtık, yanık delik tamiri öncesi ve sonrası, Antalya" width="895" height="1120" loading="lazy" decoding="async" style={{ width: '100%', height: 'auto', borderRadius: 12 }} /></picture>
                <figcaption style={{ fontSize: '.85rem', opacity: .8, marginTop: '.4rem' }}>Şişme montta yırtık ve yanık delik onarımı: öncesi ve sonrası (örnek görsel)</figcaption>
              </figure>
            </div>
            <p style={{ marginTop: '.8rem' }}>Montunuzun fotoğrafını WhatsApp'tan gönderin, yırtık veya yanığın onarılıp onarılamayacağını ve fiyatı söyleyelim.</p>
          </div>
        </section>

        <KargoFermuarKutusu lang="tr" variant="mont" />

        <section className="sec" id="faq" aria-labelledby="faq-h">
          <div className="ctr" style={{ maxWidth: 720 }}>
            <div className="sec-head">
              <span className="eyebrow">SSS</span>
              <h2 className="sec-h ff" id="faq-h">Mont Tamiri ve Tadilatı Hakkında Sık Sorulan Sorular</h2>
            </div>
            {[
              ['Mont tamiri ve tadilatı ne kadar?', 'Mont boy/kol kısaltma ve daraltma ₺400\'den, mont fermuarı değişimi ₺300\'den başlar. Net fiyat işin kapsamına göre, fotoğrafla WhatsApp\'tan söylenir.'],
              ['Mont kısaltma ve kol kısaltma yapıyor musunuz?', 'Evet. Mont boyu ve kol boyu ölçünüze göre kısaltılır; ölçü montun üzerinizdeyken işaretlenir. Başlangıç fiyatı ₺400\'dir.'],
              ['Mont daraltma yapılıyor mu?', 'Evet. Beden ve kol daraltma yapıyoruz; yapılabilecek işlem montun kumaşına ve astarına göre fotoğraftan değerlendirilir.'],
              ['Mont fermuarı değişiyor mu?', 'Evet. Mont, kaban ve ceket fermuarı değişimi ₺300\'den başlar. Ayrıntı için mont fermuarı değişimi sayfamıza bakabilirsiniz.'],
              ['Mont tamiri ve tadilatı ne kadar sürer?', 'Normal işler aynı gün teslim edilir; acil işler 1–2 saatte tamamlanır. Kapsamlı işlerde süreyi fotoğrafı görünce söyleriz.'],
              ['Yırtık veya sökülen mont dikilir mi?', 'Evet. Söküklerin dikilmesi ve yırtık onarımı yapılır; fiyat işe göre değişir. Fotoğrafı gönderirseniz net fiyatı söyleriz.'],
              ['Yanık veya delik olan mont tamir edilir mi?', "Küçük yanık ve delikler çoğu zaman onarılabilir; yapılıp yapılamayacağı kumaşa, astara ve yanığın boyutuna göre fotoğraftan değerlendirilir. Fotoğrafı WhatsApp'tan gönderin, net fiyatı söyleyelim."],
              ["Çift taraflı mont, kaz tüyü mont ve şişme mont tamir edilir mi?", "Evet. Çift taraflı, kaz tüyü ve şişme montlarda yırtık, yanık ve delik onarımı, boy ve kol kısaltma, daraltma ve fermuar değişimi yapılır. Yapılabilecek işlem kumaşa, dolguya ve astara göre fotoğraftan değerlendirilir."],
              ["Yağmurluk mont tamir edilir mi?", "Evet. Yağmurluk montlarda kısaltma, daraltma, fermuar değişimi ve yırtık/delik onarımı yapılır. Su geçirmez kumaşlarda dikiş deliği oluşabileceği için yapılabilecek işlem fotoğraftan değerlendirilir."],
              ["Deri mont tamir ve tadilatı yapılıyor mu?", "Evet. Deri mont tamir ve tadilatı ₺400'den başlar: kısaltma, daraltma, yırtık ve yanık onarımı, fermuar değişimi. Deri montun yeni dikimi yapılmaz; onarım ve tadilat yapılır."],
              ["Mont beden ayarı ve mont dikimi yapılıyor mu?", "Evet. Mont beden, kol ve boy ayarı ₺400'den başlar. Ölçüye göre mont dikimi de yapılır; fiyat model ve kumaşa göre fotoğrafla söylenir."],
              ['Montu eve veya otele gelip alıyor musunuz?', 'Evet. Konyaaltı, Muratpaşa ve çevresinde eve ve otele alım-teslim yapılır.'],
            ].map(([q, a]) => (
              <div key={q} className="faq-item">
                <div className="faq-q">{q}</div>
                <div className="faq-a">{a}</div>
              </div>
            ))}
            <p style={{ marginTop: '1.2rem' }}>
              Fermuar için <a href="/mont-fermuar-degisimi-antalya">mont fermuarı değişimi</a>, uzun kaban için <a href="/kaban-palto-tadilati-antalya">kaban ve palto tadilatı</a>, <a href="/yelek-tamiri-tadilati-antalya">yelek tamiri</a>, kot mont için <a href="/kot-ceket-mont-tadilati-antalya">kot ceket ve mont</a>, deri için <a href="/deri-ceket-tadilati-antalya">deri ceket tadilatı</a>, genel fiyatlar için <a href="/antalya-terzi-fiyatlari">terzi fiyat listesine</a> bakabilirsiniz.
            </p>
          </div>
        </section>

        <section className="cta-final" aria-label="İletişime geç">
          <h2 className="cta-h ff">Montunuzu mu Yaptıracaksınız?</h2>
          <p className="cta-sub">Fotoğrafını gönderin, kısa sürede fiyat alın; normal işte aynı gün teslim.</p>
          <div className="cta-btns">
            <a href={WA_DEF} target="_blank" rel="noopener noreferrer" className="btn-white">💬 WhatsApp'tan Yazın</a>
            <a href={MAPS} target="_blank" rel="noopener noreferrer" className="btn-outline-white">📍 Google Haritalar</a>
          </div>
        </section>

        <OrnekGorselSeridi lang="tr" anahtarlar={['erkek-palto-atolye', 'fermuar-degisimi', 'kadin-trenckot-atolye']} sayfaUrl={PAGE_URL} />
        <ReviewsBlock lang="tr" />
        <footer>
          <div>© {new Date().getFullYear()} Terzi Can · Mont Tamiri ve Tadilatı Antalya · {PHONE}</div>
          <nav className="foot-links" aria-label="Footer bağlantılar">
            <a href="/">Ana Sayfa</a>
            <a href="/antalya-terzi">Antalya Terzi</a>
            <a href={MAPS} target="_blank" rel="noopener noreferrer">Google Maps</a>
          </nav>
        </footer>
      </div>
    </>
  );
}
