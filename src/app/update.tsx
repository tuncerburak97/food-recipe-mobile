import { router } from 'expo-router';
import { useEffect } from 'react';
import { Linking, Platform, Pressable, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Button } from '@/components/ui/button';
import { Icon } from '@/components/ui/icon';
import { IconButton } from '@/components/ui/icon-button';
import { Text } from '@/components/ui/text';
import { ScreenPadding } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { useStrings } from '@/i18n';
import { updateState, useAppConfig } from '@/lib/access';
import { track } from '@/lib/analytics';

/**
 * "A new version is ready": Home opens this sheet when the store has a newer version than this
 * build (the server says which, and with which words). One button goes to the store; the sheet can
 * be closed and comes back after a few days. A version that is too old to go on is not handled
 * here: the root layout shows its own screen for that.
 *
 * A sheet as tall as its content: nothing here has flex or scrolls.
 */
export default function UpdateScreen() {
  const insets = useSafeAreaInsets();
  const { colors } = useTheme();
  const s = useStrings();
  const { update } = useAppConfig().billing;
  const url = updateState(update, Platform.OS)?.url ?? '';

  useEffect(() => {
    track('update_prompted', { latest: update.latest });
    // Once per time the sheet is on screen.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const close = () => {
    if (router.canGoBack()) router.back();
    else router.replace('/');
  };

  const open = () => {
    track('update_opened', { kind: 'offered', latest: update.latest });
    if (url) Linking.openURL(url).catch(() => {});
    close();
  };

  return (
    <View style={[styles.sheet, { backgroundColor: colors.surface, paddingBottom: insets.bottom + 16 }]}>
      <View style={styles.top}>
        <View style={[styles.well, { backgroundColor: colors.accentSoft }]}>
          <Icon name="cloud-download-outline" size={22} color={colors.accentText} />
        </View>
        <IconButton icon="close" label={s.common.actions.close} tone="muted" onPress={close} />
      </View>
      <View style={styles.head}>
        <Text variant="title" accessibilityRole="header">
          {update.title}
        </Text>
        {update.text ? (
          <Text variant="callout" color="textSecondary">
            {update.text}
          </Text>
        ) : null}
      </View>
      <Button title={update.cta} icon="arrow-up-circle-outline" trailingIcon={null} onPress={open} />
      <Pressable onPress={close} hitSlop={8} accessibilityRole="button" style={({ pressed }) => [styles.later, pressed && { opacity: 0.5 }]}>
        <Text variant="subhead" color="textSecondary">
          {update.later}
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  sheet: { paddingHorizontal: ScreenPadding, paddingTop: 16, gap: 18 },
  top: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  well: { width: 44, height: 44, borderRadius: 22, alignItems: 'center', justifyContent: 'center' },
  head: { gap: 6 },
  later: { alignSelf: 'center' },
});
