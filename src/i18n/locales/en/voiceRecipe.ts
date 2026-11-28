import type tr from '../tr/voiceRecipe';

const en: typeof tr = {
  flow: 'Voice recipe',
  recordAgain: 'Record again',
  keepInBackground: 'Keep going in the background',
  leftRunning: { title: 'Your recipe is on its way', message: 'You’ll find it in My recipes when it’s ready.' },
  confirmDiscard: { title: 'Delete the recording?', message: 'No recipe has been made from this recording yet. If you leave, it’s lost.', action: 'Delete and leave' },
  confirmRecordAgain: { title: 'Record again?', message: 'This recording is deleted and you record the recipe from the start.', action: 'Record again' },

  teller: {
    title: 'Who is telling the recipe?',
    hint: 'It shows on the recipe page as “Told by Mom”. You can leave it blank.',
    presets: ['Mom', 'Grandma', 'Dad', 'Me'],
    nameLabel: 'Or type a name',
    namePlaceholder: 'e.g. Aunt Susan',
    dishLabel: 'Name of the dish (optional)',
    dishPlaceholder: 'e.g. Lentil soup',
    dishHelp: 'Leave it blank and we’ll name it from what’s said.',
    optional: 'Both are optional',
  },

  record: {
    title: 'They tell it, you record',
    hint: 'Hold the phone close to the person talking. We’ll do the writing.',
    tip: 'Ask them to say the ingredients and amounts. Measures like “a tea glass” or “by eye” are fine too.',
    finish: 'Finish',
    tapMic: 'Tap the microphone to start recording',
    tapFinish: 'Tap “Finish” when they’re done',
    start: 'Start recording',
    pause: 'Pause',
    resume: 'Resume',
    ready: 'Start recording when you’re ready',
    recording: 'Recording',
    paused: 'Paused',
    time: (length) => `Recording time ${length}`,
    zero: 'zero',
    tooShort: (seconds) => `The recording is too short. Ask them to tell the recipe from start to finish; at least ${seconds} seconds.`,
    limit: (minutes) => `You’ve reached ${minutes} minutes. Tap “Finish” to complete the recording.`,
    needsPermission: 'Recording needs microphone access. Tap the microphone again to allow it.',
    micFailed: 'Could not open the microphone. Another app may be using it; close that app and try again.',
    blocked: {
      title: 'Microphone access is off',
      web: 'Allow the microphone for this site from your browser’s address bar, then try again.',
      native: 'To record the recipe, allow the microphone for Tarif Defteri in Settings. Then come back here.',
    },
  },

  review: {
    title: 'Recording ready',
    hint: 'Have a listen if you like. The recipe is made from this recording, and the audio is kept with it.',
    prepare: 'Make the recipe',
    summary: (length) => `${length} recorded`,
    cardSubtitle: (length) => `How it will look on the recipe page · ${length}`,
    private: 'The recording stays in your recipes only; no one else can listen.',
  },

  process: {
    step: (step, total) => `Step ${step}/${total}`,
    stepSpoken: (step, total) => `Step ${step} of ${total}`,
    preparing: 'Making your recipe',
    failed: 'Could not make the recipe',
    elapsed: (seconds) => `${seconds} s · Usually takes about half a minute`,
    keepsGoing: 'The recipe keeps being made even if you close this screen; it will be in My recipes when ready.',
    stages: {
      upload: { label: 'Sending the recording', hint: 'Your recording is stored safely' },
      transcribe: { label: 'Turning speech into text', hint: 'What was said is written down word for word' },
      structure: { label: 'Arranging the recipe', hint: 'Picking out ingredients, amounts and steps' },
    },
    states: { todo: 'up next', active: 'now', done: 'done', failed: 'failed' },
  },

  card: {
    untold: 'The recipe’s recording',
    self: 'In your own voice',
    toldBy: (name) => `Told by ${name}`,
    listen: 'Play the recording',
    pause: 'Pause',
    timeline: 'Recording timeline',
    playFailed: 'The recording can’t be played right now. Check your connection and try again.',
    loadFailed: 'Could not load the recording',
  },

  errors: {
    offline: { title: 'No internet connection', message: 'Your recording is safe on your phone. Try again when you’re back online.' },
    timeout: { title: 'Could not send the recording', message: 'Sending took too long. Your recording is safe on your phone; try again.' },
    off: { title: 'Voice recipes are off right now', message: 'Your recording is safe on your phone. Could you try again shortly?' },
    tooLarge: { title: 'The recording is too long', message: 'Could you try again with a shorter one?' },
    unsupported: { title: 'Could not read the recording', message: 'This audio format isn’t supported. Could you try recording again?' },
    session: { title: 'Session not found', message: 'Close the app, open it again, then try once more.' },
    generic: { title: 'Something went wrong', message: 'Your recording is safe on your phone. Could you try again?' },
    job: { title: 'Something went wrong', message: 'Something went wrong while making the recipe. Your recording is kept; you can try again.' },
  },
};

export default en;
