// Turns one heard sentence into a cook mode command. Pure TypeScript (no React Native), checked by
// `node src/lib/voice/run-self-check.mjs`.
//
// The kitchen is noisy (a reel playing, people talking), so short commands only count when the
// sentence is short and made of command words; long sentences only become questions when they
// sound like one. Everything else is "unknown" and is ignored quietly.
//
// There is one grammar per language the app speaks, Turkish and English, with the same intents. The
// user is understood in the app's language (`getLang()`), whatever language the recipe is written in.

import { getLang, type Lang } from '@/i18n';

import { hasSeq, ordinal, readDuration, readNumber, timeUnit, words } from './text';

export type VoiceCommand =
  | { kind: 'next' }
  | { kind: 'skip' }
  | { kind: 'previous' }
  | { kind: 'repeat' }
  | { kind: 'goto'; to: number | 'last' | 'ingredients' }
  | { kind: 'stop' }
  | { kind: 'off' }
  /** `minutes: null` = use the step's own time. */
  | { kind: 'timer'; minutes: number | null }
  | { kind: 'timerAdd'; minutes: number }
  | { kind: 'timerPause' }
  | { kind: 'timerCancel' }
  | { kind: 'timerLeft' }
  | { kind: 'ingredients' }
  /** "un ne kadardı?" / "how much flour?": answered from the recipe when the ingredient is found, else asked. */
  | { kind: 'amount'; text: string }
  | { kind: 'question'; text: string }
  | { kind: 'unknown'; text: string };

export interface ParseOptions {
  /** The app just asked "Kaç dakika kurayım?": a bare number is an answer. */
  expectMinutes?: boolean;
  /** The language the user speaks. Without it, the app's language. */
  lang?: Lang;
}

/** The words of one language that tell a short command from chatter. */
interface Lexicon {
  /** Words that carry no command of their own. */
  filler: Set<string>;
  /** Every command word of the language, clear and everyday ones. */
  commandWords: Set<string>;
  /** Question particles (Turkish "mı"); they do not count as words of a command. */
  isMarker: (token: string) => boolean;
}

// ======== Turkish ========

// Clear command words: they count even with one unrelated word around them.
const NEXT = ['sonraki', 'sonrakine', 'sonrakini', 'siradaki', 'siradakine', 'devam', 'ilerle', 'tamamladim', 'tamamlandi', 'bitirdim', 'hallettim', 'yaptim', 'hazirim', 'basla', 'baslayalim', 'baslayabiliriz', 'gecelim', 'gecebiliriz'];
const PREVIOUS = ['onceki', 'oncekine', 'oncekini', 'geriye'];
const REPEAT = ['tekrar', 'tekrarla', 'tekrarlar', 'tekrarlayalim', 'tekrarlasana', 'neydi', 'anlamadim', 'duyamadim'];
const STOP = ['sus', 'sussana', 'susar', 'sustur', 'yeter', 'sessiz', 'sessizlik', 'durdur'];
const SKIP = ['atla', 'atlayalim', 'atlasana', 'isaretlemeden'];
// Everyday words: they count only when nothing else was said ("tamam" alone, not "tamam geliyorum").
const NEXT_LOOSE = ['tamam', 'tamamdir', 'bitti', 'oldu', 'gec', 'hazir', 'ileri', 'okey', 'ok'];
const PREVIOUS_LOOSE = ['geri'];
const REPEAT_LOOSE = ['yeniden', 'efendim', 'oku', 'okur', 'okusana', 'okuyabilir'];
const STOP_LOOSE = ['dur', 'kes', 'bekle', 'kapat', 'kapa'];

const STOP_PHRASES = [
  ['sesi', 'kes'],
  ['sesini', 'kes'],
];
const REPEAT_PHRASES = [
  ['bir', 'daha'],
  ['ne', 'diyordu'],
  ['ne', 'dedin'],
  ['ne', 'demisti'],
  ['ne', 'diyor'],
  ['ne', 'yaziyor'],
];

const COMMAND_WORDS = new Set([
  ...NEXT,
  ...PREVIOUS,
  ...REPEAT,
  ...STOP,
  ...SKIP,
  ...NEXT_LOOSE,
  ...PREVIOUS_LOOSE,
  ...REPEAT_LOOSE,
  ...STOP_LOOSE,
]);

