/** The assistant of one recipe (questions, a personal version) and the one-tap adaptations. */
export default {
  loading: 'Tarif yükleniyor',
  loadFailed: { title: 'Tarif açılamadı', message: 'Bağlantını kontrol edip tekrar dene.' },

  intro: {
    title: 'Bu tarifte takıldığın her şeyi sor',
    body: 'Eksik malzeme, porsiyon, süre, saklama… İstersen tarifi senin mutfağına göre uyarlarım.',
  },
  disclaimer: 'Asistan sadece bu tarifle ilgili soruları yanıtlar. Yapay zeka hata yapabilir.',

  /** Ready-made first questions about the recipe; tapping one sends it as the user's message. */
  starters: {
    title: 'Sık sorulanlar',
    /** `name` is the recipe's main ingredient as written, `capitalized` the same with a capital. */
    substitute: (name: { plain: string; capitalized: string }) => `${name.capitalized} yoksa yerine ne kullanabilirim?`,
    missing: 'Bir malzeme eksikse ne yapayım?',
    servings: (n: number) => `${n} kişilik yapacağım, oranlar nasıl olsun?`,
    noOven: 'Fırın yoksa nasıl yaparım?',
    makeAhead: 'Önceden hazırlayabilir miyim?',
    doneness: 'Pişip pişmediğini nasıl anlarım?',
    leftovers: 'Artanı nasıl saklarım?',
    sendsHint: 'Bu soruyu asistana gönderir',
  },

  /** How a screen reader reads a message. */
  bubble: {
    you: (text: string) => `Sen: ${text}`,
    assistant: (text: string) => `Asistan: ${text}`,
    typing: 'Asistan yazıyor',
  },

  composer: {
    placeholder: 'Tarifle ilgili bir şey sor…',
    label: 'Asistana mesaj',
  },

  /** The card with the change the assistant suggests. */
  proposal: {
    pending: 'Tarifinde değişecekler',
    pendingHint: 'Onaylarsan tarifinin sana özel sürümü kaydedilir.',
    applied: 'Tarifine uygulandı',
    appliedHint: 'Bu sürüm sadece senin tarif defterinde. İstediğin zaman orijinaline dönebilirsin.',
    apply: 'Tarifime uygula',
    notNow: 'Şimdilik değil',
    open: 'Tarifimi aç',
  },

  /** "Tek dokunuşla uyarla": the chips on a recipe. */
  adapt: {
    heading: 'Tek dokunuşla uyarla',
    kinds: {
      airfryer: 'Airfryer’a çevir',
      no_oven: 'Fırınsız yap',
      lighter: 'Daha hafif',
      vegetarian: 'Vejetaryen yap',
      vegan: 'Vegan yap',
      quicker: 'Daha pratik',
      kid_friendly: 'Çocuklar için',
    },
    working: 'Uyarlanıyor…',
    rewriting: 'Tarifin yeniden yazılıyor, birkaç saniye sürebilir.',
    replaces: 'Orijinal tarife uygulanır, şimdiki uyarlamanın yerini alır.',
    saved: 'Tariflerine kaydedildi',
    backToPrevious: 'Önceki haline döndü',
    backToOriginal: 'Orijinal tarife dönüldü',
    errors: {
      notPossible: { title: 'Bu tarife uymuyor', message: 'Bu uyarlama bu tarif için uygun değil.' },
      unsafe: { title: 'Uygun bir sürüm çıkmadı', message: 'Alerji ve beslenme tercihlerine uymayan bir şey çıktı, kaydetmedik.' },
      failed: { title: 'Tarif uyarlanamadı', message: 'Yapay zeka şu an tarifi uyarlayamadı.' },
      off: { title: 'Uyarlama şu an kapalı', message: 'Sunucuda yapay zeka ayarlı değil.' },
    },
  },
};
