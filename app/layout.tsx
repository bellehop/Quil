import { ReactNode } from 'react';
import { getLocale } from 'next-intl/server';
import { Metadata } from 'next';
import { cookies } from 'next/headers';
import './globals.css';

type Props = { children: ReactNode };

export const metadata: Metadata = {
  metadataBase: new URL('https://quillabel.app'),
  alternates: {
    canonical: '/',
    languages: {
      en: '/',
    },
  },
};

export default async function RootLayout({ children }: Props) {
  const locale = await getLocale();
  // Read the theme cookie (default to 'slate' if not set)
  const cookieStore = await cookies();
  const theme = cookieStore.get('theme')?.value || 'slate';

  // Map cookie value to CSS class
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