// The cooking profile collected in onboarding. Codes mirror recipe-backend internal/store/profile.go
// and the AI chef's directive (internal/chef/prompt.go): change them together.

import { strings, stringsFor, type Strings } from '@/i18n';

export type Household = 'solo' | 'couple' | 'family' | 'crowd';
export type CookingFrequency = 'rarely' | 'weekly' | 'most_days' | 'daily';
export type Skill = 'beginner' | 'home' | 'confident' | 'chef';
export type Diet = 'vegetarian' | 'vegan' | 'pescatarian' | 'gluten_free' | 'dairy_free' | 'low_carb' | 'high_protein' | 'halal';
export type Allergy = 'nuts' | 'peanuts' | 'dairy' | 'egg' | 'seafood' | 'gluten' | 'sesame' | 'soy';
export type Cuisine = 'turkish' | 'mediterranean' | 'italian' | 'asian' | 'mexican' | 'indian' | 'middle_eastern' | 'french' | 'street';
export type Spice = 'none' | 'mild' | 'medium' | 'hot';
export type Equipment = 'oven' | 'airfryer' | 'microwave' | 'blender' | 'mixer' | 'pressure_cooker' | 'grill' | 'cast_iron';
export type Goal = 'quick' | 'healthy' | 'budget' | 'explore' | 'lose_weight' | 'build_muscle' | 'less_waste' | 'family';
export type Budget = 'low' | 'medium' | 'high';

export interface CookProfile {
  household?: Household;
  cooking_frequency?: CookingFrequency;
  skill?: Skill;
  weeknight_minutes?: number;
  diet: Diet[];
  allergies: Allergy[];
  dislikes: string[];
  cuisines: Cuisine[];
  spice?: Spice;
  equipment: Equipment[];
  goals: Goal[];
  budget?: Budget;
  /** The fun title shown at the end of onboarding ("Pratik Lezzet Avcısı"). */
  persona?: string;
}

export const emptyProfile = (): CookProfile => ({ diet: [], allergies: [], dislikes: [], cuisines: [], equipment: [], goals: [] });

export interface Option<T extends string | number> {
  value: T;
  label: string;
  emoji: string;
  hint?: string;
}

/**
 * The answers of every question, with their texts in the language of `s`. A component passes its
 * `useStrings()`, so the answers are drawn again when the language changes.
 */
export function profileOptions(s: Strings) {
  const t = s.profile;
  const household: Option<Household>[] = [
    { value: 'solo', label: t.household.solo, emoji: '🙋', hint: t.householdHint.solo },
    { value: 'couple', label: t.household.couple, emoji: '👫', hint: t.householdHint.couple },
    { value: 'family', label: t.household.family, emoji: '👨‍👩‍👧', hint: t.householdHint.family },
    { value: 'crowd', label: t.household.crowd, emoji: '🎉', hint: t.householdHint.crowd },
  ];
  const frequency: Option<CookingFrequency>[] = [
    { value: 'rarely', label: t.frequency.rarely, emoji: '🌙' },
    { value: 'weekly', label: t.frequency.weekly, emoji: '📅' },
    { value: 'most_days', label: t.frequency.most_days, emoji: '🔥' },
    { value: 'daily', label: t.frequency.daily, emoji: '👩‍🍳' },
  ];
  const skill: Option<Skill>[] = [
    { value: 'beginner', label: t.skill.beginner, emoji: '🐣', hint: t.skillHint.beginner },
    { value: 'home', label: t.skill.home, emoji: '🍳', hint: t.skillHint.home },
    { value: 'confident', label: t.skill.confident, emoji: '🔪', hint: t.skillHint.confident },
    { value: 'chef', label: t.skill.chef, emoji: '👨‍🍳', hint: t.skillHint.chef },
  ];
  const minutes: Option<number>[] = [
    { value: 15, label: t.minutes.m15, emoji: '⚡' },
    { value: 30, label: t.minutes.m30, emoji: '⏱️' },
    { value: 45, label: t.minutes.m45, emoji: '🍲' },
    { value: 60, label: t.minutes.m60, emoji: '🕰️' },
  ];
  const diet: Option<Diet>[] = [
    { value: 'vegetarian', label: t.diet.vegetarian, emoji: '🥦' },
    { value: 'vegan', label: t.diet.vegan, emoji: '🌱' },
    { value: 'pescatarian', label: t.diet.pescatarian, emoji: '🐟' },
    { value: 'halal', label: t.diet.halal, emoji: '☪️' },
    { value: 'gluten_free', label: t.diet.gluten_free, emoji: '🌾' },
    { value: 'dairy_free', label: t.diet.dairy_free, emoji: '🥛' },
    { value: 'low_carb', label: t.diet.low_carb, emoji: '🥩' },
    { value: 'high_protein', label: t.diet.high_protein, emoji: '💪' },
  ];
  const allergy: Option<Allergy>[] = [
    { value: 'nuts', label: t.allergy.nuts, emoji: '🌰' },
    { value: 'peanuts', label: t.allergy.peanuts, emoji: '🥜' },
    { value: 'dairy', label: t.allergy.dairy, emoji: '🧀' },
    { value: 'egg', label: t.allergy.egg, emoji: '🥚' },
    { value: 'seafood', label: t.allergy.seafood, emoji: '🦐' },
    { value: 'gluten', label: t.allergy.gluten, emoji: '🍞' },
    { value: 'sesame', label: t.allergy.sesame, emoji: '🫘' },
    { value: 'soy', label: t.allergy.soy, emoji: '🫛' },
  ];
  const cuisine: Option<Cuisine>[] = [
    { value: 'turkish', label: t.cuisine.turkish, emoji: '🫕' },
    { value: 'mediterranean', label: t.cuisine.mediterranean, emoji: '🫒' },
    { value: 'italian', label: t.cuisine.italian, emoji: '🍝' },
    { value: 'asian', label: t.cuisine.asian, emoji: '🍜' },
    { value: 'mexican', label: t.cuisine.mexican, emoji: '🌮' },
    { value: 'indian', label: t.cuisine.indian, emoji: '🍛' },
    { value: 'middle_eastern', label: t.cuisine.middle_eastern, emoji: '🧆' },
    { value: 'french', label: t.cuisine.french, emoji: '🥐' },
    { value: 'street', label: t.cuisine.street, emoji: '🌯' },
  ];
  const spice: Option<Spice>[] = [
    { value: 'none', label: t.spice.none, emoji: '🧊' },
    { value: 'mild', label: t.spice.mild, emoji: '🌶️' },
    { value: 'medium', label: t.spice.medium, emoji: '🌶️🌶️' },
    { value: 'hot', label: t.spice.hot, emoji: '🔥' },
  ];
  const equipment: Option<Equipment>[] = [
    { value: 'oven', label: t.equipment.oven, emoji: '♨️' },
    { value: 'airfryer', label: t.equipment.airfryer, emoji: '🍟' },
    { value: 'microwave', label: t.equipment.microwave, emoji: '📡' },
    { value: 'blender', label: t.equipment.blender, emoji: '🥤' },
    { value: 'mixer', label: t.equipment.mixer, emoji: '🎂' },
    { value: 'pressure_cooker', label: t.equipment.pressure_cooker, emoji: '🍲' },
    { value: 'grill', label: t.equipment.grill, emoji: '🔥' },
    { value: 'cast_iron', label: t.equipment.cast_iron, emoji: '🍳' },
  ];
  const goals: Option<Goal>[] = [
    { value: 'quick', label: t.goal.quick, emoji: '⚡' },
    { value: 'healthy', label: t.goal.healthy, emoji: '🥗' },
    { value: 'budget', label: t.goal.budget, emoji: '💸' },
    { value: 'explore', label: t.goal.explore, emoji: '🧭' },
    { value: 'lose_weight', label: t.goal.lose_weight, emoji: '⚖️' },
    { value: 'build_muscle', label: t.goal.build_muscle, emoji: '🏋️' },
    { value: 'less_waste', label: t.goal.less_waste, emoji: '♻️' },
    { value: 'family', label: t.goal.family, emoji: '🏡' },
  ];
  const budget: Option<Budget>[] = [
    { value: 'low', label: t.budget.low, emoji: '🪙', hint: t.budgetHint.low },
    { value: 'medium', label: t.budget.medium, emoji: '💳', hint: t.budgetHint.medium },
    { value: 'high', label: t.budget.high, emoji: '💎', hint: t.budgetHint.high },
  ];
  return { household, frequency, skill, minutes, diet, allergy, cuisine, spice, equipment, goals, budget };
}

