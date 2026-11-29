import { useQuery, useQueryClient, type QueryClient } from '@tanstack/react-query';
import { router } from 'expo-router';
import { useEffect } from 'react';

import { getLang, stringsFor, useLang, type Lang } from '@/i18n';
import { ApiError, APP_VERSION, onLimitReached, request } from '@/lib/api';
import { useSession } from '@/store/session';

// Premium, limits and every paywall text live on the server (recipe-backend internal/billing).
// The app only draws what GET /api/v1/app/config and GET /api/v1/me/access say, so plans, limits
// and wording change without an app release.

/** What can be limited, per day and in total. Also the paywall placement of that limit. */
export type LimitKey = 'recipe_view' | 'import' | 'ai_recipe' | 'ai_chat' | 'voice_recipe' | 'adapt';
/** The allowance a limit counts in: a day's (starts again at midnight) or the total one (never does). */
export type LimitPeriod = 'day' | 'total';
/**
 * Why the paywall opened: a limit ("<key>_total" when the total ran out), or a place in the app.
 * "moment" and "offer" are the offer sheet's (see openOffer).
 */
export type Placement = LimitKey | `${LimitKey}_total` | 'settings' | 'home' | 'onboarding' | 'moment' | 'offer';

/** The paywall's header for one reason it opened; icon and eyebrow say what the user was doing. */
export interface PlacementText {
  icon?: string;
  eyebrow?: string;
  title: string;
  subtitle: string;
}

export interface Plan {
  id: string;
  product_id: string;
  /** RevenueCat's package type in the offering: "ANNUAL", "MONTHLY". */
  package_type: string;
  title: string;
  /** What the price is for: "ay" / "yıl". */
  period: string;
  badge: string;
  /** Under the price; "{per_month}" becomes the monthly price of a yearly plan. */
  note: string;
  highlight: boolean;
}

export interface PaywallTexts {
  title: string;
  subtitle: string;
  benefits: { icon: string; title: string; text: string }[];
  cta: string;
  /** Used when the chosen plan starts with a free trial; "{days}". */
  cta_trial: string;
  /** The reassurance under the buy button. */
  trust: string;
  /** On the plan that costs less per month; "{percent}" comes from the store's prices. */
  savings_badge: string;
  /** The trial as a timeline; "{days}", "{price}", "{period}". */
  trial_steps: { title: string; text: string }[];
  /** The same in one sentence; "{days}", "{price}", "{period}". */
  trial_note: string;
  /** The way out of a paywall that cannot be closed, and of one that can. */
  free_cta: string;
  later_cta: string;
  /** Placements whose paywall has no close button: the only way out is `free_cta`. */
  hard: string[];
  /** The offer sheet's way to the whole paywall. */
  plans_cta: string;
  footnote: string;
  placements: Partial<Record<string, PlacementText>>;
}

/** The sheet that asks for notifications before the system does, and the switch in the settings. */
export interface NotificationTexts {
  title: string;
  text: string;
  points: string[];
  cta: string;
  later: string;
  offers_label: string;
  offers_hint: string;
}

/** One page of the welcome: an illustration, a short text and, when given, numbered steps. */
export interface WelcomePage {
  /** The app's own illustration: "video", "chef", "pantry", "cook" or "book"; anything else shows none. */
  art: string;
  kicker: string;
  title: string;
  text: string;
  steps?: string[];
}

/**
 * The short welcome shown once, after the paywall that ends onboarding is left (by paying or by
 * going on for free), and under Profil → "Uygulamayı tanı": what to do first, in a few pages.
 */
export interface WelcomeTexts {
  enabled: boolean;
  pages: WelcomePage[];
  /** The button on the last page, on the others, and the way out at the top. */
  cta: string;
  next: string;
  skip: string;
}

/** The "try it with a sample video" step of onboarding. */
export interface DemoTexts {
  enabled: boolean;
  title: string;
  subtitle: string;
  cta: string;
  skip: string;
  /** Under the finished recipe: on to the rest of onboarding. */
  done_cta: string;
  /** Video links or shortcodes whose recipes the server already has; empty lets the app pick. */
  samples: string[];
}

