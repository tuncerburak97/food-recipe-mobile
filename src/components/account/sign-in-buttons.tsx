import * as Haptics from 'expo-haptics';
import { router } from 'expo-router';
import { useState } from 'react';
import { Alert, StyleSheet, View } from 'react-native';

import { Button } from '@/components/ui/button';
import { Icon } from '@/components/ui/icon';
import { Text } from '@/components/ui/text';
import { Radius } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { useStrings } from '@/i18n';
import { useAppConfig } from '@/lib/access';
import { track } from '@/lib/analytics';
import { describeError } from '@/lib/api';
import { appleAvailable, googleAvailable, signInWithApple, signInWithGoogle, SignInError, type Provider } from '@/lib/social-auth';
import { useSession, type SignInResult } from '@/store/session';
import { showToast } from '@/store/toast';
import { appleNoticeStorage } from '@/lib/token-storage';

/**
 * Before the first Apple sign-in, as Civar does: Apple is about to offer to hide the email, and we
 * ask the user to share it. Hiding it still signs them in (App Store rule 4.8 wants that choice
 * kept). Resolves once the user has read it; shown once per install.
 */
async function appleNotice(t: ReturnType<typeof useStrings>['account']['signIn']['appleNotice']): Promise<void> {
  if ((await appleNoticeStorage.get().catch(() => null)) === '1') return;
  track('apple_notice_shown');
  await new Promise<void>((resolve) =>
    Alert.alert(t.title, t.text, [{ text: t.ok, onPress: () => resolve() }], { cancelable: true, onDismiss: () => resolve() }),
  );
  appleNoticeStorage.set('1').catch(() => {});
}

/**
 * "Apple ile giriş yap" and "Google ile devam et". Each is shown only when this build and the
 * server support it. On success the guest account of this device becomes a member (or the device
 * joins the account that identity already has) and onDone is called. When the account still has
 * no name after that (Apple sends it on the first sign-in only, and one can leave it out), the
 * name sheet follows, unless `askName` is off.
 */
export function SignInButtons({ onDone, askName = true }: { onDone?: (res: SignInResult) => void; askName?: boolean }) {
  const { colors } = useTheme();
  const s = useStrings();
  const t = s.account.signIn;
  const config = useAppConfig();
  const { signIn } = useSession();
  const [busy, setBusy] = useState<Provider | null>(null);
  const apple = appleAvailable(config);
  const google = googleAvailable(config);

  const run = async (provider: Provider) => {
    if (busy) return;
    setBusy(provider);
    try {
      if (provider === 'apple') await appleNotice(t.appleNotice);
      const token = provider === 'apple' ? await signInWithApple() : await signInWithGoogle(config);
      if (!token) return; // the user closed the sheet
      const res = await signIn(token);
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      showToast({
        title: res.user.name ? t.welcome(res.user.name.split(' ')[0]) : t.done,
        message: res.merged ? t.merged : t.kept,
      });
      onDone?.(res);
      // After the sign-in sheet has gone.
      if (askName && !res.user.name.trim()) setTimeout(() => router.push('/name'), 600);
    } catch (e) {
      if (e instanceof SignInError) Alert.alert(t.failedTitle, e.message);
      else Alert.alert(describeError(e).title, describeError(e).message);
    } finally {
      setBusy(null);
    }
  };

  if (!apple && !google) {
    return (
      <View style={[styles.note, { backgroundColor: colors.surfaceMuted }]}>
        <Icon name="information-circle-outline" size={18} color={colors.textSecondary} />
        <Text variant="subhead" color="textSecondary" style={styles.flex}>
          {t.unavailable}
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.wrap}>
      {apple ? (
        <Button title={t.apple} icon="logo-apple" variant="dark" loading={busy === 'apple'} disabled={busy === 'google'} onPress={() => run('apple')} />
      ) : null}
      {google ? (
        <Button title={t.google} icon="logo-google" variant="outline" loading={busy === 'google'} disabled={busy === 'apple'} onPress={() => run('google')} />
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: 10 },
  flex: { flex: 1 },
  note: { flexDirection: 'row', alignItems: 'flex-start', gap: 10, padding: 14, borderRadius: Radius.md },
});
