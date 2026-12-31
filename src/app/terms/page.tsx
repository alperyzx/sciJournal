"use client";

import React from 'react';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { CookieSettingsButton } from '@/components/CookieConsent';

export default function TermsPage() {
  const currentYear = new Date().getFullYear();
  return (
    <div className="min-h-screen modern-bg text-scijournal-text flex flex-col">
      <header className="fixed top-0 left-0 right-0 z-[999] bg-white/90 dark:bg-gray-950/95 backdrop-blur-md border-b border-gray-200 dark:border-gray-700 shadow-sm">
        <div className="container mx-auto px-3 sm:px-4 py-3 text-center relative">
          <Link href="/" className="text-lg font-semibold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-teal-400 dark:from-blue-400 dark:to-teal-300">SciJournal Digest</Link>
          <Link href="/" aria-label="Back to home" title="Back" className="gap-2 whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 border border-input bg-background hover:bg-accent hover:text-accent-foreground py-2 flex h-10 w-10 items-center justify-center px-0 sm:w-auto sm:px-4 absolute right-3 top-1/2 transform -translate-y-1/2">
            <ArrowLeft className="h-4 w-4" />
            <span className="sr-only">Back to Home</span>
          </Link>
        </div>
      </header>

      <main className="flex-grow pt-24 px-4 pb-12 bg-gradient-to-br from-slate-50 via-white to-cyan-50 text-foreground dark:from-gray-950 dark:via-slate-950 dark:to-gray-900">
        <div className="w-full max-w-3xl mx-auto bg-white/95 dark:bg-gray-900/95 p-8 rounded-2xl shadow-lg border border-gray-200/70 dark:border-gray-700/70 backdrop-blur-sm">
          <h1 className="text-2xl font-bold mb-4 text-gray-900 dark:text-gray-300">Terms of Service</h1>
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">These Terms of Service govern your use of SciJournal Digest.</p>
          <section className="mt-6 space-y-6 text-sm leading-relaxed text-gray-700 dark:text-gray-300">
            <div>
              <h2 className="mb-2 border-b border-gray-200 pb-2 text-lg font-semibold text-gray-900 dark:border-gray-700 dark:text-gray-100">Acceptance</h2>
              <p>By using SciJournal Digest, you agree to these Terms of Service.</p>
            </div>
            <div>
              <h2 className="mb-2 border-b border-gray-200 pb-2 text-lg font-semibold text-gray-900 dark:border-gray-700 dark:text-gray-100">Use of the Service</h2>
              <p>You must comply with applicable laws and must not misuse, disrupt, or attempt to gain unauthorized access to the service.</p>
            </div>
            <div>
              <h2 className="mb-2 border-b border-gray-200 pb-2 text-lg font-semibold text-gray-900 dark:border-gray-700 dark:text-gray-100">Analytics and Cookies</h2>
              <p>With your permission, SciJournal Digest uses Google Analytics 4 through Google Tag Manager to collect usage events and help improve the service. Optional analytics cookies are enabled only after you accept them. You can reject or change your choice at any time using Cookie settings in the footer. For details about the data involved, see our <Link className="text-blue-600 underline underline-offset-2 dark:text-blue-400" href="/privacy">Privacy Policy</Link>.</p>
            </div>
            <div>
              <h2 className="mb-2 border-b border-gray-200 pb-2 text-lg font-semibold text-gray-900 dark:border-gray-700 dark:text-gray-100">Third-Party Content</h2>
              <p>SciJournal Digest aggregates links and information from external science journals and publishers. We do not control or guarantee the accuracy, availability, or content of third-party websites.</p>
            </div>
            <div>
              <h2 className="mb-2 border-b border-gray-200 pb-2 text-lg font-semibold text-gray-900 dark:border-gray-700 dark:text-gray-100">Disclaimer</h2>
              <p>The service and its aggregated content are provided for informational purposes only and without warranties to the extent permitted by law.</p>
            </div>
            <div>
              <h2 className="mb-2 border-b border-gray-200 pb-2 text-lg font-semibold text-gray-900 dark:border-gray-700 dark:text-gray-100">Maintainer</h2>
              <p>SciJournal Digest is maintained by <a className="text-blue-600 underline underline-offset-2 dark:text-blue-400" href="https://github.com/alperyzx" target="_blank" rel="noopener noreferrer">@alperyzx</a>.</p>
            </div>
          </section>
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
