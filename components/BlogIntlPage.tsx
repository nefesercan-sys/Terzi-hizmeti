import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { withTwin } from '@/lib/twin';
import { fitDesc } from '@/lib/meta-fit';
import { lastMod } from '@/lib/lastmod';
import { BLOG_INTL, blogIntl, blogIntlFor, type BLang, type BlogIntl } from '@/lib/blog-intl';

const SITE = 'https://terzihizmeti.com.tr';
const PHONE = '+90 531 898 64 18';
const LOCALE: Record<BLang, string> = { en: 'en_US', de: 'de_DE', ru: 'ru_RU' };
const UI: Record<BLang, { home: string; homeHref: string; faq: string; related: string; others: string; langs: string; ctaTitle: string; ctaBtn: string; ctaTop: string; ctaTopLink: string; open: string }> = {
  en: { home: 'Home', homeHref: '/en/tailor-service-antalya', faq: 'Frequently asked questions', related: 'Related pages', others: 'Other articles', langs: 'Read in', ctaTitle: 'Send a photo, get the price and timing', ctaBtn: 'Write on WhatsApp', ctaTop: 'Send a photo, get a price.', ctaTopLink: 'Send the photo on WhatsApp →', open: 'open daily 08:00–23:00' },
  de: { home: 'Startseite', homeHref: '/de/schneiderservice-antalya', faq: 'Häufige Fragen', related: 'Weitere Seiten', others: 'Weitere Artikel', langs: 'Lesen auf', ctaTitle: 'Foto senden, Preis und Dauer erfahren', ctaBtn: 'Per WhatsApp schreiben', ctaTop: 'Foto senden, Preis erhalten.', ctaTopLink: 'Foto per WhatsApp senden →', open: 'täglich 08:00–23:00' },
  ru: { home: 'Главная', homeHref: '/ru/uslugi-portnogo-antalya', faq: 'Частые вопросы', related: 'Связанные страницы', others: 'Другие статьи', langs: 'Читать на', ctaTitle: 'Пришлите фото — узнайте цену и срок', ctaBtn: 'Написать в WhatsApp', ctaTop: 'Пришлите фото — получите цену.', ctaTopLink: 'Отправить фото в WhatsApp →', open: 'ежедневно 08:00–23:00' },
};
const urlOf = (b: BlogIntl) => `${SITE}/${b.lang}/blog/${b.slug}`;

export function blogIntlParams(lang: BLang) { return blogIntlFor(lang).map((b) => ({ slug: b.slug })); }

export function blogIntlMetadata(lang: BLang, slug: string): Metadata {
  const b = blogIntl(lang, slug);
  if (!b) return {};
  const url = urlOf(b);
  const og = `${SITE}${b.image}`;
  const sib = BLOG_INTL.filter((x) => x.trSlug === b.trSlug);
  const languages: Record<string, string> = { tr: `${SITE}/blog/${b.trSlug}`, 'x-default': `${SITE}/blog/${b.trSlug}` };
  sib.forEach((x) => { languages[x.lang] = urlOf(x); });
  return {
    metadataBase: new URL(SITE),
    title: { absolute: b.title.length > 62 ? b.title : `${b.title} | Terzi Can` },
    description: fitDesc(b.summary),
    alternates: withTwin({ canonical: url, languages }),
    robots: { index: true, follow: true },
    openGraph: { title: b.title, description: b.summary, url, siteName: 'Terzi Can', locale: LOCALE[lang], type: 'article', publishedTime: b.date, images: [{ url: og, alt: b.imageAlt }] },
    twitter: { card: 'summary_large_image', title: b.title, images: [og] },
  };
}

