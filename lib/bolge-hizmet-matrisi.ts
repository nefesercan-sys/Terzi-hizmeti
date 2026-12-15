// ============================================================
// lib/bolge-hizmet-matrisi.ts — Türkçe bölge sayfaları için "hangi işleri yapıyoruz" bölümü + ek sorgu-kalıplı SSS
// Amaç: her bölge sayfası, işletmenin verdiği TÜM işleri (kısaltma, daraltma, tamir, tadilat, fermuar, düğme, astar,
// askı boyu, sökük/yırtık, özel dikim ...) kendi bölge adıyla barındırsın; ama sayfalar birbirinin kopyası olmasın:
// grup sırası, başlık, giriş cümlesi ve işlem sırası slug karmasına göre değişir (deterministik, her derlemede aynı).
// Yalnızca sahibin doğruladığı işler/fiyatlar: paça/bel/kol/boy kısaltma-daraltma ₺200'den, fermuar ₺300'den, deri ₺400'den;
// diğerlerinde fiyat "fotoğrafa göre". Kazak ve hırkada astar değişimi yapılmaz; gelinlik DİKİMİ yapılmaz (tadilat yapılır).
// ============================================================
import { hashStr } from '@/lib/seo-angles';

type Pick = <T>(arr: T[], salt: string) => T;

export interface MatrisGroup { id: string; heading: string; text: string }
export interface Matris { title: string; lead: string; groups: MatrisGroup[]; price: string }

