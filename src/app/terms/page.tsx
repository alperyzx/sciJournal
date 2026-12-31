"use client";

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { CookieSettingsButton } from '@/components/CookieConsent';

export default function TermsPage() {
  const currentYear = new Date().getFullYear();
  return (
    <div className="min-h-screen modern-bg text-scijournal-text flex flex-col">
      <header className="fixed top-0 left-0 right-0 z-[999] bg-white/90 dark:bg-gray-950/95 backdrop-blur-md border-b border-gray-200 dark:border-gray-700 shadow-sm">
        <div className="container mx-auto px-3 sm:px-4 py-3 text-center relative">
          <Link href="/" className="inline-flex items-center gap-2">
            <Image src="/icon.svg" alt="" width={24} height={24} className="h-6 w-6" />
            <span className="text-lg font-semibold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-teal-400 dark:from-blue-400 dark:to-teal-300">SciJournal Digest</span>
          </Link>
          <Link href="/" aria-label="Back to home" title="Back" className="gap-2 whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 border border-input bg-background hover:bg-accent hover:text-accent-foreground py-2 flex h-10 w-10 items-center justify-center px-0 sm:w-auto sm:px-4 absolute right-3 top-1/2 transform -translate-y-1/2">
            <ArrowLeft className="h-4 w-4" />
            <span className="sr-only">Back to Home</span>
          </Link>
        </div>
      </header>

      <main className="flex-grow pt-24 px-4 pb-12 bg-gradient-to-br from-slate-50 via-white to-cyan-50 text-foreground dark:from-gray-950 dark:via-slate-950 dark:to-gray-900">
        <div className="mx-auto grid w-full max-w-6xl items-start gap-6 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-8">
          <aside className="rounded-2xl border border-gray-200/70 bg-white/80 p-5 dark:border-gray-700/70 dark:bg-gray-900/80 lg:sticky lg:top-24">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">On this page</h2>
            <nav aria-label="Terms of service sections" className="mt-3">
              <ol className="space-y-2 text-sm">
                <li><a className="text-gray-700 hover:text-blue-600 dark:text-gray-300 dark:hover:text-blue-400" href="#agreement">01 · Agreement and updates</a></li>
                <li><a className="text-gray-700 hover:text-blue-600 dark:text-gray-300 dark:hover:text-blue-400" href="#service">02 · The service</a></li>
                <li><a className="text-gray-700 hover:text-blue-600 dark:text-gray-300 dark:hover:text-blue-400" href="#accounts">03 · Accounts</a></li>
                <li><a className="text-gray-700 hover:text-blue-600 dark:text-gray-300 dark:hover:text-blue-400" href="#acceptable-use">04 · Acceptable use</a></li>
                <li><a className="text-gray-700 hover:text-blue-600 dark:text-gray-300 dark:hover:text-blue-400" href="#votes">05 · Upvotes and rankings</a></li>
                <li><a className="text-gray-700 hover:text-blue-600 dark:text-gray-300 dark:hover:text-blue-400" href="#third-parties">06 · Third-party content</a></li>
                <li><a className="text-gray-700 hover:text-blue-600 dark:text-gray-300 dark:hover:text-blue-400" href="#privacy">07 · Privacy and analytics</a></li>
                <li><a className="text-gray-700 hover:text-blue-600 dark:text-gray-300 dark:hover:text-blue-400" href="#availability">08 · Availability and disclaimer</a></li>
                <li><a className="text-gray-700 hover:text-blue-600 dark:text-gray-300 dark:hover:text-blue-400" href="#termination">09 · Account deletion</a></li>
                <li><a className="text-gray-700 hover:text-blue-600 dark:text-gray-300 dark:hover:text-blue-400" href="#contact">10 · Contact</a></li>
              </ol>
            </nav>
          </aside>

          <article className="w-full rounded-2xl border border-gray-200/70 bg-white/95 p-6 shadow-lg backdrop-blur-sm dark:border-gray-700/70 dark:bg-gray-900/95 sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">SciJournal Digest · Legal</p>
            <div className="mt-3 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Terms of Service</h1>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-gray-600 dark:text-gray-400">These terms cover access to and use of SciJournal Digest, including accounts, journal feeds, and article voting.</p>
              </div>
              <time dateTime="2026-12-31" className="inline-flex w-fit shrink-0 rounded-full border border-blue-200 bg-blue-50 px-3 py-1.5 text-xs font-medium text-blue-800 dark:border-blue-900 dark:bg-blue-950/60 dark:text-blue-200">Published · December 31, 2026</time>
            </div>

            <div className="mt-8 space-y-8 text-sm leading-relaxed text-gray-700 dark:text-gray-300">
              <section id="agreement" className="scroll-mt-24">
                <h2 className="mb-3 border-b border-gray-200 pb-2 text-lg font-semibold text-gray-900 dark:border-gray-700 dark:text-gray-100">01. Agreement and updates</h2>
                <p>By accessing or using SciJournal Digest, you agree to these Terms of Service. If you do not agree, do not use the service. We may revise these terms as the service changes; the current version and its publication date will be posted on this page. Continued use after a revision takes effect means you accept the updated terms.</p>
              </section>

              <section id="service" className="scroll-mt-24">
                <h2 className="mb-3 border-b border-gray-200 pb-2 text-lg font-semibold text-gray-900 dark:border-gray-700 dark:text-gray-100">02. The service</h2>
                <p>SciJournal Digest collects and organizes article information from science journal feeds, provides browsing and search features, and lets signed-in users upvote articles. Feed coverage and information can change, and article availability may depend on the publisher. The service does not provide the underlying publisher content or guarantee that every feed is complete or current.</p>
              </section>

              <section id="accounts" className="scroll-mt-24">
                <h2 className="mb-3 border-b border-gray-200 pb-2 text-lg font-semibold text-gray-900 dark:border-gray-700 dark:text-gray-100">03. Accounts</h2>
                <p>Some features require signing in through an available identity provider, currently Google and, when configured, GitHub. You are responsible for using an account you are authorized to use and keeping access to it secure. You may update your display name and journal preferences or delete your SciJournal Digest account from your profile. Deleting the service account does not delete your account with the identity provider.</p>
              </section>

              <section id="acceptable-use" className="scroll-mt-24">
                <h2 className="mb-3 border-b border-gray-200 pb-2 text-lg font-semibold text-gray-900 dark:border-gray-700 dark:text-gray-100">04. Acceptable use</h2>
                <p>You may use the service only in compliance with applicable laws. Do not interfere with its operation or security, attempt unauthorized access, abuse or disrupt the service, or use it in a way that infringes another person's rights. We may restrict access when reasonably necessary to protect the service or its users.</p>
              </section>

              <section id="votes" className="scroll-mt-24">
                <h2 className="mb-3 border-b border-gray-200 pb-2 text-lg font-semibold text-gray-900 dark:border-gray-700 dark:text-gray-100">05. Upvotes and rankings</h2>
                <p>Upvotes are user preferences that contribute to aggregate article counts and rankings. They are not a verification of an article's accuracy, quality, or scientific validity, and they do not represent an endorsement by a journal, publisher, or maintainer. You may remove your vote while signed in.</p>
              </section>

              <section id="third-parties" className="scroll-mt-24">
                <h2 className="mb-3 border-b border-gray-200 pb-2 text-lg font-semibold text-gray-900 dark:border-gray-700 dark:text-gray-100">06. Third-party content and services</h2>
                <p>Article titles, descriptions, feeds, and links come from journals, publishers, and other third parties. Their sites and services have their own terms and privacy practices; we do not control or take responsibility for their content, availability, or practices. Your use of third-party identity providers is also subject to their terms.</p>
              </section>

              <section id="privacy" className="scroll-mt-24">
                <h2 className="mb-3 border-b border-gray-200 pb-2 text-lg font-semibold text-gray-900 dark:border-gray-700 dark:text-gray-100">07. Privacy, cookies, and analytics</h2>
                <p>Our <Link className="text-blue-600 underline underline-offset-2 dark:text-blue-400" href="/privacy">Privacy Policy</Link> explains how account and usage information is handled. Optional Google Analytics 4 events are enabled only if you accept analytics cookies; you can reject or change that choice using Cookie settings in the footer. Analytics consent is separate from these Terms and is not required to use the core service.</p>
              </section>

              <section id="availability" className="scroll-mt-24">
                <h2 className="mb-3 border-b border-gray-200 pb-2 text-lg font-semibold text-gray-900 dark:border-gray-700 dark:text-gray-100">08. Availability and disclaimer</h2>
                <p>We work to keep the service available but do not guarantee uninterrupted access, error-free operation, or that feed data will always be complete or accurate. The service and its content are provided for informational and research-discovery purposes, not as professional advice. To the extent permitted by law, the service is provided without warranties, and the maintainer is not liable for indirect or consequential loss arising from use of the service.</p>
              </section>

              <section id="termination" className="scroll-mt-24">
                <h2 className="mb-3 border-b border-gray-200 pb-2 text-lg font-semibold text-gray-900 dark:border-gray-700 dark:text-gray-100">09. Account deletion and access restrictions</h2>
                <p>You can delete your account using the profile page. We may suspend or restrict access if needed to address misuse, security risks, or legal requirements. Account deletion removes your account and associated votes as described in the Privacy Policy; it does not remove third-party accounts or content.</p>
              </section>

              <section id="contact" className="scroll-mt-24">
                <h2 className="mb-3 border-b border-gray-200 pb-2 text-lg font-semibold text-gray-900 dark:border-gray-700 dark:text-gray-100">10. Maintainer and contact</h2>
                <p>SciJournal Digest is maintained by <a className="text-blue-600 underline underline-offset-2 dark:text-blue-400" href="https://github.com/alperyzx" target="_blank" rel="noopener noreferrer">@alperyzx</a>. Questions about these terms can be directed to the maintainer through that GitHub profile.</p>
              </section>
            </div>
          </article>
        </div>
      </main>

      <footer className="bg-white/90 dark:bg-gray-900/90 backdrop-blur-md border-t border-gray-200 dark:border-gray-700 mt-6 sm:mt-8">
        <div className="container mx-auto px-5 sm:px-6 py-3">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-2 sm:gap-4 whitespace-nowrap text-sm">
            <div className="flex w-full flex-row flex-nowrap items-center justify-center gap-2 sm:w-auto">
              <span className="text-gray-500 dark:text-gray-400">© {currentYear}</span>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-teal-400 dark:from-blue-400 dark:to-teal-300 font-semibold">SciJournal Digest</span>
            </div>
            <div className="flex w-full flex-row flex-nowrap items-center justify-center gap-4 sm:w-auto">
              <a href="/privacy" className="text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Privacy</a>
              <a href="/terms" className="text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Terms</a>
              <CookieSettingsButton />
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
