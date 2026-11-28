// The short, warm line under each step in cooking mode: what a friend standing next to you would say.

import { getLang, lower, strings, type Lang } from '@/i18n';
import type { Step } from '@/lib/types';

interface Context {
  step: Step;
  /** 1-based position of the step. */
  index: number;
  total: number;
  doneCount: number;
  name?: string;
  /** The language the recipe is written in (`recipeLang(recipe)`): the step's words are looked for in it. Without it, the app's language. */
  lang?: Lang;
}

/** Words in a step's own text that say what kind of work it is, per language the recipe can be written in. */
const HINTS: Record<Lang, { highHeat: RegExp; lowHeat: RegExp; oven: RegExp; cutting: RegExp; seasoning: RegExp }> = {
  tr: {
    highHeat: /kızart|yüksek ateş|harlı/,
    lowHeat: /kısık ateş|demlen/,
    oven: /fırın/,
    cutting: /doğra|kes|rendele|soy/,
    seasoning: /tuz|baharat|tadına bak|tat/,
  },
  en: {
    highHeat: /\b(fry|sear|stir-fry)|high heat/,
    lowHeat: /low heat|simmer|\bsteep/,
    oven: /\boven|\bbak(e|ing)\b|\bbroil|\broast/,
    cutting: /\b(chop|cut|slice|dice|mince|grate|peel|shred)/,
    seasoning: /\bsalt|\bseason|\bspice|\btaste/,
  },
};

/** Picks one line by position, so the same step always says the same thing (no randomness in render). */
function pick(lines: string[], seed: number): string {
  return lines[Math.abs(seed) % lines.length];
}

/** The line is in the app's language; what it is about is read from the step, in the recipe's language. */
export function companionLine({ step, index, total, doneCount, name, lang = getLang() }: Context): string {
  const t = strings().cook.companion;
  const you = name ? `, ${name}` : '';
  const text = lower(step.text, lang);
  const hints = HINTS[lang];

  if (index === 1) return pick(t.first(you), total);
  if (index === total) return pick(t.last(you), total);
  if (step.duration_minutes && step.duration_minutes >= 5) return pick(t.timed, index);
  if (step.heat === 'high' || hints.highHeat.test(text)) return t.highHeat;
  if (step.heat === 'low' || hints.lowHeat.test(text)) return t.lowHeat;
  if (hints.oven.test(text)) return t.oven;
  if (hints.cutting.test(text)) return pick(t.cutting, index);
  if (hints.seasoning.test(text)) return t.seasoning;
  if (doneCount * 2 >= total && doneCount * 2 - 2 < total) return t.halfway(you);
  return pick(t.any, index);
}
