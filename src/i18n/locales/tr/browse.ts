/**
 * The tab bar, the shared UI kit (components/ui), and the screens that list things: search,
 * "Tariflerim", the accounts and the notifications. Turkish is the source; `en/browse.ts` has to
 * match its shape.
 */
export default {
  tabs: {
    home: 'Ana sayfa',
    search: 'Ara',
    myRecipes: 'Tariflerim',
    profile: 'Profil',
    add: 'Ekle',
    addLabel: 'Tarif ekle',
    addHint: 'Elindekilerle ya da bir videodan tarif ekler',
  },

  /** Texts the UI kit says by itself. */
  ui: {
    loading: 'Yükleniyor',
    searchPlaceholder: 'Tarif ya da malzeme ara',
    clearSearch: 'Aramayı temizle',
    /** Spoken for a chip with an ×: "Domates, çıkar". */
    chipRemove: (label: string) => `${label}, çıkar`,
    /** Spoken for a button with a count on it: "Bildirimler, 2 yeni". */
    badgeNew: (label: string, n: number) => `${label}, ${n} yeni`,
    previousStep: 'Önceki adım',
    step: (step: number, total: number) => `Adım ${step}/${total}`,
    stepSpoken: (step: number, total: number) => `Adım ${step} / ${total}`,
    stepCompleted: 'tamamlandı',
  },

  /** Recipes prepared in the background: the toast, Home's row and the notifications. */
  jobs: {
    ready: 'Tarifin hazır',
    preparing: 'Tarifin hazırlanıyor',
    failed: 'Tarif hazırlanamadı',
    willNotify: 'Hazır olunca haber vereceğiz.',
    open: 'Aç',
    see: 'Gör',
  },

  addFromVideo: 'Videodan tarif ekle',
  whatIHave: 'Elimde ne var?',
  noRecipeFound: 'Tarif bulunamadı',
  openRecipeHint: 'Tarifi açar',

  search: {
    title: 'Tarif ara',
    subtitle: 'Yemek, malzeme ya da hesap adıyla bul',
    subtitleCount: (n: number) => `${n} tarif arasında ara`,
    placeholder: 'Yemek, malzeme ya da @hesap ara',
    askChef: (query: string) => `“${query}” için Yapay Zeka Şefi’ne sor`,
    allCategories: 'Tümü',
    noMatch: 'Başka bir kelime ya da malzeme dene.',
    noMatchFiltered: 'Başka bir kelime dene ya da filtreleri kaldır.',
    clearFilters: 'Filtreleri temizle',
    emptyTitle: 'Henüz tarif yok',
    emptyMessage: 'Instagram’da ya da YouTube’da beğendiğin bir yemek videosunu ekle, tarifi burada bulursun.',
  },

  myRecipes: {
    title: 'Tariflerim',
    subtitle: 'Kaydettiklerin ve hazırladıkların',
    subtitleCount: (n: number) => `Toplam ${n} tarif`,
    sectionLabel: 'Tariflerim bölümü',
    saved: 'Kaydettiklerim',
    made: 'Hazırladıklarım',
    searchSaved: 'Kaydettiklerimde ara',
    searchMade: 'Hazırladıklarımda ara',
    noMatchSaved: 'Kaydettiklerinde bu kelime geçmiyor. Başka bir kelime dene.',
    noMatchMade: 'Hazırladıklarında bu kelime geçmiyor. Başka bir kelime dene.',
    emptySavedTitle: 'Kaydettiğin tarif yok',
    emptySavedMessage: 'Instagram’da ya da YouTube’da beğendiğin bir yemek videosunu ekle, tarifi burada dursun.',
    emptyMadeTitle: 'Henüz hazırladığın tarif yok',
    emptyMadeMessage: 'Elindeki malzemeleri yaz, sana uygun bir tarif hazırlayalım.',
  },

  creators: {
    title: 'Hesaplar',
    subtitle: 'Tariflerin geldiği hesaplar',
    subtitleCount: (n: number) => `Tariflerin geldiği ${n} hesap`,
    searchPlaceholder: 'Hesap ara',
    notFoundTitle: 'Hesap bulunamadı',
    notFoundMessage: 'Başka bir isim ya da @kullanıcı adı dene.',
    emptyTitle: 'Henüz hesap yok',
    emptyMessage: 'Instagram’dan ya da YouTube’dan tarif ekledikçe hesaplar burada listelenir.',
    results: 'Sonuçlar',
    mostFirst: 'En çok tarifi olan önce',
    rowHint: 'Hesabın tariflerini açar',
    /** The word under the figure in a row: "12" over "tarif". */
    recipeWord: (n: number) => 'tarif',
  },

  creator: {
    verified: 'Onaylı hesap',
    verifiedSpoken: 'onaylı hesap',
    /** "Instagram’da aç", "YouTube’da aç". */
    openIn: (place: string) => `${place}’da aç`,
    openInHint: (place: string) => `Hesabın ${place} sayfasını açar`,
    emptyTitle: 'Tarif yok',
    emptyMessage: 'Bu hesaptan henüz kayıtlı tarif yok. Beğendiğin bir videosunu ekleyebilirsin.',
  },

  inbox: {
    title: 'Bildirimler',
    subtitle: 'Hazırladığın tarifler bitince burada görünür.',
    subtitlePreparing: (n: number) => `${n} tarif hazırlanıyor. Hazır olunca burada görünür.`,
    today: 'Bugün',
    yesterday: 'Dün',
    earlier: 'Daha önce',
    emptyTitle: 'Bildirim yok',
    emptyMessage: 'Elindekilerle hazırladığın tarifler bittiğinde burada görünür.',
    /** Under a recipe that is being saved from a video: "Instagram’dan", "YouTube’dan". */
    fromSource: (place: string) => `${place}’dan`,
    addFailed: 'Tarif eklenemedi',
    adding: 'Tarif defterine ekleniyor',
    ready: 'Hazır',
    retryHintVideo: 'Tarifi yeniden eklemeyi dener',
    retryHintChef: 'Aynı malzemelerle tarifi yeniden hazırlar',
    doneSpoken: (title: string, time: string) => `${title}, hazır, ${time}`,
  },
};
