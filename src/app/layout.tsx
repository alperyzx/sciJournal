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
            function applySystemTheme() {
              try {
                var mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
                document.documentElement.classList.toggle('dark', mediaQuery.matches);
              } catch (e) {}
            }

            try {
              applySystemTheme();

              var mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
              if (typeof mediaQuery.addEventListener === 'function') {
                mediaQuery.addEventListener('change', applySystemTheme);
              } else if (typeof mediaQuery.addListener === 'function') {
                mediaQuery.addListener(applySystemTheme);
              }

              window.addEventListener('focus', applySystemTheme);
              document.addEventListener('visibilitychange', function() {
                if (!document.hidden) applySystemTheme();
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
