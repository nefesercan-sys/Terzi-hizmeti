// EN/RU/DE için "kısa cevap + adımlar + SSS + fiyat teklifi" blokları (seo-rich.ts'nin yabancı dil karşılığı) ve abiye TR bloğu.
// Euro karşılıkları: 56 TL = €1 (≈ €4 / €5 / €7 / €11). Yalnızca sitede yayınlanan/onaylanan TL fiyatları kullanılır.
import type { Rich } from '@/lib/seo-rich';

export interface RichL extends Rich { label: string; eyebrow: string; stepsH: string; cur: 'EUR' | 'TRY' }
type L3 = 'en' | 'ru' | 'de';

const UI: Record<L3, { label: string; eyebrow: string; stepsH: string }> = {
  en: { label: 'Short answer:', eyebrow: 'Process', stepsH: 'How it works' },
  ru: { label: 'Коротко:', eyebrow: 'Процесс', stepsH: 'Как это проходит' },
  de: { label: 'Kurz gesagt:', eyebrow: 'Ablauf', stepsH: 'So läuft es ab' },
};
const CTA: Record<L3, string> = {
  en: ' Send a photo on WhatsApp and get the price right away.',
  ru: ' Пришлите фото в WhatsApp — сразу назовём цену.',
  de: ' Foto per WhatsApp senden und sofort den Preis erfahren.',
};
const STEPS = (l: L3, timing: string): [string, string][] => {
  const S: Record<L3, [string, string][]> = {
  en: [['Send a photo', 'Send a photo of the garment and the spot to be altered on WhatsApp and get a price.'], ['Bring it in', 'Bring it to the workshop or ask for pick-up from your home or hotel.'], ['Measure and sew', timing], ['Collect it', 'It is checked and handed over.']],
  ru: [['Отправьте фото', 'Пришлите в WhatsApp фото вещи и места, которое нужно переделать, и получите цену.'], ['Принесите вещь', 'Принесите в мастерскую или закажите забор из дома или отеля.'], ['Мерки и пошив', timing], ['Заберите вещь', 'Проверяем и отдаём.']],
  de: [['Foto senden', 'Senden Sie ein Foto des Kleidungsstücks und der Stelle per WhatsApp und erhalten Sie einen Preis.'], ['Abgeben', 'In der Werkstatt abgeben oder Abholung von Zuhause oder Hotel anfragen.'], ['Maß nehmen und nähen', timing], ['Abholen', 'Nach der Kontrolle wird es übergeben.']],
};
  return S[l];
};
const TIMING_SAME: Record<L3, string> = {
  en: 'We mark the measurement while you wear the garment; normal jobs are ready the same day, urgent ones in 1–2 hours.',
  ru: 'Мерки снимаем, пока вещь на вас; обычные работы готовы в тот же день, срочные — за 1–2 часа.',
  de: 'Wir stecken das Maß am getragenen Stück ab; normale Arbeiten sind am selben Tag fertig, eilige in 1–2 Stunden.',
};
const TIMING_PHOTO: Record<L3, string> = {
  en: 'We mark the measurement while you wear the garment; we tell you the timing once we see the photo.',
  ru: 'Мерки снимаем, пока вещь на вас; срок называем, когда увидим фото.',
  de: 'Wir stecken das Maß am getragenen Stück ab; die Dauer nennen wir, sobald wir das Foto sehen.',
};
const HOME: Record<L3, [string, string]> = {
  en: ['Do you pick up from my hotel or home?', 'Yes. Pick-up and delivery to homes and hotels is available in Konyaaltı, Muratpaşa and the surrounding areas.'],
  ru: ['Забираете ли вы вещи из отеля или с дома?', 'Да. Забор и доставка на дом и в отели возможны в Коньяалты, Муратпаше и окрестностях.'],
  de: ['Holen Sie die Kleidung im Hotel oder zu Hause ab?', 'Ja. Abholung und Lieferung zu Hotel und nach Hause sind in Konyaaltı, Muratpaşa und Umgebung möglich.'],
};
const mk = (l: L3, d: Omit<Rich, 'steps'> & { timing: string }): RichL => ({
  ...UI[l], cur: 'EUR', short: d.short + CTA[l], offers: d.offers, faq: [...d.faq, HOME[l]], steps: STEPS(l, d.timing),
});

