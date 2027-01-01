import type {Metadata} from 'next';
import {Geist, Geist_Mono} from 'next/font/google';
import './globals.css';
import { AuthProvider } from '@/components/AuthProvider';
import { Toaster } from '@/components/ui/toaster';
import CookieConsent from '@/components/CookieConsent';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'SciJournal Digest',
  description: 'A modern, mobile-friendly, and accessible science journal digest web app.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: `
          (function() {
            function applyTheme() {
              try {
                var preference = window.localStorage.getItem('scijournal-theme-preference');
                var systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
                var shouldUseDark = preference === 'dark' || (preference !== 'light' && systemPrefersDark);
                document.documentElement.classList.toggle('dark', shouldUseDark);
              } catch (e) {}
            }

            try {
              applyTheme();

              var mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
              if (typeof mediaQuery.addEventListener === 'function') {
                mediaQuery.addEventListener('change', applyTheme);
              } else if (typeof mediaQuery.addListener === 'function') {
                mediaQuery.addListener(applyTheme);
              }

              window.addEventListener('focus', applyTheme);
              document.addEventListener('visibilitychange', function() {
                if (!document.hidden) applyTheme();
              });
            } catch (e) {}
          })();
        ` }} />
      </head>
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <AuthProvider>
          {children}
          <Toaster />
        </AuthProvider>
        <CookieConsent />
      </body>
    </html>
  );
}
