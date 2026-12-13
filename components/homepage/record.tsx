import Image from 'next/image';
import Link from 'next/link';

const frames = [
  {
    src: '/images/publications/graduation.webp',
    alt: 'Antonio Archer giving the valedictorian speech at Belmont Charter High School',
    title: 'Valedictorian speech',
    detail: 'Belmont Charter High School, 2024',
    href: 'https://www.youtube.com/watch?v=Y8GJvQwy790',
    external: true,
  },
  {
    src: '/images/projects/philly-social/home.webp',
    alt: 'Home screen of Philly Social, a community app Antonio Archer built',
    title: 'Philly Social',
    detail: 'A community app for Philadelphia',
    href: '/projects/philly-social',
    external: false,
  },
  {
    src: '/images/publications/geocache.webp',
    alt: 'Map interface for Geocache Philly',
    title: 'Geocache Philly',
    detail: 'A neighborhood treasure map',
    href: 'https://devpost.com/software/geocachephilly',
    external: true,
  },
];

export default function Record() {
  return (
    <section className="border-b border-border" aria-label="Selected work and moments">
      <div className="container px-4 py-16 md:px-6 md:py-20">
        <h2 className="max-w-[14ch] text-4xl tracking-tight md:text-6xl">From Philadelphia</h2>
        <p className="mt-4 max-w-xl text-muted-foreground">
          The valedictorian speech, Philly Social, and Geocache Philly.
        </p>
      </div>

      <div className="grid md:grid-cols-3">
        {frames.map(frame => (
          <Link
            key={frame.title}
            href={frame.href}
            target={frame.external ? '_blank' : undefined}
            rel={frame.external ? 'noreferrer' : undefined}
            className="group block border-t border-border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring md:border-t-0 md:border-l md:first:border-l-0"
          >
            <figure>
              <div className="relative aspect-[4/3] bg-muted">
                <Image
                  src={frame.src}
                  alt={frame.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="px-4 py-5 md:px-6">
                <p className="text-2xl tracking-tight text-foreground group-hover:text-primary">
                  {frame.title}
                </p>
                <p className="mt-1 text-sm text-muted-foreground">{frame.detail}</p>
              </figcaption>
            </figure>
          </Link>
        ))}
      </div>
    </section>
  );
}