const GROUPS: { id: string; label: string; ops: string[]; heads: ((n: string, l: string) => string)[]; intros: ((loc: string, n: string, ops: string) => string)[] }[] = [
  { id: 'pantolon', label: 'pantolon ve kot',
    ops: ['paça kısaltma', 'bel daraltma', 'bacak daraltma', 'bel genişletme', 'kot paçasını orijinal paça görünümüyle kısaltma', 'pantolon fermuarı değişimi ve tamiri', 'düğme değişimi', 'sökük ve yırtık onarımı'],
    heads: [(n) => `${n} pantolon ve kot tadilatı`, (n) => `${n} paça kısaltma ve bel daraltma`, (n, l) => `${l} pantolon, kot paçası, fermuar`],
    intros: [(l, n, o) => `${l} pantolon ve kot için şu işleri yapıyoruz: ${o}.`, (l, n, o) => `${n} çevresinde pantolonunuz uzun, bol ya da bozuksa: ${o}.`, (l, n, o) => `Pantolon ve kotta ${o}; ${n} için eve ve otele alım-teslim yapılır.`] },
  { id: 'etek-elbise', label: 'etek, elbise ve abiye',
    ops: ['etek boyu kısaltma', 'etek bel daraltma', 'elbise boyu kısaltma', 'elbise beden daraltma', 'askı boyu ayarlama', 'elbise fermuarı değişimi', 'astar değişimi', 'abiye ve gelinlik tadilatı', 'özel elbise dikimi'],
    heads: [(n) => `${n} etek ve elbise tadilatı`, (n) => `${n} elbise tamiri, abiye ve askı boyu ayarı`, (n, l) => `${l} elbise kısaltma, daraltma, dikim`],
    intros: [(l, n, o) => `${l} etek, elbise ve abiye için: ${o}.`, (l, n, o) => `${n} civarında elbise ve etek işleriniz için ${o} yapılır; gelinlikte yalnızca tadilat yapılır.`, (l, n, o) => `Elbise ve eteğinizde ${o}. Fotoğrafı gönderin, ${n} için fiyatı söyleyelim.`] },
  { id: 'ust-giyim', label: 'ceket, mont, kaban ve palto',
    ops: ['ceket ve mont kol kısaltma', 'boy kısaltma', 'beden daraltma', 'kaban ve palto tadilatı', 'mont ve ceket fermuarı değişimi', 'astar değişimi', 'düğme değişimi', 'yırtık ve sökük onarımı', 'deri ceket tadilatı'],
    heads: [(n) => `${n} ceket, mont, kaban tadilatı`, (n) => `${n} ceket ve mont kol, boy kısaltma`, (n, l) => `${l} mont fermuarı, astar, düğme`],
    intros: [(l, n, o) => `${l} ceket, mont, kaban ve palto için: ${o}.`, (l, n, o) => `Üst giyimde ${o}; ${n} için aynı gün teslim, acil işler 1–2 saatte.`, (l, n, o) => `${n} çevresinde ceket ve montunuza ${o} yapıyoruz.`] },
  { id: 'gomlek-bluz', label: 'gömlek, bluz ve tişört',
    ops: ['gömlek daraltma ve kısaltma', 'bluz daraltma', 'tişört kısaltma ve daraltma', 'kol kısaltma', 'düğme değişimi', 'sökük dikme', 'gömlek ve bluz dikimi'],
    heads: [(n) => `${n} gömlek ve bluz daraltma`, (n) => `${n} tişört, bluz, gömlek tadilatı`, (n, l) => `${l} bluz ve gömlek tamiri`],
    intros: [(l, n, o) => `${l} gömlek, bluz ve tişört için: ${o}.`, (l, n, o) => `${n} için gömlek ve bluz işleri: ${o}.`, (l, n, o) => `Gömlek, bluz ve tişörtte ${o}; fiyat fotoğrafa göre netleşir.`] },
  { id: 'yelek-tulum', label: 'yelek, tulum, eşofman ve şort',
    ops: ['yelek tamir ve tadilatı', 'tulum kısaltma ve daraltma', 'eşofman paça ve bel ayarı', 'şort boy kısaltma', 'yelek, tulum ve eşofman dikimi', 'fermuar değişimi', 'sökük ve yırtık onarımı'],
    heads: [(n) => `${n} yelek, tulum, eşofman tadilatı`, (n) => `${n} şort kısaltma, tulum daraltma`, (n, l) => `${l} yelek ve eşofman tamiri, dikimi`],
    intros: [(l, n, o) => `${l} yelek, tulum, eşofman ve şort için: ${o}.`, (l, n, o) => `${n} çevresinde ${o} yapıyoruz.`, (l, n, o) => `Yelek, tulum, eşofman ve şortta ${o}; ${n} için fotoğrafla fiyat alın.`] },
  { id: 'fermuar-dugme', label: 'fermuar, düğme ve astar',
    ops: ['pantolon fermuarı değişimi', 'mont ve ceket fermuarı değişimi', 'kaban ve palto fermuarı değişimi', 'çanta fermuarı değişimi', 'sıkışan fermuar tamiri', 'düğme değişimi', 'astar değişimi (kazak ve hırka hariç)', 'sökük ve yırtık onarımı'],
    heads: [(n) => `${n} fermuar değişimi ve tamiri`, (n) => `${n} fermuar, düğme, astar değişimi`, (n, l) => `${l} fermuarı bozulan kıyafet`],
    intros: [(l, n, o) => `${l} fermuar, düğme ve astar işleri: ${o}.`, (l, n, o) => `Fermuarı bozulan, düğmesi düşen ya da astarı yırtılan kıyafetiniz için ${l} ${o}.`, (l, n, o) => `${n} için: ${o}.`, (l, n, o) => `Fermuar işlerinde ${l} şunları yapıyoruz: ${o}.`, (l, n, o) => `${n} çevresinde fermuar ve düğme sorunlarınıza çözüm: ${o}.`] },
  { id: 'deri', label: 'deri ceket, pantolon ve yelek',
    ops: ['deri ceket yaka değiştirme', 'deri ceket kol kısaltma', 'deri ceket boy kısaltma', 'deri ceket daraltma', 'deri pantolon bel daraltma', 'deri pantolon boy kısaltma', 'deri pantolon fermuar değişimi', 'deri yelek tamir ve tadilatı', 'deri fermuar tamiri'],
    heads: [(n) => `${n} deri ceket, pantolon, yelek tadilatı`, (n) => `${n} deri ceket yaka ve kol değişimi`, (n, l) => `${l} deri pantolon bel daraltma, boy kısaltma`],
    intros: [(l, n, o) => `${l} deri giysilerde ${o}; deri işleri ₺400'den başlar.`, (l, n, o) => `Deri ceket, deri pantolon ve deri yelek için ${l} ${o}. Fiyat ₺400'den başlar; netleşmesi için fotoğraf yeterli.`, (l, n, o) => `${n} çevresinde deri giysinize: ${o}.`] },
  { id: 'kot', label: 'kot pantolon, ceket, mont, etek ve şort',
    ops: ['kot pantolon paça kısaltma', 'kot pantolon orijinal paça yapımı', 'kot pantolon bel daraltma', 'kot pantolon bacak daraltma', 'kot ceket kol ve boy kısaltma', 'kot ceket daraltma', 'kot mont kısaltma ve daraltma', 'kot etek boy kısaltma ve bel daraltma', 'kot şort boy kısaltma', 'kot fermuar ve düğme değişimi', 'kot yırtık ve sökük onarımı'],
    heads: [(n) => `${n} kot pantolon, ceket, mont tadilatı`, (n) => `${n} kot paça kısaltma ve orijinal paça`, (n, l) => `${l} kot etek ve kot şort kısaltma, daraltma`],
    intros: [(l, n, o) => `${l} kot giysilerde ${o}; kot ceket ve mont işleri ₺400'den, diğer kot işleri ₺200'den başlar.`, (l, n, o) => `Kot pantolon, ceket, mont, etek ve şort için ${l} ${o}. Fiyat ₺200'den başlar.`, (l, n, o) => `${n} çevresinde kot ürünlerinize: ${o}.`, (l, n, o) => `Kotunuz uzun, dar ya da yırtıksa ${l} şu işler yapılır: ${o}. Kot işleri ₺200'den başlar.`, (l, n, o) => `${n} için kot tadilatı: ${o}; net fiyat fotoğraftan söylenir.`] },
];

