"use client"
import { useState, useEffect, useRef } from 'react'
import { useTranslations } from 'next-intl'
import { useRouter, useSearchParams, usePathname } from 'next/navigation'
// 1. Define default array OUTSIDE the component to keep reference stable
const DEFAULT_TYPES: string[] = []
interface ProductTypeFilterProps {
  productTypes: string[]
  onTypesChange?: (types: string[]) => void
  initialTypes?: string[] 
}
export default function ProductTypeFilter({
  productTypes,
  onTypesChange,
  initialTypes = DEFAULT_TYPES // Safe default
}: ProductTypeFilterProps) {
  const t = useTranslations('ProductTypeFilter')
  const tProductTypes = useTranslations('ProductTypes')
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()
  // Initialize state from props or URL
  const [selectedTypes, setSelectedTypes] = useState<string[]>(() => {
    if (initialTypes.length > 0) return initialTypes
    return searchParams.getAll('type')
  })
  // 2. Use a ref to track the PREVIOUS value of initialTypes
  const prevInitialTypesRef = useRef<string[]>(initialTypes)
  useEffect(() => {
    // Only update local state if the initialTypes prop has ACTUALLY changed content
    // (preventing overwriting user clicks if parent re-renders with same props)
    const prev = prevInitialTypesRef.current
    const current = initialTypes
    // Simple array comparison (order matters for this check, or use JSON.stringify for deep check)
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
        <h3 className="text-lg font-semibold mb-3 text-[#FDEDD6]">{t('title')}</h3>
        <p className="text-[#FDEDD6]/70">{t('noTypes')}</p>
      </div>
    )
  }
  return (
    <div className="w-full max-w-2xl mx-auto mt-8">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-lg font-semibold text-[#FDEDD6]">{t('title')}</h3>
        {selectedTypes.length > 0 && (
          <button
            type="button"
            onClick={handleClearAll}
            className="text-sm text-[#e26139] hover:text-[#e26139]/80 transition-colors"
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
          {t('selected', { count: selectedTypes.length, types: selectedTypes.join(', ') })}
        </div>
      )}
    </div>
  )
}