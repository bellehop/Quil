import { NextIntlClientProvider } from 'next-intl';
import { getMessages } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { hasLocale } from 'next-intl';
import { routing } from '@/i18n/routing';
import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import '../globals.css';
import Footer from '@/app/components/Footer';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  metadataBase: new URL('https://quillabel.app'),
  // Your existing metadata stays exactly as before
  title: 'Quillabel - Hair Care Product Database',
  description: 'Search and browse hair care products with detailed specifications',
  manifest: '/manifest.json',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'black-translucent',
    title: 'Quillabel',
  },
};

export const viewport: Viewport = {
  themeColor: '#271d1d',
  width: 'device-width',
  initialScale: 1,
};

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  // Validate locale using the routing config (safe)
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  // Load messages via next-intl (uses your i18n/request.ts config)
  const messages = await getMessages();

  return (
    <html lang={routing.defaultLocale} className="h-full">
      <head>
        <meta name="apple-mobile-web-app-capable" content="yes" />
      </head>
      <body lang={locale} className={`${inter.className} h-full bg-[#271d1d] text-[#FDEDD6]`}>
        <NextIntlClientProvider locale={locale} messages={messages}>
          <div className="min-h-screen pb-safe">
            {children}
            <Footer />
          </div>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}