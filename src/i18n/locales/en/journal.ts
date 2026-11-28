import type tr from '../tr/journal';

const en: typeof tr = {
  title: 'What I cooked',
  countSubtitle: (n) => (n === 1 ? '1 entry · your notes and photos' : `${n} entries · your notes and photos`),
  emptySubtitle: 'What you cooked, your notes and photos',
  cookedTimes: (n) => (n === 1 ? 'Cooked once' : `Cooked ${n} times`),
  recipeSubtitle: 'The times you cooked this recipe',
  showAllA11y: 'Show all entries',

  deleteTitle: 'Delete this entry?',
  deleteMessage: 'Your note and photo will be deleted too.',
  deleted: 'Entry deleted',
  deleteFailed: 'Couldn’t delete',
  deleteLog: 'Delete this entry',
  editLog: 'Edit entry',
  editNote: 'Edit note',
  addNote: 'Add a note',

  empty: {
    title: 'What you cook shows up here',
    message: 'When you finish a recipe in cook mode, you can add how it went, a photo and a note for next time.',
    action: 'Go to my recipes',
  },
  emptyRecipe: {
    title: 'No entries for this recipe',
    message: 'Cook this recipe and fill in “How did it go?”, and it shows up here.',
    action: 'All entries',
  },

  row: {
    openHint: 'Opens the recipe',
    goneHint: 'This recipe is no longer in your book',
    options: 'Options',
  },

  form: {
    howWasIt: 'How did it go?',
    hint: 'Leave a short note if you like. It’ll be at the top the next time you open the recipe.',
    nextTime: 'For next time',
    nextTimeNote: (note) => `For next time: ${note}`,
    addNextTimeA11y: 'Add a note for next time',
    editNoteHint: 'Edits the note',
    nextTimeEmpty: 'For next time…',
    example: 'For example: less salt, cook 5 min longer',
    noteHelp: 'It shows at the top when you open the recipe again.',
    save: 'Save to journal',
    saved: 'Saved to your journal',
    savedWhere: 'You can find it in What I cooked.',
  },

  rating: {
    loved: 'Loved it',
    ok: 'Not bad',
    bad: 'Didn’t work out',
  },

  photo: {
    label: 'Photo',
    add: 'Add a photo',
    change: 'Change the photo',
    remove: 'Remove the photo',
    hint: 'Take one with the camera or choose from your library',
    take: 'Take a photo',
    choose: 'Choose from library',
    settings: 'Settings',
    cameraOff: { title: 'Camera access is off', message: 'To take a photo, allow camera access in Settings.' },
    openFailed: { title: 'Couldn’t open the photo', message: 'Could you try again?' },
  },

  errors: {
    photoTooLarge: 'The photo is too large. Could you try another one?',
    unsupportedPhoto: 'Couldn’t open this photo. Could you try another one?',
    network: (title) => `${title}. Check your connection and try again.`,
    gone: 'This entry no longer exists.',
    generic: 'Couldn’t save. Could you try again?',
  },

  dates: {
    today: 'Today',
    yesterday: 'Yesterday',
    todayInline: 'today',
    yesterdayInline: 'yesterday',
    months: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
    dayMonth: (day, month) => `${month} ${day}`,
    dayMonthYear: (day, month, year) => `${month} ${day}, ${year}`,
    monthYear: (month, year) => `${month} ${year}`,
  },

  cooked: (count, when, relative) => (count === 1 ? `Cooked once · ${when}` : `Cooked ${count} times · last time ${relative ? when : `on ${when}`}`),
};

export default en;
