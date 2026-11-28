import type tr from '../tr/add';

const en: typeof tr = {
  create: {
    title: 'New recipe',
    subtitle: 'How would you like to start?',
    chefTitle: 'Make a recipe from what I have',
    chefDescription: 'Pick the ingredients you have at home, answer a few short questions and get a recipe that suits you.',
    videoTitle: 'Add from an Instagram or YouTube video',
    videoDescription: 'Paste the link of a cooking video; its ingredients and steps become a tidy recipe.',
    voiceTitle: 'Tell it out loud',
    voiceDescription: 'Record your mom’s or grandma’s recipe and we’ll write it down.',
    tip: 'Tip: send a video to “Tarif Defteri” from the Share menu on Instagram or YouTube and the link arrives by itself.',
  },

  title: 'Recipe from a video',
  steps: ['Link', 'Video', 'Recipe'],

  link: {
    title: 'Add the video’s link',
    intro: 'Copy the link of a cooking video you like on Instagram or YouTube, then tap the button below.',
    paste: 'Paste the link',
    pasteFailed: 'What you copied is not an Instagram or YouTube link. Copy the video’s link first.',
    or: 'or',
    typeLabel: 'Type the link yourself',
    invalid: 'This is not an Instagram or YouTube video link. Example: instagram.com/reel/…',
    continue: 'Continue with this link',
    tryAnother: 'Try another link',
  },

  guide: {
    title: 'How do I copy a link?',
    steps: [
      'Open the cooking video on Instagram or YouTube.',
      'Tap the paper plane (Share) icon under the video.',
      'Tap “Copy link” and come back here.',
    ],
    shortcut: 'Even shorter: pick “Tarif Defteri” from the Share menu on Instagram or YouTube and the link arrives by itself.',
  },

  reel: {
    note: 'The recipe is written from what is said in the video and from its caption.',
    prepare: 'Make the recipe',
    fetching: 'Getting the video',
    fetchingLine: 'Getting the video…',
    ownerLabel: (name, username, verified) => `Posted by ${name}${verified ? ', verified account' : ''}, @${username}`,
    caption: 'Video caption',
    showMore: 'Show more',
    showLess: 'Show less',
    expandHint: 'Shows the whole caption',
    collapseHint: 'Shortens the caption',
  },

  loader: {
    title: 'Your recipe is on its way',
    messages: [
      'Reading the video’s caption…',
      'Picking out the ingredients…',
      'Tidying the measures…',
      'Putting the steps in order…',
      'Working out the cooking time…',
    ],
    listening: 'Listening to what is said in the video…',
    hint: 'Usually takes 10-20 seconds',
    hintListening: 'Usually takes 15-30 seconds',
  },

  result: {
    backToVideo: 'Back to the video',
    noRecipeTitle: 'No recipe in this video',
    noRecipeMessage: 'We found no ingredients or method in the video’s caption. Try a video with the recipe written in its caption.',
    ready: 'Your recipe is ready',
    ingredients: 'Ingredients',
    andMore: (n) => `and ${n} more`,
    stepsNote: (n) => (n === 1 ? 'The method has 1 step. Save it to see the whole recipe.' : `The method has ${n} steps. Save it to see the whole recipe.`),
    save: 'Save to my recipes',
    prepareAgain: 'Make it again',
  },

  importing: {
    sending: 'Getting the recipe',
    oneSecond: 'One second…',
    accepted: 'Got it, adding it to your recipe book',
    goBackPush: (source) => `You can go back to ${source}. We’ll send a notification when it’s ready.`,
    goBackInbox: (source) => `You can go back to ${source}. You’ll find it in Notifications when it’s ready.`,
    backTo: (source) => `Back to ${source}`,
    waitHere: 'Wait here',
    addByHand: 'Add it by hand',
  },
};

export default en;