/**
 * How an app that is behind is told to update. `latest` is the newest version in the store: an
 * older app offers the update in a sheet that can be closed, again every `remind_days`. `required`
 * is the oldest version that may still be used: an older app shows the update screen and nothing
 * else. Either is empty for "never".
 */
export interface UpdateConfig {
  latest: string;
  required: string;
  remind_days: number;
  title: string;
  text: string;
  cta: string;
  later: string;
  required_title: string;
  required_text: string;
  ios_url: string;
  android_url: string;
}

export interface BillingConfig {
  /** Off: everything is free and no paywall is shown. */
  enabled: boolean;
  entitlement: string;
  /** RevenueCat offering to sell; empty uses RevenueCat's current one. */
  offering: string;
  plans: Plan[];
  paywall: PaywallTexts;
  nudges: {
    usage_meter_below: number;
    sign_in_after_saves: number;
    paywall_after_onboarding: boolean;
    home_banner_after_days: number;
    home_banner_title: string;
    home_banner_text: string;
    /** Offer turning notifications on once the book holds this many recipes; 0 never. */
    ask_notifications_after_recipes: number;
  };
  notifications: NotificationTexts;
  update: UpdateConfig;
  onboarding: { demo: DemoTexts; welcome: WelcomeTexts };
  account: { title: string; subtitle: string; reasons: string[]; sharing_needs_sign_in: boolean };
  legal: { terms_url: string; privacy_url: string };
}

export interface AppConfig {
  billing: BillingConfig;
  /** RevenueCat's public SDK keys; empty means purchases are not set up yet. */
  purchases: { ios_api_key: string; android_api_key: string };
  auth: { apple: boolean; google: { web_client_id: string; ios_client_id: string } | null };
  share: { base_url: string };
}

export interface Usage {
  /** Per day; -1 is unlimited. */
  limit: number;
  /** Today. */
  used: number;
  /** What can still be used right now (the smaller of today's rest and the total's); -1 is unlimited. */
  remaining: number;
  /** Over the life of the account; -1 is unlimited. Absent on a server from before totals. */
  total_limit?: number;
  total_used?: number;
  /** The allowance that ends first: what the app talks about. */
  period?: LimitPeriod;
}

export interface Subscription {
  plan: string;
  /** app_store | play_store | admin ... */
  store: string;
  status: 'active' | 'grace' | 'expired' | 'revoked';
  /** normal | trial | intro */
  period_type: string;
  will_renew: boolean;
  expires_at: string | null;
  product_id: string;
}

export interface Access {
  tier: 'guest' | 'free' | 'premium';
  premium: boolean;
  /** False when limits do not apply (Premium switched off on the server): no meters, no paywall. */
  enforced: boolean;
  /** The user's id at RevenueCat. */
  billing_id: string;
  subscription: Subscription | null;
  usage: Partial<Record<LimitKey, Usage>>;
  resets_at: string;
  /** Guests: the daily limits after signing in. */
  sign_in_limits?: Partial<Record<LimitKey, number>>;
  /**
   * Set when the server finds it is time to offer Premium to this user (somebody who became a
   * regular): the offer sheet's placement and its header, with the user's own numbers in it.
   */
  moment?: PlacementText & { placement: string };
  synced?: boolean;
}

/** Sent with a LIMIT_REACHED error (ApiError.details). */
export interface LimitDetails {
  feature: LimitKey;
  /** The allowance that ran out; `limit` and `used` are of it. Absent means a day's. */
  period?: LimitPeriod;
  limit: number;
  used: number;
  tier: Access['tier'];
  /** When a day's allowance starts again; absent for a total. */
  resets_at?: string;
  /** Guests: the limit after signing in, when that is more. */
  sign_in_limit?: number;
}

export function limitDetails(err: unknown): LimitDetails | null {
  if (!(err instanceof ApiError) || err.code !== 'LIMIT_REACHED' || !err.details || typeof err.details !== 'object') return null;
  const d = err.details as Partial<LimitDetails>;
  return typeof d.feature === 'string' ? (d as LimitDetails) : null;
}

