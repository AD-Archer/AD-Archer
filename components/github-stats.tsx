'use client';

import { withClientSide } from '../app/contact/components/client-component';
import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { Github, ImageOff } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';
import { useTheme } from 'next-themes';

function statSources(dark: boolean) {
  const title = dark ? 'F2643A' : 'B3451C';
  const text = dark ? 'F4EFE4' : '161C1A';
  const icon = dark ? '3CB89A' : '0F6E62';
  const bg = dark ? '161C19' : 'FFFdf8';
  const muted = dark ? 'C4BDB0' : '4A5550';

  return [
    {
      src: `https://github-readme-stats.vercel.app/api?username=ad-archer&show_icons=true&hide_border=true&theme=transparent&title_color=${title}&text_color=${text}&icon_color=${icon}&bg_color=${bg}`,
      alt: "Antonio Archer's GitHub Stats ad-archer",
    },
    {
      src: `https://streak-stats.demolab.com?user=ad-archer&hide_border=true&mode=weekly&background=${bg}&ring=${title}&fire=${title}&currStreakNum=${text}&sideNums=${text}&currStreakLabel=${muted}&sideLabels=${muted}&dates=${muted}`,
      alt: "Antonio Archer's GitHub Weekly Streak ad-archer",
      // This widget renders as a wide banner (~2.5:1), unlike the other two.
      // Squeezed into a half/third-width column it shrinks to a sliver with
      // huge letterboxing, so it always gets the full row width instead.
      wide: true,
    },
    {
      src: `https://github-readme-stats.vercel.app/api/top-langs/?username=ad-archer&layout=compact&hide_border=true&bg_color=${bg}&text_color=${text}&title_color=${title}`,
      alt: "Antonio Archer's Top Programming Languages ad-archer",
    },
  ];
}

// Tailwind needs full class strings to appear literally somewhere for its
// scanner to pick them up, so the grid layout per visible-card-count is a
// lookup table rather than a computed string. Each count already forms a
// balanced, centered shape on its own (a single card, a pair, or a full
// row of three), so the profile CTA below only needs to appear when a
// count would otherwise leave the section empty or a single card looking
// stranded next to nothing.
const GRID_LAYOUT: Record<number, string> = {
  3: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3',
  2: 'grid-cols-1 sm:grid-cols-2 max-w-2xl mx-auto',
  1: 'grid-cols-1 max-w-sm mx-auto',
};

function GithubStatCard({
  src,
  alt,
  wide,
  onFail,
}: {
  src: string;
  alt: string;
  wide?: boolean;
  onFail: () => void;
}) {
  return (
    <Card className="surface surface-hover border-primary/20">
      <CardContent className="p-6">
        <Link href="https://github.com/ad-archer" target="_blank" rel="noopener noreferrer">
          <div className={`relative w-full ${wide ? 'h-[160px] sm:h-[200px]' : 'h-[200px]'}`}>
            <Image
              src={src}
              alt={alt}
              fill
              sizes={wide ? '100vw' : '(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw'}
              className="object-contain"
              unoptimized
              onError={onFail}
            />
          </div>
        </Link>
      </CardContent>
    </Card>
  );
}

function GithubProfileCard() {
  return (
    <Card className="surface surface-hover flex cursor-pointer items-center justify-center border-primary/20">
      <Link
        href="https://github.com/ad-archer"
        target="_blank"
        rel="noopener noreferrer"
        className="flex h-full w-full flex-col items-center justify-center p-6 text-primary"
      >
        <Github className="mb-2 h-10 w-10" />
        <span className="font-display text-lg">View GitHub Profile</span>
      </Link>
    </Card>
  );
}

function GithubStats() {
  const { resolvedTheme } = useTheme();
  const STATS = statSources(resolvedTheme === 'dark');
  const [failed, setFailed] = useState<boolean[]>(() => statSources(false).map(() => false));
  const failCount = failed.filter(Boolean).length;
  const allFailed = failCount === STATS.length;

  const visibleWide = STATS.filter((s, i) => s.wide && !failed[i]);
  const visibleNarrow = STATS.filter((s, i) => !s.wide && !failed[i]);

  // The profile CTA is otherwise redundant (GitHub is already linked from
  // the footer and contact page) so it only reappears when every widget is
  // down and the section would otherwise be just an error message with no
  // way to actually reach the profile.
  const gridCols = GRID_LAYOUT[allFailed ? 2 : visibleNarrow.length] ?? GRID_LAYOUT[3];

  return (
    <section id="github" className="scroll-mt-20 py-16 md:py-24">
      <div className="container px-4 md:px-6">
        <div className="mb-12 flex flex-col items-start">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <p className="kicker mb-3">02 / In the open</p>
            <h2 className="mb-4 text-4xl md:text-6xl">GitHub Activity</h2>
            <p className="max-w-[640px] text-muted-foreground">
              Check out my open source contributions and coding activity on GitHub.
            </p>
          </motion.div>
        </div>

        {!allFailed && visibleWide.length > 0 && (
          <div className="grid grid-cols-1 gap-8 mb-8">
            {visibleWide.map(stat => {
              const i = STATS.indexOf(stat);
              return (
                <GithubStatCard
                  key={stat.src}
                  src={stat.src}
                  alt={stat.alt}
                  wide
                  onFail={() => setFailed(prev => prev.map((f, idx) => (idx === i ? true : f)))}
                />
              );
            })}
          </div>
        )}

        {allFailed ? (
          <div className={`grid gap-12 ${gridCols}`}>
            <Card className="surface border-primary/20">
              <CardContent className="flex h-[200px] flex-col items-center justify-center gap-2 p-6 text-muted-foreground">
                <ImageOff className="h-8 w-8" />
                <span className="text-sm">GitHub stats are temporarily unavailable</span>
              </CardContent>
            </Card>
            <GithubProfileCard />
          </div>
        ) : (
          visibleNarrow.length > 0 && (
            <div className={`grid gap-12 ${gridCols}`}>
              {visibleNarrow.map(stat => {
                const i = STATS.indexOf(stat);
                return (
                  <GithubStatCard
                    key={stat.src}
                    src={stat.src}
                    alt={stat.alt}
                    onFail={() => setFailed(prev => prev.map((f, idx) => (idx === i ? true : f)))}
                  />
                );
              })}
            </div>
          )
        )}
      </div>
    </section>
  );
}

export default withClientSide(GithubStats, { loadingType: 'card' });
