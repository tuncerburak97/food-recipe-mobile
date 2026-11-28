import { getLang, locale, recipeLang, strings, stringsFor, upper, type Lang } from '@/i18n';
import type { Category, Difficulty, EstimatedKey, Heat, Ingredient, Recipe, Step, Unit } from '@/lib/types';

/**
 * A table of labels that is always in the app's language: it reads the current dictionary each time,
 * so `CATEGORY_LABELS[c]` and `Object.entries(...)` keep working after the language changes.
 */
function lazy<T extends object>(pick: () => T): T {
  return new Proxy({} as T, {
    get: (_, key) => (pick() as Record<PropertyKey, unknown>)[key],
    has: (_, key) => key in pick(),
    ownKeys: () => Reflect.ownKeys(pick()),
    getOwnPropertyDescriptor: (_, key) => {
      const value = (pick() as Record<PropertyKey, unknown>)[key];
      return value === undefined ? undefined : { value, enumerable: true, configurable: true };
    },
  });
}

export const CATEGORY_LABELS: Record<Category, string> = lazy(() => strings().common.category);

export const DIFFICULTY_LABELS: Record<Difficulty, string> = lazy(() => strings().common.difficulty);

export const HEAT_LABELS: Record<Heat, string> = lazy(() => strings().common.heat);

export const DIETARY_LABELS: Record<string, string> = lazy(() => strings().common.dietary as Record<string, string>);

/**
 * Imperial measures as a Turkish kitchen measures them: grams and millilitres. Newer recipes are
 * converted by the backend already; this keeps older or missed ones readable ("8 oz" -> "230 gr").
 */
const METRIC: Partial<Record<Unit, { unit: 'g' | 'ml'; factor: number }>> = {
  oz: { unit: 'g', factor: 28.35 },
  lb: { unit: 'g', factor: 453.6 },
  fl_oz: { unit: 'ml', factor: 29.57 },
  pint: { unit: 'ml', factor: 473 },
  quart: { unit: 'ml', factor: 946 },
};

function roundMetric(n: number): number {
  if (n < 20) return Math.max(1, Math.round(n));
  if (n < 100) return Math.round(n / 5) * 5;
  return Math.round(n / 10) * 10;
}

function toMetric(ing: Ingredient): Ingredient {
  const m = ing.unit ? METRIC[ing.unit] : undefined;
  if (!m || ing.quantity == null) return ing;
  const max = ing.quantity_max != null ? ing.quantity_max * m.factor : null;
  const big = (max ?? ing.quantity * m.factor) >= 1000;
  const convert = (n: number) => (big ? Math.round(n / 100) / 10 : roundMetric(n));
  return {
    ...ing,
    quantity: convert(ing.quantity * m.factor),
    quantity_max: max != null ? convert(max) : null,
    unit: big ? (m.unit === 'g' ? 'kg' : 'l') : m.unit,
  };
}

/**
 * The unit as a cook says it, in the language the recipe is written in. In Turkish recipes "cup" is
 * a coffee cup (fincan) when the cook wrote so, a glass otherwise.
 */
function unitLabel(ing: Ingredient, lang: Lang): string {
  if (!ing.unit || ing.unit === 'other') return ing.unit_text ?? '';
  if (lang === 'tr' && ing.unit === 'cup') return /fincan/i.test(ing.unit_text ?? '') ? 'fincan' : 'bardak';
  const labels: Record<Unit, string> = stringsFor(lang).common.unit;
  return labels[ing.unit];
}

const FRACTIONS: Record<string, string> = { '0.25': '¼', '0.50': '½', '0.75': '¾', '0.33': '⅓', '0.67': '⅔' }; // keys match toFixed(2)

function formatNumber(n: number, lang: Lang = getLang()): string {
  const whole = Math.floor(n);
  const frac = (n - whole).toFixed(2);
  if (FRACTIONS[frac]) return whole > 0 ? `${whole}${FRACTIONS[frac]}` : FRACTIONS[frac];
  return Number.isInteger(n) ? String(n) : n.toLocaleString(lang === 'tr' ? 'tr-TR' : 'en-US', { maximumFractionDigits: 2 });
}