/** The app's own config in one language, with every text from the dictionary. */
function buildDefaultConfig(lang: Lang): AppConfig {
  const s = stringsFor(lang);
  const d = s.paywall.defaults;
  const n = s.account.notifications.defaults;
  const { actions } = s.common;
  return {
    billing: {
      enabled: false,
      entitlement: 'premium',
      offering: '',
      plans: [],
      paywall: {
        title: d.title,
        subtitle: '',
        benefits: [],
        cta: d.cta,
        cta_trial: d.ctaTrial,
        trust: '',
        savings_badge: '',
        trial_steps: [],
        trial_note: '',
        free_cta: d.freeCta,
        later_cta: d.laterCta,
        hard: [],
        plans_cta: d.plansCta,
        footnote: '',
        placements: {},
      },
      nudges: {
        usage_meter_below: 0,
        sign_in_after_saves: 0,
        paywall_after_onboarding: false,
        home_banner_after_days: 0,
        home_banner_title: '',
        home_banner_text: '',
        ask_notifications_after_recipes: 0,
      },
      notifications: {
        title: n.title,
        text: n.text,
        points: [],
        cta: n.cta,
        later: actions.notNow,
        offers_label: n.offersLabel,
        offers_hint: n.offersHint,
      },
      update: {
        latest: '',
        required: '',
        remind_days: 3,
        title: s.common.update.title,
        text: s.common.update.text,
        cta: s.common.update.cta,
        later: s.common.update.later,
        required_title: s.common.update.requiredTitle,
        required_text: s.common.update.requiredText,
        ios_url: '',
        android_url: '',
      },
      onboarding: {
        demo: {
          enabled: true,
          title: d.demo.title,
          subtitle: d.demo.subtitle,
          cta: d.demo.cta,
          skip: d.demo.skip,
          done_cta: d.demo.doneCta,
          samples: [],
        },
        welcome: {
          enabled: true,
          pages: [
            { art: 'video', kicker: d.welcome.video.kicker, title: d.welcome.video.title, text: '', steps: d.welcome.video.steps },
            { art: 'chef', ...d.welcome.chef },
            { art: 'pantry', ...d.welcome.pantry },
          ],
          cta: d.welcome.cta,
          next: actions.next,
          skip: actions.skip,
        },
      },
      account: {
        title: s.account.signIn.defaults.title,
        subtitle: s.account.signIn.defaults.subtitle,
        reasons: [],
        sharing_needs_sign_in: false,
      },
      legal: { terms_url: '', privacy_url: '' },
    },
    purchases: { ios_api_key: '', android_api_key: '' },
    auth: { apple: false, google: null },
    share: { base_url: '' },
  };
}

// One object per language, so a screen that has no answer from the server yet gets the same
// object on every render.
const defaultConfigs: Partial<Record<Lang, AppConfig>> = {};

/**
 * What the app assumes before the server answered, or when it is a server from before Premium:
 * nothing is limited and nothing is sold. Its texts are the app's own, in the app's language
 * (or in `lang`); never keep the result in a module-level constant.
 */
export function defaultConfig(lang: Lang = getLang()): AppConfig {
  let config = defaultConfigs[lang];
  if (!config) {
    config = buildDefaultConfig(lang);
    defaultConfigs[lang] = config;
  }
  return config;
}

/**
 * The query keys of what the server words in the language the app asks in (`Accept-Language`):
 * each language has its own answer, so an answer in Turkish is not kept after a switch to English.
 * Invalidate with the short key (`['access']`, which reaches every language); read with these and
 * write with `setAccess`.
 */
export const configKey = (lang: Lang = getLang()) => ['app-config', lang] as const;
export const accessKey = (lang: Lang = getLang()) => ['access', lang] as const;

/** Puts a newer answer (after a purchase or a restore) in place of the cached one. */
export function setAccess(client: QueryClient, access: Access) {
  const key = accessKey();
  client.setQueryData(key, access);
  // A copy in the other language is out of date now: it is asked for again when it is needed.
  client.removeQueries({ queryKey: ['access'], predicate: (q) => q.queryKey[1] !== key[1] });
}

