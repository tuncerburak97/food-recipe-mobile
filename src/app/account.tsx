import { useQueryClient } from '@tanstack/react-query';
import { useState } from 'react';
import { Alert, Linking, ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { SignInButtons } from '@/components/account/sign-in-buttons';
import { Avatar } from '@/components/ui/avatar';
import { Card } from '@/components/ui/card';
import { LoadingState } from '@/components/ui/empty-state';
import { Icon } from '@/components/ui/icon';
import { ListGroup, ListRow } from '@/components/ui/list';
import { ScreenHeader } from '@/components/ui/screen-header';
import { Tag } from '@/components/ui/tag';
import { Text } from '@/components/ui/text';
import { ScreenPadding } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { locale, useStrings, type Strings } from '@/i18n';
import { accessApi, isLimited, openPaywall, setAccess, usePremium, type Subscription } from '@/lib/access';
import { track } from '@/lib/analytics';
import { describeError } from '@/lib/api';
import { ensurePurchases, manageSubscriptionUrl, purchasesBlocked, restore } from '@/lib/purchases';
import { useMe } from '@/lib/queries';
import { useSession } from '@/store/session';
import { showToast } from '@/store/toast';

const PROVIDER_NAMES: Record<string, string> = { apple: 'Apple', google: 'Google' };
/** Today's allowances shown to free users, in this order. */
const METERS = ['recipe_view', 'import', 'ai_recipe', 'ai_chat'] as const;

const day = (iso: string) => new Date(iso).toLocaleDateString(locale(), { day: 'numeric', month: 'long', year: 'numeric' });

/** One line about the subscription: when it renews, ends, or that the trial is running. */
function subscriptionLine(sub: Subscription, t: Strings['account']['membership']): string {
  if (!sub.expires_at) return t.noEnd;
  if (sub.status === 'grace') return t.grace;
  if (sub.period_type === 'trial') return sub.will_renew ? t.trialRenews(day(sub.expires_at)) : t.trialEnds(day(sub.expires_at));
  return sub.will_renew ? t.renews(day(sub.expires_at)) : t.ends(day(sub.expires_at));
}

/**
 * Profil → "Hesap ve üyelik": who is signed in (or the sign-in buttons for a guest), the plan and
 * today's allowances, and leaving or deleting the account.
 */
export default function AccountScreen() {
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();
  const s = useStrings();
  const t = s.account;
  const { actions, words } = s.common;
  const client = useQueryClient();
  const me = useMe().data;
  const { config, access, on, premium } = usePremium();
  const { signOut, deleteAccount } = useSession();
  const [busy, setBusy] = useState<'restore' | 'out' | 'delete' | null>(null);

  if (!me) {
    return (
      <View style={[styles.screen, { backgroundColor: colors.surface }]}>
        <ScreenHeader title={t.title} tone="muted" />
        <LoadingState label={t.loading} />
      </View>
    );
  }

  const sub = access?.subscription ?? null;
  const fromStore = premium && sub != null && sub.store !== 'admin' && sub.store !== 'promotional';
  const providers = (me.providers ?? []).map((p) => PROVIDER_NAMES[p] ?? p);
  const planNames: Record<string, string | undefined> = t.membership.plans;
  const planName = sub ? planNames[sub.plan] : undefined;

  const restorePurchases = async () => {
    if (busy) return;
    if (purchasesBlocked(config) || !access || !(await ensurePurchases(config, access.billing_id))) {
      Alert.alert(s.paywall.restore.unavailableTitle, s.paywall.restore.unavailableMessage);
      return;
    }
    setBusy('restore');
    try {
      const found = await restore(config);
      const next = await accessApi.sync().catch(() => null);
      if (next) setAccess(client, next);
      client.invalidateQueries({ queryKey: ['me'] });
      track('purchases_restored', { found });
      if (found) showToast({ title: s.paywall.restore.done });
      else Alert.alert(s.paywall.restore.notFoundTitle, s.paywall.restore.notFoundMessage);
    } catch {
      Alert.alert(s.paywall.restore.failedTitle, s.paywall.restore.failedMessage);
    } finally {
      setBusy(null);
    }
  };

  const leave = () =>
    Alert.alert(actions.signOut, t.manage.signOutMessage, [
      { text: actions.cancel, style: 'cancel' },
      {
        text: actions.signOut,
        style: 'destructive',
        onPress: async () => {
          setBusy('out');
          await signOut();
        },
      },
    ]);

  const remove = () =>
    Alert.alert(
      t.manage.delete,
      `${t.manage.deleteMessage}${fromStore ? `\n\n${t.manage.deleteStoreNote}` : ''}`,
      [
        { text: actions.cancel, style: 'cancel' },
        {
          text: t.manage.deleteConfirm,
          style: 'destructive',
          onPress: () =>
            Alert.alert(t.manage.sureTitle, t.manage.sureMessage, [
              { text: actions.cancel, style: 'cancel' },
              {
                text: t.manage.sureConfirm,
                style: 'destructive',
                onPress: async () => {
                  setBusy('delete');
                  try {
                    await deleteAccount();
                  } catch (e) {
                    setBusy(null);
                    Alert.alert(describeError(e).title, describeError(e).message);
                  }
                },
              },
            ]),
        },
      ],
    );

  return (
    <View style={[styles.screen, { backgroundColor: colors.surface }]}>
      <ScreenHeader title={t.title} tone="muted" />
      <ScrollView contentContainerStyle={[styles.content, { paddingBottom: insets.bottom + 32 }]} showsVerticalScrollIndicator={false}>
        {me.guest ? (
          <Card tone="warm">
            <View style={styles.cardHead}>
              <Text variant="title2" accessibilityRole="header">
                {config.billing.account.title}
              </Text>
              <Text variant="callout" color="textSecondary">
                {config.billing.account.subtitle}
              </Text>
            </View>
            {config.billing.account.reasons.map((r) => (
              <View key={r} style={styles.reason}>
                <Icon name="checkmark-circle" size={18} color={colors.success} />
                <Text variant="callout" style={styles.flex}>
                  {r}
                </Text>
              </View>
            ))}
            <SignInButtons />
          </Card>
        ) : (
          <View style={styles.identity}>
            <Avatar name={me.name || me.email || words.member} uri={me.avatarUrl} size={60} />
            <View style={styles.flex}>
              <View style={styles.nameRow}>
                <Text variant="title2" numberOfLines={1} style={styles.shrink}>
                  {me.name || words.member}
                </Text>
                {premium ? <Tag label={words.premium} tone="accent" /> : null}
              </View>
              {me.email ? (
                <Text variant="subhead" color="textSecondary" numberOfLines={1}>
                  {me.email}
                </Text>
              ) : null}
              {providers.length ? (
                <Text variant="footnote" color="textTertiary">
                  {t.signedInWith(providers)}
                </Text>
              ) : null}
            </View>
          </View>
        )}

        {on || premium ? (
          <ListGroup title={t.membership.title}>
            {premium && sub ? (
              <ListRow
                first
                icon="sparkles-outline"
                title={`${words.premium}${planName ? ` · ${planName}` : ''}`}
                subtitle={subscriptionLine(sub, t.membership)}
                onPress={fromStore ? () => Linking.openURL(manageSubscriptionUrl()) : undefined}
                value={fromStore ? t.membership.manage : undefined}
              />
            ) : (
              <>
                <ListRow
                  first
                  icon="sparkles-outline"
                  title={s.paywall.goPremium}
                  subtitle={config.billing.paywall.subtitle || s.paywall.goPremiumHint}
                  onPress={() => openPaywall('settings')}
                />
                <ListRow icon="refresh-outline" title={t.membership.restore} subtitle={t.membership.restoreHint} onPress={restorePurchases} busy={busy === 'restore'} />
              </>
            )}
          </ListGroup>
        ) : null}

        {on && !premium && access ? (
          <ListGroup
            title={t.allowances.title}
            footer={
              me.guest && access.sign_in_limits?.recipe_view != null && access.sign_in_limits.recipe_view !== access.usage.recipe_view?.limit
                ? t.allowances.footerSignIn(access.sign_in_limits.recipe_view)
                : t.allowances.footer
            }>
            {METERS.filter((key) => access.usage[key] != null && isLimited(access.usage[key]!)).map((key, i) => {
              const u = access.usage[key]!;
              const total = u.total_limit ?? -1;
              // A total is what is left for good; it is said under today's count, or alone without one.
              const left = total >= 0 ? t.allowances.totalLeft(Math.max(0, total - (u.total_used ?? 0)), total) : undefined;
              return (
                <ListRow
                  key={key}
                  first={i === 0}
                  title={t.allowances.meters[key]}
                  subtitle={u.limit >= 0 ? left : undefined}
                  value={u.limit >= 0 ? t.allowances.left(u.remaining, u.limit) : left}
                />
              );
            })}
          </ListGroup>
        ) : null}

        {!me.guest ? (
          <ListGroup title={t.manage.title}>
            <ListRow first icon="log-out-outline" title={actions.signOut} subtitle={t.manage.signOutHint} onPress={leave} busy={busy === 'out'} />
            <ListRow icon="trash-outline" title={t.manage.delete} subtitle={t.manage.deleteHint} danger onPress={remove} busy={busy === 'delete'} accessibilityHint={t.manage.asksFirst} />
          </ListGroup>
        ) : null}

        {config.billing.legal.privacy_url ? (
          <Text variant="footnote" color="accentText" align="center" accessibilityRole="link" onPress={() => Linking.openURL(config.billing.legal.privacy_url)}>
            {t.privacy}
          </Text>
        ) : null}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  flex: { flex: 1, gap: 2 },
  shrink: { flexShrink: 1 },
  content: { paddingHorizontal: ScreenPadding, paddingTop: 8, gap: 28 },
  cardHead: { gap: 6 },
  reason: { flexDirection: 'row', alignItems: 'flex-start', gap: 10 },
  identity: { flexDirection: 'row', alignItems: 'center', gap: 16 },
  nameRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
});
