"use client";

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { CookieSettingsButton } from '@/components/CookieConsent';

export default function PrivacyPage() {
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
            <nav aria-label="Privacy policy sections" className="mt-3">
              <ol className="space-y-2 text-sm">
                <li><a className="text-gray-700 hover:text-blue-600 dark:text-gray-300 dark:hover:text-blue-400" href="#operator">01 · Operator</a></li>
                <li><a className="text-gray-700 hover:text-blue-600 dark:text-gray-300 dark:hover:text-blue-400" href="#information">02 · Information processed</a></li>
                <li><a className="text-gray-700 hover:text-blue-600 dark:text-gray-300 dark:hover:text-blue-400" href="#use">03 · How we use information</a></li>
                <li><a className="text-gray-700 hover:text-blue-600 dark:text-gray-300 dark:hover:text-blue-400" href="#cookies">04 · Cookies and analytics</a></li>
                <li><a className="text-gray-700 hover:text-blue-600 dark:text-gray-300 dark:hover:text-blue-400" href="#sharing">05 · Providers and sharing</a></li>
                <li><a className="text-gray-700 hover:text-blue-600 dark:text-gray-300 dark:hover:text-blue-400" href="#retention">06 · Retention and deletion</a></li>
                <li><a className="text-gray-700 hover:text-blue-600 dark:text-gray-300 dark:hover:text-blue-400" href="#rights">07 · Your choices and rights</a></li>
                <li><a className="text-gray-700 hover:text-blue-600 dark:text-gray-300 dark:hover:text-blue-400" href="#changes">08 · Changes and contact</a></li>
              </ol>
            </nav>
          </aside>

          <article className="w-full rounded-2xl border border-gray-200/70 bg-white/95 p-6 shadow-lg backdrop-blur-sm dark:border-gray-700/70 dark:bg-gray-900/95 sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">SciJournal Digest · Legal</p>
            <div className="mt-3 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Privacy Policy</h1>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-gray-600 dark:text-gray-400">This policy describes the information SciJournal Digest processes when you browse journal feeds, sign in, upvote articles, or manage your profile.</p>
              </div>
              <time dateTime="2026-12-31" className="inline-flex w-fit shrink-0 rounded-full border border-blue-200 bg-blue-50 px-3 py-1.5 text-xs font-medium text-blue-800 dark:border-blue-900 dark:bg-blue-950/60 dark:text-blue-200">Published · December 31, 2026</time>
            </div>

            <div className="mt-8 space-y-8 text-sm leading-relaxed text-gray-700 dark:text-gray-300">
              <section id="operator" className="scroll-mt-24">
                <h2 className="mb-3 border-b border-gray-200 pb-2 text-lg font-semibold text-gray-900 dark:border-gray-700 dark:text-gray-100">01. Who operates SciJournal Digest</h2>
                <p>SciJournal Digest is maintained by <a className="text-blue-600 underline underline-offset-2 dark:text-blue-400" href="https://github.com/alperyzx" target="_blank" rel="noopener noreferrer">@alperyzx on GitHub</a>. For privacy questions or requests, contact the maintainer through that profile. Please avoid posting sensitive personal information in public issues or discussions.</p>
              </section>

              <section id="information" className="scroll-mt-24">
                <h2 className="mb-3 border-b border-gray-200 pb-2 text-lg font-semibold text-gray-900 dark:border-gray-700 dark:text-gray-100">02. Information processed</h2>
                <ul className="list-disc space-y-2 pl-5">
                  <li><strong>Account and profile information.</strong> When you sign in with Google or, when configured, GitHub, the provider supplies information such as your email address, name, profile image, and provider identifier. We store account details, your chosen display name, selected journals, and onboarding status.</li>
                  <li><strong>Upvotes.</strong> We store which articles you upvote, the associated account identifier, and the time of the vote. The service uses this to prevent duplicate votes, show your upvoted articles, and calculate article vote totals.</li>
                  <li><strong>Journal and article information.</strong> Journal feeds and article metadata are retrieved from publishers' RSS feeds and stored or cached to provide the digest. This is service content, not information you submit about yourself.</li>
                  <li><strong>Browser and request information.</strong> The hosting and infrastructure used to deliver the site may process technical information such as IP address, browser/device details, request time, and diagnostic data for delivery, reliability, and security.</li>
                </ul>
              </section>

              <section id="use" className="scroll-mt-24">
                <h2 className="mb-3 border-b border-gray-200 pb-2 text-lg font-semibold text-gray-900 dark:border-gray-700 dark:text-gray-100">03. How we use information</h2>
                <p>We use account information to authenticate you and provide profile features; profile preferences to tailor the journal feed; and vote records to record your choices, prevent duplicate votes, and calculate article rankings. Technical information may be used by service infrastructure to operate, troubleshoot, and protect the site.</p>
              </section>

              <section id="cookies" className="scroll-mt-24">
                <h2 className="mb-3 border-b border-gray-200 pb-2 text-lg font-semibold text-gray-900 dark:border-gray-700 dark:text-gray-100">04. Cookies, browser storage, and analytics</h2>
                <ul className="list-disc space-y-2 pl-5">
                  <li><strong>Authentication cookies.</strong> The sign-in flow uses session and security cookies needed to authenticate users and protect requests.</li>
                  <li><strong>Local browser storage.</strong> We save your analytics consent choice in local storage. The site may also store a small per-account flag in your browser so it does not repeatedly show an onboarding message. You can clear these values in your browser settings.</li>
                  <li><strong>Google Analytics 4.</strong> With your consent, Google Tag Manager loads Google Analytics 4 to collect the events configured for the service. The specific events can change with the tag configuration. Google may process event data, browser/device information, and online identifiers or cookies; information such as approximate location may be inferred from network data. See the <a className="text-blue-600 underline underline-offset-2 dark:text-blue-400" href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">Google Privacy Policy</a>.</li>
                </ul>
                <p className="mt-3">Analytics is not loaded before you accept. Rejecting optional analytics does not prevent use of the core service. You can change your choice using Cookie settings in the footer; withdrawing a previous acceptance applies after the page reloads.</p>
              </section>

              <section id="sharing" className="scroll-mt-24">
                <h2 className="mb-3 border-b border-gray-200 pb-2 text-lg font-semibold text-gray-900 dark:border-gray-700 dark:text-gray-100">05. Service providers and sharing</h2>
                <p>Information is processed by the sign-in provider you choose, Google Analytics when you consent, and the database, hosting, and infrastructure providers needed to operate the service. These providers process information to provide their services under their own terms and privacy practices. Article vote totals may be displayed in aggregate; your email address and profile details are not displayed with those totals. We do not sell personal information.</p>
              </section>

              <section id="retention" className="scroll-mt-24">
                <h2 className="mb-3 border-b border-gray-200 pb-2 text-lg font-semibold text-gray-900 dark:border-gray-700 dark:text-gray-100">06. Retention and account deletion</h2>
                <p>Account and vote records are kept while needed to provide your account and its features. You can delete your account from your profile page; this removes the account record and its associated votes, and updates article vote totals. Journal and article records may remain where needed for the shared digest. Browser storage remains until you clear it. Infrastructure providers may retain operational logs according to their own retention settings.</p>
              </section>

              <section id="rights" className="scroll-mt-24">
                <h2 className="mb-3 border-b border-gray-200 pb-2 text-lg font-semibold text-gray-900 dark:border-gray-700 dark:text-gray-100">07. Your choices and privacy rights</h2>
                <p>You can edit your profile, delete your account, reject analytics, or change analytics consent in Cookie settings. Depending on where you live, applicable privacy laws may also give you rights to request access, correction, or deletion of personal information. Contact the maintainer using the GitHub profile above to make a request.</p>
              </section>

              <section id="changes" className="scroll-mt-24">
                <h2 className="mb-3 border-b border-gray-200 pb-2 text-lg font-semibold text-gray-900 dark:border-gray-700 dark:text-gray-100">08. Changes and contact</h2>
                <p>We may revise this policy when the service or its data practices change. The current version and its publication date will be posted here. For questions, contact <a className="text-blue-600 underline underline-offset-2 dark:text-blue-400" href="https://github.com/alperyzx" target="_blank" rel="noopener noreferrer">@alperyzx</a>.</p>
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
