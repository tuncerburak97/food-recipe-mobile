// One-tap adaptations of a recipe ("Airfryer’a çevir", "Fırınsız yap"...). The backend rewrites the
// original recipe for the user's allergies and diet and saves it as their personal version
// (recipe-backend internal/assistant/adapt.go, POST /api/v1/recipes/:entryId/adapt).

import { useMutation, useQueryClient, type QueryClient } from '@tanstack/react-query';

import { recipeLang, strings, type Lang } from '@/i18n';
import { api, ApiError, describeError, request } from '@/lib/api';
import { searchKey, totalMinutes } from '@/lib/format';
import type { CookProfile } from '@/lib/profile';
import type { Recipe, RecipeEntry } from '@/lib/types';

export type AdaptKind = 'airfryer' | 'no_oven' | 'lighter' | 'vegetarian' | 'quicker' | 'kid_friendly';

export interface AdaptOption {
  kind: AdaptKind;
  label: string;
}

export interface AdaptResult {
  /** The user's entry with the new version; a new id when the recipe was someone else's. */
  entry: RecipeEntry;
  note: string;
  changes: string[];
}

/** The user's version before an adaptation, so "Geri al" can bring it back. */
export interface PreviousVersion {
  recipe: Recipe;
  note?: string;
}

interface AdaptResponse {
  id: number;
  adaptation: { kind: AdaptKind; note: string; changes: string[] };
}

// The server may ask the model twice (a safety fix), each call up to about a minute.
const ADAPT_TIMEOUT_MS = 160_000;

/**
 * Notes the backend stores per kind (internal/assistant/adapt_prompt.go), in the language the
 * adaptation was made in: Turkish, then English. Used to mark the applied chip.
 */
const NOTES: Record<string, AdaptKind> = {
  'Airfryer’a uyarlandı': 'airfryer',
  'Fırınsız yapıldı': 'no_oven',
  'Daha hafif yapıldı': 'lighter',
  'Vejetaryen yapıldı': 'vegetarian',
  'Vegan yapıldı': 'vegetarian',
  'Daha pratik yapıldı': 'quicker',
  'Çocuklar için uyarlandı': 'kid_friendly',
  'Adapted for the air fryer': 'airfryer',
  'Made without an oven': 'no_oven',
  'Made lighter': 'lighter',
  'Made vegetarian': 'vegetarian',
  'Made vegan': 'vegetarian',
  'Made quicker': 'quicker',
  'Adapted for kids': 'kid_friendly',
};

/** The kind behind the entry's personal version, if a one-tap adaptation made it. */
export function appliedKind(entry: RecipeEntry): AdaptKind | undefined {
  return entry.customized && entry.customNote ? NOTES[entry.customNote] : undefined;
}

export async function adaptRecipe(entryId: string, kind: AdaptKind): Promise<AdaptResult> {
  const data = await request<AdaptResponse>(
    `/api/v1/recipes/${encodeURIComponent(entryId)}/adapt`,
    { method: 'POST', body: JSON.stringify({ kind }) },
    ADAPT_TIMEOUT_MS,
  );
  // Read the entry back through the shared mapper so it has exactly the shape the app uses.
  const entry = await api.getRecipe(String(data.id));
  return { entry, note: data.adaptation.note, changes: data.adaptation.changes };
}

/** Puts the entry in the cache and refreshes the lists, like the other recipe mutations in queries.ts. */
function store(client: QueryClient, entry: RecipeEntry) {
  client.setQueryData(['recipe', entry.id], entry);
  for (const key of ['recipes', 'me', 'creators', 'creator', 'categories']) {
    client.invalidateQueries({ queryKey: [key] });
  }
}

/** Adapts a recipe; the result is in the cache even if the screen was left meanwhile. */
export function useAdaptRecipe() {
  const client = useQueryClient();
  return useMutation({
    mutationFn: (v: { entryId: string; kind: AdaptKind }) => adaptRecipe(v.entryId, v.kind),
    onSuccess: (res) => store(client, res.entry),
  });
}

