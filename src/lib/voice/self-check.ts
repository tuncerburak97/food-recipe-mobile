// Self-check for the voice parser and answers (the app has no test runner).
// Run: node src/lib/voice/run-self-check.mjs
//
// The Turkish cases run with the app in Turkish, the English ones with the app in English, and a few
// at the end with an app and a recipe in different languages.

import { getLanguageChoice, setLanguageChoice, stringsFor } from '@/i18n';
import type { Ingredient, IngredientGroup, Recipe } from '@/lib/types';

import { commandHints, parseCommand, type VoiceCommand } from './commands';
import { amountAnswer, amountSpeech, findIngredients, ingredientsLine, ingredientsSpeech } from './ingredients';
import { pageLine, pageSpeech } from './lines';
import { brief, firstSentence, plain, readDuration, spokenClock, spokenDuration, spokenNumber, toSpeech, words } from './text';

type Expect = Partial<VoiceCommand> & { kind: VoiceCommand['kind'] };

const COMMANDS: [string, Expect, { expectMinutes?: boolean }?][] = [
  // next
  ['Sonraki', { kind: 'next' }],
  ['sonraki adıma geç', { kind: 'next' }],
  ['bir sonraki adım', { kind: 'next' }],
  ['Devam et.', { kind: 'next' }],
  ['devam edelim', { kind: 'next' }],
  ['geç', { kind: 'next' }],
  ['Tamam', { kind: 'next' }],
  ['bitti', { kind: 'next' }],
  ['Tamamladım', { kind: 'next' }],
  ['TAMAMLADIM', { kind: 'next' }],
  ['hadi başlayalım', { kind: 'next' }],
  ['sonra ki', { kind: 'next' }],
  // previous
  ['önceki', { kind: 'previous' }],
  ['Önceki adım', { kind: 'previous' }],
  ['onceki', { kind: 'previous' }],
  ['geri', { kind: 'previous' }],
  ['geri dön', { kind: 'previous' }],
  ['bir önceki adıma dön', { kind: 'previous' }],
  // repeat
  ['tekrar', { kind: 'repeat' }],
  ['Tekrarla', { kind: 'repeat' }],
  ['bir daha', { kind: 'repeat' }],
  ['bir daha oku', { kind: 'repeat' }],
  ['ne diyordu', { kind: 'repeat' }],
  ['Ne diyordu?', { kind: 'repeat' }],
  ['tekrar eder misin', { kind: 'repeat' }],
  ['adımı oku', { kind: 'repeat' }],
  ['anlamadım', { kind: 'repeat' }],
  ['Okur musun?', { kind: 'repeat' }],
  ['Sıradaki', { kind: 'next' }],
  ['Sonraki adım lütfen.', { kind: 'next' }],
  ['Kaç gram şeker vardı', { kind: 'amount' }],
  ['Şekerin miktarı ne', { kind: 'amount' }],
  ['zamanlayıcı on dakika', { kind: 'timer', minutes: 10 }],
  ['şimdi 10 dakika pişiriyoruz', { kind: 'unknown' }],
  ['10 dakika fırında kalsın', { kind: 'unknown' }],
  // stop
  ['sus', { kind: 'stop' }],
  ['Dur', { kind: 'stop' }],
  ['tamam sus', { kind: 'stop' }],
  ['yeter', { kind: 'stop' }],
  ['sesi kes', { kind: 'stop' }],
  ['bir dakika', { kind: 'stop' }],
  // off
  ['sesli komutları kapat', { kind: 'off' }],
  ['sesi kapat', { kind: 'off' }],
  ['mikrofonu kapat', { kind: 'off' }],
  ['dinlemeyi bırak', { kind: 'off' }],
  ['beni dinleme artık', { kind: 'off' }],
  // timer
  ['10 dakika kur', { kind: 'timer', minutes: 10 }],
  ['on dakika kur', { kind: 'timer', minutes: 10 }],
  ['On beş dakika kur', { kind: 'timer', minutes: 15 }],
  ['15 dk kur', { kind: 'timer', minutes: 15 }],
  ['yirmi beş dakikalık zamanlayıcı kur', { kind: 'timer', minutes: 25 }],
  ['zamanlayıcıyı 10 dakikaya kur', { kind: 'timer', minutes: 10 }],
  ["zamanlayıcıyı 10'a kur", { kind: 'timer', minutes: 10 }],
  ['yarım saat kur', { kind: 'timer', minutes: 30 }],
  ['bir saat kur', { kind: 'timer', minutes: 60 }],
  ['bir buçuk saat kur', { kind: 'timer', minutes: 90 }],
  ['1 saat 20 dakika kur', { kind: 'timer', minutes: 80 }],
  ['çeyrek saat kur', { kind: 'timer', minutes: 15 }],
  ['beş dakika say', { kind: 'timer', minutes: 5 }],
  ['iki dakika ayarla', { kind: 'timer', minutes: 2 }],
  ['30 saniye kur', { kind: 'timer', minutes: 0.5 }],
  ['10 dakika sonra haber ver', { kind: 'timer', minutes: 10 }],
  ['on dakika', { kind: 'timer', minutes: 10 }],
  ['zamanlayıcı kur', { kind: 'timer', minutes: null }],
  ['Zamanlayıcıyı başlat', { kind: 'timer', minutes: null }],
  ['zaman layıcı kur', { kind: 'timer', minutes: null }],
  ['beş', { kind: 'timer', minutes: 5 }, { expectMinutes: true }],
  ['12', { kind: 'timer', minutes: 12 }, { expectMinutes: true }],
  ['bir dakika', { kind: 'timer', minutes: 1 }, { expectMinutes: true }],
  ['bir dakika daha', { kind: 'timerAdd', minutes: 1 }],
  ['5 dakika ekle', { kind: 'timerAdd', minutes: 5 }],
  ['ne kadar kaldı', { kind: 'timerLeft' }],
  ['kaç dakika kaldı', { kind: 'timerLeft' }],
  ['süre ne kadar', { kind: 'timerLeft' }],
  ['zamanlayıcıyı durdur', { kind: 'timerPause' }],
  ['zamanlayıcıyı iptal et', { kind: 'timerCancel' }],
  ['alarmı kapat', { kind: 'timerCancel' }],
  // goto
  ['3. adıma git', { kind: 'goto', to: 3 }],
  ['adım üç', { kind: 'goto', to: 3 }],
  ['üçüncü adıma geç', { kind: 'goto', to: 3 }],
  ['ilk adım', { kind: 'goto', to: 1 }],
  ['son adıma git', { kind: 'goto', to: 'last' }],
  ['malzemelere dön', { kind: 'goto', to: 'ingredients' }],
  ['atla', { kind: 'skip' }],
  // ingredients and amounts
  ['malzemeler neler', { kind: 'ingredients' }],
  ['malzemeleri oku', { kind: 'ingredients' }],
  ['un ne kadardı?', { kind: 'amount' }],
  ['Un ne kadardı', { kind: 'amount' }],
  ['kaç gram şeker', { kind: 'amount' }],
  ['ne kadar tuz koyuyorduk', { kind: 'amount' }],
  ['kaç yumurta', { kind: 'amount' }],
  ['şeker kaç kaşık', { kind: 'amount' }],
  // questions
  ['tuz yerine ne kullanabilirim', { kind: 'question' }],
  ['bunu fırında yapabilir miyim', { kind: 'question' }],
  ['ne kadar sürer', { kind: 'question' }],
  ['fırını kaç dereceye ayarlayayım', { kind: 'question' }],
  ['kaç kişilik', { kind: 'question' }],
  ['hazır mı', { kind: 'question' }],
  ['yerine yoğurt koysam olur', { kind: 'question' }],
  // ignored chatter
  ['', { kind: 'unknown' }],
  ['evet', { kind: 'unknown' }],
  ['tamam kızım geliyorum birazdan', { kind: 'unknown' }],
  ['şimdi soğanları ekliyoruz ve güzelce karıştırıyoruz', { kind: 'unknown' }],
  ['beş', { kind: 'unknown' }],
];

