import { useQueryClient } from '@tanstack/react-query';
import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { Alert, Linking, Pressable, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Button } from '@/components/ui/button';
import { Icon } from '@/components/ui/icon';
import { IconButton } from '@/components/ui/icon-button';
import { Text } from '@/components/ui/text';
import { ScreenPadding } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { useStrings } from '@/i18n';
import { notificationsApi, useAppConfig } from '@/lib/access';
import { track } from '@/lib/analytics';
import { registerPush } from '@/lib/push';

/**
 * "Turn notifications on", asked by the app before the system asks: what they are for, in the
 * server's words. It says that reminders and offers come too, so saying yes here is the consent
 * those need; the switch in Profil turns them off again. Saying "not now" changes nothing.
 *
 * A sheet as tall as its content: nothing here has flex or scrolls.
 */
export default function NotificationsAskScreen() {
  const insets = useSafeAreaInsets();
  const { colors } = useTheme();
  const client = useQueryClient();
  const s = useStrings();
  const t = useAppConfig().billing.notifications;
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    track('notifications_prompted');
  }, []);

  const close = () => {
    if (router.canGoBack()) router.back();
    else router.replace('/');
  };

  const allow = async () => {
    if (busy) return;
    setBusy(true);
    try {
      // The system's own question comes up here, the first time.
      const reachable = await registerPush(true);
      const prefs = await notificationsApi.set(true).catch(() => null);
      if (prefs) client.setQueryData(['notification-prefs'], prefs);
      track('notifications_allowed', { reachable });
      close();
      if (!reachable) {
        // Refused before (the system asks only once): the phone's settings are the way back.
        Alert.alert(s.account.notifications.offTitle, s.account.notifications.offMessage, [
          { text: s.common.actions.notNow, style: 'cancel' },
          { text: s.common.actions.openSettings, onPress: () => Linking.openSettings() },
        ]);
      }
    } finally {
      setBusy(false);
    }
  };

  const later = () => {
    track('notifications_declined', { how: 'later' });
    close();
  };

  return (
    <View style={[styles.sheet, { backgroundColor: colors.surface, paddingBottom: insets.bottom + 16 }]}>
      <View style={styles.top}>
        <View style={[styles.well, { backgroundColor: colors.accentSoft }]}>
          <Icon name="notifications-outline" size={22} color={colors.accentText} />
        </View>
        <IconButton icon="close" label={s.common.actions.close} tone="muted" onPress={later} />
      </View>
      <View style={styles.head}>
        <Text variant="title" accessibilityRole="header">
          {t.title}
        </Text>
        {t.text ? (
          <Text variant="callout" color="textSecondary">
            {t.text}
          </Text>
        ) : null}
      </View>
      {t.points.length > 0 ? (
        <View style={styles.points}>
          {t.points.map((p) => (
            <View key={p} style={styles.point}>
              <Icon name="checkmark-circle" size={18} color={colors.success} />
              <Text variant="subhead" style={styles.flex}>
                {p}
              </Text>
            </View>
          ))}
        </View>
      ) : null}
      <Button title={t.cta} icon="notifications-outline" trailingIcon={null} onPress={allow} loading={busy} />
      <Pressable onPress={later} hitSlop={8} accessibilityRole="button" style={({ pressed }) => [styles.later, pressed && { opacity: 0.5 }]}>
        <Text variant="subhead" color="textSecondary">
          {t.later}
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  sheet: { paddingHorizontal: ScreenPadding, paddingTop: 16, gap: 18 },
  flex: { flex: 1 },
  top: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  well: { width: 44, height: 44, borderRadius: 22, alignItems: 'center', justifyContent: 'center' },
  head: { gap: 6 },
  points: { gap: 10 },
  point: { flexDirection: 'row', alignItems: 'flex-start', gap: 10 },
  later: { alignSelf: 'center' },
});