/**
 * "500 gr", "2–3 yemek kaşığı", "½ su bardağı" or "Göz kararı"; "2 cups", "8 oz" or "To taste" for a
 * recipe written in English. `lang` is the language of the recipe the ingredient belongs to (see
 * `recipeLang`); without it the app's own language is used.
 */
export function formatAmount(input: Ingredient, lang: Lang = getLang()): string {
  // A recipe in English keeps the measures its cook wrote; a Turkish one reads in grams and millilitres.
  const ing = lang === 'tr' ? toMetric(input) : input;
  if (ing.quantity == null) {
    // Without a number the words as written read best ("bir tutam", "a pinch").
    const unit = ing.unit_text || unitLabel(ing, lang);
    if (unit) return unit;
    return ing.to_taste ? stringsFor(lang).common.format.toTaste : '';
  }
  const qty =
    ing.quantity_max != null
      ? `${formatNumber(ing.quantity, lang)}–${formatNumber(ing.quantity_max, lang)}`
      : formatNumber(ing.quantity, lang);
  const unit = unitLabel(ing, lang);
  return unit ? `${qty} ${unit}` : qty;
}

/** A moment in the video as a clock: 12.4 -> "0:12", 75 -> "1:15". */
export function videoClock(sec: number): string {
  const s = Math.max(0, Math.floor(sec));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

/**
 * One quiet line for a recipe written from a source in another language:
 * "İngilizce videodan çevrildi · ölçüler Türk mutfağına uyarlandı". Null when the recipe is in the
 * language of its source (a Turkish video in Turkish, an English one in English).
 */
export function translatedLine(recipe: Recipe, fromVideo: boolean): string | null {
  const source = (recipe.language ?? '').trim().toLowerCase();
  if (!recipe.is_recipe || !source) return null;
  const code = /^(tr|turk|türk)/.test(source) ? 'tr' : /^(en|eng)/.test(source) ? 'en' : source.split(/[-_]/)[0];
  const written = recipeLang(recipe);
  if (code === written) return null;
  const c = strings().common;
  const name = code.length === 2 ? (c.languages as Record<string, string>)[code] : undefined;
  const head = name
    ? fromVideo
      ? c.translated.fromVideo(name)
      : c.translated.fromRecipe(name)
    : fromVideo
      ? c.translated.fromForeignVideo
      : c.translated.fromForeignRecipe;
  // Only a recipe written in Turkish has its measures converted to a Turkish kitchen's.
  return written === 'tr' ? `${head} · ${c.translated.measuresAdapted}` : head;
}

export function formatMinutes(min: number): string {
  const f = strings().common.format;
  if (min < 60) return f.minutes(min);
  const h = Math.floor(min / 60);
  const m = min % 60;
  return m ? f.hoursMinutes(h, m) : f.hours(h);
}

export function isEstimated(recipe: Recipe, key: EstimatedKey): boolean {
  return recipe.estimated?.includes(key) ?? false;
}

/** "45 dk", or "yaklaşık 45 dk" when the AI estimated it. */
export function timeLabel(recipe: Recipe): string | null {
  const min = totalMinutes(recipe);
  if (min == null) return null;
  return isEstimated(recipe, 'total_minutes') ? strings().common.words.approx(formatMinutes(min)) : formatMinutes(min);
}

export function servingsLabel(recipe: Recipe): string | null {
  const s = servingsText(recipe);
  if (!s) return null;
  return isEstimated(recipe, 'servings') ? strings().common.words.approx(s) : s;
}

export function difficultyLabel(recipe: Recipe): string | null {
  return recipe.difficulty ? DIFFICULTY_LABELS[recipe.difficulty] : null;
}

/** Short line under a recipe title in lists: "40 dk · 4 kişilik". */
export function metaLine(recipe: Recipe): string {
  const min = totalMinutes(recipe);
  return [min != null ? formatMinutes(min) : null, servingsText(recipe)].filter(Boolean).join(' · ');
}

export function totalMinutes(recipe: Recipe): number | null {
  const t = recipe.times;
  if (t.total_minutes) return t.total_minutes;
  const sum = (t.prep_minutes ?? 0) + (t.cook_minutes ?? 0) + (t.rest_minutes ?? 0);
  return sum > 0 ? sum : null;
}

export function servingsText(recipe: Recipe): string | null {
  if (recipe.servings.amount) return strings().common.format.servings(formatNumber(recipe.servings.amount));
  return recipe.servings.text;
}

export function ingredientCount(recipe: Recipe): number {
  return recipe.ingredient_groups.reduce((n, g) => n + g.ingredients.length, 0);
}

/** 15420 -> "15,4B", 482113 -> "482B", 1250000 -> "1,3Mn" ("15.4K", "482K", "1.3M" in English) */
export function compactNumber(n: number): string {
  const f = strings().common.format;
  if (n >= 1_000_000) return f.millions((n / 1_000_000).toLocaleString(locale(), { maximumFractionDigits: 1 }));
  if (n >= 1_000) return f.thousands((n / 1_000).toLocaleString(locale(), { maximumFractionDigits: n >= 100_000 ? 0 : 1 }));
  return String(n);
}

export function relativeTime(iso: string): string {
  const diff = Date.now() - new Date(iso).getTime();
  const min = Math.round(diff / 60_000);
  const f = strings().common.format;
  if (min < 1) return f.now;
  if (min < 60) return f.minutesAgo(min);
  const h = Math.round(min / 60);
  if (h < 24) return f.hoursAgo(h);
  const d = Math.round(h / 24);
  if (d < 7) return f.daysAgo(d);
  const w = Math.round(d / 7);
  if (w < 5) return f.weeksAgo(w);
  return new Date(iso).toLocaleDateString(locale(), { day: 'numeric', month: 'long' });
}

/** First letter in capitals, by the rules of `lang` (pass `recipeLang(recipe)` for a recipe's own words). */
export function capitalize(s: string, lang: Lang = getLang()): string {
  return s ? upper(s.charAt(0), lang) + s.slice(1) : s;
}

export function initials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => upper(p.charAt(0)))
    .join('');
}

