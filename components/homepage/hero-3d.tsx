import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';

export default function Hero3D() {
  return (
    <section className="border-b border-border">
      <div className="grid lg:grid-cols-2">
        <div className="flex flex-col justify-end px-4 py-12 md:px-8 md:py-16 lg:min-h-[88vh] lg:py-20">
          <h2 className="max-w-[8ch] text-[clamp(3.25rem,7vw,6rem)] leading-[0.88] tracking-tight text-foreground">
            Antonio Archer
          </h2>
          <p className="mt-6 max-w-md text-xl text-foreground sm:text-2xl">
            Full Stack Developer &amp; AI Enthusiast
          </p>
          <p className="mt-3 max-w-md text-base leading-relaxed text-muted-foreground sm:text-lg">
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

        <figure className="relative min-h-[72vh] lg:min-h-[88vh]">
          <Image
            src="/images/antonioarcher.webp"
            alt="Antonio Archer"
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover object-[center_18%]"
          />
          <figcaption className="absolute bottom-0 left-0 bg-background px-4 py-3 text-sm text-foreground md:px-6">
            Philadelphia, PA
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
