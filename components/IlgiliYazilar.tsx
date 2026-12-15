'use client';
// Hizmet sayfalarının altında ilgili blog yazılarına link (sayfa yolu → yazılar). Fermuar sayfaları bilerek yok (sahip kararı).
import { usePathname } from 'next/navigation';

const HEAD: Record<string, string> = {"tr": "İlgili yazılar", "en": "Related articles", "de": "Verwandte Artikel", "ru": "Связанные статьи"};
const MAP: Record<string, Record<string, [string, string][]>> = {
 "tr": {
  "/mont-tamiri-tadilati-antalya": [
   [
    "/blog/kaban-palto-mont-tadilati-kis-rehberi",
    "Kaban, Palto ve Mont Tadilatı: Kışa Hazırlık Rehberi"
   ],
   [
    "/blog/yirtik-sokuk-yanik-delik-tamiri",
    "Yırtık, Sökük, Yanık ve Delik Tamiri"
   ],
   [
    "/blog/ceket-kol-boy-kisaltma-daraltma",
    "Ceket Kolu, Boyu ve Daraltma: Nasıl Yapılır, Ne Kadar?"
   ]
  ],
  "/kaban-palto-tadilati-antalya": [
   [
    "/blog/kaban-palto-mont-tadilati-kis-rehberi",
    "Kaban, Palto ve Mont Tadilatı: Kışa Hazırlık Rehberi"
   ],
   [
    "/blog/yirtik-sokuk-yanik-delik-tamiri",
    "Yırtık, Sökük, Yanık ve Delik Tamiri"
   ]
  ],
  "/kot-ceket-mont-tadilati-antalya": [
   [
    "/blog/ceket-kol-boy-kisaltma-daraltma",
    "Ceket Kolu, Boyu ve Daraltma: Nasıl Yapılır, Ne Kadar?"
   ],
   [
    "/blog/yirtik-sokuk-yanik-delik-tamiri",
    "Yırtık, Sökük, Yanık ve Delik Tamiri"
   ],
   [
    "/blog/kaban-palto-mont-tadilati-kis-rehberi",
    "Kaban, Palto ve Mont Tadilatı: Kışa Hazırlık Rehberi"
   ]
  ],
  "/deri-ceket-tadilati-antalya": [
   [
    "/blog/ceket-kol-boy-kisaltma-daraltma",
    "Ceket Kolu, Boyu ve Daraltma: Nasıl Yapılır, Ne Kadar?"
   ],
   [
    "/blog/yirtik-sokuk-yanik-delik-tamiri",
    "Yırtık, Sökük, Yanık ve Delik Tamiri"
   ]
  ],
  "/terzi-hizmetleri/ceket-tamiri-tadilati": [
   [
    "/blog/ceket-kol-boy-kisaltma-daraltma",
    "Ceket Kolu, Boyu ve Daraltma: Nasıl Yapılır, Ne Kadar?"
   ],
   [
    "/blog/yirtik-sokuk-yanik-delik-tamiri",
    "Yırtık, Sökük, Yanık ve Delik Tamiri"
   ]
  ],
  "/terzi-hizmetleri/mont-palto-tadilati": [
   [
    "/blog/kaban-palto-mont-tadilati-kis-rehberi",
    "Kaban, Palto ve Mont Tadilatı: Kışa Hazırlık Rehberi"
   ],
   [
    "/blog/yirtik-sokuk-yanik-delik-tamiri",
    "Yırtık, Sökük, Yanık ve Delik Tamiri"
   ]
  ],
  "/abiye-tadilati-antalya": [
   [
    "/blog/abiye-daraltma-kisaltma-aski-ayari",
    "Abiye Daraltma, Kısaltma ve Askı Ayarı"
   ],
   [
    "/blog/yilbasi-abiye-tadilati-ne-zaman-getirilmeli",
    "Yılbaşı Abiye Tadilatı: Ne Zaman Getirilmeli?"
   ]
  ],
  "/terzi-hizmetleri/abiye-tadilati-gece-kiyafetleri": [
   [
    "/blog/abiye-daraltma-kisaltma-aski-ayari",
    "Abiye Daraltma, Kısaltma ve Askı Ayarı"
   ],
   [
    "/blog/yilbasi-abiye-tadilati-ne-zaman-getirilmeli",
    "Yılbaşı Abiye Tadilatı: Ne Zaman Getirilmeli?"
   ]
  ],
  "/terzi-hizmetleri/pantolon-paca-kisaltma": [
   [
    "/blog/pantolon-paca-kisaltma-nasil-yapilir",
    "Pantolon Paçası Nasıl Kısaltılır? Ölçü, Yöntem ve Fiyat"
   ],
   [
    "/blog/bel-daraltma-ne-kadar-mumkun",
    "Bel Daraltma Ne Kadar Mümkün?"
   ]
  ],
  "/konyaalti-paca-kisaltma": [
   [
    "/blog/pantolon-paca-kisaltma-nasil-yapilir",
    "Pantolon Paçası Nasıl Kısaltılır? Ölçü, Yöntem ve Fiyat"
   ],
   [
    "/blog/bel-daraltma-ne-kadar-mumkun",
    "Bel Daraltma Ne Kadar Mümkün?"
   ]
  ],
  "/kot-pantolon-paca-kisaltma-antalya": [
   [
    "/blog/pantolon-paca-kisaltma-nasil-yapilir",
    "Pantolon Paçası Nasıl Kısaltılır? Ölçü, Yöntem ve Fiyat"
   ],
   [
    "/blog/bel-daraltma-ne-kadar-mumkun",
    "Bel Daraltma Ne Kadar Mümkün?"
   ]
  ],
  "/terzi-hizmetleri/pantolon-tadilati": [
   [
    "/blog/bel-daraltma-ne-kadar-mumkun",
    "Bel Daraltma Ne Kadar Mümkün?"
   ],
   [
    "/blog/pantolon-paca-kisaltma-nasil-yapilir",
    "Pantolon Paçası Nasıl Kısaltılır? Ölçü, Yöntem ve Fiyat"
   ],
   [
    "/blog/yirtik-sokuk-yanik-delik-tamiri",
    "Yırtık, Sökük, Yanık ve Delik Tamiri"
   ]
  ],
  "/terzi-hizmetleri/bel-daraltma": [
   [
    "/blog/bel-daraltma-ne-kadar-mumkun",
    "Bel Daraltma Ne Kadar Mümkün?"
   ],
   [
    "/blog/pantolon-paca-kisaltma-nasil-yapilir",
    "Pantolon Paçası Nasıl Kısaltılır? Ölçü, Yöntem ve Fiyat"
   ]
  ],
  "/kot-pantolon-daraltma-antalya": [
   [
    "/blog/bel-daraltma-ne-kadar-mumkun",
    "Bel Daraltma Ne Kadar Mümkün?"
   ],
   [
    "/blog/pantolon-paca-kisaltma-nasil-yapilir",
    "Pantolon Paçası Nasıl Kısaltılır? Ölçü, Yöntem ve Fiyat"
   ]
  ],
  "/terzi-hizmetleri/gomlek-daraltma-kisaltma": [
   [
    "/blog/gomlek-etek-kisaltma-daraltma",
    "Gömlek ve Etek Kısaltma, Daraltma: Neler Yapılır, Fiyatı Nedir?"
   ],
   [
    "/blog/yirtik-sokuk-yanik-delik-tamiri",
    "Yırtık, Sökük, Yanık ve Delik Tamiri"
   ]
  ],
  "/terzi-hizmetleri/etek-kisaltma-daraltma": [
   [
    "/blog/gomlek-etek-kisaltma-daraltma",
    "Gömlek ve Etek Kısaltma, Daraltma: Neler Yapılır, Fiyatı Nedir?"
   ],
   [
    "/blog/yirtik-sokuk-yanik-delik-tamiri",
    "Yırtık, Sökük, Yanık ve Delik Tamiri"
   ]
  ],
  "/terzi-hizmetleri/elbise-tamiri-tadilati": [
   [
    "/blog/yirtik-sokuk-yanik-delik-tamiri",
    "Yırtık, Sökük, Yanık ve Delik Tamiri"
   ],
   [
    "/blog/abiye-daraltma-kisaltma-aski-ayari",
    "Abiye Daraltma, Kısaltma ve Askı Ayarı"
   ]
  ]
 },
 "en": {
  "/en/tailor-services/jacket-repair-alteration": [
   [
    "/en/blog/jacket-sleeve-hem-taking-in",
    "Jacket Sleeves, Length and Taking-In in Antalya: How It Works and What It Costs (2026)"
   ]
  ],
  "/en/tailor-services/coat-jacket-alteration": [
   [
    "/en/blog/repair-tears-burns-holes-clothes",
    "Repairing Tears, Open Seams, Burns and Holes in Clothes in Antalya"
   ]
  ],
  "/en/tailor-services/evening-dress-alteration-formal-wear": [
   [
    "/en/blog/evening-dress-taking-in-shortening-straps",
    "Evening Dress Taking-In, Shortening and Strap Adjustment in Antalya: Process and Price (2026)"
   ]
  ],
  "/en/tailor-services/shirt-alteration": [
   [
    "/en/blog/shirt-skirt-shortening-taking-in",
    "Shortening and Taking In Shirts and Skirts in Antalya: What We Do and What It Costs"
   ]
  ],
  "/en/tailor-services/skirt-hemming-alteration": [
   [
    "/en/blog/shirt-skirt-shortening-taking-in",
    "Shortening and Taking In Shirts and Skirts in Antalya: What We Do and What It Costs"
   ]
  ]
 },
 "de": {
  "/de/schneider-leistungen/jacke-reparieren-aendern": [
   [
    "/de/blog/jacke-aermel-saum-enger-machen",
    "Jacke in Antalya ändern: Ärmel kürzen, Saum kürzen, enger machen – Ablauf und Preis (2026)"
   ]
  ],
  "/de/schneider-leistungen/mantel-jacke-aendern": [
   [
    "/de/blog/risse-braende-loecher-kleidung-reparieren",
    "Risse, offene Nähte, Brandlöcher und Löcher in Kleidung reparieren lassen – Antalya"
   ]
  ],
  "/de/schneider-leistungen/abendkleid-festmode-aendern": [
   [
    "/de/blog/abendkleid-enger-kuerzen-traeger",
    "Abendkleid enger machen, kürzen und Träger anpassen in Antalya: Ablauf und Preis (2026)"
   ]
  ],
  "/de/schneider-leistungen/hemd-aendern": [
   [
    "/de/blog/hemd-rock-kuerzen-enger-machen",
    "Hemd und Rock in Antalya kürzen und enger machen: Leistungen und Preis"
   ]
  ],
  "/de/schneider-leistungen/rock-kuerzen-aendern": [
   [
    "/de/blog/hemd-rock-kuerzen-enger-machen",
    "Hemd und Rock in Antalya kürzen und enger machen: Leistungen und Preis"
   ]
  ]
 },
 "ru": {
  "/ru/uslugi-portnogo/remont-i-podgonka-kurtki": [
   [
    "/ru/blog/ukorochenie-rukavov-pidzhaka-kurtki",
    "Пиджак и куртка в Анталье: укорочение рукавов, длины и ушивание — как это делается и сколько стоит (2026)"
   ]
  ],
  "/ru/uslugi-portnogo/podgonka-kurtki-palto": [
   [
    "/ru/blog/remont-razryvov-prozhogov-dyr-odezhdy",
    "Ремонт разрывов, распоротых швов, прожогов и дыр на одежде в Анталье"
   ]
  ],
  "/ru/uslugi-portnogo/podgonka-vechernih-platev-narjadov": [
   [
    "/ru/blog/vechernee-plate-ushivanie-ukorochenie-bretelei",
    "Вечернее платье в Анталье: ушивание, укорочение и регулировка бретелей — процесс и цена (2026)"
   ]
  ],
  "/ru/uslugi-portnogo/podgonka-rubashki": [
   [
    "/ru/blog/ukorochenie-ushivanie-rubashki-yubki",
    "Укорочение и ушивание рубашек и юбок в Анталье: что делаем и сколько стоит"
   ]
  ],
  "/ru/uslugi-portnogo/podgonka-yubki": [
   [
    "/ru/blog/ukorochenie-ushivanie-rubashki-yubki",
    "Укорочение и ушивание рубашек и юбок в Анталье: что делаем и сколько стоит"
   ]
  ]
 }
};

export default function IlgiliYazilar() {
  const path = (usePathname() || '/').replace(/\/$/, '') || '/';
  const lang = path.startsWith('/en/') ? 'en' : path.startsWith('/de/') ? 'de' : path.startsWith('/ru/') ? 'ru' : 'tr';
  const list = MAP[lang]?.[path];
  if (!list) return null;
  return (
    <aside aria-label={HEAD[lang]} style={{ maxWidth: 900, margin: '2rem auto', padding: '0 1.2rem' }}>
      <h2 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '.5rem' }}>{HEAD[lang]}</h2>
      <ul style={{ paddingLeft: '1.2rem', lineHeight: 1.8 }}>
        {list.map(([href, t]) => (<li key={href}><a href={href}>{t}</a></li>))}
      </ul>
    </aside>
  );
}
