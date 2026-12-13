import { getPublicationBySlug, publications } from '@/lib/data';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';

export function generateStaticParams() {
  return publications.filter(publication => publication.slug).map(publication => ({
    slug: publication.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const publication = getPublicationBySlug(slug);
  if (!publication) {
    return {};
  }

  return {
    title: `${publication.title} | Antonio Archer`,
    description: publication.description,
    alternates: { canonical: `https://www.antonioarcher.com/publications/${publication.slug}` },
    openGraph: {
      title: publication.title,
      description: publication.description,
      url: `https://www.antonioarcher.com/publications/${publication.slug}`,
      images: publication.image ? [{ url: publication.image }] : [{ url: '/logo.webp' }],
    },
  };
}

function youtubeId(url: string) {
  try {
    const parsed = new URL(url);
    if (parsed.hostname.includes('youtu.be')) {
      return parsed.pathname.slice(1);
    }
    return parsed.searchParams.get('v');
  } catch {
    return null;
  }
}

export default async function PublicationPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const publication = getPublicationBySlug(slug);
  if (!publication) {
    notFound();
  }

  const sourceVideoId = youtubeId(publication.link);
  const videoId = publication.embed === false ? null : sourceVideoId;
  const date = publication.date
    ? new Date(publication.date).toLocaleString('en-US', { month: 'long', year: 'numeric' })
    : '';

  return (
    <article className="container px-4 py-16 md:px-6 md:py-24">
      <p className="text-sm text-muted-foreground">
        <Link href="/publications" className="hover:text-foreground">
          Publications
        </Link>
        {date ? ` · ${date}` : ''}
      </p>
      <h1 className="mt-4 max-w-4xl text-4xl tracking-tight md:text-6xl">{publication.title}</h1>
      <p className="mt-4 text-muted-foreground">{publication.publisher}</p>
      <p className="mt-6 max-w-2xl text-lg leading-relaxed">{publication.description}</p>

      {videoId ? (
        <div className="relative mt-10 aspect-video max-w-4xl overflow-hidden bg-muted">
          <iframe
            title={publication.title}
            src={`https://www.youtube.com/embed/${videoId}`}
            className="absolute inset-0 h-full w-full"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        </div>
      ) : publication.image ? (
        <a
          href={publication.link}
          target="_blank"
          rel="noreferrer"
          className="relative mt-10 block aspect-video max-w-4xl overflow-hidden bg-muted"
        >
          <Image
            src={publication.image}
            alt={publication.title}
            fill
            sizes="(max-width: 896px) 100vw, 896px"
            className="object-cover"
            priority
          />
        </a>
      ) : null}

      <a
        href={publication.link}
        target="_blank"
        rel="noreferrer"
        className="mt-8 inline-block text-sm text-primary underline-offset-4 hover:underline"
      >
        {sourceVideoId ? 'Watch on YouTube' : 'Read the original'}
      </a>
    </article>
  );
}
