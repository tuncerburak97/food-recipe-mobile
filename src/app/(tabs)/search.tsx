import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { StyleSheet } from 'react-native';

import { PageHeader } from '@/components/browse/page-header';
import { CategoryChips } from '@/components/home/category-chips';
import { RecipeFeed } from '@/components/recipe/recipe-feed';
import { Button } from '@/components/ui/button';
import { Chip, ChipRow } from '@/components/ui/chip';
import { SheetLayout } from '@/components/ui/layout';
import { SearchField } from '@/components/ui/search-field';
import { QUICK_FILTERS, type QuickFilter } from '@/constants/categories';
import { useDebounced } from '@/hooks/use-debounced';
import { useStrings } from '@/i18n';
import { useSearchTracking } from '@/lib/analytics';
import type { FeedParams } from '@/lib/api';
import { useCategories } from '@/lib/queries';
import type { Category } from '@/lib/types';

/** Search tab: every recipe, searchable by name / ingredient / person / Instagram account, filterable by category. */
export default function SearchScreen() {
  const s = useStrings();
  const t = s.browse.search;
  const params = useLocalSearchParams<{ category?: Category }>();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<Category | 'all'>(params.category ?? 'all');
  const [filters, setFilters] = useState<QuickFilter[]>([]);
  const q = useDebounced(query.trim(), 300);
  useSearchTracking(query, 'all_recipes', { category: category === 'all' ? undefined : category, filters });
  const counts = useCategories().data;

  // Opening Search from a category tile on Home selects that category, also when the tab is already open.
  const [lastParam, setLastParam] = useState(params.category);
  if (params.category !== lastParam) {
    setLastParam(params.category);
    if (params.category) setCategory(params.category);
  }

  const toggle = (f: QuickFilter) => setFilters((prev) => (prev.includes(f) ? prev.filter((x) => x !== f) : [...prev, f]));
  const filtered = category !== 'all' || filters.length > 0;
  const clear = () => {
    setQuery('');
    setCategory('all');
    setFilters([]);
  };

  const feed: FeedParams = {
    scope: 'all',
    q: q || undefined,
    category: category === 'all' ? undefined : category,
    maxMinutes: filters.includes('quick') ? 30 : undefined,
    difficulty: filters.includes('easy') ? 'easy' : undefined,
    dietary: filters.includes('vegetarian') ? 'vegetarian' : undefined,
  };

  const empty =
    q || filtered
      ? {
          icon: 'search' as const,
          title: s.browse.noRecipeFound,
          message: filtered ? t.noMatchFiltered : t.noMatch,
          action: <Button title={filtered ? t.clearFilters : s.browse.ui.clearSearch} variant="secondary" onPress={clear} />,
        }
      : {
          icon: 'book-outline' as const,
          title: t.emptyTitle,
          message: t.emptyMessage,
          action: <Button title={s.browse.addFromVideo} onPress={() => router.push('/add')} />,
        };

  return (
    <SheetLayout
      header={
        <PageHeader title={t.title} subtitle={counts?.total ? t.subtitleCount(counts.total) : t.subtitle}>
          <SearchField value={query} onChangeText={setQuery} placeholder={t.placeholder} tone="prominent" />
          {query.trim().length >= 2 ? (
            // The same words, asked to the assistant: it also understands "sütsüz", "20 dakikalık"...
            <Chip
              label={t.askChef(query.trim())}
              icon="sparkles-outline"
              kind="button"
              onPress={() => router.push({ pathname: '/agent', params: { q: query.trim() } })}
              style={styles.ask}
            />
          ) : null}
          <CategoryChips value={category} onChange={setCategory} counts={counts?.items} total={counts?.total} />
          <ChipRow>
            {QUICK_FILTERS.map((f) => {
              const on = filters.includes(f.value);
              return <Chip key={f.value} label={f.label} icon={on ? 'checkmark' : undefined} selected={on} onPress={() => toggle(f.value)} />;
            })}
          </ChipRow>
        </PageHeader>
      }>
      <RecipeFeed params={feed} empty={empty} placement="tab" />
    </SheetLayout>
  );
}

const styles = StyleSheet.create({
  ask: { alignSelf: 'flex-start' },
});
