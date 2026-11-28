/**
 * The welcome ("Uygulamayı tanı"). The wording of its pages comes from the server; here are the
 * texts around them and the sample content of the still illustrations (made-up recipes, a made-up
 * account), which should read like real content of the app in each language.
 */
export default {
  closeHint: 'Tanıtımı kapatır',
  /** Read aloud for the page dots (also under the share guide). */
  page: (page: number, count: number) => `Sayfa ${page} / ${count}`,

  art: {
    pantry: {
      title: 'Elindekiler',
      count: '3 malzeme',
      items: ['Kabak', 'Yumurta', 'Beyaz peynir'],
      recipe: 'Peynirli Kabak Yatağında Yumurta',
      meta: '30 dk · 2 kişilik · Kolay',
      tag: 'Alerjilerine uygun',
    },
    video: {
      recipe: 'Fırında Sebzeli Köfte',
      /** Name and amount. */
      ingredients: [
        ['Kıyma', '500 g'],
        ['Patates', '2 adet'],
        ['Soğan', '1 adet'],
      ],
      meta: '6 adım · 45 dk',
    },
    chef: {
      ask: 'Zeynep’in Mutfağı tariflerini getir',
      name: 'Zeynep’in Mutfağı',
      initials: 'ZM',
      count: '24 tarif',
      recipes: [
        { title: 'Fırında Tavuk But', meta: '50 dk · 4 kişilik' },
        { title: 'Közlenmiş Biberli Makarna', meta: '25 dk · 2 kişilik' },
      ],
    },
    cook: {
      step: 'Adım 3 / 6',
      section: 'Sos',
      text: 'Sosu kısık ateşte 12 dakika pişir.',
      alarm: 'Süre dolunca alarm çalar',
    },
    book: {
      recipes: [
        { title: 'Tavuk Tikka Masala', meta: '40 dk · 4 kişilik' },
        { title: 'Limonlu Avokado Tost', meta: '10 dk · 1 kişilik' },
      ],
      question: 'Krema yerine ne kullanabilirim?',
      answer: 'Süzme yoğurt kullanabilirsin; ocaktan alınca ekle.',
    },
  },
};