/** Words that carry no command of their own: "hadi", "lütfen", "bu adımı", "et" (devam et). */
const FILLER = new Set([
  'lutfen', 'hadi', 'haydi', 'simdi', 'evet', 'peki', 'su', 'artik', 'bakalim', 'ya', 'abi', 'abla', 'canim',
  'sef', 'asistan', 'o', 'bu', 'adim', 'adima', 'adimi', 'adimdan', 'bir', 'et', 'edelim', 'ediyorum', 'edin',
  'eder', 'etsene', 'etsin', 'edebilir', 'git', 'gidelim', 'don', 'donelim', 'ama', 'de', 'da', 'ki', 'ben',
  'biz', 'bana', 'soyle', 'soyler', 'misin', 'musun', 'mi', 'mu', 'tane',
]);

const QUESTION_WORDS = new Set(['ne', 'neden', 'niye', 'nicin', 'nasil', 'hangi', 'hangisi', 'kac', 'nerede', 'nereye', 'kim', 'neyle', 'neyi', 'neler', 'nedir']);
/** Question particles (folded): mı, mi, mu, mü and their endings. */
const MARKER = /^(mi|mu)(sin|sun|yim|yum|yiz|yuz|siniz|sunuz|dir|dur|ydi|ydu|ymis|ymus)?$/;
const HELP = /^(soyle|soyler|anlat|acikla|oner|yardim|ogret|bilgi|tavsiye|fikir)/;

const OFF_NOUN = /^(ses|sesi|sesli|dinleme|dinlemeyi|mikrofon|mikrofonu|komut|komutu|komutlar|komutlari)$/;
const OFF_VERB = /^(kapat|kapa$|kapansin|birak|bitir|iptal)/;

const TIMER_NOUN = /^(zamanlayici|sayac|alarm|timer|kronometre|sure$|sureyi$)/;
const SET_VERB = /^(kur|ayarla|baslat|say$|sayar|saysana|tut$|tutar|tutsana|hatirlat|uyar|haber|calistir|koy$|koyar|koysana)/;
const PAUSE_VERB = /^(durdur|duraklat|beklet|dondur)/;
const CANCEL_VERB = /^(iptal|kapat|kapa$|sil$|sifirla|kaldir|bitir|sustur|kes$)/;
const ADD_WORD = /^(daha|ekle|uzat|ilave)/;
const LEFT_WORD = /^kal(di|mis)/;

/** Words after "kaç" / "ne kadar" that make it a time or servings question, not an amount. */
const NOT_AMOUNT_AFTER_KAC = /^(kisilik|kisi|dakika|dk|saat|saniye|derece|adim|kalori|porsiyon|gun)/;
const NOT_AMOUNT_AFTER_KADAR = /^(sur|pis|kayna|bekle|zaman|sure|dinlen|kizar|kavur|demlen|mayala)/;

/** Joins words a recognizer sometimes splits: "sonra ki" -> "sonraki", "zaman layıcı" -> "zamanlayıcı". */
function mend(tokens: string[]): string[] {
  const out: string[] = [];
  for (let i = 0; i < tokens.length; i++) {
    const a = tokens[i];
    const b = tokens[i + 1];
    if (b && ((a === 'sonra' && b === 'ki') || (a === 'once' && b === 'ki') || (a === 'zaman' && b.startsWith('layici')))) {
      out.push(a + b);
      i += 1;
    } else {
      out.push(a);
    }
  }
  return out;
}

function isMarker(t: string) {
  return MARKER.test(t);
}

const TR: Lexicon = { filler: FILLER, commandWords: COMMAND_WORDS, isMarker };

/**
 * True when the sentence is a short command made of these words. Clear words allow one unrelated
 * word around them ("sonraki gelsin"); everyday words need the sentence to be only that ("tamam").
 */
function short(lex: Lexicon, tokens: string[], clear: string[], loose: string[], phrases: string[][] = []): boolean {
  const meaningful = tokens.filter((t) => !lex.filler.has(t) && !lex.isMarker(t));
  const hitPhrases = phrases.filter((p) => hasSeq(tokens, p));
  const inPhrase = new Set(hitPhrases.flat());
  if (meaningful.filter((t) => !inPhrase.has(t)).length > 4) return false;
  const hitClear = hitPhrases.length > 0 || meaningful.some((t) => clear.includes(t));
  const hitLoose = meaningful.some((t) => loose.includes(t));
  if (!hitClear && !hitLoose) return false;
  const others = meaningful.filter((t) => !lex.commandWords.has(t) && !inPhrase.has(t));
  return hitClear ? others.length <= 1 : others.length === 0;
}

