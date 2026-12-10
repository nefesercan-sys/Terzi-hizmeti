// lib/fiyat-meta.ts — fiyat/SSS sayfaları için merkezi metadata + şema (4 dil)
import type { Metadata } from 'next';
import { lastMod } from '@/lib/lastmod';
import { withTwin } from '@/lib/twin';
import { hreflangFiyat } from '@/lib/hreflang';
import { FT, FIYAT_URLS, priceRowsFor, SITE, PHONE_TEL, type FLang } from '@/components/TerziFiyatlariSayfasi';
import { fitDesc, fitKeywords } from '@/lib/meta-fit';

const OG = `${SITE}/antalya-terzi-can-dikim-tamir-tadilat.jpg`;

export function buildFiyatMetadata(lang: FLang): Metadata {
  const T = FT[lang];
  const url = FIYAT_URLS[lang];
  return {
    metadataBase: new URL(SITE),
    title: { absolute: T.metaTitle },
    description: fitDesc(T.metaDesc),
    keywords: fitKeywords(T.keywords),
    authors: [{ name: 'Terzi Can', url: SITE }],
    robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 } },
    alternates: withTwin({
      canonical: url,
      languages: hreflangFiyat(),
    }),
    openGraph: {
      title: T.ogTitle, description: T.ogDesc, url, siteName: 'Terzi Can',
      locale: T.locale, type: 'website',
      images: [{ url: OG, width: 1024, height: 1024, alt: T.webName }],
    },
    twitter: { card: 'summary_large_image', title: T.ogTitle, description: T.ogDesc, images: [OG] },
    other: { 'geo.region': 'TR-07', 'geo.placename': 'Antalya' },
  };
}

export function buildFiyatJsonLd(lang: FLang) {
  const T = FT[lang];
  const url = FIYAT_URLS[lang];
  const today = '2026-10-04'; // sabit: içerik gerçekten değişince güncelle
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage', '@id': `${url}#webpage`, url, name: T.webName, inLanguage: T.htmlLang, dateModified: lastMod(url, today),
        breadcrumb: { '@id': `${url}#breadcrumb` },
        speakable: { '@type': 'SpeakableSpecification', cssSelector: ['#hero-desc', '#sss'] },
      },
      {
        '@type': 'BreadcrumbList', '@id': `${url}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Terzi Can', item: SITE },
          { '@type': 'ListItem', position: 2, name: T.webName, item: url },
        ],
      },
      {
        '@type': 'Service', '@id': `${url}#service`, serviceType: T.serviceType,
        provider: {
          '@type': 'LocalBusiness', '@id': `${SITE}#business`, name: 'TERZİ Can - Antalya Tailoring Service', telephone: PHONE_TEL, url: SITE,
          address: { '@type': 'PostalAddress', streetAddress: 'Hurma Mahallesi 37. Cadde No 88', addressLocality: 'Konyaaltı', addressRegion: 'Antalya', postalCode: '07130', addressCountry: 'TR' },
          openingHoursSpecification: [{
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
            opens: '08:00', closes: '23:00',
          }],
          availableLanguage: ['tr', 'en', 'ru', 'de', 'pl', 'uk', 'nl', 'fr', 'es', 'ar'],
        },
        areaServed: ['Konyaaltı', 'Muratpaşa', 'Kepez', 'Lara', 'Antalya'].map((n) => ({ '@type': 'Place', name: n })),
        hasOfferCatalog: {
          '@type': 'OfferCatalog', name: T.catalogName,
          itemListElement: priceRowsFor(lang).flatMap((g, i) => g.rows.map((p, j) => ({ p, i, j })).filter((x) => /[0-9]/.test(x.p)).map(({ p, i, j }) => ({
            // Fiyat her dilde TL'dir (TL önce yazılır; € yalnız yaklaşık karşılık). İlk sayı alınır: "₺200 (≈€4)" → 200 TRY.
            '@type': 'Offer', priceCurrency: 'TRY', price: (p.match(/\d[\d.,]*/)?.[0] ?? '').replace(/[.,]/g, ''),
            itemOffered: { '@type': 'Service', name: T.priceNames[i][j] },
          }))),
        },
      },
      {
        '@type': 'FAQPage', '@id': `${url}#faq`,
        mainEntity: T.faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
      },
    ],
  };
}
