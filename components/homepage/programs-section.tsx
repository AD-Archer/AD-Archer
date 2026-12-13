import { ArrowUpRight } from 'lucide-react';
import { hackClubPrograms } from '@/lib/data';

export default function ProgramsSection() {
  return (
    <section id="programs" className="scroll-mt-20 border-t border-border py-16 md:py-24">
      <div className="container px-4 md:px-6">
        <div className="mb-10 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="mb-2 text-sm font-medium text-primary">Hack Club</p>
            <h2 className="text-4xl md:text-5xl">Programs I run</h2>
          </div>
          <p className="max-w-md text-muted-foreground">
            Teen Engineering Fellow at The Hack Foundation. These are the hackathons I organize.
          </p>
        </div>

        <div className="grid gap-4 lg:grid-cols-3">
          {hackClubPrograms.map(program => {
            const inner = (
              <>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-sm text-accent">{program.role}</p>
                    <h3 className="mt-1 text-3xl">{program.name}</h3>
                  </div>
                  {program.href ? (
                    <ArrowUpRight className="mt-1 h-5 w-5 shrink-0 text-primary" aria-hidden />
                  ) : null}
                </div>
                <p className="mt-4 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {program.summary}
                </p>
                {program.stats.length > 0 ? (
                  <dl className="mt-6 grid grid-cols-3 gap-3">
                    {program.stats.map(stat => (
                      <div key={stat.label}>
                        <dt className="font-display text-xl text-foreground">{stat.value}</dt>
                        <dd className="text-xs text-muted-foreground">{stat.label}</dd>
                      </div>
                    ))}
                  </dl>
                ) : null}
                <p className="mt-5 text-xs text-muted-foreground">{program.detail}</p>
              </>
            );

            const className =
              'flex h-full flex-col rounded-2xl border border-border bg-card p-5 transition-colors hover:border-primary/70';

            return program.href ? (
              <a
                key={program.name}
                href={program.href}
                target="_blank"
                rel="noreferrer"
                className={`${className} focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring`}
              >
                {inner}
              </a>
            ) : (
              <article key={program.name} className={className}>
                {inner}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
