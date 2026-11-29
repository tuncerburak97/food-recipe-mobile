import * as Haptics from 'expo-haptics';
import { router } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import { Alert, Pressable, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { MAX_NAME } from '@/components/onboarding/name-step';
import { Button } from '@/components/ui/button';
import { Icon } from '@/components/ui/icon';
import { Text } from '@/components/ui/text';
import { TextField } from '@/components/ui/text-field';
import { ScreenPadding } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { useStrings } from '@/i18n';
import { track } from '@/lib/analytics';
import { describeError } from '@/lib/api';
import { useMe, useSaveName } from '@/lib/queries';
import { showToast } from '@/store/toast';

/**
 * "What should we call you?": opened after a sign-in that brought no name, and from Home for
 * anybody who has none. "Kaydet" needs a name; "Şimdi değil" closes it (a name may not be a must
 * on the App Store, rule 5.1.1).
 *
 * A sheet as tall as its content: nothing here has flex or scrolls.
 */
export default function NameScreen() {
  const insets = useSafeAreaInsets();
  const { colors } = useTheme();
  const s = useStrings();
  const t = s.account.name;
  const me = useMe().data;
  const save = useSaveName();
  const [name, setName] = useState(me?.name ?? '');
  const trimmed = name.trim();
  const left = useRef(false);

  useEffect(() => {
    track('name_prompted');
    return () => {
      if (!left.current) track('name_skipped', { how: 'swipe' });
    };
  }, []);

  const close = () => {
    if (router.canGoBack()) router.back();
    else router.replace('/');
  };

  const later = () => {
    left.current = true;
    track('name_skipped', { how: 'later' });
    close();
  };

  const submit = () => {
    if (!trimmed || save.isPending) return;
    save.mutate(trimmed, {
      onSuccess: () => {
        left.current = true;
        track('name_saved');
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
        showToast({ title: t.saved(trimmed.split(' ')[0]) });
        close();
      },
      onError: (e) => Alert.alert(describeError(e).title, describeError(e).message),
    });
  };

  return (
    <View style={[styles.sheet, { backgroundColor: colors.surface, paddingBottom: insets.bottom + 16 }]}>
      <View style={[styles.well, { backgroundColor: colors.accentSoft }]}>
        <Icon name="person-outline" size={22} color={colors.accentText} />
      </View>
      <View style={styles.head}>
        <Text variant="title" accessibilityRole="header">
          {t.title}
        </Text>
        <Text variant="callout" color="textSecondary">
          {t.text}
        </Text>
      </View>
      <TextField
        label={t.label}
        value={name}
        onChangeText={setName}
        placeholder={t.placeholder}
        maxLength={MAX_NAME}
        autoFocus
        autoCapitalize="words"
        autoComplete="given-name"
        textContentType="givenName"
        autoCorrect={false}
        returnKeyType="done"
        onSubmitEditing={submit}
      />
      <Button title={t.save} trailingIcon={null} onPress={submit} loading={save.isPending} disabled={!trimmed} />
      <Pressable onPress={later} hitSlop={10} accessibilityRole="button" accessibilityLabel={t.later} style={({ pressed }) => [styles.later, pressed && { opacity: 0.5 }]}>
        <Text variant="footnote" color="textTertiary">
          {t.later}
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  sheet: { paddingHorizontal: ScreenPadding, paddingTop: 20, gap: 18 },
  well: { width: 44, height: 44, borderRadius: 22, alignItems: 'center', justifyContent: 'center' },
  head: { gap: 6 },
  later: { alignSelf: 'center' },
});
