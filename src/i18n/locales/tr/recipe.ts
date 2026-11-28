/**
 * A recipe on screen: the detail page and its parts (ingredients, method, tips, the video player,
 * the pantry bar), a recipe opened from a shared link, and sharing one. Turkish is the source;
 * `en/recipe.ts` has to match its shape.
 */
export default {
  loading: 'Tarif yükleniyor',

  tabs: {
    label: 'Tarif bölümü',
    ingredients: 'Malzemeler',
    method: 'Yapılışı',
    tips: 'İpuçları',
  },

  madeForYou: 'Sana özel',
  madeForYouLine: 'Sana özel hazırlandı',
  inMyRecipes: 'Tariflerimde',

  servingsQuestion: 'Kaç kişilik?',
  /** Spoken with the number in the stepper: "4 kişilik". */
  servingsUnit: 'kişilik',
  /** Under the number in the stepper. */
  people: (n: number) => 'kişi',
  tickHint: 'Hazırladığın malzemeye dokunup işaretleyebilirsin',
  stepsLine: (n: number) => `${n} adım · “Pişirmeye başla” ile adım adım ilerleyebilirsin`,

  /** "Sana göre uyarlandı: sütsüz". */
  adapted: (note?: string | null) => (note ? `Sana göre uyarlandı: ${note}` : 'Sana göre uyarlandı'),
  original: 'Orijinal',
  reset: {
    title: 'Orijinal tarife dön',
    message: 'Sana göre yaptığın değişiklikler silinecek.',
    confirm: 'Orijinale dön',
  },
  remove: {
    title: 'Tariflerimden çıkar',
    message: (title: string) => `“${title}” tariflerinden çıkarılsın mı?`,
  },
  /** "Videoyu Instagram’da aç". */
  openVideoIn: (place: string) => `Videoyu ${place}’da aç`,
  moreOptions: 'Diğer seçenekler',
  saveToMine: 'Tariflerime kaydet',

  askChef: 'Yapay Zeka Şefi’ne sor',
  askChefHint: 'Eksik malzeme, porsiyon, süre… Tarifi sana göre uyarlar.',
  ask: 'Sor',
  startCooking: 'Pişirmeye başla',

  imagePending: 'Görsel hazırlanıyor',

  chefNote: {
    anotherStarted: 'Yeni tarif hazırlanıyor',
    fromYours: 'Elindekilerden',
    extra: 'Ek olarak',
    noExtra: 'Gerekmiyor, elindekiler yetiyor',
    another: 'Başka bir tarif öner',
    perServing: 'Porsiyon başına, yaklaşık',
    calories: 'Kalori',
    protein: 'Protein',
    carbs: 'Karb.',
    fat: 'Yağ',
  },

  ingredient: {
    /** After the cook's own note on an ingredient, in the recipe's language. */
    optional: 'isteğe bağlı',
    /** After an ingredient that is in the user's pantry. */
    atHome: 'evde',
  },

  journal: {
    nextTime: 'Bir dahaki sefere',
    nextTimeNote: (note: string) => `Bir dahaki sefere: ${note}`,
    lastTime: (verdict: string) => `Son seferinde: ${verdict}`,
    hint: 'Bu tarifi pişirdiğin zamanları açar',
  },

  kitchen: {
    checkFailed: 'Dolabın kontrol edilemedi',
    addedOne: (name: string) => `${name} listene eklendi`,
    addedMany: (n: number) => `${n} malzeme listene eklendi`,
    openList: 'Listeyi aç',
    whatsHome: 'Evde neler var?',
    whatsHomeHint: 'Dolabına bir kez ekle, her tarifte neyin eksik olduğunu gösterelim.',
    fillPantry: 'Dolabımı doldur',
    addAll: 'Hepsini listeye ekle',
    allHome: 'Hepsi dolabında',
    allHomeHint: 'Bu tarif için eksik malzemen yok.',
    missing: (n: number) => `${n} malzeme eksik`,
    onList: 'Eksikler alışveriş listende',
    addMissing: 'Eksikleri listeye ekle',
  },

  /** Labels of the strip of key facts under the title. */
  meta: {
    time: 'Süre',
    difficulty: 'Zorluk',
    servings: 'Kişi',
    cuisine: 'Mutfak',
    kind: 'Tür',
  },

  notes: {
    estimated: '≈ işaretli süre ve porsiyonlar videoda yazmadığı için tahminidir.',
    equipment: 'Gerekenler',
    goodToKnow: 'Bilmen gerekenler',
  },

  /** In place of the recipe when the free recipes are used up. */
  lock: {
    fallbackTitle: 'Bugünlük tarif hakkın doldu',
    fallbackSubtitle: 'Yarın yeniden açılır.',
    openedAll: (limit: number) => `Ücretsiz ${limit} tarifin hepsini açtın`,
    openedToday: (limit: number) => `Bugün ${limit} tarif açtın · Gece yarısı yenilenir`,
    goPremium: 'Premium’a geç',
    signInUnlimited: 'Giriş yap, sınırsız aç',
    signInMore: (perDay: number) => `Giriş yap, günde ${perDay} tarif aç`,
  },

  source: {
    hint: 'Bu hesabın tariflerini açar',
  },

  steps: {
    /** Spoken before a step's text: "Adım 3". */
    step: (n: number) => `Adım ${n}`,
    /** Where the step is said in the video: "Videoda 0:12". */
    inVideo: (clock: string) => `Videoda ${clock}`,
  },

  voice: {
    /** The teller's name when the user told the recipe themselves, in lowercase. */
    self: 'ben',
    ownRecording: 'Tarifi anlattığın kayıt',
    theirVoice: 'Tarifi onun sesinden dinle',
    recording: 'Tarifin anlatıldığı kayıt',
  },

  video: {
    playLabel: 'Videoyu oynat',
    watchStepLabel: 'Bu adımı videoda izle',
    /** "YouTube’da izle", "Instagram’da izle". */
    watchOn: (place: string) => `${place}’da izle`,
    watchStep: 'Bu adımı izle',
    watch: 'Videoyu izle',
    inFullscreen: 'Video tam ekranda oynuyor',
    unavailable: 'Video şu an oynatılamıyor',
    openIn: (place: string) => `${place}’da aç`,
    fullscreen: 'Tam ekran',
    exitFullscreen: 'Tam ekrandan çık',
    controlsLabel: 'Video. Kontroller için dokun, 5 saniye atlamak için sağa ya da sola iki kez dokun.',
    play: 'Oynat',
    pause: 'Duraklat',
    seek: 'Videoda ilerle',
    rate: (rate: number) => `Oynatma hızı ${rate} kat`,
    mute: 'Sesi kapat',
    unmute: 'Sesi aç',
    back5: '5 saniye geri',
    forward5: '5 saniye ileri',
  },

  /** A recipe opened from a link somebody sent. */
  shared: {
    by: (name: string) => `${name} seninle paylaştı`,
    withYou: 'Seninle paylaşıldı',
    openInMine: 'Defterimde aç',
    addToMine: 'Defterime ekle',
  },

  /** Sharing a recipe as a link needs an account. */
  share: {
    title: 'Tarifi linkle paylaş',
    message: 'Giriş yaparsan tarifini tek linkle gönderirsin; açan kişi tek dokunuşla kendi defterine ekler.',
    videoOnly: 'Sadece videoyu gönder',
  },
};
