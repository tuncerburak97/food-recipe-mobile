import type tr from '../tr/kitchen';

const items = (n: number) => (n === 1 ? '1 item' : `${n} items`);

const en: typeof tr = {
  group: {
    title: 'My Kitchen',
    pantryHint: 'What you have at home',
    shoppingHint: 'What your recipes are missing',
    items,
    empty: 'Empty',
  },

  badge: {
    allHome: 'All at home',
    missing: (n) => `${n} missing`,
  },

  pantry: {
    title: 'My Pantry',
    subtitle: (n) => `${n === 1 ? '1 ingredient. We use it' : `${n} ingredients. We use them`} to show what each recipe is missing.`,
    subtitleEmpty: 'Add what you have at home and we’ll show what each recipe is missing.',
    addLabel: 'Add to your pantry',
    placeholder: 'e.g. tomatoes, yogurt, ground beef',
    help: 'Separate several items with commas.',
    alreadyThere: 'These are already in your pantry',
    removed: (name) => `${name} removed`,
    emptyTitle: 'Your pantry is empty',
    emptyMessage: 'Type what you have at home or pick from below. We’ll show what each recipe is missing and what you can cook tonight.',
    quickAdd: 'Quick add',
    // What an English-speaking cook usually has at home, not a translation of the Turkish list.
    picks: [
      'Eggs',
      'Tomatoes',
      'Onions',
      'Potatoes',
      'Chicken',
      'Ground beef',
      'Cheese',
      'Butter',
      'Pasta',
      'Rice',
      'Bell peppers',
      'Carrots',
      'Spinach',
      'Beans',
      'Chickpeas',
      'Broccoli',
      'Mushrooms',
      'Lemons',
      'Garlic',
      'Canned tuna',
      'Bread',
      'Flour',
      'Milk',
      'Bananas',
    ],
    cookHint: 'Let’s make you a recipe from what’s in your pantry',
    cook: 'Cook from my pantry',
  },

  shopping: {
    title: 'Shopping list',
    subtitleEmpty: 'Whatever your recipes are missing gathers here.',
    toBuy: (n) => `${items(n)} to buy`,
    toBuyAndBought: (left, bought) => `${left} to buy · ${bought} bought`,
    share: 'Share list',
    addLabel: 'Add to list',
    placeholder: 'e.g. bread, milk, parsley',
    help: 'Separate several items with commas.',
    removed: (name) => `${name} removed from the list`,
    removeLabel: (name) => `${name}, remove from list`,
    moved: (n) => `${items(n)} added to your pantry`,
    copiedTitle: 'List copied',
    copiedMessage: 'Paste it wherever you like.',
    emptyTitle: 'Your list is empty',
    emptyMessage: 'Add what a recipe is missing here with one tap, or type above to add something.',
    browse: 'Browse my recipes',
    moveHint: (n) => `${items(n)} will leave the list and go to My Pantry`,
    move: 'Add bought items to pantry',
    forRecipe: (title) => `For ${title}`,
    forRecipes: (title, more) => `For ${title} and ${more === 1 ? '1 more recipe' : `${more} more recipes`}`,
  },
};

export default en;
