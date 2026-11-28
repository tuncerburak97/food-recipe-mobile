import type tr from '../tr/assistant';

const en: typeof tr = {
  loading: 'Loading the recipe',
  loadFailed: { title: 'Could not open the recipe', message: 'Check your connection and try again.' },

  intro: {
    title: 'Ask anything about this recipe',
    body: 'A missing ingredient, servings, timing, storage… I can also adapt the recipe to your kitchen.',
  },
  disclaimer: 'The assistant only answers questions about this recipe. AI can make mistakes.',

  starters: {
    title: 'Common questions',
    substitute: (name) => `What can I use instead of ${name.plain}?`,
    missing: 'What if I’m missing an ingredient?',
    servings: (n) => `I’m cooking for ${n}. How do I adjust the amounts?`,
    noOven: 'How do I make it without an oven?',
    makeAhead: 'Can I make it ahead?',
    doneness: 'How do I know when it’s done?',
    leftovers: 'How do I store the leftovers?',
    sendsHint: 'Sends this question to the assistant',
  },

  bubble: {
    you: (text) => `You: ${text}`,
    assistant: (text) => `Assistant: ${text}`,
    typing: 'The assistant is typing',
  },

  composer: {
    placeholder: 'Ask something about the recipe…',
    label: 'Message to the assistant',
  },

  proposal: {
    pending: 'Changes to your recipe',
    pendingHint: 'If you approve, your own version of the recipe is saved.',
    applied: 'Applied to your recipe',
    appliedHint: 'This version is only in your recipe book. You can go back to the original any time.',
    apply: 'Apply to my recipe',
    notNow: 'Not for now',
    open: 'Open my recipe',
  },

  adapt: {
    heading: 'Adapt in one tap',
    kinds: {
      airfryer: 'For the air fryer',
      no_oven: 'No oven',
      lighter: 'Lighter',
      vegetarian: 'Make it vegetarian',
      vegan: 'Make it vegan',
      quicker: 'Quicker',
      kid_friendly: 'For kids',
    },
    working: 'Adapting…',
    rewriting: 'Rewriting your recipe. This can take a few seconds.',
    replaces: 'Applies to the original recipe and replaces your current version.',
    saved: 'Saved to your recipes',
    backToPrevious: 'Back to the previous version',
    backToOriginal: 'Back to the original recipe',
    errors: {
      notPossible: { title: 'Doesn’t fit this recipe', message: 'This adaptation doesn’t suit this recipe.' },
      unsafe: { title: 'No suitable version came out', message: 'The result didn’t fit your allergies and diet, so we didn’t save it.' },
      failed: { title: 'Could not adapt the recipe', message: 'The AI couldn’t adapt the recipe just now.' },
      off: { title: 'Adapting is off right now', message: 'AI is not set up on the server.' },
    },
  },
};

export default en;
