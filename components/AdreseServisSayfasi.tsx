// "Adrese gelen terzi / Terzi çağır" sayfasının EN/DE/RU sürümü (TR: app/(tr)/terzi-cagir-adrese-gelen-terzi).
// Rakam, süre, mesafe vaadi yok; alım-teslim ücreti bölgeye ve mesafeye göre değişir.
import type { Metadata } from 'next';
import { withTwin } from '@/lib/twin';
import { businessNode } from '@/lib/business';

export const SITE = 'https://terzihizmeti.com.tr';
export type IL = 'en' | 'de' | 'ru';
export const PATHS: Record<IL | 'tr', string> = {
  tr: '/terzi-cagir-adrese-gelen-terzi',
  en: '/en/tailor-pickup-delivery-antalya',
  de: '/de/schneider-abholservice-antalya',
  ru: '/ru/portnoy-na-dom-antalya',
};
const WA_NUM = '905318986418';

type D = { title: string; desc: string; h1: string; intro: string; cta: string; msg: string; call: string; how: string; steps: [string, string][]; forWho: string; who: string[]; seeAlso: string; links: [string, string][]; faqH: string; faq: [string, string][]; home: string; locale: string; og: string };
const DATA: Record<IL, D> = {
  en: {
    title: 'Tailor Pick-up & Delivery Antalya · Send a Photo, Get a Price',
    desc: 'Tailor service: we collect your garment from your address, sew or repair it and deliver it back. Send a photo on WhatsApp for a price and the service fee.',
    h1: 'Call the Tailor: Pick-up & Delivery Tailor Service in Antalya',
    intro: 'If you are far away or do not want to visit the tailor, we collect your garment from your address, do the sewing or repair, and deliver it back to you. First call or message us on WhatsApp, send a photo, and get a price and details. The pick-up and delivery fee depends on your area and the distance.',
    cta: 'Call the tailor: ask the service fee', msg: 'Hello, I would like information and the service fee for pick-up and delivery (tailor service) from my address. My area: ', call: 'Call', how: 'How it works',
    steps: [['Call the tailor', 'Write your area on WhatsApp and send a photo of the garment.'], ['Price and service fee', 'We tell you the price of the job and the pick-up and delivery fee for your area.'], ['We collect it', 'We collect the garment from your address by service car or courier.'], ['Sewing and repair, delivery', 'We do the work in our workshop and deliver it back to your address.']],
    forWho: 'Who is it for?', who: ['Customers living far from our workshop', 'Guests staying at a hotel or holiday home', 'Anyone who has no time or does not want to visit the tailor'],
    seeAlso: 'See also:', links: [['/en/hotel-tailor-antalya', 'Hotel tailor Antalya'], ['/en/tailor-prices-antalya', 'Tailor prices']],
    faqH: 'Frequently asked questions',
    faq: [['What is the tailor pick-up and delivery service?', 'We collect your garment from your address, sew or repair it, and deliver it back. Start by writing to us on WhatsApp.'], ['How do I call the tailor?', 'Write your area and the job on WhatsApp and send a photo. We tell you the price and the delivery arrangement.'], ['How much is pick-up and delivery?', 'The pick-up and delivery fee depends on your area and the distance. Write your area on WhatsApp and we tell you the service fee.'], ['How are pick-up and delivery done?', 'By service car or courier, depending on your area. We collect the item from your address and deliver it back after the work.'], ['Do you also come to hotels?', 'Yes. Pick-up and delivery is available to hotels and homes. See our hotel tailor page for hotel districts.'], ['Which jobs do you do?', 'Hemming, taking in, zipper replacement, coat and jacket repair, evening and wedding dress alterations, repair of tears, holes and burns, curtain shortening and made-to-measure sewing.']],
    home: 'Home', locale: 'en_US', og: 'Tailor pick-up and delivery in Antalya',
  },
  de: {
    title: 'Schneider-Abholservice Antalya · Foto senden, Preis erhalten',
    desc: 'Schneider-Service: Wir holen Ihr Kleidungsstück ab, nähen oder reparieren es und liefern es zurück. Foto per WhatsApp senden, Preis und Servicegebühr erfragen.',
    h1: 'Schneider rufen: Abhol- und Lieferservice in Antalya',
    intro: 'Wenn Sie weit entfernt sind oder nicht zum Schneider kommen möchten, holen wir Ihr Kleidungsstück an Ihrer Adresse ab, nähen oder reparieren es und liefern es zurück. Rufen Sie zuerst an oder schreiben Sie per WhatsApp, senden Sie ein Foto und erhalten Sie Preis und Infos. Die Gebühr für Abholung und Lieferung hängt von Region und Entfernung ab.',
    cta: 'Schneider rufen: Servicegebühr erfragen', msg: 'Hallo, ich möchte Informationen und die Servicegebühr für Abholung und Lieferung (Schneider-Service) an meiner Adresse. Meine Region: ', call: 'Anrufen', how: 'So funktioniert es',
    steps: [['Schneider rufen', 'Schreiben Sie Ihre Region per WhatsApp und senden Sie ein Foto des Kleidungsstücks.'], ['Preis und Servicegebühr', 'Wir nennen den Preis der Arbeit und die Abhol- und Liefergebühr für Ihre Region.'], ['Wir holen ab', 'Wir holen das Kleidungsstück mit Servicefahrzeug oder Kurier an Ihrer Adresse ab.'], ['Nähen, Reparatur, Lieferung', 'Wir erledigen die Arbeit in unserer Werkstatt und liefern sie an Ihre Adresse zurück.']],
    forWho: 'Für wen?', who: ['Kunden, die weit von unserer Werkstatt entfernt wohnen', 'Gäste in Hotel oder Ferienwohnung', 'Alle, die keine Zeit haben oder nicht zum Schneider kommen möchten'],
    seeAlso: 'Siehe auch:', links: [['/de/schneider-service-hotel-antalya', 'Schneider im Hotel Antalya'], ['/de/schneider-preise-antalya', 'Schneider Preise']],
    faqH: 'Häufige Fragen',
    faq: [['Was ist der Schneider-Abhol- und Lieferservice?', 'Wir holen Ihr Kleidungsstück an Ihrer Adresse ab, nähen oder reparieren es und liefern es zurück. Schreiben Sie uns einfach per WhatsApp.'], ['Wie rufe ich den Schneider?', 'Schreiben Sie Region und Arbeit per WhatsApp und senden Sie ein Foto. Wir nennen Preis und Ablauf.'], ['Was kostet Abholung und Lieferung?', 'Die Gebühr hängt von Region und Entfernung ab. Schreiben Sie Ihre Region per WhatsApp, dann nennen wir die Servicegebühr.'], ['Wie erfolgen Abholung und Lieferung?', 'Je nach Region mit Servicefahrzeug oder Kurier. Wir holen das Stück ab und liefern es nach der Arbeit zurück.'], ['Kommen Sie auch ins Hotel?', 'Ja. Abholung und Lieferung gibt es für Hotels und Wohnadressen. Hotelregionen finden Sie auf unserer Hotel-Schneider-Seite.'], ['Welche Arbeiten werden gemacht?', 'Kürzen, Enger machen, Reißverschluss wechseln, Mantel- und Jackenreparatur, Abend- und Brautkleid-Änderungen, Risse, Löcher und Brandlöcher, Vorhänge kürzen und Maßanfertigung.']],
    home: 'Startseite', locale: 'de_DE', og: 'Schneider-Abholservice in Antalya',
  },
  ru: {
    title: 'Портной на дом Анталья · Пришлите фото, узнайте цену',
    desc: 'Сервис портного: заберём вещь по вашему адресу, сошьём или отремонтируем и доставим обратно. Пришлите фото в WhatsApp — узнайте цену и стоимость выезда.',
    h1: 'Вызвать портного: забор и доставка по адресу в Анталье',
    intro: 'Если вы далеко или не хотите ехать в ателье, мы заберём вещь по вашему адресу, выполним пошив или ремонт и доставим обратно. Сначала позвоните или напишите в WhatsApp, пришлите фото, узнайте цену и подробности. Стоимость забора и доставки зависит от района и расстояния.',
    cta: 'Вызвать портного: узнать стоимость выезда', msg: 'Здравствуйте, хочу узнать условия и стоимость забора и доставки вещей по моему адресу (сервис портного). Мой район: ', call: 'Позвонить', how: 'Как это работает',
    steps: [['Вызовите портного', 'Напишите район в WhatsApp и пришлите фото вещи.'], ['Цена и стоимость выезда', 'Назовём цену работы и стоимость забора и доставки для вашего района.'], ['Заберём вещь', 'Заберём вещь по вашему адресу на служебной машине или курьером.'], ['Пошив, ремонт, доставка', 'Выполним работу в мастерской и доставим обратно по вашему адресу.']],
    forWho: 'Для кого?', who: ['Клиенты, живущие далеко от нашей мастерской', 'Гости отелей и домов для отдыха', 'Все, у кого нет времени или кто не хочет ехать к портному'],
    seeAlso: 'Смотрите также:', links: [['/ru/vyezdnoy-portnoy-antalya', 'Портной в отель Анталья'], ['/ru/ceny-portnoy-antalya', 'Цены портного']],
    faqH: 'Частые вопросы',
    faq: [['Что такое сервис портного с забором и доставкой?', 'Мы забираем вещь по вашему адресу, шьём или ремонтируем и доставляем обратно. Начните с сообщения в WhatsApp.'], ['Как вызвать портного?', 'Напишите район и вид работы в WhatsApp и пришлите фото. Назовём цену и порядок доставки.'], ['Сколько стоит забор и доставка?', 'Стоимость зависит от района и расстояния. Напишите район в WhatsApp — назовём стоимость выезда.'], ['Как проходит забор и доставка?', 'Служебной машиной или курьером, в зависимости от района. Заберём вещь по адресу и вернём после работы.'], ['Вы приезжаете в отели?', 'Да. Забор и доставка возможны в отели и по домашним адресам. Районы отелей — на странице «Портной в отель».'], ['Какие работы выполняются?', 'Подшив, ушивание, замена молнии, ремонт курток и пальто, подгонка вечерних и свадебных платьев, ремонт разрывов, дыр и прожогов, подшив штор и пошив по меркам.']],
    home: 'Главная', locale: 'ru_RU', og: 'Портной с забором и доставкой в Анталье',
  },
};

