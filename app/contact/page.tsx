'use client';

import { motion } from 'framer-motion';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Github, Linkedin, Mail, MapPin, AlertCircle, IdCard } from 'lucide-react';
import Link from 'next/link';
import AnimatedContactForm from './components/animated-contact-form';
import { useState } from 'react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import Image from 'next/image';
import SitePhoto from '@/components/site-photo';

export default function ContactPage() {
  const [showFallback, setShowFallback] = useState(false);

  return (
    <div className="container px-4 py-16 md:px-6 md:py-24">
      <div className="mb-10 grid items-center gap-8 lg:grid-cols-[minmax(0,1fr)_240px]">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
 <h1 className="mb-4 text-5xl text-foreground md:text-7xl">Get In Touch</h1>
          <p className="max-w-[640px] text-lg text-muted-foreground">
            Have a project in mind, want to collaborate, or hire? Feel free to reach out!
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="flex flex-col items-start"
        >
          <div className="relative h-48 w-40 overflow-hidden rounded-3xl border border-white/10 md:h-56 md:w-48">
            <Image
              src="/images/antonioarcher.webp"
              alt="Antonio Archer"
              fill
              sizes="192px"
              className="object-cover"
              priority
            />
          </div>
          <motion.a
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            href="https://s.blinq.me/z9wgm5sYJfBo43d4NS0y?n=Antonio&bs=iw&ida_v=control"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            aria-label="Add Antonio Archer to your contacts"
          >
            <IdCard className="h-4 w-4" />
            <span>Add Me To Your Contacts</span>
          </motion.a>
          <p className="mt-2 max-w-sm text-xs text-muted-foreground md:text-sm">
            Save my digital card so you always have my latest details.
          </p>
        </motion.div>
      </div>

      <SitePhoto
        src="/images/site/night-desk.jpg"
        alt="A notebook, pencil, and cup on a wooden table by a window at night"
      />

      {showFallback && (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <Alert variant="destructive" className="border-2">
            <AlertCircle className="h-5 w-5" />
            <AlertTitle>Email Service Issue</AlertTitle>
            <AlertDescription>
              We&apos;re having trouble with our email service. Please email me directly at{' '}
              <a href="mailto:antonioarcher.dev@gmail.com" className="font-bold underline">
              antonioarcher.dev@gmail.com
              </a>{' '}
              or use one of the contact methods below.
            </AlertDescription>
          </Alert>
        </motion.div>
      )}

      {/* Two-column layout for form and contact info */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
        {/* Contact Form */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="relative"
        >
          <Card className="surface h-full">
            <CardHeader>
              <CardTitle className="text-2xl">Send a Message</CardTitle>
              <CardDescription>
                Fill out the form below and I&apos;ll get back to you as soon as possible.
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-6">
              <AnimatedContactForm onError={() => setShowFallback(true)} />
            </CardContent>
          </Card>
        </motion.div>

        {/* Contact Information */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="relative"
        >
          <Card className="surface h-full">
            <CardHeader>
              <CardTitle className="text-2xl">Connect With Me</CardTitle>
              <CardDescription>Reach out directly or follow me on social media</CardDescription>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="flex flex-col space-y-6">
                <div className="flex flex-col divide-y divide-border">
                  {/* Email */}
                  <a
                    href="mailto:antonioarcher.dev@gmail.com"
                    className="group flex items-center gap-4 py-3 first:pt-0 text-foreground hover:text-primary transition-colors"
                  >
                    <Mail className="h-5 w-5 shrink-0 text-primary" />
                    <span>antonioarcher.dev@gmail.com</span>
                  </a>

                  {/* Location */}
                  <div className="flex items-center gap-4 py-3 text-foreground">
                    <MapPin className="h-5 w-5 shrink-0 text-primary" />
                    <span>Philadelphia, PA, USA</span>
                  </div>

                  {/* Digital Card */}
                  <a
                    href="https://s.blinq.me/z9wgm5sYJfBo43d4NS0y?n=Antonio&bs=iw&ida_v=control"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-4 py-3 last:pb-0 text-foreground hover:text-primary transition-colors"
                  >
                    <IdCard className="h-5 w-5 shrink-0 text-primary" />
                    <span>Save my contact card</span>
                  </a>
                </div>

                <div className="pt-2">
                  <p className="text-sm text-muted-foreground mb-4">
                    Response time: Usually within 48 hours
                  </p>
                  <div className="flex gap-4">
                    <Link
                      href="https://github.com/ad-archer"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="surface flex items-center gap-2 px-4 py-3 transition-colors hover:border-primary hover:bg-muted"
                    >
                      <Github className="h-6 w-6 text-primary" />
                      <span className="text-sm font-medium">GitHub</span>
                    </Link>

                    <Link
                      href="https://linkedin.com/in/antonio-archer"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="surface flex items-center gap-2 px-4 py-3 transition-colors hover:border-primary hover:bg-muted"
                    >
                      <Linkedin className="h-6 w-6 text-primary" />
                      <span className="text-sm font-medium">LinkedIn</span>
                    </Link>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
