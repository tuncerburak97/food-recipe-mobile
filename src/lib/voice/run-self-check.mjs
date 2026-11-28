// Runs the voice self-check with plain Node (22.18+ strips TypeScript types by itself), without the app.
// Usage: node src/lib/voice/run-self-check.mjs
import { existsSync } from 'node:fs';
import { registerHooks } from 'node:module';
import { fileURLToPath } from 'node:url';

const src = new URL('../../', import.meta.url);
// Node notes that it type-strips and reparses the .ts files as modules; that is expected here.
process.removeAllListeners('warning');

// The voice logic reads its texts from the app's dictionaries (`@/i18n`), whose module also asks the
// phone for its language and for the saved choice. Outside the app those few packages are replaced
// by the least that makes it load: a Turkish phone with nothing saved. The self-check then switches
// the language itself (`setLanguageChoice`).
const STUBS = {
  'expo-localization': "export const getLocales = () => [{ languageCode: 'tr', languageTag: 'tr-TR' }];",
  'expo-secure-store': 'export const getItem = () => null; export const setItem = () => {}; export const deleteItemAsync = async () => {};',
  react: 'export const useSyncExternalStore = (subscribe, get) => get();',
  'react-native': "export const Platform = { OS: 'node' }; export const AppState = { addEventListener: () => ({ remove() {} }) };",
};

/** `base` + ".ts", or its "index.ts" when it is a folder (`@/i18n`, `./locales/tr`). */
function file(base) {
  const direct = new URL(`${base.href}.ts`);
  return existsSync(fileURLToPath(direct)) ? direct.href : new URL(`${base.href}/index.ts`).href;
}

// Resolve the app's "@/…" alias and extensionless relative imports to .ts files.
registerHooks({
  resolve(specifier, context, next) {
    if (specifier in STUBS) return { url: `data:text/javascript,${encodeURIComponent(STUBS[specifier])}`, shortCircuit: true };
    if (specifier.startsWith('@/')) return next(file(new URL(specifier.slice(2), src)), context);
    if (specifier.startsWith('.') && !/\.[cm]?[jt]s$/.test(specifier)) return next(file(new URL(specifier, context.parentURL)), context);
    return next(specifier, context);
  },
});

const { runSelfCheck } = await import('./self-check.ts');
const fails = runSelfCheck();
if (fails.length) {
  console.error(`Voice self-check: ${fails.length} failed\n  ${fails.join('\n  ')}`);
  process.exit(1);
}
console.log('Voice self-check: all passed (Turkish and English)');