/** Only numbers, time units and filler: "on beş dakika", "yarım saat". */
function onlyDuration(tokens: string[]): boolean {
  return tokens.every((t) => FILLER.has(t) || t === 'bucuk' || timeUnit(t, 'tr') != null || readNumber([t], 0, 'tr') != null);
}

function asksQuestion(tokens: string[], raw: string): boolean {
  return raw.includes('?') || tokens.some((t) => QUESTION_WORDS.has(t) || isMarker(t));
}

function timerCommand(tokens: string[], expectMinutes: boolean): VoiceCommand | null {
  const noun = tokens.some((t) => TIMER_NOUN.test(t));
  const setVerb = tokens.some((t) => SET_VERB.test(t));
  const duration = readDuration(tokens, 'tr');
  const howMuch = hasSeq(tokens, ['ne', 'kadar']) || tokens.includes('kac') || tokens.includes('durumda');

  if (tokens.some((t) => LEFT_WORD.test(t)) && (noun || howMuch || tokens.some((t) => timeUnit(t, 'tr') != null) || tokens.length <= 3)) {
    return { kind: 'timerLeft' };
  }
  if (noun) {
    if (howMuch && !setVerb) return { kind: 'timerLeft' };
    if (tokens.some((t) => PAUSE_VERB.test(t))) return { kind: 'timerPause' };
    if (tokens.some((t) => CANCEL_VERB.test(t))) return { kind: 'timerCancel' };
    if (setVerb || duration || tokens.length <= 2 || tokens.includes('devam') || tokens.includes('tekrar')) {
      return { kind: 'timer', minutes: duration?.minutes ?? null };
    }
    return null;
  }
  if (duration && !duration.bare) {
    if (tokens.some((t) => ADD_WORD.test(t)) && !setVerb) return { kind: 'timerAdd', minutes: duration.minutes };
    if (setVerb) return { kind: 'timer', minutes: duration.minutes };
    if (onlyDuration(tokens)) {
      // "Bir dakika!" means "hold on", not a one minute timer.
      if (!expectMinutes && (hasSeq(tokens, ['bir', 'dakika']) || hasSeq(tokens, ['bir', 'saniye']))) return { kind: 'stop' };
      return { kind: 'timer', minutes: duration.minutes };
    }
  }
  if (expectMinutes && duration && onlyDuration(tokens)) return { kind: 'timer', minutes: duration.minutes };
  return null;
}

function gotoCommand(tokens: string[]): VoiceCommand | null {
  if (tokens.some((t) => /^malzemeler(e|in)?$/.test(t)) && tokens.some((t) => /^(don|git|gec|gel|ac$|acsana)/.test(t))) {
    return { kind: 'goto', to: 'ingredients' };
  }
  const at = tokens.findIndex((t) => /^adim/.test(t));
  if (at < 0 || tokens.length > 5 || tokens.includes('geri') || tokens.includes('ileri')) return null;
  const before = tokens[at - 1];
  if (before === 'son') return { kind: 'goto', to: 'last' };
  const nth = ordinal(before, 'tr');
  if (nth) return { kind: 'goto', to: nth };
  if (before && /^\d+$/.test(before)) return { kind: 'goto', to: Number(before) };
  const after = readNumber(tokens, at + 1, 'tr');
  if (after && Number.isInteger(after.value) && after.value > 0) return { kind: 'goto', to: after.value };
  return null;
}

function ingredientsCommand(tokens: string[]): boolean {
  if (hasSeq(tokens, ['neler', 'lazim']) || hasSeq(tokens, ['neler', 'gerekiyor'])) return true;
  if (!tokens.some((t) => /^malzeme/.test(t))) return false;
  if (tokens.some((t) => /^(oku|neler|nelerdi|liste|say$|soyle|sirala)/.test(t))) return true;
  return tokens.filter((t) => !FILLER.has(t)).length === 1;
}

