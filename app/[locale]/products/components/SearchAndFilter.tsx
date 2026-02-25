'use client'
import { useState, useEffect, useCallback } from 'react'
import { useSearchParams } from 'next/navigation'               // keep only useSearchParams from next/navigation
import { usePathname, useRouter } from '@/i18n/navigation'     // both from i18n/navigation
import SearchInput from '@/app/components/SearchInput'
import SpecialFilters from './SpecialFilters'
import { useTranslations } from 'next-intl'

interface SearchAndFilterProps {
  initialSearch?: string
  initialTypes?: string[]
  availableTypes: string[]
  specialFilterCounts?: {
    fragranceFree: number
    sulfateFree: number
    siliconeFree: number
  }
  unit?: 'metric' | 'imperial'
}

export default function SearchAndFilter({
  initialSearch = '',
  initialTypes = [],
  availableTypes,
  specialFilterCounts,
  unit = 'metric'
}: SearchAndFilterProps) {
  const router = useRouter()
  const searchParams = useSearchParams()
  const pathname = usePathname()  // now returns path without locale (e.g., "/products")

  const tCommon = useTranslations('Common')
  const tFilters = useTranslations('Filters')
  const tSearch = useTranslations('SearchAndFilter')
  const tProductTypes = useTranslations('ProductTypes')

  const [query, setQuery] = useState(initialSearch)
  const [selectedTypes, setSelectedTypes] = useState<string[]>(initialTypes)

  useEffect(() => {
    setQuery(initialSearch)
    setSelectedTypes(initialTypes)
  }, [initialSearch, initialTypes])

  const updateURL = useCallback((newQuery: string, newTypes: string[]) => {
    const params = new URLSearchParams(searchParams.toString())

    if (newQuery) params.set('q', newQuery)
    else params.delete('q')

    params.delete('type')
    newTypes.forEach(type => params.append('type', type))
    params.set('page', '1')

    if (unit === 'imperial') params.set('unit', 'imperial')
    if (searchParams.get('fragranceFree') === 'true') params.set('fragranceFree', 'true')
    if (searchParams.get('sulfateFree') === 'true') params.set('sulfateFree', 'true')
    if (searchParams.get('siliconeFree') === 'true') params.set('siliconeFree', 'true')

    router.push(`${pathname}?${params.toString()}`, { scroll: false })
  }, [router, pathname, searchParams, unit])

  const handleSearch = () => updateURL(query, selectedTypes)
  const handleSearchReset = () => {
    setQuery('')
    updateURL('', selectedTypes)
  }
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    handleSearch()
  }

  const toggleType = (type: string) => {
    const newTypes = selectedTypes.includes(type)
      ? selectedTypes.filter(t => t !== type)
      : [...selectedTypes, type]
    setSelectedTypes(newTypes)
    updateURL(query, newTypes)
  }

  const handleClearAll = () => {
    setQuery('')
    setSelectedTypes([])
    const params = new URLSearchParams()
    if (unit === 'imperial') params.set('unit', 'imperial')
    params.set('page', '1')
    router.push(`${pathname}?${params.toString()}`, { scroll: false })
  }

  const fragranceFree = searchParams.get('fragranceFree') === 'true'
  const sulfateFree = searchParams.get('sulfateFree') === 'true'
  const siliconeFree = searchParams.get('siliconeFree') === 'true'
  const hasSpecialFilters = fragranceFree || sulfateFree || siliconeFree
  const hasFilterButtons = selectedTypes.length > 0 || hasSpecialFilters

  return (
    <div className="space-y-6">
      <form onSubmit={handleSubmit}>
        <div className="bg-[#3a2c2c] rounded-xl p-6 border border-[#463737] shadow-sm">
          <SearchInput
            searchTerm={query}
            onSearchTermChange={setQuery}
            onReset={handleSearchReset}
            placeholder={tCommon('productSearchPlaceholder')}
          />
        </div>
      </form>

      <div className="bg-[#3a2c2c] rounded-xl p-6 border border-[#463737] shadow-sm">
        <label className="block text-sm font-medium text-[#FDEDD6] mb-2">
          {tSearch('filterByTypeLabel')}
        </label>
        <div className="flex flex-wrap gap-2">
          {availableTypes.map((type) => (
            <button
              key={type}
              type="button"
              onClick={() => toggleType(type)}
              aria-pressed={selectedTypes.includes(type)}  // accessibility improvement
              className={`px-4 py-2.5 rounded-lg text-sm font-medium transition-all ${
                selectedTypes.includes(type)
                  ? 'bg-[#3b82f6] text-white border-[#3b82f6] shadow-md'
                  : 'bg-[#463737] text-[#FDEDD6]/90 border border-[#5a4848] hover:bg-[#5a4848] hover:border-[#7a6868]'
              }`}
            >
              {tProductTypes(type, { default: type })}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-[#3a2c2c] rounded-xl p-6 border border-[#463737] shadow-sm">
        <SpecialFilters counts={specialFilterCounts} />
      </div>

      {hasFilterButtons && (
        <div className="bg-[#463737] rounded-xl p-4 border border-[#5a4848]">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-medium text-[#FDEDD6]/90">
              {tCommon('activeFilters')}
            </h3>
            <button
              type="button"
              onClick={handleClearAll}
              className="text-sm text-[#3b82f6] hover:text-[#2563eb] font-medium transition-colors"
            >
              {tCommon('clearAll')}
            </button>
          </div>
          
          <div className="flex flex-wrap gap-2 text-sm">
            {selectedTypes.map((type) => (
              <span key={type} className="bg-[#5a4848] text-[#FDEDD6] px-3 py-1.5 rounded-md border border-[#7a6868]">
                {tProductTypes(type, { default: type })}
              </span>
            ))}
            {fragranceFree && (
              <span className="bg-green-900/30 text-green-300 px-3 py-1.5 rounded-md border border-green-800">
                {tFilters('fragranceFree')}
              </span>
            )}
            {sulfateFree && (
              <span className="bg-blue-900/30 text-blue-300 px-3 py-1.5 rounded-md border border-blue-800">
                {tFilters('sulfateFree')}
              </span>
            )}
            {siliconeFree && (
              <span className="bg-purple-900/30 text-purple-300 px-3 py-1.5 rounded-md border border-purple-800">
                {tFilters('siliconeFree')}
              </span>
            )}
          </div>
        </div>
      )}
    </div>
  )
}