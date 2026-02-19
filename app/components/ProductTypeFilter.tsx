"use client"

import { useState } from 'react'
import { useTranslations } from 'next-intl'

interface ProductTypeFilterProps {
  productTypes: string[]
  onTypesChange?: (types: string[]) => void
}

export default function ProductTypeFilter({ productTypes, onTypesChange }: ProductTypeFilterProps) {
  const t = useTranslations('ProductTypeFilter')
  const tProductTypes = useTranslations('ProductTypes')
  const [selectedTypes, setSelectedTypes] = useState<string[]>([])

  const handleTypeClick = (type: string) => {
    const newTypes = selectedTypes.includes(type)
      ? selectedTypes.filter(t => t !== type)
      : [...selectedTypes, type]
    
    setSelectedTypes(newTypes)
    if (onTypesChange) {
      onTypesChange(newTypes)
    }
  }

  if (!productTypes || productTypes.length === 0) {
    return (
      <div className="w-full max-w-2xl mx-auto mt-8">
        <h3 className="text-lg font-semibold mb-3 text-[#FDEDD6]">{t('title')}</h3>
        <p className="text-[#FDEDD6]/70">{t('noTypes')}</p>
      </div>
    )
  }

  return (
    <div className="w-full max-w-2xl mx-auto mt-8">
      <h3 className="text-lg font-semibold mb-3 text-[#FDEDD6]">{t('title')}</h3>
      
      <div className="flex flex-wrap gap-2">
        {productTypes.map((type) => (
          <button
            key={type}
            type="button"
            onClick={() => handleTypeClick(type)}
            className={`px-4 py-2 rounded-lg transition-colors ${
              selectedTypes.includes(type)
                ? 'bg-[#e26139] text-white'
                : 'bg-[#463737] text-[#FDEDD6] hover:bg-[#5a4848]'
            }`}
          >
            {tProductTypes(type, { default: type })}
          </button>
        ))}
      </div>
      
      {selectedTypes.length > 0 && (
        <div className="mt-4 text-sm text-[#FDEDD6]/70">
          {t('selected', { types: selectedTypes.join(', ') })}
        </div>
      )}
    </div>
  )
}