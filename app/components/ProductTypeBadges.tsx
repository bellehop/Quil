'use client'
import { useTranslations } from 'next-intl'

interface ProductTypeBadgesProps {
  types: string[]
  className?: string
}

export default function ProductTypeBadges({ types, className = '' }: ProductTypeBadgesProps) {
  const tProductTypes = useTranslations('ProductTypes')
  
  if (!types || types.length === 0) return null
  
  return (
    <div className={`flex flex-wrap gap-2 ${className}`}>
      {types.map((type, idx) => (
        <span key={idx} className="text-xs bg-[#5a4848] px-2 py-1 rounded">
          {tProductTypes(type, { default: type })}
        </span>
      ))}
    </div>
  )
}