import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Antonio Archer Portfolio',
    short_name: 'Antonio Archer',
    description:
  'Portfolio website for Antonio Archer, a software developer and DevOps engineer from Philadelphia showcasing projects, skills, and contact information',
    start_url: '/',
    display: 'standalone',
    background_color: '#0c0c10',
    theme_color: '#0c0c10',
    icons: [
      {
        src: '/icons/logo.webp',
        sizes: 'any',
        type: 'image/webp',
      },
    ],
  };
}
