import type { Metadata } from 'next';
import { withTwin } from '@/lib/twin';
import { zoneAlt } from '@/lib/intl-zones';
import { OTEL_BOLGELERI } from '@/lib/otel-bolgeleri';
import { byPriority } from '@/lib/seo-data';

import { photoPrice } from '@/lib/meta-fit';
const SITE = 'https://terzihizmeti.com.tr';
const BASE_PATH = '/en/hotel-tailor-antalya';
const WA_DEF = `https://wa.me/905318986418?text=${encodeURIComponent('Hello, I would like information about tailor service to my hotel.')}`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: { absolute: "Hotel Tailor Antalya · Repairs, Alterations, Belek, Side" },
  description: photoPrice("Hotel tailor in Antalya: we come to you in Belek, Lara, Kemer, Side. Pick-up, hemming from ₺200 (~€4), same day.", 'en'),
  keywords: ['hotel tailor Antalya', 'tailor Belek hotel', 'tailor Lara hotel', 'tailor Kemer hotel', 'tailor Side hotel', 'urgent clothing alteration Antalya', 'mobile tailor Antalya', 'dress alteration hotel Antalya'],
  alternates: withTwin({
    canonical: `${SITE}${BASE_PATH}`,
    languages: {
      'tr': `${SITE}/otele-gelen-terzi-antalya`,
      'en': `${SITE}${BASE_PATH}`,
      'ru': `${SITE}/ru/vyezdnoy-portnoy-antalya`,
      'de': `${SITE}/de/schneider-service-hotel-antalya`,
      ...zoneAlt('antalya'),
      'x-default': `${SITE}/otele-gelen-terzi-antalya`,
    },
  }),
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 } },
  openGraph: {
    title: 'Hotel Tailor Antalya — Mobile Service',
    description: 'We come to your hotel in Belek, Lara, Güzeloba, Kemer or Side. Alterations and repairs.',
    url: `${SITE}${BASE_PATH}`, siteName: 'Terzi Can', locale: 'en_US', type: 'website',
    images: [{ url: `${SITE}/antalya-terzi-can-dikim-tamir-tadilat.jpg`, width: 1024, height: 1024, alt: 'Hotel Tailor Antalya' }],
  },
};

const FAQ: [string, string][] = [
  ['How does the mobile hotel tailor service work?', 'Share your hotel name, room number and a convenient time on WhatsApp. Our tailor comes to you, takes measurements or collects the item, and returns it repaired or altered.'],
  ['Do you offer pick-up and delivery to my hotel?', 'Yes, pick-up and delivery to hotels and homes in the Antalya districts is available. The repair or alteration itself is priced by the job.'],
  ['How much do hemming and zipper repairs cost?', 'Hemming and taking in start from ₺200 (about €4). Zipper replacement starts from ₺300 (about €5), and from about €5 for coats, jackets and leather. Leather alterations start from ₺400 (about €7). Prices include VAT; the exact price depends on the job, so send a photo on WhatsApp for a quote.'],
  ['Which hotel districts do you cover?', 'We serve Belek, Lara, Güzeloba, Kemer and Side, and other Antalya districts on request.'],
  ['How long does an alteration or repair take?', 'Most alterations and repairs are completed the same day (urgent jobs 1–2 hours), depending on the job. For wedding or evening dresses, we recommend contacting us as early as possible.'],
  ['How can I pay?', 'You can pay in cash or by card, in any major currency.'],
  ['What languages do you speak?', 'Write to us on WhatsApp in your own language and we will reply.'],
];

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Service',
      '@id': `${SITE}${BASE_PATH}#service`,
      name: 'Mobile Tailor Service in Antalya Hotel Districts',
      serviceType: 'Alterations and repairs — mobile hotel service',
      provider: { '@type': 'LocalBusiness', '@id': `${SITE}#business`, name: 'TERZİ Can - Antalya Tailoring Service', telephone: '+905318986418', url: `${SITE}/antalya-terzi`,
        hasMap: 'https://www.google.com/maps?cid=6436895271281342624',
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'Hurma Mahallesi 37. Cadde No 88',
          addressLocality: 'Konyaaltı',
          addressRegion: 'Antalya',
          postalCode: '07130',
          addressCountry: 'TR',
        },
        geo: { '@type': 'GeoCoordinates', latitude: 36.8572868, longitude: 30.5970193 } },
      areaServed: OTEL_BOLGELERI.map((r) => ({ '@type': 'Place', name: r.name })),
      availableLanguage: ['en', 'de', 'ru', 'tr', 'pl', 'uk', 'nl', 'fr', 'es', 'ar'],
    },
    {
      '@type': 'FAQPage',
      mainEntity: FAQ.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
    },
  ],
};