const ing = (name: string, quantity: number | null, unit: Ingredient['unit'], extra: Partial<Ingredient> = {}): Ingredient => ({
  name,
  original_text: name,
  quantity,
  quantity_max: null,
  unit,
  unit_text: null,
  preparation: null,
  optional: false,
  to_taste: false,
  notes: null,
  ...extra,
});

const group = (id: string, name: string, ingredients: Ingredient[]): IngredientGroup => ({ id, name, component: name, source: 'author', ingredients });

const RECIPE = {
  title: 'Kakaolu kek',
  steps: [
    { order: 1, text: 'Yumurta ve şekeri çırpın.', group_id: 'kek', duration_minutes: 5, temperature_c: null, heat: null },
    { order: 2, text: 'Fırında pişirin.', group_id: 'kek', duration_minutes: 35, temperature_c: 180, heat: null },
    { order: 3, text: 'Sosu kaynatın.', group_id: 'sos', duration_minutes: null, temperature_c: null, heat: null },
  ],
  estimated: [],
  ingredient_groups: [
    group('kek', 'Kek', [
      ing('Un', 3, 'water_glass'),
      ing('Toz şeker', 1.5, 'water_glass'),
      ing('Yumurta', 3, 'piece'),
      ing('Zeytinyağı', 0.5, 'tea_glass'),
      ing('Kabartma tozu', 1, 'pack'),
      ing('Tuz', null, null, { to_taste: true }),
      ing('Su', 1, 'water_glass'),
    ]),
    group('sos', 'Sos için', [ing('Un', 2, 'tbsp'), ing('Pudra şekeri', 2, 'tbsp', { quantity_max: 3 }), ing('Kabak', 1, 'piece')]),
  ],
} as unknown as Recipe;

// ---- English ----