export function BlogIntlPage({ lang, slug }: { lang: BLang; slug: string }) {
  const b = blogIntl(lang, slug);
  if (!b) notFound();
  const u = UI[lang];
  const url = urlOf(b);
  const wa = 'https://wa.me/905318986418?text=' + encodeURIComponent(b.wa);
  const sib = BLOG_INTL.filter((x) => x.trSlug === b.trSlug && x.lang !== lang);
  const others = blogIntlFor(lang).filter((x) => x.slug !== b.slug).slice(0, 3);
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'BreadcrumbList', itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Terzi Can', item: SITE },
        { '@type': 'ListItem', position: 2, name: b.title, item: url },
      ] },
      { '@type': 'BlogPosting', '@id': `${url}#article`, mainEntityOfPage: url, headline: b.title, description: b.summary, image: `${SITE}${b.image}`,
        datePublished: b.date, dateModified: lastMod(url, b.date), inLanguage: lang,
        author: { '@type': 'Organization', name: 'Terzi Can', url: SITE },
        publisher: { '@type': 'Organization', name: 'Terzi Can', logo: { '@type': 'ImageObject', url: `${SITE}/apple-touch-icon.png` } } },
      { '@type': 'FAQPage', mainEntity: b.faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
    ],
  };
  const h2 = { fontSize: '1.3rem', fontWeight: 700, marginTop: '2rem', color: '#2C4A3E' } as const;
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div style={{ background: '#FAF7F2' }}><main style={{ maxWidth: 720, margin: '0 auto', padding: '3rem 1.5rem', fontFamily: 'system-ui, sans-serif', color: '#222', lineHeight: 1.7 }}>
        <nav aria-label="breadcrumb" style={{ fontSize: '.8rem', color: '#6b6b6b', marginBottom: '1rem' }}>
          <a href={u.homeHref} style={{ color: '#6b6b6b' }}>{u.home}</a>
        </nav>
        <p style={{ fontSize: '.78rem', color: '#6b6b6b', marginBottom: '.4rem' }}>{b.date} · Terzi Can</p>
        <h1 style={{ fontSize: 'clamp(1.7rem,4.5vw,2.5rem)', fontWeight: 800, margin: '0 0 1.5rem', color: '#2C4A3E' }}>{b.title}</h1>
        <figure style={{ margin: '0 0 1.5rem' }}>
          <img src={b.image} alt={b.imageAlt} width={1264} height={848} style={{ width: '100%', height: 'auto', borderRadius: 14, display: 'block' }} />
        </figure>
        <p>{b.intro}</p>
        <div style={{ background: '#f6f4ee', borderRadius: 12, padding: '1rem 1.2rem', margin: '1.2rem 0' }}>
          <strong style={{ color: '#2C4A3E' }}>{u.ctaTop}</strong>{' '}
          <a href={wa} style={{ color: '#2C4A3E', fontWeight: 700 }}>{u.ctaTopLink}</a>
          <span style={{ marginLeft: 8, fontSize: '.9rem', color: '#555' }}>☎ {PHONE}</span>
        </div>
        {b.sections.map((s) => (
          <section key={s.h}>
            <h2 style={h2}>{s.h}</h2>
            {s.p.map((t, i) => <p key={i}>{t}</p>)}
            {s.list && <ul style={{ paddingLeft: '1.2rem' }}>{s.list.map((l) => <li key={l}>{l}</li>)}</ul>}
          </section>
        ))}
        <h2 style={h2}>{u.faq}</h2>
        {b.faq.map((f) => (
          <div key={f.q}>
            <h3 style={{ fontSize: '1.05rem', fontWeight: 700, margin: '1.2rem 0 .3rem' }}>{f.q}</h3>
            <p style={{ margin: 0 }}>{f.a}</p>
          </div>
        ))}
        <div style={{ background: '#f6f4ee', borderRadius: 14, padding: '1.5rem', marginTop: '2.5rem' }}>
          <p style={{ margin: '0 0 .8rem', fontWeight: 700, color: '#2C4A3E' }}>{u.ctaTitle}</p>
          <a href={wa} style={{ display: 'inline-block', background: '#2C4A3E', color: '#fff', padding: '.7rem 1.2rem', borderRadius: 10, textDecoration: 'none', fontWeight: 600 }}>{u.ctaBtn}</a>
          <span style={{ marginLeft: 12, fontSize: '.9rem', color: '#555' }}>☎ {PHONE} · {u.open}</span>
        </div>
        <h2 style={h2}>{u.related}</h2>
        <ul style={{ paddingLeft: '1.2rem' }}>{b.links.map((l) => <li key={l.href}><a href={l.href} style={{ color: '#2C4A3E' }}>{l.text}</a></li>)}</ul>
        {others.length > 0 && (<><h2 style={h2}>{u.others}</h2><ul style={{ paddingLeft: '1.2rem' }}>{others.map((o) => <li key={o.slug}><a href={`/${lang}/blog/${o.slug}`} style={{ color: '#2C4A3E' }}>{o.title}</a></li>)}</ul></>)}
        <p style={{ marginTop: '2rem', fontSize: '.9rem' }}>{u.langs}: <a href={`/blog/${b.trSlug}`} style={{ color: '#2C4A3E' }}>Türkçe</a>{sib.map((x) => <span key={x.lang}> · <a href={`/${x.lang}/blog/${x.slug}`} style={{ color: '#2C4A3E' }}>{x.lang.toUpperCase()}</a></span>)}</p>
      </main></div>
    </>
  );
}