export function adresMeta(l: IL): Metadata {
  const d = DATA[l];
  return {
    metadataBase: new URL(SITE),
    title: { absolute: d.title },
    description: d.desc,
    robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 } },
    alternates: withTwin({
      canonical: `${SITE}${PATHS[l]}`,
      languages: { tr: `${SITE}${PATHS.tr}`, en: `${SITE}${PATHS.en}`, de: `${SITE}${PATHS.de}`, ru: `${SITE}${PATHS.ru}`, 'x-default': `${SITE}${PATHS.tr}` },
    }),
    openGraph: { title: d.og, description: d.desc, url: `${SITE}${PATHS[l]}`, siteName: 'Terzi Hizmeti', locale: d.locale, type: 'website' },
  };
}

const wrap = { maxWidth: 860, margin: '0 auto', padding: '1.25rem 1rem', lineHeight: 1.6 } as const;
const btn = { display: 'inline-block', padding: '.8rem 1.5rem', borderRadius: 999, background: '#15803d', color: '#fff', fontWeight: 700, textDecoration: 'none' } as const;

export default function AdreseServisSayfasi({ lang }: { lang: IL }) {
  const d = DATA[lang];
  const url = `${SITE}${PATHS[lang]}`;
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      businessNode(),
      { '@type': 'WebPage', '@id': `${url}#webpage`, url, name: d.h1, inLanguage: lang, isPartOf: { '@id': `${SITE}#website` } },
      { '@type': 'FAQPage', '@id': `${url}#faq`, mainEntity: d.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
    ],
  };
  return (
    <main id="main-content" lang={lang} style={wrap}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <nav aria-label="Top" style={{ marginBottom: '1rem' }}><a href="/">← {d.home}</a></nav>
      <h1 style={{ fontSize: '1.8rem', lineHeight: 1.2, margin: '0 0 .6rem' }}>{d.h1}</h1>
      <p style={{ fontSize: '1.05rem' }}>{d.intro}</p>
      <p style={{ display: 'flex', flexWrap: 'wrap', gap: '.6rem' }}>
        <a href={`https://wa.me/${WA_NUM}?text=${encodeURIComponent(d.msg)}`} target="_blank" rel="noopener noreferrer" style={btn}>{d.cta}</a>
        <a href="tel:+905318986418" dir="ltr" style={{ ...btn, background: '#1c1814' }}>{d.call}: +90 531 898 64 18</a>
      </p>
      <h2 style={{ marginTop: '2rem' }}>{d.how}</h2>
      <ol style={{ paddingLeft: '1.2rem' }}>{d.steps.map(([t, s]) => (<li key={t} style={{ margin: '.5rem 0' }}><strong>{t}.</strong> {s}</li>))}</ol>
      <h2 style={{ marginTop: '2rem' }}>{d.forWho}</h2>
      <ul style={{ paddingLeft: '1.2rem' }}>{d.who.map((w) => (<li key={w}>{w}</li>))}</ul>
      <p>{d.seeAlso} {d.links.map(([h, t], i) => (<span key={h}>{i ? ' · ' : ''}<a href={h}>{t}</a></span>))}</p>
      <h2 style={{ marginTop: '2rem' }}>{d.faqH}</h2>
      {d.faq.map(([q, a]) => (
        <details key={q} style={{ margin: '.5rem 0', border: '1px solid #d1d5db', borderRadius: 10, padding: '.6rem .9rem' }}>
          <summary style={{ fontWeight: 700, cursor: 'pointer' }}>{q}</summary>
          <p style={{ margin: '.5rem 0 0' }}>{a}</p>
        </details>
      ))}
    </main>
  );
}
