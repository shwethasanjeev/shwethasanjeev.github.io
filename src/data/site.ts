// All the words on the site live here. Change them freely.

export const site = {
  name: 'Shwetha Sanjeev',
  headline: 'Full-stack: data, paint, pancakes.',
  hint: 'Poke around. Everything on this desk opens something. Except the coffee.',
  description:
    'The messy desk of Shwetha Sanjeev: code, photography, art, cooking and baking.',
};

// Typed out on the laptop screen when it wakes up.
export const laptopLine = 'works on my desk';

export const mug = {
  label: 'Do not touch',
  // One line per poke. The last one is the spill.
  pokes: [
    'It says do not touch.',
    'That was a warning wobble.',
    'You are the reason we have labels.',
    'Well. The laptop saw nothing.',
  ],
  mopped: 'Mopped up. We will never speak of this.',
};

export const sections = [
  {
    slug: 'projects',
    object: 'laptop',
    label: 'Projects',
    heading: 'Things I built on purpose',
    message: 'The good stuff is still compiling. Projects will land here soon.',
  },
  {
    slug: 'photography',
    object: 'camera',
    label: 'Photography',
    heading: 'Light, caught in the act',
    message: 'The photos are still in the darkroom. They will develop soon.',
  },
  {
    slug: 'art',
    object: 'sketchbook',
    label: 'Art',
    heading: 'No undo button',
    message: 'The paint is still wet. Art will hang here soon.',
  },
  {
    slug: 'kitchen',
    object: 'oven',
    label: 'Kitchen',
    heading: 'Version control, but with butter',
    message: 'Still in the oven. Cooking and baking will be served here soon.',
  },
] as const;

export type ObjectName = (typeof sections)[number]['object'] | 'mug';
