import type { Metadata } from 'next';
import { lastMod } from '@/lib/lastmod';
import { withTwin } from '@/lib/twin';
import OrnekGorselSeridi from '@/components/OrnekGorselSeridi';
import { businessNode } from '@/lib/turist-keten';
import { DELIVERY } from '@/lib/delivery';
import { INTL_ALT } from '@/lib/intl';
import FabricsOrderBlock from '@/components/FabricsOrderBlock';
import ReviewsBlock from '@/components/ReviewsBlock';
import Image from 'next/image';

import { photoPrice } from '@/lib/meta-fit';
const SITE      = 'https://terzihizmeti.com.tr';
const PAGE_URL  = `${SITE}/en/tailor-service-antalya`;
const TR_URL    = `${SITE}/antalya-terzi`;
const RU_URL    = `${SITE}/ru/uslugi-portnogo-antalya`;
const DE_URL    = `${SITE}/de/schneiderservice-antalya`;
const PHONE     = '+90 531 898 64 18';
const PHONE_TEL = '+905318986418';
const WA_NUM    = '905318986418';
const WA        = (m: string) => `https://wa.me/${WA_NUM}?text=${encodeURIComponent(m)}`;
const WA_DEF    = WA('Hello, I would like a mobile tailor to come to my hotel/address. My location: ');
const MAPS      = 'https://www.google.com/maps?cid=6436895271281342624';
const LAST_MOD  = lastMod('/en/tailor-service-antalya', '2026-10-30');
const OG        = `${SITE}/antalya-terzi-can-dikim-tamir-tadilat.jpg`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: { absolute: "Tailor Antalya · Send a Photo, Get a Price | Terzi Can" },
  // SEO Optimizasyonu: Google'da kesilmemesi için ~150 karaktere optimize edildi
  description: photoPrice('Tailor in Antalya (Konyaaltı): hemming from ₺200 (~€4), zipper from ₺300. Hotel pick-up and delivery in Belek, Lara, Kemer, Side. Same day.', 'en'),
  keywords: ['tailor Antalya', 'tailor service Antalya', 'hotel tailor Antalya', 'urgent clothing alteration Antalya', 'tailor Konyaaltı', 'clothing repair Antalya', 'trouser hemming Antalya', 'tailor open Sunday Antalya', 'alterations Antalya', 'seamstress Antalya', 'dressmaker Antalya'],
  authors: [{ name: 'Terzi Can', url: SITE }],
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 } },
  alternates: withTwin({
    canonical: PAGE_URL,
    languages: { 'tr': TR_URL, 'en': PAGE_URL, 'ru': RU_URL, 'de': DE_URL, ...INTL_ALT, 'x-default': TR_URL },
  }),
  openGraph: {
    title: 'Tailor Service Antalya · Mobile Tailor to Your Hotel',
    description: 'Tailoring, repair and alterations across Konyaaltı and nearby districts. We come to you.',
    url: PAGE_URL, siteName: 'Terzi Hizmeti', locale: 'en_US', alternateLocale: ['tr_TR'], type: 'website',
    images: [{ url: OG, width: 1024, height: 1024, alt: 'Tailor Service Antalya', type: 'image/jpeg' }],
  },
  twitter: { card: 'summary_large_image', title: 'Tailor Service Antalya — Mobile Tailor', description: 'We come to your hotel across Konyaaltı and nearby districts.', images: [OG] },
  other: { 'geo.region': 'TR-07', 'geo.placename': 'Antalya', contact: PHONE },
};

