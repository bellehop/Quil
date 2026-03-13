import { ReactNode } from 'react';
import { getLocale } from 'next-intl/server';
import { Metadata } from 'next'; // 1. Import Metadata
import './globals.css';
type Props = { children: ReactNode };
// 2. Add the metadata export
export const metadata: Metadata = {
  metadataBase: new URL('https://quillabel.app'),
  alternates: {
    canonical: '/', // For the home page
    languages: {
      en: '/',       // Explicitly declare the English version
    },
  },
};
export default async function RootLayout({ children }: Props) {
  const locale = await getLocale();
  return (
    <html lang={locale} suppressHydrationWarning>
      <head>
        {/* Your existing theme script */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                const theme = localStorage.getItem('theme');
                const html = document.documentElement;
                if (theme === 'slate') {
                  html.classList.add('theme-slate-dark');
                  html.style.colorScheme = 'dark';
                } else if (theme === 'cream') {
                  html.classList.add('theme-cream');
                  html.style.colorScheme = 'light';
                } else {
                  html.style.colorScheme = 'dark';
                }
              } catch (e) {}
            `,
          }}
        />
      </head>
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}