'use client';

import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowLeft, Home } from 'lucide-react';

/**
 * Client component for the 404 Not Found page with animations
 * Provides a responsive and interactive error page with navigation options
 */
export default function NotFoundClient() {
  return (
    <div className="container flex min-h-[70vh] flex-col items-center justify-center px-4 py-16 text-center md:px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-md"
      >
        <p className="kicker mb-4">Missing page</p>
        <p className="font-display text-8xl tracking-tight text-primary md:text-9xl">404</p>
        <h1 className="mb-4 mt-4 text-3xl">Page Not Found</h1>
        <p className="mb-8 text-muted-foreground">
          The page you&apos;re looking for doesn&apos;t exist or has been moved. Please check the
          URL or navigate back to the homepage.
        </p>

        <div className="flex flex-col justify-center gap-4 sm:flex-row">
          <Button asChild variant="outline" className="flex items-center gap-2">
            <Link href="/">
              <Home className="h-4 w-4" />
              Back to Home
            </Link>
          </Button>
          <Button asChild variant="default" className="flex items-center gap-2">
            <Link href="/projects">
              <ArrowLeft className="h-4 w-4" />
              View Projects
            </Link>
          </Button>
        </div>
      </motion.div>
    </div>
  );
}
