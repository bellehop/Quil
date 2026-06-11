import Logo from '@/app/components/Logo'
import HomeForm from '@/app/components/HomeForm'
import BrowseProductsButton from '@/app/components/BrowseProductsButton'
import ThemeSwitcher from '@/app/components/ThemeSwitcher'
import LanguageSwitcher from '@/app/components/LanguageSwitcher'
import { getProductTypes } from '@/lib/product-types'
import { getTranslations } from 'next-intl/server';
import type { Metadata } from 'next';
import { generatePageMetadata } from '@/lib/metadata';
import { cookies } from 'next/headers';   // <-- added

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return generatePageMetadata({ locale, path: '/' });
}

export default async function Home() {
  const productTypes = await getProductTypes()
  const t = await getTranslations('Home');

  // Read the theme cookie on the server to pass to ThemeSwitcher
  const cookieStore = await cookies();
  const themeCookie = cookieStore.get('theme')?.value;
  const validThemes = ['brown', 'slate', 'cream'];
  const initialTheme = (themeCookie && validThemes.includes(themeCookie)) ? themeCookie : 'slate';

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      {/* Top bar with controls aligned right */}
      <div className="w-full flex justify-end items-center gap-2 p-4">
        <LanguageSwitcher />
        <ThemeSwitcher initialTheme={initialTheme as 'brown' | 'slate' | 'cream'} />
      </div>
      <div className="flex-1 flex flex-col justify-center items-center px-4 py-8">
        <div className="w-full max-w-7xl mx-auto">
          <div className="flex justify-center">
            <Logo />
          </div>
          <div className="text-center max-w-3xl mx-auto mt-8 space-y-2">
            <p className="text-lg text-foreground/80 leading-relaxed">{t('tagline1')}</p>
            <p className="text-lg text-foreground/80 leading-relaxed">{t('tagline2')}</p>
            <p className="text-lg text-foreground/80 leading-relaxed">{t('tagline3')}</p>
            <p className="text-lg text-foreground/80 leading-relaxed">{t('tagline4')}</p>
          </div>
          <div className="mt-10 flex justify-center">
            <BrowseProductsButton className="py-4 px-8 text-xl" />
          </div>
          <div className="mt-10">
            <HomeForm productTypes={productTypes} />
          </div>
        </div>
      </div>
    </div>
  );
}