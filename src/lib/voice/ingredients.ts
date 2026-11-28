// Answers "un ne kadardı?" / "how much flour?" from the recipe itself, with no network. Pure TypeScript.
//
// The question is in the language the user speaks (the app's); the ingredients, their amounts and
// the group names are in the language the recipe is written in, and are said in it. The app's own
// words around them ("göz kararı", "No amount is given for …") are in the app's language.

import { getLang, lower, recipeLang, strings, upper, type Lang } from '@/i18n';
import { formatAmount } from '@/lib/format';
import type { Ingredient, IngredientGroup, Recipe, Unit } from '@/lib/types';

import { article, fold, joinUtterances, spokenNumber, words, type Utterance } from './text';

export interface IngredientHit {
  ingredient: Ingredient;
  group: IngredientGroup;
}

export interface AmountAnswer {
  /** What the voice says: "3 su bardağı un." */
  spoken: string;
  /** What the screen shows, one line per match: "Un: 3 su bardağı". */
  lines: string[];
}

/** The same answer for the voices: cut where the language changes (recipe words, then the app's own). */
export interface AmountSpeech {
  speech: Utterance[];
  lines: string[];
}

const SPOKEN_UNITS: Record<Unit, string> = {
  g: 'gram',
  kg: 'kilo',
  mg: 'miligram',
  ml: 'mililitre',
  l: 'litre',
  tsp: 'çay kaşığı',
  dessertspoon: 'tatlı kaşığı',
  tbsp: 'yemek kaşığı',
  cup: 'bardak',
  tea_glass: 'çay bardağı',
  water_glass: 'su bardağı',
  bowl: 'kase',
  piece: 'adet',
  clove: 'diş',
  slice: 'dilim',
  pinch: 'tutam',
  handful: 'avuç',
  bunch: 'demet',
  sprig: 'dal',
  leaf: 'yaprak',
  can: 'kutu',
  jar: 'kavanoz',
  pack: 'paket',
  box: 'kutu',
  bottle: 'şişe',
  drop: 'damla',
  stick: 'çubuk',
  cube: 'küp',
  oz: 'ons',
  lb: 'libre',
  fl_oz: 'sıvı ons',
  pint: 'pint',
  quart: 'quart',
  other: '',
};

/** English units as said, one and many. `null`: counted without a unit ("3 eggs"). */
const SPOKEN_UNITS_EN: Record<Unit, [string, string] | null> = {
  g: ['gram', 'grams'],
  kg: ['kilogram', 'kilograms'],
  mg: ['milligram', 'milligrams'],
  ml: ['milliliter', 'milliliters'],
  l: ['liter', 'liters'],
  tsp: ['teaspoon', 'teaspoons'],
  dessertspoon: ['dessert spoon', 'dessert spoons'],
  tbsp: ['tablespoon', 'tablespoons'],
  cup: ['cup', 'cups'],
  tea_glass: ['tea glass', 'tea glasses'],
  water_glass: ['glass', 'glasses'],
  bowl: ['bowl', 'bowls'],
  piece: null,
  clove: ['clove', 'cloves'],
  slice: ['slice', 'slices'],
  pinch: ['pinch', 'pinches'],
  handful: ['handful', 'handfuls'],
  bunch: ['bunch', 'bunches'],
  sprig: ['sprig', 'sprigs'],
  leaf: ['leaf', 'leaves'],
  can: ['can', 'cans'],
  jar: ['jar', 'jars'],
  pack: ['pack', 'packs'],
  box: ['box', 'boxes'],
  bottle: ['bottle', 'bottles'],
  drop: ['drop', 'drops'],
  stick: ['stick', 'sticks'],
  cube: ['cube', 'cubes'],
  oz: ['ounce', 'ounces'],
  lb: ['pound', 'pounds'],
  fl_oz: ['fluid ounce', 'fluid ounces'],
  pint: ['pint', 'pints'],
  quart: ['quart', 'quarts'],
  other: null,
};

/** Endings allowed after a short name, so "un" finds "unu" / "undan" but not "unuttum". */
const SHORT_ENDINGS = new Set([
  '', 'i', 'u', 'in', 'un', 'e', 'a', 'den', 'dan', 'ten', 'tan', 'de', 'da', 'yi', 'yu', 'yla', 'yle', 'la',
  'le', 'ler', 'lar', 'leri', 'lari', 'nu', 'ni', 'nun', 'nin', 'ya', 'ye', 'di', 'du', 'ydi', 'ydu',
]);
/** Soft consonants at the end of a stem: "kabak" -> "kabağı", "dolap" -> "dolabı". */
const SOFTEN: Record<string, string> = { k: 'g', p: 'b', t: 'd' };

