import Link from 'next/link';
import { Github, Linkedin, Mail, Twitter } from 'lucide-react';

const links = [
  { href: '/', label: 'Home' },
  { href: '/projects', label: 'Projects' },
  { href: '/publications', label: 'Publications' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
];

const socials = [
  { href: 'https://github.com/ad-archer', label: 'GitHub', icon: Github },
  { href: 'https://linkedin.com/in/antonio-archer', label: 'LinkedIn', icon: Linkedin },
  { href: 'https://twitter.com/ad_archer_', label: 'Twitter', icon: Twitter },
  { href: 'mailto:antonioarcher.dev@gmail.com', label: 'Email', icon: Mail },
];

export default function Footer() {
  return (
    <footer className="mt-8 w-full border-t border-border bg-background">
      <div className="container py-12 md:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-7">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <span className="relative grid h-9 w-9 place-items-center border border-foreground/15 font-mono text-[11px]">
                <span className="absolute left-0 top-0 h-1.5 w-1.5 bg-primary" aria-hidden />
                AA
              </span>
              <span className="font-display text-2xl tracking-tight">
                Antonio <span className="italic text-primary">Archer</span>
              </span>
            </Link>
            <p className="mt-4 max-w-md text-muted-foreground">
              Software developer specializing in modern web technologies and creative solutions.
            </p>
            <div className="mt-6 flex items-center gap-2">
              {socials.map(item => {
                const Icon = item.icon;
                const external = item.href.startsWith('http');
                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    target={external ? '_blank' : undefined}
                    rel={external ? 'noreferrer' : undefined}
                    aria-label={item.label}
                    className="grid h-10 w-10 place-items-center border border-border text-foreground transition-colors hover:border-primary hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <Icon className="h-4 w-4" />
                  </Link>
                );
              })}
            </div>
          </div>

          <div className="md:col-span-5 md:justify-self-end">
            <h2 className="font-mono text-[11px] uppercase tracking-[0.2em] text-primary">Index</h2>
            <ul className="mt-4 grid grid-cols-2 gap-x-8 gap-y-2">
              {links.map(item => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-border pt-6 font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {new Date().getFullYear()} Antonio Archer. All rights reserved.</p>
          <p>Philadelphia · DevOps &amp; AI</p>
        </div>
      </div>
    </footer>
  );
}
