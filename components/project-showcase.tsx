'use client';

import { tags, getFeaturedProjects } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { withClientSide } from '../app/contact/components/client-component';
import ProjectDemoDialog from '@/app/projects/components/project-demo-dialog';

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

        <div className="grid grid-cols-1 gap-x-8 gap-y-14 md:grid-cols-2">
          {featuredProjects.map((project, index) => (
            <article key={project.id} className={index === 0 ? 'md:col-span-2' : undefined}>
              <div className={`relative overflow-hidden bg-muted ${index === 0 ? 'aspect-[16/8]' : 'aspect-video'}`}>
                {project.slug ? (
                  <Link
                    href={`/projects/${project.slug}`}
                    aria-label={`Open ${project.title} details`}
                    className="relative block h-full w-full"
                  >
                    <Image
                      src={project.image || '/placeholder.svg'}
                      alt={project.title}
                      fill
                      sizes={index === 0 ? '100vw' : '(max-width: 768px) 100vw, 50vw'}
                      className="object-cover"
                      priority={index === 0}
                    />
                  </Link>
                ) : (
                  <Image
                    src={project.image || '/placeholder.svg'}
                    alt={project.title}
                    fill
                    sizes={index === 0 ? '100vw' : '(max-width: 768px) 100vw, 50vw'}
                    className="object-cover"
                  />
                )}
              </div>
              <div className="mt-4 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
                <div className="max-w-xl">
                  <h3 className="text-2xl">{project.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {project.description}
                  </p>
                  <p className="mt-3 text-xs text-muted-foreground">
                    {project.tags
                      .map(tagId => tags.find(tag => tag.id === tagId)?.name)
                      .filter(Boolean)
                      .join(' · ')}
                  </p>
                </div>
                <div className="flex flex-wrap gap-3">
                  {project.slug ? (
                    <Button asChild size="sm" variant="outline">
                      <Link href={`/projects/${project.slug}`}>View Details</Link>
                    </Button>
                  ) : null}
                  {project.link ? <ProjectDemoDialog url={project.link} title={project.title} /> : null}
                </div>
              </div>
            </article>
          ))}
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

export default withClientSide(ProjectShowcase, { loadingType: 'card' });