function asksAmount(tokens: string[]): boolean {
  if (tokens.includes('kadardi') || tokens.some((t) => /^miktar/.test(t))) return true;
  for (let i = 0; i < tokens.length; i++) {
    if (tokens[i] === 'kac' && !NOT_AMOUNT_AFTER_KAC.test(tokens[i + 1] ?? '')) return true;
    if (tokens[i] === 'ne' && tokens[i + 1] === 'kadar' && !NOT_AMOUNT_AFTER_KADAR.test(tokens[i + 2] ?? '')) return true;
  }
  return false;
}

function looksLikeQuestion(tokens: string[], raw: string): boolean {
  if (tokens.length < 2) return false;
  if (asksQuestion(tokens, raw)) return true;
  if (tokens.some((t) => HELP.test(t))) return true;
  if (tokens[0] === 'asistan' || tokens[0] === 'sef') return true;
  // "Yerine yoğurt koysam olur" (no question particle).
  return tokens.length >= 3 && tokens.includes('olur');
}

function parseTr(text: string, heard: string[], expectMinutes: boolean): VoiceCommand {
  const tokens = mend(heard);

  if (
    (tokens.length <= 6 && tokens.some((t) => OFF_NOUN.test(t)) && tokens.some((t) => OFF_VERB.test(t))) ||
    hasSeq(tokens, ['beni', 'dinleme']) ||
    hasSeq(tokens, ['dinlemeyi', 'birak']) ||
    hasSeq(tokens, ['dinlemeyi', 'kes']) ||
    hasSeq(tokens, ['dinlemeyi', 'durdur'])
  ) {
    return { kind: 'off' };
  }

  const timer = timerCommand(tokens, expectMinutes);
  if (timer) return timer;

  if (short(TR, tokens, STOP, STOP_LOOSE, STOP_PHRASES)) return { kind: 'stop' };
  if (short(TR, tokens, REPEAT, REPEAT_LOOSE, REPEAT_PHRASES)) return { kind: 'repeat' };

  const goto = gotoCommand(tokens);
  if (goto) return goto;

  if (short(TR, tokens, PREVIOUS, PREVIOUS_LOOSE)) return { kind: 'previous' };
  if (ingredientsCommand(tokens)) return { kind: 'ingredients' };
  if (asksAmount(tokens)) return { kind: 'amount', text };

  if (!asksQuestion(tokens, text)) {
    if (short(TR, tokens, SKIP, [])) return { kind: 'skip' };
    if (short(TR, tokens, NEXT, NEXT_LOOSE)) return { kind: 'next' };
  }

  if (looksLikeQuestion(tokens, text)) return { kind: 'question', text };
  return { kind: 'unknown', text };
}

// ======== English ========
//
// The same intents as the Turkish grammar, in the ways an English speaker says them. Heard words
// arrive lowercased and without apostrophes ("what's" -> "whats", "I'm" -> "im").

// Clear command words: they count even with one unrelated word around them.
const EN_NEXT = ['next', 'continue', 'proceed', 'onward', 'onwards', 'forward', 'finished', 'completed', 'start', 'begin'];
const EN_PREVIOUS = ['previous', 'backward', 'backwards'];
const EN_REPEAT = ['repeat', 'again', 'reread', 'pardon'];
const EN_STOP = ['quiet', 'silence', 'hush', 'shush', 'enough', 'mute', 'dismiss', 'nevermind'];
const EN_SKIP = ['skip'];
// Everyday words: they count only when nothing else was said ("okay" alone, not "okay I'm coming").
const EN_NEXT_LOOSE = ['ok', 'okay', 'alright', 'done', 'ready', 'go', 'move'];
const EN_PREVIOUS_LOOSE = ['back', 'before'];
const EN_REPEAT_LOOSE = ['read'];
const EN_STOP_LOOSE = ['stop', 'wait', 'pause', 'hold', 'cancel'];
/** Said alone they ask for the step again ("What?", "Sorry?"); inside a sentence they are not a command. */
const EN_REPEAT_ALONE = ['what', 'sorry', 'huh', 'eh'];