/** Question and measure words that must not be taken for an ingredient, per language. */
const SKIP_WORDS: Record<Lang, Set<string>> = {
  tr: new Set([
    'ne', 'kadar', 'kadardi', 'kac', 'miktar', 'miktari', 'gram', 'gr', 'kilo', 'kg', 'ml', 'litre', 'adet', 'tane',
    'kasik', 'kasigi', 'bardak', 'bardagi', 'fincan', 'fincani', 'tutam', 'avuc', 'dilim', 'dis', 'paket', 'kutu',
    'bir', 've', 'ile', 'icin', 'lazim', 'gerekiyor', 'koyuyorduk', 'koyacagim', 'koyuyoruz', 'koymam', 'mi', 'mu',
  ]),
  en: new Set([
    'how', 'much', 'many', 'what', 'whats', 'is', 'are', 'was', 'were', 'the', 'a', 'an', 'of', 'do', 'does', 'did', 'i', 'we',
    'you', 'need', 'needs', 'needed', 'add', 'added', 'use', 'used', 'put', 'take', 'takes', 'amount', 'amounts', 'quantity',
    'there', 'in', 'into', 'on', 'it', 'this', 'that', 'recipe', 'for', 'to', 'again', 'should', 'go', 'goes', 'have', 'has',
    'had', 'and', 'or', 'with', 'some', 'any', 'please', 'tell', 'me', 'say', 'im', 'supposed', 'going', 'will', 'would',
    'can', 'could', 'want', 'call', 'calls', 'cup', 'cups', 'tablespoon', 'tablespoons', 'teaspoon', 'teaspoons', 'tbsp',
    'tsp', 'spoon', 'spoons', 'gram', 'grams', 'g', 'kg', 'kilo', 'kilos', 'kilogram', 'kilograms', 'ml', 'milliliter',
    'milliliters', 'liter', 'liters', 'litre', 'litres', 'ounce', 'ounces', 'oz', 'pound', 'pounds', 'lb', 'lbs', 'piece',
    'pieces', 'glass', 'glasses',
  ]),
};
/** Measure phrases whose first word is also an ingredient: "su bardağı", "çay kaşığı". */
const MEASURE_HEADS = /^(su|cay|tatli|yemek|kahve)$/;
const MEASURE_TAILS = /^(bardag|kasig|fincan)/;

/** English words without their plural ending, enough to match "eggs" with "egg" and "tomatoes" with "tomato". */
function stemEn(word: string): string {
  if (word.length > 4 && word.endsWith('ies')) return `${word.slice(0, -3)}y`;
  if (word.length > 4 && /(oes|ses|xes|zes|ches|shes)$/.test(word)) return word.slice(0, -2);
  if (word.length > 3 && word.endsWith('s') && !word.endsWith('ss')) return word.slice(0, -1);
  return word;
}

/** Whether a heard word names `name`, by the rules of the language the name is written in. */
function wordMatches(word: string, name: string, lang: Lang): boolean {
  if (lang === 'en') return stemEn(word) === stemEn(name);
  if (word === name) return true;
  const stems = [name];
  const soft = SOFTEN[name.slice(-1)];
  if (soft && name.length > 2) stems.push(name.slice(0, -1) + soft);
  return stems.some((stem) => {
    if (!word.startsWith(stem)) return false;
    const rest = word.slice(stem.length);
    return name.length <= 3 ? SHORT_ENDINGS.has(rest) : rest.length <= 6;
  });
}

/** The words of a question that could name an ingredient ("kaç su bardağı un" -> ["un"]). */
function queryWords(text: string, lang: Lang): string[] {
  const tokens = words(text);
  return tokens.filter((t, i) => {
    if (SKIP_WORDS[lang].has(t) || /^\d/.test(t)) return false;
    if (lang === 'tr' && MEASURE_HEADS.test(t) && MEASURE_TAILS.test(tokens[i + 1] ?? '')) return false;
    return true;
  });
}

/**
 * The ingredients the question is about. Full name matches win over partial ones ("toz şeker"
 * beats "şeker" for "toz şeker ne kadar"); a partial match returns every candidate ("şeker" finds
 * "toz şeker" and "pudra şekeri"). The current step's group comes first. `asked` is the language
 * the question is in (the app's, unless given).
 */
