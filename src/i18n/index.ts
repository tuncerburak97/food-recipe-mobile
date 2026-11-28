import { getLocales } from 'expo-localization';
import * as SecureStore from 'expo-secure-store';
import { useSyncExternalStore } from 'react';
import { AppState, Platform } from 'react-native';

import en from './locales/en';
import tr from './locales/tr';

/**
 * The app's languages. Every text the app shows lives in `locales/<lang>/<area>.ts`; Turkish is the
 * source and English has to match its shape (see `Strings`), so a missing text does not compile.
 *
 * In a component or hook: `const s = useStrings()` and then `s.settings.title` or, for a text with a
 * number or a name in it, `s.settings.recipeCount(3)`. Outside React (lib helpers, alerts built in a
 * callback, stores): `strings()`. Never keep a text in a module-level constant: it would stay in the
 * language the app started in.
 */
export type Lang = 'tr' | 'en';
/** What the user picked in Profil → Dil; "system" follows the phone. */
export type LanguageChoice = Lang | 'system';
export type Strings = typeof tr;

const DICTIONARIES: Record<Lang, Strings> = { tr, en };
const STORAGE_KEY = 'language.v1';

function readChoice(): LanguageChoice {
  try {
    const v = Platform.OS === 'web' ? globalThis.localStorage?.getItem(STORAGE_KEY) : SecureStore.getItem(STORAGE_KEY);
    return v === 'tr' || v === 'en' ? v : 'system';
  } catch {
    return 'system';
  }
}

function writeChoice(choice: LanguageChoice) {
  try {
    if (Platform.OS === 'web') {
      if (choice === 'system') globalThis.localStorage?.removeItem(STORAGE_KEY);
      else globalThis.localStorage?.setItem(STORAGE_KEY, choice);
    } else if (choice === 'system') {
      SecureStore.deleteItemAsync(STORAGE_KEY).catch(() => {});
    } else {
      SecureStore.setItem(STORAGE_KEY, choice);
    }
  } catch {
    // The choice still holds until the app is closed.
  }
}

/** The phone's language: Turkish for a Turkish phone, English for every other one. */
export function deviceLang(): Lang {
  try {
    return getLocales()[0]?.languageCode === 'tr' ? 'tr' : 'en';
  } catch {
    return 'tr';
  }
}

/** The phone's own locale tag when it is in the app's language ("en-GB"), else the usual one. */
function resolveLocale(lang: Lang): string {
  try {
    const first = getLocales()[0];
    if (first?.languageCode === lang && first.languageTag) return first.languageTag;
  } catch {
    // fall through
  }
  return lang === 'tr' ? 'tr-TR' : 'en-US';
}

let choice: LanguageChoice = readChoice();
let lang: Lang = choice === 'system' ? deviceLang() : choice;
let localeTag = resolveLocale(lang);
const listeners = new Set<() => void>();

function apply(next: Lang) {
  if (next === lang) return;
  lang = next;
  localeTag = resolveLocale(next);
  listeners.forEach((l) => l());
}

// The phone's language can change while the app waits in the background.
AppState.addEventListener('change', (state) => {
  if (state === 'active' && choice === 'system') apply(deviceLang());
});

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

/** The language the app is in right now. */
export function getLang(): Lang {
  return lang;
}

/** A locale tag for dates and numbers in the app's language ("tr-TR", "en-US", "en-GB"). */
export function locale(): string {
  return localeTag;
}

/** Every text in the app's language. For components use `useStrings()`. */
export function strings(): Strings {
  return DICTIONARIES[lang];
}

/** Every text in one given language, e.g. the language a recipe is written in. */
export function stringsFor(l: Lang): Strings {
  return DICTIONARIES[l];
}

export function getLanguageChoice(): LanguageChoice {
  return choice;
}

/** Sets the language ("system" hands it back to the phone) and remembers it on this phone. */
export function setLanguageChoice(next: LanguageChoice) {
  if (next === choice) return;
  choice = next;
  writeChoice(next);
  const resolved = next === 'system' ? deviceLang() : next;
  if (resolved === lang) listeners.forEach((l) => l());
  else apply(resolved);
}

const getChoice = () => choice;

export function useLang(): Lang {
  return useSyncExternalStore(subscribe, getLang, getLang);
}

export function useLanguageChoice(): LanguageChoice {
  return useSyncExternalStore(subscribe, getChoice, getChoice);
}

/** Every text in the app's language; the component draws again when the language changes. */
export function useStrings(): Strings {
  return DICTIONARIES[useLang()];
}

/**
 * The language a recipe is written in. Recipes from before the app spoke English are Turkish
 * whatever their source was; newer ones say so themselves (`text_language`).
 */
export function recipeLang(recipe: { text_language?: string | null } | null | undefined): Lang {
  return (recipe?.text_language ?? '').toLowerCase().startsWith('en') ? 'en' : 'tr';
}

/** Lowercase by the rules of a language (Turkish has its own "I" and "i"). */
export function lower(s: string, l: Lang = lang): string {
  return l === 'tr' ? s.replace(/İ/g, 'i').replace(/I/g, 'ı').toLowerCase() : s.toLowerCase();
}

/** Uppercase by the rules of a language, without leaning on the JS engine's locale data. */
export function upper(s: string, l: Lang = lang): string {
  return l === 'tr' ? s.replace(/i/g, 'İ').replace(/ı/g, 'I').toUpperCase() : s.toUpperCase();
}
