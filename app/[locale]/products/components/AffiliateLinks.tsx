'use client'

import { useState } from 'react'
import { useTranslations } from 'next-intl'

interface AffiliateLinksProps {
  links: string[]
}

export default function AffiliateLinks({ links }: AffiliateLinksProps) {
  const t = useTranslations('ProductSpecs')
  const tCommon = useTranslations('Common')
  const [showAll, setShowAll] = useState(false)

  const getCleanDomain = (url: string) => {
    if (!url) return tCommon('store')
    try {
      let domain = new URL(url).hostname
        .replace('www.', '')
        .replace('s.click.', '')
        .replace('amzn.to', 'amazon.com')
      const parts = domain.split('.')
      if (parts.length > 2) domain = parts.slice(-2).join('.')
      return domain.charAt(0).toUpperCase() + domain.slice(1)
    } catch {
      return tCommon('store')
    }
  }

  if (!links || links.length === 0) return null

  return (
    <div>
      <h3 className="text-xl font-semibold text-foreground mb-4">{t('whereToBuy')}</h3>
      <div className="space-y-3">
        {links.slice(0, showAll ? links.length : 5).map((link, idx) => {
          const domain = getCleanDomain(link)
          return (
            <a
              key={idx}
              href={link}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between p-4 bg-surface-active hover:bg-surface-active/70 rounded-xl transition-colors group"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center">
                  <span className="text-primary font-bold text-lg">{idx + 1}</span>
                </div>
                <div>
                  <div className="font-medium text-foreground">{domain}</div>
                  <div className="text-sm text-muted">{t('clickToVisit')}</div>
                </div>
              </div>
              <div className="text-primary group-hover:text-primary-hover font-semibold">
                {t('shopNow')} →
              </div>
            </a>
          )
        })}
      </div>

      {links.length > 5 && (
        <div className="mt-6 text-center">
          <button
            onClick={() => setShowAll(!showAll)}
            className="text-primary hover:text-primary-hover font-medium text-sm hover:underline"
          >
            {showAll ? t('showLess') : t('showMore', { count: links.length - 5 })}
          </button>
        </div>
      )}
      <div className="mt-4 text-sm text-muted">
        <p>{t('affiliateNote1')}</p>
        <p className="mt-1">{t('affiliateNote2')}</p>
      </div>
    </div>
  )
}