export function findIngredients(recipe: Recipe, text: string, groupId?: string | null, asked: Lang = getLang()): IngredientHit[] {
  const query = queryWords(text, asked);
  if (!query.length) return [];
  const written = recipeLang(recipe);
  const joined = query.join('');
  const scored: { hit: IngredientHit; score: number; covered: number }[] = [];
  for (const group of recipe.ingredient_groups) {
    for (const ingredient of group.ingredients) {
      const name = words(ingredient.name).filter((w) => w.length > 1 && !SKIP_WORDS[written].has(w));
      if (!name.length) continue;
      const nameJoined = name.join('');
      // Either side may carry the ending: "şekeri" asked for "şeker", or "şeker" asked for "şekeri".
      const hit = (n: string) => query.some((q) => wordMatches(q, n, written) || (q.length >= 3 && wordMatches(n, q, written)));
      let score = name.filter(hit).length / name.length;
      // "zeytin yağı" vs "zeytinyağı".
      if (score < 1 && nameJoined.length >= 4 && (joined.includes(nameJoined) || query.some((q) => wordMatches(q, nameJoined, written)))) score = 1;
      // English names are often longer than what is asked ("extra virgin olive oil" for "olive oil"),
      // so there the name that answers more of the question's words comes first.
      const covered = written === 'en' ? query.filter((q) => name.some((n) => wordMatches(q, n, written))).length : 0;
      if (score > 0) scored.push({ hit: { ingredient, group }, score, covered });
    }
  }
  if (!scored.length) return [];
  const mostCovered = Math.max(...scored.map((s) => s.covered));
  const candidates = scored.filter((s) => s.covered === mostCovered);
  const best = Math.max(...candidates.map((s) => s.score));
  const hits = candidates.filter((s) => s.score === best).map((s) => s.hit);
  return groupId ? [...hits.filter((h) => h.group.id === groupId), ...hits.filter((h) => h.group.id !== groupId)] : hits;
}

const EN_PART_OF_ONE: Record<string, string> = { '0.25': 'a quarter', '0.75': 'three quarters', '0.33': 'a third', '0.67': 'two thirds' };

/** An English amount, and how the ingredient's name joins it: "2 cups" + of, "half" + an, "3" + nothing. */
function amountEn(ing: Ingredient): { amount: string; join: 'of' | 'article' | 'ofArticle' | 'plain' } {
  if (ing.quantity == null) return { amount: ing.unit_text ?? '', join: 'plain' };
  const q = ing.quantity;
  const max = ing.quantity_max;
  const unit = ing.unit && ing.unit !== 'other' ? SPOKEN_UNITS_EN[ing.unit] : null;
  // Under one, a known fraction is said in words that take an article: "half a cup", "a quarter of a cup".
  const part = max == null && q < 1 ? (q === 0.5 ? 'half' : EN_PART_OF_ONE[q.toFixed(2)]) : undefined;
  if (unit) {
    const [one, many] = unit;
    if (part) return { amount: q === 0.5 ? `half ${article(one)} ${one}` : `${part} of ${article(one)} ${one}`, join: 'of' };
    const qty = max != null ? `${spokenNumber(q, 'en')} to ${spokenNumber(max, 'en')}` : spokenNumber(q, 'en');
    return { amount: `${qty} ${max == null && q === 1 ? one : many}`, join: 'of' };
  }
  if (part && !ing.unit_text) return { amount: part, join: q === 0.5 ? 'article' : 'ofArticle' };
  const qty = max != null ? `${spokenNumber(q, 'en')} to ${spokenNumber(max, 'en')}` : spokenNumber(q, 'en');
  const text = ing.unit && ing.unit !== 'other' ? '' : (ing.unit_text ?? '');
  return { amount: text ? `${qty} ${text}` : qty, join: 'plain' };
}

/**
 * The amount as a voice says it, in the language the recipe is written in: "3 su bardağı", "yarım
 * çay kaşığı", "2 ila 3 adet"; "3 cups", "half a teaspoon", "2 to 3". Empty when the recipe gives
 * no amount.
 */
export function spokenAmount(ing: Ingredient, lang: Lang = getLang()): string {
  if (lang === 'en') return amountEn(ing).amount;
  if (ing.quantity == null) return ing.unit_text ?? '';
  const qty = ing.quantity_max != null ? `${spokenNumber(ing.quantity, 'tr')} ila ${spokenNumber(ing.quantity_max, 'tr')}` : spokenNumber(ing.quantity, 'tr');
  const unit = ing.unit && ing.unit !== 'other' ? SPOKEN_UNITS[ing.unit] : (ing.unit_text ?? '');
  return unit ? `${qty} ${unit}` : qty;
}

