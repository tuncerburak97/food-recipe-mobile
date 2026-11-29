import { router, useFocusEffect } from 'expo-router';
import { useCallback } from 'react';
import { Platform } from 'react-native';

import { openOffer, sinceLastSheet, updateState, useNotificationPrefs, usePremium, welcomeIsQueued } from '@/lib/access';
import { notifications } from '@/lib/alarm';
import { useMe } from '@/lib/queries';
import { nameAskStorage, notificationsAskStorage, tourStorage, updateOfferStorage } from '@/lib/token-storage';
import { wasSharedThisSession } from '@/store/pending-share';

/** Home has to be in front this long before anything opens over it. */
const SETTLE = 1500;
/** Nothing opens this soon after the paywall, the offer or the sign-in sheet. */
const QUIET = 60_000;
/** "Turn notifications on" is offered this often at most, this far apart. */
const ASK_TIMES = 2;
const ASK_AGAIN_AFTER = 14 * 24 * 3600_000;
/** "What should we call you?" is asked this often at most, this far apart. */
const NAME_TIMES = 2;
const NAME_AGAIN_AFTER = 7 * 24 * 3600_000;

// The offer opens once per run of the app, whatever the server says in the meantime.
let offered = false;
// So does "a new version is ready", and "what should we call you?".
let updateOffered = false;
let nameAsked = false;

/**
 * What Home opens by itself, one thing per visit and never over the welcome or a shared link:
 *
 * - "a new version is ready", when the store has a newer one than this build (the server says
 *   which), again every few days until the app is updated;
 * - "what should we call you?", for somebody without a name (skipped in onboarding, or signed in
 *   with an account that brought none), twice at most, a week apart;
 * - the offer, when the server says it is time (`access.moment`: somebody who became a regular);
 * - "turn notifications on", once the book holds a few recipes and the user has not decided yet.
 *
 * When and with which words is the server's (billing config), so both change without a release.
 */
export function useHomeNudges() {
  const { on, premium, access, config } = usePremium();
  const me = useMe().data;
  const prefs = useNotificationPrefs().data;
  const moment = on && !premium ? access?.moment : undefined;
  const askAfter = config.billing.nudges.ask_notifications_after_recipes;
  const ask = Platform.OS !== 'web' && notifications() != null && askAfter > 0 && (me?.recipeCount ?? 0) >= askAfter && prefs != null && prefs.offers == null;
  const update = config.billing.update;
  const latest = updateState(update, Platform.OS)?.kind === 'offered' ? update.latest : '';
  const needsName = !!me && me.onboarded && !me.name.trim();

  useFocusEffect(
    useCallback(() => {
      if (!moment && !ask && !latest && !needsName) return;
      let cancelled = false;
      const timer = setTimeout(async () => {
        if (cancelled || welcomeIsQueued() || wasSharedThisSession() || sinceLastSheet() < QUIET) return;
        // The welcome comes first for somebody who has not seen it.
        if ((await tourStorage.get().catch(() => null)) !== '1' || cancelled) return;
        if (latest && !updateOffered) {
          // Once per version, then again every `remind_days` for as long as the app stays behind.
          const [version, at] = ((await updateOfferStorage.get().catch(() => null)) ?? ':0').split(':');
          if (cancelled) return;
          if (version !== latest || Date.now() - Number(at) >= update.remind_days * 24 * 3600_000) {
            updateOffered = true;
            updateOfferStorage.set(`${latest}:${Date.now()}`).catch(() => {});
            router.push('/update');
            return;
          }
        }
        if (needsName && !nameAsked) {
          const [times, at] = ((await nameAskStorage.get().catch(() => null)) ?? '0:0').split(':').map(Number);
          if (cancelled) return;
          if (times < NAME_TIMES && Date.now() - at >= NAME_AGAIN_AFTER) {
            nameAsked = true;
            nameAskStorage.set(`${times + 1}:${Date.now()}`).catch(() => {});
            router.push('/name');
            return;
          }
        }
        if (moment && !offered) {
          offered = true;
          openOffer('moment', moment);
          return;
        }
        if (!ask) return;
        const [times, at] = ((await notificationsAskStorage.get().catch(() => null)) ?? '0:0').split(':').map(Number);
        if (cancelled || times >= ASK_TIMES || Date.now() - at < ASK_AGAIN_AFTER) return;
        notificationsAskStorage.set(`${times + 1}:${Date.now()}`).catch(() => {});
        router.push('/notifications-ask');
      }, SETTLE);
      return () => {
        cancelled = true;
        clearTimeout(timer);
      };
      // The offer's words stand for the offer: the object is new on every refetch.
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [moment?.title, ask, latest, update.remind_days, needsName]),
  );
}
