import type tr from '../tr/home';

const en: typeof tr = {
  greeting: {
    night: 'Good night',
    morning: 'Good morning',
    day: 'Good afternoon',
    evening: 'Good evening',
    withName: (greeting, name) => `${greeting}, ${name}`,
    profileLabel: (hello) => `${hello}. Profile`,
  },
  notifications: 'Notifications',

  empty: {
    title: 'No recipes yet',
    message: 'Start by adding a cooking video you like from Instagram or YouTube.',
  },

  sections: {
    featured: 'Featured',
    recent: 'Recently added',
    categories: 'Categories',
    creators: 'Accounts',
    creatorsHint: 'The accounts your recipes come from',
  },

  assistant: {
    openLabel: 'Open the AI Chef chat',
    overline: 'AI CHEF',
    title: 'What shall we cook?',
    backToChat: 'Back to chat',
    writeLabel: 'Write to AI Chef',
    voiceLabel: 'Ask by voice',
  },

  reel: {
    label: 'From video to recipe. Paste an Instagram or YouTube video link and get its recipe.',
    title: 'From video to recipe',
    subtitle: 'Paste a Reels link, get a recipe',
    pasteLabel: 'Paste the link you copied',
  },

  category: {
    label: (name, n) => (n === 1 ? `${name}, 1 recipe` : `${name}, ${n} recipes`),
    hint: 'Shows the recipes in this category',
  },
  creatorLabel: (name, n) => (n === 1 ? `${name}, 1 recipe` : `${name}, ${n} recipes`),

  generation: {
    preparingMany: (n) => `${n} recipes are on their way`,
    willNotify: 'We’ll let you know when it’s ready',
  },

  kitchen: {
    buildPantry: 'Set up your pantry',
    buildPantryHint: 'Add what you have at home and see what you can cook tonight',
    pantry: 'My Pantry',
    shopping: 'Shopping list',
    shoppingItems: (n) => (n === 1 ? '1 item' : `${n} items`),
    shoppingEmpty: 'Empty',
    tonight: 'What you can cook tonight',
    tonightHint: 'From your pantry, with one thing missing at most',
  },
};

export default en;
