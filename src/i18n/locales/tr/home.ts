/** Home: the greeting, the assistant card, the video row and the sections of the sheet. Turkish is the source; `en/home.ts` has to match its shape. */
export default {
  greeting: {
    night: 'İyi geceler',
    morning: 'Günaydın',
    day: 'İyi günler',
    evening: 'İyi akşamlar',
    /** "Günaydın, Ayşe". */
    withName: (greeting: string, name: string) => `${greeting}, ${name}`,
    /** Spoken for the avatar and the greeting, which open the profile. */
    profileLabel: (hello: string) => `${hello}. Profil`,
  },
  notifications: 'Bildirimler',

  empty: {
    title: 'Henüz tarif yok',
    message: 'Instagram’da ya da YouTube’da beğendiğin bir yemek videosunu ekleyerek başla.',
  },

  sections: {
    featured: 'Öne çıkan',
    recent: 'Son eklenenler',
    categories: 'Kategoriler',
    creators: 'Hesaplar',
    creatorsHint: 'Tariflerin geldiği hesaplar',
  },

  assistant: {
    openLabel: 'Yapay Zeka Şefi sohbetini aç',
    overline: 'YAPAY ZEKA ŞEFİ',
    title: 'Ne pişirelim?',
    backToChat: 'Sohbete dön',
    writeLabel: 'Yapay Zeka Şefi’ne yaz',
    voiceLabel: 'Sesle sor',
  },

  reel: {
    label: 'Videodan tarife. Instagram ya da YouTube video linkini yapıştır, tarif çıkarılsın.',
    title: 'Videodan tarife',
    subtitle: 'Reels linkini yapıştır, tarif olsun',
    pasteLabel: 'Kopyaladığın linki yapıştır',
  },

  category: {
    /** Spoken for a category tile: "Çorba, 12 tarif". */
    label: (name: string, n: number) => `${name}, ${n} tarif`,
    hint: 'Bu kategorideki tarifleri gösterir',
  },
  /** Spoken for an account in the rail: "Refika, 8 tarif". */
  creatorLabel: (name: string, n: number) => `${name}, ${n} tarif`,

  generation: {
    preparingMany: (n: number) => `${n} tarif hazırlanıyor`,
    willNotify: 'Hazır olunca haber vereceğiz',
  },

  kitchen: {
    buildPantry: 'Dolabını oluştur',
    buildPantryHint: 'Evde olanları ekle, bu akşam ne yapabileceğini gösterelim',
    pantry: 'Dolabım',
    shopping: 'Alışveriş listesi',
    shoppingItems: (n: number) => `${n} ürün`,
    shoppingEmpty: 'Boş',
    tonight: 'Bu akşam yapabileceklerin',
    tonightHint: 'Dolabındakilerle, en fazla bir eksikle',
  },
};