const ENGLISH_COMMANDS: [string, Expect, { expectMinutes?: boolean }?][] = [
  // next
  ['Next', { kind: 'next' }],
  ['next step', { kind: 'next' }],
  ['Next step, please.', { kind: 'next' }],
  ['go to the next step', { kind: 'next' }],
  ['Could you go to the next step?', { kind: 'next' }],
  ['continue', { kind: 'next' }],
  ["let's continue", { kind: 'next' }],
  ['can you continue', { kind: 'next' }],
  ['go on', { kind: 'next' }],
  ['keep going', { kind: 'next' }],
  ['move on', { kind: 'next' }],
  ['Okay', { kind: 'next' }],
  ['OK', { kind: 'next' }],
  ['done', { kind: 'next' }],
  ["I'm done", { kind: 'next' }],
  ['DONE', { kind: 'next' }],
  ['Finished', { kind: 'next' }],
  ['ready', { kind: 'next' }],
  ['start', { kind: 'next' }],
  ["let's start", { kind: 'next' }],
  ['okay can you go to the next step', { kind: 'next' }],
  // previous
  ['previous', { kind: 'previous' }],
  ['Previous step', { kind: 'previous' }],
  ['back', { kind: 'previous' }],
  ['go back', { kind: 'previous' }],
  ['go back one step', { kind: 'previous' }],
  ['one step back', { kind: 'previous' }],
  ['back to the last step', { kind: 'previous' }],
  // repeat
  ['repeat', { kind: 'repeat' }],
  ['Repeat that', { kind: 'repeat' }],
  ['can you repeat that', { kind: 'repeat' }],
  ['again', { kind: 'repeat' }],
  ['say that again', { kind: 'repeat' }],
  ['one more time', { kind: 'repeat' }],
  ['read it again', { kind: 'repeat' }],
  ['read the step', { kind: 'repeat' }],
  ['What?', { kind: 'repeat' }],
  ['Sorry?', { kind: 'repeat' }],
  ['pardon', { kind: 'repeat' }],
  ['what did you say', { kind: 'repeat' }],
  ["I didn't catch that", { kind: 'repeat' }],
  ['what step are we on', { kind: 'question' }],
  // stop
  ['stop', { kind: 'stop' }],
  ['Stop.', { kind: 'stop' }],
  ['okay stop', { kind: 'stop' }],
  ['quiet', { kind: 'stop' }],
  ['be quiet', { kind: 'stop' }],
  ["that's enough", { kind: 'stop' }],
  ['shut up', { kind: 'stop' }],
  ['hold on', { kind: 'stop' }],
  ['wait a minute', { kind: 'stop' }],
  ['one minute', { kind: 'stop' }],
  ['just a second', { kind: 'stop' }],
  ['never mind', { kind: 'stop' }],
  ['turn it off', { kind: 'stop' }],
  // off
  ['turn off voice commands', { kind: 'off' }],
  ['voice off', { kind: 'off' }],
  ['turn the microphone off', { kind: 'off' }],
  ['stop listening', { kind: 'off' }],
  ["don't listen to me", { kind: 'off' }],
  // timer
  ['set a timer for 10 minutes', { kind: 'timer', minutes: 10 }],
  ['set a ten minute timer', { kind: 'timer', minutes: 10 }],
  ['10 minute timer', { kind: 'timer', minutes: 10 }],
  ['timer for fifteen minutes', { kind: 'timer', minutes: 15 }],
  ['set 15 min', { kind: 'timer', minutes: 15 }],
  ['set a timer for twenty five minutes', { kind: 'timer', minutes: 25 }],
  ['start a 25-minute timer', { kind: 'timer', minutes: 25 }],
  ['set the timer to 10', { kind: 'timer', minutes: 10 }],
  ['set a timer for half an hour', { kind: 'timer', minutes: 30 }],
  ['set a timer for an hour', { kind: 'timer', minutes: 60 }],
  ['set a timer for an hour and a half', { kind: 'timer', minutes: 90 }],
  ['timer one and a half hours', { kind: 'timer', minutes: 90 }],
  ['set a timer for 1 hour 20 minutes', { kind: 'timer', minutes: 80 }],
  ['set a timer for a quarter of an hour', { kind: 'timer', minutes: 15 }],
  ['count five minutes', { kind: 'timer', minutes: 5 }],
  ['set two minutes', { kind: 'timer', minutes: 2 }],
  ['set a timer for 30 seconds', { kind: 'timer', minutes: 0.5 }],
  ['remind me in 10 minutes', { kind: 'timer', minutes: 10 }],
  ['let me know in 10 minutes', { kind: 'timer', minutes: 10 }],
  ['ten minutes', { kind: 'timer', minutes: 10 }],
  ['set a timer', { kind: 'timer', minutes: null }],
  ['Start the timer', { kind: 'timer', minutes: null }],
  ['timer', { kind: 'timer', minutes: null }],
  ['resume timer', { kind: 'timer', minutes: null }],
  ['a minute and a half', { kind: 'timer', minutes: 1.5 }],
  ['set it to 5', { kind: 'timer', minutes: 5 }],
  ['set aside 2 eggs', { kind: 'unknown' }],
  ['make it 10', { kind: 'timer', minutes: 10 }, { expectMinutes: true }],
  ['make it 10', { kind: 'unknown' }],
  ['five', { kind: 'timer', minutes: 5 }, { expectMinutes: true }],
  ['12', { kind: 'timer', minutes: 12 }, { expectMinutes: true }],
  ['one', { kind: 'timer', minutes: 1 }, { expectMinutes: true }],
  ['one minute', { kind: 'timer', minutes: 1 }, { expectMinutes: true }],
  ['one more minute', { kind: 'timerAdd', minutes: 1 }],
  ['another minute', { kind: 'timerAdd', minutes: 1 }],
  ['add 5 minutes', { kind: 'timerAdd', minutes: 5 }],
  ['5 more minutes', { kind: 'timerAdd', minutes: 5 }],
  ['add 5 minutes to the timer', { kind: 'timerAdd', minutes: 5 }],
  ['how much time is left', { kind: 'timerLeft' }],
  ['how many minutes left', { kind: 'timerLeft' }],
  ['how long is left on the timer', { kind: 'timerLeft' }],
  ['time left', { kind: 'timerLeft' }],
  ['how much longer', { kind: 'timerLeft' }],
  ['check the timer', { kind: 'timerLeft' }],
  ['is the timer running', { kind: 'timerLeft' }],
  ['how many steps are left', { kind: 'question' }],
  ['pause the timer', { kind: 'timerPause' }],
  ['stop the timer', { kind: 'timerPause' }],
  ['cancel the timer', { kind: 'timerCancel' }],
  ['reset the timer', { kind: 'timerCancel' }],
  ['turn off the alarm', { kind: 'timerCancel' }],
  ['stop the alarm', { kind: 'timerCancel' }],
  // goto
  ['go to step 3', { kind: 'goto', to: 3 }],
  ['step three', { kind: 'goto', to: 3 }],
  ['step number 4', { kind: 'goto', to: 4 }],
  ['go to the third step', { kind: 'goto', to: 3 }],
  ['3rd step', { kind: 'goto', to: 3 }],
  ['first step', { kind: 'goto', to: 1 }],
  ['go to the last step', { kind: 'goto', to: 'last' }],
  ['back to the ingredients', { kind: 'goto', to: 'ingredients' }],
  ['repeat step 2', { kind: 'goto', to: 2 }],
  ['skip', { kind: 'skip' }],
  ['skip this step', { kind: 'skip' }],
  // ingredients and amounts
  ['what are the ingredients', { kind: 'ingredients' }],
  ['read the ingredients', { kind: 'ingredients' }],
  ['ingredients', { kind: 'ingredients' }],
  ['what do I need', { kind: 'ingredients' }],
  ['how much flour?', { kind: 'amount' }],
  ['How much flour was it', { kind: 'amount' }],
  ['how many eggs', { kind: 'amount' }],
  ['how much salt do I add', { kind: 'amount' }],
  ['how many cups of sugar', { kind: 'amount' }],
  ["what's the amount of sugar", { kind: 'amount' }],
  // questions
  ['what can I use instead of salt', { kind: 'question' }],
  ['can I make this in the oven', { kind: 'question' }],
  ['how long does it take', { kind: 'question' }],
  ['how many degrees should the oven be', { kind: 'question' }],
  ['how many servings', { kind: 'question' }],
  ['is it ready', { kind: 'question' }],
  ['which step am I on', { kind: 'question' }],
  ["what's next", { kind: 'question' }],
  ['I could use yogurt instead', { kind: 'question' }],
  ['hey chef can I use margarine', { kind: 'question' }],
  ['can I skip the eggs', { kind: 'question' }],
  // ignored chatter
  ['', { kind: 'unknown' }],
  ['yes', { kind: 'unknown' }],
  ["okay honey I'm coming in a minute", { kind: 'unknown' }],
  ['now we add the onions and stir well', { kind: 'unknown' }],
  ['now we cook it for 10 minutes', { kind: 'unknown' }],
  ['leave it in the oven for 10 minutes', { kind: 'unknown' }],
  ['five', { kind: 'unknown' }],
  ['ok thanks', { kind: 'unknown' }],
  // Turkish is not understood while the app speaks English
  ['sonraki', { kind: 'unknown' }],
];

