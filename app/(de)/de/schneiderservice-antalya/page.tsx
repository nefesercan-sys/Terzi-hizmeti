// app/de/schneiderservice-antalya/page.tsx
// DÜZELTME: Bu URL daha önce /de/schneider-service-hotel-antalya sayfasının neredeyse birebir
// kopyasıydı (214 satır, tek fark başlık) ve canonical'ı o sayfayı gösteriyordu. Böylece
// Almanca "genel terzi" sayfası fiilen yoktu. Artık EN/RU karşılıklarına denk, kendi
// içeriği ve kendi canonical'ı olan gerçek bir Almanca ana hizmet sayfası.
import OrnekGorselSeridi from '@/components/OrnekGorselSeridi';
import { lastMod } from '@/lib/lastmod';
import { withTwin } from '@/lib/twin';
import type { Metadata } from 'next';
import { DELIVERY } from '@/lib/delivery';
import FabricsOrderBlock from '@/components/FabricsOrderBlock';
import ReviewsBlock from '@/components/ReviewsBlock';
import { businessNode } from '@/lib/turist-keten';
import { INTL_ALT } from '@/lib/intl';

import { photoPrice } from '@/lib/meta-fit';
const SITE      = 'https://terzihizmeti.com.tr';
const PAGE_URL  = `${SITE}/de/schneiderservice-antalya`;
const TR_URL    = `${SITE}/antalya-terzi`;
const EN_URL    = `${SITE}/en/tailor-service-antalya`;
const RU_URL    = `${SITE}/ru/uslugi-portnogo-antalya`;
const HOTEL_URL = `${SITE}/de/schneider-service-hotel-antalya`;
const PRICE_URL = `${SITE}/de/schneider-preise-antalya`;
const PHONE     = '+90 531 898 64 18';
const PHONE_TEL = '+905318986418';
const WA        = (m: string) => `https://wa.me/905318986418?text=${encodeURIComponent(m)}`;
const WA_DEF    = WA('Hallo, ich möchte ein Foto meines Kleidungsstücks senden und einen Preis erfahren.');
const WA_HOTEL  = WA('Hallo, ich möchte einen Schneider in mein Hotel in Antalya bestellen. Hotelname und Standort sende ich Ihnen.');
const MAPS      = 'https://www.google.com/maps?cid=6436895271281342624';
const LAST_MOD  = lastMod('/de/schneiderservice-antalya', '2026-10-04');
const OG        = `${SITE}/antalya-terzi-can-dikim-tamir-tadilat.jpg`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: { absolute: 'Schneider Antalya · Nähen, Reparatur, Änderungen | Terzi Can' },
  description:
    photoPrice('Änderungsschneiderei in Antalya (Konyaaltı): Hose kürzen ab ₺200 (~€4), Reißverschluss ab ₺300. Hotelservice mit Abholung, meist am selben Tag.', 'de'),
  keywords: ['Änderungsschneiderei Antalya', 'Schneiderei Antalya', 'Schneider Antalya', 'Schneider Hotel Antalya', 'Kleidung ändern Antalya eilig', 'Schneider Konyaaltı', 'Hose kürzen Antalya', 'Reißverschluss wechseln Antalya', 'Maßanfertigung Antalya'],
  alternates: withTwin({
    canonical: PAGE_URL,
    languages: { tr: TR_URL, en: EN_URL, ru: RU_URL, de: PAGE_URL, ...INTL_ALT, 'x-default': TR_URL },
  }),
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 } },
  openGraph: {
    title: 'Änderungsschneiderei Antalya: Änderungen, Reparatur, Maßanfertigung',
    description: 'Terzi Can in Konyaaltı: Änderungen, Reparaturen und Maßanfertigung. Wir kommen auch ins Hotel.',
    url: PAGE_URL, siteName: 'Terzi Can', locale: 'de_DE', type: 'website',
    images: [{ url: OG, width: 1024, height: 1024, alt: 'Schneider in Antalya, Terzi Can' }],
  },
};

const SERVICES: { title: string; desc: string; rows: [string, string][] }[] = [
  { title: 'Änderungen', desc: 'Passform-Anpassungen, damit Kleidung genau sitzt.',
    rows: [['Hose kürzen', 'ab ₺200 (~€4)'], ['Taille enger machen', 'ab ₺200 (~€4)'], ['Ärmel kürzen', 'ab ₺200 (~€4)'], ['Kleid anpassen', 'nach Foto'], ['Jacke / Mantel: Ärmel, Saum, enger machen', 'ab ₺400 (~7 €)'], ['Brautkleid und Abendkleid (nur Änderung)', 'nach Foto']] },
  { title: 'Reparatur', desc: 'Reißverschluss und Risse.',
    rows: [['Reißverschluss (Hose)', 'ab ₺300 (~€5)'], ['Reißverschluss (Mantel, Jacke, Leder)', 'ab ₺300 (~€5)']] },
  { title: 'Maßanfertigung', desc: 'Kleidung nach Ihren Maßen, auch aus Leinen und Baumwolle.',
    rows: [['Herrenhose', 'nach Foto'], ['Damenkleid', 'nach Foto'], ['Abendkleid', 'nach Foto'], ['Kinderkleidung', 'nach Foto']] },
];

