import { QuestionStep } from '@/components/onboarding/question-step';
import { Button } from '@/components/ui/button';
import { TextField } from '@/components/ui/text-field';
import { useStrings } from '@/i18n';

export const MAX_NAME = 40;

interface Props {
  name: string;
  onChange: (name: string) => void;
  onNext: () => void;
  kicker?: string;
}

export function NameStep({ name, onChange, onNext, kicker }: Props) {
  const s = useStrings();
  const t = s.onboarding.name;
  const trimmed = name.trim();

  return (
    <QuestionStep
      kicker={kicker}
      title={t.title}
      subtitle={t.subtitle}
      footer={<Button title={trimmed ? s.common.actions.next : t.nextUnnamed} trailingIcon="arrow-forward" onPress={onNext} />}>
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
        onSubmitEditing={onNext}
        help={t.help}
      />
    </QuestionStep>
  );
}
