import { Link } from '@/i18n/navigation'
import { getTranslations } from 'next-intl/server';
import type { Metadata } from 'next';
import { generatePageMetadata } from '@/lib/metadata';

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  return generatePageMetadata({ locale, path: '/privacy-policy' });
}

export default async function PrivacyPolicyPage({ params }: Props) {
  const { locale } = await params; // can be ignored, but keeps type consistency
  const t = await getTranslations('PrivacyPolicy');
  const now = new Date();

  return (
    <div className="min-h-screen bg-[#271d1d] text-[#FDEDD6]">
      <div className="max-w-4xl mx-auto px-4 py-12">
        <Link
          href="/"
          className="inline-block mb-8 text-[#e26139] hover:text-[#d4532e] transition-colors"
        >
          {t('backToHome')}
        </Link>

        <h1 className="text-3xl font-bold mb-2">{t('title')}</h1>
        <p className="text-sm text-[#FDEDD6]/60 mb-8">
          {t('lastUpdated', { date: now.toLocaleDateString() })}
        </p>

        <div className="space-y-8 text-[#FDEDD6]/80 leading-relaxed">
          <section>
            <h2 className="text-xl font-semibold mb-3 text-[#FDEDD6]">{t('introductionTitle')}</h2>
            <p>{t('introductionText')}</p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3 text-[#FDEDD6]">{t('collectTitle')}</h2>
            <p className="mb-2">{t('collectLead')}</p>
            <ul className="list-disc pl-5 space-y-1">
              <li dangerouslySetInnerHTML={{ __html: t('collectItem1') }} />
              <li dangerouslySetInnerHTML={{ __html: t('collectItem2') }} />
            </ul>
            <p className="mt-2" dangerouslySetInnerHTML={{ __html: t('collectNote') }} />
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3 text-[#FDEDD6]">{t('useTitle')}</h2>
            <p>{t('useText')}</p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3 text-[#FDEDD6]">{t('affiliateLinksTitle')}</h2>
            <p>
              {t.rich('affiliateLinksText', {
                affiliateLink: (chunks) => (
                  <Link href="/affiliate-disclosure" className="text-[#e26139] hover:underline">
                    {chunks}
                  </Link>
                )
              })}
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3 text-[#FDEDD6]">{t('cookiesTitle')}</h2>
            <p>{t('cookiesText')}</p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3 text-[#FDEDD6]">{t('sharingTitle')}</h2>
            <p>{t('sharingText')}</p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3 text-[#FDEDD6]">{t('rightsTitle')}</h2>
            <p>{t('rightsText')}</p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3 text-[#FDEDD6]">{t('changesTitle')}</h2>
            <p>{t('changesText')}</p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3 text-[#FDEDD6]">{t('contactTitle')}</h2>
            <p dangerouslySetInnerHTML={{ __html: t('contactText', { email: '<a href="mailto:info@quillabel.app" class="text-[#e26139] hover:underline">info@quillabel.app</a>' }) }} />
          </section>
        </div>
      </div>
    </div>
  );
}