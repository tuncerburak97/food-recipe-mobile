/** Cook mode: the step pages, the timers and their alarm, the finished page. */
export default {
  loadError: { title: 'Tarif açılamadı', message: 'Bağlantını kontrol edip tekrar dene.' },
  loading: 'Tarif yükleniyor',
  close: 'Pişirme modunu kapat',

  /** "Adım 3": a stop on the road, a timer pill, a jump by voice. */
  step: (n: number) => `Adım ${n}`,
  stepOfA11y: (i: number, n: number) => `Adım ${i}, toplam ${n}`,
  doneTag: 'Tamamlandı',
  stepDone: 'Bu adımı tamamladın.',
  undoHint: 'Tamamlandı işaretini kaldırır',
  stepCompleted: (n: number) => `Adım ${n} tamamlandı`,
  undoStepA11y: (n: number) => `Adım ${n} işaretini geri al`,
  previousStep: 'Önceki adım',
  skipStep: 'İşaretlemeden sonraki adıma geç',

  /** The main button, by where the cook is. */
  main: {
    start: 'Hazırım, başlayalım',
    finish: 'Bitir',
    nextStep: 'Sıradaki adım',
    doneAndFinish: 'Tamamladım, bitir',
    done: 'Tamamladım',
  },

  prepare: {
    title: 'Malzemeleri hazırla',
    stepsWaiting: (n: number) => `${n} adım seni bekliyor.`,
    welcome: (name?: string) =>
      `${name ? `Hoş geldin ${name}. ` : ''}Önce her şeyi tezgaha çıkaralım. Hazırladıklarına dokunup işaretleyebilirsin.`,
  },

  stepIngredients: {
    title: (group: string) => `Bu adımda · ${group}`,
    optional: 'isteğe bağlı',
  },

  rail: {
    prep: 'Hazırlık',
    finished: 'Bitti',
    stepOf: (i: number, n: number) => `Adım ${i}/${n}`,
    stepsDone: (done: number, n: number) => `${done}/${n} adım tamamlandı`,
    doneCount: (done: number) => `${done} tamamlandı`,
    stopA11y: (label: string, done: boolean, current: boolean) =>
      `${label}${done ? ', tamamlandı' : ''}${current ? ', şu an buradasın' : ''}`,
  },

  timer: {
    title: 'Zamanlayıcı',
    /** What the alarm, the lock screen and the voice call a step's timer. */
    label: (order: number, text: string) => `Adım ${order}: ${text}`,
    running: 'Çalışıyor',
    paused: 'Duraklatıldı',
    timesUp: 'Süre doldu',
    estimated: 'Tahmini süre',
    pause: 'Duraklat',
    resume: 'Devam',
    restart: 'Yeniden başlat',
    start: 'Başlat',
    pauseHint: 'Zamanlayıcıyı duraklatır',
    startHint: 'Zamanlayıcıyı başlatır',
    minusOne: 'Bir dakika azalt',
    plusOne: 'Bir dakika artır',
    leftA11y: (clock: string) => `${clock} kaldı`,
    minutesA11y: (n: number) => `${n} dakika`,
    elapsed: 'Geçen süre',
    addMinutes: (n: number) => `+${n} dk`,
    addOneHint: 'Bir dakika ekler',
    addFiveHint: 'Beş dakika ekler',
    reset: 'Sıfırla',
    resetHint: 'Zamanlayıcıyı kapatır, süre başa döner',
    finish: 'Bitti',
    finishHint: 'Bu adım bitti, zamanlayıcıyı kapatır',
    adjusted: (recipe: number, planned: number) => `Tarifte ${recipe} dk yazıyor, sen ${planned} dk ayarladın.`,
    help: 'Süreyi − / + ile değiştirebilirsin. Süre dolunca alarm çalar, telefon kilitliyken de.',
    /** The pill of another step's timer in the bottom bar. */
    trayA11y: (order: number, clock: string, paused: boolean) =>
      `Adım ${order} zamanlayıcısı, ${clock} kaldı${paused ? ', duraklatıldı' : ''}`,
    trayHint: 'Adımı açar',
    /** Lock screen: next to the recipe name when several timers run. */
    moreTimers: (n: number) => `+${n} zamanlayıcı daha`,
    /** Android's name for the notification channel of the alarms. */
    channel: 'Pişirme zamanlayıcıları',
  },

  alarm: {
    addOneHint: 'Bir dakika daha sayar',
    dismissHint: 'Alarmı kapatır',
    openRecipe: 'Tarife git',
    openRecipeHint: 'Alarmı kapatır ve pişirme ekranını açar',
  },

  celebration: {
    lastDone: 'Son adım da tamam',
    stepDone: (i: number) => `Adım ${i} tamam`,
    allDone: 'Tüm adımlar bitti',
    stepsLeft: (n: number) => (n === 1 ? 'Bir adım kaldı' : `${n} adım kaldı`),
  },

  finished: {
    title: (name?: string) => `Afiyet olsun${name ? `, ${name}` : ''}`,
    allDone: 'Bütün adımları tamamladın. Ellerine sağlık.',
    someLeft: 'Ellerine sağlık. İşaretlemediğin adımlara yine göz atabilirsin.',
    statSteps: 'Adım',
    statTime: 'Süre',
    backToRecipe: 'Tarife dön',
    reviewSteps: 'Adımlara göz at',
    cookAgain: 'Baştan pişir',
  },

  /** The short, warm line under a step: what a friend standing next to you would say. */
  companion: {
    /** `you` is ", Ayşe" or nothing. */
    first: (you: string) => [`Hadi başlayalım${you}. Acele yok, adım adım gideceğiz.`, `İlk adım her zaman en kolayı${you}. Başlayalım.`],
    last: (you: string) => [`Son adım${you}! Mutfağı güzel kokular sardı bile.`, `Neredeyse hazır${you}. Son dokunuş senden.`],
    timed: ['Zamanlayıcıyı başlat, ben takip ederim. Bu arada bulaşıklara göz atabilirsin.', 'Süre bende. Telefonu kilitlesen de haber veririm.'],
    highHeat: 'Ateş yüksek, ocağın başından ayrılma. Birkaç dakikada renk değişir.',
    lowHeat: 'Kısık ateşte acele etmeye gerek yok, lezzet zamanla gelir.',
    oven: 'Fırını önceden ısıtmak lezzetin yarısı. Kapağı sık açmamaya çalış.',
    cutting: ['Bıçağı kendinden uzağa tut, hız değil düzen önemli.', 'Parçalar benzer boyda olursa eşit pişer.'],
    seasoning: 'Tadına bakmayı unutma, son kararı damak verir.',
    halfway: (you: string) => `Yarıyı geçtik${you}. Çok güzel gidiyorsun.`,
    any: ['Güzel gidiyorsun. Hazır olunca "Tamamladım"a bas.', 'Bir adım daha. Ben buradayım.', 'Sakin ol, tarif seni bekler.', 'Harika. Bir sonraki adım da en az bu kadar kolay.'],
  },
};
