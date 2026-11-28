import { router } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';

import { RecipeImage } from '@/components/recipe/recipe-image';
import { CreatorLine } from '@/components/recipe/creator-line';
import { Tag } from '@/components/ui/tag';
import { Text } from '@/components/ui/text';
import { Radius, ScreenPadding } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { useStrings } from '@/i18n';
import { CATEGORY_LABELS, formatMinutes, servingsText, totalMinutes, upperTr } from '@/lib/format';
import { useKitchenBadge } from '@/lib/kitchen';
import type { RecipeEntry } from '@/lib/types';

/** Side of the square photo in a recipe row (the skeleton uses it too). */
export const RECIPE_ROW_PHOTO = 80;

/**
 * A recipe as one row of a list on the white sheet (search, Tariflerim, an account): the photo,
 * the category, the name, time and servings, and where it is from. Rows are separated by hairlines
 * drawn by the list. With a pantry, "Hepsi evde" / "1 eksik" sits at the end of the source line,
 * pulled into the line's height so rows keep the same size.
 */
export function RecipeListCard({ entry, mine }: { entry: RecipeEntry; mine?: boolean }) {
  const { colors } = useTheme();
  const s = useStrings();
  const { recipe } = entry;
  const minutes = totalMinutes(recipe);
  const category = CATEGORY_LABELS[recipe.category];
  const facts = [minutes != null ? formatMinutes(minutes) : null, servingsText(recipe), mine && entry.source ? s.recipe.inMyRecipes : null]
    .filter(Boolean)
    .join(' · ');
  const from = entry.origin === 'ai' ? s.recipe.madeForYouLine : entry.source ? `@${entry.source.ownerUsername}` : null;
  const badge = useKitchenBadge(entry.id);

  return (
    <Pressable
      onPress={() => router.push(`/recipe/${entry.id}`)}
      accessibilityRole="button"
      accessibilityLabel={[recipe.title, category, facts, from, badge?.label].filter(Boolean).join(', ')}
      accessibilityHint={s.browse.openRecipeHint}
      style={({ pressed }) => [styles.row, pressed && { backgroundColor: colors.surfaceMuted }]}>
      <View style={[styles.photo, { backgroundColor: colors.peach }]}>
        <RecipeImage uri={entry.imageUrl} style={StyleSheet.absoluteFill} placeholderSize={30} recyclingKey={entry.id} />
      </View>
      <View style={styles.body}>
        <Text variant="overline" color="textTertiary" numberOfLines={1}>
          {upperTr(category)}
        </Text>
        <Text variant="title3" numberOfLines={2}>
          {recipe.title}
        </Text>
        {facts ? (
          <Text variant="footnote" color="textSecondary" numberOfLines={1}>
            {facts}
          </Text>
        ) : null}
        <View style={styles.creator}>
          <View style={styles.flex}>
            <CreatorLine entry={entry} />
          </View>
          {badge ? <Tag label={badge.label} tone={badge.tone} style={styles.badge} /> : null}
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 14, paddingHorizontal: ScreenPadding, paddingVertical: 14 },
  photo: { width: RECIPE_ROW_PHOTO, height: RECIPE_ROW_PHOTO, borderRadius: Radius.md, overflow: 'hidden' },
  body: { flex: 1, gap: 3 },
  creator: { marginTop: 3, flexDirection: 'row', alignItems: 'center', gap: 8 },
  flex: { flex: 1 },
  // 24 pt tag in an 18 pt line: the extra height overlaps the row padding instead of growing the row.
  badge: { marginVertical: -3 },
});
