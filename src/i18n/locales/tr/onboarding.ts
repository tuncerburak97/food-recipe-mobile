/**
 * First-run onboarding: the intro, the questions (their answers are in `profile.ts`), the live demo
 * and the "setting up" moment. The questions are also the sections of the profile screen.
 */
export default {
  hero: {
    title: 'Videodaki yemek, saniyeler içinde senin tarifin',
    text: 'Instagram’da ve YouTube’da gördüğün tarifleri kaydet, Yapay Zeka Şefi’yle kendine uyarla, adım adım pişir.',
    /** Three points, in the order of their icons: Instagram, the AI chef, the microphone. */
    points: [
      { title: 'Instagram’dan tarife', text: 'Beğendiğin yemek videosunu paylaş; malzemeler ve adımlar hazır gelsin.' },
      { title: 'Yapay Zeka Şefi yanında', text: 'Dolabındakilerle tarif yazar, takıldığın her soruyu cevaplar.' },
      { title: 'Elin hamurdayken sesle pişir', text: '“Sonraki”, “tekrar” de; adımlar videodaki anıyla birlikte gelsin.' },
    ],
    start: 'Hadi başlayalım',
    footnote: 'Üyelik gerekmez · Yaklaşık 1 dakika',
    haveAccount: 'Zaten hesabın var mı?',
    /** The small label on the drawn recipe card. */
    artLabel: 'TARİF',
  },

  topBar: {
    /** Read aloud for the progress line. */
    question: (step: number, total: number) => `Soru ${step} / ${total}`,
    progress: 'İlerleme',
    back: 'Önceki soru',
    skip: 'Geç',
    skipHint: 'Bu soruyu boş bırakıp sonrakine geçer',
  },

  /** Short label of each question, shown over its title with the question number. */
  kickers: {
    name: 'Sen',
    goals: 'Beklentin',
    household: 'Sofran',
    minutes: 'Vaktin',
    skill: 'Deneyimin',
    cuisines: 'Damak zevkin',
    avoid: 'Hassasiyetler',
  },

  /** The button under a question with several answers, once some are picked. */
  nextSelected: (n: number) => `Devam · ${n} seçili`,

  questions: {
    household: {
      title: 'Sofrana genelde kaç tabak koyuyorsun?',
      subtitle: 'Tarifler bu porsiyonla gelir; her tarifte tek dokunuşla değiştirirsin.',
    },
    frequency: {
      title: 'Ne sıklıkla yemek yaparsın?',
      subtitle: 'Önerileri alışkanlığına göre düzenleriz.',
    },
    skill: {
      title: 'Mutfaktaki halin hangisi?',
      subtitle: 'Yapay Zeka Şefi anlatımını ve tariflerin zorluğunu sana göre ayarlar.',
    },
    minutes: {
      title: 'Hafta içi bir akşam, yemeğe ne kadar vaktin var?',
      subtitle: 'Bu süreye sığan tarifleri öne çıkarırız.',
    },
    diet: {
      title: 'Beslenme tercihin var mı?',
      subtitle: 'Birden fazla seçebilirsin. Tarifler bunlara uyar.',
      none: 'Özel bir tercihim yok',
    },
    allergies: {
      title: 'Alerjin ya da hassasiyetin var mı?',
      subtitle: 'Bu malzemeler tariflerinde kullanılmaz.',
      none: 'Alerjim yok',
      note: 'Her tarif bu listeye göre kontrol edilir; uymayan bir tarif sana gösterilmez.',
    },
    cuisines: {
      title: 'Hangi lezzetler seni çağırıyor?',
      subtitle: 'Birkaç tane seç; Yapay Zeka Şefi önerilerinde bunlara öncelik verir.',
    },
    spice: {
      title: 'Acı tercihin nedir?',
      subtitle: 'Baharat ve biber miktarını buna göre ayarlarız.',
    },
    equipment: {
      title: 'Mutfağında hangi aletler var?',
      subtitle: 'Tarifler sadece sahip olduğun aletleri kullanır.',
      none: 'Sadece ocak kullanıyorum',
      note: 'Ocak her mutfakta var sayılır. Hiçbirini seçmezsen yalnızca ocakta yapılabilen tarifler önerilir.',
    },
    goals: {
      title: 'Bu uygulamadan en çok ne bekliyorsun?',
      subtitle: (max: number) => `En fazla ${max} tane seç; tarifler ve öneriler buna göre şekillenir.`,
    },
    budget: {
      title: 'Market bütçen nasıl?',
      subtitle: 'Malzeme önerilerini buna göre yaparız.',
    },
  },

  name: {
    title: 'Mutfakta sana nasıl seslenelim?',
    subtitle: 'Yapay Zeka Şefi seni adınla karşılasın, tariflerin de adınla görünsün.',
    label: 'Adın',
    placeholder: 'Örneğin Ayşe',
    help: 'Sonra Profil’den değiştirebilirsin.',
    /** The small way past the step; asking for a name may not be a must (App Store rule 5.1.1). */
    skip: 'Şimdi değil',
  },

  dislikes: {
    title: 'Sevmediğin malzemeler var mı?',
    subtitle: 'Yapay Zeka Şefi bunları tariflerine koymaz.',
    none: 'Yok, devam et',
    common: 'Sık seçilenler',
    fieldLabel: 'Listede yoksa kendin yaz',
    placeholder: 'Örneğin kapari',
    full: (max: number) => `En fazla ${max} malzeme ekleyebilirsin.`,
    count: (n: number, max: number) => `${n}/${max} seçili · Boş bırakabilirsin.`,
    add: 'Malzemeyi ekle',
  },

  avoid: {
    title: 'Tabağına girmesin dediklerin',
    subtitle: 'Yapay Zeka Şefi yazdığı her tarifte bunlara uyar. Hiçbiri yoksa doğrudan devam et.',
    none: 'Hiçbiri yok, devam',
    diet: 'Beslenme tarzın',
    allergies: 'Alerji ya da hassasiyet',
    allergyNote: 'Yapay Zeka Şefi bu malzemeleri tariflerinde hiç kullanmaz.',
    dislikes: 'Sevmediklerin',
  },

  demo: {
    kicker: 'Canlı deneme · 20 saniye',
    unreachable: 'Örnek videolara şu an ulaşılamadı. Bu adımı geçip hemen başlayabilirsin.',
    sampleLink: 'Örnek link',
    sampleLinkSpoken: (link: string) => `Örnek link: ${link}`,
    /** Read aloud for a sample video: the dish and the account it is from. */
    sampleSpoken: (title: string, account: string) => `${title}, @${account} videosu`,
    outcomeTitle: 'Videodan çıkanlar',
    outcome: ['Ölçüleriyle malzemeler', 'Adım adım yapılış', 'Süre, porsiyon ve ipuçları'],
    working: 'Tarif hazırlanıyor',
    workingTitle: 'Video tarife dönüşüyor',
    workingText: (account: string) => `@${account} videosu inceleniyor`,
    /** What happens to the video, ticked off one after another. */
    stages: ['Video izleniyor', 'Videoda anlatılanlar dinleniyor', 'Malzemeler ayıklanıyor', 'Adımlar yazılıyor'],
    readySaved: 'Tarif hazır ve Tariflerim’e eklendi.',
    ready: 'Tarif hazır. Videodan çıkanların hepsi burada.',
  },

  preparing: {
    kicker: 'Yapay Zeka Şefi hazırlanıyor',
    title: 'Mutfağın kuruluyor',
    titleNamed: (name: string) => `${name}, mutfağın kuruluyor`,
    personaKicker: 'Mutfaktaki unvanın',
    personaKickerNamed: (name: string) => `${name}, mutfaktaki unvanın`,
    progress: 'Hazırlanıyor',
    opening: 'Uygulama açılıyor',
    /** One or two answers named in a line below ("Vegan ve Glutensiz"). */
    list: (items: string[]) => items.join(' ve '),
    portions: 'Porsiyonlar ayarlanıyor',
    /** With the household: "2 kişi". */
    portionsFor: (household: string) => `Porsiyonlar ${household} için ayarlanıyor`,
    time: 'Vaktine uygun tarifler seçiliyor',
    timeWithin: (minutes: number) => `${minutes} dakikaya sığan tarifler seçiliyor`,
    timeLong: 'Uzun ve keyifli tarifler de seçiliyor',
    taste: 'Yapay Zeka Şefi damak zevkini öğreniyor',
    /** With the allergies as a list that starts with a capital: "Kuruyemiş ve yer fıstığı". */
    allergies: (list: string) => `${list} her tarifte gözetilecek`,
    /** With the eating styles as they read on their answers: "Vegan ve Glutensiz". */
    diet: (list: string) => `${list} beslenmen Yapay Zeka Şefi’ne öğretiliyor`,
    suggestions: 'Sana özel öneriler hazırlanıyor',
    /** With the cuisines as they read on their answers: "Akdeniz ve İtalyan". */
    cuisines: (list: string) => `${list} mutfağından öneriler hazırlanıyor`,
  },
};
