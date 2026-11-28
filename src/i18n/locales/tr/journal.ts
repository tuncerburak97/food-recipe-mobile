/** The cook journal ("Pişirdiklerim"): the timeline, "Nasıl oldu?" on the finished page, the note on the recipe page. */
export default {
  title: 'Pişirdiklerim',
  countSubtitle: (n: number) => `${n} kayıt · notların ve fotoğrafların`,
  emptySubtitle: 'Pişirdiklerin, notların ve fotoğrafların',
  /** One recipe's journal: after the recipe's name. */
  cookedTimes: (n: number) => `${n} kez pişirdin`,
  recipeSubtitle: 'Bu tarifi pişirdiğin zamanlar',
  showAllA11y: 'Tüm kayıtları göster',

  deleteTitle: 'Bu kayıt silinsin mi?',
  deleteMessage: 'Notun ve fotoğrafın da silinir.',
  deleted: 'Kayıt silindi',
  deleteFailed: 'Silinemedi',
  deleteLog: 'Bu kaydı sil',
  editLog: 'Kaydı düzenle',
  editNote: 'Notu düzenle',
  addNote: 'Not ekle',

  empty: {
    title: 'Pişirdiklerin burada görünür',
    message: 'Bir tarifi pişirme modunda bitirdiğinde nasıl olduğunu, fotoğrafını ve bir dahaki sefere notunu buraya ekleyebilirsin.',
    action: 'Tariflerime git',
  },
  emptyRecipe: {
    title: 'Bu tarif için kayıt yok',
    message: 'Bu tarifi pişirip “Nasıl oldu?” kısmını doldurduğunda burada görünür.',
    action: 'Tüm kayıtlar',
  },

  row: {
    openHint: 'Tarifi açar',
    goneHint: 'Bu tarif artık kitabında yok',
    options: 'Seçenekler',
  },

  /** "Nasıl oldu?" on the finished page and the note page. */
  form: {
    howWasIt: 'Nasıl oldu?',
    hint: 'İstersen kısa bir not bırak. Tarifi bir dahaki açışında en üstte durur.',
    nextTime: 'Bir dahaki sefere',
    nextTimeNote: (note: string) => `Bir dahaki sefere: ${note}`,
    addNextTimeA11y: 'Bir dahaki sefere için not ekle',
    editNoteHint: 'Notu düzenler',
    nextTimeEmpty: 'Bir dahaki sefere…',
    example: 'Örneğin: tuzu az koy, 5 dk fazla pişir',
    noteHelp: 'Tarifi tekrar açtığında en üstte görünür.',
    save: 'Günlüğe kaydet',
    saved: 'Günlüğe kaydedildi',
    savedWhere: 'Pişirdiklerim’de görebilirsin.',
  },

  rating: {
    loved: 'Çok beğendik',
    ok: 'Fena değil',
    bad: 'Olmadı',
  },

  photo: {
    label: 'Fotoğraf',
    add: 'Fotoğraf ekle',
    change: 'Fotoğrafı değiştir',
    remove: 'Fotoğrafı kaldır',
    hint: 'Kamerayla çek ya da galeriden seç',
    take: 'Fotoğraf çek',
    choose: 'Galeriden seç',
    settings: 'Ayarlar',
    cameraOff: { title: 'Kamera izni kapalı', message: 'Fotoğraf çekmek için Ayarlar’dan kameraya izin verebilirsin.' },
    openFailed: { title: 'Fotoğraf açılamadı', message: 'Tekrar dener misin?' },
  },

  errors: {
    photoTooLarge: 'Fotoğraf çok büyük. Başka bir fotoğraf dener misin?',
    unsupportedPhoto: 'Bu fotoğraf açılamadı. Başka bir fotoğraf dener misin?',
    /** `title` is the short network error ("Sunucuya ulaşılamadı"). */
    network: (title: string) => `${title}. Bağlantını kontrol edip tekrar dene.`,
    gone: 'Bu kayıt artık yok.',
    generic: 'Kaydedilemedi. Tekrar dener misin?',
  },

  dates: {
    today: 'Bugün',
    yesterday: 'Dün',
    /** The same two inside a sentence. */
    todayInline: 'bugün',
    yesterdayInline: 'dün',
    months: ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'],
    dayMonth: (day: number, month: string) => `${day} ${month}`,
    dayMonthYear: (day: number, month: string, year: number) => `${day} ${month} ${year}`,
    monthYear: (month: string, year: number) => `${month} ${year}`,
  },

  /**
   * The recipe page: "3 kez pişirdin · son 12 Ekim". `relative` says that `when` is "bugün" or "dün"
   * and not a date (English words the two differently).
   */
  cooked: (count: number, when: string, relative: boolean) => (count === 1 ? `1 kez pişirdin · ${when}` : `${count} kez pişirdin · son ${when}`),
};
