/**
 * Premium: the paywall, the offer sheet and the line about today's allowance on Home. Most of their
 * wording comes from the server; what is here is what the app says itself, and the app's own texts
 * for the time before the server answered (`defaults`).
 */
export default {
  goPremium: 'Premium’a geç',
  goPremiumHint: 'Sınırsız tarif ve video',

  /** A member who opens the paywall. */
  member: {
    title: 'Premium üyesin',
    text: 'Tüm tarifler, videolar ve Yapay Zeka Şefi sınırsız açık. Afiyet olsun.',
  },

  /** A guest at a limit can get more for free by signing in. */
  signInFirst: {
    label: 'Giriş yap, ücretsiz daha fazlasını aç',
    title: 'Önce ücretsiz dene: giriş yap',
    unlimited: 'Üyelere bu özellik sınırsız.',
    perDay: (n: number) => `Üyeler günde ${n} hak kullanır. Kart gerekmez.`,
  },

  plans: {
    notInBuild: 'Satın alma bu sürümde henüz açık değil. Uygulamayı güncellediğinde planlar burada görünür.',
    comingSoon: 'Planlar çok yakında burada olacak.',
    loadFailed: 'Planlar şu an yüklenemedi. İnternet bağlantını kontrol edip tekrar dener misin?',
    /** On a plan that starts with a free trial. */
    trial: (days: number) => `İlk ${days} gün ücretsiz`,
  },

  links: {
    restore: 'Geri yükle',
    restoreLabel: 'Satın alımları geri yükle',
    terms: 'Kullanım koşulları',
    privacy: 'Gizlilik',
  },

  purchase: {
    pendingTitle: 'Satın alman onay bekliyor',
    pendingMessage: 'Onaylandığında Premium kendiliğinden açılır.',
    doneTitle: 'Premium açıldı',
    doneMessage: 'Artık sınır yok. Afiyet olsun.',
    failedTitle: 'Satın alma tamamlanamadı',
    tryAgain: 'Tekrar dener misin?',
    /** Why the store refused, by its error. */
    errors: {
      network: 'İnternet bağlantını kontrol edip tekrar dener misin?',
      notAllowed: 'Bu cihazda satın alma kapalı. Ekran Süresi ya da ebeveyn denetimi ayarlarına bakabilirsin.',
      store: 'Mağaza şu an yanıt vermiyor. Birazdan tekrar dener misin?',
      productUnavailable: 'Bu plan şu an satın alınamıyor. Birazdan tekrar dener misin?',
      other: 'Satın alma tamamlanamadı. Senden ücret alınmadı; tekrar deneyebilirsin.',
    },
  },

  restore: {
    unavailableTitle: 'Şu an geri yüklenemiyor',
    unavailableMessage: 'Satın alma bu sürümde henüz açık değil.',
    done: 'Premium geri yüklendi',
    notFoundTitle: 'Aktif abonelik bulunamadı',
    notFoundMessage: 'Bu mağaza hesabıyla alınmış geçerli bir abonelik görünmüyor.',
    failedTitle: 'Geri yüklenemedi',
    failedMessage: 'Birazdan tekrar dener misin?',
  },

  /** The line on Home once today's recipes run low. */
  strip: {
    usedUp: 'Bugünlük tarif hakkın doldu',
    left: (n: number) => `Bugün ${n} tarif hakkın kaldı`,
    unlimited: 'Premium ile sınırsız aç',
  },

  /**
   * The app's own texts for what the server normally words (see `defaultConfig` in lib/access):
   * used before it answered and when it cannot be reached. "{days}" is filled in by the app.
   */
  defaults: {
    title: 'Tarif Defteri Premium',
    cta: 'Premium’a geç',
    ctaTrial: '{days} gün ücretsiz dene',
    freeCta: 'Ücretsiz devam et',
    laterCta: 'Şimdilik kalsın',
    plansCta: 'Tüm planları gör',

    /** The "try it with a sample video" step of onboarding. */
    demo: {
      title: 'Şimdi sihri kendin gör',
      subtitle: 'Instagram’dan ya da YouTube’dan bir yemek videosu seç. Malzemeleri ve adımlarıyla tarife dönüşmesini izle.',
      cta: 'Bu videoyu tarife çevir',
      skip: 'Şimdilik geç',
      doneCta: 'Harika, mutfağımı hazırla',
    },

    /** The short welcome after onboarding, one entry per page. */
    welcome: {
      video: {
        kicker: 'Instagram’dan tarife',
        title: 'Beğendiğin videoyu tarife çevir',
        steps: [
          'Instagram’da videonun paylaş simgesine dokun, “Bağlantıyı kopyala”yı seç.',
          'Tarif Defteri’ne dön ve ana sayfadaki “Yapıştır”a dokun.',
          'Malzemeler ve adımlar hazır. Adım adım pişir.',
        ],
      },
      chef: {
        kicker: 'Sevdiğin şefler',
        title: 'En sevdiğin şeflere ulaş',
        text: 'Yapay Zeka Şefi’ne şefin adını yaz; tariflerini önüne getirsin, beğendiğini defterine ekle.',
      },
      pantry: {
        kicker: 'Malzemeden tarife',
        title: 'Malzemeyi söyle, tarifini yapalım',
        text: 'Evde ne varsa yaz ya da sesle söyle. Yapay Zeka Şefi sana uygun bir tarif yazsın.',
      },
      cta: 'Başlayalım',
    },
  },
};
