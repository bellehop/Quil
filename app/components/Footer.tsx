'use client'

import { useSearchParams } from 'next/navigation'
import { Link } from '@/i18n/navigation'
import { useTranslations } from 'next-intl'

export default function Footer() {
  const t = useTranslations('Footer')
  const year = new Date().getFullYear()
  const searchParams = useSearchParams()
  // Convert URLSearchParams to a plain object for the query prop
  const currentParams = Object.fromEntries(searchParams)

  return (
    <footer className="bg-[#271d1d] border-t border-[#463737] py-8 mt-12 text-[#FDEDD6]/60 text-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="text-center md:text-left">
          <p className="mb-1">{t('copyright', { year })}</p>
          <p className="text-xs text-[#FDEDD6]/50 mb-1">
            {t('affiliateDisclosure')}{' '}
            <Link
              href={{ pathname: '/affiliate-disclosure', query: currentParams }}
              className="underline hover:text-[#e26139] transition-colors"
            >
              {t('learnMore')}
            </Link>.
          </p>
          <p className="text-xs">{t('disclaimer')}</p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1">
          <Link
            href={{ pathname: '/privacy-policy', query: currentParams }}
            className="hover:text-[#e26139] transition-colors"
          >
            {t('privacyPolicy')}
          </Link>
          <span className="text-[#FDEDD6]/30">|</span>
          <Link
            href={{ pathname: '/terms-of-service', query: currentParams }}
            className="hover:text-[#e26139] transition-colors"
          >
            {t('termsOfService')}
          </Link>
        </div>
      </div>
    </footer>
  )
}