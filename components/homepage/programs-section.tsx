import { hackClubPrograms } from '@/lib/data';

export default function ProgramsSection() {
  return (
    <section id="programs" className="scroll-mt-20 border-b border-border">
      <div className="container px-4 md:px-6">
        <div className="max-w-2xl py-16 md:py-20">
          <h2 className="text-4xl md:text-6xl">Programs I run</h2>
          <p className="mt-4 text-muted-foreground">
            Teen Engineering Fellow at The Hack Foundation. These are the hackathons I organize.
          </p>
        </div>

        {hackClubPrograms.map(program => (
          <article key={program.name} className="border-t border-border py-12 md:py-16">
            <div className="grid gap-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-end">
              <div>
                <p className="text-sm text-muted-foreground">{program.role}</p>
                <h3 className="mt-2 text-[clamp(3.5rem,8vw,6rem)] leading-none tracking-tight">{program.name}</h3>
              </div>
              <div>
                <p className="max-w-md text-base leading-relaxed text-muted-foreground">{program.summary}</p>
                {program.stats.length > 0 ? (
                  <p className="mt-6 max-w-md text-lg text-foreground">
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
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
