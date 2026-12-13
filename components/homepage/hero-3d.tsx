import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';

export default function Hero3D() {
  return (
    <section className="relative">
      <div className="container grid items-end gap-10 py-12 md:py-16 lg:grid-cols-12 lg:py-20">
        <div className="lg:col-span-7">
          <h2 className="text-5xl tracking-tight text-foreground sm:text-6xl lg:text-7xl">
            Antonio Archer
          </h2>
          <p className="mt-4 text-xl text-foreground sm:text-2xl">
            Full Stack Developer &amp; AI Enthusiast
          </p>
          <p className="mt-3 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            Building innovative web solutions with modern technologies. Teen Engineering Fellow at
            Hack Club, organizing Phantom, Stardance, and Capitol.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg">
              <Link href="/#programs">Hack Club programs</Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/projects">View Projects</Link>
            </Button>
          </div>
        </div>

        <figure className="lg:col-span-5">
          <div className="relative mx-auto aspect-[4/5] w-full max-w-md overflow-hidden">
            <Image
              src="/images/antonioarcher.webp"
              alt="Antonio Archer"
              fill
              sizes="(max-width: 1024px) 90vw, 420px"
              className="object-cover"
              priority
            />
          </div>
          <figcaption className="mt-3 text-sm text-muted-foreground">Philadelphia, PA</figcaption>
        </figure>
      </div>
    </section>
  );
}
