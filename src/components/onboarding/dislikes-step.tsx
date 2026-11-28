import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { QuestionStep } from '@/components/onboarding/question-step';
import { MAX_DISLIKES } from '@/components/onboarding/steps';
import { Button } from '@/components/ui/button';
import { Chip, ChipWrap } from '@/components/ui/chip';
import { IconButton } from '@/components/ui/icon-button';
import { Text } from '@/components/ui/text';
import { TextField } from '@/components/ui/text-field';
import { lower, stringsFor, upper, useStrings } from '@/i18n';

const key = (s: string) => lower(s.trim());

/**
 * A quick pick under its name in every language (the lists have the same order), so one saved while
 * the app was in Turkish is still that pick, not a typed one, when the app is in English.
 */
const namesOf = (i: number) => (['tr', 'en'] as const).map((l) => key(stringsFor(l).profile.dislikeSuggestions[i]));

/** "Mantar" and "mantar " are the same thing; the first letter is capitalised for display. */
function normalise(s: string) {
  const t = s.trim().replace(/\s+/g, ' ');
  return upper(t.charAt(0)) + t.slice(1);
}

interface Props {
  values: string[];
  onChange: (values: string[]) => void;
  onNext: () => void;
}

/** The dislikes question of onboarding. */
export function DislikesStep({ values, onChange, onNext }: Props) {
  const s = useStrings();
  const t = s.onboarding.dislikes;
  return (
    <QuestionStep
      title={t.title}
      subtitle={t.subtitle}
      footer={
        <Button title={values.length ? s.onboarding.nextSelected(values.length) : t.none} trailingIcon="arrow-forward" onPress={onNext} />
      }>
      <DislikesPicker values={values} onChange={onChange} />
    </QuestionStep>
  );
}

/** Quick picks plus a free-text field for anything else (max 15 in total). Also used on the profile screen. */
export function DislikesPicker({ values, onChange }: { values: string[]; onChange: (values: string[]) => void }) {
  const s = useStrings();
  const t = s.onboarding.dislikes;
  const [draft, setDraft] = useState('');
  const keys = new Set(values.map(key));
  const full = values.length >= MAX_DISLIKES;
  const picks = s.profile.dislikeSuggestions.map((label, i) => ({ label, names: namesOf(i) }));
  const custom = values.filter((v) => !picks.some((p) => p.names.includes(key(v))));
  const canAdd = !!draft.trim() && !full;

  const toggle = (item: string, names = [key(item)]) => {
    if (names.some((n) => keys.has(n))) onChange(values.filter((v) => !names.includes(key(v))));
    else if (!full) onChange([...values, item]);
  };

  const add = () => {
    const item = normalise(draft);
    if (!item) return;
    if (!keys.has(key(item)) && !full) onChange([...values, item]);
    setDraft('');
  };

  return (
    <View style={styles.picker}>
      <View style={styles.block}>
        <Text variant="subhead" weight="600" color="textSecondary">
          {t.common}
        </Text>
        <ChipWrap>
          {picks.map((p) => {
            const selected = p.names.some((n) => keys.has(n));
            return (
              <Chip
                key={p.label}
                label={p.label}
                tone="sunken"
                selected={selected}
                icon={selected ? 'checkmark' : undefined}
                disabled={full && !selected}
                onPress={() => toggle(p.label, p.names)}
              />
            );
          })}
          {custom.map((c) => (
            <Chip key={c} label={c} tone="sunken" selected removable onPress={() => toggle(c)} />
          ))}
        </ChipWrap>
      </View>

      <TextField
        label={t.fieldLabel}
        value={draft}
        onChangeText={setDraft}
        editable={!full}
        placeholder={t.placeholder}
        maxLength={30}
        returnKeyType="done"
        submitBehavior="submit"
        onSubmitEditing={add}
        help={full ? t.full(MAX_DISLIKES) : t.count(values.length, MAX_DISLIKES)}
        trailing={<IconButton icon="add" label={t.add} tone="accent" size={40} disabled={!canAdd} onPress={add} />}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  picker: { gap: 24 },
  block: { gap: 12 },
});
