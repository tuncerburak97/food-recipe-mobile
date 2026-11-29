import { Pressable, StyleSheet, View } from 'react-native';

import { QuestionStep } from '@/components/onboarding/question-step';
import { Button } from '@/components/ui/button';
import { Text } from '@/components/ui/text';
import { TextField } from '@/components/ui/text-field';
import { useStrings } from '@/i18n';

export const MAX_NAME = 40;

interface Props {
  name: string;
  onChange: (name: string) => void;
  onNext: () => void;
  kicker?: string;
}

/**
 * The name, asked first. "Devam" needs a name; the small "Şimdi değil" under it moves on without
 * one, because the App Store does not let an app make a name a must (rule 5.1.1). Home asks again
 * later for anybody who skipped it (see useHomeNudges).
 */
export function NameStep({ name, onChange, onNext, kicker }: Props) {
  const s = useStrings();
  const t = s.onboarding.name;
  const trimmed = name.trim();
  const submit = () => {
    if (trimmed) onNext();
  };

  return (
    <QuestionStep
      kicker={kicker}
      title={t.title}
      subtitle={t.subtitle}
      footer={
        <View style={styles.footer}>
          <Button title={s.common.actions.next} trailingIcon="arrow-forward" onPress={submit} disabled={!trimmed} />
          <Pressable onPress={onNext} hitSlop={10} accessibilityRole="button" accessibilityLabel={t.skip} style={({ pressed }) => [styles.skip, pressed && { opacity: 0.5 }]}>
            <Text variant="footnote" color="textTertiary">
              {t.skip}
            </Text>
          </Pressable>
        </View>
      }>
      <TextField
        label={t.label}
        value={name}
        onChangeText={onChange}
        placeholder={t.placeholder}
        maxLength={MAX_NAME}
        autoCapitalize="words"
        autoComplete="given-name"
        textContentType="givenName"
        autoCorrect={false}
        returnKeyType="next"
        onSubmitEditing={submit}
        help={t.help}
      />
    </QuestionStep>
  );
}

const styles = StyleSheet.create({
  footer: { gap: 12 },
  skip: { alignSelf: 'center', paddingVertical: 2 },
});
