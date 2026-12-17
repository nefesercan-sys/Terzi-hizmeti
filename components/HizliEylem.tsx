'use client';
// ============================================================
// components/HizliEylem.tsx
// İki bileşen:
//  - <HizliEylemBandi />  sayfa üstünde ince, sticky OLMAYAN WhatsApp bandı (+ JSON-LD eylem/speakable)
//  - <HizliAkis />        sayfa sonunda 3 adımlı "Fotoğraf → Fiyat → Teslim" akışı
// Dil ve sayfaya özel WhatsApp mesajı pathname'den otomatik belirlenir.
// Anavera (B2B) sayfalarında ve tanınmayan rotalarda hiçbir şey çizmez.
// Site Tailwind kullanmadığı için tüm stil inline'dır.
// ============================================================
import { usePathname } from 'next/navigation';
import { getLang } from '@/lib/icerik-haritasi';
import { isPromoPath } from '@/lib/promosyon-paths';
import { INTL6, STEPS, VALUE_PROPS, pageWaMessage, waUrl, type Lang } from '@/lib/value-props';
import OtelServisSatiri, { isHotelPath } from '@/components/OtelServisSatiri';
import { SERVIS } from '@/components/AdreseServis';
import { ASK } from '@/lib/meta-fit';

// Üst şerit düğme yazıları: "Fotoğraf gönder, fiyat al" · "Terziye sor" · "Alo terzi"
const FOTO: Record<string, string> = { tr: 'Fotoğraf Gönder, Fiyat Al', en: 'Send a Photo, Get a Price', de: 'Foto senden, Preis erhalten', ru: 'Пришлите фото, узнайте цену' };
const ALO: Record<string, string> = { tr: 'Alo Terzi', en: 'Call the tailor', de: 'Schneider anrufen', ru: 'Позвонить портному' };
const ASKMSG: Record<string, string> = { tr: 'Merhaba, terziye bir sorum var: ', en: 'Hello, I have a question for the tailor: ', de: 'Hallo, ich habe eine Frage an den Schneider: ', ru: 'Здравствуйте, у меня вопрос к портному: ' };

const SITE = 'https://terzihizmeti.com.tr';

function useCtx(): { lang: Lang; path: string } | null {
  const path = usePathname() || '/';
  if (path.includes('anavera-tekstil') || isPromoPath(path)) return null; // B2B / promosyon tekstil sayfası: bireysel terzi bandı yok
  if (path === '/') return { lang: 'tr', path };
  const lang = getLang(path);
  if (lang) return { lang, path };
  const seg = path.split('/')[1] as (typeof INTL6)[number];
  return (INTL6 as readonly string[]).includes(seg) ? { lang: seg, path } : null; // es/fr/pl/uk/nl/ar
}

