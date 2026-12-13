'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { enabledProjects, tags, sortProjectsByFeaturedPriority } from '@/lib/data';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Search, X } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import ProjectDemoDialog from '@/app/projects/components/project-demo-dialog';

export default function ProjectsPage() {
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoaded, setIsLoaded] = useState(false);

  // Set loaded state after component mounts to trigger animations
  useEffect(() => {
    setIsLoaded(true);
  }, []);

  // Filter by tags first
  let filteredProjects = sortProjectsByFeaturedPriority(
    selectedTags.length > 0
      ? enabledProjects.filter(project => selectedTags.some(tag => project.tags.includes(tag)))
      : enabledProjects
  );

  // Then filter by search query
  if (searchQuery.trim()) {
    const query = searchQuery.toLowerCase();
    filteredProjects = filteredProjects.filter(
      project =>
        project.title.toLowerCase().includes(query) ||
        project.description.toLowerCase().includes(query)
    );
  }

  const toggleTag = (tagId: string) => {
    setSelectedTags(prev =>
      prev.includes(tagId) ? prev.filter(t => t !== tagId) : [...prev, tagId]
    );
  };

  return (
    <div className="relative min-h-screen">
      <div className="container px-4 py-16 md:px-6 md:py-24">
        <div className="mb-12 flex flex-col items-start">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="w-full"
          >
            <p className="kicker mb-3">Work</p>
            <h1 className="mb-4 text-5xl md:text-7xl">All Projects</h1>
            <p className="mb-8 max-w-[640px] text-muted-foreground">
              Browse through my complete portfolio of projects. Use the search and filters below to
              find specific types of projects.
            </p>
          </motion.div>

          {/* Search Bar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mb-8 w-full max-w-md"
          >
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Search projects by name or description..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className="pl-10 pr-10"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  aria-label="Clear search"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mb-8 flex flex-wrap gap-2"
          >
            {tags.map(tag => {
              const isSelected = selectedTags.includes(tag.id);
              return (
                <button
                  key={tag.id}
                  onClick={() => toggleTag(tag.id)}
                  className={`rounded-sm border px-3 py-1 font-mono text-[11px] uppercase tracking-wide transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                    isSelected
                      ? 'border-primary bg-primary text-primary-foreground'
                      : 'border-border bg-transparent text-foreground hover:border-primary/50 hover:bg-muted'
                  }`}
                >
                  {tag.name}
                </button>
              );
            })}
            {selectedTags.length > 0 && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setSelectedTags([])}
                className="text-xs hover:bg-muted"
              >
                Clear filters
              </Button>
            )}
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence>
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                transition={{
                  duration: 0.2, // Shortened the animation duration
                  delay: isLoaded ? index * 0.03 : 0, // Adjusted delay for smoother effect
                }}
                layout
                whileHover={{ y: -4 }}
              >
                <Card className="surface surface-hover flex h-full flex-col overflow-hidden">
                  <div className="group relative aspect-video overflow-hidden bg-muted">
                    {project.slug ? (
                      <Link
                        href={`/projects/${project.slug}`}
                        aria-label={`Open ${project.title} details`}
                        className="relative block h-full w-full cursor-pointer"
                      >
                        <Image
                          src={project.image || '/placeholder.svg'}
                          alt={project.title}
                          fill
                          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                          className="object-contain transition-transform duration-500 group-hover:scale-105"
                        />
                      </Link>
                    ) : project.link ? (
                      <Link
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Open ${project.title} demo`}
                        className="relative block h-full w-full cursor-pointer"
                      >
                        <Image
                          src={project.image || '/placeholder.svg'}
                          alt={project.title}
                          fill
                          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                          className="object-contain transition-transform duration-500 group-hover:scale-105"
                        />
                      </Link>
                    ) : project.github ? (
                      <Link
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Open ${project.title} repository`}
                        className="relative block h-full w-full cursor-pointer"
                      >
                        <Image
                          src={project.image || '/placeholder.svg'}
                          alt={project.title}
                          fill
                          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                          className="object-contain transition-transform duration-500 group-hover:scale-105"
                        />
                      </Link>
                    ) : (
                      <Image
                        src={project.image || '/placeholder.svg'}
                        alt={project.title}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-contain transition-transform duration-300"
                      />
                    )}
                    {project.featured && (
                      <div className="absolute left-3 top-3 bg-background/90 px-2 py-1 font-mono text-[11px] uppercase tracking-[0.16em] text-primary backdrop-blur-sm">
                        Featured
                      </div>
                    )}
                  </div>
                  <CardHeader>
                    <CardTitle>{project.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="flex-1">
                    <p className="text-muted-foreground">{project.description}</p>
                    <div className="flex flex-wrap gap-2 mt-4">
                      {project.tags.map(tagId => {
                        const tag = tags.find(t => t.id === tagId);
                        return tag ? (
                          <Badge key={tag.id} variant="secondary">
                            {tag.name}
                          </Badge>
                        ) : null;
                      })}
                    </div>
                  </CardContent>
                  <CardFooter className="flex gap-2">
                    {project.slug && (
                      <Button asChild size="sm" variant="default">
                        <Link href={`/projects/${project.slug}`}>View Details</Link>
                      </Button>
                    )}
                    {project.link && <ProjectDemoDialog url={project.link} title={project.title} />}
                  </CardFooter>
                </Card>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {filteredProjects.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12"
          >
            <p className="text-muted-foreground">
              No projects match your selected filters. Try selecting different tags.
            </p>
          </motion.div>
        )}
      </div>
    </div>
  );
}
