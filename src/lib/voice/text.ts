// Text helpers for voice: folding what the recognizer heard, spoken numbers and durations, and
// turning app text into something a speech voice reads well, in Turkish and in English. Pure
// TypeScript (no React Native).
//
// Two languages meet here. What the user SAYS is in the app's language, so the readers (`readNumber`,
// `readDuration`) take the app's language by default. What is SPOKEN is in the language of the text
// itself: the app's own lines in the app's language, a recipe's words in the recipe's, so the
// speakers (`toSpeech`, `spokenNumber`, ...) take the language of the text they are given.

import { getLang, type Lang } from '@/i18n';
import { searchKey } from '@/lib/format';

/** One thing to say and the language it is in, which picks the voice that says it. */
export interface Utterance {
  text: string;
  lang: Lang;
}

/** Empty parts dropped and neighbours in the same language joined, so one voice reads them in one go. */
export function joinUtterances(parts: Utterance[]): Utterance[] {
  const out: Utterance[] = [];
  for (const part of parts) {
    const text = part.text.trim();
    if (!text) continue;
    const last = out[out.length - 1];
    if (last && last.lang === part.lang) last.text = `${last.text} ${text}`;
    else out.push({ text, lang: part.lang });
  }
  return out;
}

/** Lowercased and accent-folded: "Un ne kadardı?" -> "un ne kadardi?". */
export function fold(s: string): string {
  return (
    searchKey(s)
      // "İ" lowercases to "i" + a combining dot where the engine ignores the Turkish locale.
      .replace(/̇/g, '')
      .replace(/â/g, 'a')
      .replace(/î/g, 'i')
      .replace(/û/g, 'u')
  );
}