// AI/özet aramalarında en çok sorulan sorular (kısa, doğrudan cevaplar)
const EXTRA_FAQS: [string, string][] = [
  ['Where can I get trousers hemmed near me in Antalya?', 'At Terzi Can in Hurma, Konyaaltı, open every day 08:00–23:00. Hemming (trousers, jeans) is ready the same day (urgent jobs 1–2 hours). WhatsApp: ' + PHONE],
  ['How much does hemming and zipper replacement cost in Antalya?', 'Hemming and waist taking-in start from ₺200 (about €4); zipper replacement starts from ₺300 (about €5, about €5 for coats, jackets and leather). Prices include VAT. Custom sewing and evening or wedding dress alterations are quoted from a photo on WhatsApp.'],
  ['Can you alter a jacket, coat, shirt, skirt or shorts?', 'Yes. We alter and repair jackets, coats, shirts, skirts, shorts, dresses and trousers for men and women. Send a photo of the garment on WhatsApp and we will quote the price and time.'],
  ['I am a hotel guest staying only a few days. Is that enough time?', 'Yes. Most hemming and repairs are ready the same day (urgent jobs 1–2 hours), and we can pick up and return clothes to your hotel (available for hotels).'],
  ['What are your opening hours and how do I contact you?', 'Every day 08:00–23:00. Call or WhatsApp ' + PHONE + '. The workshop is in Hurma, Konyaaltı, Antalya.'],
];

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage', '@id': `${PAGE_URL}#webpage`, url: PAGE_URL,
      name: 'Tailor Service Antalya — Mobile Tailor, Repair, Alterations',
      description: 'Mobile tailor service across Konyaaltı and nearby districts, hotels and addresses.',
      inLanguage: 'en', dateModified: LAST_MOD,
      breadcrumb: { '@id': `${PAGE_URL}#breadcrumb` },
      speakable: { '@type': 'SpeakableSpecification', cssSelector: ['#hero-desc', '#seo-intro', '#faq'] },
    },
    {
      '@type': 'BreadcrumbList', '@id': `${PAGE_URL}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Terzi Can', item: SITE },
        { '@type': 'ListItem', position: 2, name: 'Tailor Service Antalya', item: PAGE_URL },
      ],
    },
    {
      '@type': 'Service', '@id': `${PAGE_URL}#service`,
      serviceType: 'Mobile Tailoring, Repair and Alterations Service',
      provider: { '@type': 'LocalBusiness', name: 'TERZİ Can - Antalya Tailoring Service', telephone: PHONE_TEL, url: SITE },
      areaServed: [
        'Konyaaltı', 'Muratpaşa', 'Kepez', 'Lara', 'Döşemealtı', 'Aksu', 'Belek', 'Kemer',
        'Serik', 'Side', ].map((n) => ({ '@type': 'Place', name: n })),
      hasOfferCatalog: {
        '@type': 'OfferCatalog', name: 'Tailoring, Repair and Alterations',
        itemListElement: [
          { '@type': 'Offer', price: '4', priceCurrency: 'EUR', availability: 'https://schema.org/InStock', itemOffered: { '@type': 'Service', name: 'Hemming' } },
          { '@type': 'Offer', price: '5', priceCurrency: 'EUR', availability: 'https://schema.org/InStock', itemOffered: { '@type': 'Service', name: 'Zipper Replacement' } },
          { '@type': 'Offer', price: '4', priceCurrency: 'EUR', availability: 'https://schema.org/InStock', itemOffered: { '@type': 'Service', name: 'Waist Taking In' } },
        ],
      },
    },
    {
      '@type': 'FAQPage', '@id': `${PAGE_URL}#faq`,
      // FAQS (görünür metin) ile birebir aynı kaynak; modül sırası nedeniyle getter.
      get mainEntity() { return FAQS.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })); },
    },
  ],
};

const PRIORITY_DISTRICTS = [
  { name: 'Konyaaltı', tag: 'Workshop', note: 'Our workshop is here' },
  { name: 'Muratpaşa', tag: 'Service', note: 'pick-up and delivery' },
  { name: 'Kepez', tag: 'Service', note: 'pick-up and delivery' },
  { name: 'Lara', tag: 'Service', note: 'pick-up and delivery to Lara hotels' },
  { name: 'Güzeloba & Kundu', tag: 'Service', note: 'pick-up and delivery to hotels' },
  { name: 'Belek & Side', tag: 'Service', note: 'pick-up and delivery to hotels' },
];

const OTHER_DISTRICTS = ['Kemer', 'Göynük', 'Beldibi', 'Aksu', 'Manavgat', 'Döşemealtı (by arrangement)', 'Serik (by arrangement)'];

