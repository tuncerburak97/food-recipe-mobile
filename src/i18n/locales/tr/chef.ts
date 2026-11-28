/** "Elimdekilerle tarif": the wizard where the AI chef writes a recipe from what the user has. */
export default {
  flow: 'Elimdekilerle tarif',
  create: 'Tarifimi oluştur',

  headings: {
    ingredients: { title: 'Elinde neler var?', subtitle: 'Yaz ya da aşağıdan seç. Tuz, yağ, su gibi temel şeyleri yazmana gerek yok.' },
    meal: { title: 'Hangi öğün için?', subtitle: 'Tarifi öğüne göre hazırlayalım.' },
    taste: { title: 'Tatlı mı, tuzlu mu?', subtitle: 'Canın hangisini çekiyor?' },
    goal: { title: 'Bu tarif nasıl olsun?', subtitle: 'Diyette, sporda ya da sadece keyif için; sana göre hazırlayalım.' },
    mood: { title: 'Canın ne çekiyor?', subtitle: 'Bugünkü ruh haline göre bir tarif.' },
    amount: { title: 'Kaç kişi, ne kadar vakit?', subtitle: 'Ölçüleri, adımları ve uğraşı buna göre ayarlayacağız.' },
    extras: { title: 'Son bir şey', subtitle: 'İki kısa soru daha. Notu boş bırakabilirsin.' },
  },

  /** The line above the "Devam" button. */
  summary: {
    selected: (n: number) => `${n} malzeme seçili`,
    needOne: 'Devam etmek için en az bir malzeme ekle',
    willNotify: 'Tarif hazır olunca sana haber vereceğiz.',
  },
  started: { title: 'Tarifin hazırlanıyor', message: 'Hazır olunca haber vereceğiz. Bu sırada uygulamayı kullanabilirsin.' },

  ingredients: {
    inputLabel: 'Malzeme yaz',
    placeholder: 'ör. tavuk, kabak, yoğurt',
    help: 'Birden fazlasını virgülle ayırarak yazabilirsin.',
    add: 'Malzemeyi ekle',
    fromPantry: (n: number) => `Dolabımdan ekle · ${n}`,
    pantryAdded: 'Dolabındakiler eklendi',
    pantryHint: 'Dolabım’daki malzemeleri listeye ekler',
    quickPick: 'Hızlı seç',
    yours: (n: number) => `Eklediklerin · ${n}`,
  },

  /** Common things people have at home, as quick picks (also on "Dolabım"). */
  picks: [
    'Yumurta',
    'Domates',
    'Soğan',
    'Patates',
    'Tavuk',
    'Kıyma',
    'Peynir',
    'Yoğurt',
    'Makarna',
    'Pirinç',
    'Biber',
    'Kabak',
    'Ispanak',
    'Mercimek',
    'Nohut',
    'Havuç',
    'Mantar',
    'Limon',
    'Sarımsak',
    'Ton balığı',
    'Ekmek',
    'Un',
    'Süt',
    'Muz',
  ],

  meals: {
    breakfast: 'Kahvaltı',
    lunch: 'Öğle yemeği',
    dinner: 'Akşam yemeği',
    snack: 'Atıştırmalık',
    dessert: 'Tatlı',
    any: 'Fark etmez',
  },
  tastes: {
    savory: { label: 'Tuzlu', hint: 'Yemek, kahvaltılık, atıştırmalık' },
    sweet: { label: 'Tatlı', hint: 'Tatlı, tatlı kahvaltılık, ara öğün' },
    any: { label: 'Fark etmez' },
  },
  goals: {
    indulgent: { label: 'Keyif için', hint: 'Lezzet öncelikli, kendimi şımartmak istiyorum' },
    balanced: { label: 'Dengeli', hint: 'Her gün yenecek, sağlıklı bir tabak' },
    light: { label: 'Hafif, düşük kalorili', hint: 'Diyetteyim ya da kalorimi izliyorum' },
    high_protein: { label: 'Yüksek proteinli', hint: 'Spor yapıyorum, protein önemli' },
    any: { label: 'Fark etmez' },
  },
  calories: {
    title: 'Porsiyon başına en fazla',
    about: (kcal: number) => `≈ ${kcal} kcal`,
    none: 'Sınır yok',
  },
  moods: {
    hearty: { label: 'Doyurucu', hint: 'Karnım çok aç' },
    comfort: { label: 'Ev sıcaklığında', hint: 'Anne yemeği gibi' },
    light: { label: 'Ferah', hint: 'İçimi şişirmesin' },
    surprise: { label: 'Şaşırt beni', hint: 'Aklıma gelmeyecek bir şey' },
    any: { label: 'Fark etmez' },
  },
  servings: {
    title: 'Kaç kişilik?',
    hint: 'Ölçüler buna göre ayarlanır',
    /** Read out after the number: "4 kişilik". */
    unit: (_n: number) => 'kişilik',
    /** Shown after the number: "4 kişi". */
    suffix: (_n: number) => 'kişi',
  },
  time: {
    title: 'Ne kadar vaktin var?',
    any: 'Fark etmez',
  },
  efforts: {
    title: 'Ne kadar uğraşalım?',
    quick: { label: 'Çok pratik', hint: 'Az adım, az bulaşık' },
    normal: { label: 'Normal' },
    project: { label: 'Uğraşmaya hazırım', hint: 'Bugün mutfakta vakit geçirmek istiyorum' },
  },
  pantryModes: {
    title: 'Eksik malzeme eklenebilir mi?',
    strict: { label: 'Sadece bunlar', hint: 'Tuz, yağ, baharat dışında ekleme yok' },
    flexible: { label: 'Birkaç temel şey eklenebilir', hint: 'Soğan, sarımsak, salça gibi 1–3 şey' },
    shopping: { label: 'Markete uğrayabilirim', hint: 'Lezzet için birkaç malzeme alırım' },
  },
  note: {
    label: 'Eklemek istediğin bir not (isteğe bağlı)',
    placeholder: 'ör. tek tava olsun, çocuklar da yiyecek',
    quickAdd: 'Hızlı ekle',
    /** Quick notes to the chef; a tap adds one to the note (in lowercase) or takes it out. */
    ideas: ['Tek tava olsun', 'Az bulaşık', 'Çocuklar da yiyecek', 'Misafir gelecek', 'Ertesi güne de kalsın', 'Diyetteyim'],
  },
};
