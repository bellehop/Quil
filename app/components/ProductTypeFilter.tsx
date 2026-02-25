"use client"
import { useState, useEffect, useRef } from 'react'
import { useTranslations } from 'next-intl'
import { useRouter, useSearchParams, usePathname } from 'next/navigation'

const DEFAULT_TYPES: string[] = []

interface ProductTypeFilterProps {
  productTypes: string[]
  onTypesChange?: (types: string[]) => void
  initialTypes?: string[] 
}

export default function ProductTypeFilter({
  productTypes,
  onTypesChange,
  initialTypes = DEFAULT_TYPES
}: ProductTypeFilterProps) {
  const t = useTranslations('ProductTypeFilter')
  const tProductTypes = useTranslations('ProductTypes')
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()

  const [selectedTypes, setSelectedTypes] = useState<string[]>(() => {
    if (initialTypes.length > 0) return initialTypes
    return searchParams.getAll('type')
  })

  const prevInitialTypesRef = useRef<string[]>(initialTypes)

  useEffect(() => {
    const prev = prevInitialTypesRef.current
    const current = initialTypes
    const hasChanged = 
      prev.length !== current.length || 
      prev.some((val, idx) => val !== current[idx])
    if (hasChanged) {
      setSelectedTypes(current)
      prevInitialTypesRef.current = current
    }
  }, [initialTypes])

  const handleTypeClick = (type: string) => {
    const newTypes = selectedTypes.includes(type)
      ? selectedTypes.filter(t => t !== type)
      : [...selectedTypes, type]
    setSelectedTypes(newTypes)
    if (onTypesChange) onTypesChange(newTypes)

    const params = new URLSearchParams(searchParams.toString())
    params.delete('type')
    newTypes.forEach(t => params.append('type', t))
    router.push(`${pathname}?${params.toString()}`, { scroll: false })
  }

  const handleClearAll = () => {
    setSelectedTypes([])
    if (onTypesChange) onTypesChange([])

    const params = new URLSearchParams(searchParams.toString())
    params.delete('type')
    router.push(`${pathname}?${params.toString()}`, { scroll: false })
  }

  if (!productTypes || productTypes.length === 0) {
    return (
      <div className="w-full max-w-2xl mx-auto mt-8">
        <h3 className="text-lg font-semibold mb-3 text-foreground">{t('title')}</h3>
        <p className="text-foreground/70">{t('noTypes')}</p>
      </div>
    )
  }

  return (
    <div className="w-full max-w-2xl mx-auto mt-8">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-lg font-semibold text-foreground">{t('title')}</h3>
        {selectedTypes.length > 0 && (
          <button
            type="button"
            onClick={handleClearAll}
            className="text-sm text-primary hover:text-primary/80 transition-colors"
          >
            {t('clearAll')}
          </button>
        )}
      </div>

      <div className="flex flex-wrap gap-2">
        {productTypes.map((type) => (
          <button
            key={type}
            type="button"
            onClick={() => handleTypeClick(type)}
            className={`px-4 py-2 rounded-lg transition-colors ${
              selectedTypes.includes(type)
                ? 'bg-primary text-white'          // ← white for contrast on orange
                : 'bg-surface text-foreground hover:bg-surface-hover'
            }`}
          >
            {tProductTypes(type, { default: type })}
          </button>
        ))}
      </div>

      {selectedTypes.length > 0 && (
        <div className="mt-4 text-sm text-foreground/70">   {/* ← warm muted text */}
          {t('selected', { count: selectedTypes.length, types: selectedTypes.join(', ') })}
        </div>
      )}
    </div>
  )
}