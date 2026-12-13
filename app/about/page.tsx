'use client';

import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Mail, FileText, Briefcase, GraduationCap, Award } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { jobs, education, certifications } from '@/lib/data';
import { CompanyLink } from '@/components/company-link';

export default function AboutPage() {
  return (
    <div className="container px-4 py-16 md:px-6 md:py-24">
      <div className="mb-12 flex flex-col items-start">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <p className="kicker mb-3">About</p>
          <h1 className="mb-4 text-5xl md:text-7xl">About Me</h1>
          <p className="max-w-[640px] text-muted-foreground">
            Get to know more about my background, experience, and what drives me as a developer.
          </p>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-16">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="relative"
        >
          <div className="relative mx-auto max-w-[360px]">
            <div className="absolute -left-3 -top-3 h-12 w-12 border-l-2 border-t-2 border-primary" aria-hidden />
            <div className="absolute -bottom-3 -right-3 h-12 w-12 border-b-2 border-r-2 border-primary" aria-hidden />
            <div className="relative aspect-[4/5] overflow-hidden border border-border bg-card">
              <Image
                src="/images/antonioarcher.webp"
                alt="Antonio Archer"
                fill
                sizes="(max-width: 400px) 100vw, 360px"
                className="object-cover"
                priority
              />
            </div>
          </div>
          <span className="absolute right-6 top-8 bg-primary px-2 py-1 font-mono text-[11px] uppercase tracking-[0.16em] text-primary-foreground">
            Hello
          </span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="space-y-6"
        >
          <div>
            <h2 className="mb-4 text-4xl">Antonio Archer</h2>
            <p className="text-muted-foreground mb-4">
              Crafting innovative web solutions with React.js, JavaScript, and Python. Dedicated to
              making technology both fun and practical while improving human lives.
            </p>
            <p className="text-muted-foreground">
              When I&#39;m not coding, you can find me exploring new technologies, contributing to
              open-source projects, or sharing my knowledge through LinkedIn posts and community
              events. I believe in continuous learning and pushing the boundaries of what&#39;s
              possible using technologies.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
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
        </motion.div>
      </div>

      <div className="space-y-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <p className="kicker mb-3">Journey</p>
          <h2 className="mb-6 text-4xl md:text-5xl">My Journey</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
            <div className="surface bg-card p-6">
              <h3 className="text-2xl font-bold mb-4 flex items-center">
                <GraduationCap className="mr-2 h-6 w-6 text-primary" />
                Education
              </h3>
              <div className="relative border-l-2 border-primary/50 ml-4 pl-8 space-y-8">
                {education.map((edu, index) => (
                  <div key={index} className="relative">
                    <div className="absolute -left-10 top-0 w-6 h-6 rounded-full bg-primary"></div>
                    <h3 className="text-xl font-bold">{edu.degree}</h3>
                    <p className="text-muted-foreground">
                      {edu.institution} • {edu.years}
                    </p>
                    <p className="mt-2">{edu.field}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="surface bg-card p-6">
              <h3 className="text-2xl font-bold mb-4 flex items-center">
                <Award className="mr-2 h-6 w-6 text-primary" />
                Certifications
              </h3>
              <div className="divide-y divide-border">
                {certifications.map((cert, index) => (
                  <div key={index} className="py-4 first:pt-0 last:pb-0">
                    <h4 className="font-bold">{cert.title}</h4>
                    <p className="text-muted-foreground text-sm">
                      {cert.issuer} • {cert.date}
                    </p>
                    {cert.credentialId && (
                      <p className="text-xs text-muted-foreground mt-1">
                        ID: {cert.credentialId}
                      </p>
                    )}
                    {cert.link && (
                      <Button variant="link" size="sm" className="p-0 h-auto mt-2" asChild>
                        <Link href={cert.link} target="_blank" rel="noopener noreferrer">
                          View Credential
                        </Link>
                      </Button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="surface bg-card p-6">
            <h3 className="text-2xl font-bold mb-4 flex items-center">
              <Briefcase className="mr-2 h-6 w-6 text-primary" />
              Work Experience
            </h3>
            <div className="relative border-l-2 border-primary/50 ml-4 pl-8 space-y-8">
              {jobs.map((job, index) => (
                <div key={index} className="relative">
                  <div className="absolute -left-10 top-0 w-6 h-6 rounded-full bg-primary"></div>
                  <h3 className="text-xl font-bold">{job.title}</h3>
                  <p className="text-muted-foreground">
                    <CompanyLink name={job.company} url={job.companyUrl} /> • {job.duration}
                  </p>
                  <p className="text-muted-foreground mb-2">{job.location}</p>
                  <ul className="list-disc pl-5 space-y-1 mt-2">
                    {job.achievements.map((achievement, i) => (
                      <li key={i}>{achievement}</li>
                    ))}
                  </ul>
                  <div className="flex flex-wrap gap-2 mt-3">
                    {job.techStack.map((tech, i) => (
                      <span
                        key={i}
                        className="bg-primary/10 text-primary px-2 py-1 rounded-full text-xs"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="relative text-center"
        >
          <p className="kicker mb-3">Let&#39;s team up</p>
          <h2 className="mb-4 text-4xl md:text-5xl">Let&#39;s Work Together</h2>
          <p className="text-muted-foreground max-w-[800px] mx-auto mb-6">
            I&#39;m always open to discussing new projects, creative ideas, or opportunities to be
            part of your vision.
          </p>
          <Button asChild size="lg">
            <Link href="/contact">Get In Touch</Link>
          </Button>
        </motion.div>
      </div>
    </div>
  );
}
