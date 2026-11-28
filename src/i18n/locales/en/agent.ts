import type tr from '../tr/agent';

/** "a", "a and b", "a, b and c". */
const list = (items: string[]) => (items.length <= 1 ? (items[0] ?? '') : `${items.slice(0, -1).join(', ')} and ${items[items.length - 1]}`);

const menuAsk: (typeof tr)['guide']['menu']['ask'] = (days, meal) =>
  `Plan a ${days === 7 ? 'one-week' : days === 1 ? 'one-day' : `${days}-day`} ${meal} menu`;

const creatorAsk = (name: string) => `Show me recipes from ${name}`;

const en: typeof tr = {
  title: 'AI Chef',
  newChat: 'New chat',
  you: (text) => `You: ${text}`,
  haveChefWrite: 'Have the AI Chef write one',
  shortcutsOpen: 'What I can do',
  shortcutsClose: 'Close shortcuts',
  openingAdd: 'I’ll get the recipe from this video. Opening the add screen now.',

  open: {
    recipe: 'Open recipe',
    cook: 'Start cooking',
    creator: 'Open account',
    pantry: 'Open My Pantry',
    shopping: 'Open Shopping list',
    chef: 'Have the AI Chef write a recipe',
    my_recipes: 'Open my recipes',
    journal: 'Open what I cooked',
    voice_recipe: 'Tell a recipe out loud',
    add: 'Add a recipe',
    inbox: 'Open notifications',
    settings: 'Open profile',
    search: 'Open search',
  },

  intro: {
    title: 'What shall we cook?',
    hint: 'Pick a task, or type or say it below.',
    alsoAsk: 'YOU CAN ALSO ASK',
    pickJob: 'PICK A TASK',
    orAsk: 'OR ASK LIKE THIS',
  },

  composer: {
    placeholder: 'Ask about a recipe, ingredient or account…',
    label: 'Message to the AI Chef',
    askByVoice: 'Ask by voice',
    listening: 'Listening… say what you’re looking for',
    transcribing: 'Writing that down…',
    doneSend: 'Done, send',
  },

  capabilities: {
    ingredient: { title: 'Ingredient', hint: 'What should be in it?' },
    creator: { title: 'By chef', hint: 'Recipes from one account' },
    category: { title: 'Category', hint: 'Dessert, soup, rice…' },
    pantry: { title: 'My pantry', hint: 'Cook with what’s at home' },
    menu: { title: 'Menu plan', hint: 'For a day or a week' },
    write: { title: 'AI recipe', hint: 'The AI Chef writes one for you' },
  },

  guide: {
    actionCount: (action, n) => `${action} (${n})`,
    otherIngredient: 'Type another ingredient',
    ingredient: {
      title: 'What should be in it?',
      hint: 'Pick one or more ingredients, or type your own.',
      action: 'Find recipes',
      ask: (items) => `Show me recipes with ${list(items)}`,
    },
    write: {
      title: 'What should the AI Chef use?',
      hint: 'Pick what you have; the recipe lands in My recipes in a few minutes.',
      action: 'Write the recipe',
      more: 'More options',
      ask: (items) => `Write me a recipe with ${list(items)}`,
    },
    pantry: {
      title: 'Your pantry is empty. What do you have?',
      hint: 'I’ll find recipes you can make with what you pick.',
      action: 'What can I make?',
      keep: 'Add these to my pantry too',
      ask: (items, keep) => `I have ${list(items)}. What can I make?${keep ? ' Add them to my pantry too.' : ''}`,
      askFull: 'What can I cook with what’s in my pantry?',
    },
    creator: {
      title: 'Whose recipes shall we look at?',
      hint: 'Pick one or type a name.',
      placeholder: 'Type a chef or account name',
      ask: creatorAsk,
    },
    category: {
      title: 'What kind of dish?',
      hint: 'Pick a category, and a time limit if you like.',
      action: 'Show',
      anyTime: 'Any length',
      ask: (category, minutes) => `Show me ${category.toLowerCase()} recipes${minutes ? ` that take under ${minutes} minutes` : ''}`,
    },
    menu: {
      title: 'What kind of menu?',
      hint: 'I’ll pick a different recipe for each day, then add what’s missing to your list.',
      action: 'Plan the menu',
      days: (n) => (n === 7 ? '1 week' : n === 1 ? '1 day' : `${n} days`),
      meals: { breakfast: 'Breakfast', lunch: 'Lunch', dinner: 'Dinner' },
      ask: menuAsk,
    },
  },

  examples: {
    defaultIngredient: 'lentils',
    ingredient: (name) => `Show me dishes with ${name}`,
    creator: (username) => creatorAsk(`@${username}`),
    creatorAny: 'Show me a chef’s recipes',
    category: 'Show me creamy desserts',
    pantryEmpty: 'I have rice and onions. What can I make?',
    menu: menuAsk(3, 'dinner'),
    write: (first, second) => `Write me a recipe with ${first} and ${second}`,
    writeDefault: 'Write me a recipe with chicken and potatoes',
    morning: 'Suggest something for breakfast',
    noon: 'Suggest an easy lunch',
    evening: 'Suggest a chicken dish for dinner',
    night: 'Suggest a light late-night snack',
    addToPantry: 'Add eggs and tomatoes to my pantry',
  },

  results: {
    originAi: 'Made for you',
    originVoice: 'Voice recipe',
    allAtHome: 'You have everything',
    missing: (n, names) => `${n} missing: ${names}`,
    opensRecipe: 'Opens the recipe',
    count: (n, close) => `${n === 1 ? '1 recipe' : `${n} recipes`}${close ? ' · includes close matches' : ''}`,
    bestHere: (n) => `These are the best ${n}. Ask below to narrow it down.`,
    showLess: 'Show less',
    showAll: (count) => `See all (${count})`,
    menuTitle: 'Your menu',
    meals: (n) => (n === 1 ? '1 meal' : `${n} meals`),
    jobDone: 'Your recipe is ready',
    jobFailed: 'The recipe could not be written',
    jobFailedHint: 'Could you try again?',
    jobRunning: 'The AI Chef is writing your recipe',
    jobEta: (ingredients) => `${ingredients} · about 1 minute`,
    jobWait: 'You can wait here or leave; we’ll let you know when it’s ready.',
    adaptDone: 'Your version is ready',
    adaptFailed: 'Could not adapt it',
    adaptEta: (title) => `${title} · 10–30 seconds`,
  },

  work: {
    thinking: 'Thinking',
    searches: (n) => (n === 1 ? '1 search' : `${n} searches`),
    showSteps: (summary) => `${summary}. Show steps`,
    hideSteps: 'Hide steps',
    hide: 'Hide',
  },

  errors: {
    noAnswer: 'I couldn’t answer just now. Try again.',
    unavailable: 'The assistant couldn’t answer just now',
    stopped: 'Stopped',
    connectionLost: 'Connection lost',
  },

  dictation: {
    micTitle: 'Microphone access needed',
    micAndSpeechTitle: 'Microphone and speech recognition access needed',
    permissionMessage: 'To ask by voice, allow access in Settings.',
    failed: 'I couldn’t turn that into text. Could you try again?',
    hints: ['recipe', 'rice', 'bulgur', 'lentils', 'chicken', 'ground beef', 'börek', 'soup', 'dessert', 'my pantry', 'shopping list', 'AI Chef'],
  },
};

export default en;
