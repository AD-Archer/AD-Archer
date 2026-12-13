'use client';

import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

const ticker = [
  'Full Stack',
  'DevOps',
  'AI',
  'Philadelphia',
  'Open Source',
  'Modern Web',
];

export default function Hero3D() {
  const loop = [...ticker, ...ticker];

  return (
    <section className="relative overflow-hidden">
      <div className="container relative grid items-center gap-12 py-16 md:py-24 lg:grid-cols-12 lg:gap-8 lg:py-28">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="lg:col-span-7"
        >
          <p className="kicker mb-6 flex items-center gap-3">
            <span className="signal-dot inline-block h-2 w-2 rounded-full bg-primary" aria-hidden />
            01 / Philadelphia
          </p>
          <h2 className="max-w-3xl text-6xl text-foreground sm:text-7xl md:text-8xl">
            Antonio
            <span className="mt-1 block italic text-primary">Archer.</span>
          </h2>
          <p className="mt-6 max-w-xl font-display text-2xl text-foreground/90 sm:text-3xl">
            Full Stack Developer &amp; AI Enthusiast
          </p>
          <p className="mt-4 max-w-lg text-lg leading-relaxed text-muted-foreground">
            Building innovative web solutions with modern technologies
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg">
              <Link href="/projects">
                View Projects
                <ArrowUpRight className="ml-1" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/contact">Get in Touch</Link>
            </Button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.08 }}
          className="lg:col-span-5"
        >
          <figure className="relative mx-auto w-full max-w-md">
            <div className="absolute -left-3 -top-3 h-16 w-16 border-l-2 border-t-2 border-primary" aria-hidden />
            <div className="absolute -bottom-3 -right-3 h-16 w-16 border-b-2 border-r-2 border-primary" aria-hidden />
            <div className="relative aspect-[4/5] overflow-hidden border border-border bg-card">
              <Image
                src="/images/antonioarcher.webp"
                alt="Antonio Archer"
                fill
                sizes="(max-width: 1024px) 90vw, 420px"
                className="object-cover"
                priority
              />
            </div>
            <figcaption className="mt-4 flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
              <span>Portrait</span>
              <span>Philadelphia, PA</span>
            </figcaption>
          </figure>
        </motion.div>
      </div>

      <div className="border-y border-border bg-card/50" aria-hidden>
        <div className="marquee py-3">
          <div className="marquee-track">
            {loop.map((item, index) => (
              <span
                key={`${item}-${index}`}
                className="mx-4 font-mono text-[11px] uppercase tracking-[0.22em] text-muted-foreground"
              >
                <span className="mr-4 text-primary">✦</span>
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="container flex justify-center py-6">
        <a
          href="#github"
          className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          Scroll
          <ArrowDown className="h-3.5 w-3.5" />
        </a>
      </div>
    </section>
  );
}