/** Amount and name together: "3 su bardağı un"; "3 cups of flour", "half an onion", "3 eggs". Empty without an amount. */
function spokenItem(ing: Ingredient, lang: Lang): string {
  const name = lower(ing.name.trim(), lang);
  if (lang === 'en') {
    const { amount, join } = amountEn(ing);
    if (!amount) return '';
    if (join === 'of') return `${amount} of ${name}`;
    if (join === 'article') return `${amount} ${article(name)} ${name}`;
    if (join === 'ofArticle') return `${amount} of ${article(name)} ${name}`;
    return `${amount} ${name}`;
  }
  const amount = spokenAmount(ing, 'tr');
  return amount ? `${amount} ${name}` : '';
}

function cap(s: string, lang: Lang) {
  return upper(s.charAt(0), lang) + s.slice(1);
}

/** "kek için", "for the cake": a group of the recipe, in the recipe's language. */
function forGroup(group: IngredientGroup, lang: Lang): string {
  const name = lower(group.name.trim(), lang);
  if (lang === 'en') return /^for\b/.test(name) ? name : `for the ${name}`;
  return fold(name).endsWith('icin') ? name : `${name} için`;
}

/**
 * The answer for an amount question, for the voices and the screen, or null when no ingredient
 * matches. Amounts and names are said in the recipe's language; an ingredient without an amount
 * gets the app's own words around its name, so that part is in the app's language.
 */
export function amountSpeech(recipe: Recipe, text: string, groupId?: string | null, asked: Lang = getLang()): AmountSpeech | null {
  const hits = findIngredients(recipe, text, groupId, asked);
  if (!hits.length) return null;
  const written = recipeLang(recipe);
  const app = getLang();
  const t = strings().voice.amount;
  const groups = new Set(hits.map((h) => h.group.id));
  const byGroup = groups.size > 1 && recipe.ingredient_groups.length > 1;

  const parts: Utterance[] = hits.map(({ ingredient: ing, group }) => {
    const item = spokenItem(ing, written);
    const lang = item ? written : app;
    const part = item || (ing.to_taste ? t.toTaste(ing.name.trim()) : t.none(ing.name.trim()));
    return { lang, text: byGroup ? `${forGroup(group, lang)}${lang === 'en' ? ':' : ''} ${part}` : part };
  });
  // One sentence per language run: "Kek için 3 su bardağı un, sos için 2 yemek kaşığı un."
  const speech: Utterance[] = [];
  for (const part of parts) {
    const last = speech[speech.length - 1];
    if (last && last.lang === part.lang) last.text = `${last.text}, ${part.text}`;
    else speech.push({ ...part });
  }
  const lines = hits.map(({ ingredient: ing, group }) => {
    const amount = formatAmount(ing, written) || t.noneShort;
    return `${byGroup ? `${group.name.trim()} · ` : ''}${ing.name.trim()}: ${amount}`;
  });
  return { speech: speech.map((u) => ({ lang: u.lang, text: `${cap(u.text, u.lang)}.` })), lines };
}

/** The spoken and shown answer for an amount question, or null when no ingredient matches. */
export function amountAnswer(recipe: Recipe, text: string, groupId?: string | null, asked: Lang = getLang()): AmountAnswer | null {
  const answer = amountSpeech(recipe, text, groupId, asked);
  return answer && { spoken: answer.speech.map((u) => u.text).join(' '), lines: answer.lines };
}

/**
 * The whole list for the voices, for "malzemeler neler": the count in the app's language, then the
 * list in the recipe's ("8 malzeme var." + "Hamur için: 3 su bardağı un, …").
 */
export function ingredientsSpeech(recipe: Recipe): Utterance[] {
  const app = getLang();
  const written = recipeLang(recipe);
  const t = strings().voice.amount;
  const groups = recipe.ingredient_groups.filter((g) => g.ingredients.length);
  const count = groups.reduce((n, g) => n + g.ingredients.length, 0);
  if (!count) return [{ text: t.noList, lang: app }];
  const item = (ing: Ingredient) => spokenItem(ing, written) || lower(ing.name.trim(), written);
  const parts = groups.map((g) => {
    const list = g.ingredients.map(item).join(', ');
    return groups.length > 1 ? `${cap(forGroup(g, written), written)}: ${list}.` : `${list}.`;
  });
  return joinUtterances([
    { text: t.count(count), lang: app },
    { text: parts.join(' '), lang: written },
  ]);
}

/** The whole list as one text: "8 malzeme var. Hamur için: 3 su bardağı un, …". */
export function ingredientsLine(recipe: Recipe): string {
  return ingredientsSpeech(recipe)
    .map((u) => u.text)
    .join(' ');
}
