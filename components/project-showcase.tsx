'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { tags, getFeaturedProjects } from '@/lib/data';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Github, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { withClientSide } from '../app/contact/components/client-component';
import ProjectDemoDialog from '@/app/projects/components/project-demo-dialog';

function ProjectShowcase() {
  // Get featured projects sorted by priority
  const featuredProjects = getFeaturedProjects();
  
  const [activeProject, setActiveProject] = useState(featuredProjects[0]);

  if (!activeProject) {
    return null;
  }

  return (
    <section id="projects" className="scroll-mt-20 py-16 md:py-24">
      <div className="container px-4 md:px-6">
        <div className="mb-12 flex flex-col items-start">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <p className="kicker mb-3">03 / Selected work</p>
            <h2 className="mb-4 text-4xl md:text-6xl">Featured Projects</h2>
            <p className="max-w-[640px] text-muted-foreground">
              Check out some of my best work. These projects showcase my skills in building modern
              web applications.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Project selector */}
          <div className="lg:col-span-2">
            <div className="space-y-4">
              {featuredProjects.map(project => (
                <motion.button
                  type="button"
                  key={project.id}
                  whileHover={{ x: 4 }}
                  whileTap={{ scale: 0.99 }}
                  onClick={() => setActiveProject(project)}
                  aria-pressed={activeProject.id === project.id}
                  className={`w-full cursor-pointer border-l-2 p-4 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                    activeProject.id === project.id
                      ? 'border-primary bg-primary/10'
                      : 'border-border bg-card hover:border-primary/40 hover:bg-muted/40'
                  }`}
                >
                  <h3 className="mb-1 text-lg">{project.title}</h3>
                  <p className="text-muted-foreground text-sm line-clamp-2">
                    {project.description}
                  </p>
                </motion.button>
              ))}
            </div>
          </div>

          {/* 3D Project card */}
          <div className="lg:col-span-3">
            <motion.div className="h-full w-full">
              <div className="surface surface-hover flex h-full flex-col overflow-hidden bg-card">
                <div className="relative aspect-video overflow-hidden">
                  {activeProject.slug ? (
                    <Link href={`/projects/${activeProject.slug}`} aria-label={`Open ${activeProject.title} details`} className="relative block h-full w-full cursor-pointer">
                      <Image
                        src={activeProject.image || '/placeholder.svg'}
                        alt={activeProject.title}
                        fill
                        sizes="(max-width: 1024px) 100vw, 60vw"
                        className="object-cover transition-transform duration-300 hover:scale-105"
                        priority
                      />
                    </Link>
                  ) : activeProject.link ? (
                    <Link href={activeProject.link} target="_blank" rel="noopener noreferrer" aria-label={`Open ${activeProject.title} demo`} className="relative block h-full w-full cursor-pointer">
                      <Image
                        src={activeProject.image || '/placeholder.svg'}
                        alt={activeProject.title}
                        fill
                        sizes="(max-width: 1024px) 100vw, 60vw"
                        className="object-cover transition-transform duration-300 hover:scale-105"
                        priority
                      />
                    </Link>
                  ) : activeProject.github ? (
                    <Link href={activeProject.github} target="_blank" rel="noopener noreferrer" aria-label={`Open ${activeProject.title} repository`} className="relative block h-full w-full cursor-pointer">
                      <Image
                        src={activeProject.image || '/placeholder.svg'}
                        alt={activeProject.title}
                        fill
                        sizes="(max-width: 1024px) 100vw, 60vw"
                        className="object-cover transition-transform duration-300 hover:scale-105"
                        priority
                      />
                    </Link>
                  ) : (
                    <Image
                      src={activeProject.image || '/placeholder.svg'}
                      alt={activeProject.title}
                      fill
                      sizes="(max-width: 1024px) 100vw, 60vw"
                      className="object-cover transition-transform duration-300 hover:scale-105"
                      priority
                    />
                  )}
                  <div className="absolute left-3 top-3 bg-background/90 px-2 py-1 font-mono text-[11px] uppercase tracking-[0.16em] text-primary backdrop-blur-sm">
                    Featured
                  </div>
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <h3 className="text-2xl font-bold mb-2">{activeProject.title}</h3>
                  <p className="text-muted-foreground mb-4 flex-1">{activeProject.description}</p>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {activeProject.tags.map(tagId => {
                      const tag = tags.find(t => t.id === tagId);
                      return tag ? (
                        <Badge key={tag.id} variant="secondary">
                          {tag.name}
                        </Badge>
                      ) : null;
                    })}
                  </div>

                  <div className="flex flex-wrap gap-3">
                    {activeProject.slug && (
                      <Button asChild size="sm" variant="default">
                        <Link href={`/projects/${activeProject.slug}`}>View Details</Link>
                      </Button>
                    )}
                    {activeProject.link && <ProjectDemoDialog url={activeProject.link} title={activeProject.title} />}
                    {activeProject.github && (
                      <Button asChild size="sm" variant="outline">
                        <Link href={activeProject.github} target="_blank" rel="noopener noreferrer">
                          <Github className="h-4 w-4 mr-1" />
                          Code
                        </Link>
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        <div className="flex justify-center mt-12">
          <Button asChild size="lg">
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
