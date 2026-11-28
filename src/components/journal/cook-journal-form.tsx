import { Image } from 'expo-image';
import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import Animated, { FadeIn } from 'react-native-reanimated';

import { updateDraft, useDraftKey, useJournalDraft } from '@/components/journal/draft';
import { NoteSheet } from '@/components/journal/note-sheet';
import { PhotoTile } from '@/components/journal/photo-tile';
import { RatingPicker } from '@/components/journal/rating-picker';
import { Icon } from '@/components/ui/icon';
import { Text } from '@/components/ui/text';
import { Radius } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { useStrings } from '@/i18n';
import { ratingLabel } from '@/lib/journal';
import type { RecipeEntry } from '@/lib/types';

const TILE = 96;

/**
 * "Nasıl oldu?" on the finished page: a verdict, a photo and a note for next time, all optional.
 * The footer saves it ("Günlüğe kaydet"); once saved this turns into a short confirmation.
 */
export function CookJournalForm({ entry }: { entry: RecipeEntry }) {
  const key = useDraftKey(entry.id);
  const draft = useJournalDraft(key);
  const [writing, setWriting] = useState(false);
  const s = useStrings();
  const saving = draft.status === 'saving';

  if (draft.status === 'saved') return <Saved rating={ratingLabel(draft.rating)} note={draft.note.trim()} photoUri={draft.photo?.uri} />;

  return (
    <View style={styles.block}>
      <View style={styles.head}>
        <Text variant="title2" accessibilityRole="header">
          {s.journal.form.howWasIt}
        </Text>
        <Text variant="subhead" color="textSecondary">
          {s.journal.form.hint}
        </Text>
      </View>

      <RatingPicker value={draft.rating} onChange={(rating) => updateDraft(key, { rating })} disabled={saving} />

      <View style={styles.row}>
        <PhotoTile photo={draft.photo} onChange={(photo) => updateDraft(key, { photo })} size={TILE} disabled={saving} />
        <NoteButton note={draft.note.trim()} onPress={() => setWriting(true)} disabled={saving} />
      </View>

      <NoteSheet
        visible={writing}
        title={draft.note.trim() ? s.journal.editNote : s.journal.addNote}
        subtitle={entry.recipe.title}
        initialNote={draft.note}
        submitLabel={s.common.actions.ok}
        onSubmit={({ note }) => {
          updateDraft(key, { note });
          setWriting(false);
        }}
        onClose={() => setWriting(false)}
      />
    </View>
  );
}

/** Looks like a field; opens the note page, where the keyboard has room. */
function NoteButton({ note, onPress, disabled }: { note: string; onPress: () => void; disabled?: boolean }) {
  const { colors } = useTheme();
  const s = useStrings();
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityLabel={note ? s.journal.form.nextTimeNote(note) : s.journal.form.addNextTimeA11y}
      accessibilityHint={note ? s.journal.form.editNoteHint : undefined}
      style={({ pressed }) => [
        styles.note,
        { backgroundColor: pressed ? colors.border : colors.surfaceMuted, opacity: disabled ? 0.5 : 1 },
      ]}>
      {note ? (
        <>
          <Text variant="callout" numberOfLines={3}>
            {note}
          </Text>
          <Text variant="footnote" weight="600" color="accentText">
            {s.common.actions.edit}
          </Text>
        </>
      ) : (
        <>
          <Text variant="callout" weight="600" color="textSecondary">
            {s.journal.form.nextTimeEmpty}
          </Text>
          <Text variant="footnote" color="textTertiary" numberOfLines={2}>
            {s.journal.form.example}
          </Text>
        </>
      )}
    </Pressable>
  );
}

/** The confirmation after saving: what was kept, where it will show up. */
function Saved({ rating, note, photoUri }: { rating?: string; note: string; photoUri?: string }) {
  const { colors } = useTheme();
  const s = useStrings();
  const detail = [rating, note].filter(Boolean).join(' · ');
  return (
    <Animated.View
      entering={FadeIn.duration(240)}
      accessible
      accessibilityLiveRegion="polite"
      accessibilityLabel={[s.journal.form.saved, detail].filter(Boolean).join('. ')}
      style={[styles.saved, { backgroundColor: colors.surfaceMuted }]}>
      <Icon name="checkmark-circle" size={22} color={colors.success} />
      <View style={styles.savedTexts}>
        <Text variant="headline">{s.journal.form.saved}</Text>
        <Text variant="subhead" color="textSecondary" numberOfLines={2}>
          {detail || s.journal.form.savedWhere}
        </Text>
      </View>
      {photoUri ? <Image source={photoUri} style={styles.savedPhoto} contentFit="cover" /> : null}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  block: { alignSelf: 'stretch', gap: 14 },
  head: { gap: 4 },
  row: { flexDirection: 'row', gap: 10 },
  note: { flex: 1, minHeight: TILE, borderRadius: Radius.md, paddingHorizontal: 14, paddingVertical: 12, gap: 4, justifyContent: 'space-between' },
  saved: { alignSelf: 'stretch', flexDirection: 'row', alignItems: 'center', gap: 12, padding: 16, borderRadius: Radius.lg },
  savedTexts: { flex: 1, gap: 2 },
  savedPhoto: { width: 52, height: 52, borderRadius: Radius.sm },
});
