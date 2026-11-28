// What the voice says for each cook mode page. Pure TypeScript.
//
// The voice's own words ("Adım 2.", "5 dakika sürer.") are in the app's language; the step is read as
// the recipe wrote it, in the recipe's language. When the two differ the page is several utterances,
// each for the voice of its language.

import { getLang, recipeLang, strings, type Lang } from '@/i18n';
import { ingredientCount, isEstimated } from '@/lib/format';
import type { Recipe } from '@/lib/types';

import { fold, joinUtterances, spokenDuration, type Utterance } from './text';

/** Words in a step that already say its time or its temperature, per language a recipe can be written in. */
const SAYS: Record<Lang, { time: RegExp; temperature: RegExp }> = {
  tr: { time: /(dakika|\bdk\b|saat|saniye)/, temperature: /(derece|°)/ },
  en: { time: /(minute|\bmins?\b|hour|\bhrs?\b|second|\bsecs?\b)/, temperature: /(degree|°)/ },
};

export interface PageOptions {
  /** Adds how to start the step's timer (said once per session, on the first timed step). */
  teachTimer?: boolean;
  /** false (read aloud only) leaves out what to say. */
  listening?: boolean;
}

/**
 * The page read aloud, as utterances: page 0 = ingredients, 1..n = steps, n + 1 = finished.
 * Neighbours in the same language are one utterance, so a recipe in the app's language is read in
 * one go.
 */
export function pageSpeech(recipe: Recipe, page: number, opts: PageOptions = {}): Utterance[] {
  const app = getLang();
  const t = strings().voice.page;
  const total = recipe.steps.length;
  if (page <= 0) return [{ text: t.prepare(ingredientCount(recipe), opts.listening !== false), lang: app }];
  if (page > total) return [{ text: t.finished, lang: app }];

  const written = recipeLang(recipe);
  const step = recipe.steps[page - 1];
  const parts: Utterance[] = [
    { text: page === total && total > 1 ? t.lastStep : t.step(page), lang: app },
    { text: step.text.trim(), lang: written },
  ];
  const minutes = step.duration_minutes ?? 0;
  const text = fold(step.text);
  if (minutes > 0 && !SAYS[written].time.test(text)) {
    parts.push({ text: t.takes(spokenDuration(minutes, app), isEstimated(recipe, 'step_durations')), lang: app });
  }
  if (step.temperature_c != null && !SAYS[written].temperature.test(text)) parts.push({ text: t.degrees(step.temperature_c), lang: app });
  if (minutes > 0 && opts.teachTimer) parts.push({ text: t.teachTimer, lang: app });
  return joinUtterances(parts.map((p) => ({ lang: p.lang, text: /[.!?…:]$/.test(p.text) ? p.text : `${p.text}.` })));
}

/** The page read aloud as one text (see `pageSpeech`). */
export function pageLine(recipe: Recipe, page: number, opts: PageOptions = {}): string {
  return pageSpeech(recipe, page, opts)
    .map((u) => u.text)
    .join(' ');
}
