// ============================================================
// terzihizmeti.com.tr — lib/intl-fiyat.ts
// ES/FR/PL/UK/NL/AR için fiyat sayfası: /{dil}/{slug}. Tutarlar lib/facts.ts'ten (eurText) gelir; metinde rakam yazılmaz.
// Kurallar: € fiyatlar "başlangıç" fiyatıdır (sahip kararı); gelinlik DİKİMİ yok; deri/kot yalnız tamir; eve ve otele alım-teslim yapılır.
// ============================================================
import type { ILang } from '@/lib/intl';
import { eurText, BY_PHOTO_MODEL, BY_PHOTO_OR_JOB } from '@/lib/facts';

export type FiyatCopy = {
  slug: string; title: string; desc: string; h1: string; lead: string; back: string; t1: string; t2: string;
  rows: string[]; note: string; faqT: string; faq: [string, string][]; cta: string; wa: string; info: string; all: string;
};
/** rows sırası ile birebir: hangi fiyat anahtarı hangi satıra denk gelir. */
/** İlk 6 satır tadilat (sabit başlangıç fiyatı), kalan 4 satır dikim: fiyat YAZILMAZ (null). */
export const FIYAT_KEYS = ['hem', 'waist', 'sleeve', 'zipperPants', 'zipperCoat', null, null, null, null, null] as const;
export const FIYAT_SPLIT = 6;
export const fiyatDeger = (i: number, lang: ILang): string => { const k = FIYAT_KEYS[i]; if (i === 5) return BY_PHOTO_OR_JOB[lang]; return k ? eurText(k) : BY_PHOTO_MODEL[lang]; };

