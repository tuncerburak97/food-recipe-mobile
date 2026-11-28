import type tr from '../tr/settings';

const en: typeof tr = {
  memberFallback: 'Member',
  guestAccount: (recipes) => `Guest account · ${recipes}`,
  allergyOf: (allergen) => `No ${allergen.toLowerCase()}`,

  account: {
    title: 'My account',
    membership: 'Account and membership',
    membershipGuest: 'Sign in so your recipes are never lost',
    membershipPremium: 'Premium member',
    membershipFree: 'Free plan',
    goPremium: 'Go Premium',
    goPremiumHint: 'Unlimited recipes and videos',
    preferences: 'Personal details and preferences',
    preferencesHint: 'Name, diet, allergies, kitchen preferences',
    journal: 'What I cooked',
    journalHint: 'The dishes you cooked, your notes and photos',
  },

  appearance: {
    title: 'Appearance',
    footer: 'With System, the app follows your phone’s light or dark setting.',
    light: 'Light',
    dark: 'Dark',
    system: 'System',
  },

  language: {
    title: 'Language',
    footer: 'With Phone, the app follows your phone’s language: Turkish on a Turkish phone, English on any other.',
    system: 'Phone',
    tr: 'Türkçe',
    en: 'English',
  },

  notifications: {
    title: 'Notifications',
    offTitle: 'Notifications are off on this phone',
    offMessage: 'To turn them on, allow notifications for Tarif Defteri in your phone’s Settings.',
  },

  app: {
    title: 'App',
    tour: 'Get to know the app',
    tourHint: 'A short tour of what it does',
    shareMenu: 'Set up the share menu',
    shareMenuHint: 'Put Tarif Defteri first in the share menu',
    version: 'Version',
    startOver: 'Start over',
    startOverHint: 'Begin again from the first questions with a new guest account',
    startOverMessage:
      'The guest account on this phone is closed and you start again from the first questions. Your saved recipes will not show on this phone.',
    asksFirst: 'Asks for confirmation first',
  },
};

export default en;