export function HizliEylemBandi() {
  const ctx = useCtx();
  if (!ctx) return null;
  const { lang, path } = ctx;
  const primary = VALUE_PROPS[lang][0];
  const msg = pageWaMessage(path, lang) ?? primary.waTemplate;
  const href = waUrl(msg);
  const pageUrl = `${SITE}${path === '/' ? '' : path}`;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      // İşletme düğümüne yalnızca @id ile referans: tanımı sayfanın kendi şeması yapar, burada çelişki oluşmaz.
      {
        '@id': `${SITE}#business`,
        potentialAction: {
          '@type': 'CommunicateAction',
          name: primary.actionText,
          target: href,
        },
      },
      {
        '@type': 'WebPage',
        '@id': `${pageUrl}#quick-actions`,
        url: pageUrl,
        inLanguage: lang,
        speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.hero-slogan', '#hizli-eylem'] },
      },
    ],
  };

  return (
    <div id="hizli-eylem" lang={lang} dir={lang === 'ar' ? 'rtl' : undefined} style={{ background: '#2C4A3E', color: '#fff', padding: '.55rem 1rem', fontFamily: 'inherit' }}>
      {/* Sabit menü (.nav, position:fixed) olan sayfalarda şeridin üst satırı menünün altında kalıyordu: menü yüksekliği kadar boşluk bırakılır. */}
      <style dangerouslySetInnerHTML={{ __html: 'body:has(.nav) #hizli-eylem{padding-top:5.4rem!important}' }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div style={{ maxWidth: 1100, margin: '0 auto', display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'center', gap: '.6rem 1rem', textAlign: 'center' }}>
        <span className="hero-slogan" style={{ fontSize: '.92rem', fontWeight: 700 }}>
          {primary.slogan}
        </span>
        <a href={href} target="_blank" rel="noopener noreferrer"
          style={{ background: '#0F7B3C', color: '#fff', fontWeight: 800, fontSize: '.85rem', padding: '.4rem 1rem', borderRadius: 8, textDecoration: 'none', whiteSpace: 'nowrap' }}>
          {FOTO[lang] ?? primary.actionText}
        </a>
        <a href={waUrl(ASKMSG[lang] ?? ASKMSG.en)} target="_blank" rel="noopener noreferrer"
          style={{ background: '#C9A96E', color: '#1E3329', fontWeight: 800, fontSize: '.85rem', padding: '.4rem 1rem', borderRadius: 8, textDecoration: 'none', whiteSpace: 'nowrap' }}>
          ❓ {ASK[lang] ?? ASK.en}
        </a>
        <a href="tel:+905318986418" dir="ltr"
          style={{ background: '#1c1814', color: '#fff', fontWeight: 800, fontSize: '.85rem', padding: '.4rem 1rem', borderRadius: 8, textDecoration: 'none', whiteSpace: 'nowrap' }}>
          📞 {ALO[lang] ?? ALO.en}: +90 531 898 64 18
        </a>
      </div>
      <p style={{ maxWidth: 1100, margin: '.35rem auto 0', textAlign: 'center', fontSize: '.85rem', lineHeight: 1.4, fontWeight: 600 }}>
        🚚 {SERVIS[lang as keyof typeof SERVIS]?.h ?? SERVIS.en.h}
        {lang === 'tr' && (<>{' '}<a href="/terzi-cagir-adrese-gelen-terzi" style={{ color: '#fff', fontWeight: 800, textDecoration: 'underline' }}>Terzi çağır →</a></>)}
      </p>
      {!isHotelPath(path) && (
        <div style={{ maxWidth: 1100, margin: '0 auto', textAlign: 'center' }}>
          <OtelServisSatiri lang={lang} color="#fff" />
        </div>
      )}
    </div>
  );
}

export function HizliAkis() {
  const ctx = useCtx();
  if (!ctx) return null;
  const { lang, path } = ctx;
  const s = STEPS[lang];
  const href = waUrl(pageWaMessage(path, lang) ?? VALUE_PROPS[lang][0].waTemplate);
  const extra = VALUE_PROPS[lang].slice(1);

  return (
    <section aria-label={s.heading} lang={lang} dir={lang === 'ar' ? 'rtl' : undefined}
      style={{ maxWidth: 1040, margin: '0 auto', padding: '2.5rem 1.25rem 0', fontFamily: 'inherit' }}>
      <h2 style={{ fontSize: '1.15rem', fontWeight: 800, margin: '0 0 1rem' }}>{s.heading}</h2>
      <ol style={{ listStyle: 'none', margin: 0, padding: 0, display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: '.9rem' }}>
        {s.steps.map((st, i) => (
          <li key={st.title} style={{ border: '1px solid rgba(128,128,128,.3)', borderRadius: 12, padding: '1rem' }}>
            <div style={{ fontWeight: 800, color: '#2C4A3E', fontSize: '1.3rem' }}>{i + 1}</div>
            <div style={{ fontWeight: 700, margin: '.2rem 0 .3rem' }}>{st.title}</div>
            <div style={{ fontSize: '.88rem', lineHeight: 1.55, opacity: .85 }}>{st.desc}</div>
          </li>
        ))}
      </ol>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '.6rem', marginTop: '1rem' }}>
        <a href={href} target="_blank" rel="noopener noreferrer"
          style={{ background: '#0F7B3C', color: '#fff', fontWeight: 800, padding: '.6rem 1.2rem', borderRadius: 8, textDecoration: 'none' }}>
          {s.cta}
        </a>
        {extra.map((e) => (
          <a key={e.id} href={waUrl(e.waTemplate)} target="_blank" rel="noopener noreferrer"
            style={{ border: '1px solid rgba(128,128,128,.4)', color: 'inherit', fontWeight: 600, padding: '.6rem 1rem', borderRadius: 8, textDecoration: 'none', fontSize: '.9rem' }}>
            {e.actionText}
          </a>
        ))}
      </div>
    </section>
  );
}
