import { Publication } from './types';

export const publications: Publication[] = [
  {
    id: '1',
    slug: 'launchpad-job-market',
    title:
      "Launchpad's first grads face a tough job market — and the program's adapting to help them",
    description:
      "Entry-level jobs are harder to get, so the workforce development org is looking for ways to add externships and apprenticeships to boost its next cohort's resumes.",
    date: '2025-11-05',
    publisher: 'Technical.ly',
    link: 'https://technical.ly/workforce/launchpad-first-cohort-tech-job-market/',
    tags: ['Mention', 'Tech Workforce', 'Launchpad'],
    image: 'https://technical.ly/wp-content/uploads/2025/11/Launchpadgraduation-1536x1025.jpg',
    category: 'Mention',
  },
  {
    id: '2',
    slug: 'launchpad-first-graduates',
    title: 'When Passion Meets Opportunity: Launchpad’s First Graduates Take Flight',
    description:
      'Launchpad Philly celebrates its first cohort graduation and highlights how hands-on training, mentorship, and employer partnerships are creating new pathways into tech careers.',
    date: '2025-11-12',
    publisher: 'Launchpad Philly',
    link: 'https://launchpadphilly.org/when-passion-meets-opportunity-launchpads-first-graduates-take-flight/',
    tags: ['Mention', 'Education', 'Launchpad'],
    image:
      'https://i0.wp.com/launchpadphilly.org/wp-content/uploads/2025/11/Launchpad-Graduation-2025-3.jpg?fit=2400%2C1601&ssl=1',
    category: 'Mention',
  },
  {
    id: '3',
    slug: 'urbed-march-school-board',
    title: 'UrbEd Blog | March School Board RECAP!',
    description:
      'March 2023 recap of the Philadelphia School Board meeting from UrbEd Advocates covering student achievement, equity, language access, budget priorities, and civic participation.',
    date: '2023-03-15',
    publisher: 'UrbEd Advocates',
    link: 'https://www.urbedadvocates.org/blog/march-school-board-recap',
    tags: ['Mention', 'Education', 'School Board', 'Policy', 'K-12'],
    image: '/images/publications/March-board-meeting.webp',
    category: 'Article',
  },
  {
    id: '4',
    slug: 'geocache-philly',
    title: 'The Philly Way (GeocachePhilly)',
    description:
      'GeocachePhilly (The Philly Way) is a Devpost project featuring an interactive neighborhood treasure-hunt experience to discover hidden gems, culture, and community in Philadelphia.',
    date: '2024-01-01',
    publisher: 'Devpost',
    link: 'https://devpost.com/software/geocachephilly',
    tags: ['Self', 'Devpost', 'Philly', 'Map', 'Community'],
    image: '/images/publications/geocache.webp',
    category: 'Self',
  },
  {
    id: '5',
    slug: 'valedictorian-speech',
    title: 'BCHS Graduation Class of 2024 - Valedictorian Speech',
    description:
      'Valedictorian graduation speech from Belmont Charter High School Class of 2024, focusing on leadership, resilience, community, and future-ready education goals.',
    date: '2024-06-13',
    publisher: 'Belmont Charter Events Live',
    link: 'https://www.youtube.com/watch?v=Y8GJvQwy790&t=2635',
    tags: ['Video', 'Speech', 'Education', 'Graduation', 'Public Speaking'],
    image: '/images/publications/graduation.webp',
    category: 'Video',
    embed: false,
  },
];
