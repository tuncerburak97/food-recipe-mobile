import type tr from '../tr/cook';

const en: typeof tr = {
  loadError: { title: 'Couldn’t open the recipe', message: 'Check your connection and try again.' },
  loading: 'Loading the recipe',
  close: 'Close cook mode',

  step: (n) => `Step ${n}`,
  stepOfA11y: (i, n) => `Step ${i} of ${n}`,
  doneTag: 'Done',
  stepDone: 'You’ve done this step.',
  undoHint: 'Removes the done mark',
  stepCompleted: (n) => `Step ${n} done`,
  undoStepA11y: (n) => `Undo the done mark on step ${n}`,
  previousStep: 'Previous step',
  skipStep: 'Go to the next step without marking this one',

  main: {
    start: 'Ready, let’s start',
    finish: 'Finish',
    nextStep: 'Next step',
    doneAndFinish: 'Done, finish',
    done: 'Done',
  },

  prepare: {
    title: 'Get your ingredients ready',
    stepsWaiting: (n) => (n === 1 ? '1 step ahead of you.' : `${n} steps ahead of you.`),
    welcome: (name) => `${name ? `Welcome, ${name}. ` : ''}Let’s get everything out on the counter first. Tap each one as you set it out.`,
  },

  stepIngredients: {
    title: (group) => `In this step · ${group}`,
    optional: 'optional',
  },

  rail: {
    prep: 'Prep',
    finished: 'Finished',
    stepOf: (i, n) => `Step ${i}/${n}`,
    stepsDone: (done, n) => `${done}/${n} steps done`,
    doneCount: (done) => `${done} done`,
    stopA11y: (label, done, current) => `${label}${done ? ', done' : ''}${current ? ', you are here' : ''}`,
  },

  timer: {
    title: 'Timer',
    label: (order, text) => `Step ${order}: ${text}`,
    running: 'Running',
    paused: 'Paused',
    timesUp: 'Time’s up',
    estimated: 'Estimated time',
    pause: 'Pause',
    resume: 'Resume',
    restart: 'Start again',
    start: 'Start',
    pauseHint: 'Pauses the timer',
    startHint: 'Starts the timer',
    minusOne: 'One minute less',
    plusOne: 'One minute more',
    leftA11y: (clock) => `${clock} left`,
    minutesA11y: (n) => (n === 1 ? '1 minute' : `${n} minutes`),
    elapsed: 'Time elapsed',
    addMinutes: (n) => `+${n} min`,
    addOneHint: 'Adds one minute',
    addFiveHint: 'Adds five minutes',
    reset: 'Reset',
    resetHint: 'Turns the timer off and puts the time back',
    finish: 'Done',
    finishHint: 'This step is done, turns the timer off',
    adjusted: (recipe, planned) => `The recipe says ${recipe} min, you set ${planned} min.`,
    help: 'Change the time with − / +. The alarm rings when time’s up, even with your phone locked.',
    trayA11y: (order, clock, paused) => `Step ${order} timer, ${clock} left${paused ? ', paused' : ''}`,
    trayHint: 'Opens the step',
    moreTimers: (n) => (n === 1 ? '+1 more timer' : `+${n} more timers`),
    channel: 'Cooking timers',
  },

  alarm: {
    addOneHint: 'Counts one more minute',
    dismissHint: 'Turns the alarm off',
    openRecipe: 'Go to the recipe',
    openRecipeHint: 'Turns the alarm off and opens cook mode',
  },

  celebration: {
    lastDone: 'Last step done too',
    stepDone: (i) => `Step ${i} done`,
    allDone: 'Every step is done',
    stepsLeft: (n) => (n === 1 ? 'One step to go' : `${n} steps to go`),
  },

  finished: {
    title: (name) => `Enjoy your meal${name ? `, ${name}` : ''}`,
    allDone: 'You finished every step. Lovely work.',
    someLeft: 'Lovely work. You can still look back at the steps you didn’t mark.',
    statSteps: 'Steps',
    statTime: 'Time',
    backToRecipe: 'Back to the recipe',
    reviewSteps: 'Look over the steps',
    cookAgain: 'Cook it again',
  },

  companion: {
    first: (you) => [`Let’s get started${you}. No rush, we’ll go one step at a time.`, `The first step is always the easiest${you}. Let’s go.`],
    last: (you) => [`Last step${you}! The kitchen already smells wonderful.`, `Almost there${you}. The finishing touch is yours.`],
    timed: ['Start the timer and I’ll keep track. You could tidy up the dishes meanwhile.', 'I’ve got the time. I’ll let you know even if you lock your phone.'],
    highHeat: 'The heat is high, so stay by the stove. The color changes in a few minutes.',
    lowHeat: 'No need to hurry on low heat. Flavor takes its time.',
    oven: 'A preheated oven is half the flavor. Try not to open the door too often.',
    cutting: ['Keep the blade pointed away from you. Steady matters more than fast.', 'Pieces of a similar size cook evenly.'],
    seasoning: 'Don’t forget to taste as you go. Your palate has the final say.',
    halfway: (you) => `We’re past halfway${you}. You’re doing great.`,
    any: ['You’re doing well. Tap “Done” when you’re ready.', 'One more step. I’m right here.', 'Take your time, the recipe will wait.', 'Great. The next step is just as easy.'],
  },
};

export default en;
