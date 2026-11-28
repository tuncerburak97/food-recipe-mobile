import type tr from '../tr/chef';

const en: typeof tr = {
  flow: 'Recipe from what I have',
  create: 'Create my recipe',

  headings: {
    ingredients: { title: 'What do you have?', subtitle: 'Type or pick below. No need to list basics like salt, oil and water.' },
    meal: { title: 'Which meal is it for?', subtitle: 'We’ll shape the recipe around the meal.' },
    taste: { title: 'Sweet or savory?', subtitle: 'Which one are you in the mood for?' },
    goal: { title: 'What should this recipe be like?', subtitle: 'On a diet, training, or just for pleasure: we’ll make it fit you.' },
    mood: { title: 'What are you craving?', subtitle: 'A recipe to match today’s mood.' },
    amount: { title: 'How many people, how much time?', subtitle: 'We’ll set the amounts, steps and effort to match.' },
    extras: { title: 'One last thing', subtitle: 'Two more quick questions. You can leave the note empty.' },
  },

  summary: {
    selected: (n) => (n === 1 ? '1 ingredient selected' : `${n} ingredients selected`),
    needOne: 'Add at least one ingredient to continue',
    willNotify: 'We’ll let you know when the recipe is ready.',
  },
  started: { title: 'Your recipe is on its way', message: 'We’ll let you know when it’s ready. You can keep using the app meanwhile.' },

  ingredients: {
    inputLabel: 'Type an ingredient',
    placeholder: 'e.g. chicken, zucchini, yogurt',
    help: 'Separate several with commas.',
    add: 'Add ingredient',
    fromPantry: (n) => `Add from My Pantry · ${n}`,
    pantryAdded: 'Pantry items added',
    pantryHint: 'Adds the ingredients in My Pantry to the list',
    quickPick: 'Quick picks',
    yours: (n) => `You added · ${n}`,
  },

  picks: [
    'Eggs',
    'Tomatoes',
    'Onions',
    'Potatoes',
    'Chicken',
    'Ground beef',
    'Cheese',
    'Yogurt',
    'Pasta',
    'Rice',
    'Peppers',
    'Zucchini',
    'Spinach',
    'Lentils',
    'Chickpeas',
    'Carrots',
    'Mushrooms',
    'Lemon',
    'Garlic',
    'Tuna',
    'Bread',
    'Flour',
    'Milk',
    'Bananas',
  ],

  meals: {
    breakfast: 'Breakfast',
    lunch: 'Lunch',
    dinner: 'Dinner',
    snack: 'Snack',
    dessert: 'Dessert',
    any: 'Any meal',
  },
  tastes: {
    savory: { label: 'Savory', hint: 'Meals, breakfast dishes, snacks' },
    sweet: { label: 'Sweet', hint: 'Desserts, sweet breakfasts, treats' },
    any: { label: 'Either' },
  },
  goals: {
    indulgent: { label: 'A treat', hint: 'Flavor first, I want to spoil myself' },
    balanced: { label: 'Balanced', hint: 'A healthy plate for every day' },
    light: { label: 'Light, low calorie', hint: 'I’m on a diet or watching my calories' },
    high_protein: { label: 'High protein', hint: 'I work out, protein matters' },
    any: { label: 'No preference' },
  },
  calories: {
    title: 'Max per serving',
    about: (kcal) => `≈ ${kcal} kcal`,
    none: 'No limit',
  },
  moods: {
    hearty: { label: 'Filling', hint: 'I’m really hungry' },
    comfort: { label: 'Comforting', hint: 'Like home cooking' },
    light: { label: 'Fresh', hint: 'Nothing heavy' },
    surprise: { label: 'Surprise me', hint: 'Something I wouldn’t think of' },
    any: { label: 'No preference' },
  },
  servings: {
    title: 'How many servings?',
    hint: 'Amounts are set to match',
    unit: (n) => (n === 1 ? 'serving' : 'servings'),
    suffix: (n) => (n === 1 ? 'person' : 'people'),
  },
  time: {
    title: 'How much time do you have?',
    any: 'Any',
  },
  efforts: {
    title: 'How much effort?',
    quick: { label: 'Very easy', hint: 'Few steps, few dishes' },
    normal: { label: 'Normal' },
    project: { label: 'Up for a project', hint: 'I want to spend time in the kitchen today' },
  },
  pantryModes: {
    title: 'Can missing ingredients be added?',
    strict: { label: 'Only these', hint: 'Nothing added but salt, oil and spices' },
    flexible: { label: 'A few basics can be added', hint: '1–3 things like onion, garlic, tomato paste' },
    shopping: { label: 'I can stop by the store', hint: 'I’ll buy a few things for flavor' },
  },
  note: {
    label: 'A note to add (optional)',
    placeholder: 'e.g. one pan only, kids will eat too',
    quickAdd: 'Quick add',
    ideas: ['One pan only', 'Few dishes', 'Kids will eat too', 'Guests are coming', 'Leftovers for tomorrow', 'I’m on a diet'],
  },
};

export default en;