const EN_NEXT_PHRASES = [
  ['keep', 'going'],
  ['carry', 'on'],
  ['moving', 'on'],
  ['all', 'set'],
  ['good', 'to', 'go'],
];
const EN_STOP_PHRASES = [
  ['stop', 'talking'],
  ['stop', 'reading'],
  ['shut', 'up'],
  ['be', 'quiet'],
  ['thats', 'enough'],
  ['hold', 'on'],
  ['hang', 'on'],
  ['one', 'moment'],
  ['a', 'moment'],
  ['wait', 'a', 'minute'],
  ['wait', 'a', 'second'],
  ['wait', 'a', 'sec'],
  ['give', 'me', 'a', 'minute'],
  ['give', 'me', 'a', 'second'],
  ['give', 'me', 'a', 'sec'],
  ['never', 'mind'],
  ['turn', 'off'],
  ['turn', 'it', 'off'],
  ['turn', 'that', 'off'],
];
const EN_REPEAT_PHRASES = [
  ['one', 'more', 'time'],
  ['once', 'more'],
  ['come', 'again'],
  ['say', 'again'],
  ['what', 'was', 'that'],
  ['what', 'was', 'it'],
  ['what', 'did', 'you', 'say'],
  ['what', 'did', 'it', 'say'],
  ['what', 'does', 'it', 'say'],
  ['didnt', 'catch'],
  ['didnt', 'hear'],
  ['didnt', 'get', 'that'],
  ['missed', 'that'],
  ['excuse', 'me'],
];

const EN_COMMAND_WORDS = new Set([
  ...EN_NEXT,
  ...EN_PREVIOUS,
  ...EN_REPEAT,
  ...EN_STOP,
  ...EN_SKIP,
  ...EN_NEXT_LOOSE,
  ...EN_PREVIOUS_LOOSE,
  ...EN_REPEAT_LOOSE,
  ...EN_STOP_LOOSE,
]);

/** Words that carry no command of their own: "please", "the", "this step", "I'm" (done), "let's" (go). */
const EN_FILLER = new Set([
  'please', 'now', 'yes', 'yeah', 'yep', 'so', 'well', 'just', 'hey', 'the', 'a', 'an', 'this', 'that', 'it', 'to', 'of', 'on',
  'in', 'at', 'step', 'steps', 'one', 'me', 'my', 'i', 'im', 'ive', 'we', 'were', 'lets', 'you', 'then', 'and', 'is', 'its',
  'thats', 'all', 'with', 'here', 'there', 'ahead', 'up', 'for', 'chef', 'assistant', 'am', 'are',
]);
/** Words a sentence may open with before it really starts: "okay, can you …", "hey chef, is it …". */
const EN_LEAD_IN = new Set(['hey', 'ok', 'okay', 'alright', 'so', 'well', 'um', 'uh', 'and', 'but', 'now', 'then', 'please', 'chef', 'assistant']);

const EN: Lexicon = { filler: EN_FILLER, commandWords: EN_COMMAND_WORDS, isMarker: () => false };

const EN_QUESTION_WORDS = new Set(['what', 'whats', 'why', 'how', 'hows', 'which', 'when', 'whens', 'where', 'wheres', 'who', 'whos', 'whose']);
/** A sentence that opens with one of these is a question ("is it done", "should I cover it"). */
const EN_AUXILIARY = new Set([
  'is', 'are', 'am', 'was', 'were', 'does', 'did', 'can', 'could', 'should', 'shall', 'would', 'will', 'may', 'might', 'must',
  'have', 'has', 'isnt', 'arent', 'doesnt', 'cant', 'shouldnt', 'wont',
]);
const EN_HELP = /^(tell|explain|suggest|recommend|help|advice|advise|tips?|ideas?|describe|teach)$/;
const EN_SWAP = /^(instead|substitute|replace|swap|wonder|wondering)$/;

const EN_OFF_NOUN = /^(voice|mic|mike|microphone|listening|commands?)$/;
const EN_OFF_VERB = /^(off|disable|deactivate)$/;

const EN_TIMER_NOUN = /^(timers?|alarms?|countdown|stopwatch)$/;
/** Verbs that set a timer on their own ("set 10 minutes", "remind me in 5 minutes"). */
const EN_SET_VERB = /^(set|count|countdown|remind|notify|alert)$/;
/** Verbs that set one only next to the word "timer" ("start the timer", "I need a timer"). */
const EN_TIMER_VERB = /^(start|begin|run|put|make|create|need|want|give|new|resume|continue|unpause|restart|again)$/;
const EN_PAUSE_VERB = /^(pause|stop|hold|freeze)$/;
const EN_CANCEL_VERB = /^(cancel|clear|delete|remove|reset|kill|dismiss|end|off|silence)$/;
const EN_ADD_WORD = /^(more|add|extra|another|longer|extend|additional|plus)$/;
const EN_LEFT_WORD = /^(left|remaining|remains)$/;

