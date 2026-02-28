'use client'

import { useTranslations } from 'next-intl'

interface SpecialFilterBadgesProps {
  fragrance_free: boolean
  sulfate_free: boolean
  silicone_free: boolean
  className?: string
}

export default function SpecialFilterBadges({
  fragrance_free,
  sulfate_free,
  silicone_free,
  className = ""
}: SpecialFilterBadgesProps) {
  const t = useTranslations('Filters')

  if (!fragrance_free && !sulfate_free && !silicone_free) return null

  return (
    <div className={`flex flex-wrap gap-1 ${className}`}>
      {fragrance_free && (
        <span
          className="text-xs px-2 py-1 rounded border"
          style={{
            backgroundColor: `rgba(var(--color-filter-fragrance-rgb), var(--color-filter-opacity))`,
            borderColor: `rgba(var(--color-filter-fragrance-rgb), var(--color-filter-opacity))`,
            color: 'var(--color-filter-fragrance-text)'
          }}
        >
          {t('fragranceFree')}
        </span>
      )}
      {sulfate_free && (
        <span
          className="text-xs px-2 py-1 rounded border"
          style={{
            backgroundColor: `rgba(var(--color-filter-sulfate-rgb), var(--color-filter-opacity))`,
            borderColor: `rgba(var(--color-filter-sulfate-rgb), var(--color-filter-opacity))`,
            color: 'var(--color-filter-sulfate-text)'
          }}
        >
          {t('sulfateFree')}
        </span>
      )}
      {silicone_free && (
        <span
          className="text-xs px-2 py-1 rounded border"
          style={{
            backgroundColor: `rgba(var(--color-filter-silicone-rgb), var(--color-filter-opacity))`,
            borderColor: `rgba(var(--color-filter-silicone-rgb), var(--color-filter-opacity))`,
            color: 'var(--color-filter-silicone-text)'
          }}
        >
          {t('siliconeFree')}
        </span>
      )}
    </div>
  )
}