const SERVICES = [
  { icon: '👔', tr: "Men's Tailoring", en: 'Shirts, trousers, jackets, suits', desc: 'Custom-fit garments made from scratch, to your exact measurements.', items: ['Shirt', 'Trousers', 'Jacket', 'Suit', 'Groom Suit'] },
  { icon: '👗', tr: "Women's Tailoring", en: 'Dresses, blouses, skirts, gowns', desc: 'Custom design and made-to-measure sewing for any occasion.', items: ['Dress', 'Blouse', 'Skirt', 'Evening Gown'] },
  { icon: '🔧', tr: 'Clothing Repair', en: 'Zippers, tears, seams', desc: 'Everyday repairs — zippers and torn seams.', items: ['Zipper Replacement', 'Tear Repair'] },
  { icon: '📏', tr: 'Alterations', en: 'Hemming, taking in, resizing', desc: 'Precise fit adjustments so clothing sits exactly right.', items: ['Hemming', 'Waist Taking In', 'Sleeve Shortening', 'Dress Resizing'] },
  { icon: '🚗', tr: 'Mobile / Hotel Service', en: 'We come to you', desc: 'Measurement, collection and delivery at your hotel or address.', items: ['Hotel Visit', 'Home Visit', 'Pickup & Delivery'] },
];

const REPAIR_CATEGORIES = [
  { icon: '✂️', title: 'Tailoring', keyword: 'custom tailoring Antalya', desc: 'Made-from-scratch garments to your exact measurements.',
    rows: [["Men's Trousers", 'by photo'], ["Women's Dress", 'by photo'], ['Evening Gown', 'by photo'], ["Children's Clothing", 'by photo']] as [string, string][] },
  { icon: '🔧', title: 'Repair', keyword: 'clothing repair Antalya', desc: 'Zippers and tears — everyday fixes.',
    rows: [['Zipper Replacement (Trousers)', 'from ₺300 (~€5)'], ['Zipper Replacement (Coat, Jacket, Leather)', 'from ₺300 (~€5)']] as [string, string][] },
  { icon: '📏', title: 'Alterations', keyword: 'hemming Antalya', desc: 'Precise fit adjustments to your body.',
    rows: [['Hemming', 'from ₺200 (~€4)'], ['Waist Taking In', 'from ₺200 (~€4)'], ['Sleeve Shortening', 'from ₺200 (~€4)'], ['Dress Resizing', 'by photo'], ['Jacket / Coat Sleeve, Hem, Taking In', 'from ₺400 (~€7)'], ['Wedding & Evening Dress (alterations only)', 'by photo']] as [string, string][] },
];

const FAQS: [string, string][] = [
  ['Is there a seamstress or dressmaker in Antalya?', 'Yes. Terzi Can in Hurma, Konyaaltı does everything a seamstress or dressmaker does: hemming, taking in, zip replacement, repairs, and dresses made to measure. Open every day 08:00–23:00, with hotel pick-up.'],
  ['Do you come to hotels in Belek, Lara and Kemer?', 'Yes! Our mobile tailor visits all hotels in Belek, Lara, Kemer and Side. Just share your hotel name on WhatsApp.'],
  ['Do you offer mobile visits?', 'Yes. Pick-up and delivery to homes and hotels is available in every area we serve.'],
  ['Can I get alterations before an event?', 'Yes, most repairs and hemming are completed the same day (urgent jobs 1–2 hours).'],
  ['Do you serve Konyaaltı and nearby districts?', 'Yes — Konyaaltı, Muratpaşa, Kepez, Lara, Döşemealtı, Belek, Kemer, Side and nearby districts, all with pick-up and delivery to homes and hotels.'],
  ['Do you speak English?', 'Yes — write to us on WhatsApp in your own language and we will reply.'],
  ...EXTRA_FAQS,
];