/** Words after "how many" / "how much" that make it a time or servings question, not an amount. */
const EN_NOT_AMOUNT_AFTER_MANY = /^(minutes?|mins?|hours?|seconds?|degrees?|steps?|calories|servings?|people|persons?|portions?|days?|times)$/;
const EN_NOT_AMOUNT_AFTER_MUCH = /^(time|longer|long)$/;

/**
 * Takes the polite opening off a request, so "could you go to the next step" reads like "go to the
 * next step" and is not taken for a question. "Can I …" stays: that one asks.
 */
function unpolite(heard: string[]): { tokens: string[]; polite: boolean } {
  let start = 0;
  while (start < heard.length - 1 && EN_LEAD_IN.has(heard[start])) start += 1;
  let tokens = heard.slice(start);
  const [a, b, c, d] = tokens;
  let cut = 0;
  if (/^(can|could|would|will)$/.test(a ?? '') && (b === 'you' || b === 'we')) cut = 2;
  else if ((a === 'shall' || a === 'should') && b === 'we') cut = 2;
  else if (a === 'lets') cut = 1;
  else if (a === 'let' && b === 'us') cut = 2;
  else if (a === 'i' && (b === 'want' || b === 'need') && c === 'to') cut = 3;
  else if (a === 'i' && b === 'would' && c === 'like' && d === 'to') cut = 4;
  else if (a === 'id' && b === 'like' && c === 'to') cut = 3;
  if (!cut) return { tokens: heard, polite: false };
  tokens = tokens.slice(cut);
  if (tokens[0] === 'please') tokens = tokens.slice(1);
  return { tokens, polite: true };
}

function asksQuestionEn(tokens: string[], raw: string, polite: boolean): boolean {
  // A polite request is often written with a question mark ("Could you go back?").
  if (!polite && raw.includes('?')) return true;
  if (tokens.some((t) => EN_QUESTION_WORDS.has(t))) return true;
  const lead = tokens.findIndex((t) => !EN_LEAD_IN.has(t));
  const first = tokens[lead] ?? '';
  const second = tokens[lead + 1];
  if (EN_AUXILIARY.has(first)) return true;
  // "Do I need to stir it" asks; "do it again" does not.
  return first === 'do' && /^(i|we|you|they)$/.test(second ?? '');
}

/** Only numbers, time units and filler: "ten minutes", "half an hour", "for 5 minutes please". */
function onlyDurationEn(tokens: string[]): boolean {
  return tokens.every((t) => EN_FILLER.has(t) || t === 'half' || t === 'quarter' || timeUnit(t, 'en') != null || readNumber([t], 0, 'en') != null);
}

/** "One minute!", "just a second": said as words, they mean "hold on", not a one minute timer. */
function holdOn(tokens: string[]): boolean {
  if (tokens.includes('half')) return false; // "a minute and a half" is a time
  return ['one', 'a'].some((n) => ['minute', 'second', 'sec', 'moment'].some((u) => hasSeq(tokens, [n, u])));
}

/** "Set it to 5", "set it for twenty": a number without a unit counts when the sentence ends on it. */
function setsBareMinutes(tokens: string[]): boolean {
  if (tokens[0] !== 'set' || tokens.length > 5) return false;
  const at = tokens.findIndex((t, i) => i > 0 && (tokens[i - 1] === 'to' || tokens[i - 1] === 'for') && readNumber(tokens, i, 'en')?.end === tokens.length);
  return at > 0;
}

