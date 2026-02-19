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
    <div className="min-h-screen bg-[#271d1d] text-[#FDEDD6]">
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="text-center pt-12">
          <Logo />
        </div>

        <div className="text-center max-w-3xl mx-auto mt-8 px-4 space-y-2">
          <p className="text-lg text-[#FDEDD6]/80 leading-relaxed">
            {t('tagline1')}
          </p>
          <p className="text-lg text-[#FDEDD6]/80 leading-relaxed">
            {t('tagline2')}
          </p>
          <p className="text-lg text-[#FDEDD6]/80 leading-relaxed">
            {t('tagline3')}
          </p>
          <p className="text-lg text-[#FDEDD6]/80 leading-relaxed">
            {t('tagline4')}
          </p>
        </div>

        <div className="mt-12 mb-8">
          <ButtonGroup />
        </div>

        <div className="mt-8">
          <HomeForm productTypes={productTypes} />
        </div>
      </div>
    </div>
  )
}