export const FIYAT: Record<ILang, FiyatCopy> = {
  es: {
    slug: 'precios-sastre-antalya',
    title: 'Precios de sastrería y arreglos en Antalya',
    desc: 'Precios desde (en liras, con equivalente en euros): dobladillo, cintura, mangas, cremalleras, arreglo de vestidos y ropa a medida en Antalya. Foto por WhatsApp, cada día 08:00–23:00.',
    h1: 'Precios de sastrería y arreglos en Antalya',
    lead: 'Tarifas «desde» en liras turcas, con su equivalente aproximado en euros. El precio final se confirma por WhatsApp con una foto de la prenda, según la tela y el trabajo.',
    back: '← Sastre y costurera en Antalya',
    t1: 'Arreglos y reparaciones',
    t2: 'Confección a medida',
    rows: ['Acortar dobladillo (pantalón, vaquero)', 'Estrechar cintura', 'Acortar mangas', 'Cambiar cremallera de pantalón', 'Cambiar cremallera de abrigo', 'Arreglo de vestido de noche o de novia', 'Vestido a medida', 'Falda o pantalón a medida', 'Ropa infantil a medida', 'Traje de novio a medida'],
    note: 'Desde: el precio final depende de la tela y del trabajo. Arreglos en cuero desde ₺400 (≈€7). No confeccionamos vestidos de novia (solo arreglos); cuero y vaqueros: solo reparación y ajuste.',
    faqT: 'Preguntas frecuentes',
    faq: [['¿Los precios son fijos?', 'Son precios «desde». Envíe una foto por WhatsApp y le confirmamos el precio exacto antes de empezar.'], ['¿Recogen y entregan en el hotel?', 'Sí. La recogida y la entrega en hoteles y domicilios están disponibles en todas las zonas que atendemos.'], ['¿En cuánto tiempo está listo?', 'Los trabajos urgentes en 1–2 horas y los normales el mismo día; la ropa a medida depende del modelo y la cantidad.']],
    cta: 'Enviar foto por WhatsApp',
    wa: 'Hola, quiero el precio de un arreglo. Le envío una foto.',
    info: 'Abierto cada día 08:00–23:00',
    all: 'Todos los servicios',
  },
  fr: {
    slug: 'tarifs-couturier-antalya',
    title: 'Tarifs couture et retouches à Antalya',
    desc: 'Prix à partir de, en livres turques (≈ euros) : ourlet, taille, manches, fermetures, retouches de robes et couture sur mesure à Antalya. Photo sur WhatsApp, 08h00–23h00.',
    h1: 'Tarifs de couture et de retouches à Antalya',
    lead: 'Tarifs « à partir de » en livres turques, avec l’équivalent approximatif en euros. Le prix final est confirmé sur WhatsApp à partir d’une photo du vêtement, selon le tissu et le travail.',
    back: '← Couturier à Antalya pour les touristes',
    t1: 'Retouches et réparations',
    t2: 'Couture sur mesure',
    rows: ['Raccourcir l’ourlet (pantalon, jean)', 'Reprendre la taille', 'Raccourcir les manches', 'Changer la fermeture d’un pantalon', 'Changer la fermeture d’un manteau', 'Retouche de robe de soirée ou de mariée', 'Robe sur mesure', 'Jupe ou pantalon sur mesure', 'Vêtement d’enfant sur mesure', 'Costume de marié sur mesure'],
    note: 'À partir de : le prix final dépend du tissu et du travail. Retouches en cuir dès ₺400 (≈€7). Nous ne confectionnons pas de robes de mariée (retouches uniquement) ; cuir et jean : réparation et ajustement seulement.',
    faqT: 'Questions fréquentes',
    faq: [['Les prix sont-ils fixes ?', 'Ce sont des prix « à partir de ». Envoyez une photo sur WhatsApp et nous confirmons le prix exact avant de commencer.'], ['Récupérez-vous les vêtements à l’hôtel ?', 'Oui. La prise en charge et la livraison à l’hôtel ou à domicile sont disponibles dans toutes les zones que nous desservons.'], ['Quel est le délai ?', 'Les travaux urgents en 1 à 2 heures, les autres le jour même ; le sur-mesure dépend du modèle et de la quantité.']],
    cta: 'Envoyer une photo sur WhatsApp',
    wa: 'Bonjour, je souhaite le prix d’une retouche. Je vous envoie une photo.',
    info: 'Ouvert tous les jours 08h00–23h00',
    all: 'Tous les services',
  },
  pl: {
    slug: 'ceny-krawiec-antalya',
    title: 'Cennik krawiectwa i poprawek w Antalyi',
    desc: 'Ceny „od” w lirach (≈ euro): skracanie, talia, rękawy, zamki, poprawki sukienek i szycie na miarę w Antalyi. Zdjęcie na WhatsApp, codziennie 08:00–23:00.',
    h1: 'Cennik krawiectwa i poprawek w Antalyi',
    lead: 'Ceny „od” podane w lirach tureckich, z przybliżonym przeliczeniem na euro. Ostateczną cenę potwierdzamy na WhatsApp na podstawie zdjęcia ubrania, w zależności od materiału i pracy.',
    back: '← Krawiec i krawcowa w Antalyi',
    t1: 'Poprawki i naprawy',
    t2: 'Szycie na miarę',
    rows: ['Skrócenie nogawek (spodnie, jeansy)', 'Zwężenie talii', 'Skrócenie rękawów', 'Wymiana zamka w spodniach', 'Wymiana zamka w płaszczu', 'Przeróbka sukni wieczorowej lub ślubnej', 'Sukienka na miarę', 'Spódnica lub spodnie na miarę', 'Ubranie dziecięce na miarę', 'Garnitur pana młodego na miarę'],
    note: 'Od: cena końcowa zależy od materiału i pracy. Poprawki skórzane od ₺400 (≈€7). Nie szyjemy sukien ślubnych (tylko przeróbki); skóra i jeans: wyłącznie naprawy i poprawki.',
    faqT: 'Najczęstsze pytania',
    faq: [['Czy ceny są stałe?', 'To ceny „od”. Wyślij zdjęcie na WhatsApp, a potwierdzimy dokładną cenę przed rozpoczęciem pracy.'], ['Czy odbieracie ubrania z hotelu?', 'Tak. Odbiór i dostawa do hotelu lub domu są dostępne we wszystkich obsługiwanych rejonach.'], ['Jak szybko będzie gotowe?', 'Pilne prace w 1–2 godziny, zwykłe tego samego dnia; szycie na miarę zależy od modelu i ilości.']],
    cta: 'Wyślij zdjęcie na WhatsApp',
    wa: 'Dzień dobry, chcę poznać cenę poprawki. Wysyłam zdjęcie.',
    info: 'Czynne codziennie 08:00–23:00',
    all: 'Wszystkie usługi',
  },
  uk: {
    slug: 'tsiny-kravets-antaliya',
    title: 'Ціни на пошив і підгонку одягу в Анталії',
    desc: 'Ціни «від» у лірах (≈ євро): підшивання, талія, рукави, блискавки, підгонка суконь і пошив на замовлення в Анталії. Фото у WhatsApp, щодня 08:00–23:00.',
    h1: 'Ціни на пошив і підгонку одягу в Анталії',
    lead: 'Ціни «від» вказано в турецьких лірах із приблизним перерахунком у євро. Остаточну ціну підтверджуємо у WhatsApp за фото речі — залежно від тканини та роботи.',
    back: '← Кравець в Анталії для туристів',
    t1: 'Підгонка та ремонт',
    t2: 'Пошив на замовлення',
    rows: ['Підшити низ (штани, джинси)', 'Зменшити талію', 'Вкоротити рукави', 'Замінити блискавку на штанах', 'Замінити блискавку на пальті чи куртці', 'Підгонка вечірньої чи весільної сукні', 'Сукня на замовлення', 'Спідниця або штани на замовлення', 'Дитячий одяг на замовлення', 'Костюм нареченого на замовлення'],
    note: '«Від»: остаточна ціна залежить від тканини та роботи. Підгонка шкіряних виробів від ₺400 (≈€7). Весільні сукні не шиємо (лише підгонка); шкіра та джинси — тільки ремонт і підгонка.',
    faqT: 'Часті запитання',
    faq: [['Чи є ціни фіксованими?', 'Це ціни «від». Надішліть фото у WhatsApp — ми підтвердимо точну ціну до початку роботи.'], ['Чи забираєте речі з готелю?', 'Так. Забір і доставка до готелю чи додому доступні в усіх районах, які ми обслуговуємо.'], ['Як швидко буде готово?', 'Термінові роботи — за 1–2 години, звичайні — того ж дня; пошив на замовлення залежить від моделі та кількості.']],
    cta: 'Надіслати фото у WhatsApp',
    wa: 'Добрий день, хочу дізнатися ціну підгонки. Надсилаю фото.',
    info: 'Щодня 08:00–23:00',
    all: 'Усі послуги',
  },
  nl: {
    slug: 'prijzen-kleermaker-antalya',
    title: 'Prijzen kleermaker en kledingaanpassing in Antalya',
    desc: 'Vanafprijzen in lira (≈ euro): zoom, taille, mouwen, ritsen, jurkaanpassing en maatwerk in Antalya. Foto via WhatsApp, dagelijks 08:00–23:00.',
    h1: 'Prijzen voor kleermaker en aanpassingen in Antalya',
    lead: 'Vanafprijzen in Turkse lira, met de geschatte waarde in euro. De eindprijs bevestigen we via WhatsApp aan de hand van een foto van het kledingstuk, afhankelijk van stof en werk.',
    back: '← Kleermaker en kleding vermaken in Antalya',
    t1: 'Aanpassingen en reparaties',
    t2: 'Maatwerk',
    rows: ['Zoom inkorten (broek, jeans)', 'Taille innemen', 'Mouwen inkorten', 'Rits van een broek vervangen', 'Rits van een jas vervangen', 'Aanpassing avond- of trouwjurk', 'Jurk op maat', 'Rok of broek op maat', 'Kinderkleding op maat', 'Bruidegomspak op maat'],
    note: 'Vanaf: de eindprijs hangt af van stof en werk. Leeraanpassingen vanaf ₺400 (≈€7). Trouwjurken maken we niet (alleen aanpassingen); leer en jeans: alleen reparatie en aanpassing.',
    faqT: 'Veelgestelde vragen',
    faq: [['Zijn de prijzen vast?', 'Het zijn vanafprijzen. Stuur een foto via WhatsApp en we bevestigen de exacte prijs voordat we beginnen.'], ['Halen jullie kleding op bij het hotel?', 'Ja. Ophalen en bezorgen bij hotels en woonadressen zijn mogelijk in alle gebieden waar we werken.'], ['Hoe snel is het klaar?', 'Spoedwerk in 1–2 uur, gewoon werk dezelfde dag; maatwerk hangt af van model en aantal.']],
    cta: 'Foto sturen via WhatsApp',
    wa: 'Hallo, ik wil de prijs weten van een aanpassing. Ik stuur een foto.',
    info: 'Dagelijks geopend 08:00–23:00',
    all: 'Alle diensten',
  },
  ar: {
    slug: 'asaar-khayyat-antalya',
    title: 'أسعار الخياطة والتعديل في أنطاليا',
    desc: 'أسعار «ابتداءً من» بالليرة التركية (مع ما يعادلها باليورو): تقصير البنطلون والخصر والأكمام والسحّابات وتعديل الفساتين والتفصيل في أنطاليا. أرسل صورة عبر واتساب، يوميًا 08:00–23:00.',
    h1: 'أسعار الخياطة والتعديل في أنطاليا',
    lead: 'الأسعار «ابتداءً من» بالليرة التركية مع ما يعادلها تقريبًا باليورو. نؤكد السعر النهائي عبر واتساب بعد صورة القطعة، حسب القماش والعمل.',
    back: '← خيّاط في أنطاليا للسياح',
    t1: 'التعديل والإصلاح',
    t2: 'التفصيل حسب المقاس',
    rows: ['تقصير الحاشية (بنطلون، جينز)', 'تضييق الخصر', 'تقصير الأكمام', 'استبدال سحّاب البنطلون', 'استبدال سحّاب المعطف', 'تعديل فستان سهرة أو زفاف', 'فستان حسب المقاس', 'تنورة أو بنطلون حسب المقاس', 'ملابس أطفال حسب المقاس', 'بدلة عريس حسب المقاس'],
    note: 'ابتداءً من: السعر النهائي يعتمد على القماش والعمل. تعديلات الجلد ابتداءً من ₺400 (≈€7). لا نفصّل فساتين الزفاف (تعديل فقط)؛ الجلد والجينز: إصلاح وتعديل فقط.',
    faqT: 'أسئلة شائعة',
    faq: [['هل الأسعار ثابتة؟', 'هذه أسعار «ابتداءً من». أرسل صورة عبر واتساب ونؤكد لك السعر الدقيق قبل البدء.'], ['هل تستلمون الملابس من الفندق؟', 'نعم. الاستلام والتسليم إلى الفنادق والمنازل متاح في جميع المناطق التي نخدمها.'], ['كم تستغرق المدة؟', 'الأعمال العاجلة خلال ساعة إلى ساعتين والعادية في اليوم نفسه؛ والتفصيل يعتمد على الموديل والكمية.']],
    cta: 'أرسل صورة عبر واتساب',
    wa: 'مرحبًا، أريد معرفة سعر تعديل. سأرسل صورة.',
    info: 'مفتوح يوميًا 08:00–23:00',
    all: 'جميع الخدمات',
  },
};
export const fiyatUrl = (l: ILang) => `/${l}/${FIYAT[l].slug}`;
export const isFiyatSlug = (l: ILang, s: string) => FIYAT[l].slug === s;
