import type tr from '../tr/tour';

const en: typeof tr = {
  closeHint: 'Closes the tour',
  page: (page, count) => `Page ${page} of ${count}`,

  art: {
    pantry: {
      title: 'What you have',
      count: '3 ingredients',
      items: ['Zucchini', 'Eggs', 'Feta'],
      recipe: 'Eggs on Cheesy Zucchini',
      meta: '30 min · Serves 2 · Easy',
      tag: 'Fits your allergies',
    },
    video: {
      recipe: 'Baked Meatballs with Vegetables',
      ingredients: [
        ['Ground beef', '500 g'],
        ['Potatoes', '2'],
        ['Onion', '1'],
      ],
      meta: '6 steps · 45 min',
    },
    chef: {
      ask: 'Show me recipes from Zeynep’s Kitchen',
      name: 'Zeynep’s Kitchen',
      initials: 'ZK',
      count: '24 recipes',
      recipes: [
        { title: 'Oven-Baked Chicken Thighs', meta: '50 min · Serves 4' },
        { title: 'Roasted Pepper Pasta', meta: '25 min · Serves 2' },
      ],
    },
    cook: {
      step: 'Step 3 / 6',
      section: 'Sauce',
      text: 'Simmer the sauce on low heat for 12 minutes.',
      alarm: 'An alarm rings when time is up',
    },
    book: {
      recipes: [
        { title: 'Chicken Tikka Masala', meta: '40 min · Serves 4' },
        { title: 'Lemon Avocado Toast', meta: '10 min · Serves 1' },
      ],
      question: 'What can I use instead of cream?',
      answer: 'Strained yogurt works; stir it in off the heat.',
    },
  },
};

export default en;
