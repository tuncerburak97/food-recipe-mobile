/**
 * The cooking profile: the "Bilgiler ve tercihler" screen, the answers of every question (also shown
 * in onboarding and in Profil) and the fun title given at the end of onboarding.
 */
export default {
  title: 'Bilgiler ve tercihler',
  loading: 'Bilgilerin yükleniyor',
  intro: 'Tarifler bu bilgilere göre hazırlanır. Değiştirdiğin bilgiler bir sonraki tariften itibaren geçerli olur.',
  name: 'Adın',
  dislikes: 'Sevmediğin malzemeler',
  /** The limit of a question, next to its title. */
  upTo: (n: number) => `En fazla ${n}`,
  noChanges: 'Değişiklik yok',

  household: {
    solo: 'Sadece kendim',
    couple: 'İki kişiyiz',
    family: 'Aile sofrası',
    crowd: 'Kalabalığız',
  },
  /** Also used alone, e.g. "2 kişi · Vejetaryen" in Profil and "Porsiyonlar 2 kişi için ayarlanıyor". */
  householdHint: {
    solo: '1 kişi',
    couple: '2 kişi',
    family: '3–4 kişi',
    crowd: '5+ kişi',
  },

  frequency: {
    rarely: 'Ara sıra',
    weekly: 'Haftada birkaç kez',
    most_days: 'Neredeyse her gün',
    daily: 'Her gün',
  },

  skill: {
    beginner: 'Yeni başlıyorum',
    home: 'Ev yemeklerini yaparım',
    confident: 'Deneyimliyim',
    chef: 'Çok deneyimliyim',
  },
  skillHint: {
    beginner: 'Basit ve adım adım tarifler',
    home: 'Günlük yemeklerde rahatım',
    confident: 'Yeni teknikleri denerim',
    chef: 'Zorlu tariflerden çekinmem',
  },

  minutes: {
    m15: '15 dakika',
    m30: '30 dakika',
    m45: '45 dakika',
    m60: '1 saat ve üstü',
  },

  diet: {
    vegetarian: 'Vejetaryen',
    vegan: 'Vegan',
    pescatarian: 'Pesketaryen',
    halal: 'Helal',
    gluten_free: 'Glutensiz',
    dairy_free: 'Laktozsuz',
    low_carb: 'Düşük karbonhidrat',
    high_protein: 'Yüksek protein',
  },

  allergy: {
    nuts: 'Kuruyemiş',
    peanuts: 'Yer fıstığı',
    dairy: 'Süt ürünleri',
    egg: 'Yumurta',
    seafood: 'Deniz ürünleri',
    gluten: 'Gluten',
    sesame: 'Susam',
    soy: 'Soya',
  },

  /**
   * Common dislikes offered as quick picks; the user can also type their own. Every language lists
   * the same ingredients in the same order: a pick saved in one language is found by its place.
   */
  dislikeSuggestions: ['Mantar', 'Patlıcan', 'Kişniş', 'Zeytin', 'Sakatat', 'Bamya', 'Kereviz', 'Soğan', 'Sarımsak', 'Acı biber', 'Ciğer', 'Brokoli'],

  cuisine: {
    turkish: 'Türk ev yemekleri',
    mediterranean: 'Akdeniz',
    italian: 'İtalyan',
    asian: 'Uzak Doğu',
    mexican: 'Meksika',
    indian: 'Hint',
    middle_eastern: 'Orta Doğu',
    french: 'Fransız',
    street: 'Sokak lezzetleri',
  },

  spice: {
    none: 'Acısız',
    mild: 'Az acı',
    medium: 'Orta acı',
    hot: 'Bol acı',
  },

  equipment: {
    oven: 'Fırın',
    airfryer: 'Airfryer',
    microwave: 'Mikrodalga',
    blender: 'Blender',
    mixer: 'Mikser',
    pressure_cooker: 'Düdüklü tencere',
    grill: 'Izgara / mangal',
    cast_iron: 'Döküm tava',
  },

  goal: {
    quick: 'Pratik ve hızlı',
    healthy: 'Sağlıklı beslenmek',
    budget: 'Bütçe dostu',
    explore: 'Yeni tatlar keşfetmek',
    lose_weight: 'Kilo vermek',
    build_muscle: 'Kas yapmak',
    less_waste: 'İsrafı azaltmak',
    family: 'Aile için yemek',
  },

  budget: {
    low: 'Ekonomik',
    medium: 'Dengeli',
    high: 'Esnek',
  },
  budgetHint: {
    low: 'Uygun fiyatlı malzemeler',
    medium: 'Fiyat ve lezzet dengesi',
    high: 'Kaliteli malzemeye öncelik',
  },

  /** A playful title from the answers, shown at the end of onboarding, and the line under it. */
  persona: {
    explorer: { title: 'Gurme Kaşif', line: 'Yeni tatların peşindesin; sana cesur ama yapılabilir tarifler getireceğiz.' },
    protein: { title: 'Protein Avcısı', line: 'Doyurucu, proteini bol ve pratik tabaklar seni bekliyor.' },
    light: { title: 'Hafif ve Lezzetli', line: 'Sağlıklı ama asla sıkıcı olmayan tarifler hazırlayacağız.' },
    host: { title: 'Sofra Kurucu', line: 'Kalabalık sofralar için herkesin seveceği tarifler senden.' },
    thrifty: { title: 'Akıllı Mutfak Ustası', line: 'Elindekini en iyi şekilde değerlendiren, cebi yormayan tarifler.' },
    quick: { title: 'Pratik Lezzet Avcısı', line: 'Az zamanda çok lezzet: hızlı, tek tavalık tarifler senin için.' },
    beginner: { title: 'Mutfağın Yeni Yıldızı', line: 'Adım adım, korkmadan; ilk tariflerin harika olacak.' },
    home: { title: 'Ev Lezzetleri Sever', line: 'Sıcacık, tanıdık ama her seferinde biraz farklı tarifler.' },
  },
};
