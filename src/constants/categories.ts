import type { IconName } from '@/components/ui/icon';
import { strings } from '@/i18n';
import type { Category } from '@/lib/types';

/**
 * Every category, in the order cooks usually look for them. Chips show the label only; the Home
 * tiles add the outline icon in a neutral well (never emoji or colored clip-art). The labels are
 * read from the app's language each time they are used.
 */
export const CATEGORIES: { value: Category; label: string; icon: IconName }[] = [
  { value: 'main', get label() { return strings().common.category.main; }, icon: 'restaurant-outline' },
  { value: 'soup', get label() { return strings().common.category.soup; }, icon: 'flame-outline' },
  { value: 'breakfast', get label() { return strings().common.category.breakfast; }, icon: 'egg-outline' },
  { value: 'dessert', get label() { return strings().common.category.dessert; }, icon: 'ice-cream-outline' },
  { value: 'salad', get label() { return strings().common.category.salad; }, icon: 'leaf-outline' },
  { value: 'pasta', get label() { return strings().common.category.pasta; }, icon: 'layers-outline' },
  { value: 'rice', get label() { return strings().common.category.rice; }, icon: 'disc-outline' },
  { value: 'pastry', get label() { return strings().common.category.pastry; }, icon: 'pizza-outline' },
  { value: 'appetizer', get label() { return strings().common.category.appetizer; }, icon: 'grid-outline' },
  { value: 'snack', get label() { return strings().common.category.snack; }, icon: 'fast-food-outline' },
  { value: 'drink', get label() { return strings().common.category.drink; }, icon: 'cafe-outline' },
  { value: 'side', get label() { return strings().common.category.side; }, icon: 'nutrition-outline' },
  { value: 'bread', get label() { return strings().common.category.bread; }, icon: 'storefront-outline' },
  { value: 'sauce', get label() { return strings().common.category.sauce; }, icon: 'water-outline' },
  { value: 'other', get label() { return strings().common.category.other; }, icon: 'ellipsis-horizontal-outline' },
];

export function categoryLabel(category: Category): string {
  return CATEGORIES.find((c) => c.value === category)?.label ?? strings().common.category.other;
}

export function categoryIcon(category: Category): IconName {
  return CATEGORIES.find((c) => c.value === category)?.icon ?? 'ellipsis-horizontal-outline';
}

/** Quick filters that work across categories ("30 dk altı", "Kolay", "Vejetaryen"). */
export type QuickFilter = 'quick' | 'easy' | 'vegetarian';

export const QUICK_FILTERS: { value: QuickFilter; label: string }[] = [
  { value: 'quick', get label() { return strings().common.quickFilter.quick; } },
  { value: 'easy', get label() { return strings().common.quickFilter.easy; } },
  { value: 'vegetarian', get label() { return strings().common.quickFilter.vegetarian; } },
];
