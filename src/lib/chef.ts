// Questions of the "Elimde ne var?" flow (codes mirror recipe-backend internal/chef Request).

import { strings, stringsFor, type Strings } from '@/i18n';
import type { CookProfile } from '@/lib/profile';
import type { ChefRequest } from '@/lib/types';

export interface ChefOption<T> {
  value: T;
  label: string;
  hint?: string;
}

type Chef = Strings['chef'];
type OptionText = string | { label: string; hint?: string };

/**
 * An answer whose label and hint are read from the app's language each time they are used, so the
 * tables below never hold a text in the language the app started in.
 */
function option<T>(value: T, text: (t: Chef, common: Strings['common']) => OptionText): ChefOption<T> {
  const read = () => {
    const s = strings();
    const picked = text(s.chef, s.common);
    return typeof picked === 'string' ? { label: picked, hint: undefined } : picked;
  };
  return {
    value,
    get label() {
      return read().label;
    },
    get hint() {
      return read().hint;
    },
  };
}

export const MEALS: ChefOption<ChefRequest['meal']>[] = [
  option('breakfast', (t) => t.meals.breakfast),
  option('lunch', (t) => t.meals.lunch),
  option('dinner', (t) => t.meals.dinner),
  option('snack', (t) => t.meals.snack),
  option('dessert', (t) => t.meals.dessert),
  option('any', (t) => t.meals.any),
];

export const TASTES: ChefOption<ChefRequest['taste']>[] = [
  option('savory', (t) => t.tastes.savory),
  option('sweet', (t) => t.tastes.sweet),
  option('any', (t) => t.tastes.any),
];

/** What the dish is for. Serves people on a diet, people who train and people who just love food. */
export const GOALS: ChefOption<ChefRequest['goal']>[] = [
  option('indulgent', (t) => t.goals.indulgent),
  option('balanced', (t) => t.goals.balanced),
  option('light', (t) => t.goals.light),
  option('high_protein', (t) => t.goals.high_protein),
  option('any', (t) => t.goals.any),
];

/** Calorie limit per serving, asked when the goal is light. */
export const CALORIE_LIMITS: ChefOption<number>[] = [
  option(300, (t) => t.calories.about(300)),
  option(500, (t) => t.calories.about(500)),
  option(700, (t) => t.calories.about(700)),
  option(0, (t) => t.calories.none),
];

export const EFFORTS: ChefOption<ChefRequest['effort']>[] = [
  option('quick', (t) => t.efforts.quick),
  option('normal', (t) => t.efforts.normal),
  option('project', (t) => t.efforts.project),
];

export const MOODS: ChefOption<ChefRequest['mood']>[] = [
  option('hearty', (t) => t.moods.hearty),
  option('comfort', (t) => t.moods.comfort),
  option('light', (t) => t.moods.light),
  option('surprise', (t) => t.moods.surprise),
  option('any', (t) => t.moods.any),
];

export const TIMES: ChefOption<number>[] = [
  option(15, (_, c) => c.format.minutes(15)),
  option(30, (_, c) => c.format.minutes(30)),
  option(45, (_, c) => c.format.minutes(45)),
  option(60, (_, c) => c.format.hours(1)),
  option(0, (t) => t.time.any),
];

export const PANTRY_MODES: ChefOption<ChefRequest['pantry_mode']>[] = [
  option('strict', (t) => t.pantryModes.strict),
  option('flexible', (t) => t.pantryModes.flexible),
  option('shopping', (t) => t.pantryModes.shopping),
];

/**
 * Common things people have at home, as quick picks. The names are read from the app's language
 * each time (an English app picks "Eggs", a Turkish one "Yumurta").
 */
export const PANTRY_PICKS: { name: string }[] = stringsFor('tr').chef.picks.map((_, i) => ({
  get name() {
    return strings().chef.picks[i];
  },
}));

/** A sensible meal for the time of day. */
export function mealForNow(date = new Date()): ChefRequest['meal'] {
  const h = date.getHours();
  if (h < 11) return 'breakfast';
  if (h < 15) return 'lunch';
  if (h < 22) return 'dinner';
  return 'snack';
}

/** Today's answers, prefilled from the cooking profile. */
export function defaultRequest(profile?: CookProfile): ChefRequest {
  const servings = { solo: 1, couple: 2, family: 4, crowd: 6 }[profile?.household ?? 'couple'];
  const minutes = profile?.weeknight_minutes;
  const goals = profile?.goals ?? [];
  const goal: ChefRequest['goal'] = goals.includes('lose_weight')
    ? 'light'
    : goals.includes('build_muscle') || profile?.diet.includes('high_protein')
      ? 'high_protein'
      : goals.includes('healthy')
        ? 'balanced'
        : 'any';
  return {
    ingredients: [],
    meal: mealForNow(),
    taste: 'any',
    goal,
    calorie_limit: goal === 'light' ? 500 : 0,
    effort: goals.includes('quick') ? 'quick' : 'normal',
    mood: 'any',
    servings,
    max_minutes: minutes ? Math.min(60, minutes) : 30,
    pantry_mode: profile?.goals.includes('less_waste') ? 'strict' : 'flexible',
    note: '',
    avoid_titles: [],
  };
}
