import type { Metadata } from 'next';
import Hero3D from '@/components/homepage/hero-3d';
import ProgramsSection from '@/components/homepage/programs-section';
import ProjectShowcase from '@/components/project-showcase';
import SkillsSection from '@/components/homepage/skills-section';
import SitePhoto from '@/components/site-photo';

export const metadata: Metadata = {
  title: 'Antonio Archer | Full Stack Developer & AI Enthusiast',
  description:
    'Official site of Antonio Archer. Full Stack Developer and DevOps engineer in Philadelphia. Explore projects, skills, and contact details.',
  alternates: { canonical: 'https://www.antonioarcher.com' },
  openGraph: {
    title: 'Antonio Archer | Portfolio',
    description:
      'Full Stack Developer & DevOps engineer in Philadelphia. Explore projects and skills.',
    url: 'https://www.antonioarcher.com',
    images: [{ url: '/logo.webp' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Antonio Archer | Portfolio',
    description:
      'Full Stack Developer & DevOps engineer in Philadelphia. Explore projects and skills.',
    images: ['/logo.webp'],
  },
};
export default function Home() {
  return (
    <div className="flex flex-col">
      <h1 className="sr-only">
        Antonio Archer portfolio showcasing full-stack development, DevOps engineering, AI projects,
        and technical writing
      </h1>
      <Hero3D />
      <SitePhoto src="/images/site/philly-street.jpg" alt="Brick row houses on a Philadelphia street at dusk" />
      <ProgramsSection />
      <ProjectShowcase />
      <SitePhoto src="/images/site/night-desk.jpg" alt="A notebook and cup on a wooden table by a night window" />
      <SkillsSection />
    </div>
  );
}
