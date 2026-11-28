/** "a", "a ve b", "a, b ve c". */
const list = (items: string[]) => (items.length <= 1 ? (items[0] ?? '') : `${items.slice(0, -1).join(', ')} ve ${items[items.length - 1]}`);

type MenuMeal = 'breakfast' | 'lunch' | 'dinner';

/** "3 günlük akşam menüsü hazırla": the request the menu card sends, also one of the examples. */
const menuAsk = (days: number, meal: MenuMeal) =>
  `${days === 7 ? 'Bir haftalık' : `${days} günlük`} ${{ breakfast: 'kahvaltı', lunch: 'öğle', dinner: 'akşam' }[meal]} menüsü hazırla`;

/** "@refika tariflerini getir": asks for one account's recipes; `name` is "@username" or what was typed. */
const creatorAsk = (name: string) => `${name} tariflerini getir`;

/** Yapay Zeka Şefi: the chat (texts the app sends for the user are whole sentences here), and dictation. */
export default {
  title: 'Yapay Zeka Şefi',
  newChat: 'Yeni sohbet',
  /** How a screen reader reads the user's own message. */
  you: (text: string) => `Sen: ${text}`,
  /** The assistant found nothing: offer the AI chef wizard. */
  haveChefWrite: 'Yapay Zeka Şefi’ne tarif yaptır',
  shortcutsOpen: 'Neler yapabilirim',
  shortcutsClose: 'Kısayolları kapat',
  /** The app's own answer to a pasted video link. */
  openingAdd: 'Bu videonun tarifini çıkarıyorum, ekleme ekranını açıyorum.',

  /** The button under an answer that opens a screen. */
  open: {
    recipe: 'Tarifi aç',
    cook: 'Pişirmeye başla',
    creator: 'Hesabı aç',
    pantry: 'Dolabımı aç',
    shopping: 'Alışveriş listesini aç',
    chef: 'Yapay Zeka Şefi’ne tarif yazdır',
    my_recipes: 'Tariflerimi aç',
    journal: 'Pişirdiklerimi aç',
    voice_recipe: 'Sesle tarif anlat',
    add: 'Tarif ekle',
    inbox: 'Bildirimleri aç',
    settings: 'Profili aç',
    search: 'Aramayı aç',
  },

  intro: {
    title: 'Ne pişirelim?',
    hint: 'Bir iş seç ya da aşağıya yaz, söyle.',
    alsoAsk: 'ŞÖYLE DE SORABİLİRSİN',
    pickJob: 'BİR İŞ SEÇ',
    orAsk: 'YA DA ŞÖYLE SOR',
  },

  composer: {
    placeholder: 'Tarif, malzeme ya da hesap sor…',
    label: 'Yapay Zeka Şefi’ne mesaj',
    askByVoice: 'Sesle sor',
    listening: 'Dinliyorum… ne aradığını söyle',
    transcribing: 'Yazıya çeviriyorum…',
    doneSend: 'Bitti, gönder',
  },

  /** What the assistant can do: the tiles on Home and in the empty chat. */
  capabilities: {
    ingredient: { title: 'Malzemeyle', hint: 'İçinde ne olsun?' },
    creator: { title: 'Şefe göre', hint: 'Bir hesabın tarifleri' },
    category: { title: 'Kategori', hint: 'Tatlı, çorba, pilav…' },
    pantry: { title: 'Dolabımla', hint: 'Evdekilerle ne çıkar?' },
    menu: { title: 'Menü planla', hint: 'Günlük ya da haftalık' },
    write: { title: 'Tarif yazdır', hint: 'Yapay Zeka Şefi sana yazsın' },
  },

  /** The question cards a tile opens. `ask` is the message sent for the user. */
  guide: {
    /** "Tarifleri bul (3)": the button with how many are picked. */
    actionCount: (action: string, n: number) => `${action} (${n})`,
    otherIngredient: 'Başka bir malzeme yaz',
    ingredient: {
      title: 'İçinde ne olsun?',
      hint: 'Bir ya da birkaç malzeme seç, istersen kendin yaz.',
      action: 'Tarifleri bul',
      ask: (items: string[]) => `İçinde ${list(items)} olan tarifleri getir`,
    },
    write: {
      title: 'Yapay Zeka Şefi neyle yazsın?',
      hint: 'Elindekileri seç; tarif birkaç dakikada Tariflerim’e gelir.',
      action: 'Tarifi yazdır',
      more: 'Daha fazla seçenek',
      ask: (items: string[]) => `${list(items)} ile bana bir tarif yaz`,
    },
    pantry: {
      title: 'Dolabın boş, elinde neler var?',
      hint: 'Seçtiklerinle yapılabilecek tarifleri bulayım.',
      action: 'Ne yapabilirim?',
      keep: 'Seçtiklerimi dolabıma da ekle',
      ask: (items: string[], keep: boolean) => `Elimde ${list(items)} var, ne yapabilirim?${keep ? ' Bunları dolabıma da ekle.' : ''}`,
      /** Sent at once when the pantry already has something. */
      askFull: 'Dolabımla ne pişirebilirim?',
    },
    creator: {
      title: 'Hangi şefin tariflerine bakalım?',
      hint: 'Birini seç ya da adını yaz.',
      placeholder: 'Şef ya da hesap adı yaz',
      ask: creatorAsk,
    },
    category: {
      title: 'Hangi tür yemek?',
      hint: 'Bir kategori seç, istersen süreyi de.',
      action: 'Göster',
      anyTime: 'Süre fark etmez',
      /** `category` is the category's label ("Tatlı"); `minutes` is 0 for any time. */
      ask: (category: string, minutes: number) => `${category} tariflerini getir${minutes ? `, ${minutes} dakikadan kısa olsun` : ''}`,
    },
    menu: {
      title: 'Nasıl bir menü?',
      hint: 'Seçtiklerine göre her gün farklı bir tarif koyarım; eksikleri sonra listene eklerim.',
      action: 'Menüyü hazırla',
      days: (n: number) => (n === 7 ? '1 hafta' : `${n} gün`),
      meals: { breakfast: 'Kahvaltı', lunch: 'Öğle', dinner: 'Akşam' },
      ask: menuAsk,
    },
  },

  /** Ready-made questions under the tiles, filled in with the app's own data. */
  examples: {
    /** Used when the catalogue has no most-used ingredient yet. */
    defaultIngredient: 'bulgur',
    ingredient: (name: string) => `İçinde ${name} olan yemekleri getir`,
    creator: (username: string) => creatorAsk(`@${username}`),
    creatorAny: 'Bir şefin tariflerini getir',
    category: 'Sütlü tatlıları getir',
    pantryEmpty: 'Elimde pirinç ve soğan var, ne yapabilirim?',
    menu: menuAsk(3, 'dinner'),
    write: (first: string, second: string) => `${first} ve ${second} ile bana tarif yaz`,
    writeDefault: 'Tavuk ve patatesle bana tarif yaz',
    morning: 'Kahvaltılık bir şey öner',
    noon: 'Öğle için pratik bir yemek öner',
    evening: 'Akşama tavuk yemeği öner',
    night: 'Gece için hafif bir atıştırmalık öner',
    addToPantry: 'Dolabıma yumurta ve domates ekle',
  },

  /** The cards an answer shows. */
  results: {
    originAi: 'Sana özel',
    originVoice: 'Sesli tarif',
    allAtHome: 'Hepsi evde',
    /** "2 eksik: süt, un…": `names` is the first few missing ingredients. */
    missing: (n: number, names: string) => `${n} eksik: ${names}`,
    opensRecipe: 'Tarifi açar',
    /** The count on a list of recipes; `close` when some only match part of the search. */
    count: (n: number, close: boolean) => `${n} tarif${close ? ' · yakın eşleşmeler var' : ''}`,
    bestHere: (n: number) => `En iyi ${n} tarif burada; daraltmak için aşağıdan sor.`,
    showLess: 'Daha az göster',
    /** `count` is "12" or "8/40" (shown / all that matched). */
    showAll: (count: string) => `Tümünü gör (${count})`,
    menuTitle: 'Menün',
    meals: (n: number) => `${n} öğün`,
    jobDone: 'Tarifin hazır',
    jobFailed: 'Tarif yazılamadı',
    jobFailedHint: 'Tekrar dener misin?',
    jobRunning: 'Yapay Zeka Şefi tarifini yazıyor',
    /** `ingredients` is the first few the recipe is written from. */
    jobEta: (ingredients: string) => `${ingredients} · yaklaşık 1 dakika`,
    jobWait: 'Burada bekleyebilir ya da çıkabilirsin; hazır olunca haber veririz.',
    adaptDone: 'Senin versiyonun hazır',
    adaptFailed: 'Uyarlanamadı',
    adaptEta: (title: string) => `${title} · 10-30 saniye`,
  },

  /** The line that shows what the assistant is doing. */
  work: {
    thinking: 'Düşünüyorum',
    searches: (n: number) => `${n} arama`,
    /** `summary` is "2 arama · 1,2 sn". */
    showSteps: (summary: string) => `${summary}. Adımları göster`,
    hideSteps: 'Adımları gizle',
    hide: 'Gizle',
  },

  errors: {
    /** The stream ended in an error without a message. */
    noAnswer: 'Şu an cevap veremedim, tekrar dene.',
    unavailable: 'Asistan şu an cevap veremedi',
    stopped: 'Durduruldu',
    connectionLost: 'Bağlantı koptu',
  },

  /** Tap to talk, here and wherever else the app listens to a question. */
  dictation: {
    micTitle: 'Mikrofon izni gerekiyor',
    micAndSpeechTitle: 'Mikrofon ve konuşma tanıma izni gerekiyor',
    permissionMessage: 'Sesle sorabilmen için Ayarlar’dan izin vermen gerekiyor.',
    failed: 'Sesini yazıya çeviremedim. Tekrar dener misin?',
    /** Words the speech recognizer should expect in a recipe app. */
    hints: ['tarif', 'pilav', 'bulgur', 'pirinç', 'mercimek', 'tavuk', 'kıyma', 'börek', 'çorba', 'tatlı', 'dolabım', 'alışveriş listesi', 'yapay zeka şefi'],
  },
};
