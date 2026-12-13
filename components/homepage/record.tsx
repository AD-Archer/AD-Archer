import Image from 'next/image';
import Link from 'next/link';
import { highlights } from '@/lib/data';

const shown = highlights.slice(0, 3);

export default function Record() {
  if (shown.length === 0) {
    return null;
  }

  return (
    <section id="highlights" className="scroll-mt-20 border-b border-border" aria-label="Highlights">
      <div className="container px-4 py-16 md:px-6 md:py-20">
        <h2 className="text-4xl tracking-tight md:text-6xl">Highlights</h2>
      </div>

      <div className="grid md:grid-cols-3">
        {shown.map(item => {
          const external = item.href.startsWith('http');
          return (
            <Link
              key={item.title}
              href={item.href}
              target={external ? '_blank' : undefined}
              rel={external ? 'noreferrer' : undefined}
              className="group block border-t border-border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring md:border-t-0 md:border-l md:first:border-l-0"
            >
              <figure>
                <div className="relative aspect-[4/3] bg-muted">
                  <Image
                    src={item.image}
                    alt={item.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className={
                      item.imageFit === 'contain' || item.image.includes('logo')
                        ? 'object-contain p-6'
                        : 'object-cover'
                    }
                  />
                </div>
                <figcaption className="px-4 py-5 md:px-6">
                  <p className="text-2xl tracking-tight text-foreground group-hover:text-primary">
                    {item.title}
                  </p>
                  <p className="mt-1 text-sm text-muted-foreground">{item.detail}</p>
                </figcaption>
              </figure>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
