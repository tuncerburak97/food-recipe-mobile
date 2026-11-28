/** "Annemin tarifi": a recipe told out loud, recorded, and written down from the recording. */
export default {
  flow: 'Sesle tarif',
  recordAgain: 'Yeniden kaydet',
  keepInBackground: 'Arka planda devam etsin',
  /** Closing while the recipe is still being written. */
  leftRunning: { title: 'Tarifin hazırlanıyor', message: 'Hazır olunca Tariflerim’de bulacaksın.' },
  confirmDiscard: { title: 'Kayıt silinsin mi?', message: 'Bu kayıttan henüz tarif hazırlanmadı. Çıkarsan kayıt kaybolur.', action: 'Sil ve çık' },
  confirmRecordAgain: { title: 'Yeniden kaydedilsin mi?', message: 'Bu kayıt silinir, tarifi baştan kaydedersin.', action: 'Yeniden kaydet' },

  /** Step 1: who tells the recipe. */
  teller: {
    title: 'Tarifi kim anlatıyor?',
    hint: 'Tarif sayfasında “Annem anlatıyor” gibi görünür. İstersen boş bırakabilirsin.',
    /** Quick answers; the last one is the user themselves (see `self`). */
    presets: ['Annem', 'Anneannem', 'Babaannem', 'Ben'],
    nameLabel: 'Ya da adını yaz',
    namePlaceholder: 'ör. Fatma teyze',
    dishLabel: 'Yemeğin adı (isteğe bağlı)',
    dishPlaceholder: 'ör. Mercimek köftesi',
    dishHelp: 'Boş bırakırsan adını anlatılandan biz koyarız.',
    optional: 'İkisi de isteğe bağlı',
  },

  /** Step 2: the recording. */
  record: {
    title: 'Tarifi anlatsın, sen kaydet',
    hint: 'Telefonu anlatan kişiye yakın tut. Yazıya dökmeyi biz yaparız.',
    tip: 'Malzemeleri ve miktarlarını söylemesini iste. “Bir çay bardağı”, “göz kararı” gibi ölçüler de olur.',
    finish: 'Bitir',
    tapMic: 'Kayda başlamak için mikrofona dokun',
    tapFinish: 'Anlatması bitince “Bitir”e dokun',
    start: 'Kayda başla',
    pause: 'Duraklat',
    resume: 'Devam et',
    ready: 'Hazır olunca kayda başla',
    recording: 'Kaydediliyor',
    paused: 'Duraklatıldı',
    /** Read out for the timer; `length` is "3 dk 12 sn" or `zero`. */
    time: (length: string) => `Kayıt süresi ${length}`,
    zero: 'sıfır',
    tooShort: (seconds: number) => `Kayıt çok kısa. Tarifi baştan sona anlatmasını iste; en az ${seconds} saniye.`,
    limit: (minutes: number) => `${minutes} dakikaya ulaştın. Kaydı “Bitir” ile tamamlayabilirsin.`,
    needsPermission: 'Kayıt için mikrofon izni gerekiyor. Mikrofona tekrar dokunup izin verebilirsin.',
    micFailed: 'Mikrofon açılamadı. Başka bir uygulama kullanıyor olabilir; onu kapatıp tekrar dene.',
    blocked: {
      title: 'Mikrofon izni kapalı',
      web: 'Tarayıcının adres çubuğundan bu siteye mikrofon izni ver, sonra tekrar dene.',
      native: 'Tarifi kaydedebilmek için Ayarlar’dan Tarif Defteri’ne mikrofon izni ver. Sonra buraya dön.',
    },
  },

  /** Step 2 once the recording is finished. */
  review: {
    title: 'Kayıt hazır',
    hint: 'İstersen bir dinle. Tarif bu kayıttan hazırlanacak, ses de tarifinle saklanacak.',
    prepare: 'Tarifi hazırla',
    /** `length` is "3 dk 12 sn". */
    summary: (length: string) => `${length} kayıt`,
    cardSubtitle: (length: string) => `Tarif sayfasında böyle duracak · ${length}`,
    private: 'Kayıt sadece senin tariflerinde durur; başkaları dinleyemez.',
  },

  /** Step 3: the recording becomes a recipe. */
  process: {
    step: (step: number, total: number) => `Adım ${step}/${total}`,
    stepSpoken: (step: number, total: number) => `Adım ${step} / ${total}`,
    preparing: 'Tarifin hazırlanıyor',
    failed: 'Tarif hazırlanamadı',
    elapsed: (seconds: number) => `${seconds} sn · Genelde yarım dakika kadar sürer`,
    keepsGoing: 'Bu ekranı kapatsan da tarif hazırlanmaya devam eder; hazır olunca Tariflerim’de olur.',
    stages: {
      upload: { label: 'Kayıt gönderiliyor', hint: 'Kaydın güvenle saklanıyor' },
      transcribe: { label: 'Ses yazıya dökülüyor', hint: 'Anlatılanlar kelime kelime yazılıyor' },
      structure: { label: 'Tarif düzenleniyor', hint: 'Malzemeler, ölçüler ve adımlar ayıklanıyor' },
    },
    /** Read out after a stage's name. */
    states: { todo: 'sırada', active: 'şimdi', done: 'tamam', failed: 'olmadı' },
  },

  /** The card with the recording, on the recipe page too. */
  card: {
    untold: 'Tarifin ses kaydı',
    self: 'Kendi sesinden',
    toldBy: (name: string) => `${name} anlatıyor`,
    listen: 'Kaydı dinle',
    pause: 'Duraklat',
    timeline: 'Kaydın akışı',
    playFailed: 'Kayıt şu an çalınamadı. Bağlantını kontrol edip tekrar dene.',
    loadFailed: 'Kayıt yüklenemedi',
  },

  errors: {
    offline: { title: 'İnternet bağlantısı yok', message: 'Kaydın telefonunda duruyor. Bağlantın gelince tekrar dene.' },
    timeout: { title: 'Kayıt gönderilemedi', message: 'Gönderim çok uzun sürdü. Kaydın telefonunda duruyor, tekrar dene.' },
    off: { title: 'Sesli tarif şu an kapalı', message: 'Kaydın telefonunda duruyor. Birazdan tekrar dener misin?' },
    tooLarge: { title: 'Kayıt çok uzun', message: 'Daha kısa bir kayıtla tekrar dener misin?' },
    unsupported: { title: 'Kayıt okunamadı', message: 'Bu ses biçimi desteklenmiyor. Yeniden kaydetmeyi dener misin?' },
    session: { title: 'Oturum bulunamadı', message: 'Uygulamayı kapatıp açtıktan sonra tekrar dene.' },
    generic: { title: 'Bir sorun oldu', message: 'Kaydın telefonunda duruyor. Tekrar dener misin?' },
    /** The job failed on the server without a message of its own. */
    job: { title: 'Bir sorun oldu', message: 'Tarif hazırlanırken bir sorun oldu. Kaydın duruyor, tekrar deneyebilirsin.' },
  },
};