export const accessApi = {
  /** `lang`: the language the app asks in, which is also the language of what the answer leaves out. */
  async config(lang: Lang = getLang()): Promise<AppConfig> {
    const fallback = defaultConfig(lang);
    const c = await request<AppConfig>('/api/v1/app/config', { method: 'GET' }, 15_000);
    // Lists and maps the server may leave out are filled, so screens never check for them.
    const b = c.billing ?? fallback.billing;
    return {
      ...fallback,
      ...c,
      billing: {
        ...fallback.billing,
        ...b,
        plans: b.plans ?? [],
        paywall: {
          ...fallback.billing.paywall,
          ...b.paywall,
          benefits: b.paywall?.benefits ?? [],
          trial_steps: b.paywall?.trial_steps ?? [],
          hard: b.paywall?.hard ?? [],
          placements: b.paywall?.placements ?? {},
        },
        nudges: { ...fallback.billing.nudges, ...b.nudges },
        notifications: { ...fallback.billing.notifications, ...b.notifications, points: b.notifications?.points ?? [] },
        update: { ...fallback.billing.update, ...b.update },
        onboarding: {
          demo: { ...fallback.billing.onboarding.demo, ...b.onboarding?.demo, samples: b.onboarding?.demo?.samples ?? [] },
          // A server from before the welcome, or one that sent no pages: the app's own.
          welcome: {
            ...fallback.billing.onboarding.welcome,
            ...b.onboarding?.welcome,
            pages: b.onboarding?.welcome?.pages?.length ? b.onboarding.welcome.pages : fallback.billing.onboarding.welcome.pages,
          },
        },
        account: { ...fallback.billing.account, ...b.account, reasons: b.account?.reasons ?? [] },
        legal: { ...fallback.billing.legal, ...b.legal },
      },
    };
  },
  access() {
    return request<Access>('/api/v1/me/access', { method: 'GET' }, 15_000);
  },
  /** Asks the server to read the user's purchases from RevenueCat now (after a purchase or restore). */
  sync() {
    return request<Access>('/api/v1/me/subscription/sync', { method: 'POST' }, 20_000);
  },
};

/** "{days} gün ücretsiz" with { days: 7 }: the server's texts with the store's numbers in them. */
export const fillText = (text: string, values: Record<string, string | number>) =>
  text.replace(/\{(\w+)\}/g, (m, k: string) => (k in values ? String(values[k]) : m));

/** After a purchase the server may need a moment to hear from the store: ask a few times. */
export async function syncUntilPremium(): Promise<Access | null> {
  let last: Access | null = null;
  for (const wait of [0, 1200, 2500, 4000]) {
    if (wait) await new Promise((r) => setTimeout(r, wait));
    try {
      last = await accessApi.sync();
      if (last.premium) return last;
    } catch {
      // Try again; the purchase itself is safe at the store.
    }
  }
  return last;
}

// What a query shows while the answer in another language loads: the last answer.
const lastConfig = (previous: AppConfig | undefined) => previous;

const wordless = new WeakMap<Access, Access>();
/** An answer without the words the server wrote in it; the same object each time it is asked for. */
function withoutWords(access: Access): Access {
  let copy = wordless.get(access);
  if (!copy) {
    copy = { ...access, moment: undefined };
    wordless.set(access, copy);
  }
  return copy;
}

/** The server's settings for Premium and accounts. Falls back to "nothing sold" until it is known. */
export function useAppConfig(): AppConfig {
  const lang = useLang();
  const query = useQuery({
    queryKey: configKey(lang),
    queryFn: () => accessApi.config(lang),
    staleTime: 5 * 60_000,
    // After a change of language the last answer stays up while the new one loads, so what is
    // sold does not blink off; if the new one fails, the app's own texts in the new language do.
    placeholderData: lastConfig,
    // A server from before Premium answers 404: keep the fallback and do not ask again and again.
    retry: (count, err) => !(err instanceof ApiError && err.status >= 400 && err.status < 500) && count < 2,
  });
  return query.data ?? defaultConfig(lang);
}

