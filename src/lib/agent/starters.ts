import type { IconName } from '@/components/ui/icon';
import { lower, strings, type Strings } from '@/i18n';
import { CAPABILITIES, type GuideKind } from '@/lib/agent/capabilities';

/** A ready-made question; kind is the capability it shows (its icon), none for the extras. */
export interface AssistantExample {
  text: string;
  kind?: GuideKind;
  icon: IconName;
}

export interface ExampleContext {
  /** The account with the most recipes, so "Şefe göre" asks about someone real. */
  creator?: string;
  /** The most used ingredient (staples left out). */
  ingredient?: string;
  /** What the pantry holds, first items first. */
  pantry: string[];
  hour?: number;
}

const iconOf = (kind: GuideKind) => CAPABILITIES.find((c) => c.kind === kind)!.icon;

function mealQuestion(hour: number, t: Strings['agent']['examples']): string {
  if (hour >= 5 && hour < 11) return t.morning;
  if (hour >= 11 && hour < 16) return t.noon;
  if (hour >= 16 && hour < 23) return t.evening;
  return t.night;
}

/**
 * One question for each capability, filled in with the app's own data (a real account, the most
 * used ingredient, what is in the pantry), then two extras: a meal for the time of day and a
 * kitchen change. Plain rules, no model call. In the app's language (`s`): tapping one sends it.
 */
export function assistantExamples({ creator, ingredient, pantry, hour = new Date().getHours() }: ExampleContext, s: Strings = strings()): AssistantExample[] {
  const { examples: t, guide } = s.agent;
  const ing = lower(ingredient || t.defaultIngredient);
  const ex = (kind: GuideKind, text: string): AssistantExample => ({ kind, text, icon: iconOf(kind) });
  return [
    ex('ingredient', t.ingredient(ing)),
    ex('creator', creator ? t.creator(creator) : t.creatorAny),
    ex('category', t.category),
    ex('pantry', pantry.length ? guide.pantry.askFull : t.pantryEmpty),
    ex('menu', t.menu),
    ex('write', pantry.length >= 2 ? t.write(pantry[0], pantry[1]) : t.writeDefault),
    { text: mealQuestion(hour, t), icon: 'time-outline' },
    { text: t.addToPantry, icon: 'add-circle-outline' },
  ];
}
