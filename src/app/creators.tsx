import { router } from 'expo-router';
import { useState } from 'react';
import { FlatList, RefreshControl, StyleSheet } from 'react-native';

import { PageHeader } from '@/components/browse/page-header';
import { RowSkeleton } from '@/components/browse/row-skeleton';
import { ListLabel, RowDivider, useListBottomPadding } from '@/components/browse/sheet-list';
import { CreatorRow } from '@/components/creator/creator-row';
import { Button } from '@/components/ui/button';
import { EmptyState, ErrorState } from '@/components/ui/empty-state';
import { SheetLayout } from '@/components/ui/layout';
import { SearchField } from '@/components/ui/search-field';
import { useDebounced } from '@/hooks/use-debounced';
import { useSearchTracking } from '@/lib/analytics';
import { useTheme } from '@/hooks/use-theme';
import { useStrings } from '@/i18n';
import { describeError } from '@/lib/api';
import { useCreators } from '@/lib/queries';

/** "Hesaplar": the Instagram accounts the recipes came from, the one with the most recipes first. */
export default function CreatorsScreen() {
  const { colors } = useTheme();
  const s = useStrings();
  const t = s.browse.creators;
  const bottom = useListBottomPadding('stack');
  const [query, setQuery] = useState('');
  const q = useDebounced(query.trim(), 300);
  useSearchTracking(query, 'creators');
  const creators = useCreators(q || undefined);
  const items = creators.data ?? [];

  let empty;
  if (creators.isPending) empty = <RowSkeleton count={7} trailing />;
  else if (creators.isError) {
    const err = describeError(creators.error);
    empty = <ErrorState title={err.title} message={err.message} onRetry={() => void creators.refetch()} retrying={creators.isRefetching} />;
  } else if (q) {
    empty = (
      <EmptyState icon="search" title={t.notFoundTitle} message={t.notFoundMessage}>
        <Button title={s.browse.ui.clearSearch} variant="secondary" onPress={() => setQuery('')} />
      </EmptyState>
    );
  } else {
    empty = (
      <EmptyState icon="people-outline" title={t.emptyTitle} message={t.emptyMessage}>
        <Button title={s.browse.addFromVideo} onPress={() => router.push('/add')} />
      </EmptyState>
    );
  }

  const subtitle = items.length > 0 && !q ? t.subtitleCount(items.length) : t.subtitle;

  return (
    <SheetLayout
      header={
        <PageHeader back title={t.title} subtitle={subtitle}>
          <SearchField value={query} onChangeText={setQuery} placeholder={t.searchPlaceholder} tone="raised" />
        </PageHeader>
      }>
      <FlatList
        data={items}
        keyExtractor={(c) => c.username}
        renderItem={({ item, index }) => <CreatorRow creator={item} rank={q ? undefined : index + 1} />}
        ItemSeparatorComponent={RowDivider}
        ListHeaderComponent={items.length > 0 ? <ListLabel first label={q ? t.results : t.mostFirst} /> : undefined}
        ListEmptyComponent={empty}
        refreshControl={
          <RefreshControl
            refreshing={creators.isRefetching && !creators.isError}
            onRefresh={() => void creators.refetch()}
            tintColor={colors.textSecondary}
            colors={[colors.accent]}
            progressBackgroundColor={colors.surface}
          />
        }
        keyboardDismissMode="on-drag"
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={[styles.content, { paddingBottom: bottom }]}
      />
    </SheetLayout>
  );
}

const styles = StyleSheet.create({
  content: { flexGrow: 1, paddingTop: 6 },
});
