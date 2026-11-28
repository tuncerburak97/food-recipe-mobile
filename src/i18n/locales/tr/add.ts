/**
 * Adding a recipe: the chooser behind the tab bar's "Ekle", the three steps from a video link to a
 * saved recipe, and a video shared into the app. Turkish is the source; `en/add.ts` has to match
 * its shape.
 */
export default {
  /** The chooser: three ways to get a new recipe. */
  create: {
    title: 'Yeni tarif',
    subtitle: 'Nasıl başlamak istersin?',
    chefTitle: 'Elimdekilerle tarif hazırla',
    chefDescription: 'Evdeki malzemeleri seç, birkaç kısa soruyu cevapla; sana uygun tarif hazırlansın.',
    videoTitle: 'Instagram ya da YouTube videosundan ekle',
    videoDescription: 'Yemek videosunun linkini yapıştır; malzemeler ve adımlar düzenli bir tarife dönüşsün.',
    voiceTitle: 'Sesle anlat',
    voiceDescription: 'Annenin, anneannenin tarifini kaydet, biz yazıya dökelim.',
    tip: 'İpucu: Instagram’da ya da YouTube’da bir videoyu Paylaş menüsünden “Tarif Defteri”ne gönderirsen link kendiliğinden gelir.',
  },

  title: 'Videodan tarif',
  /** Names of the three steps, in order. */
  steps: ['Link', 'Video', 'Tarif'],

  link: {
    title: 'Videonun linkini ekle',
    intro: 'Instagram’da ya da YouTube’da beğendiğin yemek videosunun linkini kopyala, sonra aşağıdaki butona dokun.',
    paste: 'Linki yapıştır',
    pasteFailed: 'Kopyaladığın şey bir Instagram ya da YouTube linki değil. Önce videonun linkini kopyala.',
    or: 'ya da',
    typeLabel: 'Linki kendin yaz',
    invalid: 'Bu bir Instagram ya da YouTube video linki değil. Örnek: instagram.com/reel/…',
    continue: 'Bu linkle devam et',
    tryAnother: 'Başka link dene',
  },

  guide: {
    title: 'Link nasıl kopyalanır?',
    steps: [
      'Instagram’da ya da YouTube’da yemek videosunu aç.',
      'Videonun altındaki uçak (Paylaş) simgesine dokun.',
      '“Bağlantıyı kopyala”ya dokun ve buraya dön.',
    ],
    shortcut: 'Daha kısası: Instagram’da ya da YouTube’da Paylaş menüsünden “Tarif Defteri”ni seçersen link kendiliğinden gelir.',
  },

  /** The video that was found. */
  reel: {
    note: 'Tarif, videoda anlatılanlardan ve açıklamasından hazırlanır.',
    prepare: 'Tarifi hazırla',
    fetching: 'Video getiriliyor',
    fetchingLine: 'Video getiriliyor…',
    /** Spoken for who posted the video. */
    ownerLabel: (name: string, username: string, verified: boolean) => `Paylaşan: ${name}${verified ? ', onaylı hesap' : ''}, @${username}`,
    caption: 'Video açıklaması',
    showMore: 'Devamını göster',
    showLess: 'Daha az göster',
    expandHint: 'Açıklamanın tamamını gösterir',
    collapseHint: 'Açıklamayı kısaltır',
  },

  /** While the AI writes the recipe. */
  loader: {
    title: 'Tarifin hazırlanıyor',
    messages: [
      'Videonun açıklaması okunuyor…',
      'Malzemeler ayıklanıyor…',
      'Ölçüler düzenleniyor…',
      'Adımlar sıraya diziliyor…',
      'Pişirme süresi hesaplanıyor…',
    ],
    listening: 'Videoda anlatılanlar dinleniyor…',
    hint: 'Genelde 10-20 saniye sürer',
    hintListening: 'Genelde 15-30 saniye sürer',
  },

  /** The recipe that came out, before saving. */
  result: {
    backToVideo: 'Videoya dön',
    noRecipeTitle: 'Bu videoda tarif yok',
    noRecipeMessage: 'Videonun açıklamasında malzeme ya da yapılış bulunamadı. Tarifi açıklamaya yazılmış bir video dene.',
    ready: 'Tarifin hazır',
    ingredients: 'Malzemeler',
    andMore: (n: number) => `ve ${n} malzeme daha`,
    stepsNote: (n: number) => `Yapılışı ${n} adım. Kaydedince tarifin tamamını görebilirsin.`,
    save: 'Tariflerime kaydet',
    prepareAgain: 'Tekrar hazırla',
  },

  /** A video shared from Instagram or YouTube: it is saved in the background. */
  importing: {
    sending: 'Tarif alınıyor',
    oneSecond: 'Bir saniye…',
    accepted: 'Alındı, tarif defterine ekleniyor',
    goBackPush: (source: string) => `${source}’a dönebilirsin. Hazır olunca bildirim göndereceğiz.`,
    goBackInbox: (source: string) => `${source}’a dönebilirsin. Hazır olunca Gelenler’de göreceksin.`,
    backTo: (source: string) => `${source}’a dön`,
    waitHere: 'Burada bekle',
    addByHand: 'Elle ekle',
  },
};