const ENGLISH_RECIPE = {
  title: 'Chocolate cake',
  text_language: 'en',
  steps: [
    { order: 1, text: 'Whisk the eggs and sugar.', group_id: 'cake', duration_minutes: 5, temperature_c: null, heat: null },
    { order: 2, text: 'Bake in the oven.', group_id: 'cake', duration_minutes: 35, temperature_c: 180, heat: null },
    { order: 3, text: 'Simmer the sauce for 2 minutes.', group_id: 'sauce', duration_minutes: 2, temperature_c: null, heat: null },
  ],
  estimated: [],
  ingredient_groups: [
    group('cake', 'Cake', [
      ing('Flour', 3, 'cup'),
      ing('Granulated sugar', 1.5, 'cup'),
      ing('Eggs', 3, 'piece'),
      ing('Olive oil', 0.5, 'cup'),
      ing('Baking powder', 1, 'tsp'),
      ing('Salt', null, null, { to_taste: true }),
      ing('Water', 1, 'cup'),
      ing('Onion', 0.5, 'piece'),
    ]),
    group('sauce', 'For the sauce', [
      ing('Flour', 2, 'tbsp'),
      ing('Powdered sugar', 2, 'tbsp', { quantity_max: 3 }),
      ing('Extra virgin olive oil', 0.25, 'cup'),
      ing('Zucchini', 1, 'piece'),
    ]),
  ],
} as unknown as Recipe;

