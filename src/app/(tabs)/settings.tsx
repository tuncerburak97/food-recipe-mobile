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
import { notificationsApi, openPaywall, useNotificationPrefs, usePremium } from '@/lib/access';
import { track } from '@/lib/analytics';
import { registerPush } from '@/lib/push';
import { ALLERGY, DIET, HOUSEHOLD, labelOf } from '@/lib/profile';
import { useMe } from '@/lib/queries';
import { useAppearance, type Appearance } from '@/store/appearance';
import { useSession } from '@/store/session';

const APPEARANCE: { value: Appearance; label: string }[] = [
  { value: 'light', label: 'Açık' },
  { value: 'dark', label: 'Koyu' },
  { value: 'system', label: 'Sistem' },
];

/** "Profil" tab: who you are on the cream page, then a short menu on the white sheet. */
export default function SettingsScreen() {
  const insets = useSafeAreaInsets();
  const { colors } = useTheme();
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
        Alert.alert('Bildirimler telefonda kapalı', 'Açmak için telefonunun Ayarlar’ında Tarif Defteri’nin bildirimlerine izin verebilirsin.', [
          { text: 'Şimdi değil', style: 'cancel' },
          { text: 'Ayarları aç', onPress: () => Linking.openSettings() },
        ]);
      }
    } catch {
      client.invalidateQueries({ queryKey: ['notification-prefs'] });
    }
  };
  const p = me?.profile;
  const guest = me?.guest ?? true;
  const name = me?.name || (guest ? 'Misafir' : 'Üye');
  const recipes = `${me?.recipeCount ?? 0} tarif`;

  // One line that tells what the recipes are tailored to, e.g. "2 kişi · Vejetaryen · Kuruyemiş alerjisi".
  const prefs = [
    HOUSEHOLD.find((o) => o.value === p?.household)?.hint,
    ...(p?.diet ?? []).map((d) => labelOf(DIET, d)),
    ...(p?.allergies ?? []).map((a) => `${labelOf(ALLERGY, a)} alerjisi`),
  ].filter(Boolean);

  const startOver = () =>
    Alert.alert(
      'Baştan başla',
      'Bu telefondaki misafir hesabın kapanır ve tanışma sorularından yeniden başlarsın. Kayıtlı tariflerin bu telefonda görünmez.',
      [
        { text: 'Vazgeç', style: 'cancel' },
        { text: 'Baştan başla', style: 'destructive', onPress: signOut },
      ],
    );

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
                {premium ? <Tag label="Premium" tone="accent" /> : null}
              </View>
              <Text variant="subhead" color="textSecondary" numberOfLines={1}>
                {guest ? `Misafir hesap · ${recipes}` : `${me?.email ?? 'Üye'} · ${recipes}`}
              </Text>
            </View>
          </View>
        }
        sheetStyle={[styles.sheet, { paddingBottom: TabBarHeight + insets.bottom + 16 }]}>
        <ListGroup title="Hesabım">
          <ListRow
            first
            icon="shield-checkmark-outline"
            title="Hesap ve üyelik"
            subtitle={guest ? 'Giriş yap, tariflerin kaybolmasın' : premium ? 'Premium üye' : 'Ücretsiz plan'}
            onPress={() => router.push('/account')}
          />
          {on && !premium ? (
            <ListRow
              icon="sparkles-outline"
              title="Premium’a geç"
              subtitle={config.billing.paywall.subtitle || 'Sınırsız tarif ve video'}
              onPress={() => openPaywall('settings')}
            />
          ) : null}
          <ListRow
            icon="person-outline"
            title="Kişisel bilgiler ve tercihler"
            subtitle={prefs.length ? prefs.join(' · ') : 'Ad, beslenme, alerjiler, mutfak tercihleri'}
            onPress={() => router.push('/profile')}
          />
          <ListRow
            icon="journal-outline"
            title="Pişirdiklerim"
            subtitle="Pişirdiğin yemekler, notların ve fotoğrafların"
            onPress={() => router.push('/journal')}
          />
        </ListGroup>

        <KitchenListGroup />

        <ListGroup title="Görünüm" footer="Sistem seçiliyken telefonunun açık ya da koyu ayarı kullanılır.">
          <View style={styles.segment}>
            <SegmentedControl<Appearance> label="Görünüm" segments={APPEARANCE} value={appearance} onChange={setAppearance} />
          </View>
        </ListGroup>

        {/* Only where the server knows the choice: an older server has nothing to switch. */}
        {reminders && Platform.OS !== 'web' ? (
          <ListGroup title="Bildirimler">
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

        <ListGroup title="Uygulama">
          <ListRow first icon="map-outline" title="Uygulamayı tanı" subtitle="Özelliklerin kısa tanıtımı" onPress={() => router.push('/tour')} />
          <ListRow
            icon="logo-instagram"
            title="Paylaşım menüsünü kur"
            subtitle="Paylaş menüsünde Tarif Defteri ilk sırada olsun"
            onPress={() => setGuide(true)}
          />
          <ListRow icon="information-circle-outline" title="Sürüm" value={Constants.expoConfig?.version ?? '-'} />
          {guest ? (
            <ListRow
              icon="refresh-outline"
              title="Baştan başla"
              subtitle="Yeni bir misafir hesapla tanışma sorularından başla"
              danger
              onPress={startOver}
              accessibilityHint="Önce onay ister"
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
