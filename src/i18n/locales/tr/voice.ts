/**
 * Hands-free cook mode: the mic button and its status pill, the sheets, and everything the voice
 * says. The command words themselves ("sonraki", "tekrar") are in `lib/voice/commands.ts`; the ones
 * quoted in these texts have to be words that grammar understands.
 */
export default {
  turnOn: 'Sesli komutları aç',
  turnOff: 'Sesli komutları kapat',

  /** The status pill: what voice is doing, the quiet second word (what a tap does), and its screen reader text. */
  pill: {
    thinking: { label: 'Düşünüyorum', hint: 'Vazgeç', a11y: 'Asistan düşünüyor. Vazgeçmek için dokun.' },
    speaking: { label: 'Okuyorum', hint: 'Durdur', a11y: 'Sesli okuyor. Durdurmak için dokun.' },
    listening: { label: 'Dinliyorum', a11y: 'Dinliyor' },
    recording: { label: 'Dinliyorum', hint: 'Bitir', a11y: 'Seni dinliyor. Bitirmek için dokun.' },
    tapToTalk: { label: 'Dokun, konuş', a11y: 'Konuşmak için dokun' },
    listen: { label: 'Dinle', a11y: 'Dinlemeyi yeniden başlat' },
    readAgain: { label: 'Tekrar oku', a11y: 'Adımı tekrar oku' },
    starting: { label: 'Bir saniye', a11y: 'Hazırlanıyor' },
  },

  feedback: {
    heard: (text: string) => `Duyduğum: ${text}`,
    closeHint: 'Kapatır',
  },

  sheet: {
    intro: {
      title: 'Sesle pişir',
      body: 'Elin hamurluyken: “sonraki”, “tekrar”, “10 dakika kur” ya da sorunu söyle.',
      examples: [
        { say: '“sonraki”, “önceki”, “tekrar”', does: 'Adımlar arasında gezer' },
        { say: '“10 dakika kur”', does: 'Zamanlayıcıyı başlatır' },
        { say: '“un ne kadardı?”', does: 'Miktarı tariften söyler' },
        { say: 'Aklına gelen soru', does: 'Asistan kısaca cevaplar' },
      ],
      noteListening:
        'Her adımı sesli okur, sonra dinlerim; okurken dinlemem. Okumayı üstteki düğmeye dokunarak durdurabilirsin. Mikrofon yalnızca pişirme modunda ve bu özellik açıkken çalışır.',
      noteTapToTalk: 'Bu sürümde sürekli dinleme yok: konuşmadan önce üstteki “Dokun, konuş” düğmesine dokun. Mikrofon yalnızca sen dokununca açılır.',
      noteReadOnly: 'Bu cihazda sesli komut yok; adımları sesli okurum.',
      enableVoice: 'Sesli komutları aç',
      enableReading: 'Sesli okumayı aç',
    },
    denied: {
      title: 'Mikrofon izni kapalı',
      body: (speechToo: boolean) =>
        `Sesli komutlar için ${speechToo ? 'mikrofon ve konuşma tanıma' : 'mikrofon'} izni gerekiyor. İzni Ayarlar’dan açabilirsin; bu arada adımları ekrandan takip edebilirsin.`,
    },
    unavailable: {
      title: 'Bu cihazda sesli komut yok',
      body: 'Bu cihazda konuşma tanıma ve sesli okuma bulunamadı. Adımları ekrandaki düğmelerle rahatça takip edebilirsin.',
    },
  },

  /** Short confirmations shown in the status pill for a moment. */
  chip: {
    alarmOff: 'Alarm kapandı',
    hushed: 'Tamam, sustum',
    recipeDone: 'Tarif tamam',
    starting: 'Başlıyoruz',
    nextStep: 'Sonraki adım',
    stepDone: 'Adım tamamlandı',
    atStart: 'Zaten en baştayız',
    ingredients: 'Malzemeler',
    previousStep: 'Önceki adım',
    stepCount: (n: number) => `Bu tarifte ${n} adım var`,
    rereading: 'Tekrar okuyorum',
    added: (duration: string) => `${duration} eklendi`,
    noRunningTimer: 'Çalışan zamanlayıcı yok',
    timerPaused: 'Zamanlayıcı duraklatıldı',
    noTimer: 'Kurulu zamanlayıcı yok',
    timerOff: 'Zamanlayıcı kapandı',
    timerNotSet: 'Zamanlayıcı kurulu değil',
    left: (clock: string) => `${clock} kaldı`,
    readingIngredients: 'Malzemeleri okuyorum',
    goToStepFirst: 'Önce bir adıma geç',
    timerResumed: 'Zamanlayıcı devam ediyor',
    howManyMinutes: 'Kaç dakika?',
    timer: (clock: string) => `Zamanlayıcı · ${clock}`,
    notUnderstood: 'Anlayamadım',
    tapAgain: 'Bir saniye, tekrar dokun',
    micFailed: 'Mikrofon açılamadı',
    heardNothing: 'Bir şey duyamadım',
  },

  /** Cards under the controls, for things worth reading. */
  card: {
    listeningStopped: { title: 'Dinleme durdu', detail: 'Yeniden başlatmak için “Dinle”ye dokun.' },
    tapToTalkOnly: { title: 'Sürekli dinleme bu cihazda yok', detail: 'Konuşmadan önce “Dokun, konuş” düğmesine dokun.' },
    readOnly: { title: 'Sesli komut bu cihazda yok', detail: 'Adımları sesli okumaya devam ediyorum.' },
    sttMissing: { title: 'Ses tanıma henüz hazır değil', detail: 'Şimdilik ekrandaki düğmeleri kullan; adımları sesli okumaya devam ediyorum.' },
    timesLeft: 'Kalan süreler',
    timeLeftRow: (order: number, clock: string, paused: boolean) => `Adım ${order} · ${clock}${paused ? ' · duraklatıldı' : ''}`,
    thinking: 'Düşünüyorum…',
  },

  /** Lines the voice speaks. `duration` and `clock` come spelled out ("10 dakika", "4 dakika 12 saniye"). */
  say: {
    introListening: 'Sesli komutlar açık. “Sonraki”, “tekrar” ya da “10 dakika kur” diyebilirsin.',
    introTapToTalk: 'Sesli komutlar açık. Konuşmadan önce “Dokun, konuş” düğmesine dokun.',
    introReadOnly: 'Bu cihazda sesli komut yok, ama adımları sesli okuyacağım.',
    timesUp: (label: string, canListen: boolean) => `Süre doldu. ${label}.${canListen ? ' Kapatmak için “tamam” de.' : ''}`,
    voiceOff: 'Sesli komutları kapattım.',
    alarmOff: 'Alarmı kapattım.',
    recipeDone: 'Tarif bitti. Afiyet olsun.',
    atStart: 'Zaten en baştayız.',
    stepCount: (n: number) => `Bu tarifte ${n} adım var.`,
    added: (duration: string) => `Tamam, ${duration} ekledim.`,
    noRunningTimer: 'Çalışan zamanlayıcı yok.',
    timerPaused: 'Zamanlayıcıyı duraklattım. Devam için “zamanlayıcı devam” de.',
    noTimer: 'Kurulu zamanlayıcı yok.',
    timerOff: 'Zamanlayıcıyı kapattım.',
    timerNotSet: (stepDuration: string) => `Zamanlayıcı kurulu değil. Bu adım ${stepDuration} sürüyor.`,
    /** `step` is given when the timer has to be named (several timers, or another step's). */
    left: (clock: string, paused: boolean, step?: number) => `${step != null ? `Adım ${step}: ` : ''}${clock} kaldı${paused ? ', duraklatıldı' : ''}.`,
    timerNeedsStepStart: 'Zamanlayıcıyı adımlarda kurabilirim. Önce “başla” de.',
    timerNeedsStep: 'Zamanlayıcıyı bir adımdayken kurabilirim.',
    timerResumed: 'Zamanlayıcı devam ediyor.',
    howManyMinutes: 'Kaç dakika kurayım?',
    timerSet: (duration: string) => `Tamam, ${duration}. Süre dolunca haber veririm.`,
    sttMissing: 'Ses tanıma henüz hazır değil. Adımları sesli okumaya devam edeceğim.',
    noConnection: 'Bağlantı yok gibi. Bir daha dener misin?',
    notUnderstood: 'Söylediğini anlayamadım. Bir daha dener misin?',
    assistantOff: 'Asistan şu an kapalı.',
    assistantUnreachable: 'Şu an asistana ulaşamıyorum. Bağlantını kontrol eder misin?',
    assistantFailed: 'Şu an cevap veremedim. Birazdan tekrar sorabilirsin.',
  },

  /** A cook mode page read aloud, around the step's own words. */
  page: {
    prepare: (count: number, listening: boolean) =>
      ['Önce malzemeleri hazırlayalım.', count ? `${count} malzeme var.` : '', listening ? 'Hazır olunca “başla” de.' : ''].filter(Boolean).join(' '),
    finished: 'Tebrikler, tarif tamam. Afiyet olsun.',
    lastStep: 'Son adım.',
    step: (n: number) => `Adım ${n}.`,
    takes: (duration: string, approx: boolean) => `${approx ? 'Yaklaşık ' : ''}${duration} sürer.`,
    degrees: (celsius: number) => `${celsius} derece.`,
    teachTimer: 'Zamanlayıcı için “zamanlayıcı kur” de.',
  },

  /** Answers about ingredients. */
  amount: {
    toTaste: (name: string) => `${name} göz kararı`,
    none: (name: string) => `${name} için miktar yazmıyor`,
    noneShort: 'Miktar yazmıyor',
    noList: 'Bu tarifte malzeme listesi yok.',
    count: (n: number) => `${n} malzeme var.`,
  },

  /** What the assistant is told with a spoken question: where the cook is, and to keep it short. */
  ask: {
    atStep: (page: number, text: string) => `Şu an ${page}. adımdayım: “${text}”.`,
    preparing: 'Malzemeleri hazırlıyorum.',
    finished: 'Tarifi bitirdim.',
    prompt: (question: string, where: string) => `${question}\n\n(${where} Ellerim dolu, cevabını sesli okuyacağım: kısa ve net cevap ver.)`,
  },
};
