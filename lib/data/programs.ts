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
    image: '/images/programs/phantom.jpg',
    imageAlt: 'Ink floor plan of a row house with a red thread through the rooms',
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
    image: '/images/programs/stardance.jpg',
    imageAlt: 'A field of stars crossed by one red arc',
    summary:
      'Online hackathon with NASA, AMD, and GitHub. Managed a 40-person review team and helped fulfill prizes for teens worldwide.',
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
    image: '/images/programs/capitol.jpg',
    imageAlt: 'Line drawing of a capitol dome',
    summary: 'Secured the funding, partners, and venues that let the hackathon happen.',
    detail: 'Funding, partners, and venues',
    stats: [],
  },
];
