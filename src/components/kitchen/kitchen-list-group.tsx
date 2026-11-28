import { router } from 'expo-router';

import { ListGroup, ListRow } from '@/components/ui/list';
import { useStrings } from '@/i18n';
import { usePantry, useShopping } from '@/lib/kitchen';

/** "Mutfağım" in the Profil tab: the ways into "Dolabım" and the shopping list, with their counts. */
export function KitchenListGroup() {
  const s = useStrings();
  const t = s.kitchen;
  const pantry = usePantry().data;
  const shopping = useShopping().data;
  const left = shopping ? shopping.count - shopping.checked : 0;
  return (
    <ListGroup title={t.group.title}>
      <ListRow
        first
        icon="file-tray-stacked-outline"
        title={t.pantry.title}
        subtitle={t.group.pantryHint}
        value={pantry ? s.common.words.ingredients(pantry.count) : undefined}
        onPress={() => router.push('/pantry')}
      />
      <ListRow
        icon="cart-outline"
        title={t.shopping.title}
        subtitle={t.group.shoppingHint}
        value={shopping ? (left > 0 ? t.group.items(left) : t.group.empty) : undefined}
        onPress={() => router.push('/shopping')}
      />
    </ListGroup>
  );
}
