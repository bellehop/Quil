import Logo from '@/app/components/Logo'
import HomeForm from '@/app/components/HomeForm'
import ButtonGroup from '@/app/components/ButtonGroup'
import { getProductTypes } from '@/lib/product-types'
import { getTranslations } from 'next-intl/server';
import type { Metadata } from 'next';
import { generatePageMetadata } from '@/lib/metadata';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return generatePageMetadata({ locale, path: '/' });
}

export default async function Home() {
  const productTypes = await getProductTypes()
  const t = await getTranslations('Home');

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      {/* flex-1 makes this container fill available space, justify-center vertically centers content */}
      <div className="flex-1 flex flex-col justify-center items-center px-4 py-8">
        <div className="w-full max-w-7xl mx-auto">
          
          {/* Logo - pt-12 removed, centering handled by parent */}
          <div className="flex justify-center">
            <Logo />
          </div>

          {/* Taglines */}
          <div className="text-center max-w-3xl mx-auto mt-8 space-y-2">
            <p className="text-lg text-foreground/80 leading-relaxed">
              {t('tagline1')}
            </p>
            <p className="text-lg text-foreground/80 leading-relaxed">
              {t('tagline2')}
            </p>
            <p className="text-lg text-foreground/80 leading-relaxed">
              {t('tagline3')}
            </p>
            <p className="text-lg text-foreground/80 leading-relaxed">
              {t('tagline4')}
            </p>
          </div>

          {/* Button Group - slightly reduced margin for balance */}
          <div className="mt-10 flex justify-center">
            <ButtonGroup />
          </div>

          {/* Home Form */}
          <div className="mt-10">
            <HomeForm productTypes={productTypes} />
          </div>
        </div>
      </div>
    </div>
  )
}