const FREE_DISTRICTS = ['Konyaaltı', 'Muratpaşa', 'Lara', 'Güzeloba', 'Kundu', 'Belek', 'Side', 'Kemer', 'Göynük', 'Beldibi', 'Kepez', 'Aksu', 'Manavgat'];
const OTHER_DISTRICTS = ['Döşemealtı', 'Serik'];

const STEPS: [string, string][] = [
  ['Foto senden', 'Senden Sie per WhatsApp ein Foto des Kleidungsstücks und der gewünschten Arbeit.'],
  ['Preis erfahren', 'Wir nennen Ihnen Preis und Bearbeitungszeit für die Arbeit.'],
  ['Termin oder Abholung', 'In der Werkstatt in Konyaaltı abgeben, oder Besuch im Hotel bzw. Abholung an Ihrer Adresse vereinbaren.'],
  ['Fertig zurück', 'Sie holen das Stück ab, oder wir liefern es ins Hotel bzw. an Ihre Adresse.'],
];

const FAQS: [string, string][] = [
  ['Wo finde ich eine Änderungsschneiderei in Antalya?', 'Terzi Can ist eine Änderungsschneiderei in Hurma, Konyaaltı, täglich 08:00–23:00 geöffnet: Hosen kürzen, Taille enger machen, Reißverschluss wechseln, Risse reparieren und Maßanfertigung. Wir kommen auch ins Hotel.'],
  ['Gibt es in Antalya einen Schneider, der Deutsch spricht?', 'Ja. Am einfachsten schreiben Sie uns per WhatsApp.'],
  ['Kommt der Schneider ins Hotel?', 'Ja. Wir besuchen Hotels, zum Beispiel in Belek, Lara, Kemer und Side. Senden Sie Hotelname und Standort per WhatsApp. Details zum Hotelservice: ' + HOTEL_URL],
  ['Kommen Sie auch zu mir vor Ort?', 'Ja. Abholung und Lieferung zu Hause und im Hotel sind innerhalb von Antalya möglich.'],
  ['Wie bekomme ich einen Preis, ohne vorbeizukommen?', 'Senden Sie ein Foto des Kleidungsstücks und der gewünschten Arbeit per WhatsApp. Wir nennen Preis und Bearbeitungszeit. Preisliste: ' + PRICE_URL],
  ['Wie schnell ist eine Änderung fertig?', 'Viele Reparaturen und das Kürzen von Hosen sind am selben Tag, eilig in 1–2 Stunden fertig. Die genaue Zeit hängt von Arbeit und Auslastung ab und wird per WhatsApp bestätigt.'],
  ['Können Sie ein Brautkleid oder Abendkleid ändern?', 'Ja. Brautkleid- und Abendkleid-Änderungen sind möglich; der Preis hängt vom Aufwand ab. Senden Sie am besten vorab Fotos.'],
  ['Wo kann ich in Antalya in meiner Nähe eine Hose kürzen lassen?', 'Bei Terzi Can in Hurma, Konyaaltı, täglich von 08:00 bis 23:00 geöffnet. Hosen und Jeans kürzen, meist am selben Tag, eilig in 1–2 Stunden. WhatsApp: ' + PHONE],
  ['Was kostet Kürzen und Reißverschluss wechseln in Antalya?', 'Kürzen und Taille enger machen ab ₺200 (ca. 4 €), Reißverschluss wechseln ab ₺300 (ca. 5 €, für Mäntel, Jacken und Leder ca. 5 €). Preise inkl. MwSt. Maßanfertigung sowie Abend- und Brautkleid-Änderungen nennen wir nach einem Foto per WhatsApp.'],
  ['Ändern Sie auch Jacken, Mäntel, Hemden, Röcke und Shorts?', 'Ja. Wir ändern und reparieren Jacken, Mäntel, Hemden, Röcke, Shorts, Kleider und Hosen für Damen und Herren. Senden Sie ein Foto per WhatsApp, wir nennen Preis und Dauer.'],
  ['Ich bin nur wenige Tage im Hotel. Reicht die Zeit?', 'Ja. Kürzen und Reparaturen sind am selben Tag oder am selben Tag fertig. Wir holen die Kleidung im Hotel ab und bringen sie zurück (für Hotels möglich).'],
  ['Haben Sie am Wochenende geöffnet?', 'Ja, die Werkstatt ist an sieben Tagen in der Woche geöffnet. Die aktuellen Zeiten stehen bei Google Maps.'],
];

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage', '@id': `${PAGE_URL}#webpage`, url: PAGE_URL, name: 'Schneider in Antalya', inLanguage: 'de',
      dateModified: LAST_MOD, isPartOf: { '@id': `${SITE}#website` }, about: { '@id': `${SITE}#business` },
    },
    {
      '@type': 'Service', '@id': `${PAGE_URL}#service`, serviceType: 'Änderungsschneiderei, Reparatur und Maßanfertigung',
      provider: { '@id': `${SITE}#business` }, areaServed: { '@type': 'City', name: 'Antalya' }, availableLanguage: ['de', 'en', 'ru', 'tr', 'pl', 'uk', 'nl', 'fr', 'es', 'ar'],
      hasOfferCatalog: {
        '@type': 'OfferCatalog', name: 'Schneiderleistungen in Antalya',
        itemListElement: SERVICES.map((s) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: s.title, description: s.desc } })),
      },
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Terzi Can', item: SITE },
        { '@type': 'ListItem', position: 2, name: 'Schneider in Antalya', item: PAGE_URL },
      ],
    },
    {
      '@type': 'FAQPage',
      mainEntity: FAQS.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
    },
  ],
};

