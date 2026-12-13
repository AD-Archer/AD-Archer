import { ArrowUpRight } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';

const highlights = [
  { value: '83,000', label: 'teens at Stardance' },
  { value: '7,000', label: 'Phantom users' },
  { value: '200,000+', label: 'hours of teen work' },
];

export default function Hero3D() {
  return (
    <section className="relative overflow-hidden">
      <div
        className="pointer-events-none absolute right-0 top-0 h-[28rem] w-[28rem] rounded-full bg-primary/20 blur-3xl"
        aria-hidden
      />
      <div className="container relative grid items-center gap-10 py-12 md:py-16 lg:grid-cols-12 lg:py-20">
        <div className="lg:col-span-7">
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
            <span className="h-1.5 w-1.5 rounded-full bg-primary" aria-hidden />
            Teen Engineering Fellow, Hack Club
          </p>
          <h2 className="text-5xl tracking-tight text-foreground sm:text-6xl lg:text-7xl">
            Antonio Archer
          </h2>
          <p className="mt-4 text-xl text-foreground sm:text-2xl">
            Full Stack Developer &amp; AI Enthusiast
          </p>
          <p className="mt-3 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            Building innovative web solutions with modern technologies, and organizing global
            hackathons for teens at Hack Club.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg">
              <Link href="/#programs">
                Hack Club programs
                <ArrowUpRight className="ml-1" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/projects">View Projects</Link>
            </Button>
          </div>
          <dl className="mt-10 grid max-w-xl grid-cols-3 gap-3 sm:gap-6">
            {highlights.map(item => (
              <div key={item.label}>
                <dt className="font-display text-2xl text-accent sm:text-3xl">{item.value}</dt>
                <dd className="mt-1 text-[11px] leading-snug text-muted-foreground sm:text-sm">{item.label}</dd>
              </div>
            ))}
          </dl>
        </div>

        <figure className="lg:col-span-5">
          <div className="relative mx-auto aspect-[4/5] w-full max-w-md overflow-hidden rounded-3xl border border-white/10 shadow-[0_30px_80px_-40px_hsl(var(--primary))]">
            <Image
              src="/images/antonioarcher.webp"
              alt="Antonio Archer"
              fill
              sizes="(max-width: 1024px) 90vw, 420px"
              className="object-cover"
              priority
            />
          </div>
          <figcaption className="mt-3 text-center text-sm text-muted-foreground">
            Philadelphia, PA
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
