import { ReactNode } from 'react';
import { getLocale } from 'next-intl/server';
import { Metadata } from 'next';
import { cookies } from 'next/headers';
import './globals.css';

type Props = { children: ReactNode };

export const metadata: Metadata = {
  metadataBase: new URL('https://quillabel.app'),
  manifest: '/manifest.json',
  verification: {
    yandex: '1c43cc2b942e3569', // ← Your actual Yandex verification code
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/favicon.svg', type: 'image/svg+xml' },
      { url: '/favicon-96x96.png', sizes: '96x96', type: 'image/png' },
    ],
    apple: '/apple-touch-icon.png',
  },
  alternates: {
    canonical: '/',
    languages: {
      en: '/',
    },
  },
};

export default async function RootLayout({ children }: Props) {
  const locale = await getLocale();
  const cookieStore = await cookies();
  const theme = cookieStore.get('theme')?.value || 'slate';

  const themeClass = {
    slate: 'theme-slate-dark',
    cream: 'theme-cream',
    brown: 'theme-brown',
  }[theme] || 'theme-slate-dark';

  return (
    <html lang={locale} className={themeClass} suppressHydrationWarning>
      <body className="antialiased">{children}</body>
    </html>
  );
}