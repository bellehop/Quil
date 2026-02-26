'use client'
import { useTranslations } from 'next-intl'

interface ProductTypeBadgesProps {
  types: string[]
  className?: string
}

export default function ProductTypeBadges({ types, className = '' }: ProductTypeBadgesProps) {
  const tProductTypes = useTranslations('ProductTypes')
  
  const hasTypes = types && types.length > 0

  return (
    <div className={`flex flex-wrap gap-1 min-h-[28px] ${className}`}>
      {hasTypes ? (
        types.map((type, idx) => (
          <span 
            key={idx} 
            className="text-xs px-2 py-1 rounded-full bg-foreground/10 text-foreground border border-foreground/20"
          >
            {tProductTypes(type, { default: type })}
          </span>
        ))
      ) : (
        <span className="invisible" aria-hidden="true" />
      )}
    </div>
  )
}