/** The user's tier, subscription and what is left of today's allowances. */
export function useAccess() {
  const { status } = useSession();
  // The answer can carry the server's words for this user (`moment`), so each language has its own.
  const lang = useLang();
  const client = useQueryClient();
  return useQuery({
    queryKey: accessKey(lang),
    queryFn: accessApi.access,
    enabled: status === 'ready',
    staleTime: 15_000,
    // The tier and the allowances do not depend on the language: while the answer in a new language
    // loads, the last one stays up, without its words. Only an answer that is still cached counts:
    // a sign-out empties the cache, and nothing of the account before may come back.
    placeholderData: (previous, query) => {
      const cached: unknown = query && client.getQueryCache().get(query.queryHash);
      return previous && query && cached === query ? withoutWords(previous) : undefined;
    },
    retry: (count, err) => !(err instanceof ApiError && err.status >= 400 && err.status < 500) && count < 2,
  });
}

/** Everything a screen needs to decide what to show about Premium. */
export function usePremium() {
  const config = useAppConfig();
  const access = useAccess().data;
  const on = config.billing.enabled && !!access?.enforced;
  return {
    config,
    access,
    /** Limits and the paywall are on for this user. */
    on,
    premium: !!access?.premium,
    /** What is left right now of a limited thing; null when it is unlimited or not known yet. */
    remaining(key: LimitKey): number | null {
      if (!on) return null;
      const u = access?.usage[key];
      return u && isLimited(u) ? u.remaining : null;
    },
  };
}

/** Whether a limit stops anyone: per day, in total, or both. */
export function isLimited(u: Usage): boolean {
  return u.limit >= 0 || (u.total_limit ?? -1) >= 0;
}

/** The paywall placement of a used-up limit: its own, or "<key>_total" when the total ran out. */
export function limitPlacement(key: LimitKey, period?: LimitPeriod): Placement {
  return period === 'total' ? `${key}_total` : key;
}

/**
 * The paywall's header for a placement. A total without wording of its own uses its key's, and a
 * placement the server does not know uses the paywall's general title.
 */
export function placementText(texts: PaywallTexts, placement: string): PlacementText {
  return texts.placements[placement] ?? texts.placements[placement.replace(/_total$/, '')] ?? { title: texts.title, subtitle: texts.subtitle };
}

/** Re-reads the allowances after something that uses one (opening a recipe, an import...). */
export function useRefreshAccess() {
  const client = useQueryClient();
  return () => client.invalidateQueries({ queryKey: ['access'] });
}

// What follows onboarding (its paywall, then the welcome) opens by itself. Home also opens the
// welcome for somebody who has not seen it yet; this keeps it from doing so on top of that.
let welcomeQueued = false;
export function queueWelcome() {
  welcomeQueued = true;
}
export function welcomeIsQueued() {
  return welcomeQueued;
}

let lastPaywallAt = 0;
let lastSheetAt = 0;

/** Milliseconds since the paywall, the offer or the sign-in sheet last opened: prompts keep apart. */
export function sinceLastSheet(): number {
  return Date.now() - lastSheetAt;
}

/**
 * Opens the paywall. placement decides its header: the limit that was reached (pass its details,
 * so a used-up total is told from a used-up day), or where in the app it was opened from. Several
 * requests failing at once open it once.
 */
export function openPaywall(placement: Placement, details?: LimitDetails | null) {
  const now = Date.now();
  if (now - lastPaywallAt < 1200) return;
  lastPaywallAt = lastSheetAt = now;
  router.push({
    pathname: '/paywall',
    params: {
      placement: details ? limitPlacement(details.feature, details.period) : placement,
      ...(details?.sign_in_limit != null ? { signInLimit: String(details.sign_in_limit), limit: String(details.limit) } : {}),
    },
  });
}

/**
 * Opens the offer sheet: the small one that buys the highlighted plan with one tap. "moment" is
 * for somebody who became a regular (the server says when, with the header to show: pass it),
 * "offer" for somebody a reminder brought back.
 */
export function openOffer(placement: 'moment' | 'offer', head?: PlacementText) {
  const now = Date.now();
  if (now - lastPaywallAt < 1200) return;
  lastPaywallAt = lastSheetAt = now;
  router.push({
    pathname: '/offer',
    params: { placement, ...(head ? { title: head.title, subtitle: head.subtitle, eyebrow: head.eyebrow ?? '', icon: head.icon ?? '' } : {}) },
  });
}