type Tables = ReturnType<typeof profileOptions>;

/**
 * One of the tables above for code that keeps it in a constant (`labelOf(DIET, x)`, `.map((o) => o.label)`):
 * the same rows, their texts read in the app's language each time they are used.
 */
function live<K extends keyof Tables>(table: K): Tables[K] {
  const rows: Option<string | number>[] = profileOptions(strings())[table];
  return rows.map(({ value, emoji }, i) => ({
    value,
    emoji,
    get label() { return profileOptions(strings())[table][i].label; },
    get hint() { return profileOptions(strings())[table][i].hint; },
  })) as Tables[K];
}

export const HOUSEHOLD = live('household');
export const FREQUENCY = live('frequency');
export const SKILL = live('skill');
export const MINUTES = live('minutes');
export const DIET = live('diet');
export const ALLERGY = live('allergy');
export const CUISINE = live('cuisine');
export const SPICE = live('spice');
export const EQUIPMENT = live('equipment');
export const GOALS = live('goals');
export const BUDGET = live('budget');

export function labelOf<T extends string | number>(options: Option<T>[], value: T | undefined): string | undefined {
  return options.find((o) => o.value === value)?.label;
}

type Persona = keyof Strings['profile']['persona'];

function personaOf(p: CookProfile): { key: Persona; emoji: string } {
  const g = new Set(p.goals);
  if (p.skill === 'chef' || (p.skill === 'confident' && g.has('explore'))) return { key: 'explorer', emoji: '🧭' };
  if (g.has('build_muscle') || p.diet.includes('high_protein')) return { key: 'protein', emoji: '💪' };
  if (g.has('healthy') || g.has('lose_weight')) return { key: 'light', emoji: '🥗' };
  if (p.household === 'family' || p.household === 'crowd' || g.has('family')) return { key: 'host', emoji: '🏡' };
  if (g.has('budget') || g.has('less_waste')) return { key: 'thrifty', emoji: '♻️' };
  if (g.has('quick') || (p.weeknight_minutes ?? 60) <= 15) return { key: 'quick', emoji: '⚡' };
  if (p.skill === 'beginner') return { key: 'beginner', emoji: '🌟' };
  return { key: 'home', emoji: '🫕' };
}

/**
 * A playful title from the answers, shown at the end of onboarding. `title` and `line` are in the
 * app's language; `saved` is what goes to the server and to analytics as `profile.persona`: always
 * the Turkish title, so the same persona is one value whatever language the app is in.
 */
export function personaFor(p: CookProfile): { title: string; emoji: string; line: string; saved: string } {
  const { key, emoji } = personaOf(p);
  return { ...strings().profile.persona[key], emoji, saved: stringsFor('tr').profile.persona[key].title };
}
