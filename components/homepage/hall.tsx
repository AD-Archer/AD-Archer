import Link from 'next/link';
import HallStage from '@/components/scene/hall-stage';
import { Button } from '@/components/ui/button';

export default function Hall() {
  return (
    <section className="relative isolate overflow-hidden" aria-label="Introduction">
      <HallStage />

      <div
        data-wall
        className="relative px-4 pt-8 md:px-8 lg:h-[64svh] lg:min-h-[540px] lg:pt-[5svh]"
      >
        <div className="lg:w-[46%]">
          <h2
            data-paint
            className="text-[clamp(3.75rem,19vw,8rem)] leading-[0.86] text-foreground lg:text-[min(9vw,17svh)]"
          >
            Antonio
            <br />
            Archer
          </h2>
          <div data-quiet className="mt-6 max-w-md lg:mt-[3.5svh]">
            <p className="text-xl text-foreground sm:text-2xl">
              Full Stack Developer &amp; AI Enthusiast
            </p>
            <p className="mt-2 text-base leading-relaxed text-foreground/80">
              Building innovative web solutions with modern technologies. Teen Engineering Fellow at
              Hack Club, organizing Phantom, Stardance, and Capitol.
            </p>
            <p className="mt-2 text-sm text-foreground/80">Philadelphia, PA</p>
          </div>
          <div data-quiet className="mt-6 flex w-fit flex-wrap gap-3">
            <Button asChild size="lg">
              <Link href="/#highlights">Highlights</Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/projects">View Projects</Link>
            </Button>
          </div>
        </div>

        <div className="relative mt-12 h-[23rem] sm:h-[32rem] lg:static lg:mt-0 lg:h-auto">
          <i
            data-open="1x1"
            data-door
            className="pointer-events-none absolute bottom-0 right-[8%] h-[76%] w-[30%] sm:h-[64%] lg:left-[51%] lg:right-auto lg:h-[56%] lg:w-[8.5%]"
          />
          <i
            data-open="6x4"
            className="pointer-events-none absolute left-4 top-0 h-[46%] w-[46%] lg:left-[64%] lg:right-[3%] lg:top-[8%] lg:h-[60%] lg:w-auto"
          />
        </div>
      </div>
      <div className="h-[36svh] min-h-[260px]" />
    </section>
  );
}