const TITLES: ((loc: string, n: string) => string)[] = [
  (l) => `${l} Hangi İşleri Yapıyoruz?`,
  (l, n) => `${n} Terzi: Kısaltma, Daraltma, Tamir, Tadilat`,
  (l, n) => `${n} Çevresinde Yaptığımız Terzi İşleri`,
  (l) => `${l} Tamir, Tadilat ve Dikim İşleri`,
];
const LEADS: ((loc: string, n: string) => string)[] = [
  (l, n) => `${l} bay ve bayan giysilerinde kısaltma, daraltma, tamir, tadilat, fermuar, düğme ve astar değişimi ile özel dikim yapıyoruz. ${n} için işlerin tamamı aşağıda.`,
  (l, n) => `${n} için terzi arıyorsanız: pantolon, etek, elbise, ceket, mont, gömlek, bluz, yelek, tulum ve eşofmanda her türlü tamir ve tadilat tek yerde.`,
  (l, n) => `Giysinin boyunu kısaltmak, bedenini daraltmak, fermuarını değiştirmek ya da söküğünü dikmek istiyorsanız ${l} Terzi Can'a yazabilirsiniz.`,
];
const PRICES: ((n: string) => string)[] = [
  (n) => `${n} için başlangıç fiyatları: paça, bel, kol ve boy kısaltma-daraltma ₺200'den, fermuar değişimi ₺300'den, deri tamir ve tadilatı ₺400'den. Diğer işlerde fiyat fotoğrafa göre söylenir.`,
  (n) => `Fiyatlar başlangıç fiyatıdır: kısaltma ve daraltma ₺200, fermuar ₺300, deri ürünler ₺400. Düğme, astar, yelek, tulum ve dikim işlerinin fiyatını fotoğraf ya da modelle netleştiriyoruz (${n}).`,
];