/**
 * Undo: restores the version the user had before, or the original recipe. A plain function (not a
 * hook) because it runs from a toast, possibly after the screen that adapted is gone.
 */
export async function restoreVersion(client: QueryClient, entryId: string, previous?: PreviousVersion): Promise<RecipeEntry> {
  const entry = previous
    ? await api.saveCustomRecipe(entryId, previous.recipe, previous.note)
    : await api.resetCustomRecipe(entryId);
  store(client, entry);
  return entry;
}

// ---- which adaptations fit a recipe ----

// The rules read the recipe's own words, so there is one set per language a recipe is written in
// (see recipeLang). Texts are folded like searchKey() first: "tavuğu" -> "tavugu".
interface Rules {
  meatFish: string[];
  /** An ingredient with one of these is not meat even if it names one ("soya kıyması", "vegetable stock"). */
  notMeat: string[];
  rich: string[];
  /** What a children's version changes: heat, alcohol and whole nuts. */
  kidUnfriendly: string[];
  /** Whether a word of the text is the list word, allowing for the language's endings. */
  matches: (found: string, word: string) => boolean;
  /** The title says the dish itself is fried. */
  friedTitle: (title: string) => boolean;
  /** Frying in plenty of oil, in an ingredient line or a step. */
  deepFry: RegExp;
  /** A step that fries the food itself, not just softens onions or garlic in a little oil. */
  friesInStep: (step: string) => boolean;
  airfryer: RegExp;
  usesOven: (text: string) => boolean;
  /** A step whose temperature is for oil or an airfryer, not an oven. */
  notOvenHeat: RegExp;
}

const TR_RULES: Rules = {
  // Stems cover the k->ğ change ("balığı").
  meatFish: [
    'et', 'dana', 'kuzu', 'koyun', 'kiyma', 'tavuk', 'tavug', 'hindi', 'pilic', 'ordek', 'sucuk', 'pastirma', 'salam',
    'sosis', 'jambon', 'bacon', 'kavurma', 'ciger', 'bonfile', 'antrikot', 'biftek', 'kusbasi', 'kofte', 'doner',
    'jelatin', 'bulyon', 'balik', 'balig', 'somon', 'ton', 'levrek', 'cupra', 'hamsi', 'sardalya', 'uskumru', 'palamut',
    'lufer', 'alabalik', 'morina', 'karides', 'midye', 'kalamar', 'ahtapot', 'yengec', 'ancuez',
  ],
  notMeat: ['sebze', 'soya', 'vegan', 'bitkisel', 'mercimek', 'nohut', 'bulgur', 'patates'],
  rich: ['yag', 'zeytinyag', 'tereyag', 'krema', 'kaymak', 'mayonez', 'seker', 'cikolata', 'peynir', 'kasar', 'sucuk', 'kizartma'],
  kidUnfriendly: ['pul biber', 'pulbiber', 'aci biber', 'isot', 'aci sos', 'chili', 'jalapeno', 'sarap', 'bira', 'likor', 'konyak', 'ceviz', 'findik', 'fistik'],
  // Words of 3+ letters may carry a short Turkish suffix ("tavuğu").
  matches: (found, word) => found === word || (word.length >= 3 && found.startsWith(word) && found.length - word.length <= 3),
  friedTitle: (title) => hasWord(title, 'kizartma', TR_RULES.matches),
  deepFry: /(kizgin|derin|bol|kizartma) yag|fritoz|kizartmak icin/,
  friesInStep: (step) => /kizart/.test(step) && !/sogan|sarimsak|salca/.test(step),
  airfryer: /air ?fryer|airfrayer/,
  usesOven: (text) => /firin(?!siz)/.test(text),
  notOvenHeat: /yag|kizart|air ?fryer/,
};

