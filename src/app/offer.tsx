import { useQuery, useQueryClient } from '@tanstack/react-query';
import * as Haptics from 'expo-haptics';
import { router, useLocalSearchParams } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import { Alert, Linking, Pressable, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Button } from '@/components/ui/button';
import { Icon, type IconName } from '@/components/ui/icon';
import { IconButton } from '@/components/ui/icon-button';
import { SkeletonBlock, SkeletonPulse } from '@/components/ui/skeleton';
import { Text } from '@/components/ui/text';
import { Radius, ScreenPadding } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { useLang, useStrings } from '@/i18n';
import { fillText, openSignIn, placementText, setAccess, syncUntilPremium, usePremium } from '@/lib/access';
import { track } from '@/lib/analytics';
import { upperTr } from '@/lib/format';
import { buy, ensurePurchases, loadStorePlans, purchasesBlocked } from '@/lib/purchases';
import { useMe } from '@/lib/queries';
import { showToast } from '@/store/toast';

/**
 * The offer: a small sheet that says why now, what Premium adds and what it costs, with one button
 * that goes straight to the store's own purchase sheet for the highlighted plan. It opens by itself
 * for somebody who became a regular ("moment"; the server says when and with which words) and from
 * a reminder ("offer"). The whole paywall, with the other plans, is one tap away.
 *
 * Like the sign-in sheet it is as tall as its content, so nothing here has flex or scrolls.
 */
