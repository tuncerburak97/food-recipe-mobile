/**
 * The share guide: three illustrated pages on putting the app first in the phone's share menu.
 * `art` holds the labels drawn in the pictures; they are the words Instagram, iOS and Android
 * themselves show in this language, so they must match those apps, not be translated freely.
 */
export default {
  /** The first lines, by where the guide was opened from. */
  intro: {
    home: {
      kicker: 'Bir kez kur, hep kullan',
      title: 'Instagram’dan, YouTube’dan tek dokunuşla tarif',
      text: 'Tarif Defteri’ni paylaşım menüsünde ilk sıraya al. Sonra her yemek videosunda Paylaş’a dokunman yeter.',
    },
    shared: {
      kicker: 'İlk paylaşımın geldi',
      title: 'Bir dahakine “Diğer”e girme',
      text: 'Tarif Defteri’ni paylaşım menüsünde ilk sıraya al; bir sonraki videoda tek dokunuşla buradasın.',
    },
    settings: {
      kicker: 'Paylaşım menüsü',
      title: 'Tarif Defteri’ni öne al',
      text: 'Üç adımda paylaşım menüsünde ilk sıraya alırsın.',
    },
  },

  /** The three pages on an iPhone. */
  ios: [
    {
      title: 'Videoda Paylaş’a dokun',
      text: 'Yemek videosunda uçak simgesine, sonra alttaki “Paylaş…” seçeneğine dokun.',
    },
    {
      title: 'Sondaki “Diğer”e dokun',
      text: 'Uygulama sırasını en sağa kaydır, “Diğer”e dokun. Açılan listede sağ üstteki “Düzenle”ye bas.',
    },
    {
      title: 'Tarif Defteri’ni favorilere ekle',
      text: 'Tarif Defteri’nin yanındaki yeşil +’ya dokun, tutup en üste sürükle ve “Bitti”ye bas. Hepsi bu.',
    },
  ],

  /** The three pages on Android. */
  android: [
    {
      title: 'Videoda Paylaş’a dokun',
      text: 'Yemek videosunda uçak simgesine, sonra alttaki “Paylaş…” seçeneğine dokun.',
    },
    {
      title: 'Tarif Defteri’ne basılı tut',
      text: 'Açılan uygulama listesinde Tarif Defteri’ni bul ve simgesine bir süre basılı tut.',
    },
    {
      title: '“Sabitle”ye dokun',
      text: 'Tarif Defteri artık listenin en başında durur. Bir sonraki videoda tek dokunuş yeter.',
    },
  ],

  openInstagram: 'Instagram’ı aç ve dene',
  gotIt: 'Anladım',
  nextStep: 'Sonraki adım',

  art: {
    // Instagram's share sheet
    link: 'Bağlantı',
    story: 'Hikâye',
    share: 'Paylaş…',
    // The share sheet of iOS and of Android
    messages: 'Mesajlar',
    notes: 'Notlar',
    more: 'Diğer',
    copy: 'Kopyala',
    readingList: 'Okuma Listesine Ekle',
    // The app list of iOS while it is edited
    apps: 'Uygulamalar',
    done: 'Bitti',
    favorites: 'FAVORİLER',
    suggestions: 'ÖNERİLER',
    // Android: holding an app in the share sheet
    hold: 'Basılı tut',
    pin: 'Sabitle',
    appInfo: 'Uygulama bilgisi',
  },
};