export const RICH_I18N: Record<L3, Record<string, RichL>> = {
  en: {
    paca: mk('en', { timing: TIMING_SAME.en, short: 'Trouser and jeans hemming from ₺200 (≈ €4), trouser taking-in from ₺200 (≈ €4), zipper replacement from ₺300 (≈ €5); normal jobs are ready the same day, urgent ones in 1–2 hours.',
      offers: [['Trouser hemming', 4], ['Jeans hemming', 4], ['Trouser taking-in', 4], ['Trouser zipper replacement', 5]],
      faq: [['How much does trouser hemming cost in Antalya?', 'Trouser and jeans hemming starts from ₺200 (≈ €4). The final price depends on the fabric and the work; we confirm it from a photo on WhatsApp.'], ['Can you keep the original hem on jeans?', 'Yes. Jeans are shortened keeping the original hem look; the price starts from ₺200 (≈ €4).'], ['Do you also shorten skirts?', 'Yes. Skirt shortening and taking-in start from ₺200 (≈ €4).']] }),
    pantolon: mk('en', { timing: TIMING_SAME.en, short: 'Trouser hemming, taking-in and waist alterations from ₺200 (≈ €4), zipper replacement from ₺300 (≈ €5); normal jobs are ready the same day, urgent ones in 1–2 hours.',
      offers: [['Trouser hemming', 4], ['Trouser taking-in', 4], ['Trouser waist alteration', 4], ['Trouser zipper replacement', 5]],
      faq: [['How much does trouser alteration cost?', 'Hemming, taking-in and waist alteration start from ₺200 (≈ €4); zipper replacement from ₺300 (≈ €5). We confirm the final price from a photo on WhatsApp.'], ['Can you take in the waist of my trousers?', 'Yes. Waist taking-in starts from ₺200 (≈ €4); what is possible depends on the fabric and seam allowance.']] }),
    ceket: mk('en', { timing: TIMING_PHOTO.en, short: 'Jacket sleeve shortening from ₺400 (≈ €7), jacket hem shortening from ₺400 (≈ €7), taking-in from ₺400 (≈ €7); zipper replacement from ₺300 (≈ €5).',
      offers: [['Jacket sleeve shortening', 7], ['Jacket hem shortening', 7], ['Jacket taking-in', 7], ['Jacket zipper replacement', 5]],
      faq: [['How much does jacket alteration cost?', 'Jacket sleeve shortening, hem shortening and taking-in start from ₺400 (≈ €7); zipper replacement from ₺300 (≈ €5). We confirm the final price from a photo on WhatsApp.'], ['Can you shorten jacket sleeves?', 'Yes. The sleeve length is marked while you wear the jacket; sleeve shortening starts from ₺400 (≈ €7).']] }),
    abiye: mk('en', { timing: TIMING_PHOTO.en, short: 'Evening dress repair and alteration (taking-in, shortening, strap adjustment) from ₺600 (≈ €11); zipper replacement from ₺600 (≈ €11).',
      offers: [['Evening dress taking-in', 11], ['Evening dress shortening', 11], ['Strap adjustment', 11], ['Zipper replacement', 11]],
      faq: [['How much does evening dress alteration cost?', 'Evening dress repair and alteration (taking-in, shortening, strap adjustment) starts from ₺600 (≈ €11); zipper replacement from ₺600 (≈ €11). We confirm the final price from a photo on WhatsApp.'], ['Can you shorten or take in an evening dress?', 'Yes. Shortening and taking-in start from ₺600 (≈ €11); chiffon, satin, tulle and sequins are handled with techniques suited to the fabric.'], ['Can you adjust the straps?', 'Yes. Strap length is adjusted, straps are renewed or added depending on the dress; from ₺600 (≈ €11).'], ['Do you repair tears, burns and holes in evening dresses?', 'Often yes. Whether it is possible depends on the fabric, lining and size of the damage, which we assess from a photo.']] }),
  },
  ru: {
    paca: mk('ru', { timing: TIMING_SAME.ru, short: 'Подшив брюк и джинсов — от ₺200 (≈ €4), ушивание брюк — от ₺200 (≈ €4), замена молнии — от ₺300 (≈ €5); обычные работы готовы в тот же день, срочные — за 1–2 часа.',
      offers: [['Подшив брюк', 4], ['Подшив джинсов', 4], ['Ушивание брюк', 4], ['Замена молнии на брюках', 5]],
      faq: [['Сколько стоит подшить брюки в Анталье?', 'Подшив брюк и джинсов — от ₺200 (≈ €4). Окончательная цена зависит от ткани и работы; подтверждаем по фото в WhatsApp.'], ['Можно ли подшить джинсы с сохранением оригинального низа?', 'Да. Джинсы укорачиваем с сохранением вида оригинального низа; цена от ₺200 (≈ €4).'], ['Подшиваете ли вы юбки?', 'Да. Укорочение и ушивание юбок — от ₺200 (≈ €4).']] }),
    pantolon: mk('ru', { timing: TIMING_SAME.ru, short: 'Подшив, ушивание брюк и ушивание в поясе — от ₺200 (≈ €4), замена молнии — от ₺300 (≈ €5); обычные работы готовы в тот же день, срочные — за 1–2 часа.',
      offers: [['Подшив брюк', 4], ['Ушивание брюк', 4], ['Ушивание брюк в поясе', 4], ['Замена молнии на брюках', 5]],
      faq: [['Сколько стоит подгонка брюк?', 'Подшив, ушивание и ушивание в поясе — от ₺200 (≈ €4); замена молнии — от ₺300 (≈ €5). Окончательную цену подтверждаем по фото в WhatsApp.'], ['Можно ли ушить брюки в поясе?', 'Да. Ушивание в поясе — от ₺200 (≈ €4); возможность зависит от ткани и припуска шва.']] }),
    ceket: mk('ru', { timing: TIMING_PHOTO.ru, short: 'Укорочение рукавов пиджака/куртки — от ₺400 (≈ €7), укорочение по длине — от ₺400 (≈ €7), ушивание — от ₺400 (≈ €7); замена молнии — от ₺300 (≈ €5).',
      offers: [['Укорочение рукавов', 7], ['Укорочение пиджака по длине', 7], ['Ушивание пиджака', 7], ['Замена молнии на куртке', 5]],
      faq: [['Сколько стоит подгонка пиджака или куртки?', 'Укорочение рукавов, укорочение по длине и ушивание — от ₺400 (≈ €7); замена молнии — от ₺300 (≈ €5). Окончательную цену подтверждаем по фото в WhatsApp.'], ['Можно ли укоротить рукава пиджака?', 'Да. Длину рукава отмечаем, пока пиджак на вас; укорочение рукавов — от ₺400 (≈ €7).']] }),
    abiye: mk('ru', { timing: TIMING_PHOTO.ru, short: 'Ремонт и подгонка вечернего платья (ушивание, укорочение, регулировка бретелей) — от ₺600 (≈ €11); замена молнии — от ₺600 (≈ €11).',
      offers: [['Ушивание вечернего платья', 11], ['Укорочение вечернего платья', 11], ['Регулировка бретелей', 11], ['Замена молнии', 11]],
      faq: [['Сколько стоит подгонка вечернего платья?', 'Ремонт и подгонка вечернего платья (ушивание, укорочение, регулировка бретелей) — от ₺600 (≈ €11); замена молнии — от ₺600 (≈ €11). Окончательную цену подтверждаем по фото в WhatsApp.'], ['Можно ли укоротить или ушить вечернее платье?', 'Да. Укорочение и ушивание — от ₺600 (≈ €11); шифон, атлас, тюль и пайетки обрабатываем подходящими для ткани методами.'], ['Можно ли отрегулировать бретели?', 'Да. Длину бретелей регулируем, бретели обновляем или добавляем в зависимости от платья; от ₺600 (≈ €11).'], ['Чините ли вы разрывы, прожоги и дыры на вечерних платьях?', 'Часто да. Возможность зависит от ткани, подкладки и размера повреждения, оцениваем по фото.']] }),
  },
  de: {
    paca: mk('de', { timing: TIMING_SAME.de, short: 'Hosen- und Jeans-Saum kürzen ab ₺200 (≈ 4 €), Hose enger machen ab ₺200 (≈ 4 €), Reißverschluss wechseln ab ₺300 (≈ 5 €); normale Arbeiten am selben Tag fertig, eilige in 1–2 Stunden.',
      offers: [['Hose kürzen', 4], ['Jeans kürzen', 4], ['Hose enger machen', 4], ['Reißverschluss an der Hose wechseln', 5]],
      faq: [['Was kostet Hose kürzen in Antalya?', 'Hosen und Jeans kürzen ab ₺200 (≈ 4 €). Der endgültige Preis hängt von Stoff und Arbeit ab; wir bestätigen ihn per Foto auf WhatsApp.'], ['Können Sie bei Jeans den Originalsaum erhalten?', 'Ja. Jeans werden mit dem Aussehen des Originalsaums gekürzt; ab ₺200 (≈ 4 €).'], ['Kürzen Sie auch Röcke?', 'Ja. Rock kürzen und enger machen ab ₺200 (≈ 4 €).']] }),
    pantolon: mk('de', { timing: TIMING_SAME.de, short: 'Hose kürzen, enger machen und Bund ändern ab ₺200 (≈ 4 €), Reißverschluss wechseln ab ₺300 (≈ 5 €); normale Arbeiten am selben Tag fertig, eilige in 1–2 Stunden.',
      offers: [['Hose kürzen', 4], ['Hose enger machen', 4], ['Hosenbund ändern', 4], ['Reißverschluss an der Hose wechseln', 5]],
      faq: [['Was kostet eine Hosenänderung?', 'Kürzen, enger machen und Bund ändern ab ₺200 (≈ 4 €); Reißverschluss wechseln ab ₺300 (≈ 5 €). Den endgültigen Preis bestätigen wir per Foto auf WhatsApp.'], ['Können Sie den Hosenbund enger machen?', 'Ja. Bund enger machen ab ₺200 (≈ 4 €); was möglich ist, hängt von Stoff und Nahtzugabe ab.']] }),
    ceket: mk('de', { timing: TIMING_PHOTO.de, short: 'Jacke Ärmel kürzen ab ₺400 (≈ 7 €), Jacke im Saum kürzen ab ₺400 (≈ 7 €), enger machen ab ₺400 (≈ 7 €); Reißverschluss wechseln ab ₺300 (≈ 5 €).',
      offers: [['Jackenärmel kürzen', 7], ['Jacke im Saum kürzen', 7], ['Jacke enger machen', 7], ['Reißverschluss an der Jacke wechseln', 5]],
      faq: [['Was kostet eine Jackenänderung?', 'Ärmel kürzen, Saum kürzen und enger machen ab ₺400 (≈ 7 €); Reißverschluss wechseln ab ₺300 (≈ 5 €). Den endgültigen Preis bestätigen wir per Foto auf WhatsApp.'], ['Können Sie Jackenärmel kürzen?', 'Ja. Die Ärmellänge wird am getragenen Stück abgesteckt; Ärmel kürzen ab ₺400 (≈ 7 €).']] }),
    abiye: mk('de', { timing: TIMING_PHOTO.de, short: 'Abendkleid reparieren und ändern (enger machen, kürzen, Träger anpassen) ab ₺600 (≈ 11 €); Reißverschluss wechseln ab ₺600 (≈ 11 €).',
      offers: [['Abendkleid enger machen', 11], ['Abendkleid kürzen', 11], ['Träger anpassen', 11], ['Reißverschluss wechseln', 11]],
      faq: [['Was kostet eine Abendkleid-Änderung?', 'Abendkleid reparieren und ändern (enger machen, kürzen, Träger anpassen) ab ₺600 (≈ 11 €); Reißverschluss wechseln ab ₺600 (≈ 11 €). Den endgültigen Preis bestätigen wir per Foto auf WhatsApp.'], ['Können Sie ein Abendkleid kürzen oder enger machen?', 'Ja. Kürzen und enger machen ab ₺600 (≈ 11 €); Chiffon, Satin, Tüll und Pailletten werden mit stoffgerechten Techniken bearbeitet.'], ['Können Sie die Träger anpassen?', 'Ja. Die Trägerlänge wird angepasst, Träger werden erneuert oder je nach Kleid ergänzt; ab ₺600 (≈ 11 €).'], ['Reparieren Sie Risse, Brandlöcher und Löcher an Abendkleidern?', 'Oft ja. Ob es möglich ist, hängt von Stoff, Futter und Größe des Schadens ab, den wir per Foto beurteilen.']] }),
  },
};

