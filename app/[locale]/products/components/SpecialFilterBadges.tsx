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
        <span className="text-xs px-2 py-1 rounded border bg-green-900/30 text-green-300 border-green-800">
          {t('fragranceFree')}
        </span>
      )}
      {sulfate_free && (
        <span className="text-xs px-2 py-1 rounded border bg-blue-900/30 text-blue-300 border-blue-800">
          {t('sulfateFree')}
        </span>
      )}
      {silicone_free && (
        <span className="text-xs px-2 py-1 rounded border bg-purple-900/30 text-purple-300 border-purple-800">
          {t('siliconeFree')}
        </span>
      )}
    </div>
  )
}