function timerCommandEn(tokens: string[], expectMinutes: boolean, question: boolean): VoiceCommand | null {
  const noun = tokens.some((t) => EN_TIMER_NOUN.test(t));
  const setVerb = tokens.some((t) => EN_SET_VERB.test(t)) || hasSeq(tokens, ['let', 'me', 'know']) || hasSeq(tokens, ['tell', 'me', 'when']) || hasSeq(tokens, ['tell', 'me', 'in']);
  const duration = readDuration(tokens, 'en');
  const howMuch = hasSeq(tokens, ['how', 'much']) || hasSeq(tokens, ['how', 'long']) || hasSeq(tokens, ['how', 'many']);
  // "How many steps are left" is about the recipe, not the clock.
  const asksLeft =
    (tokens.some((t) => EN_LEFT_WORD.test(t)) && !(tokens.some((t) => /^steps?$/.test(t)) && !noun)) ||
    hasSeq(tokens, ['how', 'much', 'longer']) ||
    ((hasSeq(tokens, ['how', 'much', 'time']) || hasSeq(tokens, ['how', 'many', 'minutes'])) && tokens.includes('have'));
  const adds = !!duration && !duration.bare && tokens.some((t) => EN_ADD_WORD.test(t)) && !setVerb;

  if (asksLeft && (noun || howMuch || tokens.some((t) => timeUnit(t, 'en') != null) || tokens.length <= 3)) {
    return { kind: 'timerLeft' };
  }
  if (noun) {
    if (howMuch && !setVerb) return { kind: 'timerLeft' };
    // "Add 5 minutes to the timer".
    if (adds && duration) return { kind: 'timerAdd', minutes: duration.minutes };
    const pauses = tokens.some((t) => EN_PAUSE_VERB.test(t));
    // "Stop the alarm" dismisses it; "stop the timer" pauses it.
    if (tokens.some((t) => EN_CANCEL_VERB.test(t)) || (pauses && tokens.some((t) => /^alarms?$/.test(t)))) return { kind: 'timerCancel' };
    if (pauses) return { kind: 'timerPause' };
    const timerVerb = tokens.some((t) => EN_TIMER_VERB.test(t));
    // "Is the timer running?", "check the timer", "what's on the timer", "what was the timer set to".
    const asksAbout = tokens.some((t) => EN_QUESTION_WORDS.has(t)) || (question && !setVerb && !timerVerb) || tokens.some((t) => /^(check|status)$/.test(t));
    if (asksAbout && !duration) return { kind: 'timerLeft' };
    if (setVerb || duration || tokens.length <= 2 || timerVerb) {
      return { kind: 'timer', minutes: duration?.minutes ?? null };
    }
    return null;
  }
  if (duration && !duration.bare) {
    if (adds) return { kind: 'timerAdd', minutes: duration.minutes };
    if (setVerb) return { kind: 'timer', minutes: duration.minutes };
    if (onlyDurationEn(tokens) && (expectMinutes || !question)) {
      if (!expectMinutes && holdOn(tokens)) return { kind: 'stop' };
      return { kind: 'timer', minutes: duration.minutes };
    }
  }
  if (duration?.bare && setsBareMinutes(tokens)) return { kind: 'timer', minutes: duration.minutes };
  // After "For how many minutes?" a short answer with a number in it is the answer ("make it 10").
  if (expectMinutes && duration && (onlyDurationEn(tokens) || tokens.length <= 5)) return { kind: 'timer', minutes: duration.minutes };
  return null;
}

function gotoCommandEn(tokens: string[]): VoiceCommand | null {
  if (tokens.some((t) => /^ingredients?$/.test(t)) && tokens.some((t) => /^(go|back|return|open|show|jump|take)$/.test(t))) {
    return { kind: 'goto', to: 'ingredients' };
  }
  const at = tokens.findIndex((t) => /^steps?$/.test(t));
  if (at < 0 || tokens.length > 7) return null;
  const before = tokens[at - 1];
  // "The last step" is the final one; "back to the last step" is the one before this.
  if (before === 'last' || before === 'final') return tokens.includes('back') ? { kind: 'previous' } : { kind: 'goto', to: 'last' };
  const nth = ordinal(before, 'en');
  if (nth) return { kind: 'goto', to: nth };
  const after = readNumber(tokens, tokens[at + 1] === 'number' ? at + 2 : at + 1, 'en');
  if (after && Number.isInteger(after.value) && after.value > 0 && timeUnit(tokens[after.end], 'en') == null) return { kind: 'goto', to: after.value };
  return null;
}

function ingredientsCommandEn(tokens: string[]): boolean {
  if (hasSeq(tokens, ['what', 'do', 'i', 'need']) || hasSeq(tokens, ['what', 'do', 'we', 'need']) || hasSeq(tokens, ['what', 'will', 'i', 'need'])) return true;
  if (!tokens.some((t) => /^ingredients?$/.test(t))) return false;
  if (tokens.some((t) => /^(read|list|what|whats|which|tell|say|name)$/.test(t))) return true;
  return tokens.filter((t) => !EN_FILLER.has(t)).length === 1;
}

