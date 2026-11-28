import type tr from '../tr/onboarding';

const en: typeof tr = {
  hero: {
    title: 'The dish in the video, your recipe in seconds',
    text: 'Save the recipes you see on Instagram and YouTube, make them yours with AI Chef and cook step by step.',
    points: [
      { title: 'From Instagram to recipe', text: 'Share a food video you like; the ingredients and steps arrive ready.' },
      { title: 'AI Chef by your side', text: 'Writes recipes from what’s in your pantry and answers every question.' },
      { title: 'Hands full? Cook by voice', text: 'Say “next” or “repeat”; each step comes with its moment in the video.' },
    ],
    start: 'Let’s get started',
    footnote: 'No account needed · About 1 minute',
    haveAccount: 'Already have an account?',
    artLabel: 'RECIPE',
  },

  topBar: {
    question: (step, total) => `Question ${step} of ${total}`,
    progress: 'Progress',
    back: 'Previous question',
    skip: 'Skip',
    skipHint: 'Leaves this question blank and goes to the next one',
  },

  kickers: {
    name: 'You',
    goals: 'Your goals',
    household: 'Your table',
    minutes: 'Your time',
    skill: 'Your experience',
    cuisines: 'Your taste',
    avoid: 'What to avoid',
  },

  nextSelected: (n) => `Next · ${n} selected`,

  questions: {
    household: {
      title: 'How many plates do you usually set?',
      subtitle: 'Recipes come in this serving size; one tap changes it on any recipe.',
    },
    frequency: {
      title: 'How often do you cook?',
      subtitle: 'We shape suggestions around your routine.',
    },
    skill: {
      title: 'Which one is you in the kitchen?',
      subtitle: 'AI Chef matches its explanations and the difficulty of recipes to you.',
    },
    minutes: {
      title: 'On a weeknight, how much time do you have to cook?',
      subtitle: 'We put recipes that fit this time up front.',
    },
    diet: {
      title: 'Do you follow a diet?',
      subtitle: 'Pick as many as you like. Recipes will follow them.',
      none: 'No particular preference',
    },
    allergies: {
      title: 'Any allergies or sensitivities?',
      subtitle: 'These ingredients stay out of your recipes.',
      none: 'No allergies',
      note: 'Every recipe is checked against this list; one that doesn’t fit is never shown to you.',
    },
    cuisines: {
      title: 'Which flavors call your name?',
      subtitle: 'Pick a few; AI Chef puts them first in its suggestions.',
    },
    spice: {
      title: 'How spicy do you like it?',
      subtitle: 'We adjust the spices and chili to match.',
    },
    equipment: {
      title: 'What do you have in your kitchen?',
      subtitle: 'Recipes only use the equipment you have.',
      none: 'I only use the stovetop',
      note: 'Every kitchen is assumed to have a stovetop. Pick none and you’ll only get stovetop recipes.',
    },
    goals: {
      title: 'What do you want most from this app?',
      subtitle: (max) => `Pick up to ${max}; your recipes and suggestions take shape around them.`,
    },
    budget: {
      title: 'How’s your grocery budget?',
      subtitle: 'We suggest ingredients to match.',
    },
  },

  name: {
    title: 'What should we call you in the kitchen?',
    subtitle: 'So AI Chef can greet you by name. Leave it blank if you like.',
    label: 'Your name',
    placeholder: 'For example, Alex',
    help: 'You can change it later in Profile.',
    nextUnnamed: 'Continue without a name',
  },

  dislikes: {
    title: 'Any ingredients you dislike?',
    subtitle: 'AI Chef keeps them out of your recipes.',
    none: 'None, continue',
    common: 'Common picks',
    fieldLabel: 'Not on the list? Type it in',
    placeholder: 'For example, capers',
    full: (max) => `You can add up to ${max} ingredients.`,
    count: (n, max) => `${n}/${max} selected · You can leave this blank.`,
    add: 'Add ingredient',
  },

  avoid: {
    title: 'What stays off your plate',
    subtitle: 'AI Chef follows these in every recipe it writes. If none apply, just continue.',
    none: 'None, continue',
    diet: 'How you eat',
    allergies: 'Allergies or sensitivities',
    allergyNote: 'AI Chef never uses these ingredients in your recipes.',
    dislikes: 'Things you dislike',
  },

  demo: {
    kicker: 'Live demo · 20 seconds',
    unreachable: 'The sample videos can’t be reached right now. You can skip this step and start right away.',
    sampleLink: 'Sample link',
    sampleLinkSpoken: (link) => `Sample link: ${link}`,
    sampleSpoken: (title, account) => `${title}, video by @${account}`,
    outcomeTitle: 'What you get from the video',
    outcome: ['Ingredients with amounts', 'Step-by-step method', 'Time, servings and tips'],
    working: 'Making your recipe',
    workingTitle: 'Turning the video into a recipe',
    workingText: (account) => `Going through @${account}’s video`,
    stages: ['Watching the video', 'Listening to what’s said', 'Picking out the ingredients', 'Writing the steps'],
    readySaved: 'Your recipe is ready and saved to My recipes.',
    ready: 'Your recipe is ready. Everything from the video is here.',
  },

  preparing: {
    kicker: 'AI Chef is getting ready',
    title: 'Setting up your kitchen',
    titleNamed: (name) => `Setting up your kitchen, ${name}`,
    personaKicker: 'Your kitchen title',
    personaKickerNamed: (name) => `${name}, your kitchen title`,
    progress: 'Getting ready',
    opening: 'Opening the app',
    list: (items) => items.join(' and '),
    portions: 'Setting your portions',
    portionsFor: (household) => `Setting portions for ${household}`,
    time: 'Picking recipes that fit your time',
    timeWithin: (minutes) => `Picking recipes that fit in ${minutes} minutes`,
    timeLong: 'Adding long, unhurried recipes too',
    taste: 'AI Chef is learning your taste',
    allergies: (list) => `Keeping ${list.toLowerCase()} out of every recipe`,
    diet: (list) => `Teaching AI Chef your diet: ${list.toLowerCase()}`,
    suggestions: 'Lining up suggestions just for you',
    cuisines: (list) => `Lining up suggestions: ${list}`,
  },
};

export default en;
