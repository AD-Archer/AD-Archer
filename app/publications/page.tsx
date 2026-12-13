'use client';

import { useState } from 'react';
import { getPublicationsWithProjectVideos, publicationHref } from '@/lib/data';
import { Input } from '@/components/ui/input';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Search, X } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

export default function PublicationsPage() {
  const publicationEntries = getPublicationsWithProjectVideos();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', 'Self', 'Mention', 'Quote', 'Article', 'Video'];

  const filteredByCategory =
    selectedCategory === 'All'
      ? publicationEntries
      : publicationEntries.filter(
          pub =>
            pub.category === selectedCategory ||
            pub.additionalCategories?.includes(selectedCategory)
        );

  const filteredPublications = searchQuery.trim()
    ? filteredByCategory.filter(pub => {
        const q = searchQuery.toLowerCase();
        return (
          pub.title.toLowerCase().includes(q) ||
          pub.description.toLowerCase().includes(q) ||
          pub.publisher.toLowerCase().includes(q)
        );
      })
    : filteredByCategory;

  const formatPublicationDate = (rawDate?: string) => {
    if (!rawDate) {
      return '';
    }

    const d = new Date(rawDate);
    if (Number.isNaN(d.getTime())) {
      return rawDate;
    }

    return d.toLocaleString('en-US', { month: 'long', year: 'numeric' });
  };

  return (
    <div className="container px-4 py-16 md:px-6 md:py-24">
      <h1 className="mb-4 text-5xl md:text-7xl">Publications &amp; Mentions</h1>
      <p className="mb-8 max-w-[640px] text-muted-foreground">
        A collection of articles, mentions, technical writing, and project demos where I&apos;ve
        been featured or documented my work.
      </p>

      <Tabs value={selectedCategory} onValueChange={setSelectedCategory} className="mb-6">
        <div className="flex justify-start overflow-x-auto">
          <TabsList className="h-auto w-max">
            {categories.map(cat => (
              <TabsTrigger key={cat} value={cat}>
                {cat}
              </TabsTrigger>
            ))}
          </TabsList>
        </div>
      </Tabs>

      <div className="relative mb-10 w-full max-w-md">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          type="text"
          placeholder="Search publications and demos..."
          value={searchQuery}
          onChange={e => setSearchQuery(e.target.value)}
          className="pl-10 pr-10"
        />
        {searchQuery ? (
          <button
            onClick={() => setSearchQuery('')}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
            aria-label="Clear search"
          >
            <X className="h-4 w-4" />
          </button>
        ) : null}
      </div>

      <div>
        {filteredPublications.map(pub => {
          const href = publicationHref(pub);
          const external = href.startsWith('http');
          return (
          <article key={pub.id} className="grid gap-6 border-t border-border py-8 md:grid-cols-[280px_1fr] md:items-start">
            <Link
              href={href}
              target={external ? '_blank' : undefined}
              rel={external ? 'noopener noreferrer' : undefined}
              className="relative block aspect-video overflow-hidden bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {pub.image ? (
                <Image
                  src={pub.image}
                  alt={pub.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 280px"
                  className="object-cover"
                />
              ) : null}
            </Link>
            <div>
              <p className="text-sm text-muted-foreground">
                {pub.publisher}
                {pub.date ? ` · ${formatPublicationDate(pub.date)}` : ''}
              </p>
              <h2 className="mt-2 text-2xl tracking-tight md:text-3xl">
                <Link
                  href={href}
                  target={external ? '_blank' : undefined}
                  rel={external ? 'noopener noreferrer' : undefined}
                  className="hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  {pub.title}
                </Link>
              </h2>
              <p className="mt-3 max-w-2xl text-muted-foreground">{pub.description}</p>
              <p className="mt-4 text-sm text-primary">
                {pub.category === 'Video' ? 'Watch' : 'Read'}
              </p>
            </div>
          </article>
          );
        })}
      </div>

      {filteredPublications.length === 0 ? (
        <p className="border-t border-border py-12 text-muted-foreground">
          No publications match your search.
        </p>
      ) : null}
    </div>
  );
}
