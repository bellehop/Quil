"use client"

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

  if (!fragrance_free && !sulfate_free && !silicone_free) {
    return null
  }

  return (
    <div className={`flex flex-wrap gap-1 mb-3 ${className}`}>
      {fragrance_free && (
        <span 
          className="text-xs px-2 py-1 rounded border"
          style={{ 
            backgroundColor: '#A5CE8C',
            borderColor: '#8ab575',
            color: '#FFFFFF'
          }}
        >
          {t('fragranceFree')}
        </span>
      )}
      {sulfate_free && (
        <span 
          className="text-xs px-2 py-1 rounded border"
          style={{ 
            backgroundColor: '#A492F1',
            borderColor: '#8a7bd0',
            color: '#FFFFFF'
          }}
        >
          {t('sulfateFree')}
        </span>
      )}
      {silicone_free && (
        <span 
          className="text-xs px-2 py-1 rounded border"
          style={{ 
            backgroundColor: '#FE7271',
            borderColor: '#d46262',
            color: '#FFFFFF'
          }}
        >
          {t('siliconeFree')}
        </span>
      )}
    </div>
  )
}