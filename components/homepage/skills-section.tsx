import { skills, certifications, education, jobs } from '@/lib/data';
import { CompanyLink } from '@/components/company-link';

const groups = [
  { label: 'Backend', items: skills.backend },
  { label: 'Frontend', items: skills.frontend },
  { label: 'Databases', items: skills.databases },
  { label: 'Tools', items: skills.tools },
  { label: 'Hosting', items: skills.hosting },
];

export default function SkillsSection() {
  return (
    <section id="skills" className="scroll-mt-20">
      <div className="container px-4 py-16 md:px-6 md:py-24">
        <h2 className="text-4xl md:text-6xl">Skills &amp; Education</h2>
        <p className="mt-4 max-w-xl text-muted-foreground">
          My technical expertise, certifications, and educational background.
        </p>

        <div className="mt-12">
          {groups.map(group => (
            <div
              key={group.label}
              className="grid gap-3 border-t border-border py-6 md:grid-cols-[10rem_1fr] md:items-baseline"
            >
              <h3 className="text-sm text-muted-foreground">{group.label}</h3>
              <p className="text-xl leading-snug text-foreground md:text-2xl">
                {group.items.map(skill => skill.name).join(' · ')}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-20 grid gap-12 lg:grid-cols-2">
          <div>
            <h2 className="text-3xl md:text-4xl">Education</h2>
            <div className="mt-6">
              {education.map(edu => (
                <div key={edu.institution} className="border-t border-border py-5">
                  <p className="text-lg text-foreground">{edu.institution}</p>
                  <p className="mt-1 text-muted-foreground">
                    {edu.degree} in {edu.field}
                  </p>
                  <p className="mt-1 text-sm text-muted-foreground">{edu.years}</p>
                </div>
              ))}
            </div>
          </div>
          <div>
            <h2 className="text-3xl md:text-4xl">Certifications</h2>
            <div className="mt-6">
              {certifications.map(cert => (
                <div key={cert.title} className="border-t border-border py-5">
                  <div className="flex items-baseline justify-between gap-4">
                    <p className="text-lg text-foreground">{cert.title}</p>
                    <p className="shrink-0 text-sm text-muted-foreground">{cert.date}</p>
                  </div>
                  <p className="mt-1 text-muted-foreground">{cert.issuer}</p>
                  {cert.link ? (
                    <a
                      href={cert.link}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-2 inline-block text-sm text-primary underline-offset-4 hover:underline"
                    >
                      View certificate
                    </a>
                  ) : null}
                </div>
              ))}
            </div>
          </div>
        </div>

        <h2 className="mt-20 text-4xl md:text-5xl">Professional Experience</h2>
        <p className="mt-4 max-w-xl text-muted-foreground">
          My career journey and professional achievements.
        </p>

        <div className="mt-8">
          {jobs.map(job => (
            <article key={`${job.title}-${job.duration}`} className="border-t border-border py-8">
              <div className="grid gap-4 md:grid-cols-[14rem_1fr]">
                <div>
                  <p className="text-sm text-foreground">{job.duration}</p>
                  <p className="mt-1 text-sm text-muted-foreground">{job.location}</p>
                </div>
                <div>
                  <h3 className="text-2xl">{job.title}</h3>
                  <p className="mt-1 text-muted-foreground">
                    <CompanyLink name={job.company} url={job.companyUrl} />
                  </p>
                  <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed">
                    {job.achievements.map(achievement => (
                      <li key={achievement}>{achievement}</li>
                    ))}
                  </ul>
                  <p className="mt-4 text-sm text-muted-foreground">{job.techStack.join(' · ')}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
