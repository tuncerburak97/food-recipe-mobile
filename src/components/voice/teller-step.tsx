import { StyleSheet, View } from 'react-native';

import { ChoiceCard } from '@/components/ui/choice-card';
import { TextField } from '@/components/ui/text-field';
import { useStrings } from '@/i18n';

interface Props {
  preset: string | null;
  custom: string;
  title: string;
  onPreset: (teller: string | null) => void;
  onCustom: (name: string) => void;
  onTitle: (title: string) => void;
}

/** "Tarifi kim anlatıyor?": four quick answers or a typed name, and the dish name. All optional. */
export function TellerStep({ preset, custom, title, onPreset, onCustom, onTitle }: Props) {
  const t = useStrings().voiceRecipe.teller;
  const typed = custom.trim().length > 0;
  return (
    <View style={styles.sections}>
      <View style={styles.grid} accessibilityRole="radiogroup">
        {t.presets.map((name) => {
          const selected = !typed && preset === name;
          return <ChoiceCard key={name} compact title={name} selected={selected} onPress={() => onPreset(selected ? null : name)} />;
        })}
      </View>
      <TextField
        label={t.nameLabel}
        value={custom}
        onChangeText={onCustom}
        placeholder={t.namePlaceholder}
        maxLength={40}
        autoCapitalize="words"
        autoCorrect={false}
        returnKeyType="done"
      />
      <TextField
        label={t.dishLabel}
        value={title}
        onChangeText={onTitle}
        placeholder={t.dishPlaceholder}
        maxLength={80}
        autoCapitalize="sentences"
        returnKeyType="done"
        help={t.dishHelp}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  sections: { gap: 22 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
});
