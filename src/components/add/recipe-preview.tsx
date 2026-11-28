import { RecipeImage } from '@/components/recipe/recipe-image';
import { StyleSheet, View } from 'react-native';

import { MetaPills } from '@/components/recipe/meta-pills';
import { Card } from '@/components/ui/card';
import { Tag } from '@/components/ui/tag';
import { Text } from '@/components/ui/text';
import { Radius } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { recipeLang, useStrings } from '@/i18n';
import { capitalize, formatAmount, ingredientCount } from '@/lib/format';
import type { Recipe } from '@/lib/types';

const PREVIEW_COUNT = 6;

/** What the recipe will look like, shown before saving. */
export function RecipePreview({ recipe, imageUrl }: { recipe: Recipe; imageUrl?: string }) {
  const { colors } = useTheme();
  const s = useStrings();
  const t = s.add.result;
  const lang = recipeLang(recipe);
  const ingredients = recipe.ingredient_groups.flatMap((g) => g.ingredients);
  const total = ingredientCount(recipe);
  const rest = total - PREVIEW_COUNT;
  const steps = recipe.steps.length;

  return (
    <View style={styles.wrap}>
      {imageUrl ? <RecipeImage uri={imageUrl} style={styles.image} placeholderSize={64} transition={200} /> : null}

      <View style={styles.head}>
        <Tag label={t.ready} icon="checkmark-circle" tone="success" />
        <Text variant="display" accessibilityRole="header">
          {recipe.title}
        </Text>
      </View>

      <MetaPills recipe={recipe} />

      <Card
        title={t.ingredients}
        right={
          <Text variant="subhead" color="textTertiary">
            {s.common.words.ingredients(total)}
          </Text>
        }>
        <View>
          {ingredients.slice(0, PREVIEW_COUNT).map((ing, i) => (
            <View key={i} style={[styles.row, i === 0 ? styles.firstRow : { borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: colors.border }]}>
              <Text variant="callout" weight={ing.quantity != null ? '700' : '400'} style={styles.amount} numberOfLines={1}>
                {formatAmount(ing, lang)}
              </Text>
              <Text variant="callout" style={styles.flex} numberOfLines={2}>
                {capitalize(ing.name, lang)}
              </Text>
            </View>
          ))}
        </View>
        {rest > 0 ? (
          <Text variant="subhead" color="textSecondary">
            {t.andMore(rest)}
          </Text>
        ) : null}
      </Card>

      {steps > 0 ? (
        <Text variant="subhead" color="textSecondary" style={styles.note}>
          {t.stepsNote(steps)}
        </Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: 18 },
  image: { height: 200, borderRadius: Radius.xl },
  head: { gap: 10 },
  row: { flexDirection: 'row', alignItems: 'flex-start', gap: 12, paddingVertical: 10 },
  firstRow: { paddingTop: 0 },
  amount: { width: 96 },
  flex: { flex: 1 },
  note: { paddingHorizontal: 4 },
});