const SERVICES = [
  { icon: '📏', t: 'Alterations', d: 'Hemming, taking in, resizing — trousers, dresses, suits, skirts.' },
  { icon: '🧵', t: 'Repairs', d: 'Zippers and tears — fast, clean repair work.' },
  { icon: '👗', t: 'Wedding & Evening Wear', d: 'Careful fitting for the special occasion, scheduled on-site.' },
];

export default function OtelBolgeleriEnHub() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <div style={{ background: '#1E3329', color: '#F5F1E8', minHeight: '100vh' }}>
        <nav className="nav" aria-label="Main navigation">
          <div className="nav-logo"><span className="nav-dot" aria-hidden="true" />TERZİ CAN</div>
          <a href="/" className="nav-home">← Home</a>
          <a href={WA_DEF} target="_blank" rel="noopener noreferrer" className="nav-wa">WHATSAPP →</a>
        </nav>

        <section className="hero" aria-labelledby="hub-h">
          <div className="hero-bg" aria-hidden="true">
            <picture><source type="image/webp" srcSet="/antalya-terzi-can-dikim-tamir-tadilat-640.webp 640w, /antalya-terzi-can-dikim-tamir-tadilat-1024.webp 1024w" sizes="100vw" /><img src="/antalya-terzi-can-dikim-tamir-tadilat.jpg" alt="" className="hero-bg-img" width={1024} height={1024} fetchPriority="high" decoding="async" /></picture>
            <div className="hero-overlay" />
          </div>
          <div className="hero-content">
            <span className="hero-tag">🏨 Belek · Lara · Kundu · Konyaaltı · Kemer · Göynük · Muratpaşa · Side</span>
            <h1 id="hub-h">Hotel Tailor in Antalya — <span className="accent">We Come to Your Hotel</span></h1>
            <p className="hero-desc">
              Choose your district, share your hotel name and preferred time on WhatsApp — our tailor
              comes to you. Alterations and repairs, delivered directly to your
              hotel. pick-up and delivery, hemming from ₺200 (about €4), most jobs
              done the same day.
            </p>
            <div className="hero-btns">
              <a href={WA_DEF} target="_blank" rel="noopener noreferrer" className="btn-primary">💬 Message on WhatsApp →</a>
              <a href="tel:+905318986418" className="btn-secondary"><span className="ico-tel" aria-hidden="true" /> +90 531 898 64 18</a>
            </div>
          </div>
        </section>

        <section className="sec" aria-labelledby="about-h">
          <div className="ctr" style={{ maxWidth: 760 }}>
            <div className="sec-head">
              <span className="eyebrow">About This Service</span>
              <h2 className="sec-h ff" id="about-h">Why a Mobile Tailor on Holiday?</h2>
              <p className="sec-sub">
                A broken zipper before a gala dinner, a dress that needs a small adjustment, or a suit
                that needs altering — on holiday, there's rarely time to find a tailor yourself.
                Terzi Can comes directly to your hotel in Belek, Lara, Güzeloba, Kemer or Side: we take
                measurements, repair, collect and return your garment — all without you having to leave
                the hotel. Pick-up and delivery are available. Write to us on WhatsApp in your own language, so communication is
                straightforward.
              </p>
            </div>
          </div>
        </section>

        <section className="sec" style={{ background: 'rgba(0,0,0,.12)' }} aria-labelledby="svc-h">
          <div className="ctr">
            <div className="sec-head">
              <span className="eyebrow">Services</span>
              <h2 className="sec-h ff" id="svc-h">What We Handle at Your Hotel</h2>
            </div>
            <div className="howto-list">
              {SERVICES.map((s) => (
                <div className="howto-item" key={s.t}>
                  <div className="howto-t">{s.icon} {s.t}</div>
                  <div className="howto-d">{s.d}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="sec" aria-labelledby="regions-h">
          <div className="ctr">
            <div className="sec-head">
              <span className="eyebrow">Districts</span>
              <h2 className="sec-h ff" id="regions-h">Choose Your Hotel District</h2>
              <p className="sec-sub">Each district has its own page with a hotel list and direct WhatsApp contact.</p>
            </div>
            <div className="wk-grid">
              {byPriority(OTEL_BOLGELERI).map((r) => (
                <a key={r.slug} href={`${BASE_PATH}/${r.slug}`} className="wk-card" style={{ textDecoration: 'none', color: 'inherit' }}>
                  <div className="wk-tr">{r.name}</div>
                  <p className="wk-d">{r.blurb.en}</p>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section className="sec" style={{ background: 'rgba(0,0,0,.12)' }} aria-labelledby="how-h">
          <div className="ctr" style={{ maxWidth: 760 }}>
            <div className="sec-head">
              <span className="eyebrow">Process</span>
              <h2 className="sec-h ff" id="how-h">How It Works</h2>
            </div>
            <div className="howto-list">
              <div className="howto-item"><div className="howto-t">1. Send a Message</div><div className="howto-d">Share your hotel name, room number and request on WhatsApp.</div></div>
              <div className="howto-item"><div className="howto-t">2. Confirm a Time</div><div className="howto-d">We confirm a convenient time, ready the same day.</div></div>
              <div className="howto-item"><div className="howto-t">3. On-Site Service</div><div className="howto-d">Our tailor comes to you, takes measurements or collects the item.</div></div>
              <div className="howto-item"><div className="howto-t">4. Delivered to Your Hotel</div><div className="howto-d">The finished item is returned the same day (urgent jobs 1–2 hours).</div></div>
            </div>
          </div>
        </section>

        <section className="sec" id="faq" aria-labelledby="faq-h">
          <div className="ctr" style={{ maxWidth: 760 }}>
            <div className="sec-head">
              <span className="eyebrow">FAQ</span>
              <h2 className="sec-h ff" id="faq-h">Frequently Asked Questions</h2>
            </div>
            {FAQ.map(([q, a]) => (
              <div key={q} className="faq-item">
                <div className="faq-q">{q}</div>
                <div className="faq-a">{a}</div>
              </div>
            ))}
          </div>
        </section>

        <section className="sec" style={{ background: 'rgba(0,0,0,.12)' }} aria-labelledby="linen-h">
          <div className="ctr" style={{ maxWidth: 760, textAlign: 'center' }}>
            <div className="sec-head">
              <span className="eyebrow">🧵 New</span>
              <h2 className="sec-h ff" id="linen-h">Linen & Cotton Custom Tailoring</h2>
              <p className="sec-sub">
                Want to dress this way while you're here? Have something custom-made in natural
                linen or cotton, to your exact measurements — browse the styles, order on WhatsApp.
              </p>
            </div>
            <a href="/en/linen-cotton-tailoring" className="btn-primary" style={{ textDecoration: 'none', display: 'inline-block' }}>
              View Styles →
            </a>
          </div>
        </section>

        <section className="cta-final" aria-label="Contact">
          <h2 className="cta-h ff">Not Staying in One of These Districts?</h2>
          <p className="cta-sub">We can likely still reach you — just ask on WhatsApp.</p>
          <div className="cta-btns">
            <a href={WA_DEF} target="_blank" rel="noopener noreferrer" className="btn-white">💬 Message on WhatsApp</a>
            <a href="tel:+905318986418" className="btn-outline-white"><span className="ico-tel" aria-hidden="true" /> +90 531 898 64 18</a>
          </div>
        </section>
      </div>
    </>
  );
}
