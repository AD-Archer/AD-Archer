import { Button } from '@/components/ui/button';
import { Mail, FileText } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { jobs, education, certifications } from '@/lib/data';
import { CompanyLink } from '@/components/company-link';

export default function AboutPage() {
  return (
    <div>
      <div className="container px-4 py-16 md:px-6 md:py-24">
        <h1 className="text-5xl md:text-7xl">About Me</h1>
        <p className="mt-4 max-w-[640px] text-muted-foreground">
          Get to know more about my background, experience, and what drives me as a developer.
        </p>
      </div>

      <figure className="border-y border-border">
        <div className="relative h-[70vh] min-h-[420px]">
          <Image
            src="/images/publications/graduation.webp"
            alt="Antonio Archer giving the valedictorian speech at Belmont Charter High School"
            fill
            priority
            sizes="100vw"
            className="object-cover object-[center_30%]"
          />
        </div>
        <figcaption className="container flex flex-col gap-3 px-4 py-6 md:flex-row md:items-end md:justify-between md:px-6">
          <div>
            <p className="text-2xl tracking-tight md:text-3xl">Valedictorian, class of 2024</p>
            <p className="mt-1 text-sm text-muted-foreground">Belmont Charter High School</p>
          </div>
          <a
            href="https://www.youtube.com/watch?v=Y8GJvQwy790"
            target="_blank"
            rel="noreferrer"
            className="text-sm text-primary underline-offset-4 hover:underline"
          >
            Watch the speech
          </a>
        </figcaption>
      </figure>

      <div className="container px-4 py-16 md:px-6 md:py-24">
        <div className="grid grid-cols-1 items-start gap-12 md:grid-cols-2">
          <figure>
            <div className="relative aspect-[4/5] max-w-[420px] overflow-hidden">
              <Image
                src="/images/antonioarcher.webp"
                alt="Antonio Archer"
                fill
                sizes="(max-width: 768px) 100vw, 420px"
                className="object-cover"
              />
            </div>
            <figcaption className="mt-3 text-sm text-muted-foreground">Philadelphia, PA</figcaption>
          </figure>

          <div className="space-y-6">
            <div>
              <h2 className="mb-4 text-4xl">Antonio Archer</h2>
              <p className="mb-4 text-muted-foreground">
                Crafting innovative web solutions with React.js, JavaScript, and Python. Dedicated
                to making technology both fun and practical while improving human lives.
              </p>
              <p className="text-muted-foreground">
                When I&#39;m not coding, you can find me exploring new technologies, contributing to
                open-source projects, or sharing my knowledge through LinkedIn posts and community
                events. I believe in continuous learning and pushing the boundaries of what&#39;s
                possible using technologies.
              </p>
            </div>

            <div className="flex flex-col gap-4 sm:flex-row">
              <Button asChild size="lg">
                <Link href="/contact">
                  <Mail className="mr-2 h-4 w-4" />
                  Contact Me
                </Link>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <Link href="https://adarcher.app/resume" target="_blank" rel="noopener noreferrer">
                  <FileText className="mr-2 h-4 w-4" />
                  View Resume
                </Link>
              </Button>
            </div>
          </div>
        </div>

        <h2 className="mb-8 mt-20 text-4xl md:text-5xl">My Journey</h2>

        <div className="grid gap-16 lg:grid-cols-2">
          <div>
            <h3 className="text-2xl">Education</h3>
            {education.map(edu => (
              <div key={edu.institution} className="border-t border-border py-5">
                <p className="text-lg">{edu.degree}</p>
                <p className="text-muted-foreground">
                  {edu.institution} · {edu.years}
                </p>
                <p className="mt-2">{edu.field}</p>
              </div>
            ))}
          </div>

          <div>
            <h3 className="text-2xl">Certifications</h3>
            {certifications.map(cert => (
              <div key={cert.title} className="border-t border-border py-5">
                <p className="font-medium">{cert.title}</p>
                <p className="text-sm text-muted-foreground">
                  {cert.issuer} · {cert.date}
                </p>
                {cert.credentialId ? (
                  <p className="mt-1 text-xs text-muted-foreground">ID: {cert.credentialId}</p>
                ) : null}
                {cert.link ? (
                  <Button variant="link" size="sm" className="mt-2 h-auto p-0" asChild>
                    <Link href={cert.link} target="_blank" rel="noopener noreferrer">
                      View Credential
                    </Link>
                  </Button>
                ) : null}
              </div>
            ))}
          </div>
        </div>

        <h3 className="mb-2 mt-16 text-2xl">Work Experience</h3>
        {jobs.map(job => (
          <article key={`${job.title}-${job.duration}`} className="border-t border-border py-8">
            <h4 className="text-xl">{job.title}</h4>
            <p className="text-muted-foreground">
              <CompanyLink name={job.company} url={job.companyUrl} /> · {job.duration}
            </p>
            <p className="text-muted-foreground">{job.location}</p>
            <ul className="mt-3 list-disc space-y-1 pl-5">
              {job.achievements.map(achievement => (
                <li key={achievement}>{achievement}</li>
              ))}
            </ul>
            <p className="mt-3 text-sm text-muted-foreground">{job.techStack.join(' · ')}</p>
          </article>
        ))}

        <div className="mt-20 max-w-2xl">
          <h2 className="mb-4 text-4xl md:text-5xl">Let&#39;s Work Together</h2>
          <p className="mb-6 text-muted-foreground">
            I&#39;m always open to discussing new projects, creative ideas, or opportunities to be
            part of your vision.
          </p>
          <Button asChild size="lg">
            <Link href="/contact">Get In Touch</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
