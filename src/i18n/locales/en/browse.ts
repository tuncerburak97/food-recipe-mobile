import type tr from '../tr/browse';

const en: typeof tr = {
  tabs: {
    home: 'Home',
    search: 'Search',
    myRecipes: 'My recipes',
    profile: 'Profile',
    add: 'Add',
    addLabel: 'Add a recipe',
    addHint: 'Adds a recipe from what you have or from a video',
  },

  ui: {
    loading: 'Loading',
    searchPlaceholder: 'Search recipes or ingredients',
    clearSearch: 'Clear search',
    chipRemove: (label) => `${label}, remove`,
    badgeNew: (label, n) => `${label}, ${n} new`,
    previousStep: 'Previous step',
    step: (step, total) => `Step ${step}/${total}`,
    stepSpoken: (step, total) => `Step ${step} of ${total}`,
    stepCompleted: 'done',
  },

  jobs: {
    ready: 'Your recipe is ready',
    preparing: 'Your recipe is on its way',
    failed: 'We couldn’t make the recipe',
    willNotify: 'We’ll let you know when it’s ready.',
    open: 'Open',
    see: 'View',
  },

  addFromVideo: 'Add from a video',
  whatIHave: 'What do I have?',
  noRecipeFound: 'No recipes found',
  openRecipeHint: 'Opens the recipe',

  search: {
    title: 'Find a recipe',
    subtitle: 'Search by dish, ingredient or account',
    subtitleCount: (n) => (n === 1 ? 'Search 1 recipe' : `Search ${n} recipes`),
    placeholder: 'Search dishes, ingredients or @accounts',
    askChef: (query) => `Ask AI Chef about “${query}”`,
    allCategories: 'All',
    noMatch: 'Try another word or ingredient.',
    noMatchFiltered: 'Try another word or remove the filters.',
    clearFilters: 'Clear filters',
    emptyTitle: 'No recipes yet',
    emptyMessage: 'Add a cooking video you like from Instagram or YouTube and its recipe will be here.',
  },

  myRecipes: {
    title: 'My recipes',
    subtitle: 'The ones you saved and created',
    subtitleCount: (n) => (n === 1 ? '1 recipe in total' : `${n} recipes in total`),
    sectionLabel: 'My recipes section',
    saved: 'Saved',
    made: 'Created',
    searchSaved: 'Search saved recipes',
    searchMade: 'Search created recipes',
    noMatchSaved: 'None of your saved recipes has this word. Try another one.',
    noMatchMade: 'None of your created recipes has this word. Try another one.',
    emptySavedTitle: 'No saved recipes yet',
    emptySavedMessage: 'Add a cooking video you like from Instagram or YouTube and its recipe stays here.',
    emptyMadeTitle: 'No created recipes yet',
    emptyMadeMessage: 'Tell us what you have and we’ll write a recipe that suits you.',
  },

  creators: {
    title: 'Accounts',
    subtitle: 'The accounts your recipes come from',
    subtitleCount: (n) => (n === 1 ? 'The account your recipes come from' : `The ${n} accounts your recipes come from`),
    searchPlaceholder: 'Search accounts',
    notFoundTitle: 'No accounts found',
    notFoundMessage: 'Try another name or @username.',
    emptyTitle: 'No accounts yet',
    emptyMessage: 'As you add recipes from Instagram or YouTube, their accounts are listed here.',
    results: 'Results',
    mostFirst: 'Most recipes first',
    rowHint: 'Opens the account’s recipes',
    recipeWord: (n) => (n === 1 ? 'recipe' : 'recipes'),
  },

  creator: {
    verified: 'Verified account',
    verifiedSpoken: 'verified account',
    openIn: (place) => `Open in ${place}`,
    openInHint: (place) => `Opens the account’s ${place} page`,
    emptyTitle: 'No recipes',
    emptyMessage: 'No recipes saved from this account yet. You can add one of its videos you like.',
  },

  inbox: {
    title: 'Notifications',
    subtitle: 'Recipes you asked for show up here when they’re done.',
    subtitlePreparing: (n) =>
      n === 1 ? '1 recipe is on its way. It shows up here when it’s ready.' : `${n} recipes are on their way. They show up here when ready.`,
    today: 'Today',
    yesterday: 'Yesterday',
    earlier: 'Earlier',
    emptyTitle: 'No notifications',
    emptyMessage: 'Recipes you make from what you have show up here when they’re done.',
    fromSource: (place) => `From ${place}`,
    addFailed: 'We couldn’t add the recipe',
    adding: 'Adding it to your recipe book',
    ready: 'Ready',
    retryHintVideo: 'Tries to add the recipe again',
    retryHintChef: 'Makes the recipe again with the same ingredients',
    doneSpoken: (title, time) => `${title}, ready, ${time}`,
  },
};

export default en;
