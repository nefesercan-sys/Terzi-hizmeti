import type { Metadata } from 'next';
import { withTwin } from '@/lib/twin';
import { businessNode } from '@/lib/business';

const SITE = 'https://terzihizmeti.com.tr';
const PAGE_URL = `${SITE}/terzi-cagir-adrese-gelen-terzi`;
const WA_NUM = '905318986418';
const WA = (m: string) => `https://wa.me/${WA_NUM}?text=${encodeURIComponent(m)}`;
const WA_DEF = WA('Merhaba, adresimden ürün alım ve teslim (terzi servisi) hizmeti için bilgi ve servis ücreti almak istiyorum. Bölgem: ');
const PHONE = '+90 531 898 64 18';
const PHONE_TEL = '+905318986418';

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: { absolute: 'Adrese Gelen Terzi Servisi · Fotoğraf Gönder, Fiyat Al' },
  description: 'Terzi servisi: adresinizden alır, dikim ve tamiratı yapar, adresinize teslim ederiz. Fotoğraf gönderin, fiyat ve servis ücretini WhatsApp’tan sorun.',
  keywords: ['terzi çağır', 'terzi servisi', 'adrese gelen terzi', 'terziye sor', 'adresten alım teslim terzi', 'evden terzi hizmeti', 'terzi kurye Antalya'],
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 } },
  alternates: withTwin({
    canonical: PAGE_URL,
    languages: { tr: PAGE_URL, en: `${SITE}/en/tailor-pickup-delivery-antalya`, de: `${SITE}/de/schneider-abholservice-antalya`, ru: `${SITE}/ru/portnoy-na-dom-antalya`, 'x-default': PAGE_URL },
  }),
  openGraph: { title: 'Terzi Çağır: Adrese Gelen Terzi Servisi', description: 'Adresinizden alır, dikim ve tamiratı yapar, adresinize teslim ederiz.', url: PAGE_URL, siteName: 'Terzi Hizmeti', locale: 'tr_TR', type: 'website' },
};

const FAQS: [string, string][] = [
  ['Terzi servisi nedir?', 'Terziye gelemeyen veya uzakta olan müşterinin ürününü adresinden alır, dikim veya tamiratını yapar, tekrar adresine teslim ederiz. Başlamak için WhatsApp’tan yazmanız yeterli.'],
  ['Terzi çağırmak için ne yapmalıyım?', 'WhatsApp’tan bölgenizi ve yapılacak işi yazın, kıyafetin fotoğrafını gönderin. Fiyatı ve alım teslim bilgisini size söyleriz; anlaşınca ürün adresinizden alınır.'],
  ['Alım ve teslim ücreti ne kadar?', 'Alım ve teslim ücreti bölgeye ve mesafeye göre değişir. Bölgenizi WhatsApp’tan yazın, servis ücretini söyleyelim.'],
  ['Alım ve teslim nasıl yapılır?', 'Bulunduğunuz bölgeye göre servis aracı veya kurye ile yapılır. Ürünü adresinizden alır, işlem bitince tekrar adresinize teslim ederiz.'],
  ['Otele de geliyor musunuz?', 'Evet. Otel ve ev adreslerinden alım ve teslim yapılır. Otel bölgeleri için “Otele gelen terzi” sayfamıza bakabilirsiniz.'],
  ['Yurt dışından veya başka şehirden hizmet alabilir miyim?', 'Evet. Fotoğrafı WhatsApp’tan gönderip fiyat alabilirsiniz. Uzak bölgeler için “Online terzi servisi” sayfamızdaki kargo bilgilerine bakın.'],
  ['Hangi işler yapılır?', 'Paça kısaltma, daraltma, fermuar değişimi, mont ve ceket tamiri, abiye ve gelinlik tadilatı, yırtık, sökük, yanık onarımı, perde kısaltma ve ölçüye göre dikim yapılır.'],
];

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    businessNode(),
    { '@type': 'WebPage', '@id': `${PAGE_URL}#webpage`, url: PAGE_URL, name: 'Terzi Çağır: Adrese Gelen Terzi Servisi', inLanguage: 'tr', isPartOf: { '@id': `${SITE}#website` } },
    { '@type': 'FAQPage', '@id': `${PAGE_URL}#faq`, mainEntity: FAQS.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
  ],
};