/** Lowercased, accent-folded text for search (Turkish and English words alike). */
export function searchKey(s: string): string {
  return s
    .replace(/İ/g, 'i')
    .replace(/I/g, 'i')
    .toLowerCase()
    .replace(/ı/g, 'i')
    .replace(/ğ/g, 'g')
    .replace(/ü/g, 'u')
    .replace(/ş/g, 's')
    .replace(/ö/g, 'o')
    .replace(/ç/g, 'c');
}

/** Time, temperature and heat of a step in plain words: ["yaklaşık 15 dk", "200°C", "Kısık ateş"]. */
export function stepHints(recipe: Recipe, step: Step): string[] {
  const out: string[] = [];
  if (step.duration_minutes != null) {
    const t = formatMinutes(step.duration_minutes);
    out.push(isEstimated(recipe, 'step_durations') ? strings().common.words.approx(t) : t);
  }
  if (step.temperature_c != null) out.push(`${step.temperature_c}°C`);
  if (step.heat) out.push(HEAT_LABELS[step.heat]);
  return out;
}

/** Rounds a scaled amount to something a cook can measure: ¼ steps below 3, halves below 10, whole above. */
function niceAmount(n: number): number {
  if (n < 3) return Math.max(0.25, Math.round(n * 4) / 4);
  if (n < 10) return Math.round(n * 2) / 2;
  return Math.round(n);
}

/** The ingredient with its quantities multiplied by `factor` (used by the servings stepper). */
export function scaleIngredient(ing: Ingredient, factor: number): Ingredient {
  if (factor === 1 || ing.quantity == null) return ing;
  return {
    ...ing,
    quantity: niceAmount(ing.quantity * factor),
    quantity_max: ing.quantity_max != null ? niceAmount(ing.quantity_max * factor) : null,
  };
}

/**
 * Capitals for an overline, in the app's language: Turkish capitals when the app is in Turkish
 * ("pazartesi" -> "PAZARTESİ"), plain ones in English. The name is from when the app was Turkish only.
 */
export function upperTr(s: string): string {
  return upper(s);
}
