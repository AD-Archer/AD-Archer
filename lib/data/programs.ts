export type HackClubProgram = {
  name: string;
  role: string;
  href?: string;
  summary: string;
  detail: string;
  image: string;
  imageAlt: string;
  stats: { value: string; label: string }[];
};

export const hackClubPrograms: HackClubProgram[] = [
  {
    name: 'Phantom',
    role: 'Lead Organizer',
    href: 'https://phantom.hackclub.com',
    image: '/images/programs/phantom-hero.webp',
    imageAlt: 'Hack Club Phantom poster with the Liberty Bell',
    summary:
      'Built the program platform and ran the event end to end, from cold outreach and invoices to a 3-day in-person coding escape room.',
    detail: 'Feb 12–14, 2027 · 60 teens in Philadelphia · Svelte, TypeScript, PostgreSQL, Tailwind CSS',
    stats: [
      { value: '7,000', label: 'users' },
      { value: '55+', label: 'countries' },
      { value: '500', label: 'daily active' },
    ],
  },
  {
    name: 'Stardance',
    role: 'Organizer',
    href: 'https://stardance.hackclub.com',
    image: '/images/programs/stardance.webp',
    imageAlt: 'Hack Club Stardance Challenge title card',
    summary:
      'Online challenge I organized with NASA, AMD, and GitHub. I managed a 40-person review team and helped fulfill prizes for teens worldwide.',
    detail: 'NASA · AMD · GitHub',
    stats: [
      { value: '83,000', label: 'teens' },
      { value: '131,600', label: 'project hours' },
      { value: '40', label: 'reviewers' },
    ],
  },
  {
    name: 'Capitol',
    role: 'Organizer',
    href: 'https://www.youtube.com/watch?v=l9gf5qXfLrE',
    image: '/images/programs/capitol-poster.jpg',
    imageAlt: 'Hack Club Capitol poster for a 36-hour hackathon in Washington, D.C.',
    summary: 'Secured the funding, partners, and venues that let the hackathon happen.',
    detail: '36-hour hackathon in Washington, D.C. · October 16–18',
    stats: [],
  },
];