/** The commands the app's own texts tell the user to say, per language: each has to be understood. */
const ADVERTISED: Record<'tr' | 'en', [string, Expect][]> = {
  tr: [
    ['sonraki', { kind: 'next' }],
    ['önceki', { kind: 'previous' }],
    ['tekrar', { kind: 'repeat' }],
    ['10 dakika kur', { kind: 'timer', minutes: 10 }],
    ['başla', { kind: 'next' }],
    ['tamam', { kind: 'next' }],
    ['zamanlayıcı kur', { kind: 'timer', minutes: null }],
    ['zamanlayıcı devam', { kind: 'timer', minutes: null }],
    ['un ne kadardı?', { kind: 'amount' }],
  ],
  en: [
    ['next', { kind: 'next' }],
    ['back', { kind: 'previous' }],
    ['repeat', { kind: 'repeat' }],
    ['10 minute timer', { kind: 'timer', minutes: 10 }],
    ['start', { kind: 'next' }],
    ['okay', { kind: 'next' }],
    ['set a timer', { kind: 'timer', minutes: null }],
    ['resume timer', { kind: 'timer', minutes: null }],
    ['how much flour?', { kind: 'amount' }],
  ],
};

/** Returns the failures; empty means all good. */
export function runSelfCheck(): string[] {
  const chosen = getLanguageChoice();
  try {
    return check();
  } finally {
    setLanguageChoice(chosen);
  }
}

