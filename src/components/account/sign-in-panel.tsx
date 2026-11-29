import { Linking, ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { SignInButtons } from '@/components/account/sign-in-buttons';
import { Icon } from '@/components/ui/icon';
import { ScreenHeader } from '@/components/ui/screen-header';
import { Text } from '@/components/ui/text';
import { ScreenPadding } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { useStrings } from '@/i18n';
import { useAppConfig } from '@/lib/access';

/**
 * The sign-in sheet's content: why it is worth it, then Apple and Google. Shown as the /sign-in
 * route inside the app and as a modal on onboarding's first screen ("Zaten hesabın var mı?").
 *
 * The /sign-in sheet is as tall as its content, so there the panel has to have a height of its
 * own: no flex and no ScrollView, which have none until their parent gives them one (the list was
 * drawn over the title). `fill` is for the full-height modal, where the panel takes the page and
 * scrolls when the text is set very large.
 */
export function SignInPanel({ reason, onClose, fill = false }: { reason?: string; onClose: () => void; fill?: boolean }) {
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();
  const t = useStrings().account;
  const { billing } = useAppConfig();
  // Headlines by why the sheet opened; without a reason the server's texts are used.
  const reasons: Record<string, { title: string; subtitle: string } | undefined> = t.signIn.reasons;
  const head = (reason && reasons[reason]) || { title: billing.account.title, subtitle: billing.account.subtitle };

  const padding = { paddingBottom: insets.bottom + 24 };
  const body = (
    <>
      {billing.account.reasons.length > 0 ? (
        <View style={styles.reasons}>
          {billing.account.reasons.map((r) => (
            <View key={r} style={styles.reason}>
              <Icon name="checkmark-circle" size={20} color={colors.success} />
              <Text variant="body" style={styles.flex}>
                {r}
              </Text>
            </View>
          ))}
        </View>
      ) : null}

      {/* On onboarding's first screen (fill) the name step comes next anyway. */}
      <SignInButtons onDone={onClose} askName={!fill} />

      <Text variant="footnote" color="textTertiary" align="center">
        {t.signIn.note}
        {billing.legal.privacy_url ? ' ' : ''}
        {billing.legal.privacy_url ? (
          <Text variant="footnote" color="accentText" onPress={() => Linking.openURL(billing.legal.privacy_url)} accessibilityRole="link">
            {t.privacy}
          </Text>
        ) : null}
      </Text>
    </>
  );

  return (
    <View style={[fill && styles.fill, { backgroundColor: colors.surface }]}>
      <ScreenHeader leading="close" tone="muted" title={head.title} subtitle={head.subtitle} safeTop={false} onBack={onClose} />
      {fill ? (
        <ScrollView contentContainerStyle={[styles.content, padding]} showsVerticalScrollIndicator={false}>
          {body}
        </ScrollView>
      ) : (
        <View style={[styles.content, padding]}>{body}</View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
  flex: { flex: 1 },
  content: { paddingHorizontal: ScreenPadding, paddingTop: 8, gap: 24 },
  reasons: { gap: 14 },
  reason: { flexDirection: 'row', alignItems: 'flex-start', gap: 12 },
});
