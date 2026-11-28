import Constants from 'expo-constants';
import { router } from 'expo-router';
import { useQueryClient } from '@tanstack/react-query';
import { useState } from 'react';
import { Alert, Linking, Platform, ScrollView, StyleSheet, Switch, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { KitchenListGroup } from '@/components/kitchen/kitchen-list-group';
import { ShareGuide } from '@/components/share-guide/share-guide';
import { Avatar } from '@/components/ui/avatar';
import { SheetHeader, sheetScrollStyles } from '@/components/ui/layout';
import { ListGroup, ListRow } from '@/components/ui/list';
import { SegmentedControl } from '@/components/ui/segmented-control';
import { Text } from '@/components/ui/text';
import { Tag } from '@/components/ui/tag';
import { ScreenPadding, TabBarHeight } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { setLanguageChoice, useLanguageChoice, useStrings, type LanguageChoice } from '@/i18n';
import { notificationsApi, openPaywall, useNotificationPrefs, usePremium } from '@/lib/access';
import { track } from '@/lib/analytics';
import { registerPush } from '@/lib/push';
import { ALLERGY, DIET, HOUSEHOLD, labelOf } from '@/lib/profile';
import { useMe } from '@/lib/queries';
import { useAppearance, type Appearance } from '@/store/appearance';
import { useSession } from '@/store/session';

/** "Profil" tab: who you are on the cream page, then a short menu on the white sheet. */
export default function SettingsScreen() {
  const insets = useSafeAreaInsets();
  const { colors } = useTheme();
  const s = useStrings();
  const t = s.settings;
  const language = useLanguageChoice();
  const appearances: { value: Appearance; label: string }[] = [
    { value: 'light', label: t.appearance.light },
    { value: 'dark', label: t.appearance.dark },
    { value: 'system', label: t.appearance.system },
  ];
  const languages: { value: LanguageChoice; label: string }[] = [
    { value: 'system', label: t.language.system },
    { value: 'tr', label: t.language.tr },
    { value: 'en', label: t.language.en },
  ];
  const scroll = sheetScrollStyles(colors);
  const me = useMe().data;
  const { signOut } = useSession();
  const [guide, setGuide] = useState(false);
  const { appearance, setAppearance } = useAppearance();
  const { config, on, premium } = usePremium();
  const client = useQueryClient();
  const reminders = useNotificationPrefs().data;
  const notificationTexts = config.billing.notifications;
  // Reminders and offers as notifications. Turning them on asks the system too, the first time.
  const setReminders = async (wanted: boolean) => {
    client.setQueryData(['notification-prefs'], { push: reminders?.push ?? false, offers: wanted });
    try {
      const reachable = wanted ? await registerPush(true) : true;
      client.setQueryData(['notification-prefs'], await notificationsApi.set(wanted));
      track(wanted ? 'notifications_allowed' : 'notifications_declined', { how: 'settings' });
      if (!reachable) {
        Alert.alert(t.notifications.offTitle, t.notifications.offMessage, [
          { text: s.common.actions.notNow, style: 'cancel' },
          { text: s.common.actions.openSettings, onPress: () => Linking.openSettings() },
        ]);
      }
    } catch {
      client.invalidateQueries({ queryKey: ['notification-prefs'] });
    }
  };
  const p = me?.profile;
  const guest = me?.guest ?? true;
  const name = me?.name || (guest ? s.common.words.guest : s.common.words.member);
  const recipes = s.common.words.recipes(me?.recipeCount ?? 0);

  // One line that tells what the recipes are tailored to, e.g. "2 kişi · Vejetaryen · Kuruyemiş alerjisi".
  const prefs = [
    HOUSEHOLD.find((o) => o.value === p?.household)?.hint,
    ...(p?.diet ?? []).map((d) => labelOf(DIET, d)),
    ...(p?.allergies ?? []).map((a) => t.allergyOf(labelOf(ALLERGY, a) ?? a)),
  ].filter(Boolean);

  const startOver = () =>
    Alert.alert(t.app.startOver, t.app.startOverMessage, [
      { text: s.common.actions.cancel, style: 'cancel' },
      { text: t.app.startOver, style: 'destructive', onPress: signOut },
    ]);

  return (
    <ScrollView style={scroll.scroll} contentContainerStyle={scroll.content} showsVerticalScrollIndicator={false}>
      <SheetHeader
        header={
          <View style={styles.identity}>
            <Avatar name={name} uri={me?.avatarUrl} size={68} />
            <View style={styles.flex}>
              <View style={styles.nameRow}>
                <Text variant="title" numberOfLines={1} accessibilityRole="header" style={styles.shrink}>
                  {name}
                </Text>
                {premium ? <Tag label={s.common.words.premium} tone="accent" /> : null}
              </View>
              <Text variant="subhead" color="textSecondary" numberOfLines={1}>
                {guest ? t.guestAccount(recipes) : `${me?.email ?? t.memberFallback} · ${recipes}`}
              </Text>
            </View>
          </View>
        }
        sheetStyle={[styles.sheet, { paddingBottom: TabBarHeight + insets.bottom + 16 }]}>
        <ListGroup title={t.account.title}>
          <ListRow
            first
            icon="shield-checkmark-outline"
            title={t.account.membership}
            subtitle={guest ? t.account.membershipGuest : premium ? t.account.membershipPremium : t.account.membershipFree}
            onPress={() => router.push('/account')}
          />
          {on && !premium ? (
            <ListRow
              icon="sparkles-outline"
              title={t.account.goPremium}
              subtitle={config.billing.paywall.subtitle || t.account.goPremiumHint}
              onPress={() => openPaywall('settings')}
            />
          ) : null}
          <ListRow
            icon="person-outline"
            title={t.account.preferences}
            subtitle={prefs.length ? prefs.join(' · ') : t.account.preferencesHint}
            onPress={() => router.push('/profile')}
          />
          <ListRow
            icon="journal-outline"
            title={t.account.journal}
            subtitle={t.account.journalHint}
            onPress={() => router.push('/journal')}
          />
        </ListGroup>

        <KitchenListGroup />

        <ListGroup title={t.appearance.title} footer={t.appearance.footer}>
          <View style={styles.segment}>
            <SegmentedControl<Appearance> label={t.appearance.title} segments={appearances} value={appearance} onChange={setAppearance} />
          </View>
        </ListGroup>

        <ListGroup title={t.language.title} footer={t.language.footer}>
          <View style={styles.segment}>
            <SegmentedControl<LanguageChoice> label={t.language.title} segments={languages} value={language} onChange={setLanguageChoice} />
          </View>
        </ListGroup>

        {/* Only where the server knows the choice: an older server has nothing to switch. */}
        {reminders && Platform.OS !== 'web' ? (
          <ListGroup title={t.notifications.title}>
            <ListRow
              first
              icon="notifications-outline"
              title={notificationTexts.offers_label}
              subtitle={notificationTexts.offers_hint}
              subtitleLines={3}
              trailing={<Switch value={reminders.offers === true} onValueChange={setReminders} accessibilityLabel={notificationTexts.offers_label} />}
            />
          </ListGroup>
        ) : null}

        <ListGroup title={t.app.title}>
          <ListRow first icon="map-outline" title={t.app.tour} subtitle={t.app.tourHint} onPress={() => router.push('/tour')} />
          <ListRow
            icon="logo-instagram"
            title={t.app.shareMenu}
            subtitle={t.app.shareMenuHint}
            onPress={() => setGuide(true)}
          />
          <ListRow icon="information-circle-outline" title={t.app.version} value={Constants.expoConfig?.version ?? '-'} />
          {guest ? (
            <ListRow
              icon="refresh-outline"
              title={t.app.startOver}
              subtitle={t.app.startOverHint}
              danger
              onPress={startOver}
              accessibilityHint={t.app.asksFirst}
            />
          ) : null}
        </ListGroup>
        <ShareGuide visible={guide} onClose={() => setGuide(false)} context="settings" />
      </SheetHeader>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, gap: 2 },
  nameRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  shrink: { flexShrink: 1 },
  identity: { flexDirection: 'row', alignItems: 'center', gap: 16, paddingTop: 8 },
  sheet: { paddingHorizontal: ScreenPadding, gap: 28 },
  segment: { padding: 10 },
});