/** Whether version a ("1.3.0") is older than b; a version that cannot be read is never older. */
export function versionBefore(a: string, b: string): boolean {
  const parse = (v: string) => {
    const parts = v.trim().split(/[-+ ]/)[0].split('.').map(Number);
    return parts.length >= 1 && parts.length <= 3 && parts.every((n) => Number.isInteger(n) && n >= 0) ? [parts[0], parts[1] ?? 0, parts[2] ?? 0] : null;
  };
  const x = parse(a);
  const y = parse(b);
  if (!x || !y) return false;
  for (let i = 0; i < 3; i++) if (x[i] !== y[i]) return x[i] < y[i];
  return false;
}

/**
 * What the server's update settings mean for this build: 'required' (too old to go on), 'offered'
 * (a newer version is in the store) or null. Nothing without a store link to send people to.
 */
export function updateState(update: UpdateConfig, platform: string): { kind: 'required' | 'offered'; url: string } | null {
  const url = platform === 'android' ? update.android_url : platform === 'ios' ? update.ios_url : '';
  if (!url || !APP_VERSION) return null;
  if (update.required && versionBefore(APP_VERSION, update.required)) return { kind: 'required', url };
  if (update.latest && versionBefore(APP_VERSION, update.latest)) return { kind: 'offered', url };
  return null;
}

/** What the user decided about reminders and offers as notifications. */
export interface NotificationPrefs {
  /** null: not asked yet. */
  offers: boolean | null;
  /** A device of the user can be reached. */
  push: boolean;
}

export const notificationsApi = {
  get() {
    return request<NotificationPrefs>('/api/v1/me/notifications', { method: 'GET' }, 15_000);
  },
  set(offers: boolean) {
    return request<NotificationPrefs>('/api/v1/me/notifications', { method: 'PUT', body: JSON.stringify({ offers }) }, 15_000);
  },
};

/** The user's choice about reminders and offers; unknown (undefined data) on a server from before it. */
export function useNotificationPrefs() {
  const { status } = useSession();
  return useQuery({
    queryKey: ['notification-prefs'],
    queryFn: notificationsApi.get,
    enabled: status === 'ready',
    staleTime: 60_000,
    retry: (count, err) => !(err instanceof ApiError && err.status >= 400 && err.status < 500) && count < 2,
  });
}

/** Opens the sign-in sheet; reason picks its headline ("share", "limit", "save"). */
export function openSignIn(reason?: 'share' | 'limit' | 'save' | 'purchase') {
  lastSheetAt = Date.now();
  router.push({ pathname: '/sign-in', params: reason ? { reason } : {} });
}

/**
 * For screens that take effort before they ask the server (recording a recipe, the chef's
 * questions): when today's allowance for `key` is already used up, the paywall opens as the screen
 * does, instead of after the work. Returns whether the allowance is used up.
 */
export function useLimitGate(key: LimitKey): boolean {
  const { on, premium, access } = usePremium();
  const usage = access?.usage[key];
  const out = on && !premium && usage != null && isLimited(usage) && usage.remaining <= 0;
  const period: LimitPeriod = usage?.period ?? 'day';
  const limit = (period === 'total' ? usage?.total_limit : usage?.limit) ?? 0;
  const used = (period === 'total' ? usage?.total_used : usage?.used) ?? 0;
  const tier = access?.tier ?? 'guest';
  const resetsAt = period === 'day' ? access?.resets_at : undefined;
  // Signing in is only worth offering for a day's allowance: that is what `sign_in_limits` holds.
  const signInLimit = period === 'day' ? access?.sign_in_limits?.[key] : undefined;
  useEffect(() => {
    if (out) openPaywall(key, { feature: key, period, limit, used, tier, resets_at: resetsAt, sign_in_limit: signInLimit });
  }, [out, key, period, limit, used, tier, resetsAt, signInLimit]);
  return out;
}

// An action that hit a limit (an import, a question, a new AI recipe) opens the paywall for it at once.
onLimitReached((err) => {
  const details = limitDetails(err);
  openPaywall(details?.feature ?? 'settings', details);
});
