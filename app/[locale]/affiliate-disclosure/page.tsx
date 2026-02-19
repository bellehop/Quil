import { getTranslations } from 'next-intl/server';
import type { Metadata } from 'next';
import { generatePageMetadata } from '@/lib/metadata';

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  return generatePageMetadata({ locale, path: '/affiliate-disclosure' });
}

export default async function AffiliateDisclosure({ params }: Props) {
  const { locale } = await params; // not used, but keeps type consistency
  const t = await getTranslations('AffiliateDisclosure');

  return (
    <div className="max-w-3xl mx-auto px-4 py-12 min-h-screen">
      <h1 className="text-3xl font-bold text-[#FDEDD6] mb-6">{t('title')}</h1>

      <div className="space-y-6 text-[#FDEDD6]/80 leading-relaxed">
        <p>{t('paragraph1')}</p>

        <section>
          <h2 className="text-xl font-semibold text-[#FDEDD6] mb-2">{t('howItWorksTitle')}</h2>
          <p dangerouslySetInnerHTML={{ __html: t('howItWorksText') }} />
        </section>

        <section>
          <h2 className="text-xl font-semibold text-[#FDEDD6] mb-2">{t('transparencyTitle')}</h2>
          <p>{t('transparencyText')}</p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-[#FDEDD6] mb-2">{t('trademarkNoticeTitle')}</h2>
          <p>{t('trademarkNoticeText')}</p>
        </section>

        <p className="text-sm text-[#FDEDD6]/50 pt-4">{t('compliance')}</p>
      </div>
    </div>
  );
}