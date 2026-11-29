/** "Hesap ve üyelik", the sign-in sheet and the "turn notifications on" sheet. */
export default {
  title: 'Hesap ve üyelik',
  loading: 'Hesabın yükleniyor',
  /** "Apple ve Google ile giriş yapıldı". */
  signedInWith: (providers: string[]) => `${providers.join(' ve ')} ile giriş yapıldı`,
  privacy: 'Gizlilik',

  membership: {
    title: 'Üyelik',
    /** After "Premium · " in the row of a subscriber. */
    plans: { monthly: 'Aylık', yearly: 'Yıllık', lifetime: 'Ömür boyu', gift: 'Hediye' },
    manage: 'Yönet',
    noEnd: 'Süresiz',
    grace: 'Ödeme alınamadı. Mağaza tekrar deniyor.',
    trialRenews: (date: string) => `Ücretsiz deneme ${date} tarihinde biter`,
    trialEnds: (date: string) => `Deneme ${date} tarihinde sona erer`,
    renews: (date: string) => `${date} tarihinde yenilenir`,
    ends: (date: string) => `${date} tarihinde sona erer`,
    restore: 'Satın alımları geri yükle',
    restoreHint: 'Daha önce aldıysan buradan geri getir',
  },

  /** Today's allowances of a free user. */
  allowances: {
    title: 'Bugünkü hakların',
    footer: 'Her gece yenilenir. Kendi defterindeki tarifler her zaman açıktır.',
    /** For a guest; `perDay` below zero is unlimited. */
    footerSignIn: (perDay: number) => `Her gece yenilenir. Giriş yapınca günde ${perDay < 0 ? 'sınırsız' : perDay} tarif açabilirsin.`,
    meters: {
      recipe_view: 'Tarif açma',
      import: 'Videodan tarif',
      ai_recipe: 'Yapay Zeka Şefi tarifi',
      ai_chat: 'Yapay Zeka Şefi’ne soru',
    },
    left: (remaining: number, limit: number) => `${remaining} / ${limit} kaldı`,
    totalLeft: (left: number, total: number) => `Toplam ${left} / ${total} hak kaldı`,
  },

  manage: {
    title: 'Hesap',
    signOutHint: 'Tariflerin hesabında durur',
    signOutMessage: 'Tariflerin hesabında durur; tekrar giriş yaptığında geri gelir. Bu telefon yeni bir misafir hesapla devam eder.',
    delete: 'Hesabımı sil',
    deleteHint: 'Hesap ve içindeki her şey kalıcı olarak silinir',
    asksFirst: 'Önce onay ister',
    deleteMessage: 'Kayıtlı tariflerin, dolabın, listelerin, pişirme günlüğün ve sesli tariflerin kalıcı olarak silinir. Bu işlem geri alınamaz.',
    /** Added to the message for somebody who pays through the store. */
    deleteStoreNote: 'Aboneliğin kendiliğinden bitmez: ücret alınmaması için mağaza hesabından ayrıca iptal etmelisin.',
    deleteConfirm: 'Hesabı sil',
    sureTitle: 'Emin misin?',
    sureMessage: 'Hesabın ve içindeki her şey şimdi silinecek.',
    sureConfirm: 'Evet, sil',
  },

  signIn: {
    apple: 'Apple ile giriş yap',
    google: 'Google ile devam et',
    unavailable: 'Giriş bu sürümde henüz açık değil. Uygulamayı güncelledikten sonra tekrar dene.',
    welcome: (firstName: string) => `Hoş geldin ${firstName}`,
    done: 'Giriş yapıldı',
    merged: 'Bu telefondaki tariflerin hesabına taşındı.',
    kept: 'Defterin artık hesabında, kaybolmaz.',
    failedTitle: 'Giriş yapılamadı',
    /** Before the first Apple sign-in, as Civar does: a request to share the email, never a must. */
    appleNotice: {
      title: 'Apple ile giriş',
      text: 'Birazdan Apple, e-postanı paylaşmak ya da gizlemek arasında seçim yapmanı isteyecek. E-postanı paylaşmanı rica ediyoruz: hesabınla ilgili bir sorun olduğunda sana ulaşabilir, sana özel teklifleri haber verebiliriz. Gizlemeyi seçersen de giriş yaparsın.',
      ok: 'Anladım, devam et',
    },
    /** Under the buttons of the sign-in sheet; the privacy link follows it. */
    note: 'Bu telefondaki tariflerin, dolabın ve listelerin hesabına taşınır. Şifre istemeyiz.',
    /** The sheet's headline by why it opened; without a reason the server's texts are used. */
    reasons: {
      share: { title: 'Paylaşmak için giriş yap', subtitle: 'Tarifini tek linkle gönder; açan kişi kendi defterine ekleyebilsin.' },
      limit: { title: 'Giriş yap, daha fazlasını aç', subtitle: 'Üyeler her gün daha fazla tarif açar ve daha fazla video ekler. Ücretsiz.' },
      save: { title: 'Tariflerin kaybolmasın', subtitle: 'Giriş yap; telefonun değişse de defterin seninle gelsin.' },
      purchase: { title: 'Premium her cihazında açılsın', subtitle: 'Giriş yap; aboneliğin hesabına bağlansın ve tüm cihazlarında geçerli olsun.' },
      returning: { title: 'Tekrar hoş geldin', subtitle: 'Giriş yap; defterin, dolabın ve tercihlerin olduğu gibi gelsin.' },
    },
    errors: {
      appleNoToken: 'Apple girişten bilgi gelmedi. Tekrar dener misin?',
      appleFailed: 'Apple ile giriş yapılamadı. Tekrar dener misin?',
      googleOff: 'Google ile giriş şu an kapalı.',
      googleNoToken: 'Google girişten bilgi gelmedi. Tekrar dener misin?',
      googlePlayServices: 'Bu cihazda Google Play hizmetleri güncel değil.',
      googleFailed: 'Google ile giriş yapılamadı. Tekrar dener misin?',
    },
    /** The sheet's own texts until the server's arrive (see `defaultConfig` in lib/access). */
    defaults: {
      title: 'Defterin seninle gelsin',
      subtitle: 'Giriş yap, tariflerin kaybolmasın ve her cihazında aynı defter açılsın.',
    },
  },

  notifications: {
    offTitle: 'Bildirimler telefonda kapalı',
    offMessage: 'Açmak için telefonunun Ayarlar’ında Tarif Defteri’nin bildirimlerine izin verebilirsin.',
    /** The sheet's and the switch's own texts until the server's arrive (see `defaultConfig`). */
    defaults: {
      title: 'Tarifin hazır olunca haber verelim',
      text: 'Bildirimleri aç; videodan çevirdiğin tarif hazır olduğunda ve pişirirken süre dolduğunda haberin olsun.',
      cta: 'Bildirimleri aç',
      offersLabel: 'Hatırlatmalar ve teklifler',
      offersHint: 'Arada bir tarif fikri ve sana özel teklifler.',
    },
  },

  /** "What should we call you?": after a sign-in that brought no name, and from Home for anyone without one. */
  name: {
    title: 'Sana nasıl seslenelim?',
    text: 'Yapay Zeka Şefi seni adınla karşılasın, tariflerin de adınla görünsün.',
    label: 'Adın',
    placeholder: 'Örneğin Ayşe',
    save: 'Kaydet',
    later: 'Şimdi değil',
    saved: (firstName: string) => `Memnun olduk ${firstName}`,
  },
};