export const RICH_TR_ABIYE: Rich = {
  short: "Abiye tamir ve tadilatı (daraltma, boy kısaltma, askı ayarı) ₺600'den, fermuar değişimi ₺600'den başlar. Fotoğrafını WhatsApp'tan gönderin, fiyatı hemen alın.",
  offers: [['Abiye Daraltma', 600], ['Abiye Boy Kısaltma', 600], ['Abiye Askı Boyu Ayarlama', 600], ['Abiye Fermuarı Değişimi', 600]],
  steps: [['Fotoğraf Gönderin', "WhatsApp'tan elbisenin ve yapılacak yerin fotoğrafını gönderin, ön fiyat alın."], ['Elbiseyi Teslim Edin', 'Atölyeye getirin veya eve/otele alım-teslim isteyin.'], ['Ölçü ve Dikiş', 'Ölçü elbise üzerinizdeyken işaretlenir; teslim süresini fotoğrafı görünce söyleriz.'], ['Teslim Alın', 'Kontrol edilip teslim edilir.']],
  faq: [['Abiye askı boyu ayarlama ne kadar?', "Abiye askı boyu ayarlama ₺600'den başlar; askı yenileme veya ekleme gibi işlerde net fiyat fotoğrafa göre söylenir."], ['Abiye tamir tadilat fiyatı ne kadar?', "Abiye tamir ve tadilatı (daraltma, boy kısaltma, askı ayarı) ₺600'den, fermuar değişimi ₺600'den başlar. Net fiyat fotoğrafla söylenir."]],
};