/** Folded words without punctuation: "10'luk zamanlayıcı kur." -> ["10luk", "zamanlayici", "kur"]. */
export function words(s: string): string[] {
  return fold(s)
    .replace(/['’`]/g, '')
    .replace(/(\d)[.,](\d)/g, '$1#$2')
    .replace(/[^a-z0-9#]+/g, ' ')
    .replace(/#/g, '.')
    .split(' ')
    .filter(Boolean);
}

/** True when `seq` appears in `tokens` as consecutive words. */
export function hasSeq(tokens: string[], seq: string[]): boolean {
  for (let i = 0; i + seq.length <= tokens.length; i++) {
    if (seq.every((w, j) => tokens[i + j] === w)) return true;
  }
  return false;
}

// ---- numbers, as heard ----

const ONES: Record<string, number> = { bir: 1, iki: 2, uc: 3, dort: 4, bes: 5, alti: 6, yedi: 7, sekiz: 8, dokuz: 9 };
const TENS: Record<string, number> = { on: 10, yirmi: 20, otuz: 30, kirk: 40, elli: 50, altmis: 60, yetmis: 70, seksen: 80, doksan: 90 };

const EN_ONES: Record<string, number> = { one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9 };
const EN_TEENS: Record<string, number> = {
  ten: 10, eleven: 11, twelve: 12, thirteen: 13, fourteen: 14, fifteen: 15, sixteen: 16, seventeen: 17, eighteen: 18, nineteen: 19,
};
const EN_TENS: Record<string, number> = { twenty: 20, thirty: 30, forty: 40, fifty: 50, sixty: 60, seventy: 70, eighty: 80, ninety: 90 };

const ORDINALS: Record<Lang, Record<string, number>> = {
  tr: {
    ilk: 1,
    birinci: 1,
    ikinci: 2,
    ucuncu: 3,
    dorduncu: 4,
    besinci: 5,
    altinci: 6,
    yedinci: 7,
    sekizinci: 8,
    dokuzuncu: 9,
    onuncu: 10,
  },
  en: { first: 1, second: 2, third: 3, fourth: 4, fifth: 5, sixth: 6, seventh: 7, eighth: 8, ninth: 9, tenth: 10 },
};

/** "ucuncu" -> 3 in Turkish; "third" or "3rd" -> 3 in English. Null when the word is not an ordinal. */
export function ordinal(token: string | undefined, lang: Lang = getLang()): number | null {
  if (!token) return null;
  const named = ORDINALS[lang][token];
  if (named != null) return named;
  const digits = lang === 'en' ? /^(\d+)(st|nd|rd|th)$/.exec(token) : null;
  return digits ? Number(digits[1]) : null;
}

type TimeUnit = 'sec' | 'min' | 'hour';
type ReadNumber = { value: number; end: number; unit?: TimeUnit };
const UNIT_MINUTES: Record<TimeUnit, number> = { sec: 1 / 60, min: 1, hour: 60 };

/** "dakika", "dakikalik", "dk" -> min; "saat", "saatlik" -> hour; "saniye", "sn" -> sec. */
function timeUnitTr(token: string | undefined): TimeUnit | null {
  if (!token) return null;
  if (/^(dakika|dakka|dk$|dkl)/.test(token)) return 'min';
  if (/^saat/.test(token)) return 'hour';
  if (/^(saniye|sn$)/.test(token)) return 'sec';
  return null;
}

/** "minute", "minutes", "min" -> min; "hour", "hrs" -> hour; "seconds", "sec" -> sec. Glued to digits also "m", "h", "s". */
function timeUnitEn(token: string | undefined, glued = false): TimeUnit | null {
  if (!token) return null;
  if (/^(minutes?|mins?)$/.test(token) || (glued && token === 'm')) return 'min';
  if (/^(hours?|hrs?)$/.test(token) || (glued && token === 'h')) return 'hour';
  if (/^(seconds?|secs?)$/.test(token) || (glued && token === 's')) return 'sec';
  return null;
}

/** The time unit a heard word names, in the language the user speaks (the app's). */
export function timeUnit(token: string | undefined, lang: Lang = getLang()): TimeUnit | null {
  return lang === 'en' ? timeUnitEn(token) : timeUnitTr(token);
}

/**
 * Reads a number starting at tokens[i], in the language the user speaks: "15", "1.5", "on bes",
 * "iki bucuk", "yarim", "ceyrek" in Turkish; "15", "fifteen", "twenty five", "two and a half",
 * "half an", "a quarter of an", "an" (before a time unit) in English. A unit glued to digits
 * ("10dk", "10min") is returned too. `end` is the index after the number.
 */
export function readNumber(tokens: string[], i: number, lang: Lang = getLang()): ReadNumber | null {
  return lang === 'en' ? readNumberEn(tokens, i) : readNumberTr(tokens, i);
}

function readNumberTr(tokens: string[], i: number): ReadNumber | null {
  const first = tokens[i];
  if (first == null) return null;
  const digits = /^(\d+(?:\.\d+)?)([a-z]*)$/.exec(first);
  if (digits) {
    let value = Number(digits[1]);
    let end = i + 1;
    if (tokens[end] === 'bucuk') {
      value += 0.5;
      end += 1;
    }
    const unit = timeUnitTr(digits[2]) ?? undefined;
    return { value, end, unit };
  }
  if (first === 'yarim') return { value: 0.5, end: i + 1 };
  if (first === 'ceyrek') return { value: 0.25, end: i + 1 };

  let j = i;
  let value = 0;
  if (tokens[j] === 'yuz') {
    value += 100;
    j += 1;
  }
  if (TENS[tokens[j]] != null) {
    value += TENS[tokens[j]];
    j += 1;
  }
  if (ONES[tokens[j]] != null) {
    value += ONES[tokens[j]];
    j += 1;
  }
  if (j === i) return null;
  if (tokens[j] === 'bucuk') {
    value += 0.5;
    j += 1;
  }
  return { value, end: j };
}

/** True for "and a half" at tokens[i]. */
function andAHalf(tokens: string[], i: number): boolean {
  return tokens[i] === 'and' && tokens[i + 1] === 'a' && tokens[i + 2] === 'half';
}

function readNumberEn(tokens: string[], i: number): ReadNumber | null {
  const first = tokens[i];
  if (first == null) return null;
  const digits = /^(\d+(?:\.\d+)?)([a-z]*)$/.exec(first);
  if (digits) {
    let value = Number(digits[1]);
    let end = i + 1;
    const unit = timeUnitEn(digits[2], true) ?? undefined;
    if (!unit && andAHalf(tokens, end)) {
      value += 0.5;
      end += 3;
    }
    return { value, end, unit };
  }
  const article = (j: number) => (tokens[j] === 'a' || tokens[j] === 'an' ? j + 1 : j);
  // "half an hour", "half a minute", "half hour".
  if (first === 'half') return { value: 0.5, end: article(i + 1) };
  // "quarter of an hour", "quarter hour".
  if (first === 'quarter') return { value: 0.25, end: article(tokens[i + 1] === 'of' ? i + 2 : i + 1) };
  if (first === 'couple') return { value: 2, end: tokens[i + 1] === 'of' ? i + 2 : i + 1 };
  if ((first === 'a' || first === 'an' || first === 'another') && tokens[i + 1] !== 'hundred') {
    const next = tokens[i + 1];
    // "a half hour", "a quarter of an hour", "a couple of minutes".
    if (next === 'half' || next === 'quarter' || next === 'couple') return readNumberEn(tokens, i + 1);
    // "an hour", "a minute", "another minute": one of them. Anywhere else "a" is not a number.
    return timeUnitEn(next) ? { value: 1, end: i + 1 } : null;
  }

  let j = i;
  let value = 0;
  if (tokens[j + 1] === 'hundred' && (EN_ONES[tokens[j]] != null || tokens[j] === 'a')) {
    value += (EN_ONES[tokens[j]] ?? 1) * 100;
    j += 2;
    if (tokens[j] === 'and' && (EN_TENS[tokens[j + 1]] != null || EN_TEENS[tokens[j + 1]] != null || EN_ONES[tokens[j + 1]] != null)) j += 1;
  }
  if (EN_TENS[tokens[j]] != null) {
    value += EN_TENS[tokens[j]];
    j += 1;
    if (EN_ONES[tokens[j]] != null) {
      value += EN_ONES[tokens[j]];
      j += 1;
    }
  } else if (EN_TEENS[tokens[j]] != null) {
    value += EN_TEENS[tokens[j]];
    j += 1;
  } else if (EN_ONES[tokens[j]] != null) {
    value += EN_ONES[tokens[j]];
    j += 1;
  }
  if (j === i) return null;
  if (andAHalf(tokens, j)) {
    value += 0.5;
    j += 3;
  }
  return { value, end: j };
}

/**
 * A spoken duration in minutes, in the language the user speaks: "10 dakika", "on bes dakikaya",
 * "yarim saat", "1 saat 20 dakika", "45 saniye"; "10 minutes", "half an hour", "an hour and a
 * half", "1 hour 20 minutes", "45 seconds". A number without a unit ("10a kur", "set it to 10")
 * comes back with `bare: true`.
 */
export function readDuration(tokens: string[], lang: Lang = getLang()): { minutes: number; bare: boolean } | null {
  let total = 0;
  let found = false;
  let bare: number | null = null;
  for (let i = 0; i < tokens.length; ) {
    const n = readNumber(tokens, i, lang);
    if (!n) {
      i += 1;
      continue;
    }
    // "5 more minutes", "one more minute".
    const at = lang === 'en' && !n.unit && /^(more|extra|additional)$/.test(tokens[n.end] ?? '') ? n.end + 1 : n.end;
    const unit = n.unit ?? timeUnit(tokens[at], lang);
    if (unit) {
      total += n.value * UNIT_MINUTES[unit];
      found = true;
      i = n.unit ? n.end : at + 1;
      // "an hour and a half", "a minute and a half".
      if (lang === 'en' && andAHalf(tokens, i)) {
        total += 0.5 * UNIT_MINUTES[unit];
        i += 3;
      }
      continue;
    }
    // In a sentence "one" is nearly always the pronoun ("this one", "the next one"), not a number.
    const pronoun = lang === 'en' && tokens[i] === 'one' && n.value === 1 && tokens.length > 2;
    if (bare == null && !pronoun) bare = n.value;
    i = n.end;
  }
  if (found && total > 0) return { minutes: Math.round(total * 600) / 600, bare: false };
  if (bare != null && bare > 0) return { minutes: bare, bare: true };
  return null;
}

// ---- speaking ----

/** 10 -> "10 dakika", 0.5 -> "30 saniye", 90 -> "1 saat 30 dakika" ("10 minutes", "30 seconds", "1 hour 30 minutes"). */
export function spokenDuration(minutes: number, lang: Lang = getLang()): string {
  return spokenClock(Math.round(minutes * 60) * 1000, lang);
}

/** Milliseconds in words: 252000 -> "4 dakika 12 saniye" ("4 minutes 12 seconds"). */
export function spokenClock(ms: number, lang: Lang = getLang()): string {
  const total = Math.max(0, Math.ceil(ms / 1000));
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  const parts: string[] = [];
  if (lang === 'en') {
    const count = (n: number, one: string) => `${n} ${n === 1 ? one : `${one}s`}`;
    if (h) parts.push(count(h, 'hour'));
    if (m) parts.push(count(m, 'minute'));
    if (s && !h) parts.push(count(s, 'second'));
    return parts.length ? parts.join(' ') : '0 seconds';
  }
  if (h) parts.push(`${h} saat`);
  if (m) parts.push(`${m} dakika`);
  if (s && !h) parts.push(`${s} saniye`);
  return parts.length ? parts.join(' ') : '0 saniye';
}

/**
 * 0.5 -> "yarım", 1.5 -> "1 buçuk", 0.25 -> "çeyrek", 2 -> "2" in Turkish;
 * "half", "1 and a half", "a quarter", "2" in English.
 */
export function spokenNumber(n: number, lang: Lang = getLang()): string {
  const whole = Math.floor(n);
  const frac = Math.round((n - whole) * 100) / 100;
  if (lang === 'en') {
    if (frac === 0) return String(whole);
    const part = frac === 0.5 ? 'a half' : EN_FRACTION_BY_VALUE[frac.toFixed(2)];
    if (!part) return String(Math.round(n * 100) / 100);
    return whole > 0 ? `${whole} and ${part}` : frac === 0.5 ? 'half' : part;
  }
  const prefix = whole > 0 ? `${whole} ` : '';
  if (frac === 0) return String(whole);
  if (frac === 0.5) return whole > 0 ? `${whole} buçuk` : 'yarım';
  if (frac === 0.25) return `${prefix}çeyrek`;
  if (frac === 0.75) return `${prefix}üç çeyrek`;
  if (frac === 0.33) return `${prefix}üçte bir`;
  if (frac === 0.67) return `${prefix}üçte iki`;
  return String(Math.round(n * 100) / 100).replace('.', ',');
}

const FRACTION_WORDS: Record<string, string> = { '½': 'buçuk', '¼': 'çeyrek', '¾': 'üç çeyrek', '⅓': 'üçte bir', '⅔': 'üçte iki' };

const EN_FRACTION_WORDS: Record<string, string> = { '½': 'a half', '¼': 'a quarter', '¾': 'three quarters', '⅓': 'a third', '⅔': 'two thirds' };
const EN_FRACTION_BY_VALUE: Record<string, string> = { '0.25': 'a quarter', '0.75': 'three quarters', '0.33': 'a third', '0.67': 'two thirds' };
const ASCII_FRACTIONS: Record<string, string> = { '1/2': '½', '1/4': '¼', '3/4': '¾', '1/3': '⅓', '2/3': '⅔' };

/**
 * "an" in front of a vowel sound, "a" otherwise, as far as spelling tells ("an hour", "an onion",
 * "a unit" is the one it gets wrong).
 */
export function article(word: string): 'a' | 'an' {
  return /^(hour|honest|[aeiou])/i.test(word.trim()) ? 'an' : 'a';
}

/**
 * English measures a recipe abbreviates, as a voice should say them. The first list is read as a
 * unit wherever it stands; the second only after an amount ("200 g", "5 min"), because the letters
 * are words or parts of words otherwise.
 */
const EN_UNITS: [RegExp, string][] = [
  [/fl\.?\s*oz/, 'fluid ounce'],
  [/tbsps?|tbs/, 'tablespoon'],
  [/tsps?/, 'teaspoon'],
  [/oz/, 'ounce'],
  [/lbs?/, 'pound'],
  [/ml/, 'milliliter'],
  [/kg/, 'kilogram'],
];
const EN_UNITS_AFTER_AMOUNT: [RegExp, string][] = [
  [/mins?/, 'minute'],
  [/secs?/, 'second'],
  [/hrs?/, 'hour'],
  [/gr?/, 'gram'],
  [/l/, 'liter'],
  [/cm/, 'centimeter'],
];
const EN_AMOUNT = '(\\d+(?:[.,]\\d+)?\\s*[½¼¾⅓⅔]?|[½¼¾⅓⅔])';

/** "1", a lone fraction and no amount at all take the singular ("1 teaspoon", "½ teaspoon", "a tsp"); everything else the plural. */
function enUnit(amount: string | undefined, word: string): string {
  const a = (amount ?? '').replace(/\s+/g, '');
  return !a || a === '1' || /^[½¼¾⅓⅔]$/.test(a) ? word : `${word}s`;
}

function toSpeechEn(text: string): string {
  let out = plain(text)
    .replace(/[“”"«»]/g, '')
    // "1 1/2 cups" and "1/2 cup" as the fraction signs the rest of this reads.
    .replace(/(\d)\s+([123]\/[234])(?![\d/])/g, (m, d: string, f: string) => (ASCII_FRACTIONS[f] ? `${d}${ASCII_FRACTIONS[f]}` : m))
    .replace(/(^|[^\d/.,])([123]\/[234])(?![\d/])/g, (m, p: string, f: string) => (ASCII_FRACTIONS[f] ? `${p}${ASCII_FRACTIONS[f]}` : m))
    .replace(/(\d)\s*°\s*F\b/g, '$1 degrees Fahrenheit')
    .replace(/(\d)\s*°\s*C\b/g, '$1 degrees Celsius')
    .replace(/(\d)\s*°/g, '$1 degrees')
    .replace(/(\d)\s*[-–—]\s*(\d)/g, '$1 to $2');
  for (const [abbr, word] of EN_UNITS) {
    out = out.replace(new RegExp(`(?:${EN_AMOUNT}\\s*|\\b)(?:${abbr.source})(?![a-z])`, 'gi'), (_, amount?: string) => `${amount ? `${amount.trim()} ` : ''}${enUnit(amount, word)}`);
  }
  for (const [abbr, word] of EN_UNITS_AFTER_AMOUNT) {
    out = out.replace(new RegExp(`${EN_AMOUNT}\\s*(?:${abbr.source})(?![a-z])`, 'gi'), (_, amount: string) => `${amount.trim()} ${enUnit(amount, word)}`);
  }
  return (
    out
      .replace(/(\d)\s*([½¼¾⅓⅔])/g, (_, d: string, f: string) => `${d} and ${EN_FRACTION_WORDS[f]}`)
      // "½ cup" -> "half a cup", "¾ cup" -> "three quarters of a cup"; a fraction on its own keeps its name.
      .replace(/([½¼¾⅓⅔])(\s+)(?!(?:an?|of)\b)([a-z]+)/gi, (_, f: string, gap: string, word: string) =>
        f === '½' ? `half ${article(word)}${gap}${word}` : `${EN_FRACTION_WORDS[f]} of ${article(word)}${gap}${word}`,
      )
      .replace(/½/g, 'half')
      .replace(/[¼¾⅓⅔]/g, (f) => EN_FRACTION_WORDS[f])
      .replace(/\s+/g, ' ')
      .trim()
  );
}

/** Reply text without markdown, list marks or emoji, on one line: for the screen and for speech. */
export function plain(text: string): string {
  return text
    .replace(/\*\*|__|`|#+\s/g, '')
    .replace(/^\s*[-•*]\s+/gm, '')
    .replace(/([^.!?:;,\s])\s*\n+/g, '$1. ')
    .replace(/\n+/g, ' ')
    .replace(/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0F}]/gu, '')
    .replace(/\s+/g, ' ')
    .trim();
}

/** "Evet, olur. Biraz su ekle." -> ["Evet, olur.", "Biraz su ekle."] */
export function firstSentence(text: string): [string, string] {
  const first = /^[^.!?]+[.!?]*/.exec(text)?.[0] ?? text;
  return [first.trim(), text.slice(first.length).trim()];
}

/**
 * Text made easy for a speech voice: units and symbols in words, no markdown, no emoji. `lang` is
 * the language the text is written in (the app's for the app's own lines, the recipe's for a step).
 * "Fırını 180°C'ye ısıt, 2–3 dk." -> "Fırını 180 dereceye ısıt, 2 ila 3 dakika."
 * "Bake at 350°F for 2–3 min." -> "Bake at 350 degrees Fahrenheit for 2 to 3 minutes."
 */
export function toSpeech(text: string, lang: Lang = getLang()): string {
  if (lang === 'en') return toSpeechEn(text);
  return (
    plain(text)
      .replace(/[“”"«»]/g, '')
      .replace(/(\d)\s*°\s*C?['’]?/g, '$1 derece')
      .replace(/(\d)([½¼¾⅓⅔])/g, (_, d: string, f: string) => `${d} ${f === '½' ? 'buçuk' : FRACTION_WORDS[f]}`)
      .replace(/½/g, 'yarım')
      .replace(/[¼¾⅓⅔]/g, (f) => FRACTION_WORDS[f])
      .replace(/(\d)\s*[-–—]\s*(\d)/g, '$1 ila $2')
      .replace(/(\d)\s*(dk|dak)\.?(?![a-zçğıöşü])/gi, '$1 dakika')
      .replace(/(\d)\s*sn\.?(?![a-zçğıöşü])/gi, '$1 saniye')
      .replace(/(\d)\s*(gr|g)\.?(?![a-zçğıöşü])/gi, '$1 gram')
      .replace(/(\d)\s*kg\.?(?![a-zçğıöşü])/gi, '$1 kilo')
      .replace(/(\d)\s*ml\.?(?![a-zçğıöşü])/gi, '$1 mililitre')
      .replace(/(\d)\s*(lt|l)\.?(?![a-zçğıöşü])/gi, '$1 litre')
      .replace(/\s+/g, ' ')
      .trim()
  );
}

/** The first sentences of a reply, up to about `max` characters (always at least one sentence). */
export function brief(text: string, max = 240, lang: Lang = getLang()): string {
  const clean = toSpeech(text, lang);
  const sentences = clean.match(/[^.!?]+[.!?]*/g)?.map((s) => s.trim()).filter(Boolean) ?? [];
  let out = '';
  for (const s of sentences) {
    if (out && out.length + s.length + 1 > max) break;
    out = out ? `${out} ${s}` : s;
  }
  if (!out) return clean.slice(0, max);
  return out.length > max * 1.6 ? `${out.slice(0, max).trimEnd()}…` : out;
}
