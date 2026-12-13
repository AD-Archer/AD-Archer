import Image from 'next/image';
import { hackClubPrograms } from '@/lib/data';

export default function ProgramsSection() {
  return (
    <section id="programs" className="scroll-mt-20">
      <div className="container px-4 md:px-6">
        <div className="max-w-2xl border-t border-border py-16 md:py-20">
          <h2 className="text-4xl md:text-5xl">Programs I run</h2>
          <p className="mt-4 text-muted-foreground">
            Teen Engineering Fellow at The Hack Foundation. These are the hackathons I organize.
          </p>
        </div>

        <div>
          {hackClubPrograms.map((program, index) => {
            const copy = (
              <div>
                <p className="text-sm text-muted-foreground">{program.role}</p>
                <h3 className="mt-2 text-4xl md:text-5xl">{program.name}</h3>
                <p className="mt-4 max-w-md text-base leading-relaxed text-muted-foreground">
                  {program.summary}
                </p>
                {program.stats.length > 0 ? (
                  <p className="mt-6 max-w-md text-foreground">
                    {program.stats.map(stat => `${stat.value} ${stat.label}`).join(' · ')}
                  </p>
                ) : null}
                <p className="mt-3 max-w-md text-sm text-muted-foreground">{program.detail}</p>
                {program.href ? (
                  <a
                    href={program.href}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-6 inline-block text-sm text-primary underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    Visit {program.name}
                  </a>
                ) : null}
              </div>
            );

            const picture = (
              <figure>
                <Image
                  src={program.image}
                  alt={program.imageAlt}
                  width={1200}
                  height={900}
                  className="h-auto w-full"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </figure>
            );

            return (
              <article
                key={program.name}
                className="grid items-center gap-8 border-t border-border py-12 lg:grid-cols-2 lg:gap-16 lg:py-16"
              >
                {index % 2 === 1 ? (
                  <>
                    {copy}
                    {picture}
                  </>
                ) : (
                  <>
                    {picture}
                    {copy}
                  </>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