const wrap = { maxWidth: 1040, margin: '0 auto', padding: '0 1.25rem' } as const;
const card = { border: '1px solid rgba(128,128,128,.3)', borderRadius: 14, padding: '1.2rem', background: '#fff' } as const;
const btn = { display: 'inline-block', background: '#15803d', color: '#fff', fontWeight: 800, padding: '.8rem 1.5rem', borderRadius: 10, textDecoration: 'none' } as const;

export default function SchneiderserviceAntalya() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <main lang="de" style={{ fontFamily: 'inherit', color: '#1f2a26', background: '#F7F5F0' }}>
        <nav aria-label="Breadcrumb" style={{ ...wrap, padding: '1rem 1.25rem 0', fontSize: '.8rem' }}>
          <a href={SITE} style={{ color: '#5c6b64' }}>Terzi Can</a> <span>›</span> <strong>Schneider in Antalya</strong>
        </nav>

        <section style={{ background: '#2C4A3E', color: '#fff', padding: '3rem 0', marginTop: '.8rem' }}>
          <div style={{ ...wrap, textAlign: 'center' }}>
            <h1 style={{ fontSize: 'clamp(1.8rem,4.5vw,2.7rem)', fontWeight: 800, lineHeight: 1.2, margin: '0 0 1rem' }}>
              Änderungsschneiderei Antalya: Änderungen, Reparatur, Maßanfertigung
            </h1>
            <p id="hero-desc" style={{ maxWidth: 720, margin: '0 auto 1.6rem', lineHeight: 1.7, fontSize: '1.05rem', opacity: .92 }}>
              Terzi Can ist eine Änderungsschneiderei und Maßschneiderei in Konyaaltı, Antalya: Kürzen, Ändern, Reparieren und Maßanfertigung; erreichbar per WhatsApp oder Telefon unter +90 531 898 64 18, täglich 08:00–23:00. {DELIVERY.de.urgent} {DELIVERY.de.normal} Abholung und Lieferung im Hotel sind überall möglich, auch in Lara, Belek, Side und Kemer.
            </p>
            <div style={{ display: 'flex', gap: '.7rem', justifyContent: 'center', flexWrap: 'wrap' }}>
              <a href={WA_DEF} target="_blank" rel="noopener noreferrer" style={btn}>Foto senden, Preis erfahren</a>
              <a href={WA_HOTEL} target="_blank" rel="noopener noreferrer" style={{ ...btn, background: 'transparent', border: '1px solid rgba(255,255,255,.5)' }}>Schneider ins Hotel</a>
              <a href={`tel:${PHONE_TEL}`} style={{ ...btn, background: 'transparent', border: '1px solid rgba(255,255,255,.5)' }}>{PHONE}</a>
            </div>
          </div>
        </section>

        <section style={{ ...wrap, padding: '2.5rem 1.25rem 0' }}>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 800, margin: '0 0 1rem' }}>Leistungen</h2>
          <p style={{ margin: '0 0 1.2rem', opacity: .8, fontSize: '.92rem' }}>Preise sind „ab“-Preise inkl. MwSt. Der genaue Preis hängt von Stoff und Aufwand ab; wir nennen ihn per WhatsApp anhand eines Fotos.</p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(240px,1fr))', gap: '1rem' }}>
            {SERVICES.map((s) => (
              <div key={s.title} style={card}>
                <h3 style={{ margin: '0 0 .3rem', fontSize: '1.05rem' }}>{s.title}</h3>
                <p style={{ margin: '0 0 .8rem', fontSize: '.88rem', opacity: .8 }}>{s.desc}</p>
                <ul style={{ listStyle: 'none', margin: 0, padding: 0, fontSize: '.92rem' }}>
                  {s.rows.map(([n, p]) => (
                    <li key={n} style={{ display: 'flex', justifyContent: 'space-between', gap: '.6rem', padding: '.3rem 0', borderTop: '1px solid rgba(128,128,128,.2)' }}>
                      <span>{n}</span>{p && <strong style={{ whiteSpace: 'nowrap' }}>{p}</strong>}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p style={{ marginTop: '1rem', fontSize: '.92rem' }}>Die vollständige Liste: <a href={PRICE_URL}>Schneider-Preise Antalya</a></p>
        </section>

        <section style={{ ...wrap, padding: '2.5rem 1.25rem 0' }}>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 800, margin: '0 0 1rem' }}>So funktioniert es</h2>
          <ol style={{ listStyle: 'none', margin: 0, padding: 0, display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(220px,1fr))', gap: '1rem' }}>
            {STEPS.map(([t, d], i) => (
              <li key={t} style={card}>
                <div style={{ fontWeight: 800, color: '#2C4A3E', fontSize: '1.3rem' }}>{i + 1}</div>
                <strong>{t}</strong>
                <p style={{ margin: '.3rem 0 0', fontSize: '.9rem', lineHeight: 1.55, opacity: .85 }}>{d}</p>
              </li>
            ))}
          </ol>
        </section>

        <section style={{ ...wrap, padding: '2.5rem 1.25rem 0' }}>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 800, margin: '0 0 1rem' }}>Einsatzgebiet in Antalya</h2>
          <div style={{ ...card }}>
            <p style={{ margin: '0 0 .6rem' }}><strong>Besuch vor Ort:</strong> {FREE_DISTRICTS.join(', ')}</p>
            <p style={{ margin: '0 0 .6rem' }}><strong>Nach Absprache:</strong> {OTHER_DISTRICTS.join(', ')}</p>
            <p style={{ margin: 0, fontSize: '.9rem', opacity: .8 }}>
              Werkstatt: Hurma Mahallesi, 07130 Konyaaltı/Antalya. <a href={MAPS} target="_blank" rel="noopener noreferrer">Auf Google Maps ansehen</a>.
              Hotelbezirke im Detail: <a href={HOTEL_URL}>Schneider im Hotel</a>.
            </p>
          </div>
        </section>

        <section id="sss" style={{ ...wrap, padding: '2.5rem 1.25rem 0' }}>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 800, margin: '0 0 1rem' }}>Häufige Fragen</h2>
          <div style={{ display: 'grid', gap: '.8rem' }}>
            {FAQS.map(([q, a]) => (
              <details key={q} style={{ ...card, padding: '1rem 1.2rem' }}>
                <summary style={{ fontWeight: 700, cursor: 'pointer' }}>{q}</summary>
                <p style={{ margin: '.7rem 0 0', lineHeight: 1.65, fontSize: '.94rem' }}>{a}</p>
              </details>
            ))}
          </div>
        </section>

        <section style={{ ...wrap, padding: '2.5rem 1.25rem 3rem', textAlign: 'center' }}>
          <a href={WA_DEF} target="_blank" rel="noopener noreferrer" style={btn}>Per WhatsApp starten</a>
          <p style={{ marginTop: '1rem', fontSize: '.85rem', opacity: .7 }}>
            Weitere Sprachen: <a href={TR_URL}>Türkçe</a> · <a href={EN_URL}>English</a> · <a href={RU_URL}>Русский</a>
          </p>
        </section>
      </main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@graph': [businessNode('de')] }) }} />
      <FabricsOrderBlock lang="de" />
      <OrnekGorselSeridi konu={['terzi','fiyat']} lang="de" anahtarlar={['eve-gelen-terzi', 'erkek-takim-olcu', 'abiye-elbise-atolye', 'yun-pantolon-metre', 'beyaz-gomlek-katli', 'palto-yaka-detay']} sayfaUrl="https://terzihizmeti.com.tr/de/schneiderservice-antalya" />

      <ReviewsBlock lang="de" schema />
    </>
  );
}