const PROCESS_STEPS: [string, string, string][] = [
  ['01', 'Share Your Location', 'Send your hotel name or address on WhatsApp.'],
  ['02', 'Measurement & Design', 'We take measurements at your address, or discuss design details.'],
  ['03', 'Tailoring / Repair', 'The work is completed at our Konyaaltı workshop.'],
  ['04', 'Delivery', 'Delivery in Konyaaltı; scheduled delivery elsewhere in Antalya. Ask on WhatsApp.'],
];

export default function TailorServiceAntalyaPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <a href="#main-content" className="skip-link">Skip to content</a>

      <div style={{ background: '#1E3329', color: '#F5F1E8', fontFamily: 'var(--font-inter), system-ui, sans-serif', lineHeight: 1.6, minHeight: '100vh' }}>

        <nav className="nav" aria-label="Main site navigation">
          <div className="nav-logo"><span className="nav-dot" aria-hidden="true" />TERZİ CAN</div>
          <a href="/" className="nav-home">← Home</a>
          <a href={WA_DEF} target="_blank" rel="noopener noreferrer" className="nav-wa">WHATSAPP <span aria-hidden="true">→</span></a>
        </nav>

        <header className="hero">
          <div className="hero-bg" aria-hidden="true">
            <Image src="/antalya-terzi-can-dikim-tamir-tadilat.jpg" alt="" fill priority fetchPriority="high" sizes="100vw"
              style={{ objectFit: 'cover', objectPosition: 'center 15%', filter: 'brightness(.32) saturate(.75)' }} />
            <div className="hero-overlay" />
          </div>
          <div className="hero-content">
            <span className="hero-tag">📍 Konyaaltı & Nearby Districts · Hotel & Address Visits</span>
            <span className="hero-eng">Antalya Tailoring Service</span>
            <h1 id="hero-h">
              Tailor in Antalya: Repair &amp; Alterations<br /><span className="accent">Delivered to Your Hotel</span>
            </h1>
            <p className="hero-desc" id="hero-desc">
              Terzi Can is a tailor and alterations shop (seamstress and dressmaker work too) in Konyaaltı, Antalya that hems, alters, repairs and sews to measure; reach us on WhatsApp or phone at +90 531 898 64 18, every day 08:00–23:00. {DELIVERY.en.urgent} {DELIVERY.en.normal} Hotel pick-up and delivery is available in every area we serve, including Lara, Belek, Side and Kemer.
            </p>
            <div className="hero-btns">
              <a href={WA_DEF} target="_blank" rel="noopener noreferrer" className="btn-primary">
                <span aria-hidden="true">💬</span> Share Your Location <span aria-hidden="true">→</span>
              </a>
              <a href={`tel:${PHONE_TEL}`} className="btn-secondary"><span className="ico-tel" aria-hidden="true" /> {PHONE}</a>
            </div>
          </div>
        </header>

        <main id="main-content">
          <div className="seo-intro-wrap">
            <p className="seo-intro" id="seo-intro">
              <strong style={{ color: '#C9A96E' }}>Antalya Tailoring Service</strong> — Terzi Can serves all
              districts of Antalya with tailoring, repair and alterations. Our mobile
              tailor visits hotels and addresses in Belek, Lara, Kemer, Side and every other
              district, in addition to our Konyaaltı workshop.
            </p>
          </div>

          <section className="sec" aria-labelledby="nb-h">
            <div className="ctr">
              <div className="sec-head">
                <span className="eyebrow">📍 Antalya Districts</span>
                <h2 className="sec-h" id="nb-h">We Start From the District Closest to You</h2>
                <p className="sec-sub">Mobile visits in Konyaaltı; scheduled visits elsewhere in Antalya. Ask on WhatsApp.</p>
              </div>
              <ul className="nb-grid" aria-label="Priority districts">
                {PRIORITY_DISTRICTS.map((n) => (
                  <li key={n.name} className={`nb-card${n.tag !== 'Nearby' ? ' priority' : ''}`}>
                    <div className="nb-top">
                      <span className="nb-name">{n.name}</span>
                      <span className={`nb-tag ${n.tag !== 'Nearby' ? 'oncelikli' : 'yakin'}`}>{n.tag}</span>
                    </div>
                    <div className="nb-note">{n.note}</div>
                  </li>
                ))}
              </ul>
              <p style={{ fontSize: '.8rem', color: 'rgba(255,255,255,.5)', marginTop: '1rem', marginBottom: '.4rem' }}>
                We also serve these Antalya districts by scheduled hotel/address visit:
              </p>
              <ul className="other-districts" aria-label="Other districts served">
                {OTHER_DISTRICTS.map((d) => (<li key={d} className="od-chip">{d}</li>))}
              </ul>
            </div>
          </section>

          <section className="sec" style={{ background: 'rgba(0,0,0,.12)' }} id="workshop" aria-labelledby="wk-h">
            <div className="ctr">
              <div className="sec-head">
                <span className="eyebrow">Tailoring & Repair Workshop</span>
                <h2 className="sec-h" id="wk-h">Tailoring · Repair · Alterations</h2>
                <p className="sec-sub">A full-capacity textile workshop, from custom garments to urgent repairs.</p>
              </div>
              <div className="wk-grid">
                {SERVICES.map((s) => (
                  <article className="wk-card" key={s.tr}>
                    <div className="wk-icon" aria-hidden="true">{s.icon}</div>
                    <h3 className="wk-tr">{s.tr}</h3>
                    <span className="wk-en">{s.en}</span>
                    <p className="wk-desc">{s.desc}</p>
                    <ul className="wk-items" aria-label={`${s.tr} scope`}>
                      {s.items.map((i) => <li key={i} className="wk-item">{i}</li>)}
                    </ul>
                  </article>
                ))}
              </div>
              <div style={{ textAlign: 'center', marginTop: '2rem' }}>
                <a href={WA('Hello, I would like a quote for tailoring/repair/alterations.')} target="_blank" rel="noopener noreferrer" className="btn-primary">
                  <span aria-hidden="true">💬</span> Get a Quote <span aria-hidden="true">→</span>
                </a>
              </div>
            </div>
          </section>

          <section className="sec" id="fiyatlar" aria-labelledby="price-h">
            <div className="ctr">
              <div className="sec-head">
                <span className="eyebrow">Prices</span>
                <h2 className="sec-h" id="price-h">Tailoring, Repair & Alterations</h2>
                <p className="sec-sub">Send a photo on WhatsApp and we quote the exact price.</p>
              </div>
              <div className="price-grid">
                {REPAIR_CATEGORIES.map((cat) => (
                  <article className="price-card" key={cat.title}>
                    <div className="price-head">
                      <span className="price-icon" aria-hidden="true">{cat.icon}</span>
                      <div><h3 className="price-tr">{cat.title}</h3><span className="price-kw">{cat.keyword}</span></div>
                    </div>
                    <p className="price-desc">{cat.desc}</p>
                    <table className="price-table" aria-label={cat.title}>
                      <caption className="visually-hidden">{cat.title} price list</caption>
                      <thead><tr><th scope="col" className="visually-hidden">Service</th><th scope="col" className="visually-hidden">Price</th></tr></thead>
                      <tbody>{cat.rows.map((row) => (<tr key={row[0]}><td>{row[0]}</td><td>{row[1]}</td></tr>))}</tbody>
                    </table>
                  </article>
                ))}
              </div>
              <p style={{ fontSize: '.76rem', color: 'rgba(255,255,255,.4)', marginTop: '1rem', fontStyle: 'italic' }}>
                Prices are “from” prices and include VAT. The exact price depends on the fabric and the work; we confirm it on WhatsApp before we start.
              </p>
              <div style={{ textAlign: 'center', marginTop: '1.8rem' }}>
                <a href={WA('Hello, I would like to know your tailoring/repair prices.')} target="_blank" rel="noopener noreferrer" className="btn-primary">
                  <span aria-hidden="true">📲</span> Ask for a Price
                </a>
              </div>
            </div>
          </section>

          <section className="sec" aria-labelledby="proc-h">
            <div className="ctr">
              <div className="sec-head"><span className="eyebrow">Process</span><h2 className="sec-h" id="proc-h">How It Works</h2></div>
              <ol className="step-grid" aria-label="Service process steps">
                {PROCESS_STEPS.map((step) => (
                  <li key={step[0]}><span className="step-n" aria-hidden="true">{step[0]}</span><div className="step-t">{step[1]}</div><div className="step-d">{step[2]}</div></li>
                ))}
              </ol>
            </div>
          </section>

      <OrnekGorselSeridi konu={['terzi','fiyat']} lang="en" anahtarlar={['eve-gelen-terzi', 'erkek-takim-olcu', 'abiye-elbise-atolye', 'yun-pantolon-metre', 'beyaz-gomlek-katli', 'palto-yaka-detay']} sayfaUrl="https://terzihizmeti.com.tr/en/tailor-service-antalya" />

          <section className="sec" style={{ background: 'rgba(0,0,0,.12)' }} id="faq" aria-labelledby="faq-h">
            <div className="ctr" style={{ maxWidth: 740 }}>
              <div className="sec-head"><span className="eyebrow">FAQ</span><h2 className="sec-h" id="faq-h">Frequently Asked Questions</h2></div>
              {FAQS.map((item) => (
                <details key={item[0]} className="faq-item"><summary className="faq-q">{item[0]}</summary><p className="faq-a">{item[1]}</p></details>
              ))}
            </div>
          </section>
        </main>

        <section className="cta-final" aria-label="Contact us">
          <h2 className="cta-h">Tailor Service in Nearby District<br />of Antalya — We Come to You</h2>
          <p className="cta-sub">Hotel or home address, tailoring or repair — just tell us your location.</p>
          <div className="cta-btns">
            <a href={WA_DEF} target="_blank" rel="noopener noreferrer" className="btn-white"><span aria-hidden="true">💬</span> Message on WhatsApp</a>
            <a href={MAPS} target="_blank" rel="noopener noreferrer" className="btn-outline-white"><span aria-hidden="true">📍</span> Google Maps</a>
          </div>
        </section>

        <FabricsOrderBlock lang="en" />
        <ReviewsBlock lang="en" schema />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@graph': [businessNode('en')] }) }} />
        <footer>
          <div>© {new Date().getFullYear()} Terzi Can · Antalya Tailoring Service · {PHONE}</div>
          <nav className="foot-links" aria-label="Footer links">
            <a href="/en/tailor-prices-antalya">Tailor Prices 2026</a>
            <a href="/">Ana Sayfa (TR)</a>
            <a href={RU_URL}>Русский</a>
            <a href={DE_URL}>Deutsch</a>
            <a href={TR_URL}>Türkçe — Konyaaltı Terzi</a>
            <a href={MAPS} target="_blank" rel="noopener noreferrer">Google Maps</a>
          </nav>
          <nav className="foot-links" aria-label="Hotel zones">
            <a href="/en/hotel-tailor-antalya/belek">Belek Hotel Tailor</a>
            <a href="/en/hotel-tailor-antalya/lara">Lara Hotel Tailor</a>
            <a href="/en/hotel-tailor-antalya/guzeloba">Güzeloba Hotel Tailor</a>
            <a href="/en/hotel-tailor-antalya/kemer">Kemer Hotel Tailor</a>
            <a href="/en/hotel-tailor-antalya/side">Side Hotel Tailor</a>
          </nav>
          <nav className="foot-links" aria-label="B2B">
            <a href="/en/anavera-tekstil">B2B Clothing Manufacturer (Anavera Tekstil)</a>
          </nav>
          <p style={{ marginTop: '1rem', fontSize: '.68rem', color: 'rgba(255,255,255,.45)', lineHeight: 1.8 }}>
            Antalya Tailoring Service — tailoring, repair and alterations across Konyaaltı and nearby districts:
            Konyaaltı, Muratpaşa, Kepez, Lara, Belek, Kemer, Side and more. Mobile tailor to
            your hotel or address. {PHONE}
          </p>
        </footer>
      </div>
    </>
  );
}
