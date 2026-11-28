/** The "Profil" tab. */
export default {
  memberFallback: 'Üye',
  guestAccount: (recipes: string) => `Misafir hesap · ${recipes}`,
  allergyOf: (allergen: string) => `${allergen} alerjisi`,

  account: {
    title: 'Hesabım',
    membership: 'Hesap ve üyelik',
    membershipGuest: 'Giriş yap, tariflerin kaybolmasın',
    membershipPremium: 'Premium üye',
    membershipFree: 'Ücretsiz plan',
    goPremium: 'Premium’a geç',
    goPremiumHint: 'Sınırsız tarif ve video',
    preferences: 'Kişisel bilgiler ve tercihler',
    preferencesHint: 'Ad, beslenme, alerjiler, mutfak tercihleri',
    journal: 'Pişirdiklerim',
    journalHint: 'Pişirdiğin yemekler, notların ve fotoğrafların',
  },

  appearance: {
    title: 'Görünüm',
    footer: 'Sistem seçiliyken telefonunun açık ya da koyu ayarı kullanılır.',
    light: 'Açık',
    dark: 'Koyu',
    system: 'Sistem',
  },

  language: {
    title: 'Dil',
    footer: 'Telefon seçiliyken uygulama telefonunun dilini kullanır: Türkçe telefonlarda Türkçe, diğerlerinde İngilizce.',
    system: 'Telefon',
    tr: 'Türkçe',
    en: 'English',
  },

  notifications: {
    title: 'Bildirimler',
    offTitle: 'Bildirimler telefonda kapalı',
    offMessage: 'Açmak için telefonunun Ayarlar’ında Tarif Defteri’nin bildirimlerine izin verebilirsin.',
  },

  app: {
    title: 'Uygulama',
    tour: 'Uygulamayı tanı',
    tourHint: 'Özelliklerin kısa tanıtımı',
    shareMenu: 'Paylaşım menüsünü kur',
    shareMenuHint: 'Paylaş menüsünde Tarif Defteri ilk sırada olsun',
    version: 'Sürüm',
    startOver: 'Baştan başla',
    startOverHint: 'Yeni bir misafir hesapla tanışma sorularından başla',
    startOverMessage:
      'Bu telefondaki misafir hesabın kapanır ve tanışma sorularından yeniden başlarsın. Kayıtlı tariflerin bu telefonda görünmez.',
    asksFirst: 'Önce onay ister',
  },
};