const EN_RULES: Rules = {
  meatFish: [
    'meat', 'beef', 'veal', 'lamb', 'mutton', 'pork', 'chicken', 'turkey', 'duck', 'sausage', 'salami', 'ham', 'bacon',
    'pastrami', 'prosciutto', 'pepperoni', 'chorizo', 'liver', 'steak', 'sirloin', 'tenderloin', 'brisket', 'ribeye', 'mince',
    'meatball', 'kebab', 'gelatin', 'gelatine', 'bouillon', 'fish', 'salmon', 'tuna', 'sea bass', 'bream', 'anchovy', 'anchovies',
    'sardine', 'mackerel', 'bonito', 'trout', 'cod', 'shrimp', 'prawn', 'mussel', 'clam', 'oyster', 'scallop', 'squid', 'calamari',
    'octopus', 'crab', 'lobster',
  ],
  notMeat: ['vegetable', 'veggie', 'soy', 'vegan', 'vegetarian', 'plant based', 'meatless', 'lentil', 'chickpea', 'bulgur', 'potato', 'mushroom'],
  rich: ['oil', 'butter', 'ghee', 'lard', 'shortening', 'cream', 'mayonnaise', 'mayo', 'sugar', 'chocolate', 'cheese', 'cheddar', 'mozzarella', 'sausage', 'bacon'],
  kidUnfriendly: [
    'chili', 'chilli', 'chile', 'red pepper flakes', 'cayenne', 'hot sauce', 'hot pepper', 'jalapeno', 'sriracha', 'tabasco',
    'wine', 'beer', 'liqueur', 'brandy', 'cognac', 'rum', 'vodka', 'whiskey', 'whisky', 'walnut', 'hazelnut', 'pistachio', 'peanut',
  ],
  // English only adds a plural: "ham" is not "hammer".
  matches: (found, word) => found === word || found === `${word}s` || found === `${word}es`,
  friedTitle: (title) => /\b(?:fried|fries|fritters?)\b/.test(title) && !/(?:stir|air|oven)[- ]?fr|fried (?:rice|eggs?|noodles)/.test(title),
  deepFry: /(?:deep|shallow)[- ]?fr(?:y|ied|ying)|(?:hot|deep|frying|plenty of) oil|for frying/,
  friesInStep: (step) => /\bfr(?:y|ies|ied|ying)\b/.test(step) && !/(?:stir|air)[- ]?fr|onion|garlic|tomato paste/.test(step),
  airfryer: /air[- ]?fr(?:y|ied|yer)/,
  // A Dutch oven is a pot, and "no-bake" says there is no oven.
  usesOven: (text) => /\boven\b|\bbaked?\b/.test(text.replace(/dutch oven|no[- ]bake|no[- ]oven|oven[- ]free|without (?:an |the )?oven/g, ' ')),
  notOvenHeat: /\boil\b|\bfr(?:y|ies|ied|ying)\b|air[- ]?fr/,
};

const RULES: Record<Lang, Rules> = { tr: TR_RULES, en: EN_RULES };

const rulesOf = (recipe: Recipe) => RULES[recipeLang(recipe)];

/** A recipe's own words folded for its rules: searchKey(), plus the accents English borrows ("jalapeño", "sauté"). */
function fold(text: string, recipe: Recipe): string {
  const key = searchKey(text);
  return recipeLang(recipe) === 'en' ? key.replace(/ñ/g, 'n').replace(/[éè]/g, 'e') : key;
}

/** Whole-word match on folded text; `matches` says which endings a word may carry. */
function hasWord(text: string, word: string, matches: Rules['matches']): boolean {
  const hay = text.split(/[^a-z0-9]+/).filter(Boolean);
  const needle = word.split(/[^a-z0-9]+/).filter(Boolean);
  for (let i = 0; i + needle.length <= hay.length; i++) {
    if (needle.every((w, j) => matches(hay[i + j], w))) return true;
  }
  return false;
}

function ingredientTexts(recipe: Recipe): string[] {
  return recipe.ingredient_groups.flatMap((g) => g.ingredients.map((i) => fold(`${i.name} ${i.original_text}`, recipe)));
}

/** Frying the food itself, not just softening onions or garlic in a little oil. */
function fries(recipe: Recipe): boolean {
  const rules = rulesOf(recipe);
  if (rules.friedTitle(fold(recipe.title, recipe))) return true;
  if (ingredientTexts(recipe).some((t) => rules.deepFry.test(t))) return true;
  return recipe.steps.some((s) => {
    const t = fold(s.text, recipe);
    return rules.deepFry.test(t) || rules.friesInStep(t);
  });
}

