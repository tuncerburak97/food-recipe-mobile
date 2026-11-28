import type tr from '../tr/recipe';

const en: typeof tr = {
  loading: 'Loading the recipe',

  tabs: {
    label: 'Recipe section',
    ingredients: 'Ingredients',
    method: 'Method',
    tips: 'Tips',
  },

  madeForYou: 'Made for you',
  madeForYouLine: 'Made for you',
  inMyRecipes: 'In my recipes',

  servingsQuestion: 'How many servings?',
  servingsUnit: 'servings',
  people: (n) => (n === 1 ? 'person' : 'people'),
  tickHint: 'Tap an ingredient to tick it off once it’s ready',
  stepsLine: (n) => (n === 1 ? '1 step · “Start cooking” walks you through it' : `${n} steps · “Start cooking” walks you through them`),

  adapted: (note) => (note ? `Adapted for you: ${note}` : 'Adapted for you'),
  original: 'Original',
  reset: {
    title: 'Back to the original',
    message: 'The changes made for you will be removed.',
    confirm: 'Use the original',
  },
  remove: {
    title: 'Remove from my recipes',
    message: (title) => `Remove “${title}” from your recipes?`,
  },
  openVideoIn: (place) => `Open the video in ${place}`,
  moreOptions: 'More options',
  saveToMine: 'Save to my recipes',

  askChef: 'Ask AI Chef',
  askChefHint: 'A missing ingredient, servings, time… It adapts the recipe to you.',
  ask: 'Ask',
  startCooking: 'Start cooking',

  imagePending: 'Making the photo',

  chefNote: {
    anotherStarted: 'A new recipe is on its way',
    fromYours: 'From what you have',
    extra: 'You’ll also need',
    noExtra: 'Nothing, what you have is enough',
    another: 'Suggest another recipe',
    perServing: 'Per serving, roughly',
    calories: 'Calories',
    protein: 'Protein',
    carbs: 'Carbs',
    fat: 'Fat',
  },

  ingredient: {
    optional: 'optional',
    atHome: 'at home',
  },

  journal: {
    nextTime: 'For next time',
    nextTimeNote: (note) => `For next time: ${note}`,
    lastTime: (verdict) => `Last time: ${verdict}`,
    hint: 'Opens the times you cooked this recipe',
  },

  kitchen: {
    checkFailed: 'We couldn’t check your pantry',
    addedOne: (name) => `${name} added to your list`,
    addedMany: (n) => `${n} ingredients added to your list`,
    openList: 'Open list',
    whatsHome: 'What’s at home?',
    whatsHomeHint: 'Add it to your pantry once and every recipe shows what you’re missing.',
    fillPantry: 'Fill my pantry',
    addAll: 'Add all to the list',
    allHome: 'All in your pantry',
    allHomeHint: 'You have everything for this recipe.',
    missing: (n) => (n === 1 ? '1 ingredient missing' : `${n} ingredients missing`),
    onList: 'The missing ones are on your shopping list',
    addMissing: 'Add missing to the list',
  },

  meta: {
    time: 'Time',
    difficulty: 'Level',
    servings: 'Serves',
    cuisine: 'Cuisine',
    kind: 'Type',
  },

  notes: {
    estimated: 'Times and servings marked ≈ are estimates: the video did not say them.',
    equipment: 'What you need',
    goodToKnow: 'Good to know',
  },

  lock: {
    fallbackTitle: 'You’ve used today’s free recipes',
    fallbackSubtitle: 'They open again tomorrow.',
    openedAll: (limit) => (limit === 1 ? 'You opened your 1 free recipe' : `You opened all ${limit} of your free recipes`),
    openedToday: (limit) => (limit === 1 ? 'You opened 1 recipe today · Resets at midnight' : `You opened ${limit} recipes today · Resets at midnight`),
    goPremium: 'Go Premium',
    signInUnlimited: 'Sign in for unlimited recipes',
    signInMore: (perDay) => (perDay === 1 ? 'Sign in for 1 recipe a day' : `Sign in for ${perDay} recipes a day`),
  },

  source: {
    hint: 'Opens this account’s recipes',
  },

  steps: {
    step: (n) => `Step ${n}`,
    inVideo: (clock) => `In the video at ${clock}`,
  },

  voice: {
    self: 'me',
    ownRecording: 'Your recording of the recipe',
    theirVoice: 'Hear the recipe in their voice',
    recording: 'The recording of the recipe',
  },

  video: {
    playLabel: 'Play the video',
    watchStepLabel: 'Watch this step in the video',
    watchOn: (place) => `Watch on ${place}`,
    watchStep: 'Watch this step',
    watch: 'Watch the video',
    inFullscreen: 'The video is playing full screen',
    unavailable: 'The video can’t be played right now',
    openIn: (place) => `Open in ${place}`,
    fullscreen: 'Full screen',
    exitFullscreen: 'Exit full screen',
    controlsLabel: 'Video. Tap for the controls, double-tap right or left to skip 5 seconds.',
    play: 'Play',
    pause: 'Pause',
    seek: 'Seek in the video',
    rate: (rate) => `Playback speed ${rate}x`,
    mute: 'Mute',
    unmute: 'Unmute',
    back5: 'Back 5 seconds',
    forward5: 'Forward 5 seconds',
  },

  shared: {
    by: (name) => `${name} shared this with you`,
    withYou: 'Shared with you',
    openInMine: 'Open in my recipes',
    addToMine: 'Add to my recipes',
  },

  share: {
    title: 'Share the recipe as a link',
    message: 'Sign in to send your recipe as a single link; whoever opens it adds it to their own recipe book with one tap.',
    videoOnly: 'Send just the video',
  },
};

export default en;
