import type { Strings } from '@/i18n';
import { profileOptions, type Option } from '@/lib/profile';

/**
 * Every screen of the onboarding, in order. One route, one state object, internal step index.
 * The questions come first; after the last one the demo turns a sample video into a recipe, then
 * the "setting up" moment saves the profile, and the paywall follows it. Spice, equipment, budget
 * and cooking frequency are not asked here; they stay editable in Profil.
 */
export const STEPS = ['hero', 'name', 'goals', 'household', 'minutes', 'skill', 'cuisines', 'avoid', 'demo', 'preparing'] as const;

/** Every question id, the onboarding ones and those only on the profile screen. */
export type StepId =
  | (typeof STEPS)[number]
  | 'frequency'
  | 'diet'
  | 'allergies'
  | 'dislikes'
  | 'spice'
  | 'equipment'
  | 'budget';

export const FIRST_QUESTION = STEPS.indexOf('name');
export const LAST_QUESTION = STEPS.indexOf('avoid');

export const MAX_DISLIKES = 15;
export const MAX_GOALS = 3;

export type SingleField = 'household' | 'cooking_frequency' | 'skill' | 'weeknight_minutes' | 'spice' | 'budget';
export type MultiField = 'diet' | 'allergies' | 'cuisines' | 'equipment' | 'goals';

export interface StepCopy {
  title: string;
  /** Why we ask, in one line. */
  subtitle: string;
}

export interface SingleQuestion extends StepCopy {
  kind: 'single';
  field: SingleField;
  options: Option<string | number>[];
}

export interface MultiQuestion extends StepCopy {
  kind: 'multi';
  field: MultiField;
  options: Option<string>[];
  /** "Nothing applies" answer that clears the selection. */
  none?: { label: string; hint?: string };
  max?: number;
  /** Reassurance shown above the options. */
  note?: string;
  noteIcon?: 'shield-checkmark' | 'information-circle';
}

/**
 * The questions with their answers, in the language of `s`. Built when a screen draws (pass
 * `useStrings()`), so nothing here stays in the language the app started in.
 */
export function questionsFor(s: Strings): Partial<Record<StepId, SingleQuestion | MultiQuestion>> {
  const t = s.onboarding.questions;
  const options = profileOptions(s);
  return {
    household: {
      kind: 'single',
      field: 'household',
      options: options.household,
      title: t.household.title,
      subtitle: t.household.subtitle,
    },
    frequency: {
      kind: 'single',
      field: 'cooking_frequency',
      options: options.frequency,
      title: t.frequency.title,
      subtitle: t.frequency.subtitle,
    },
    skill: {
      kind: 'single',
      field: 'skill',
      options: options.skill,
      title: t.skill.title,
      subtitle: t.skill.subtitle,
    },
    minutes: {
      kind: 'single',
      field: 'weeknight_minutes',
      options: options.minutes,
      title: t.minutes.title,
      subtitle: t.minutes.subtitle,
    },
    diet: {
      kind: 'multi',
      field: 'diet',
      options: options.diet,
      none: { label: t.diet.none },
      title: t.diet.title,
      subtitle: t.diet.subtitle,
    },
    allergies: {
      kind: 'multi',
      field: 'allergies',
      options: options.allergy,
      none: { label: t.allergies.none },
      note: t.allergies.note,
      noteIcon: 'shield-checkmark',
      title: t.allergies.title,
      subtitle: t.allergies.subtitle,
    },
    cuisines: {
      kind: 'multi',
      field: 'cuisines',
      options: options.cuisine,
      title: t.cuisines.title,
      subtitle: t.cuisines.subtitle,
    },
    spice: {
      kind: 'single',
      field: 'spice',
      options: options.spice,
      title: t.spice.title,
      subtitle: t.spice.subtitle,
    },
    equipment: {
      kind: 'multi',
      field: 'equipment',
      options: options.equipment,
      none: { label: t.equipment.none },
      note: t.equipment.note,
      noteIcon: 'information-circle',
      title: t.equipment.title,
      subtitle: t.equipment.subtitle,
    },
    goals: {
      kind: 'multi',
      field: 'goals',
      options: options.goals,
      max: MAX_GOALS,
      title: t.goals.title,
      subtitle: t.goals.subtitle(MAX_GOALS),
    },
    budget: {
      kind: 'single',
      field: 'budget',
      options: options.budget,
      title: t.budget.title,
      subtitle: t.budget.subtitle,
    },
  };
}
