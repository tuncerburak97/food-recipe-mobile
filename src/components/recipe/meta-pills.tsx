import { StyleSheet, View } from 'react-native';

import { Icon, type IconName } from '@/components/ui/icon';
import { Text } from '@/components/ui/text';
import { Radius } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { useStrings } from '@/i18n';
import { CATEGORY_LABELS, difficultyLabel, formatMinutes, isEstimated, servingsText, totalMinutes, upperTr } from '@/lib/format';
import type { Recipe } from '@/lib/types';

/** "4 kişilik" -> "4", "Serves 4" -> "4": the cell's own label already says what the number is. */
function bareServings(text: string, phrase: (n: string) => string): string {
  const [before, after] = phrase('\u0000').split('\u0000');
  let out = text;
  if (before && out.startsWith(before)) out = out.slice(before.length);
  if (after && out.endsWith(after)) out = out.slice(0, -after.length);
  return out;
}

/**
 * The recipe's key facts in one bordered strip: SÜRE · ZORLUK · KİŞİ · MUTFAK, each a small label
 * over its value. "≈" marks values estimated because the source did not say them.
 */
export function MetaLine({ recipe }: { recipe: Recipe }) {
  const { colors } = useTheme();
  const s = useStrings();
  const t = s.recipe.meta;
  const minutes = totalMinutes(recipe);
  const servings = servingsText(recipe);
  const difficulty = difficultyLabel(recipe);
  const items: { label: string; value: string }[] = [];
  if (minutes != null) items.push({ label: t.time, value: `${isEstimated(recipe, 'total_minutes') ? '≈ ' : ''}${formatMinutes(minutes)}` });
  if (difficulty) items.push({ label: t.difficulty, value: difficulty });
  if (servings) items.push({ label: t.servings, value: `${isEstimated(recipe, 'servings') ? '≈ ' : ''}${bareServings(servings, s.common.format.servings)}` });
  if (recipe.cuisine) items.push({ label: t.cuisine, value: recipe.cuisine });
  else if (items.length < 2) items.push({ label: t.kind, value: CATEGORY_LABELS[recipe.category] });

  return (
    <View style={[styles.strip, { borderColor: colors.border, backgroundColor: colors.surface }]}>
      {items.map((it, i) => (
        <View
          key={it.label}
          accessible
          accessibilityLabel={`${it.label}: ${it.value}`}
          style={[styles.cell, i > 0 && { borderLeftWidth: StyleSheet.hairlineWidth, borderLeftColor: colors.border }]}>
          <Text variant="overline" color="textTertiary" numberOfLines={1}>
            {upperTr(it.label)}
          </Text>
          <Text variant="headline" numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.75}>
            {it.value}
          </Text>
        </View>
      ))}
    </View>
  );
}

/** Small neutral label with an icon (cooking hints, previews). */
export function Pill({ icon, label }: { icon: IconName; label: string }) {
  const { colors } = useTheme();
  return (
    <View style={[styles.pill, { backgroundColor: colors.surfaceMuted }]}>
      <Icon name={icon} size={14} color={colors.textSecondary} />
      <Text variant="footnote" weight="600" color="textSecondary">
        {label}
      </Text>
    </View>
  );
}

/** Backwards-compatible name for previews: the same facts as MetaLine. */
export const MetaPills = MetaLine;

const styles = StyleSheet.create({
  strip: { flexDirection: 'row', borderWidth: StyleSheet.hairlineWidth, borderRadius: Radius.lg, paddingVertical: 14 },
  cell: { flexGrow: 1, flexShrink: 1, flexBasis: 'auto', gap: 4, paddingHorizontal: 12 },
  pill: { flexDirection: 'row', alignItems: 'center', gap: 6, height: 30, paddingHorizontal: 12, borderRadius: Radius.pill, alignSelf: 'flex-start' },
});
