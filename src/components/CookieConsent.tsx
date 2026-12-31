'use client';

import { useEffect, useState } from 'react';

const CONSENT_STORAGE_KEY = 'scijournal-cookie-consent';
export const OPEN_COOKIE_SETTINGS_EVENT = 'scijournal:open-cookie-settings';
const GTM_ID = 'GTM-M5SM7RL7';

type ConsentChoice = 'accepted' | 'rejected' | null;

export function CookieSettingsButton() {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event(OPEN_COOKIE_SETTINGS_EVENT))}
      className="text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
    >
      Cookie settings
    </button>
  );
}

export default function CookieConsent() {
  const [choice, setChoice] = useState<ConsentChoice>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const savedChoice = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    if (savedChoice === 'accepted' || savedChoice === 'rejected') {
      setChoice(savedChoice);
    } else {
      setIsVisible(true);
    }
    setIsReady(true);

    const openSettings = () => setIsVisible(true);
    window.addEventListener(OPEN_COOKIE_SETTINGS_EVENT, openSettings);
    return () => window.removeEventListener(OPEN_COOKIE_SETTINGS_EVENT, openSettings);
  }, []);

  useEffect(() => {
    if (choice === null) return;

    type Gtag = (...args: unknown[]) => void;
    const windowWithDataLayer = window as Window & { dataLayer?: unknown[]; gtag?: Gtag };
    windowWithDataLayer.dataLayer = windowWithDataLayer.dataLayer || [];
    windowWithDataLayer.gtag = windowWithDataLayer.gtag || function (...args: unknown[]) {
      windowWithDataLayer.dataLayer?.push(args);
    };
    windowWithDataLayer.gtag('consent', 'default', { analytics_storage: 'denied' });
    windowWithDataLayer.gtag('consent', 'update', {
      analytics_storage: choice === 'accepted' ? 'granted' : 'denied',
    });

    if (choice === 'accepted' && !document.querySelector('[data-scijournal-gtm]')) {
      windowWithDataLayer.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
      const script = document.createElement('script');
      script.async = true;
      script.dataset.scijournalGtm = 'true';
      script.src = `https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`;
      document.head.appendChild(script);
    }
  }, [choice]);

  const saveChoice = (nextChoice: Exclude<ConsentChoice, null>) => {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, nextChoice);

    const isWithdrawingConsent = choice === 'accepted' && nextChoice === 'rejected';
    if (isWithdrawingConsent) {
      const windowWithGtag = window as Window & { gtag?: (...args: unknown[]) => void };
      windowWithGtag.gtag?.('consent', 'update', { analytics_storage: 'denied' });
    }

    setChoice(nextChoice);
    setIsVisible(false);
    if (isWithdrawingConsent) window.location.reload();
  };

  if (!isReady || !isVisible) return null;

  return (
    <section
      role="dialog"
      aria-label="Cookie preferences"
      aria-describedby="cookie-consent-description"
      className="fixed inset-x-3 bottom-3 z-[1000] mx-auto max-w-2xl rounded-xl border border-gray-200 bg-white p-4 shadow-xl dark:border-gray-700 dark:bg-gray-900 sm:inset-x-4 sm:bottom-4 sm:p-5"
    >
      <h2 className="text-base font-semibold text-gray-900 dark:text-gray-100">Cookie preferences</h2>
      <p id="cookie-consent-description" className="mt-2 text-sm text-gray-600 dark:text-gray-300">
        We use Google Analytics to collect events about how SciJournal Digest is used. Analytics cookies are optional and will only be enabled if you accept. You can change your choice any time in Cookie settings. Read our{' '}
        <a href="/privacy" className="underline hover:text-blue-600 dark:hover:text-blue-400">Privacy Policy</a>.
      </p>
      <div className="mt-4 flex flex-row flex-wrap justify-end gap-2">
        <button
          type="button"
          onClick={() => saveChoice('rejected')}
          className="rounded-md border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-100 dark:border-gray-600 dark:text-gray-200 dark:hover:bg-gray-800"
        >
          Reject optional cookies
        </button>
        <button
          type="button"
          onClick={() => saveChoice('accepted')}
          className="rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-700"
        >
          Accept cookies
        </button>
      </div>
    </section>
  );
}
