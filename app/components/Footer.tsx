'use client'
import { useSearchParams } from 'next/navigation'
import { Link } from '@/i18n/navigation' // FIXED from '@/i1n/navigation'
import { useTranslations } from 'next-intl'
export default function Footer() {
  const t = useTranslations('Footer')
  const year = new Date().getFullYear()
  const searchParams = useSearchParams()
  const currentParams = Object.fromEntries(searchParams)
  return (
    <footer className="bg-surface border-t border-border py-8 mt-12 text-foreground/60 text-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="text-center md:text-left">
          <p className="mb-1">{t('copyright', { year })}</p>
          <p className="text-xs text-foreground/50 mb-1">
            {t('affiliateDisclosure')}{' '}
            <Link
              href={{ pathname: '/affiliate-disclosure', query: currentParams }}
              className="underline hover:text-primary transition-colors"
            >
              {t('learnMore')}
            </Link>.
          </p>
          <p className="text-xs">{t('disclaimer')}</p>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1">
          <a
            href="https://github.com/bellehop/Quillabel/discussions"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-primary transition-colors"
          >
            Community Help
          </a>
          <span className="text-foreground/30">|</span>
          <a
            href="https://github.com/bellehop/Quillabel/issues"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-primary transition-colors"
          >
            Report a Bug
          </a>
          <span className="text-foreground/30">|</span>
          <Link
            href={{ pathname: '/privacy-policy', query: currentParams }}
            className="hover:text-primary transition-colors"
          >
            {t('privacyPolicy')}
          </Link>
          <span className="text-foreground/30">|</span>
          <Link
            href={{ pathname: '/terms-of-service', query: currentParams }}
            className="hover:text-primary transition-colors"
          >
            {t('termsOfService')}
          </Link>
        </div>
      </div>
    </footer>
  )
}