export default function OfferScreen() {
  const params = useLocalSearchParams<{ placement?: string; title?: string; subtitle?: string; eyebrow?: string; icon?: string }>();
  const placement = params.placement === 'moment' ? 'moment' : 'offer';
  const insets = useSafeAreaInsets();
  const { colors } = useTheme();
  const s = useStrings();
  const t = s.paywall;
  const lang = useLang();
  const client = useQueryClient();
  const { config, access, premium } = usePremium();
  const me = useMe().data;
  const { billing } = config;
  const texts = billing.paywall;
  // The server's words for this user ("Defterinde 6 tarif oldu") when it sent them.
  const base = placementText(texts, placement);
  const head = params.title ? { title: params.title, subtitle: params.subtitle ?? '', eyebrow: params.eyebrow || base.eyebrow, icon: params.icon || base.icon } : base;
  const blocked = purchasesBlocked(config);
  const billingId = access?.billing_id ?? '';

  const plans = useQuery({
    // With the language: a plan carries the server's name, period and note for it.
    queryKey: ['store-plans', billing.offering, billingId, lang],
    queryFn: async () => {
      if (!(await ensurePurchases(config, billingId))) throw new Error('unavailable');
      return loadStorePlans(config);
    },
    enabled: !blocked && !!billingId,
    staleTime: 5 * 60_000,
    retry: 1,
  });
  const list = plans.data ?? [];
  const plan = list.find((p) => p.plan.highlight) ?? list[0];
  const [busy, setBusy] = useState(false);
  // How the sheet was left, for whoever swipes it away.
  const left = useRef(false);

  const close = () => {
    if (router.canGoBack()) router.back();
    else router.replace('/');
  };

  useEffect(() => {
    track('offer_viewed', { placement });
    return () => {
      if (!left.current) track('offer_dismissed', { placement, how: 'swipe' });
      // The server has now noted that the offer was made: it stops asking for it.
      client.invalidateQueries({ queryKey: ['access'] });
    };
    // Once per time the sheet is on screen.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Nothing to offer to somebody who has Premium (a reminder tapped by a subscriber).
  useEffect(() => {
    if (!premium || left.current) return;
    left.current = true;
    close();
  }, [premium]);

  const later = () => {
    left.current = true;
    track('offer_dismissed', { placement, how: 'later' });
    close();
  };

  const allPlans = () => {
    left.current = true;
    track('offer_dismissed', { placement, how: 'plans' });
    router.replace({ pathname: '/paywall', params: { placement } });
  };

  const purchase = async () => {
    if (busy) return;
    // No price to show (this build cannot sell, or the store did not answer): the paywall says why.
    if (!plan) return allPlans();
    setBusy(true);
    track('purchase_started', { plan: plan.plan.id, placement });
    try {
      const outcome = await buy(plan, config);
      if (outcome === 'cancelled') {
        track('purchase_cancelled', { plan: plan.plan.id, placement });
        return;
      }
      const acc = await syncUntilPremium();
      if (acc) setAccess(client, acc);
      client.invalidateQueries({ queryKey: ['me'] });
      client.invalidateQueries({ queryKey: ['recipe'] });
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      track('purchase_completed', { plan: plan.plan.id, placement, trial: plan.trialDays > 0 });
      showToast(
        outcome === 'pending'
          ? { title: t.purchase.pendingTitle, message: t.purchase.pendingMessage }
          : { title: t.purchase.doneTitle, message: t.purchase.doneMessage },
      );
      left.current = true;
      close();
      // A guest who paid: offer to tie the subscription to an account, so it survives a new phone.
      if (me?.guest) setTimeout(() => openSignIn('purchase'), 600);
    } catch (e) {
      track('purchase_failed', { plan: plan.plan.id, placement });
      Alert.alert(t.purchase.failedTitle, e instanceof Error ? e.message : t.purchase.tryAgain);
    } finally {
      setBusy(false);
    }
  };

  const loading = !blocked && !!billingId && plans.isPending;
  const trialDays = plan?.trialDays ?? 0;
  const values = plan ? { days: trialDays, price: plan.price, period: plan.plan.period, per_month: plan.perMonth ?? plan.price } : null;
  const cta = !plan ? texts.plans_cta : trialDays > 0 ? fillText(texts.cta_trial, { days: trialDays }) : texts.cta;
  // What it costs, in the store's own numbers: the trial and what follows it, or the plain price.
  const price = !plan || !values ? '' : trialDays > 0 && texts.trial_note ? fillText(texts.trial_note, values) : `${plan.price} / ${plan.plan.period}`;
  const perMonth = plan && values && trialDays === 0 && plan.plan.note ? fillText(plan.plan.note, values) : '';
  const benefits = texts.benefits.slice(0, 3);

  return (
    <View style={[styles.sheet, { backgroundColor: colors.surface, paddingBottom: insets.bottom + 16 }]}>
      <View style={styles.top}>
        <View style={[styles.well, { backgroundColor: colors.accentSoft }]}>
          <Icon name={(head.icon || 'sparkles-outline') as IconName} size={22} color={colors.accentText} />
        </View>
        <IconButton icon="close" label={s.common.actions.close} tone="muted" onPress={later} />
      </View>

      <View style={styles.head}>
        {head.eyebrow ? (
          <Text variant="overline" color="accentText">
            {upperTr(head.eyebrow)}
          </Text>
        ) : null}
        <Text variant="title" accessibilityRole="header">
          {head.title}
        </Text>
        {head.subtitle ? (
          <Text variant="callout" color="textSecondary">
            {head.subtitle}
          </Text>
        ) : null}
      </View>

      {benefits.length > 0 ? (
        <View style={styles.benefits}>
          {benefits.map((b) => (
            <View key={b.title} style={styles.benefit}>
              <Icon name="checkmark-circle" size={18} color={colors.success} />
              <Text variant="subhead" style={styles.flex} numberOfLines={1}>
                {b.title}
              </Text>
            </View>
          ))}
        </View>
      ) : null}

      <View style={styles.buy}>
        {loading ? (
          <SkeletonPulse>
            <SkeletonBlock height={40} radius={Radius.md} />
          </SkeletonPulse>
        ) : price ? (
          <View style={[styles.price, { backgroundColor: colors.surfaceMuted }]} accessible accessibilityLabel={[price, perMonth].filter(Boolean).join('. ')}>
            <Text variant="footnote" color="textSecondary" align="center">
              {price}
              {perMonth ? ` · ${perMonth}` : ''}
            </Text>
          </View>
        ) : null}
        <Button title={cta} trailingIcon="arrow-forward" onPress={purchase} loading={busy} disabled={loading} />
        {plan && texts.trust ? (
          <View style={styles.trust}>
            <Icon name="lock-closed-outline" size={13} color={colors.textTertiary} />
            <Text variant="caption" color="textTertiary">
              {texts.trust}
            </Text>
          </View>
        ) : null}
      </View>

      <View style={styles.links}>
        {plan ? <Link label={texts.plans_cta} onPress={allPlans} /> : null}
        <Link label={texts.later_cta} onPress={later} />
      </View>
      {billing.legal.terms_url || billing.legal.privacy_url ? (
        <View style={styles.legal}>
          {billing.legal.terms_url ? <Link small label={t.links.terms} onPress={() => Linking.openURL(billing.legal.terms_url)} /> : null}
          {billing.legal.privacy_url ? <Link small label={t.links.privacy} onPress={() => Linking.openURL(billing.legal.privacy_url)} /> : null}
        </View>
      ) : null}
    </View>
  );
}

function Link({ label, onPress, small }: { label: string; onPress: () => void; small?: boolean }) {
  return (
    <Pressable onPress={onPress} hitSlop={8} accessibilityRole="button" style={({ pressed }) => pressed && { opacity: 0.5 }}>
      <Text variant={small ? 'caption' : 'subhead'} color={small ? 'textTertiary' : 'textSecondary'}>
        {label}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  sheet: { paddingHorizontal: ScreenPadding, paddingTop: 16, gap: 18 },
  flex: { flex: 1 },
  top: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  well: { width: 44, height: 44, borderRadius: 22, alignItems: 'center', justifyContent: 'center' },
  head: { gap: 6 },
  benefits: { gap: 10 },
  benefit: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  buy: { gap: 10 },
  price: { borderRadius: Radius.md, paddingVertical: 10, paddingHorizontal: 12 },
  trust: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6 },
  links: { flexDirection: 'row', justifyContent: 'center', gap: 28 },
  legal: { flexDirection: 'row', justifyContent: 'center', gap: 20 },
});