// Her grup metnine bölgeye göre seçilen kısa, doğrulanmış bir kapanış cümlesi (sayfalar arası tekrarı azaltır)
const CLOSERS: ((n: string) => string)[] = [
  (n) => `Fotoğrafı WhatsApp'tan gönderin, ${n} için fiyatı hemen söyleyelim.`,
  (n) => `${n} için eve ve otele alım-teslim yapılır.`,
  () => `Normal işler aynı gün teslim edilir.`,
  () => `Net fiyatı işe başlamadan önce fotoğraftan veriyoruz.`,
  () => `Acil işlerde 1–2 saatlik teslim mümkündür; süre işin durumuna göre değişir.`,
  () => `Ödeme tüm para birimleriyle, nakit veya kartla yapılabilir.`,
  () => `2006'dan beri Antalya'da terzilik yapıyoruz.`,
  (n) => `${n} çevresinde giysinizi evden ya da otelden alıp işi bitince geri getiriyoruz.`,
];

const rot = <T,>(a: T[], k: number): T[] => a.map((_, i) => a[(i + k) % a.length]);
// Deterministik karıştırma (tohuma göre aynı sonuç): işlem listeleri bölgeler arasında aynı sırayla tekrar etmesin
const shuffle = <T,>(a: T[], seed: string): T[] =>
  a.map((x, i) => {
    let k = hashStr(i + ':' + seed);
    k = Math.imul(k ^ (k >>> 15), 2246822507); k = Math.imul(k ^ (k >>> 13), 3266489909); k = (k ^ (k >>> 16)) >>> 0;
    return { x, k, i };
  }).sort((p, q) => p.k - q.k || p.i - q.i).map((p) => p.x);

const shuffleIdx = (seed: string, len: number): number => shuffle(Array.from({ length: len }, (_, i) => i), seed)[0];

export function bolgeMatrisi(slug: string, n: string, loc: string): Matris {
  const h = (s: string) => hashStr(slug + ':' + s);
  const order = rot(GROUPS, h('g') % GROUPS.length);
  const groups: MatrisGroup[] = order.map((g, gi) => {
    // Tüm işlemler her sayfada yer alır; yalnızca sıra döner (her işlem bağımsız bir ad öbeği olduğu için cümle bozulmaz)
    const ops = shuffle(g.ops, slug + ':o' + g.id);
    const text = g.intros[h('i' + g.id) % g.intros.length](loc, n, ops.join(', ')) + ' ' + CLOSERS[shuffleIdx(slug + ':c' + g.id, CLOSERS.length)](n);
    return { id: g.id, heading: g.heads[(h('h' + g.id) + gi) % g.heads.length](n, loc), text };
  });
  return {
    title: TITLES[h('T') % TITLES.length](loc, n),
    lead: LEADS[h('L') % LEADS.length](loc, n),
    groups,
    price: PRICES[h('P') % PRICES.length](n),
  };
}

