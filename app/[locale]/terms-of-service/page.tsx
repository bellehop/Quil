import BackButton from '@/app/components/BackButton'
import { getTranslations } from 'next-intl/server'
import type { Metadata } from 'next'
import { generatePageMetadata } from '@/lib/metadata'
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
  const t = await getTranslations({ locale, namespace: 'TermsOfService' })
  return {
    title: t('title'), // Sets the tab title: "Terms of Service | Quillabel"
    ...generatePageMetadata({ locale, path: '/terms-of-service' }), // Keeps hreflang & canonical
  }
}
export default async function TermsOfService({ params, searchParams }: Props) {
  const { locale } = await params
  const sp = await searchParams
  const t = await getTranslations('TermsOfService')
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
        <div className="bg-surface rounded-xl p-6 md:p-8 border border-border-light">
          <BackButton
            q={q}
            type={type}
            fragranceFree={fragranceFree}
            sulfateFree={sulfateFree}
            siliconeFree={siliconeFree}
            unit={unit}
            page={page}
          />
          <h1 className="text-3xl md:text-4xl font-bold mb-8 mt-4">{t('title')}</h1>
          <div className="space-y-6">
            <section>
              <h2 className="text-2xl font-semibold mb-3">{t('acceptanceTitle')}</h2>
              <p className="text-foreground/90 leading-relaxed">{t('acceptanceText')}</p>
            </section>
            <section>
              <h2 className="text-2xl font-semibold mb-3">{t('serviceDescriptionTitle')}</h2>
              <p className="text-foreground/90 leading-relaxed">{t('serviceDescriptionText')}</p>
            </section>
            <section>
              <h2 className="text-2xl font-semibold mb-3">{t('affiliateDisclosureTitle')}</h2>
              <p className="text-foreground/90 leading-relaxed">{t('affiliateDisclosureText')}</p>
            </section>
            <section>
              <h2 className="text-2xl font-semibold mb-3">{t('prohibitedUsesTitle')}</h2>
              <p className="text-foreground/90 leading-relaxed">{t('prohibitedUsesIntro')}</p>
              <ul className="list-disc pl-5 mt-2 space-y-2 text-foreground/90">
                <li>{t('prohibitedUsesItem1')}</li>
                <li>{t('prohibitedUsesItem2')}</li>
                <li>{t('prohibitedUsesItem3')}</li>
                <li>{t('prohibitedUsesItem4')}</li>
                <li>{t('prohibitedUsesItem5')}</li>
              </ul>
              <p className="mt-3 text-foreground/90 leading-relaxed">{t('prohibitedUsesWarning')}</p>
            </section>
            <section>
              <h2 className="text-2xl font-semibold mb-3">{t('intellectualPropertyTitle')}</h2>
              <p className="text-foreground/90 leading-relaxed">{t('intellectualPropertyText1')}</p>
              <p className="mt-2 text-foreground/90 leading-relaxed">{t('intellectualPropertyText2')}</p>
            </section>
            <section>
              <h2 className="text-2xl font-semibold mb-3">{t('liabilityTitle')}</h2>
              <p className="text-foreground/90 leading-relaxed">{t('liabilityText')}</p>
            </section>
            <div className="pt-6 border-t border-border-light">
              <p className="text-sm text-foreground/70">
                {/* ✅ CHANGED 'en-US' to locale */}
                {t('lastUpdated', { date: now.toLocaleDateString(locale, { month: 'long', day: 'numeric', year: 'numeric' }) })}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}