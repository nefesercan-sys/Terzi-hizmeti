// Mont sayfası mantığı (kısa cevap, fiyat teklifleri, adımlar, ek SSS) — yalnızca Türkçe, seçili hizmet sayfaları için.
// Yalnızca sitede zaten yayınlanan fiyatlar yazılır.
export interface Rich {
  short: string;
  offers: [string, number][];
  steps: [string, string][];
  faq: [string, string][];
}

const STEP_PHOTO: [string, string] = ['Fotoğraf Gönderin', "WhatsApp'tan kıyafetin ve yapılacak yerin fotoğrafını gönderin, ön fiyat alın."];
const STEP_BRING: [string, string] = ['Kıyafeti Teslim Edin', 'Atölyeye getirin veya eve/otele alım-teslim isteyin.'];
const STEP_DONE: [string, string] = ['Teslim Alın', 'Kontrol edilip teslim edilir.'];
const HOME: [string, string] = ['Eve veya otele gelip alıyor musunuz?', 'Evet. Konyaaltı, Muratpaşa ve çevresinde eve ve otele alım-teslim yapılır.'];

export const RICH: Record<string, Rich> = {
  paca: {
    short: "Pantolon ve kot paça kısaltma ₺200'den, pantolon daraltma ₺200'den, fermuar değişimi ₺300'den başlar; normal işler aynı gün, acil işler 1–2 saatte teslim edilir.",
    offers: [['Pantolon Paça Kısaltma', 200], ['Kot Paça Kısaltma', 200], ['Pantolon Daraltma', 200], ['Pantolon Fermuarı Değişimi', 300]],
    steps: [STEP_PHOTO, STEP_BRING, ['Boy İşaretlenir ve Dikilir', 'Boy, giyeceğiniz ayakkabıyla ve ayakta işaretlenir; paça kısaltılır. Normal işte aynı gün, acilde 1–2 saat.'], STEP_DONE],
    faq: [
      ['Pantolon paça kısaltma ne kadar?', "Pantolon ve kot paça kısaltma ₺200'den başlar. Net fiyat kumaşa ve işin kapsamına göre, fotoğrafla WhatsApp'tan söylenir."],
      ['Kot paçası orijinal görünümüyle kısaltılır mı?', "Evet. Kot paçası orijinal görünümü korunarak kısaltılır; fiyat ₺200'den başlar."],
      ['Pantolon daraltma yapılıyor mu?', "Evet. Pantolon daraltma ₺200'den başlar; yapılabilecek işlem kumaşa göre fotoğraftan değerlendirilir."],
      ['Etek boyu da kısaltılır mı?', "Evet. Etek kısaltma ve daraltma ₺200'den başlar."],
      ['Paça kısaltma ne kadar sürer?', 'Normal işler aynı gün teslim edilir; acil işler 1–2 saatte tamamlanır.'],
      HOME,
    ],
  },
  fermuar: {
    short: "Fermuar değişimi ₺300'den başlar; pantolon, etek, elbise, mont ve ceket fermuarı değiştirilir. Normal işler aynı gün, acil işler 1–2 saatte teslim edilir.",
    offers: [['Pantolon Fermuarı Değişimi', 300], ['Mont / Kaban / Ceket Fermuarı Değişimi', 300]],
    steps: [STEP_PHOTO, STEP_BRING, ['Fermuar Seçilir ve Takılır', 'Yeni fermuar kıyafetin rengine ve kumaş ağırlığına göre seçilir. Normal işte aynı gün, acilde 1–2 saat.'], STEP_DONE],
    faq: [
      ['Fermuar değişimi ne kadar?', "Fermuar değişimi ₺300'den başlar. Net fiyat kıyafete ve fermuarın türüne göre, fotoğrafla WhatsApp'tan söylenir."],
      ['Pantolon fermuarı değişiyor mu?', "Evet. Pantolon fermuarı değişimi ₺300'den başlar."],
      ['Mont, kaban ve ceket fermuarı değişiyor mu?', "Evet. Mont, kaban ve ceket fermuarı değişimi ₺300'den başlar."],
      ['Fermuar tamir mi edilir, değişir mi?', 'Fermuarın durumuna göre tamir ya da değişim yapılır; hangisinin gerektiği fotoğraftan değerlendirilir.'],
      ['Fermuar değişimi ne kadar sürer?', 'Normal işler aynı gün teslim edilir; acil işler 1–2 saatte tamamlanır.'],
      HOME,
    ],
  },
  ceket: {
    short: "Ceket kol kısaltma ₺400'den, boy kısaltma ₺400'den, daraltma ₺400'den; fermuar değişimi ₺300'den başlar. Net fiyat fotoğrafa göre söylenir.",
    offers: [['Ceket Kol Kısaltma', 400], ['Ceket Boy Kısaltma', 400], ['Ceket Daraltma', 400], ['Ceket Fermuarı Değişimi', 300]],
    steps: [STEP_PHOTO, STEP_BRING, ['Ölçü ve Dikiş', 'Ölçü ceket üzerinizdeyken işaretlenir; işlem yapılır. Teslim süresini fotoğrafı görünce söyleriz.'], STEP_DONE],
    faq: [
      ['Ceket tamiri ve tadilatı ne kadar?', "Ceket kol kısaltma, boy kısaltma ve daraltma ₺400'den, fermuar değişimi ₺300'den başlar. Net fiyat fotoğrafla WhatsApp'tan söylenir."],
      ['Ceket kolu kısaltılır mı?', "Evet. Kol boyu ceket üzerinizdeyken işaretlenir; ceket kol kısaltma ₺400'den başlar."],
      ['Ceket daraltma yapılıyor mu?', "Evet. Bay ve bayan ceketlerde beden ve kol daraltma ₺400'den başlar; yapılabilecek işlem kumaşa ve astara göre fotoğraftan değerlendirilir."],
      ['Deri ceket tadilatı yapılıyor mu?', "Evet, deri ceket onarım ve tadilatı yapılır; ₺400'den başlar."],
      HOME,
    ],
  },
  pantolon: {
    short: "Pantolon paça kısaltma ₺200'den, pantolon daraltma ve bel daraltma ₺200'den, fermuar değişimi ₺300'den başlar; normal işler aynı gün, acil işler 1–2 saatte teslim edilir.",
    offers: [['Pantolon Paça Kısaltma', 200], ['Pantolon Daraltma', 200], ['Pantolon Bel Daraltma', 200], ['Pantolon Fermuarı Değişimi', 300]],
    steps: [STEP_PHOTO, STEP_BRING, ['Ölçü ve Dikiş', 'Pantolon ayakta, giyeceğiniz ayakkabıyla denenir ve işaretlenir. Normal işte aynı gün, acilde 1–2 saat.'], STEP_DONE],
    faq: [
      ['Pantolon tadilatı ne kadar?', "Paça kısaltma, pantolon daraltma ve bel daraltma ₺200'den, fermuar değişimi ₺300'den başlar. Net fiyat fotoğrafla WhatsApp'tan söylenir."],
      ['Pantolon paça kısaltma yapılıyor mu?', "Evet. Kumaş pantolon, takım pantolonu ve kotta paça kısaltma ₺200'den başlar."],
      ['Pantolon daraltma ve bel daraltma yapılıyor mu?', "Evet. Pantolon daraltma ve bel daraltma ₺200'den başlar; pens ve boy kısaltma için fiyat fotoğrafa göre söylenir."],
      ['Pantolon fermuarı değişiyor mu?', "Evet. Pantolon fermuarı değişimi ₺300'den başlar."],
      ['Pantolon tadilatı ne kadar sürer?', 'Normal işler aynı gün teslim edilir; acil işler 1–2 saatte tamamlanır.'],
      HOME,
    ],
  },
};
