import type tr from '../tr/profile';

const en: typeof tr = {
  title: 'Details and preferences',
  loading: 'Loading your details',
  intro: 'Your recipes are built around these details. Changes apply from your next recipe on.',
  name: 'Your name',
  dislikes: 'Ingredients you dislike',
  upTo: (n) => `Up to ${n}`,
  noChanges: 'No changes',

  household: {
    solo: 'Just me',
    couple: 'Two of us',
    family: 'Family table',
    crowd: 'A full house',
  },
  householdHint: {
    solo: '1 person',
    couple: '2 people',
    family: '3–4 people',
    crowd: '5+ people',
  },

  frequency: {
    rarely: 'Now and then',
    weekly: 'A few times a week',
    most_days: 'Almost every day',
    daily: 'Every day',
  },

  skill: {
    beginner: 'Just starting out',
    home: 'I cook everyday meals',
    confident: 'I’m experienced',
    chef: 'I’m very experienced',
  },
  skillHint: {
    beginner: 'Simple, step-by-step recipes',
    home: 'At ease with everyday dishes',
    confident: 'I try new techniques',
    chef: 'Tough recipes don’t scare me',
  },

  minutes: {
    m15: '15 minutes',
    m30: '30 minutes',
    m45: '45 minutes',
    m60: '1 hour or more',
  },

  diet: {
    vegetarian: 'Vegetarian',
    vegan: 'Vegan',
    pescatarian: 'Pescatarian',
    halal: 'Halal',
    gluten_free: 'Gluten-free',
    dairy_free: 'Dairy-free',
    low_carb: 'Low carb',
    high_protein: 'High protein',
  },

  allergy: {
    nuts: 'Nuts',
    peanuts: 'Peanuts',
    dairy: 'Dairy',
    egg: 'Eggs',
    seafood: 'Seafood',
    gluten: 'Gluten',
    sesame: 'Sesame',
    soy: 'Soy',
  },

  dislikeSuggestions: ['Mushrooms', 'Eggplant', 'Cilantro', 'Olives', 'Offal', 'Okra', 'Celery', 'Onion', 'Garlic', 'Hot peppers', 'Liver', 'Broccoli'],

  cuisine: {
    turkish: 'Turkish home cooking',
    mediterranean: 'Mediterranean',
    italian: 'Italian',
    asian: 'East Asian',
    mexican: 'Mexican',
    indian: 'Indian',
    middle_eastern: 'Middle Eastern',
    french: 'French',
    street: 'Street food',
  },

  spice: {
    none: 'Not spicy',
    mild: 'Mild',
    medium: 'Medium',
    hot: 'Hot',
  },

  equipment: {
    oven: 'Oven',
    airfryer: 'Air fryer',
    microwave: 'Microwave',
    blender: 'Blender',
    mixer: 'Mixer',
    pressure_cooker: 'Pressure cooker',
    grill: 'Grill / barbecue',
    cast_iron: 'Cast-iron pan',
  },

  goal: {
    quick: 'Quick and easy',
    healthy: 'Eating healthy',
    budget: 'Budget-friendly',
    explore: 'Discovering new flavors',
    lose_weight: 'Losing weight',
    build_muscle: 'Building muscle',
    less_waste: 'Wasting less',
    family: 'Cooking for family',
  },

  budget: {
    low: 'Thrifty',
    medium: 'Balanced',
    high: 'Flexible',
  },
  budgetHint: {
    low: 'Affordable ingredients',
    medium: 'A balance of price and flavor',
    high: 'Quality ingredients first',
  },

  persona: {
    explorer: { title: 'Gourmet Explorer', line: 'You chase new flavors; we’ll bring you bold recipes you can still pull off.' },
    protein: { title: 'Protein Hunter', line: 'Filling, protein-packed, easy plates are waiting for you.' },
    light: { title: 'Light and Tasty', line: 'We’ll make recipes that are healthy and never boring.' },
    host: { title: 'Table Host', line: 'For your full tables, recipes everyone will love.' },
    thrifty: { title: 'Smart Kitchen Pro', line: 'Recipes that make the most of what you have and go easy on your wallet.' },
    quick: { title: 'Quick Flavor Hunter', line: 'Big flavor in little time: fast, one-pan recipes for you.' },
    beginner: { title: 'Rising Kitchen Star', line: 'Step by step, no fear; your first recipes will turn out great.' },
    home: { title: 'Home Cooking Fan', line: 'Warm, familiar recipes, a little different each time.' },
  },
};

export default en;
