import type tr from '../tr/account';

const en: typeof tr = {
  title: 'Account and membership',
  loading: 'Loading your account',
  signedInWith: (providers) => `Signed in with ${providers.join(' and ')}`,
  privacy: 'Privacy Policy',

  membership: {
    title: 'Membership',
    plans: { monthly: 'Monthly', yearly: 'Yearly', lifetime: 'Lifetime', gift: 'Gift' },
    manage: 'Manage',
    noEnd: 'No end date',
    grace: 'Payment failed. The store is trying again.',
    trialRenews: (date) => `Free trial ends on ${date}`,
    trialEnds: (date) => `Trial expires on ${date}`,
    renews: (date) => `Renews on ${date}`,
    ends: (date) => `Ends on ${date}`,
    restore: 'Restore purchases',
    restoreHint: 'Bought it before? Bring it back here',
  },

  allowances: {
    title: 'Today’s allowance',
    footer: 'Resets every night. Recipes in your own recipe book are always open.',
    footerSignIn: (perDay) =>
      perDay < 0
        ? 'Resets every night. Sign in to open unlimited recipes.'
        : `Resets every night. Sign in to open ${perDay} ${perDay === 1 ? 'recipe' : 'recipes'} a day.`,
    meters: {
      recipe_view: 'Opening recipes',
      import: 'Recipes from videos',
      ai_recipe: 'AI Chef recipes',
      ai_chat: 'Questions for AI Chef',
    },
    left: (remaining, limit) => `${remaining} / ${limit} left`,
    totalLeft: (left, total) => `${left} / ${total} left in total`,
  },

  manage: {
    title: 'Account',
    signOutHint: 'Your recipes stay in your account',
    signOutMessage: 'Your recipes stay in your account and come back when you sign in again. This phone continues with a new guest account.',
    delete: 'Delete my account',
    deleteHint: 'Your account and everything in it is deleted for good',
    asksFirst: 'Asks you to confirm first',
    deleteMessage: 'Your saved recipes, pantry, lists, cooking journal and voice recipes will be permanently deleted. This can’t be undone.',
    deleteStoreNote: 'Your subscription won’t end by itself: to stop being charged, cancel it in your store account as well.',
    deleteConfirm: 'Delete account',
    sureTitle: 'Are you sure?',
    sureMessage: 'Your account and everything in it will be deleted now.',
    sureConfirm: 'Yes, delete',
  },

  signIn: {
    appleNotice: {
      title: 'Sign in with Apple',
      text: 'Apple will ask you to share or hide your email. We’d like you to share it: it lets us reach you if something is wrong with your account and tell you about offers made for you. If you choose to hide it, you can still sign in.',
      ok: 'Got it, continue',
    },
    apple: 'Sign in with Apple',
    google: 'Continue with Google',
    unavailable: 'Sign-in isn’t available in this version yet. Update the app and try again.',
    welcome: (firstName) => `Welcome, ${firstName}`,
    done: 'Signed in',
    merged: 'The recipes on this phone moved to your account.',
    kept: 'Your recipe book is now safe in your account.',
    failedTitle: 'Couldn’t sign in',
    note: 'The recipes, pantry and lists on this phone move to your account. We never ask for a password.',
    reasons: {
      share: { title: 'Sign in to share', subtitle: 'Send your recipe with one link, so whoever opens it can add it to their own recipe book.' },
      limit: { title: 'Sign in to unlock more', subtitle: 'Members open more recipes and add more videos every day. It’s free.' },
      save: { title: 'Keep your recipes safe', subtitle: 'Sign in and your recipe book comes with you, even on a new phone.' },
      purchase: { title: 'Use Premium on every device', subtitle: 'Sign in to link your subscription to your account and use it on all your devices.' },
      returning: { title: 'Welcome back', subtitle: 'Sign in and your recipe book, pantry and preferences come back just as you left them.' },
    },
    errors: {
      appleNoToken: 'Apple didn’t send your sign-in details. Please try again.',
      appleFailed: 'Couldn’t sign in with Apple. Please try again.',
      googleOff: 'Google sign-in is off right now.',
      googleNoToken: 'Google didn’t send your sign-in details. Please try again.',
      googlePlayServices: 'Google Play services are out of date on this device.',
      googleFailed: 'Couldn’t sign in with Google. Please try again.',
    },
    defaults: {
      title: 'Take your recipe book with you',
      subtitle: 'Sign in to keep your recipes safe and open the same recipe book on every device.',
    },
  },

  notifications: {
    offTitle: 'Notifications are off on this phone',
    offMessage: 'To turn them on, allow notifications for Tarif Defteri in your phone’s Settings.',
    defaults: {
      title: 'We’ll tell you when your recipe is ready',
      text: 'Turn on notifications to hear when a recipe from a video is ready and when a cooking timer runs out.',
      cta: 'Turn on notifications',
      offersLabel: 'Reminders and offers',
      offersHint: 'A recipe idea now and then, and offers just for you.',
    },
  },

  name: {
    title: 'What should we call you?',
    text: 'So AI Chef can greet you by name, and your recipes carry it too.',
    label: 'Your name',
    placeholder: 'For example, Alex',
    save: 'Save',
    later: 'Not now',
    saved: (firstName) => `Nice to meet you, ${firstName}`,
  },
};

export default en;