function asksAmountEn(tokens: string[]): boolean {
  if (tokens.some((t) => /^(amount|amounts|quantity|quantities)$/.test(t))) return true;
  for (let i = 0; i < tokens.length; i++) {
    if (tokens[i] !== 'how') continue;
    if (tokens[i + 1] === 'many' && !EN_NOT_AMOUNT_AFTER_MANY.test(tokens[i + 2] ?? '')) return true;
    if (tokens[i + 1] === 'much' && !EN_NOT_AMOUNT_AFTER_MUCH.test(tokens[i + 2] ?? '')) return true;
  }
  return false;
}

function looksLikeQuestionEn(tokens: string[], question: boolean): boolean {
  if (tokens.length < 2) return false;
  if (question) return true;
  if (tokens.some((t) => EN_HELP.test(t))) return true;
  if (tokens.slice(0, 2).some((t) => t === 'assistant' || t === 'chef')) return true;
  // "I could use yogurt instead" (no question word).
  return tokens.length >= 3 && tokens.some((t) => EN_SWAP.test(t));
}

function parseEn(text: string, heard: string[], expectMinutes: boolean): VoiceCommand {
  if (
    (heard.length <= 7 && heard.some((t) => EN_OFF_NOUN.test(t)) && heard.some((t) => EN_OFF_VERB.test(t))) ||
    hasSeq(heard, ['stop', 'listening']) ||
    hasSeq(heard, ['quit', 'listening']) ||
    hasSeq(heard, ['dont', 'listen']) ||
    hasSeq(heard, ['stop', 'voice', 'commands']) ||
    hasSeq(heard, ['stop', 'voice', 'control'])
  ) {
    return { kind: 'off' };
  }

  const { tokens, polite } = unpolite(heard);
  const question = asksQuestionEn(tokens, text, polite);

  const timer = timerCommandEn(tokens, expectMinutes, question);
  if (timer) return timer;

  if (short(EN, tokens, EN_STOP, EN_STOP_LOOSE, EN_STOP_PHRASES)) return { kind: 'stop' };

  // Before "repeat": "read step 3" and "repeat step 2" name the step they want.
  const goto = gotoCommandEn(tokens);
  if (goto) return goto;

  if (short(EN, tokens, EN_REPEAT, EN_REPEAT_LOOSE, EN_REPEAT_PHRASES)) return { kind: 'repeat' };
  if (tokens.length <= 2 && tokens.some((t) => EN_REPEAT_ALONE.includes(t)) && tokens.every((t) => EN_REPEAT_ALONE.includes(t) || EN_FILLER.has(t))) return { kind: 'repeat' };

  if (short(EN, tokens, EN_PREVIOUS, EN_PREVIOUS_LOOSE)) return { kind: 'previous' };
  if (ingredientsCommandEn(tokens)) return { kind: 'ingredients' };
  if (asksAmountEn(tokens)) return { kind: 'amount', text };

  if (!question) {
    if (short(EN, tokens, EN_SKIP, [])) return { kind: 'skip' };
    if (short(EN, tokens, EN_NEXT, EN_NEXT_LOOSE, EN_NEXT_PHRASES)) return { kind: 'next' };
  }

  if (looksLikeQuestionEn(tokens, question)) return { kind: 'question', text };
  return { kind: 'unknown', text };
}

// ======== both ========

/** One heard sentence as a command, understood in the app's language (or `opts.lang`). */
export function parseCommand(input: string, opts: ParseOptions = {}): VoiceCommand {
  const text = input.trim();
  const tokens = words(text);
  if (!tokens.length) return { kind: 'unknown', text };
  return (opts.lang ?? getLang()) === 'en' ? parseEn(text, tokens, !!opts.expectMinutes) : parseTr(text, tokens, !!opts.expectMinutes);
}

const HINTS: Record<Lang, string[]> = {
  tr: ['sonraki', 'önceki', 'tekrar', 'devam', 'tamamladım', 'sus', 'dur', 'zamanlayıcı kur', 'dakika kur', 'ne kadar', 'kaç gram'],
  en: ['next', 'back', 'previous', 'repeat', 'continue', 'done', 'stop', 'skip', 'set a timer', 'minute timer', 'how much', 'how many', 'ingredients'],
};

/** Command words the recognizer should expect (iOS / Android biasing), in the language the user speaks. */
export function commandHints(lang: Lang = getLang()): string[] {
  return HINTS[lang];
}
