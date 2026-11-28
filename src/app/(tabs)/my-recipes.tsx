import { router } from 'expo-router';
import { useState } from 'react';

import { PageHeader } from '@/components/browse/page-header';
import { RecipeFeed } from '@/components/recipe/recipe-feed';
import { Button } from '@/components/ui/button';
import { SheetLayout } from '@/components/ui/layout';
import { SearchField } from '@/components/ui/search-field';
import { SegmentedControl } from '@/components/ui/segmented-control';
import { useDebounced } from '@/hooks/use-debounced';
import { useStrings } from '@/i18n';
import { useSearchTracking } from '@/lib/analytics';
import { useMe } from '@/lib/queries';

type Tab = 'ai' | 'saved';

/**
 * "Tariflerim" tab, in two parts: recipes saved from Instagram ("Kaydettiklerim") and the ones
 * prepared from what the user had ("Hazırladıklarım").
 */
export default function MyRecipesScreen() {
  const s = useStrings();
  const t = s.browse.myRecipes;
  const me = useMe().data;
  const [tab, setTab] = useState<Tab>('saved');
  const [query, setQuery] = useState('');
  const q = useDebounced(query.trim(), 300);
  useSearchTracking(query, 'my_recipes', { list: tab });

  const empty = q
    ? {
        icon: 'search' as const,
        title: s.browse.noRecipeFound,
        message: tab === 'ai' ? t.noMatchMade : t.noMatchSaved,
        action: <Button title={s.browse.ui.clearSearch} variant="secondary" onPress={() => setQuery('')} />,
      }
    : tab === 'ai'
      ? {
          icon: 'basket-outline' as const,
          title: t.emptyMadeTitle,
          message: t.emptyMadeMessage,
          action: <Button title={s.browse.whatIHave} onPress={() => router.push('/chef')} />,
        }
      : {
          icon: 'bookmark-outline' as const,
          title: t.emptySavedTitle,
          message: t.emptySavedMessage,
          action: <Button title={s.browse.addFromVideo} onPress={() => router.push('/add')} />,
        };

  return (
    <SheetLayout
      header={
        <PageHeader title={t.title} subtitle={me?.recipeCount ? t.subtitleCount(me.recipeCount) : t.subtitle}>
          <SegmentedControl
            label={t.sectionLabel}
            tone="raised"
            segments={[
              { value: 'saved' as Tab, label: t.saved },
              { value: 'ai' as Tab, label: t.made },
            ]}
            value={tab}
            onChange={setTab}
          />
          <SearchField value={query} onChangeText={setQuery} placeholder={tab === 'ai' ? t.searchMade : t.searchSaved} tone="raised" />
        </PageHeader>
      }>
      <RecipeFeed key={tab} params={{ scope: 'mine', origin: tab, q: q || undefined }} empty={empty} placement="tab" />
    </SheetLayout>
  );
}