// ── Ek sorgu kalıplı SSS (bölge başına 3 tane, slug karmasıyla farklı alt küme) ────────
const FAQ: { id: string; f: (loc: string, n: string) => [string, string] }[] = [
  { id: 'paca', f: (l) => [`${l} paça kısaltma fiyatı ne kadar?`, `Paça kısaltma ₺200'den başlar; net fiyat fotoğrafla WhatsApp'tan söylenir. Normal işler aynı gün, acil işler 1–2 saatte teslim edilir.`] },
  { id: 'fermuar', f: (l) => [`${l} pantolonun fermuarı bozuldu, ne yapmalıyım?`, `Fermuarın fotoğrafını WhatsApp'tan gönderin. Fermuar değişimi ₺300'den başlar; sıkışan fermuar çoğu zaman değişmeden onarılabilir. Normal işler aynı gün teslim edilir.`] },
  { id: 'kol', f: (l, n) => [`${n} çevresinde ceket ve mont kolu kısaltan terzi var mı?`, `Evet. Ceket ve mont kol ve boy kısaltma ₺400'den başlar; kol boyu giysi üzerinizdeyken işaretlenir. ${n} için eve ve otele alım-teslim yapılır.`] },
  { id: 'bluz', f: (l) => [`${l} bluz ve gömlek daraltma yapılıyor mu?`, `Evet. Bluz, gömlek ve tişört daraltma ve kısaltma yapıyoruz; beden daraltma ₺200'den başlar, net fiyat fotoğrafa göre söylenir.`] },
  { id: 'aski', f: (l) => [`${l} elbise askı boyu ayarlanır mı?`, `Evet. Elbise ve abiyede askı boyu ayarlama yapıyoruz; fiyat işe göre değişir, fotoğraf gönderirseniz net fiyatı söyleriz. Gelinlikte yalnızca tadilat yapılır.`] },
  { id: 'astar', f: (l) => [`${l} mont ve ceket astarı değişir mi?`, `Evet. Astar değişimi yapıyoruz (kazak ve hırkada yapılmaz). Fiyat astarın türüne ve işin kapsamına göre fotoğrafla netleşir.`] },
  { id: 'dugme', f: (l) => [`${l} düğme değişimi yapılıyor mu?`, `Evet. Gömlek, ceket, mont, kaban ve pantolonda düğme değişimi yapıyoruz; fiyat fotoğrafa göre söylenir.`] },
  { id: 'yelek', f: (l) => [`${l} yelek, tulum veya eşofman tadilatı yapılıyor mu?`, `Evet. Yelek, tulum, eşofman, kaban ve palto için tamir, tadilat ve dikim yapıyoruz. Fotoğraf ya da model gönderirseniz net fiyatı söyleriz.`] },
  { id: 'orijinal', f: (l) => [`${l} kot pantolonu orijinal paçayla kısaltıyor musunuz?`, `Evet. Kot paçasını orijinal paça görünümünü koruyacak şekilde kısaltıyoruz; fiyat ₺200'den başlar.`] },
  { id: 'soktuk', f: (l) => [`${l} sökük ve yırtık tamiri yapılıyor mu?`, `Evet. Söküklerin dikilmesi ve yırtık onarımı her giysi grubunda yapılır; fiyat işe göre değişir, fotoğraf gönderirseniz net fiyatı söyleriz.`] },
  { id: 'etek', f: (l) => [`${l} etek kısaltma ve daraltma ne kadar?`, `Etek boyu kısaltma ve bel daraltma ₺200'den başlar; kot etek de yapılır. Normal işler aynı gün teslim edilir.`] },
  { id: 'dikim', f: (l, n) => [`${n} için elbise veya yelek, tulum, bluz, eşofman dikimi yapıyor musunuz?`, `Evet. Elbise, yelek, tulum, bluz ve eşofman dikimi ölçüye göre yapılır; model fotoğrafı gönderirseniz net fiyatı ve süreyi söyleriz. Gelinlik dikimi yapılmaz, gelinlik tadilatı yapılır.`] },
  { id: 'kaban', f: (l) => [`${l} kaban ve palto tadilatı yapılıyor mu?`, `Evet. Kaban ve palto için boy ve kol kısaltma, daraltma, fermuar ve astar değişimi yapıyoruz; fiyat işe göre fotoğrafla söylenir.`] },
  { id: 'deri', f: (l) => [`${l} deri ceketin yakası, kolu veya boyu değişir mi?`, `Evet. Deri ceketin yaka değişimi, kol ve boy kısaltması ve daraltması yapılır; deri işleri ₺400'den başlar, net fiyat fotoğrafla söylenir.`] },
  { id: 'deripant', f: (l) => [`${l} deri pantolonun belini daraltıyor, boyunu kısaltıyor musunuz?`, `Evet. Deri pantolon ve deri yelekte bel daraltma, boy kısaltma, fermuar değişimi ve tamir yapılır; ₺400'den başlar, net fiyat fotoğrafla söylenir.`] },
  { id: 'kotmont', f: (l) => [`${l} kot ceket, kot mont ve kot şort kısaltma yapılıyor mu?`, `Evet. Kot ceket ve montta kol ve boy kısaltma, daraltma; kot şortta boy kısaltma yapılır; kot ceket ve mont işleri ₺400'den, diğer kot işleri ₺200'den başlar.`] },
];