function usesAirfryer(recipe: Recipe): boolean {
  const text = fold([recipe.title, ...recipe.equipment, ...recipe.steps.map((s) => s.text)].join(' '), recipe);
  return rulesOf(recipe).airfryer.test(text);
}

function usesOven(recipe: Recipe): boolean {
  const rules = rulesOf(recipe);
  const text = fold([recipe.title, ...recipe.equipment, ...recipe.steps.map((s) => s.text)].join(' '), recipe);
  if (rules.usesOven(text)) return true;
  // A temperature on a step that is not frying or airfryer is an oven temperature.
  return recipe.steps.some((s) => s.temperature_c != null && !rules.notOvenHeat.test(fold(s.text, recipe)));
}

function hasMeatOrFish(recipe: Recipe): boolean {
  const { meatFish, notMeat, matches } = rulesOf(recipe);
  return ingredientTexts(recipe).some((t) => !notMeat.some((w) => hasWord(t, w, matches)) && meatFish.some((w) => hasWord(t, w, matches)));
}

/**
 * The adaptations that make sense for this recipe, in display order. `applied` stays in the list
 * even when the new version no longer matches its rule (an airfryer version already uses an airfryer).
 */
export function adaptOptions(recipe: Recipe, profile: CookProfile | undefined, applied?: AdaptKind): AdaptOption[] {
  if (recipe.steps.length === 0) return [];
  const oven = usesOven(recipe);
  const airfryer = usesAirfryer(recipe);
  const vegan = profile?.diet.includes('vegan') ?? false;
  const family = profile?.household === 'family' || profile?.household === 'crowd' || (profile?.goals.includes('family') ?? false);
  const texts = ingredientTexts(recipe);
  const minutes = totalMinutes(recipe);
  const { rich, kidUnfriendly, matches } = rulesOf(recipe);

  const fits: Record<AdaptKind, boolean> = {
    airfryer: !airfryer && (oven || fries(recipe)),
    no_oven: oven || airfryer,
    lighter: recipe.category !== 'drink' && (fries(recipe) || texts.some((t) => rich.some((w) => hasWord(t, w, matches)))),
    vegetarian: !recipe.dietary.includes('vegetarian') && !recipe.dietary.includes('vegan') && hasMeatOrFish(recipe),
    quicker: minutes != null && minutes > 30,
    kid_friendly: family && texts.some((t) => kidUnfriendly.some((w) => hasWord(t, w, matches))),
  };
  const kinds = strings().assistant.adapt.kinds;
  const labels: Record<AdaptKind, string> = { ...kinds, vegetarian: vegan ? kinds.vegan : kinds.vegetarian };
  const order: AdaptKind[] = ['airfryer', 'no_oven', 'lighter', 'vegetarian', 'quicker', 'kid_friendly'];
  return order.filter((k) => fits[k] || k === applied).map((kind) => ({ kind, label: labels[kind] }));
}

/** Toast text for a failed adaptation; `retry` is false when trying again cannot help. */
export function describeAdaptError(err: unknown): { title: string; message: string; retry: boolean } {
  const code = err instanceof ApiError ? err.code : 'UNKNOWN';
  const t = strings().assistant.adapt.errors;
  switch (code) {
    case 'ADAPT_NOT_POSSIBLE':
      return { title: t.notPossible.title, message: err instanceof Error ? err.message : t.notPossible.message, retry: false };
    case 'ADAPT_UNSAFE':
      return { ...t.unsafe, retry: true };
    case 'RECIPE_AGENT_ERROR':
    case 'RECIPE_AGENT_AUTH_FAILED':
      return { ...t.failed, retry: true };
    case 'ASSISTANT_NOT_CONFIGURED':
    case 'RECIPE_AGENT_NOT_CONFIGURED':
      return { ...t.off, retry: false };
    default: {
      const { title, message } = describeError(err);
      return { title, message, retry: code !== 'RECIPE_NOT_FOUND' };
    }
  }
}
