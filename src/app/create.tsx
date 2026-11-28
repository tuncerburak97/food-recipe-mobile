import { router } from 'expo-router';
import { StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { ChoiceCard } from '@/components/ui/choice-card';
import { ScreenHeader } from '@/components/ui/screen-header';
import { Text } from '@/components/ui/text';
import { ScreenPadding } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { useStrings } from '@/i18n';

/** The "Ekle" button of the tab bar: the three ways to get a new recipe, each in one plain sentence. */
export default function CreateScreen() {
  const { colors } = useTheme();
  const t = useStrings().add.create;
  const insets = useSafeAreaInsets();
  return (
    <View style={[styles.screen, { backgroundColor: colors.surface, paddingBottom: insets.bottom + 16 }]}>
      <ScreenHeader leading="close" title={t.title} subtitle={t.subtitle} safeTop={false} tone="muted" />
      <View style={styles.list}>
        <ChoiceCard
          role="button"
          icon="basket-outline"
          title={t.chefTitle}
          description={t.chefDescription}
          onPress={() => router.replace('/chef')}
        />
        <ChoiceCard
          role="button"
          icon="logo-instagram"
          title={t.videoTitle}
          description={t.videoDescription}
          onPress={() => router.replace('/add')}
        />
        <ChoiceCard
          role="button"
          icon="mic-outline"
          title={t.voiceTitle}
          description={t.voiceDescription}
          onPress={() => router.replace('/voice-recipe')}
        />
        <Text variant="footnote" color="textTertiary" style={styles.tip}>
          {t.tip}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { paddingTop: 4 },
  list: { paddingHorizontal: ScreenPadding, gap: 12 },
  tip: { paddingHorizontal: 4, marginTop: 4 },
});
