import type tr from '../tr/paywall';

const en: typeof tr = {
  goPremium: 'Go Premium',
  goPremiumHint: 'Unlimited recipes and videos',

  member: {
    title: 'You’re a Premium member',
    text: 'Every recipe, every video and AI Chef, with no limits. Enjoy!',
  },

  signInFirst: {
    label: 'Sign in to unlock more for free',
    title: 'Try it free first: sign in',
    unlimited: 'Unlimited for members.',
    perDay: (n) => `Members get ${n} a day. No card needed.`,
  },

  plans: {
    notInBuild: 'Purchases aren’t available in this version yet. Update the app and the plans will show up here.',
    comingSoon: 'Plans are coming here very soon.',
    loadFailed: 'Couldn’t load the plans right now. Check your internet connection and try again.',
    trial: (days) => (days === 1 ? 'First day free' : `First ${days} days free`),
  },

  links: {
    // Short, so the three links stay on one line; screen readers hear the full "Restore purchases".
    restore: 'Restore',
    restoreLabel: 'Restore purchases',
    terms: 'Terms of Use',
    privacy: 'Privacy Policy',
  },

  purchase: {
    pendingTitle: 'Your purchase is waiting for approval',
    pendingMessage: 'Premium turns on by itself once it’s approved.',
    doneTitle: 'Premium is on',
    doneMessage: 'No more limits. Enjoy!',
    failedTitle: 'Purchase not completed',
    tryAgain: 'Please try again.',
    errors: {
      network: 'Check your internet connection and try again.',
      notAllowed: 'Purchases are turned off on this device. Check your Screen Time or parental control settings.',
      store: 'The store isn’t responding right now. Please try again in a moment.',
      productUnavailable: 'This plan can’t be bought right now. Please try again in a moment.',
      other: 'The purchase wasn’t completed. You weren’t charged, and you can try again.',
    },
  },

  restore: {
    unavailableTitle: 'Can’t restore right now',
    unavailableMessage: 'Purchases aren’t available in this version yet.',
    done: 'Premium restored',
    notFoundTitle: 'No active subscription found',
    notFoundMessage: 'There’s no active subscription on this store account.',
    failedTitle: 'Couldn’t restore',
    failedMessage: 'Please try again in a moment.',
  },

  strip: {
    usedUp: 'You’ve used today’s recipes',
    left: (n) => (n === 1 ? '1 recipe left today' : `${n} recipes left today`),
    unlimited: 'Go unlimited with Premium',
  },

  defaults: {
    title: 'Tarif Defteri Premium',
    cta: 'Go Premium',
    ctaTrial: 'Try free for {days} days',
    freeCta: 'Continue for free',
    laterCta: 'Maybe later',
    plansCta: 'See all plans',

    demo: {
      title: 'Now see the magic yourself',
      subtitle: 'Pick a cooking video from Instagram or YouTube and watch it turn into a recipe, with ingredients and steps.',
      cta: 'Turn this video into a recipe',
      skip: 'Skip for now',
      doneCta: 'Great, set up my kitchen',
    },

    welcome: {
      video: {
        kicker: 'From Instagram to recipe',
        title: 'Turn a video you like into a recipe',
        steps: [
          'In Instagram, tap the share icon on the video and choose “Copy link”.',
          'Come back to Tarif Defteri and tap “Paste” on the home screen.',
          'Your ingredients and steps are ready. Cook step by step.',
        ],
      },
      chef: {
        kicker: 'Chefs you love',
        title: 'Find your favorite chefs',
        text: 'Give AI Chef a chef’s name to see their recipes, then add the ones you like to your recipe book.',
      },
      pantry: {
        kicker: 'From ingredients to recipe',
        title: 'Tell us what you have, we’ll write the recipe',
        text: 'Type or say whatever you have at home, and AI Chef will write a recipe that suits you.',
      },
      cta: 'Let’s start',
    },
  },
};

export default en;