function check(): string[] {
  const fails: string[] = [];
  const eq = (label: string, got: unknown, want: unknown) => {
    if (JSON.stringify(got) !== JSON.stringify(want)) fails.push(`${label}\n    got:  ${JSON.stringify(got)}\n    want: ${JSON.stringify(want)}`);
  };

  // ---- Turkish: the app in Turkish, a Turkish recipe ----
  setLanguageChoice('tr');

  for (const [text, want, opts] of COMMANDS) {
    const got = parseCommand(text, opts);
    const picked = Object.fromEntries(Object.keys(want).map((k) => [k, (got as Record<string, unknown>)[k]]));
    eq(`parse "${text}"${opts?.expectMinutes ? ' (expecting minutes)' : ''}`, picked, want);
  }

  eq('words', words("10'luk Zamanlayıcı KUR, İki şey."), ['10luk', 'zamanlayici', 'kur', 'iki', 'sey']);
  eq('duration 1,5 saat', readDuration(words('1,5 saat')), { minutes: 90, bare: false });
  eq('spoken 10', spokenDuration(10), '10 dakika');
  eq('spoken 0.5', spokenDuration(0.5), '30 saniye');
  eq('spoken 90', spokenDuration(90), '1 saat 30 dakika');
  eq('clock', spokenClock(252_000), '4 dakika 12 saniye');
  eq('speech', toSpeech('Fırını 180°C’ye ısıt, 2–3 dk pişir. ½ su bardağı, 1½ kaşık, 200 gr un.'), 'Fırını 180 dereceye ısıt, 2 ila 3 dakika pişir. yarım su bardağı, 1 buçuk kaşık, 200 gram un.');
  eq('speech markdown', toSpeech('**Evet**, olur:\n- az tuz\n- biraz su'), 'Evet, olur: az tuz. biraz su');
  eq('plain', plain('**Evet**, olur:\n- az tuz\n- biraz su 🙂'), 'Evet, olur: az tuz. biraz su');
  eq('first sentence', firstSentence('Evet, olur. Biraz su ekle.'), ['Evet, olur.', 'Biraz su ekle.']);
  eq('brief', brief('Birinci cümle. İkinci cümle biraz daha uzun. Üçüncü.', 30), 'Birinci cümle.');

  const names = (text: string, groupId?: string) => findIngredients(RECIPE, text, groupId).map((h) => `${h.group.id}:${h.ingredient.name}`);
  eq('find un', names('un ne kadardı'), ['kek:Un', 'sos:Un']);
  eq('find un in sos step', names('unu ne kadar koyuyorduk', 'sos'), ['sos:Un', 'kek:Un']);
  eq('find şeker (partial)', names('kaç gram şeker'), ['kek:Toz şeker', 'sos:Pudra şekeri']);
  eq('find toz şeker (full)', names('toz şeker ne kadar'), ['kek:Toz şeker']);
  eq('find zeytin yağı', names('zeytin yağı ne kadar'), ['kek:Zeytinyağı']);
  eq('find su bardağı is a measure', names('kaç su bardağı un'), ['kek:Un', 'sos:Un']);
  eq('find yumurtayı', names('kaç tane yumurta'), ['kek:Yumurta']);
  eq('find kabağı (soft k)', names('kabağı ne kadar'), ['sos:Kabak']);
  eq('find nothing', names('tavuk ne kadar'), []);
  eq('find no false "un"', names('unuttum ne kadardı'), []);

  eq('answer un', amountAnswer(RECIPE, 'un ne kadardı')?.spoken, 'Kek için 3 su bardağı un, sos için 2 yemek kaşığı un.');
  eq('answer yumurta', amountAnswer(RECIPE, 'kaç yumurta'), { spoken: '3 adet yumurta.', lines: ['Yumurta: 3 adet'] });
  eq('answer toz şeker', amountAnswer(RECIPE, 'toz şeker ne kadar')?.spoken, '1 buçuk su bardağı toz şeker.');
  eq('answer tuz', amountAnswer(RECIPE, 'tuz ne kadar')?.spoken, 'Tuz göz kararı.');
  eq('answer pudra', amountAnswer(RECIPE, 'pudra şekeri ne kadar')?.spoken, '2 ila 3 yemek kaşığı pudra şekeri.');
  eq('answer zeytinyağı', amountAnswer(RECIPE, 'zeytinyağı ne kadar')?.spoken, 'Yarım çay bardağı zeytinyağı.');
  eq('ingredients line', ingredientsLine(RECIPE).startsWith('10 malzeme var. Kek için: 3 su bardağı un, 1 buçuk su bardağı toz şeker'), true);

  eq('page 0', pageLine(RECIPE, 0), 'Önce malzemeleri hazırlayalım. 10 malzeme var. Hazır olunca “başla” de.');
  eq('page 0 read only', pageLine(RECIPE, 0, { listening: false }), 'Önce malzemeleri hazırlayalım. 10 malzeme var.');
  eq('page 1', pageLine(RECIPE, 1, { teachTimer: true }), 'Adım 1. Yumurta ve şekeri çırpın. 5 dakika sürer. Zamanlayıcı için “zamanlayıcı kur” de.');
  eq('page 2', pageLine(RECIPE, 2), 'Adım 2. Fırında pişirin. 35 dakika sürer. 180 derece.');
  eq('page last', pageLine(RECIPE, 3), 'Son adım. Sosu kaynatın.');
  eq('page done', pageLine(RECIPE, 4), 'Tebrikler, tarif tamam. Afiyet olsun.');

  const picked = (got: VoiceCommand, want: Expect) => Object.fromEntries(Object.keys(want).map((k) => [k, (got as Record<string, unknown>)[k]]));
  /** Every command quoted in the app's texts of a language is said somewhere in them, and is understood. */
  const advertised = (lang: 'tr' | 'en') => {
    const texts = JSON.stringify([Object.values(stringsFor(lang).voice.say).filter((v) => typeof v === 'string'), stringsFor(lang).voice.page.teachTimer, stringsFor(lang).voice.page.prepare(1, true), stringsFor(lang).voice.say.timesUp('x', true), stringsFor(lang).voice.sheet.intro]).toLocaleLowerCase(lang);
    for (const [text, want] of ADVERTISED[lang]) {
      eq(`${lang} texts quote "${text}"`, texts.includes(text.replace('?', '').toLocaleLowerCase(lang)), true);
      eq(`${lang} advertised "${text}"`, picked(parseCommand(text), want), want);
    }
  };
  advertised('tr');
  eq('tr one utterance for a Turkish recipe', pageSpeech(RECIPE, 1), [{ text: 'Adım 1. Yumurta ve şekeri çırpın. 5 dakika sürer.', lang: 'tr' }]);
  eq('tr hints', commandHints().includes('sonraki'), true);
  eq('tr does not understand English', parseCommand('next step').kind, 'unknown');
  eq('tr asked for English', parseCommand('next step', { lang: 'en' }).kind, 'next');

  // ---- English: the app in English, an English recipe ----
  setLanguageChoice('en');

  for (const [text, want, opts] of ENGLISH_COMMANDS) {
    eq(`en parse "${text}"${opts?.expectMinutes ? ' (expecting minutes)' : ''}`, picked(parseCommand(text, opts), want), want);
  }
  advertised('en');
  eq('en hints', commandHints().includes('next'), true);
  eq('en asked for Turkish', parseCommand('sonraki adıma geç', { lang: 'tr' }).kind, 'next');

  eq('en words', words("What's the 10-minute Timer?"), ['whats', 'the', '10', 'minute', 'timer']);
  const minutes = (text: string) => readDuration(words(text))?.minutes;
  eq('en duration 1.5 hours', readDuration(words('1.5 hours')), { minutes: 90, bare: false });
  eq('en duration an hour and a half', minutes('an hour and a half'), 90);
  eq('en duration two and a half minutes', minutes('two and a half minutes'), 2.5);
  eq('en duration half an hour', minutes('half an hour'), 30);
  eq('en duration a quarter of an hour', minutes('a quarter of an hour'), 15);
  eq('en duration 1 hour 20 minutes', minutes('1 hour 20 minutes'), 80);
  eq('en duration 90 seconds', minutes('90 seconds'), 1.5);
  eq('en duration a couple of minutes', minutes('a couple of minutes'), 2);
  eq('en duration twenty-five minutes', minutes('twenty-five minutes'), 25);
  eq('en duration one hundred and twenty minutes', minutes('one hundred and twenty minutes'), 120);
  eq('en duration 10min', minutes('10min'), 10);
  eq('en duration bare', readDuration(words('set it to 10')), { minutes: 10, bare: true });
  eq('en duration "one" the pronoun', readDuration(words('the next one please')), null);
  eq('en duration in Turkish on request', readDuration(words('yarım saat'), 'tr'), { minutes: 30, bare: false });

  eq('en spoken 10', spokenDuration(10), '10 minutes');
  eq('en spoken 1', spokenDuration(1), '1 minute');
  eq('en spoken 0.5', spokenDuration(0.5), '30 seconds');
  eq('en spoken 90', spokenDuration(90), '1 hour 30 minutes');
  eq('en clock', spokenClock(252_000), '4 minutes 12 seconds');
  eq('en clock singular', spokenClock(61_000), '1 minute 1 second');
  eq('en clock in Turkish on request', spokenClock(252_000, 'tr'), '4 dakika 12 saniye');
  eq('en numbers', [0.5, 1.5, 0.25, 2, 0.75, 2.33, 1.2].map((n) => spokenNumber(n)), ['half', '1 and a half', 'a quarter', '2', 'three quarters', '2 and a third', '1.2']);
  eq('en numbers in Turkish on request', [0.5, 1.5].map((n) => spokenNumber(n, 'tr')), ['yarım', '1 buçuk']);
  eq(
    'en speech',
    toSpeech('Preheat the oven to 350°F. Add ½ cup sugar, 1½ tsp salt and 2–3 tbsp oil, then bake 25 min.'),
    'Preheat the oven to 350 degrees Fahrenheit. Add half a cup sugar, 1 and a half teaspoons salt and 2 to 3 tablespoons oil, then bake 25 minutes.',
  );
  eq(
    'en speech plain fractions and metric',
    toSpeech('Use 1/2 cup milk, 1 1/2 cups flour, 200 g butter, 1 tsp salt and ¼ tsp pepper at 180°C. ½ an onion, 8 oz cheese, 1 lb beef.'),
    'Use half a cup milk, 1 and a half cups flour, 200 grams butter, 1 teaspoon salt and a quarter of a teaspoon pepper at 180 degrees Celsius. half an onion, 8 ounces cheese, 1 pound beef.',
  );
  eq('en speech leaves words alone', toSpeech('Add 2 garlic cloves, 3 large eggs and a dozen olives.'), 'Add 2 garlic cloves, 3 large eggs and a dozen olives.');
  eq('en speech markdown', toSpeech('**Yes**, that works:\n- less salt\n- a little water'), 'Yes, that works: less salt. a little water');
  eq('en speech of Turkish text', toSpeech('Fırını 180°C’ye ısıt, 2–3 dk pişir.', 'tr'), 'Fırını 180 dereceye ısıt, 2 ila 3 dakika pişir.');
  eq('en first sentence', firstSentence('Yes, that works. Add a little water.'), ['Yes, that works.', 'Add a little water.']);
  eq('en brief', brief('First sentence. The second one is a little longer. Third.', 30), 'First sentence.');

  const found = (text: string, groupId?: string) => findIngredients(ENGLISH_RECIPE, text, groupId).map((h) => `${h.group.id}:${h.ingredient.name}`);
  eq('en find flour', found('how much flour'), ['cake:Flour', 'sauce:Flour']);
  eq('en find flour in the sauce step', found('how much flour was it', 'sauce'), ['sauce:Flour', 'cake:Flour']);
  eq('en find sugar (partial)', found('how much sugar'), ['cake:Granulated sugar', 'sauce:Powdered sugar']);
  eq('en find granulated sugar (full)', found('how much granulated sugar'), ['cake:Granulated sugar']);
  eq('en find olive oil (shortest full name)', found('how much olive oil do I need'), ['cake:Olive oil']);
  eq('en find extra virgin olive oil', found('how much extra virgin olive oil'), ['sauce:Extra virgin olive oil']);
  eq('en find cups is a measure', found('how many cups of flour'), ['cake:Flour', 'sauce:Flour']);
  eq('en find egg (singular)', found('how many egg'), ['cake:Eggs']);
  eq('en find eggs', found('how many eggs do I need'), ['cake:Eggs']);
  eq('en find nothing', found('how much chicken'), []);

  eq('en answer flour', amountAnswer(ENGLISH_RECIPE, 'how much flour')?.spoken, 'For the cake: 3 cups of flour, for the sauce: 2 tablespoons of flour.');
  eq('en answer eggs', amountAnswer(ENGLISH_RECIPE, 'how many eggs'), { spoken: '3 eggs.', lines: ['Eggs: 3'] });
  eq('en answer granulated sugar', amountAnswer(ENGLISH_RECIPE, 'how much granulated sugar')?.spoken, '1 and a half cups of granulated sugar.');
  eq('en answer salt', amountAnswer(ENGLISH_RECIPE, 'how much salt'), { spoken: 'Salt, to taste.', lines: ['Salt: To taste'] });
  eq('en answer powdered sugar', amountAnswer(ENGLISH_RECIPE, 'how much powdered sugar')?.spoken, '2 to 3 tablespoons of powdered sugar.');
  eq('en answer olive oil', amountAnswer(ENGLISH_RECIPE, 'how much olive oil')?.spoken, 'Half a cup of olive oil.');
  eq('en answer onion', amountAnswer(ENGLISH_RECIPE, 'how much onion')?.spoken, 'Half an onion.');
  eq('en answer quarter cup', amountAnswer(ENGLISH_RECIPE, 'how much extra virgin olive oil')?.spoken, 'A quarter of a cup of extra virgin olive oil.');
  eq('en answer baking powder', amountAnswer(ENGLISH_RECIPE, 'how much baking powder')?.spoken, '1 teaspoon of baking powder.');
  eq(
    'en ingredients line',
    ingredientsLine(ENGLISH_RECIPE),
    'There are 12 ingredients. For the cake: 3 cups of flour, 1 and a half cups of granulated sugar, 3 eggs, half a cup of olive oil, 1 teaspoon of baking powder, salt, 1 cup of water, half an onion. For the sauce: 2 tablespoons of flour, 2 to 3 tablespoons of powdered sugar, a quarter of a cup of extra virgin olive oil, 1 zucchini.',
  );

  eq('en page 0', pageLine(ENGLISH_RECIPE, 0), 'Let’s get the ingredients ready first. There are 12 ingredients. Say “start” when you’re ready.');
  eq('en page 0 read only', pageLine(ENGLISH_RECIPE, 0, { listening: false }), 'Let’s get the ingredients ready first. There are 12 ingredients.');
  eq('en page 1', pageLine(ENGLISH_RECIPE, 1, { teachTimer: true }), 'Step 1. Whisk the eggs and sugar. Takes 5 minutes. Say “set a timer” to time it.');
  eq('en page 2', pageLine(ENGLISH_RECIPE, 2), 'Step 2. Bake in the oven. Takes 35 minutes. 180 degrees Celsius.');
  eq('en page last (the step says its time)', pageLine(ENGLISH_RECIPE, 3), 'Last step. Simmer the sauce for 2 minutes.');
  eq('en page done', pageLine(ENGLISH_RECIPE, 4), 'Well done, the recipe is finished. Enjoy your meal.');
  eq('en one utterance for an English recipe', pageSpeech(ENGLISH_RECIPE, 2), [{ text: 'Step 2. Bake in the oven. Takes 35 minutes. 180 degrees Celsius.', lang: 'en' }]);

  // ---- The app in English, a Turkish recipe: the voice's words in English, the recipe's in Turkish ----
  eq('en app, tr recipe: page', pageSpeech(RECIPE, 1, { teachTimer: true }), [
    { text: 'Step 1.', lang: 'en' },
    { text: 'Yumurta ve şekeri çırpın.', lang: 'tr' },
    { text: 'Takes 5 minutes. Say “set a timer” to time it.', lang: 'en' },
  ]);
  eq('en app, tr recipe: page 0', pageSpeech(RECIPE, 0), [{ text: 'Let’s get the ingredients ready first. There are 10 ingredients. Say “start” when you’re ready.', lang: 'en' }]);
  const list = ingredientsSpeech(RECIPE);
  eq('en app, tr recipe: list', [list.length, list[0], list[1].lang, list[1].text.startsWith('Kek için: 3 su bardağı un, 1 buçuk su bardağı toz şeker')], [2, { text: 'There are 10 ingredients.', lang: 'en' }, 'tr', true]);
  eq('en app, tr recipe: amounts are the recipe’s', amountSpeech(RECIPE, 'un ne kadardı', null, 'tr'), {
    speech: [{ lang: 'tr', text: 'Kek için 3 su bardağı un, sos için 2 yemek kaşığı un.' }],
    lines: ['Kek · Un: 3 su bardağı', 'Sos için · Un: 2 yemek kaşığı'],
  });
  eq('en app, tr recipe: no amount is the app’s', amountSpeech(RECIPE, 'tuz ne kadar', null, 'tr')?.speech, [{ lang: 'en', text: 'Tuz, to taste.' }]);

  // ---- The app in Turkish, an English recipe ----
  setLanguageChoice('tr');
  eq('tr app, en recipe: page', pageSpeech(ENGLISH_RECIPE, 2), [
    { text: 'Adım 2.', lang: 'tr' },
    { text: 'Bake in the oven.', lang: 'en' },
    { text: '35 dakika sürer. 180 derece.', lang: 'tr' },
  ]);
  eq('tr app, en recipe: amounts are the recipe’s', amountSpeech(ENGLISH_RECIPE, 'flour ne kadar')?.speech, [{ lang: 'en', text: 'For the cake: 3 cups of flour, for the sauce: 2 tablespoons of flour.' }]);
  eq('tr app, en recipe: no amount is the app’s', amountSpeech(ENGLISH_RECIPE, 'salt ne kadar')?.speech, [{ lang: 'tr', text: 'Salt göz kararı.' }]);
  eq('tr app, en recipe: list', ingredientsSpeech(ENGLISH_RECIPE)[0], { text: '12 malzeme var.', lang: 'tr' });
  return fails;
}
