import BackButton from '@/app/components/BackButton'
import { getTranslations } from 'next-intl/server'
import type { Metadata } from 'next'
import { generatePageMetadata } from '@/lib/metadata'
import { Link } from '@/i18n/navigation'
type Props = {
  params: Promise<{ locale: string }>
  searchParams: Promise<{
    q?: string
    type?: string | string[]
    fragranceFree?: string
    sulfateFree?: string
    siliconeFree?: string
    unit?: string
    page?: string
  }>
}
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'PrivacyPolicy' })
  return {
    title: t('title'), // Sets the tab title: "Privacy Policy | Quillabel"
    ...generatePageMetadata({ locale, path: '/privacy-policy' }), // Keeps hreflang & canonical
  }
}
export default async function PrivacyPolicyPage({ params, searchParams }: Props) {
  const { locale } = await params
  const sp = await searchParams
  const t = await getTranslations('PrivacyPolicy')
  const now = new Date()
  const q = sp.q
  const type = sp.type ? (Array.isArray(sp.type) ? sp.type : [sp.type]) : []
  const fragranceFree = sp.fragranceFree === 'true'
  const sulfateFree = sp.sulfateFree === 'true'
  const siliconeFree = sp.siliconeFree === 'true'
  const unit = sp.unit
  const page = sp.page
  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="max-w-4xl mx-auto px-4 py-12">
        <BackButton
          q={q}
          type={type}
          fragranceFree={fragranceFree}
          sulfateFree={sulfateFree}
          siliconeFree={siliconeFree}
          unit={unit}
          page={page}
        />
        <h1 className="text-3xl font-bold mb-2 mt-4">{t('title')}</h1>
        <p className="text-sm text-foreground/60 mb-8">
          {/* ✅ CHANGED to pass locale and formatting options */}
          {t('lastUpdated', { date: now.toLocaleDateString(locale, { month: 'long', day: 'numeric', year: 'numeric' }) })}
        </p>
        <div className="space-y-8 text-foreground/80 leading-relaxed">
          <section>
            <h2 className="text-xl font-semibold mb-3 text-foreground">{t('introductionTitle')}</h2>
            <p>{t('introductionText')}</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold mb-3 text-foreground">{t('collectTitle')}</h2>
            <p className="mb-2">{t('collectLead')}</p>
            <ul className="list-disc pl-5 space-y-1">
              <li dangerouslySetInnerHTML={{ __html: t('collectItem1') }} />
              <li dangerouslySetInnerHTML={{ __html: t('collectItem2') }} />
            </ul>
            <p className="mt-2" dangerouslySetInnerHTML={{ __html: t('collectNote') }} />
          </section>
          <section>
            <h2 className="text-xl font-semibold mb-3 text-foreground">{t('useTitle')}</h2>
            <p>{t('useText')}</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold mb-3 text-foreground">{t('affiliateLinksTitle')}</h2>
            <p>
              {t.rich('affiliateLinksText', {
                affiliateLink: (chunks) => (
                  <Link href="/affiliate-disclosure" className="text-primary hover:underline">
                    {chunks}
                  </Link>
                )
              })}
            </p>
          </section>
          <section>
            <h2 className="text-xl font-semibold mb-3 text-foreground">{t('cookiesTitle')}</h2>
            <p>{t('cookiesText')}</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold mb-3 text-foreground">{t('sharingTitle')}</h2>
            <p>{t('sharingText')}</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold mb-3 text-foreground">{t('rightsTitle')}</h2>
            <p>{t('rightsText')}</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold mb-3 text-foreground">{t('changesTitle')}</h2>
            <p>{t('changesText')}</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold mb-3 text-foreground">{t('contactTitle')}</h2>
            <p dangerouslySetInnerHTML={{ __html: t('contactText', { email: '<a href="mailto:info@quillabel.app" class="text-primary hover:underline">info@quillabel.app</a>' }) }} />
          </section>
        </div>
      </div>
    </div>
  )
}