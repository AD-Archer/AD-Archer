import type { Highlight } from './data/types';

// Re-export all types
export * from './data/types';

// Re-export all constants
export * from './data/constants';

// Re-export all data modules
export * from './data/skills';
export * from './data/certifications';
export * from './data/experience';
export * from './data/programs';
export * from './data/projects';
export * from './data/publications';
export * from './data/utils';

// The homepage shows the first three of these. Add, remove, or reorder them here.
export const highlights: Highlight[] = [
  {
    title: 'Phantom',
    detail: 'Lead organizer. A 3-day coding escape room for teens.',
    // Other Phantom still: /images/programs/phantom-wordmark.jpg
    image: '/images/programs/phantom-hero.webp',
    imageAlt: 'Hack Club Phantom poster with the Liberty Bell',
    href: '/projects/phantom',
    imageFit: 'contain',
  },
  {
    title: 'Valedictorian speech',
    detail: 'Belmont Charter High School, 2024',
    image: '/images/publications/graduation.webp',
    imageAlt: 'Antonio Archer giving the valedictorian speech at Belmont Charter High School',
    href: '/publications/valedictorian-speech',
  },
  {
    title: 'RustySound',
    detail: 'A music player for your own server',
    image: '/images/projects/rustysound/desktop/main.webp',
    imageAlt: 'RustySound album library',
    href: '/projects/rustysound',
  },
];
