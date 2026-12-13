'use client';

import { tags, getFeaturedProjects } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

function ProjectShowcase() {
  const featuredProjects = getFeaturedProjects();

  if (featuredProjects.length === 0) {
    return null;
  }

  return (
    <section id="projects" className="scroll-mt-20">
      <div className="container px-4 py-16 md:px-6 md:py-24">
        <div className="mb-12 max-w-2xl">
          <h2 className="mb-4 text-4xl md:text-6xl">Featured Projects</h2>
          <p className="text-muted-foreground">
            Check out some of my best work. These projects showcase my skills in building modern
            web applications.
          </p>
        </div>

        <div className="border-t border-border">
          {featuredProjects.map(project => {
            const href = project.slug
              ? `/projects/${project.slug}`
              : project.link || project.github || '/projects';
            const external = href.startsWith('http');
            return (
              <article key={project.id} className="grid items-center gap-6 border-b border-border py-10 md:grid-cols-2 md:gap-12">
                <Link
                  href={href}
                  target={external ? '_blank' : undefined}
                  rel={external ? 'noreferrer' : undefined}
                  aria-label={`Open ${project.title}`}
                  className="relative block aspect-video overflow-hidden bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <Image
                    src={project.image || '/placeholder.svg'}
                    alt={project.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className={project.image?.includes('logo') ? 'object-contain p-10' : 'object-cover'}
                  />
                </Link>
                <div>
                  <h3 className="text-3xl tracking-tight md:text-4xl">
                    <Link
                      href={href}
                      target={external ? '_blank' : undefined}
                      rel={external ? 'noreferrer' : undefined}
                      className="hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      {project.title}
                    </Link>
                  </h3>
                  <p className="mt-3 max-w-xl text-base leading-relaxed text-muted-foreground">
                    {project.description}
                  </p>
                  <p className="mt-4 text-sm text-muted-foreground">
                    {project.tags
                      .map(tagId => tags.find(tag => tag.id === tagId)?.name)
                      .filter(Boolean)
                      .join(' · ')}
                  </p>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-14">
          <Button asChild size="lg" variant="outline">
            <Link href="/projects" className="flex items-center">
              View All Projects
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}

export default ProjectShowcase;