const STEPS: [string, string][] = [
  ['Terzi çağırın', 'WhatsApp’tan bölgenizi yazın ve kıyafetin fotoğrafını gönderin.'],
  ['Fiyat ve servis ücreti', 'Yapılacak işin fiyatını ve bölgenize göre alım teslim ücretini söyleriz.'],
  ['Adresinizden alırız', 'Servis aracı veya kurye ile ürününüzü adresinizden alırız.'],
  ['Dikim ve tamirat', 'İşlemi atölyemizde yapar, hazır olunca adresinize teslim ederiz.'],
];

const wrap = { maxWidth: 860, margin: '0 auto', padding: '1.25rem 1rem' } as const;
const btn = { display: 'inline-block', padding: '.8rem 1.5rem', borderRadius: 999, background: '#15803d', color: '#fff', fontWeight: 700, textDecoration: 'none' } as const;

export default function Page() {
  return (
    <main id="main-content" style={{ ...wrap, lineHeight: 1.6 }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <nav aria-label="Üst bağlantılar" style={{ marginBottom: '1rem' }}><a href="/">← Ana Sayfa</a></nav>
      <h1 style={{ fontSize: '1.8rem', lineHeight: 1.2, margin: '0 0 .6rem' }}>Antalya Terzi Çağır: Adrese Gelen Terzi Servisi</h1>
      <p style={{ fontSize: '1.05rem' }}>
        <strong>Terzi servisi:</strong> Uzaktaysanız veya terziye gelmek istemiyorsanız, ürününüzü adresinizden alır, dikim ve tamiratını yapar, tekrar adresinize teslim ederiz.
        Önce arayın veya WhatsApp’tan yazın, fotoğraf gönderin, fiyat ve bilgi alın. Alım ve teslim ücreti bölgeye ve mesafeye göre değişir.
      </p>
      <p style={{ display: 'flex', flexWrap: 'wrap', gap: '.6rem' }}>
        <a href={WA_DEF} target="_blank" rel="noopener noreferrer" style={btn}>Terzi çağır: servis ücretini sor</a>
        <a href={`tel:${PHONE_TEL}`} style={{ ...btn, background: '#1c1814' }}>Terziyi arayın: {PHONE}</a>
      </p>

      <h2 style={{ marginTop: '2rem' }}>Nasıl çalışır?</h2>
      <ol style={{ paddingLeft: '1.2rem' }}>
        {STEPS.map(([t, d]) => (<li key={t} style={{ margin: '.5rem 0' }}><strong>{t}.</strong> {d}</li>))}
      </ol>

      <h2 style={{ marginTop: '2rem' }}>Kimler için?</h2>
      <ul style={{ paddingLeft: '1.2rem' }}>
        <li>Terzimize uzak bölgelerde oturan yerli müşteriler</li>
        <li>Otelde veya tatil evinde kalan yerli ve yabancı misafirler</li>
        <li>Zamanı olmayan veya terziye gelmek istemeyen herkes</li>
      </ul>
      <p>
        Otelde kalıyorsanız <a href="/otele-gelen-terzi-antalya">otele gelen terzi</a> sayfamıza, başka şehir veya ülkedenseniz{' '}
        <a href="/online-terzi-servisi">online terzi servisi</a> sayfamıza bakın. Fiyatlar için <a href="/antalya-terzi-fiyatlari">terzi fiyatları</a> sayfası var.
      </p>

      <h2 style={{ marginTop: '2rem' }}>Sık sorulan sorular</h2>
      {FAQS.map(([q, a]) => (
        <details key={q} style={{ margin: '.5rem 0', border: '1px solid #d1d5db', borderRadius: 10, padding: '.6rem .9rem' }}>
          <summary style={{ fontWeight: 700, cursor: 'pointer' }}>{q}</summary>
          <p style={{ margin: '.5rem 0 0' }}>{a}</p>
        </details>
      ))}
    </main>
  );
}
