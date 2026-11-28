import type tr from '../tr/voice';

// The command words quoted here ("next", "repeat", "10 minute timer", "start", "okay", "resume
// timer", "set a timer") have to be ones the English grammar in `lib/voice/commands.ts` understands.
const en: typeof tr = {
  turnOn: 'Turn on voice commands',
  turnOff: 'Turn off voice commands',

  pill: {
    thinking: { label: 'Thinking', hint: 'Cancel', a11y: 'The assistant is thinking. Tap to cancel.' },
    speaking: { label: 'Reading', hint: 'Stop', a11y: 'Reading aloud. Tap to stop.' },
    listening: { label: 'Listening', a11y: 'Listening' },
    recording: { label: 'Listening', hint: 'Finish', a11y: 'Listening to you. Tap to finish.' },
    tapToTalk: { label: 'Tap to talk', a11y: 'Tap to talk' },
    listen: { label: 'Listen', a11y: 'Start listening again' },
    readAgain: { label: 'Read again', a11y: 'Read the step again' },
    starting: { label: 'One moment', a11y: 'Getting ready' },
  },

  feedback: {
    heard: (text) => `I heard: ${text}`,
    closeHint: 'Closes it',
  },

  sheet: {
    intro: {
      title: 'Cook by voice',
      body: 'Hands covered in dough? Say “next”, “repeat”, “10 minute timer”, or just ask your question.',
      examples: [
        { say: '“next”, “back”, “repeat”', does: 'Moves between steps' },
        { say: '“10 minute timer”', does: 'Starts the timer' },
        { say: '“how much flour?”', does: 'Tells you the amount from the recipe' },
        { say: 'Any question', does: 'The assistant gives a short answer' },
      ],
      noteListening:
        'I read each step aloud, then listen; I don’t listen while I’m reading. Tap the button at the top to stop the reading. The microphone only works in cook mode, while this is on.',
      noteTapToTalk: 'This version can’t listen all the time: tap “Tap to talk” at the top before you speak. The microphone only opens when you tap.',
      noteReadOnly: 'Voice commands aren’t available on this device; I’ll read the steps aloud.',
      enableVoice: 'Turn on voice commands',
      enableReading: 'Turn on reading aloud',
    },
    denied: {
      title: 'Microphone access is off',
      body: (speechToo) =>
        `Voice commands need ${speechToo ? 'microphone and speech recognition' : 'microphone'} access. You can turn it on in Settings; meanwhile, you can follow the steps on screen.`,
    },
    unavailable: {
      title: 'No voice commands on this device',
      body: 'Speech recognition and reading aloud weren’t found on this device. You can still follow the steps easily with the buttons on screen.',
    },
  },

  chip: {
    alarmOff: 'Alarm off',
    hushed: 'Okay, quiet now',
    recipeDone: 'Recipe finished',
    starting: 'Here we go',
    nextStep: 'Next step',
    stepDone: 'Step done',
    atStart: 'Already at the start',
    ingredients: 'Ingredients',
    previousStep: 'Previous step',
    stepCount: (n) => (n === 1 ? 'This recipe has 1 step' : `This recipe has ${n} steps`),
    rereading: 'Reading it again',
    added: (duration) => `Added ${duration}`,
    noRunningTimer: 'No timer running',
    timerPaused: 'Timer paused',
    noTimer: 'No timer set',
    timerOff: 'Timer off',
    timerNotSet: 'No timer set',
    left: (clock) => `${clock} left`,
    readingIngredients: 'Reading the ingredients',
    goToStepFirst: 'Go to a step first',
    timerResumed: 'Timer running again',
    howManyMinutes: 'How many minutes?',
    timer: (clock) => `Timer · ${clock}`,
    notUnderstood: 'Didn’t catch that',
    tapAgain: 'One moment, tap again',
    micFailed: 'Couldn’t open the microphone',
    heardNothing: 'I didn’t hear anything',
  },

  card: {
    listeningStopped: { title: 'Listening stopped', detail: 'Tap “Listen” to start again.' },
    tapToTalkOnly: { title: 'This device can’t listen all the time', detail: 'Tap “Tap to talk” before you speak.' },
    readOnly: { title: 'No voice commands on this device', detail: 'I’ll keep reading the steps aloud.' },
    sttMissing: { title: 'Speech recognition isn’t ready yet', detail: 'Use the buttons on screen for now; I’ll keep reading the steps aloud.' },
    timesLeft: 'Time left',
    timeLeftRow: (order, clock, paused) => `Step ${order} · ${clock}${paused ? ' · paused' : ''}`,
    thinking: 'Thinking…',
  },

  say: {
    introListening: 'Voice commands are on. You can say “next”, “repeat” or “10 minute timer”.',
    introTapToTalk: 'Voice commands are on. Tap “Tap to talk” before you speak.',
    introReadOnly: 'Voice commands aren’t available on this device, but I’ll read the steps aloud.',
    timesUp: (label, canListen) => `Time’s up. ${label}.${canListen ? ' Say “okay” to dismiss.' : ''}`,
    voiceOff: 'Voice commands are off.',
    alarmOff: 'Alarm off.',
    recipeDone: 'The recipe is finished. Enjoy your meal.',
    atStart: 'We’re already at the start.',
    stepCount: (n) => (n === 1 ? 'This recipe has 1 step.' : `This recipe has ${n} steps.`),
    added: (duration) => `Okay, added ${duration}.`,
    noRunningTimer: 'No timer is running.',
    timerPaused: 'Timer paused. Say “resume timer” to continue.',
    noTimer: 'No timer is set.',
    timerOff: 'Timer off.',
    timerNotSet: (stepDuration) => `No timer is set. This step takes ${stepDuration}.`,
    left: (clock, paused, step) => `${step != null ? `Step ${step}: ` : ''}${clock} left${paused ? ', paused' : ''}.`,
    timerNeedsStepStart: 'I can set a timer once we’re on a step. Say “start” first.',
    timerNeedsStep: 'I can only set a timer while we’re on a step.',
    timerResumed: 'The timer is running again.',
    howManyMinutes: 'For how many minutes?',
    timerSet: (duration) => `Okay, ${duration}. I’ll let you know when time’s up.`,
    sttMissing: 'Speech recognition isn’t ready yet. I’ll keep reading the steps aloud.',
    noConnection: 'Looks like there’s no connection. Could you try again?',
    notUnderstood: 'I didn’t catch that. Could you try again?',
    assistantOff: 'The assistant is off right now.',
    assistantUnreachable: 'I can’t reach the assistant right now. Could you check your connection?',
    assistantFailed: 'I couldn’t answer just now. You can ask again in a moment.',
  },

  page: {
    prepare: (count, listening) =>
      [
        'Let’s get the ingredients ready first.',
        count ? (count === 1 ? 'There is 1 ingredient.' : `There are ${count} ingredients.`) : '',
        listening ? 'Say “start” when you’re ready.' : '',
      ]
        .filter(Boolean)
        .join(' '),
    finished: 'Well done, the recipe is finished. Enjoy your meal.',
    lastStep: 'Last step.',
    step: (n) => `Step ${n}.`,
    takes: (duration, approx) => `Takes ${approx ? 'about ' : ''}${duration}.`,
    degrees: (celsius) => `${celsius} degrees Celsius.`,
    teachTimer: 'Say “set a timer” to time it.',
  },

  amount: {
    toTaste: (name) => `${name}, to taste`,
    none: (name) => `No amount is given for ${name}`,
    noneShort: 'No amount given',
    noList: 'This recipe has no ingredient list.',
    count: (n) => (n === 1 ? 'There is 1 ingredient.' : `There are ${n} ingredients.`),
  },

  ask: {
    atStep: (page, text) => `I’m on step ${page} now: “${text}”.`,
    preparing: 'I’m getting the ingredients ready.',
    finished: 'I’ve finished the recipe.',
    prompt: (question, where) => `${question}\n\n(${where} My hands are full and your answer will be read aloud: keep it short and clear.)`,
  },
};

export default en;