export function bolgeEkSss(slug: string, n: string, loc: string, exclude: string[] = []): [string, string][] {
  const pool = FAQ.filter((x) => !exclude.includes(x.id));
  const start = hashStr(slug + ':faq2') % pool.length;
  const step = [1, 3, 5][hashStr(slug + ':fs2') % 3];
  const out: typeof pool = [];
  for (let i = 0; out.length < 3 && i < pool.length * 3; i++) {
    const x = pool[(start + i * step) % pool.length];
    if (!out.includes(x)) out.push(x);
  }
  return out.map((x) => x.f(loc, n));
}

// ── Başlık havuzu (Türkçe bölge sayfaları): her bölge farklı bir hizmet vurgusuyla başlar; 60 karaktere sığan ilki seçilir ──
export function trDistrictTitles(slug: string, n: string, order = -1): string[] {
  // Her ilçede dikim/tamir/tadilat farklı kombinasyonla (sıra numarasıyla çakışmasız)
  const t = [
    `${n} Terzi · Elbise Dikimi, Tamiri, Tadilatı`,
    `${n} Terzi: Dikim, Tamir, Tadilat | Antalya`,
    `${n} Terzi | Kıyafet Tamiri, Özel Dikim, Tadilat`,
    `${n} Terzi · Pantolon, Etek Tadilatı, Elbise Dikimi`,
    `${n} Terzi: Fermuar Tamiri, Paça, Elbise Dikimi`,
    `${n} Terzi | Mont, Ceket Tamiri, Kot Tadilatı`,
    `${n} Terzi · Özel Dikim, Tamir, Tadilat`,
    `${n} Terzi: Dikim, Elbise Tamiri, Tadilat`,
    `${n} Terzi | Sökük, Yırtık Tamiri, Tadilat, Dikim`,
    `${n} Terzi · Kot Paça, Elbise Tamiri, Tadilat`,
    `${n} Terzi: Kaban, Palto Tamiri, Tadilat, Dikim`,
    `${n} Terzi | Gömlek, Tişört Tadilatı, Tamir`,
    `${n} Terzi · Kıyafet Dikimi, Tamiri, Tadilatı`,
    `${n} Terzi: Takım Elbise Tadilatı, Tamir, Dikim`,
    `${n} Terzi | Etek, Bluz Tadilatı, Özel Dikim`,
    `${n} Terzi · Tamir, Tadilat, Elbise Dikimi`,
    `${n} Terzi: Beden Daraltma, Tamir, Dikim`,
    `${n} Terzi | Fermuar, Astar Tamiri, Tadilat`,
    `${n} Terzi · Elbise Dikim, Tamir ve Tadilat`,
    `${n} Terzi: Yelek, Ceket Tadilatı, Dikim, Tamir`,
    `${n} Terzi | Dikim, Tamir, Tadilat Hizmeti`,
    `${n} Terzi · Kısaltma, Daraltma, Tamir, Dikim`,
    `${n} Terzi: Bay Bayan Dikim, Tamir, Tadilat`,
    `${n} Terzi | Aynı Gün Tamir, Tadilat, Dikim`,
  ];

  const k = (order >= 0 ? order : hashStr(slug + ':title')) % t.length; // sıra numarası: sayfalar arasında çakışma olmaz
  return [...t.slice(k), ...t.slice(0, k), `${n} Terzi · Dikim, Tamir`, `${n} Terzi | Antalya`];
}
