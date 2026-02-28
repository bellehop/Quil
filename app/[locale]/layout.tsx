import { NextIntlClientProvider } from 'next-intl';
import { getMessages } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { hasLocale } from 'next-intl';
import { routing } from '@/i18n/routing';
import { Inter } from 'next/font/google';
import '../globals.css';
import HeaderWrapper from '@/app/components/HeaderWrapper';
import Footer from '@/app/components/Footer';

const inter = Inter({ subsets: ['latin'] });

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  const messages = await getMessages();

  // Tightened inline script to set theme before any paint
  const themeScript = `
    (function() {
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
          // default chocolate
          html.style.colorScheme = 'dark';
        }
      } catch (e) {}
    })();
  `;

  return (
    <html lang={locale} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className={`${inter.className} antialiased`}>
        <NextIntlClientProvider locale={locale} messages={messages}>
          <div className="min-h-screen pb-safe bg-background text-foreground flex flex-col">
            <HeaderWrapper />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}